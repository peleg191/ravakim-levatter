'use strict';

const $ = (id) => document.getElementById(id);
const regionalFilters = Object.entries(regions).map(([id, region]) => [id, region.label]);
const number = new Intl.NumberFormat('he-IL', {maximumFractionDigits:0});
const money = (price) => '₪' + number.format(price);
const escape = (value) => String(value).replace(/[&<>"']/g, ch => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;',
})[ch]);
const external = (href, label, classes = '') =>
  `<a class="${classes}" href="${escape(href)}" target="_blank" rel="noopener noreferrer">${escape(label)}</a>`;
const mapSearch = (query) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query);
const nights = ({in:arrival, out:departure}) => Math.round((Date.parse(departure) - Date.parse(arrival)) / 86400000);
const shortDate = (value) => value.slice(8,10) + '.' + value.slice(5,7);

let villaFilter = 'all';
let activityRegion = 'paphos';
let mapRegion = 'paphos';
let map, popup;
let markedId;
let selectedVilla;
const markers = new Map();

function setupChips(element, options, first, onPick) {
  element.innerHTML = options.map(([value,label]) =>
    `<button type="button" data-key="${value}" aria-pressed="${value === first}">${label}</button>`).join('');
  element.addEventListener('click', (event) => {
    const control = event.target.closest('button[data-key]');
    if (!control) return;
    selectChip(element, control.dataset.key);
    onPick(control.dataset.key);
  });
}

function selectChip(element, key) {
  for (const button of element.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.key === key));
  }
}

function imageMarkup(photo, title, credit, source, status = '') {
  const image = photo ? `<img src="${escape(photo)}" alt="${escape(title)}" loading="lazy" decoding="async">` : '';
  const attribution = photo && credit ? external(source, credit, 'media-credit') : '';
  return `<figure class="media"><span>${photo ? 'התמונה לא נטענה' : 'אין תמונה מזוהה'}</span>${image}${attribution}${status}</figure>`;
}

function watchImages(element) {
  for (const img of element.querySelectorAll('img')) {
    img.addEventListener('error', () => { img.hidden = true; }, {once:true});
    if (img.complete && !img.naturalWidth) img.hidden = true;
  }
}

function quoteMarkup(villa) {
  const q = villa.quote;
  if (!q) return '<div class="quote">אין מחיר בגיליון</div>';
  const guests = q.guests ?? 9;
  const each = q.perPerson ? ` · כ־${money(q.total / guests)} לאדם בחלוקה ל־${guests}` : '';
  return `<div class="quote">
    <strong><bdi>${money(q.total)}</bdi></strong>
    <div>${nights(q)} לילות · <bdi>${shortDate(q.in)}–${shortDate(q.out)}</bdi>${each}</div>
    <div>${escape(q.label)}</div>
  </div>`;
}

function renderVillas() {
  const filtered = villas.filter((villa) => villaFilter === 'all' || villa.region === villaFilter);
  const order = $('sort-villas').value;
  const amount = (villa) => villa.quote ? villa.quote.total / (order === 'night' ? nights(villa.quote) : 1) : Infinity;
  const fit = {yes:0, check:1, no:2};
  const shown = order === 'fit'
    ? filtered.sort((first, second) => fit[first.fit] - fit[second.fit])
    : filtered.sort((first, second) => amount(first) - amount(second));
  $('villa-count').textContent = `${shown.length} אפשרויות`;
  $('villa-grid').innerHTML = shown.map((villa) => {
    const fallback = areaPhotos[villa.region];
    const cover = villa.photos[0] || fallback?.photo;
    const credit = villa.photos.length ? (villa.photoCredit || villa.source) : fallback?.title;
    const source = villa.photos.length ? villaPhotoSource(villa) : fallback?.source;
    const status = `<span class="status ${villa.fit}">${escape(villa.status)}</span>`;
    const facts = [villa.guests, villa.beds].filter(Boolean).map(fact => `<span>${escape(fact)}</span>`).join('');
    return `<article class="card" id="card-${villa.id}">
      ${imageMarkup(cover, villa.photos.length ? villa.name : villa.place, credit, source, status)}
      <div class="card-body">
        <p class="place">${escape(villa.place)} · ${regions[villa.region].country}</p>
        <h3><bdi>${escape(villa.name)}</bdi></h3>
        <p class="card-description">${escape(villa.summary)}</p>
        <div class="meta">${facts}</div>
        ${quoteMarkup(villa)}
        <div class="actions"><button type="button" class="button" data-villa="${villa.id}">פרטי הווילה</button>
          ${external(villa.url, villa.source, 'button')}</div>
      </div>
    </article>`;
  }).join('');
  watchImages($('villa-grid'));
}

function renderActivities() {
  $('activity-grid').innerHTML = activities.filter(activity => activity.region === activityRegion).map(activity =>
    `<article class="card">${imageMarkup(activity.photo, activity.name, activity.credit, activity.photoSource || activity.url)}
      <div class="card-body"><p class="place">${escape(activity.place)}</p><h3><bdi>${escape(activity.name)}</bdi></h3>
      <p class="card-description">${escape(activity.detail)}</p>
      <div class="actions">${external(activity.url,'פרטים','button')}<button type="button" class="button" data-map-id="${activity.id}">במפה</button></div></div>
    </article>`).join('');
  watchImages($('activity-grid'));
}

function datesAreValid(arrival, departure) {
  departure.setCustomValidity(departure.value && arrival.value && departure.value <= arrival.value
    ? 'יש לבחור תאריך סיום אחרי תאריך ההתחלה.' : '');
  return arrival.reportValidity() && departure.reportValidity();
}

function datedListing(villa, arrival, departure) {
  const url = new URL(villa.url);
  if (villa.source === 'Airbnb') {
    url.search = new URLSearchParams({adults:9, check_in:arrival, check_out:departure});
  } else if (url.pathname.startsWith('/hotel/')) {
    url.search = new URLSearchParams({
      checkin:arrival, checkout:departure, group_adults:9, group_children:0, no_rooms:1, selected_currency:'ILS',
    });
  } else if (url.searchParams.has('rm1')) {
    url.searchParams.set('chkin', arrival);
    url.searchParams.set('chkout', departure);
  } else {
    return null;
  }
  return url.href;
}

function villaPhotoSource(villa) {
  return villa.photoSource || villa.alternate || villa.url;
}

function openVilla(villa) {
  selectedVilla = villa;
  const fallback = areaPhotos[villa.region];
  const images = villa.photos.length
    ? villa.photos.map(photo => imageMarkup(photo, villa.name, villa.photoCredit || villa.source, villaPhotoSource(villa)))
    : [imageMarkup(fallback?.photo, villa.place, fallback?.title, fallback?.source)];
  const arrivalDate = villa.quote?.in || $('depart').value;
  const departureDate = villa.quote?.out || $('return').value;
  const listingSearch = datedListing(villa, arrivalDate, departureDate);
  const nearby = activities.filter(activity => activity.region === villa.region).map(activity =>
    `<li>${external(activity.url, activity.name)} · ${escape(activity.place)}</li>`).join('');
  $('villa-detail').innerHTML = `
    <div class="gallery">${images.join('')}</div>
    <div class="detail-body">
      <p class="place">${escape(villa.place)}</p>
      <h2 id="detail-title"><bdi>${escape(villa.name)}</bdi></h2>
      <p>${escape(villa.detail)}</p>
      ${quoteMarkup(villa)}
      ${villa.previous ? `<p class="small muted">${escape(villa.previous)}</p>` : ''}
      <div class="actions">
        ${villa.point ? '<button type="button" class="button" id="detail-map">מיקום משוער במפה</button>' : ''}
        ${!villa.point && villa.mapQuery ? external(mapSearch(villa.mapQuery), 'פתיחה ב־Google Maps', 'button') : ''}
        ${villa.alternate ? external(villa.alternate, 'אתר המפעיל', 'button') : ''}
        ${villa.rulesUrl ? external(villa.rulesUrl, 'כללי אירוח נוספים', 'button') : ''}
        ${external(villa.url, 'למודעה המקורית', 'button')}
      </div>
      <form id="villa-date-form" class="detail-nearby">
        <h3>חיפוש לפי תאריכים</h3>
        <div class="detail-dates">
          <label class="control">כניסה <input id="villa-arrival" type="date" required value="${arrivalDate}"></label>
          <label class="control">יציאה <input id="villa-departure" type="date" required value="${departureDate}"></label>
          ${listingSearch ? `<button type="submit" class="button primary">חיפוש ל־${villa.quote?.guests ?? 9} במודעה</button>` : ''}
          <button type="button" class="button" id="detail-flights">בדיקת טיסות בתאריכים האלה</button>
        </div>
      </form>
      <div class="detail-nearby"><h3>מה עושים באזור</h3><ul>${nearby}</ul></div>
    </div>`;
  watchImages($('villa-detail'));
  const dialog = $('villa-dialog');
  if (!dialog.open) dialog.showModal();
  $('detail-map')?.addEventListener('click', () => {
    dialog.close();
    jumpToMap(villa.region, villa.id);
  });
  const arrival = $('villa-arrival');
  const departure = $('villa-departure');
  $('villa-date-form').addEventListener('input', () => departure.setCustomValidity(''));
  $('villa-date-form').addEventListener('submit', (event) => {
    event.preventDefault();
    if (listingSearch && datesAreValid(arrival, departure)) {
      window.open(datedListing(villa, arrival.value, departure.value), '_blank', 'noopener,noreferrer');
    }
  });
  $('detail-flights').addEventListener('click', () => {
    if (!datesAreValid(arrival, departure)) return;
    $('airport').value = regions[villa.region].airport;
    $('depart').value = arrival.value;
    $('return').value = departure.value;
    $('return').setCustomValidity('');
    renderFlightSchedule();
    dialog.close();
    $('flights').scrollIntoView();
    $('airport').focus({preventScroll:true});
  });
}

function pointsForRegion() {
  const stays = villas.filter(villa => villa.region === mapRegion && villa.point).map(villa => ({
    ...villa, type:'stay', approximate:true, mapLink:mapSearch(villa.mapQuery),
  }));
  const things = activities.filter(activity => activity.region === mapRegion).map(activity => ({
    ...activity, type:'activity', mapLink:mapSearch(activity.point.join(',')),
  }));
  const terminals = airports.filter(airport => airport.region === mapRegion).map(airport => ({
    ...airport, id:airport.code, name:`${airport.name} (${airport.code})`, type:'airport',
    mapLink:mapSearch(airport.point.join(',')),
  }));
  return [...stays, ...things, ...terminals];
}

function markerPopup(point) {
  const title = `<strong><bdi>${escape(point.name)}</bdi></strong>`;
  const approx = point.approximate ? '<div>סימון משוער</div>' : '';
  const info = point.type === 'stay'
    ? `<button type="button" class="button" data-villa="${point.id}">פרטי הווילה</button>`
    : point.url ? external(point.url, 'פרטים') : '';
  return `${title}${approx}<div class="actions">${info}${external(point.mapLink,'פתיחה ב־Google Maps')}</div>`;
}

function mapCoordinates([latitude, longitude]) {
  return [longitude, latitude];
}

function plotMap(points) {
  if (!map) return;
  popup?.remove();
  for (const {marker} of markers.values()) marker.remove();
  markers.clear();
  const pinText = {stay:'ו', activity:'•', airport:'✈'};
  for (const point of points) {
    const button = document.createElement('button');
    button.className = `pin ${point.type}`;
    button.type = 'button';
    button.setAttribute('aria-label', point.name);
    button.title = point.name;
    button.textContent = pinText[point.type];
    button.addEventListener('click', (event) => {
      event.stopPropagation();
      focusPoint(point.id, false);
    });
    const marker = new maplibregl.Marker({element:button})
      .setLngLat(mapCoordinates(point.point)).addTo(map);
    markers.set(point.id, {marker, point});
  }
  map.resize();
  const bounds = new maplibregl.LngLatBounds();
  for (const point of points) {
    if (!point.backup) bounds.extend(mapCoordinates(point.point));
  }
  if (!bounds.isEmpty()) map.fitBounds(bounds, {padding:33, maxZoom:13, duration:0});
  else map.jumpTo({center:mapCoordinates(regions[mapRegion].center), zoom:11});
  if (markedId && markers.has(markedId)) focusPoint(markedId);
}

function renderMap() {
  const points = pointsForRegion();
  $('map-list').innerHTML = points.map((point) =>
    `<div class="map-row"><button data-marker="${point.id}" type="button" aria-current="${markedId === point.id}">
      <span class="key ${point.type}"><bdi>${escape(point.name)}</bdi></span>
      ${point.approximate ? '<small> · משוער</small>' : ''}</button>${external(point.mapLink,'מפה')}</div>`).join('');
  plotMap(points);
}

function highlightPoint(id) {
  markedId = id;
  for (const button of $('map-list').querySelectorAll('[data-marker]')) {
    button.setAttribute('aria-current', String(button.dataset.marker === id));
  }
  for (const [key, {marker}] of markers) {
    marker.getElement().classList.toggle('selected', key === id);
  }
}

function focusPoint(id, zoom = true) {
  highlightPoint(id);
  const item = markers.get(id);
  if (!item) return;
  const center = item.marker.getLngLat();
  if (zoom) map.jumpTo({center, zoom:Math.max(map.getZoom(), 13)});
  popup?.remove();
  popup = new maplibregl.Popup({offset:17})
    .setLngLat(center).setHTML(markerPopup(item.point)).addTo(map);
}

function jumpToMap(region, id) {
  mapRegion = region;
  markedId = id;
  selectChip($('map-filters'), region);
  renderMap();
  $('map-section').scrollIntoView();
  $('map-list').querySelector(`[data-marker="${id}"]`)?.focus({preventScroll:true});
}

function loadMap() {
  const script = document.createElement('script');
  script.src = 'https://cdn.jsdelivr.net/npm/maplibre-gl@5.6.1/dist/maplibre-gl.js';
  const message = $('map-message');
  const showFallback = () => {
    message.textContent = 'המפה לא נטענה. אפשר לפתוח את היעדים מרשימת הסימונים.';
    message.hidden = false;
  };
  const timer = setTimeout(showFallback, 12000);
  const fail = () => {
    clearTimeout(timer);
    showFallback();
  };
  script.onerror = fail;
  script.onload = () => {
    try {
      map = new maplibregl.Map({
        container:'map',
        style:'https://tiles.openfreemap.org/styles/liberty',
        center:mapCoordinates(regions[mapRegion].center),
        zoom:11,
        scrollZoom:false,
        dragRotate:false,
        touchPitch:false,
      });
      map.addControl(new maplibregl.NavigationControl({showCompass:false}), 'top-right');
      map.once('load', () => {
        clearTimeout(timer);
        message.hidden = true;
      });
      renderMap();
    } catch (error) {
      map = undefined;
      fail();
      console.warn('Map initialization failed', error);
    }
  };
  document.head.append(script);
}

function renderFlightSchedule() {
  const airport = $('airport').value;
  const schedule = flightSchedules[airport];
  const departure = $('depart').value;
  const returnDate = $('return').value;
  const windows = schedule?.windows || [];
  const presets = windows.length ? `<div class="chips" role="group" aria-label="טווחי תאריכים שנבדקו">
    ${windows.map(([start, end, label], index) =>
      `<button type="button" data-flight-window="${index}" aria-pressed="${start === departure && end === returnDate}">
        <bdi>${escape(label)}</bdi></button>`).join('')}
    </div>` : '';
  const legs = [
    ['הלוך', `TLV → ${airport}`, departure, schedule?.outbound[departure] || []],
    ['חזור', `${airport} → TLV`, returnDate, schedule?.inbound[returnDate] || []],
  ];
  if (!legs.some(([, , , flights]) => flights.length)) {
    $('flight-schedule').innerHTML = presets + '<p class="small muted">לחיפוש טיסות בתאריכים שבחרתם, פתחו את תוצאות החיפוש.</p>';
    return;
  }
  const rows = legs.map(([direction, route, date, flights]) => {
    const label = `<td>${direction} · <bdi>${date ? shortDate(date) : '—'}</bdi><br><bdi>${route}</bdi></td>`;
    if (!flights.length) return `<tr>${label}<td colspan="3">אין טיסה שנבדקה לתאריך הזה</td></tr>`;
    return flights.map(([flight, time, url]) =>
      `<tr>${label}<td><bdi>${escape(flight)}</bdi></td><td><bdi>${escape(time)}</bdi></td><td>${external(url,'לוח')}</td></tr>`).join('');
  }).join('');
  $('flight-schedule').innerHTML = `${presets}
    <p class="small muted">טיסות ישירות לפי לוח הטיסות. שעות מקומיות, ‎+1 פירושו נחיתה ביום הבא. מחיר וזמינות ל־9 לא אומתו.</p>
    <table class="flight-table"><thead><tr><th scope="col">מסלול ותאריך</th><th scope="col">טיסה</th><th scope="col">שעות</th><th scope="col">מקור</th></tr></thead>
      <tbody>${rows}</tbody></table>`;
}

setupChips($('villa-filters'), [['all','כל היעדים'], ...regionalFilters], villaFilter, (key) => {
  villaFilter = key;
  renderVillas();
});
setupChips($('activity-filters'), regionalFilters, activityRegion, (key) => {
  activityRegion = key;
  renderActivities();
});
setupChips($('map-filters'), regionalFilters, mapRegion, (key) => {
  mapRegion = key;
  markedId = undefined;
  renderMap();
});
$('sort-villas').addEventListener('change', renderVillas);
$('map-list').addEventListener('click', (event) => {
  const control = event.target.closest('[data-marker]');
  if (control) focusPoint(control.dataset.marker);
});
document.addEventListener('click', (event) => {
  const villaControl = event.target.closest('[data-villa]');
  const activityControl = event.target.closest('[data-map-id]');
  if (villaControl) {
    const villa = villas.find(item => item.id === villaControl.dataset.villa);
    if (villa) openVilla(villa);
  } else if (activityControl) {
    const activity = activities.find(item => item.id === activityControl.dataset.mapId);
    if (activity) jumpToMap(activity.region, activity.id);
  }
});
$('villa-dialog').addEventListener('close', () => {
  if (selectedVilla && !document.activeElement?.closest('#map-section')) {
    const opener = $('villa-grid').querySelector(`[data-villa="${selectedVilla.id}"]`);
    if (document.activeElement === document.body) opener?.focus({preventScroll:true});
  }
  selectedVilla = undefined;
});
$('airport').innerHTML = airports.map(airport => `<option value="${airport.code}">${airport.name} (${airport.code})</option>`).join('');
$('airport').value = 'PFO';
$('flight-form').addEventListener('input', () => {
  $('return').setCustomValidity('');
  renderFlightSchedule();
});
$('flight-schedule').addEventListener('click', (event) => {
  const button = event.target.closest('button[data-flight-window]');
  if (!button) return;
  const index = button.dataset.flightWindow;
  const [departure, returnDate] = flightSchedules[$('airport').value].windows[index];
  $('depart').value = departure;
  $('return').value = returnDate;
  $('return').setCustomValidity('');
  renderFlightSchedule();
  $('flight-schedule').querySelector(`[data-flight-window="${index}"]`)?.focus({preventScroll:true});
});
$('flight-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const departure = $('depart');
  const returnDate = $('return');
  if (!datesAreValid(departure, returnDate)) return;
  const route = `TLV-${$('airport').value}/${departure.value}/${returnDate.value}`;
  window.open(`https://www.kayak.com/flights/${route}/9adults?sort=bestflight_a&fs=stops=0`, '_blank', 'noopener,noreferrer');
});

renderVillas();
renderActivities();
renderMap();
renderFlightSchedule();
loadMap();
