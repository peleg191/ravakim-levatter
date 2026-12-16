'use strict';

const regions = {
  crete: { label: 'כרתים', country: 'יוון', airport: 'HER', center: [35.32, 25.29] },
  halkidiki: { label: 'חלקידיקי', country: 'יוון', airport: 'SKG', center: [40.18, 23.52] },
  paphos: { label: 'פאפוס', country: 'קפריסין', airport: 'PFO', center: [34.87, 32.36] },
};

const airports = [
  { region:'crete', code:'HER', name:'הרקליון', point:[35.3397,25.1803] },
  { region:'halkidiki', code:'SKG', name:'סלוניקי', point:[40.5197,22.9709] },
  { region:'paphos', code:'PFO', name:'פאפוס', point:[34.7180,32.4857] },
  { region:'paphos', code:'LCA', name:'לרנקה', point:[34.8751,33.6249], backup:true },
];

const photos = {
  diaporos:'https://www.visit-halkidiki.gr/wp-content/uploads/2020/01/diaporos-blue-lagoon.jpg',
  afytos:'https://www.visit-halkidiki.gr/wp-content/uploads/2018/10/athitos-kassandra-halkidiki.jpg',
  coral:'https://www.visitcyprus.com/wp-content/uploads/2015/11/cdbf366d9f51982d2973fefc5c0ec9b1.jpg',
};
const booking = 'https://www.booking.com/hotel/cy/';
const airbnb = 'https://www.airbnb.com/rooms/';
const smaris = 'https://smariscollection.com/houses-list/?roomid=5&view=roomdetails';
const halkPhotoSource = 'https://www.visit-halkidiki.gr/portfolio-view/diaporos-island/';

function heraklionQuote(amount, currency) {
  // Exchange rates from the workbook.
  const rate = {EUR:4.05, USD:3.65}[currency];
  return {
    total:amount * rate, in:'2027-05-06', out:'2027-05-10', guests:8, perPerson:true,
    label:`אומדן מהגיליון (${currency} ${amount.toLocaleString('en-US')}) · מחיר וזמינות לבדיקה`,
  };
}

const villas = [
  {
    id:'zeus', region:'paphos', name:'Panoramic Seaview Villa Zeus', place:'פאיה, פאפוס',
    guests:'עד 20 אורחים', beds:'7 חדרי שינה · 8 חדרי רחצה', fit:'yes', status:'מתאימה ל־9',
    summary:'בריכה פרטית, ג׳קוזי, סאונה וביליארד מול הים.',
    detail:'המארח מציין התאמה למסיבות רווקים. כדאי לאשר מולו את אופי האירוע ואת תנאי האירוח לפני ההזמנה.',
    quote:{total:3742, in:'2027-05-06', out:'2027-05-09', label:'מחיר שנמצא · זמינות דורשת בדיקה', perPerson:true},
    previous:'מחיר קודם ל־5–8 במאי · ₪7,301.',
    url:booking+'panoramic-seaview-villa-zeus.html', source:'Booking.com', mapQuery:'Panoramic Seaview Villa Zeus Peyia Cyprus', point:[34.873,32.372],
    photos:[
      'https://cf.bstatic.com/xdata/images/hotel/max1024x768/622623162.jpg?k=d9e8df9200486d7f425dca9c9c354ac25afa8a724958c2d2be4223f313323c09&o=',
      'https://cf.bstatic.com/xdata/images/hotel/max1024x768/622623213.jpg?k=c040782fc0d668ebdb6ed09db4599f6e393324b8d76a674e446d05c7136c8c18&o=',
    ],
  },
  {
    id:'elmar', region:'crete', name:'Elmar Bay Beachfront Villa', place:'חרסוניסוס, כרתים',
    guests:'עד 11 אורחים במודעה', beds:'5 חדרי שינה · 3 חדרי רחצה', fit:'yes', status:'מקום ל־9',
    summary:'וילה על קו החוף עם מרחבים משותפים לקבוצה.',
    detail:'בגיליון מופיע מינימום של חמישה לילות לווילה הזו. יש לאמת את המינימום ואת כללי האירוח לתאריכים שתבחרו.',
    quote:{total:9731, in:'2027-05-04', out:'2027-05-09', label:'מחיר קודם מהגיליון', perPerson:true},
    url:airbnb+'1677643555589936252', source:'Airbnb', mapQuery:'Elmar Bay Beachfront Villa Chersonisos Crete', point:[35.318,25.392],
    photos:[
      'https://a0.muscache.com/im/pictures/hosting/Hosting-1677643555589936252/original/07951368-395c-4a92-8c5f-e1d0742557ad.jpeg?im_w=960',
      'https://a0.muscache.com/im/pictures/hosting/Hosting-1677643555589936252/original/6ec35685-929b-4915-a335-7c0a1b64e20e.jpeg?im_w=960',
    ],
  },
  {
    id:'nysa', region:'crete', name:'Nysa Luxury Villa 4', place:'אניסאראס, ליד חרסוניסוס',
    guests:'עד 10 אורחים', beds:'5 חדרי שינה · 4 חדרי רחצה', fit:'yes', status:'מקום ל־9',
    summary:'בריכה פרטית, מנגל ופינת אוכל בחוץ. במודעה מצוין שהחוף במרחק כקילומטר.',
    detail:'בגיליון מופיע מינימום של חמישה לילות לווילה הזו. כדאי לבדוק אם אפשר להזמין שהות קצרה יותר ולוודא את כללי האירוח.',
    quote:{total:8563, in:'2027-05-05', out:'2027-05-10', label:'מחיר קודם מהגיליון', perPerson:true},
    url:airbnb+'1546283592659343960', source:'Airbnb', mapQuery:'Nysa Luxury Villa 4 Anissaras Crete', point:[35.333,25.367],
    photos:[
      'https://a0.muscache.com/im/pictures/hosting/Hosting-1546283592659343960/original/e7d8b051-dd52-4edc-b6c9-56ce4c655310.jpeg?im_w=960',
      'https://a0.muscache.com/im/pictures/hosting/Hosting-1546283592659343960/original/f992fb93-2d0c-4521-a1e2-e8cb45e84ea5.jpeg?im_w=960',
    ],
  },
  {
    id:'casa', region:'crete', name:'Casa Della Vita', place:'גובס, כרתים', guests:'עד 13 באתר המפעיל',
    fit:'check', status:'צריך לאמת את המחיר ל־9', summary:'וילה עם בריכה פרטית ומנגל, לפי האתר של Smaris Collection.',
    detail:'המפעיל מציין קיבולת של 13. בגיליון נרשמו 8 תחת מספר האורחים, ולכן צריך לבקש מחיר לקבוצה של תשעה ולוודא את כללי האירוח.',
    quote:{total:5058, in:'2027-05-06', out:'2027-05-09', label:'מחיר קודם · בסיס אורחים לא ודאי'},
    url:airbnb+'34388884', source:'Airbnb', alternate:smaris, photoSource:smaris, photoCredit:'Smaris Collection',
    mapQuery:'Casa Della Vita villa by Smaris Collection Gouves', point:[35.311,25.308],
    photos:['https://smariscollection.com/wp-content/plugins/vikbooking/site/resources/uploads/1casa_main2.jpg'],
  },
  {
    id:'charlise', region:'crete', name:'Villa Charlise by Cretevasion', place:'אנופולי, ליד קוקיני חאני',
    guests:'עד 10 אורחים', beds:'4 חדרי שינה · 4 חדרי רחצה ושירותים נוספים', fit:'check', status:'כללי מסיבות סותרים',
    summary:'בריכה פרטית, מנגל והסעה משדה התעופה לפי המפעיל.',
    detail:'ב־Expedia מצוין שמותר לערוך אירועים ושמוזיקה חזקה מותרת עד 01:00. ב־Booking.com מצוין שמסיבות רווקים אסורות. בקשו מהמפעיל אישור בכתב למסיבת רווקים ולשעות המוזיקה.',
    quote:heraklionQuote(1752, 'EUR'),
    url:'https://www.expedia.co.uk/Hersonissos-Hotels-Charlise-Luxury-Villa-By-Cretevasion.h19252393.Hotel-Information?chkin=2027-05-06&chkout=2027-05-10&rm1=a8',
    source:'Expedia', alternate:'https://www.cretevasion.fr/villas/charlise',
    rulesUrl:'https://www.booking.com/hotel/gr/charlise-villa.html',
    photoCredit:'Cretevasion', mapQuery:'Villa Charlise Cretevasion Anopoli Heraklion', point:[35.31732,25.25562],
    photos:['https://static.wixstatic.com/media/e07426_70e8e5cce92d4391b73195421e56387c~mv2.jpg'],
  },
  {
    id:'gregory', region:'crete', name:'Villa Gregory by Cretevasion', place:'אנופולי, ליד קוקיני חאני',
    guests:'עד 8 אורחים', beds:'4 חדרי שינה · 3 חדרי רחצה', fit:'no', status:'עד 8 · כללי מסיבות סותרים',
    summary:'וילת אבן עם בריכה פרטית. במודעת המארח מצוין שהבריכה מחוממת בעונה החלשה.',
    detail:'המפעיל מזהה את הווילה בשם Gregory. מודעת Expedia מציגה שם אחר לאותה וילה ומציינת שאירועים מותרים. ההזמנה דרך Booking.com אוסרת מסיבות רווקים. בקשו מהמפעיל אישור בכתב.',
    quote:heraklionQuote(1437, 'EUR'),
    url:'https://www.expedia.com/es/Hersonissos-Hoteles-Charlise-Luxury-Villa-By-Cretevasion.h27326574.Informacion-Hotel?chkin=2027-05-06&chkout=2027-05-10&rm1=a8',
    source:'Expedia', alternate:'https://www.cretevasion.fr/villas/gregory',
    rulesUrl:'https://www.booking.com/hotel/gr/gregory-villa-avec-piscine-privee-pres-de-la-mer.en-gb.html',
    photoCredit:'Cretevasion', mapQuery:'Villa Gregory Cretevasion Anopoli Heraklion', point:[35.303,25.258],
    photos:['https://static.wixstatic.com/media/2fbbf4_e91ab21b61e34740ac1fd2a8c999e720~mv2.jpg'],
  },
  {
    id:'ampela', region:'crete', name:'Ampela Villa', place:'ונראטו, מדרום להרקליון',
    guests:'עד 11 אורחים', beds:'4 חדרי שינה · 4 חדרי רחצה', fit:'check', status:'אירוע מחייב הזמנת שתי וילות',
    summary:'בריכת אינפיניטי פרטית, ג׳קוזי מחומם במרפסת ומנגל.',
    detail:'ThinkVilla מתירה אירועים רק בהזמנת שתי הווילות במתחם ובתוספת תשלום. אומדן הגיליון הוא עבור Ampela בלבד. לשמונה אורחים יש מיטות בחדרי השינה ואורחים נוספים ישנים בספה או בכורסה נפתחת.',
    quote:heraklionQuote(1634, 'EUR'),
    url:'https://www.thinkvilla.gr/villas/ampela-villa-with-pool-spa-whirlpool-heritage/', source:'ThinkVilla',
    mapQuery:'Ampela Villa ThinkVilla Venerato Crete', point:[35.19811,25.03861],
    photos:['https://www.thinkvilla.gr/wp-content/uploads/2026/02/accommodation699801.jpg'],
  },
  {
    id:'lumina-sense', region:'crete', name:'Lumina Sense Villas', place:'קאטו גובס, כרתים',
    guests:'עד 14 בשתי וילות · עד 7 בווילה אחת', beds:'4 חדרי שינה ו־4 חדרי רחצה בשתי הווילות',
    fit:'check', status:'נדרשת הזמנה של שתי וילות',
    summary:'שתי וילות עם שני חדרי שינה ובריכה פרטית בכל אחת, במתחם ליד חוף גובס.',
    detail:'החיפוש לפי הגיליון מחלק שמונה אורחים בין שתי וילות, ארבעה בכל אחת. יש לאשר ששתי הווילות זמינות יחד ולברר את כללי האירוח לקבוצה מול המפעיל.',
    quote:heraklionQuote(2223, 'USD'),
    url:'https://uk.hotels.com/ho3734752160/lumina-sense-villas/?chkin=2027-05-06&chkout=2027-05-10&rm1=a4&rm2=a4',
    source:'Hotels.com', alternate:'https://luminasensevillas.com/villas-accommodation/',
    photoCredit:'Lumina Sense Villas', mapQuery:'Lumina Sense Villas Kouriton 25 Kato Gouves', point:[35.331136,25.302642],
    photos:['https://i0.wp.com/luminasensevillas.com/wp-content/uploads/2025/08/Z62_3946-Edit.jpg?resize=1387%2C922&ssl=1'],
  },
  {
    id:'castello-daphnes', region:'crete', name:'Castello Villa Daphnes', place:'דאפנס, מדרום להרקליון',
    guests:'עד 9 אורחים לפי המפעיל', beds:'4 חדרי שינה · 2 חדרי רחצה לפי המפעיל',
    fit:'check', status:'יש לברר כללי אירוח',
    summary:'וילת אבן עם בריכה פרטית וג׳קוזי בכפר דאפנס.',
    detail:'מספר החדרים שמופיע ב־Hotels.com שונה מתיאור המפעיל. בפרסום נוסף של הווילה נאסרו מסיבות ואירועים. בדקו מול המפעיל מה כלול בהזמנה וקבלו אישור מראש לאופי השהייה.',
    quote:heraklionQuote(1456, 'USD'),
    url:'https://uk.hotels.com/ho925773056/castello-villa-daphnes-private-pool-whirlpool-heraklion-greece/?chkin=2027-05-06&chkout=2027-05-10&rm1=a8',
    source:'Hotels.com', alternate:'https://book-in-greece.com/properties/castello-villa-daphnes/',
    rulesUrl:'https://cruiseandresorts.com/property/live-like-an-18th-century-local-lord-experience-traditional-cretan-local-life/HA-3212765956',
    photoSource:'https://uk.hotels.com/ho925773056/castello-villa-daphnes-private-pool-whirlpool-heraklion-greece/',
    mapQuery:'Castello Villa Daphnes Heraklion Crete', point:[35.216,25.051],
    photos:['https://images.trvl-media.com/lodging/29000000/28900000/28899200/28899158/06452d90.jpg?impolicy=resizecrop&ra=fit&rw=598'],
  },
  {
    id:'bella-mare', region:'crete', name:'Villa Bella Mare · Wine Dark Sea', place:'רודיה, ממערב להרקליון',
    guests:'עד 10 אורחים', beds:'5 חדרי שינה · 2 חדרי רחצה ושירותים נוספים',
    fit:'check', status:'יש לאשר את סוג האירוע',
    summary:'וילת אבן עם בריכה פרטית, מנגל וגינה הצופה לים.',
    detail:'המפעיל מאשר חמישה חדרי שינה לעשרה אורחים ומפרסם שירות לאירועים. בקשו אישור למסיבת רווקים ולשעות המוזיקה.',
    quote:heraklionQuote(3747, 'USD'),
    url:'https://uk.hotels.com/ho607339456/villa-bella-mare-wine-dark-sea-villas-malevizi-greece/?chkin=2027-05-06&chkout=2027-05-10&rm1=a8',
    source:'Hotels.com', alternate:'https://www.winedarkseavillas.gr/luxury-villas-in-greece/villa-bella-mare',
    photoCredit:'Wine Dark Sea Villas', mapQuery:'Villa Bella Mare Wine Dark Sea Rodia Crete', point:[35.36526,25.02055],
    photos:['https://www.winedarkseavillas.gr/media/1090/bella_mare_pool5.jpg?center=0.5125%2C0.57166666666666666&height=550&mode=crop&quality=75&rnd=131394088510000000&width=800'],
  },
  {
    id:'the-mansion-heraklion', region:'crete', name:'The Mansion Exclusive Villa', place:'רחוב פלמפוריארי, הרקליון',
    guests:'עד 8 אורחים', beds:'4 חדרי שינה · 4 חדרי רחצה', fit:'no', status:'עד 8 אורחים',
    summary:'וילה עם בריכה חיצונית, בריכה פנימית מחוממת, ספא וחדר כושר.',
    detail:'המפעיל מאשר אירוח של עד שמונה. הגיליון מציין תעריף ללא החזר. בקשו הצעה עדכנית ואישור מראש אם מתכננים אירוע.',
    quote:heraklionQuote(7606, 'USD'),
    url:'https://www.themansion.gr/', source:'The Mansion',
    mapQuery:'The Mansion Exclusive Villa Flampouriari Heraklion Crete',
    photos:['https://static.wixstatic.com/media/b2bd25_89775bbf13a74333843402442c1b4043~mv2.jpg'],
  },
  {
    id:'olea', region:'halkidiki', name:'Olea Pearl Villa', place:'חניוטי, חלקידיקי',
    guests:'9 ב־Airbnb · 8 באתר המפעיל', beds:'4 חדרי שינה · 3 חדרי רחצה',
    fit:'check', status:'יש לאשר 9 אורחים', summary:'בריכה פרטית מחוממת ומנגל. Airbnb מציג קיבולת שונה מאתר המפעיל.',
    detail:'ב־Airbnb מופיעים עד תשעה אורחים, ובאתר Sunrise Villas מופיעים עד שמונה. בקשו אישור לקבוצה של תשעה לפני הזמנה.',
    quote:{total:4696, in:'2027-05-06', out:'2027-05-09', label:'מחיר קודם · חיפוש ל־8 אורחים'},
    url:'https://www.airbnb.co.uk/rooms/1721626880600492856', source:'Airbnb',
    alternate:'https://sunrisevillashalkidiki.gr/Pearlen.html',
    photoSource:'https://sunrisevillashalkidiki.gr/Pearlen.html', photoCredit:'Sunrise Villas',
    mapQuery:'Olea Pearl Villa Sunrise Villas Chanioti Greece', point:[39.998271,23.565703],
    photos:[
      'https://sunrisevillashalkidiki.gr/img/Pearl/101.jpg',
      'https://sunrisevillashalkidiki.gr/img/Pearl/night/1A.jpg',
    ],
  },
  {
    id:'ever', region:'halkidiki', name:'Ever Blue Villa', place:'חניוטי, חלקידיקי',
    guests:'עד 8 אורחים', beds:'4 חדרי שינה · 3 חדרי רחצה', fit:'no', status:'עד 8 אורחים',
    summary:'בריכה פרטית מחוממת. המארח מציין שהחוף נמצא במרחק של כ־50 מטר.',
    detail:'לפי הרישום ב־Airbnb, הווילה מוגבלת לשמונה אורחים.',
    quote:{total:4929, in:'2027-05-06', out:'2027-05-09', label:'מחיר קודם · חיפוש ל־8 אורחים'},
    url:airbnb+'1364428216453572136', source:'Airbnb', mapQuery:'Ever Blue Villa Sunrise Villas Chanioti Greece', point:[39.997,23.576],
    photos:[
      'https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTM2NDQyODIxNjQ1MzU3MjEzNg%3D%3D/original/2d62c06a-a727-4e63-8635-154eb228a4fb.jpeg?im_w=960',
      'https://a0.muscache.com/im/pictures/hosting/Hosting-U3RheVN1cHBseUxpc3Rpbmc6MTM2NDQyODIxNjQ1MzU3MjEzNg%3D%3D/original/7e2e79fe-457b-4a29-b41e-8f64ea615581.jpeg?im_w=960',
    ],
  },
  {
    id:'nerina', region:'paphos', name:'Nerina 3 Luxury Villa', place:'קאטו פאפוס',
    guests:'עד 8 אורחים', beds:'3 חדרי שינה · 2 חדרי רחצה', fit:'no', status:'עד 8 · אירועים אסורים',
    summary:'בריכה פרטית ומנגל בקאטו פאפוס, בקרבת Kings Avenue Mall.',
    detail:'לפי Booking.com, מסיבות ואירועי רווקים אסורים. הרישום כולל שלוש מיטות זוגיות ושתי ספות נפתחות.',
    quote:{total:3600, in:'2027-05-05', out:'2027-05-08', label:'מחיר קודם מהגיליון'},
    url:booking+'nerina-3-luxury-villa.html', source:'Booking.com', mapQuery:'Nerina 3 Luxury Villa Nestoros 6 Kato Paphos', point:[34.754,32.423],
    photos:[
      'https://cf.bstatic.com/xdata/images/hotel/max1024x768/874128870.jpg?k=e8febfa13532ce54424a516afe532ba4bd7a98db520e90a930b7e7c6ad1844a1&o=',
      'https://cf.bstatic.com/xdata/images/hotel/max1024x768/874128828.jpg?k=64eb3dd67b475edcb18c84861bbcc7fd236883aff8fdf6e92eb5cc7e2ddd1a1a&o=',
    ],
  },
  ...[
    ['halk-booking-1','וילה בחלקידיקי · Booking 1','Share-bsD7gA'],
    ['halk-booking-2','וילה בחלקידיקי · Booking 2','Share-MZXw5h'],
  ].map(([id,name,share]) => ({
    id, name, region:'halkidiki', place:'חלקידיקי', fit:'check', status:'טרם אומתה התאמה ל־9',
    summary:'קישור מהגיליון. שם, קיבולת ומחיר טרם אומתו.',
    detail:'קישור השיתוף נשמר מהגיליון. יש לפתוח את המודעה כדי לבדוק את המיקום ואת תנאי ההזמנה.',
    url:'https://www.booking.com/'+share, source:'Booking.com', photos:[],
  })),
];

const activities = [
  {id:'latchi', region:'paphos', name:'יאכטה ללגונה הכחולה', place:'נמל לאצ׳י', point:[35.0412,32.3965],
   detail:'שיט עם סקיפר ושנורקל. המפעיל מפרסם €550 לשלוש שעות ב־Latchi Pearl, כ־€61 לאדם בקבוצה של 9.',
   url:'https://www.bluelagooncharters.com/book-yacht-charters/', photo:'https://www.bluelagooncharters.com/wp-content/uploads/2026/05/Latchi-Oasis-Blue-Lagoon-Charters-7-1024x683.jpg', credit:'Blue Lagoon Charters · Latchi Oasis', photoSource:'https://www.bluelagooncharters.com/private-boat-trip-latchi/'},
  {id:'buggy', region:'paphos', name:'ספארי באגי באקאמס', place:'יציאה מקורל ביי', point:[34.853,32.378], approximate:true,
   detail:'מסלול שטח מודרך לכיוון מפרץ לארה, ביציאה מקורל ביי. בדקו זמינות רכבים לקבוצה.',
   url:'https://www.goldenriderentals.net/', photo:'https://www.goldenriderentals.net/wp-content/uploads/2023/06/welcome-golden.png', credit:'Golden Ride'},
  {id:'kart', region:'paphos', name:'קארטינג בקורל ביי', place:'פאיה', point:[34.867,32.368], approximate:true,
   detail:'תחרות בין החברים במסלול חיצוני באורך כ־500 מטר.',
   url:'https://paphosinfo.com/things-to-do-in-paphos/coral-bay-karting-center/', photo:'https://paphosinfo.com/images/venues/coral-bay-karting-center/coral-bay-karting-center-karts.jpg', credit:'Paphos Info'},
  {id:'coral', region:'paphos', name:'חוף קורל ביי', place:'פאיה', point:[34.8543,32.3697],
   detail:'חוף חולי עם מים רדודים, שמשיות וספורט ימי.',
   url:'https://www.visitcyprus.com/discover-cyprus/sun-sea/beaches/coral-bay-beach-blue-flag/', photo:photos.coral, credit:'Visit Cyprus'},
  {id:'edro', region:'paphos', name:'שקיעה ליד Edro III', place:'מערות הים של פאיה', point:[34.8752,32.3398],
   detail:'תצפית מהחוף על הספינה הטרופה ועל המצוקים, קרוב לקורל ביי.',
   url:'https://paphosinfo.com/things-to-do-in-paphos/peyia-sea-caves/', photo:'https://www.cyprusisland.net/sites/default/files/attractions/edro-iii-paphos_0.jpg', credit:'Cyprus Island', photoSource:'https://www.cyprusisland.net/cyprus-shipwrecks/edro-iii-shipwreck'},
  {id:'nightlife', region:'paphos', name:'ברים וקריוקי בפאפוס', place:'קאטו פאפוס', point:[34.756,32.417], approximate:true,
   detail:'קוקטיילים ב־Flintstones וקריוקי ב־Boogies, באזור Bar Street. כדאי לבדוק שעות פתיחה למועד הנסיעה.',
   url:'https://paphosinfo.com/paphos-travel-guides/paphos-nightlife-guide/', photo:'https://upload.wikimedia.org/wikipedia/commons/1/1f/Paphos_Castle_%E2%80%93_floodlit_at_night_from_the_harbour.jpg', credit:'נמל פאפוס · Punteador', photoSource:'https://commons.wikimedia.org/wiki/File:Paphos_Castle_%E2%80%93_floodlit_at_night_from_the_harbour.jpg'},
  {id:'dia', region:'crete', name:'שיט ושנורקל באי דיה', place:'יציאה מנמל הרקליון', point:[35.345,25.140], approximate:true,
   detail:'המפעיל מציין סירה שמתאימה לעד תשעה. יש יציאות בוקר ושקיעה, עם עצירת שחייה וארוחה.',
   url:'https://www.analipsitours.com/en/our-tours/boat-trips-and-sailing-tours/dia/', photo:'https://www.analipsitours.com/wp-content/uploads/2020/08/FB_IMG_1498769419677-e1597508369792.jpg', credit:'Analipsi Tours'},
  {id:'crete-kart', region:'crete', name:'מרוץ קארטינג ב־Kartland', place:'חרסוניסוס · מול Star Beach', point:[35.306,25.403], approximate:true,
   detail:'מסלול קארטינג חיצוני למבוגרים. אפשר לארגן מקצה לחברים ולבדוק מראש אם כל התשעה יכולים לעלות יחד. העונה המפורסמת מתחילה במאי.',
   url:'https://kartlandltd.gr/kartland.php', photo:'https://kartlandltd.gr/images/gallery/kartland_hersonissos_5.jpg', credit:'Kartland'},
  {id:'heraklion-cocktails', region:'crete', name:'ערב קוקטיילים ב־Xalavro', place:'רחוב מילאטו, העיר העתיקה של הרקליון', point:[35.339006,25.135296],
   detail:'בר קוקטיילים בחצר פתוחה בלב העיר העתיקה. מתאים לפתיחת ערב אחרי ארוחה במרכז. בדקו אם כבר נפתח לעונה ובקשו שולחן לתשעה.',
   url:'https://www.creteunlocked.com/en/places/xalavro-open-bar', photo:'https://media.creteunlocked.com/engine/originals/2024/0a93da90-599b-5eaa-bc85-e77cd080e4ce.jpg', credit:'Crete Unlocked'},
  {id:'heraklion-escape', region:'crete', name:'חדרי בריחה ב־Escape House', place:'כיכר דסקלויאני, מרכז הרקליון', point:[35.337481,25.134364],
   detail:'חדרי מתח ואימה עם שחקנים חיים, כולל The Black Phone. המקום מפרסם 2–6 משתתפים לחדר. לקבוצה של תשעה בקשו שני חדרים במקביל לקבוצות של 4 ו־5 ובדקו אפשרות למשחק באנגלית.',
   url:'https://escapehouse.gr/en/', photo:'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/28/86/72/ee/escape-house.jpg?h=620&s=1&w=1100', credit:'Tripadvisor', photoSource:'https://www.tripadvisor.com.gr/Attraction_Review-g189417-d7736546-Reviews-Escape_House-Heraklion_Crete.html'},
  {id:'agia-pelagia-dive', region:'crete', name:'צלילת היכרות באגיה פלאגיה', place:'אגיה פלאגיה · ממערב להרקליון', point:[35.406,25.016], approximate:true,
   detail:'צלילת היכרות של כשעתיים עם מדריך PADI, גם בלי ניסיון קודם. בדקו אם צריך לחלק את התשעה לסבבים ואם יש איסוף מהווילה.',
   url:'https://cretandivers.gr/discover-scuba-diving-in-crete/', photo:'https://cretandivers.gr/wp-content/uploads/2025/01/GX019288-frame-at-0m5s-e1740082008543.webp', credit:'Cretandivers'},
  {id:'heraklion-ebike', region:'crete', name:'אופניים חשמליים וטעימות בדפנס', place:'יציאה מאצטדיון פנקריטיו, הרקליון', point:[35.33667,25.10611], approximate:true,
   detail:'מסלול מודרך של 24 ק״מ דרך כרמים וכפרים, עם חמש טעימות יין וגבינות. חוזרים ברכב אחרי הטעימה. המפעיל מפרסם €90 לאדם ומציע מסלול של כארבע שעות.',
   url:'https://www.cretactiv.com/ebike-wine-tasting.html', photo:'https://www.cretactiv.com/uploads/1/0/8/6/108611983/zz095-pause-unterwegs_orig.jpg', credit:'Cretactiv'},
  {id:'lyrarakis', region:'crete', name:'טעימות יין ביקב Lyrarakis', place:'אלאגני · מדרום להרקליון', point:[35.184889,25.208222],
   detail:'טעימת זנים מקומיים מול הכרמים, מכ־€22 לאדם לפי מחירון היקב. הביקורים נמשכים כשעה וחצי והיקב מפרסם עונת ביקורים מאפריל עד אוקטובר. כדאי לשריין מקום לתשעה.',
   url:'https://www.lyrarakis.com/en/visit-us', photo:'https://discovercretecraft.s3.eu-west-1.amazonaws.com/lyrarakis-fb-2.jpg', credit:'Discover Crete', photoSource:'https://www.discovercrete.com/things-to-do/a-taste-and-picnic-experience-at-lyrarakis-winery'},
  {id:'star', region:'crete', name:'Star Beach', place:'חרסוניסוס', point:[35.307,25.404],
   detail:'פארק מים על החוף עם מגלשות ובריכות. בדקו שעות ופעילויות בתחילת מאי.',
   url:'https://www.starbeach.gr/', photo:'https://www.starbeach.gr/wp-content/themes/lyttos/images/group/starbeach.png', credit:'Star Beach'},
  {id:'knossos', region:'crete', name:'ארמון קנוסוס', place:'ליד הרקליון', point:[35.2980,25.1631],
   detail:'האתר הארכאולוגי המינואי מתאים לביקור קצר בדרך להרקליון.',
   url:'https://www.hh.gr/en/destinations/knossos/', photo:'https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Knossos_-_09.jpg/960px-Knossos_-_09.jpg', credit:'Wikimedia Commons', photoSource:'https://commons.wikimedia.org/wiki/File:Knossos_-_09.jpg'},
  {id:'diaporos', region:'halkidiki', name:'שיט לדיאפורוס', place:'יציאה מוורוורו', point:[40.187,23.795], approximate:true,
   detail:'שיט בין מפרצים, עם עצירות שחייה באזור הלגונה הכחולה וחוף Myrsini.',
   url:halkPhotoSource, photo:photos.diaporos, credit:'Visit Halkidiki'},
  {id:'kayak', region:'halkidiki', name:'קיאקים בחצי האי סיתוניה', place:'וורוורו', point:[40.193,23.785], approximate:true,
   detail:'סיור קיאק מודרך בין האיים. בדקו מקום לתשעה ונקודת מפגש עם המפעיל.',
   url:'https://www.visit-halkidiki.gr/portfolio-view/sea-kayak-around-diaporos-island/', photo:'https://www.visit-halkidiki.gr/wp-content/uploads/2017/06/sea-kayak-halkidiki3.jpg', credit:'Visit Halkidiki'},
  {id:'afytos', region:'halkidiki', name:'ערב באפיטוס', place:'קסנדרה', point:[40.1019,23.4374],
   detail:'סמטאות אבן, טברנות ותצפית אל מפרץ טורונאוס.',
   url:'https://www.visit-halkidiki.gr/portfolio-view/athitos-village/', photo:photos.afytos, credit:'Visit Halkidiki'},
];

const areaPhotos = {
  halkidiki:{photo:photos.diaporos, source:halkPhotoSource, title:'תמונת האזור · Visit Halkidiki'},
};

const flightSources = {
  herOut:'https://zbordirect.com/en/tools/schedule/TLV/HER',
  herBack:'https://www.flight.info/LY5064',
  skgOut:'https://zbordirect.com/en/tools/schedule/TLV/SKG',
  skgBack:'https://zbordirect.com/en/tools/schedule/SKG/TLV',
};

const flightSchedules = {
  HER: {
    windows:[
      ['2027-05-06','2027-05-09','6–9 במאי · 3 לילות'],
      ['2027-05-04','2027-05-09','4–9 במאי · Elmar Bay'],
      ['2027-05-05','2027-05-10','5–10 במאי · Nysa'],
      ['2027-05-06','2027-05-10','6–10 במאי · חזרה בערב'],
    ],
    outbound:{
      '2027-05-04':[
        ['Aegean A3 459','07:15–09:00',flightSources.herOut],
        ['אל על LY 5063','13:45–15:45','https://www.flightlist.io/flights/tel-aviv-tlv-to-heraklion-her/'],
      ],
      '2027-05-05':[
        ['אל על LY 5063','14:00–16:00',flightSources.herOut],
      ],
      '2027-05-06':[
        ['Aegean A3 457','05:30–07:15',flightSources.herOut],
        ['אל על LY 5063','05:45–07:45',flightSources.herOut],
        ['Corendon XR 9009','10:40–12:25',flightSources.herOut],
      ],
    },
    inbound:{
      '2027-05-09':[
        ['Corendon XR 9010','08:00–09:40','https://zbordirect.com/ru/tools/schedule/HER/TLV'],
        ['אל על LY 5064','08:35–10:15',flightSources.herBack],
      ],
      '2027-05-10':[
        ['אל על LY 5064','18:05–19:45',flightSources.herBack],
        ['Aegean A3 458','23:59–01:50 (+1)','https://zbordirect.com/ru/tools/schedule/HER/TLV'],
      ],
    },
  },
  SKG: {
    windows:[
      ['2027-05-06','2027-05-09','6–9 במאי · 3 לילות'],
      ['2027-05-06','2027-05-10','6–10 במאי · 4 לילות'],
    ],
    outbound:{
      '2027-05-06':[
        ['ישראייר 6H 571','07:00–09:30',flightSources.skgOut],
        ['אל על LY 5047','20:55–23:35','https://www.flightlist.io/flights/tel-aviv-tlv-to-thessaloniki-skg/'],
        ['Aegean A3 549','23:15–01:40 (+1)',flightSources.skgOut],
      ],
    },
    inbound:{
      '2027-05-09':[
        ['Aegean A3 548','07:00–09:10','https://www.flightlist.io/flights/thessaloniki-skg-to-tel-aviv-tlv/'],
        ['אל על LY 5046','09:45–12:10',flightSources.skgBack],
        ['ישראייר 6H 572','10:50–13:05',flightSources.skgBack],
      ],
      '2027-05-10':[
        ['אל על LY 5046','09:45–12:10',flightSources.skgBack],
        ['ישראייר 6H 576','11:25–13:40',flightSources.skgBack],
      ],
    },
  },
  PFO: {
    outbound:{
      '2027-05-06':[
        ['ישראייר 6H 591','13:50–15:00','https://zbordirect.com/en/tools/schedule/TLV/PFO'],
        ['אל על LY 5137','14:00–15:15','https://www.flight.info/LY5137'],
      ],
    },
    inbound:{
      '2027-05-09':[
        ['ישראייר 6H 598','19:10–20:10','https://zbordirect.com/tools/schedule/PFO/TLV'],
        ['ישראייר 6H 596','21:25–22:25','https://zbordirect.com/tools/schedule/PFO/TLV'],
      ],
    },
  },
  LCA: {
    outbound:{
      '2027-05-06':[
        ['אל על LY 5131','07:00–08:10','https://zbordirect.com/en/tools/schedule/TLV/LCA'],
      ],
    },
    inbound:{
      '2027-05-09':[
        ['אל על LY 5142','18:30–19:35','https://zbordirect.com/tools/schedule/LCA/TLV'],
      ],
    },
  },
};
