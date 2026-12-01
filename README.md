# משתלת הגבעה הירוקה: אתר

אתר תדמית למשתלת הגבעה הירוקה, הלוחמים 47 חולון. נבנה ב-Astro ו-Tailwind CSS 4 כאתר סטטי, בעברית וב-RTL.

## הרצה מקומית

דרוש Node.js 20 ומעלה.

```bash
npm install
npm run dev       # שרת פיתוח בכתובת http://localhost:4321
npm run build     # בנייה לתיקיית dist/
npm run preview   # תצוגה של הבנייה
```

## תמונות המשתלה

8 התמונות מעמוד העסק באיזי לא נכללות בריפו. כל עוד הן חסרות, כל מסגרת תמונה באתר מציגה איור בוטני מקורי, כך שהאתר תקין ומוכן גם בלעדיהן.

כדי להוסיף אותן:

```bash
npm run photos
```

הפקודה מורידה את התמונות אל `src/assets/nursery/01.jpg` עד `08.jpg`. אחרי ההורדה:

1. מסתכלים על כל תמונה ומעדכנים את ה-`alt` שלה ב-`src/data/photos.ts` לתיאור של מה שרואים בה.
2. בודקים שכל תמונה מתאימה למקום שבו היא מוצגת (המספר מופיע ב-`photo={N}` בקבצי העמודים).
3. מבצעים commit לתמונות.

אפשר גם לשים כל תמונה אחרת (jpg/png/webp) באותו שם קובץ. Astro ממיר אוטומטית ל-WebP, מייצר srcset וטוען בעצלות.

## איפה משנים מה

| מה | קובץ |
|---|---|
| טלפונים, מייל, כתובת, שעות, ציון ביקורות | `src/config.ts` |
| קישורי פייסבוק ואינסטגרם (`FACEBOOK_URL`, `INSTAGRAM_URL`) | `src/config.ts`: כל עוד ריק, הקישור לא מוצג |
| כתובת האתר הסופית (`SITE_URL`) | `src/config.ts`: משפיע על sitemap, canonical ו-Open Graph |
| לוח העונות (בעמוד הבית ובעמוד `/seasons/`) | `src/data/seasons.ts` |
| תפריט הניווט | `NAV` ב-`src/config.ts` |
| קטגוריות המשתלה וביקורות | `src/data/content.ts` |
| צבעים ופונטים | `src/styles/global.css` (בלוק `@theme`) |
| תמונת שיתוף (Open Graph) | `public/og.png` (1200×630) |

נשארו `TODO` בקוד במקומות שמחכים למידע מבעלי המשתלה: הסיפור המשפחתי והתמונה בעמוד אודות, הנגישות הפיזית במשתלה, קישורי הרשתות וה-alt של התמונות.

## פריסה ל-Vercel דרך GitHub

1. דוחפים את הריפו ל-GitHub.
2. ב-[vercel.com/new](https://vercel.com/new) בוחרים **Import Git Repository** ואת הריפו.
3. Vercel מזהה Astro אוטומטית. ההגדרות שצריכות להופיע:
   - Framework Preset: **Astro**
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. לוחצים **Deploy**. מכאן כל push לענף הראשי מעלה גרסה חדשה, וכל ענף אחר מקבל כתובת תצוגה משלו.
5. חיבור דומיין: Project → Settings → Domains → מוסיפים את הדומיין ומעדכנים את רשומות ה-DNS לפי ההוראות של Vercel.
6. **אחרי חיבור הדומיין** מעדכנים את `SITE_URL` ב-`src/config.ts` ודוחפים שוב, כדי שה-sitemap, ה-canonical וה-Open Graph יצביעו לכתובת הנכונה.

אחרי העלייה לאוויר כדאי לרשום את האתר ב-Google Search Console ולשלוח את `/sitemap-index.xml`, ולעדכן את כתובת האתר בפרופיל העסק בגוגל ובאיזי.

## מה יש באתר

- 8 עמודים, כל אחד בכתובת משלו: בית (`/`), המשתלה (`/nursery/`), לוח העונות (`/seasons/`), הקמת גינה וייעוץ (`/garden/`), זרים ומשלוחים (`/flowers/`), אודות (`/about/`), צור קשר (`/contact/`), הצהרת נגישות (`/accessibility/`).
- עמוד הבית משמש כשער: כל אזור בו מקדים עמוד פנימי ומקשר אליו. בעמודים הפנימיים יש פירורי לחם (כולל schema של BreadcrumbList).
- "מה פורח עכשיו": לוח עונות בעמוד הבית שמציג את החודש הנוכחי לפי שעון ישראל, ועמוד לוח עונות מלא עם כל 12 החודשים.
- טופס בקשת ייעוץ שבונה הודעה ופותח וואטסאפ (`wa.me`). הפרטים לא נשמרים בשום מקום.
- כפתור וואטסאפ צף, קישורי `tel:`, סטטוס "פתוח עכשיו" לפי שעון ישראל.
- SEO: title ו-description לכל עמוד, Open Graph, sitemap, robots.txt, favicon, ו-schema.org `GardenStore` עם כתובת, טלפונים, שעות ו-aggregateRating.
- נגישות: WCAG 2.0 AA (נבדק עם axe-core), ניווט מקלדת, focus גלוי, קישור דילוג, `prefers-reduced-motion`.
- פונטים Frank Ruhl Libre ו-Assistant מתארחים מקומית (fontsource), בלי תלות ב-Google Fonts.

---

עיצוב ופיתוח: [רום באראט](https://romonepagermaker.com)
