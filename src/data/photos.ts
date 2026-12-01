// 8 תמונות של המשתלה מעמוד העסק באיזי (2019–2020).
// להורדה: `npm run photos`, שמוריד אותן ל-src/assets/nursery/01.jpg ... 08.jpg.
// כל עוד קובץ חסר, המסגרת באתר מציגה איור בוטני במקומו, כך שהאתר תקין גם בלי התמונות.
//
// TODO: אחרי ההורדה, להסתכל על כל תמונה ולעדכן את ה-alt לתיאור מדויק של מה שרואים בה
// (למשל: "שורות עציצי פרחי עונה בצבעי סגול וצהוב בכניסה למשתלה").
// עד העדכון מוצג ה-alt הכללי שבהמשך.

export interface Photo {
  file: string;
  url: string;
  alt: string;
}

export const PHOTO_FALLBACK_ALT = 'צילום מתוך משתלת הגבעה הירוקה בחולון';

export const PHOTOS: Photo[] = [
  { file: '01.jpg', url: 'https://media.easy.co.il/images/UserThumbs/9208073_1564300919424.jpg', alt: '' },
  { file: '02.jpg', url: 'https://media.easy.co.il/images/UserThumbs/9208073_1564074299607.jpg', alt: '' },
  { file: '03.jpg', url: 'https://media.easy.co.il/images/UserThumbs/9208073_1564301191593.jpg', alt: '' },
  { file: '04.jpg', url: 'https://media.easy.co.il/images/UserThumbs/9208073_1564300816875.jpg', alt: '' },
  { file: '05.jpg', url: 'https://media.easy.co.il/images/UserThumbs/9208073_1564072242296.jpg', alt: '' },
  { file: '06.jpg', url: 'https://media.easy.co.il/images/UserThumbs/9208073_1564072297731.jpg', alt: '' },
  { file: '07.jpg', url: 'https://media.easy.co.il/images/UserThumbs/9208073_1587651022793.jpg', alt: '' },
  { file: '08.jpg', url: 'https://media.easy.co.il/images/UserThumbs/9208073_1587651022806_1.jpg', alt: '' },
];
