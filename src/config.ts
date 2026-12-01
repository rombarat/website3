// כל נתוני העסק במקום אחד. שינוי כאן מתעדכן בכל האתר (כולל schema.org ו-SEO).

/** כתובת האתר הסופית. עדכנו אחרי חיבור דומיין ב-Vercel. */
export const SITE_URL = 'https://hagiva-hayeruka.vercel.app';

/**
 * רשתות חברתיות. למשתלה יש עמודי פייסבוק ואינסטגרם, אבל הכתובות המדויקות טרם אומתו.
 * TODO: להדביק כאן את הכתובות המלאות מבעלי המשתלה. כל עוד הערך ריק, הקישור פשוט לא מוצג.
 */
export const FACEBOOK_URL = '';
export const INSTAGRAM_URL = '';

export const BUSINESS = {
  name: 'משתלת הגבעה הירוקה',
  shortName: 'הגבעה הירוקה',
  tagline: 'צמחים ומתנות בליווי שירות אדיב',
  founded: 'אמצע שנות ה-80',
  street: 'הלוחמים 47',
  city: 'חולון',
  zip: '5822004',
  landmark: 'מול משרד הרישוי',
  email: 'Amirmile1@gmail.com',
  phones: [
    { label: 'טלפון במשתלה', display: '03-5017444', tel: '+97235017444' },
    { label: 'נייד / וואטסאפ', display: '052-3535311', tel: '+972523535311' },
  ],
  whatsapp: '972523535311',
  rating: { value: 9.4, count: 567, source: 'איזי', url: 'https://easy.co.il/page/9208073' },
  languages: ['עברית', 'אנגלית', 'רוסית'],
} as const;

/** שעות פתיחה. day: 0=ראשון ... 6=שבת. null = סגור. */
export const HOURS: { day: number; label: string; open: string | null; close: string | null }[] = [
  { day: 0, label: 'ראשון', open: '09:00', close: '18:00' },
  { day: 1, label: 'שני', open: '09:00', close: '18:00' },
  { day: 2, label: 'שלישי', open: '09:00', close: '18:00' },
  { day: 3, label: 'רביעי', open: '09:00', close: '18:00' },
  { day: 4, label: 'חמישי', open: '09:00', close: '18:00' },
  { day: 5, label: 'שישי', open: '09:00', close: '14:00' },
  { day: 6, label: 'שבת', open: null, close: null },
];

export const fullAddress = `${BUSINESS.street}, ${BUSINESS.city}`;

export function waLink(text?: string) {
  const base = `https://wa.me/${BUSINESS.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export const MAPS_QUERY = encodeURIComponent(`${BUSINESS.street} ${BUSINESS.city}`);
export const GOOGLE_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`;
export const WAZE_URL = `https://waze.com/ul?q=${MAPS_QUERY}&navigate=yes`;

export const NAV = [
  { href: '/', label: 'בית' },
  { href: '/nursery/', label: 'המשתלה' },
  { href: '/seasons/', label: 'לוח העונות' },
  { href: '/garden/', label: 'הקמת גינה וייעוץ' },
  { href: '/flowers/', label: 'זרים ומשלוחים' },
  { href: '/about/', label: 'אודות' },
  { href: '/contact/', label: 'צור קשר' },
];
