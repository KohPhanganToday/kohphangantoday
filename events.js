/* ------------------------------------------------------------------
   Koh Phangan Today — the recurring week.

   EVENTS  = one entry per thing, with its own detail page (event.html?id=…)
   WEEKLY  = the rows that appear in a day's list. Several rows can point
             at the same event when it runs in stages (class, then social).

   d: weekday numbers, 0 = Sunday.   t: island time, 24h.
   img: leave empty until a real photo from the organiser arrives —
        the page renders a clean header on its own without one.
------------------------------------------------------------------- */

/* The four Love Space nights — Sunday, Monday, Wednesday, Thursday — all run
   on the same price list, so it lives in one place and any change is made
   once. Tuesday's zouk is a different venue and is priced separately; until
   the organisers give us that number it carries no price at all.
   price = the table on the detail page.   PLINE = the one-line hint in a day's list. */
var PRICE = {
  he:[["שיעור אחד + סושיאל","400 באט"],
      ["שני שיעורים + סושיאל","600 באט"],
      ["סושיאל בלבד","200 באט"]],
  en:[["One class + social","400 THB"],
      ["Two classes + social","600 THB"],
      ["Social only","200 THB"]]
};
var PLINE = {
  he:"400–600 באט · סושיאל בלבד 200",
  en:"400–600 THB · social only 200"
};
var PRICE_ZOUK = {
  he:[["שיעור + סושיאל","400 באט"],["סושיאל בלבד","200 באט"]],
  en:[["Class + social","400 THB"],["Social only","200 THB"]]
};
var PLINE_ZOUK = {he:"400 באט · סושיאל בלבד 200", en:"400 THB · social only 200"};

window.EVENTS = {

/* A one-night special, not part of the recurring week. It lives in EVENTS
   like everything else so it gets its own page, but it is scheduled from
   ONCE (a date) rather than WEEKLY (a weekday). */
"feminine-dance-rihanna": {
  q: "Love Space Koh Phangan", topic:"dance", img: "",
  he: { t:"ריקוד נשי וכוריאוגרפיה לריהאנה", v:"Love Space (ex Sushi Love)",
    about:["זה לא שיעור שבו עומדים בשורות ומשננים צעדים לקראת הופעה. ריקוד נשי הוא עבודה על איך הגוף זז כשאף אחד לא מתקן אותו — איך משקל עובר באגן, מה היד עושה כשהיא לא מנסה להיות יפה, ואיפה בדיוק נמצא הקצב בתוך הגוף ולא רק באוזניים.",
           "הערב לומדים כוריאוגרפיה אחת לשיר של ריהאנה. מפרקים אותה לחלקים קטנים, חוזרים על כל חלק עד שהוא יושב, ומחברים. בסוף תשעים דקות רוקדים אותה מהתחלה ועד הסוף. זו הסיבה שזה עובד גם למי שמעולם לא רקד — לא צריך רקע, צריך רק להישאר בחדר.",
           "״פתוח לכל הרמות״ זה לא נימוס. מי שרוקד שנים ימצא בניואנסים של התנועה עבודה אמיתית, ומי שנכנס בפעם הראשונה ילמד את הכוריאוגרפיה כמו כולם. המורה האורחת חדשה אצלנו, וזה הערב הראשון שלה כאן.",
           "ב‑21:30 נגמר השיעור ומתחילה מסיבת הסלסה, וכדאי להישאר. זו הדרך הכי טובה להוציא את מה שלמדת מהראש אל הרגליים. מה להביא: משהו שאפשר להזיע בו, בקבוק מים, ונעליים שמחליקות קצת על הרצפה — נעלי ספורט נתקעות. יש מסעדה במקום, אז אפשר לאכול לפני או אחרי."],
    sched:["20:00 — שיעור: ריקוד נשי וכוריאוגרפיה","21:30 — מסיבת סלסה"],
    price:[["שיעור + מסיבת סלסה","300 באט"],["בעלי כרטיס KP Tribe ותושבי קבע","200 באט"]],
    p:"300 באט · 200 לבעלי כרטיס KP Tribe",
    facts:[["המקום","Love Space, לשעבר Sushi Love"],["רמה","פתוח לכל הרמות, בלי ניסיון קודם"],["אינסטגרם","@love_space_phangan"]],
    note:"ערב חד־פעמי. בשאר ימי ראשון רצים שיעורי הסלסה הרגילים ב‑19:00 וב‑20:00." },
  en: { t:"Feminine dance & a Rihanna choreography", v:"Love Space (ex Sushi Love)",
    about:["This is not a class where you stand in rows and drill steps towards a performance. Feminine dance is work on how the body moves when nobody is correcting it — how weight travels through the hips, what the hand does when it stops trying to look pretty, and where the beat actually sits in the body rather than only in your ears.",
           "Tonight you learn one choreography, to a Rihanna song. It gets broken into small pieces, each piece repeated until it sits, then joined up. By the end of ninety minutes you dance it from the top. That is why it works for people who have never danced: you do not need a background, you only need to stay in the room.",
           "“Open to all levels” is not politeness here. Dancers of years will find real work in the detail of the movement, and someone walking in for the first time learns the same choreography as everyone else. The guest teacher is new to us, and this is her first night here.",
           "At 21:30 the class ends and the salsa party starts, and it is worth staying. It is the best way to get what you just learned out of your head and into your feet. What to bring: something you can sweat in, water, and shoes that slide a little on the floor — trainers grip and catch. There is a restaurant on site, so you can eat before or after."],
    sched:["20:00 — class: feminine dance & choreography","21:30 — salsa social party"],
    price:[["Class + salsa party","300 THB"],["KP Tribe Card holders & long-term residents","200 THB"]],
    p:"300 THB · 200 with a KP Tribe Card",
    facts:[["Venue","Love Space, formerly Sushi Love"],["Level","All levels, no experience needed"],["Instagram","@love_space_phangan"]],
    note:"A one-night special. On other Sundays the usual salsa classes run at 19:00 and 20:00." }
},

"muay-thai": {
  q: "Rittisak Muay Thai Gym Koh Phangan", topic:"sport", img: "",
  he: { t:"שיעורי מוי תאי קבוצתיים", v:"שלוש חדרי כושר באי",
    about:["מוי תאי הוא אמנות הלחימה הלאומית של תאילנד, ובאי הזה מאמנים אותו ברצינות גם מתחילים גמורים. השיעור הקבוצתי פתוח לכולם — לא צריך ניסיון, לא צריך כושר מוקדם, וכן, גם בני 50 מתאמנים.",
           "מה קורה באימון ראשון: חימום ארוך, חבלים או ריצה, ואז טכניקה בסיסית — עמידה, ג׳אב, בעיטת רגל אחורית. לא תעלה לספארינג ביום הראשון, וכל מאמן שידחוף אותך לספארינג ביום הראשון זה סימן ללכת לחדר כושר אחר.",
           "תביא חבישות לידיים אם יש לך; אם אין, אפשר לקנות או לשכור במקום. כפפות בדרך כלל יש במקום. ותשתה הרבה יותר מים מכפי שאתה חושב — זה האי הלא נכון בשביל להתייבש.",
           "ועל הכבוד: לפני אימון מורידים נעליים, ולא דורכים על החבלים ולא עוברים מתחתיהם. זה לא פורמליות, זה המנהג המקומי, ושמירה עליו תשנה את האופן שבו מתייחסים אליך בחדר."],
    sched:[
      "Rittisak — שני עד שבת, 08:00–10:00 ו-16:00–18:00",
      "Chaysee — שני עד שבת, 08:00–10:00 ו-16:00–18:00. ראשון: אימונים פרטיים בלבד",
      "Worawut — שני עד שבת, 08:30–10:00 ו-16:00–17:30"],
    facts:[
      ["מחיר ב-Worawut","300฿ לשיעור · 2,500฿ לעשרה · 5,000฿ לחודש"],
      ["אימון פרטי ב-Worawut","600฿ לשיעור · 5,000฿ לעשרה · בין 11:00 ל-15:00"],
      ["יצירת קשר ב-Worawut","וואטסאפ 064 923 9725 · אינסטגרם @worawutmuaythaigym"]],
    note:"המחירים של Rittisak ו-Chaysee עדיין לא אצלנו. שווה לשאול אותם ישירות." },
  en: { t:"Muay Thai group classes", v:"Three gyms on the island",
    about:["Muay Thai is Thailand's national martial art, and on this island complete beginners are trained in it seriously. The group class is open to everyone — no experience needed, no base fitness needed, and yes, people in their fifties train too.",
           "What a first session looks like: a long warm-up, skipping or running, then basic technique — stance, jab, rear-leg kick. You will not spar on day one, and any gym that pushes a beginner into sparring on day one is a sign to go and train somewhere else.",
           "Bring hand wraps if you have them; if not, most gyms sell or lend them. Gloves are usually available on site. And drink far more water than you think you need — this is the wrong island to get dehydrated on.",
           "On respect: shoes come off before training, and you do not step on the ropes or climb under them. This is not formality, it is the local custom, and observing it changes how the room treats you."],
    sched:[
      "Rittisak — Monday to Saturday, 08:00–10:00 and 16:00–18:00",
      "Chaysee — Monday to Saturday, 08:00–10:00 and 16:00–18:00. Sunday: private training only",
      "Worawut — Monday to Saturday, 08:30–10:00 and 16:00–17:30"],
    facts:[
      ["Price at Worawut","300฿ per class · 2,500฿ for ten · 5,000฿ per month"],
      ["Private at Worawut","600฿ per lesson · 5,000฿ for ten · between 11:00 and 15:00"],
      ["Contact Worawut","WhatsApp 064 923 9725 · Instagram @worawutmuaythaigym"]],
    note:"We don't have prices for Rittisak and Chaysee yet. Worth asking them directly." }
},

"zipline": {
  q: "Phangan Zipline Koh Phangan", topic:"nature", img: "",
  he: { t:"זיפליין", v:"Phangan Zipline",
    about:["קו רוכסן בין עצים ביער של פנגן, עם כמה תחנות ומבט מלמעלה על חופה שלא רואים מהכביש. זה פחות אדרנלין ויותר נוף — מי שמחפש נפילה חופשית יתאכזב, ומי שמחפש חצי יום יפה ביער לא.",
           "הצוות מרכיב ומוודא את הרתמה בכל תחנה; אתה לא נוגע בציוד בעצמך. אם אתה חושש מגבהים, הסוד הוא פשוט להסתכל קדימה ולא למטה, והתחנה הראשונה תמיד הקלה ביותר.",
           "נעליים סגורות, בלי כפכפים. דברים מהכיסים נשארים למטה — טלפון שנופל מגובה הצמרות לא חוזר."],
    sched:["כל יום, 10:00 — מושב אחד ביום"],
    facts:[["הזמנה","חובה להזמין לפחות יום מראש, והתשלום מתבצע לפני ההגעה"]],
    note:"המחיר עדיין לא אצלנו — תשאלו אותם כשאתם מזמינים." },
  en: { t:"Zipline session", v:"Phangan Zipline",
    about:["A zipline strung between trees in Phangan's forest, with several stations and a view down over canopy you never see from the road. It is less adrenaline than it is scenery — anyone chasing a freefall will be disappointed, anyone wanting a good half-day in the jungle will not.",
           "The crew fits and checks your harness at every station; you never handle the gear yourself. If heights worry you, the trick is to look forward rather than down, and the first station is always the easiest.",
           "Closed shoes, no flip-flops. Empty your pockets before you go up — a phone dropped from canopy height does not come back."],
    sched:["Every day, 10:00 — one session per day"],
    facts:[["Booking","Must be booked at least a day ahead, and paid before you arrive"]],
    note:"We don't have the price yet — ask them when you book." }
},

"market-chaloklum": {
  q: "Chaloklum Sunday Market Koh Phangan", topic:"food", img: "",
  he: { t:"שוק ראשון בצ׳אלוקלום", v:"צ׳אלוקלום",
    about:["שוק הערב של צ׳אלוקלום, בכפר הדייגים בצפון האי. הוא קטן יותר מהשוק של תונג סאלה ולכן גם נעים יותר — אפשר לעבור את כולו פעמיים בלי להידחף.",
           "הדגים כאן הם הסיבה להגיע. זה כפר דייגים אמיתי, והדג נגמר לפני סוף הערב. מי שמגיע ב־17:00 בוחר; מי שמגיע ב־20:00 לוקח מה שנשאר.",
           "תביא מזומן קטן. חלק מהדוכנים לא יודעים לפרוט שטר של אלף באט ב־18:00, וזה יעלה לך סיבוב מיותר לכספומט."],
    sched:["כל יום ראשון, מ-17:00"], facts:[["כניסה","חופשית"]], note:"" },
  en: { t:"Sunday market", v:"Chaloklum",
    about:["Chaloklum's evening market, in the fishing village in the north of the island. It is smaller than the Thong Sala one and the better for it — you can walk the whole thing twice without being pushed.",
           "The fish is the reason to come. This is a working fishing village, and the good fish is gone before the evening ends. Arrive at 17:00 and you choose; arrive at 20:00 and you take what is left.",
           "Bring small notes. Plenty of stalls cannot break a thousand-baht note at six in the evening, and it will cost you a pointless trip to a cash machine."],
    sched:["Every Sunday, from 17:00"], facts:[["Entry","Free"]], note:"" }
},

"market-saturday": {
  q: "Thong Sala Walking Street Koh Phangan", topic:"food", img: "",
  he: { t:"שוק שבת בתונג סאלה", v:"תונג סאלה",
    about:["השוק הגדול של השבוע בתונג סאלה — אוכל, בגדים, פירות, קפה, ולפעמים מוזיקה חיה. זה האירוע שבו רואים את כל האי במקום אחד, גם את מי שלא יוצא מהבית כל השבוע.",
           "המנה שכדאי לחפש: רוטי. מי שעומד בתור הארוך ביותר הוא כנראה הנכון. ואם יש דוכן שמוכר רק דבר אחד — זה בדרך כלל הדוכן הטוב.",
           "תגיע רעב ובלי תוכניות. השוק עובד הכי טוב כשהולכים בו בלי מטרה."],
    sched:["כל שבת, מ-17:00"], facts:[["כניסה","חופשית"]],
    note:"השוק הזה מוכר גם בשם Walking Street וגם כשוק המקומי של תונג סאלה — למיטב ידיעתנו מדובר באותו אירוע." },
  en: { t:"Saturday market", v:"Thong Sala",
    about:["The week's big market in Thong Sala — food, clothes, fruit, coffee, and sometimes live music. This is where you see the whole island in one place, including the people who don't leave the house all week.",
           "The thing to look for is roti. Whoever has the longest queue is probably the right one. And if a stall sells only one thing, it is usually the good stall.",
           "Come hungry and without a plan. The market works best when you walk it with no particular aim."],
    sched:["Every Saturday, from 17:00"], facts:[["Entry","Free"]],
    note:"This market is known both as Walking Street and as the Thong Sala local market — as far as we know they are the same thing." }
},

"saudade": {
  q: "SAUDADE Sunset Beach Bar Koh Phangan", topic:"music", img: "",
  he: { t:"סנסט עם DJ ומופע אש", v:"SAUDADE Sunset Beach Bar",
    about:["שקיעה על החוף עם די־ג׳יי ומופע אש אחרי שהחושך יורד. זה לא מסיבה — זה הערב שלפני המסיבה, והוא לרוב הנעים יותר מהשניים.",
           "תגיע מוקדם מהשעה שכתובה. השקיעה היא העיקר, והיא לא מחכה לאף אחד. מי שמגיע בזמן מקבל די־ג׳יי טוב; מי שמגיע חצי שעה קודם מקבל גם את השמיים.",
           "מופע האש מתחיל כשחשוך מספיק, בדרך כלל שעה אחרי השקיעה. תשב רחוק מספיק כדי לא לחטוף ניצוץ — הרוח על החוף הזה משנה כיוון."],
    sched:["שלישי, 18:00–22:00 — סט DJ לשקיעה ומופע אש","שני — ערב סרטים על החוף"],
    facts:[], note:"השעה של ערב הסרטים בשני עדיין לא אצלנו." },
  en: { t:"Sunset DJ set and fire show", v:"SAUDADE Sunset Beach Bar",
    about:["Sunset on the beach with a DJ, and a fire show once it is properly dark. This is not a party — it is the evening before the party, and it is usually the nicer of the two.",
           "Arrive earlier than the listed time. The sunset is the point and it waits for nobody. Turn up on time and you get a good DJ; turn up half an hour early and you get the sky as well.",
           "The fire show starts when it is dark enough, usually an hour after sunset. Sit far enough back not to catch a spark — the wind on this beach changes its mind."],
    sched:["Tuesday, 18:00–22:00 — sunset DJ set and fire show","Monday — movie night on the beach"],
    facts:[], note:"We don't have the time for Monday's movie night yet." }
},

"drum-circle": {
  q: "Zen Beach Koh Phangan", topic:"music", img: "",
  he: { t:"מעגל תופים בזן ביץ׳", v:"זן ביץ׳",
    about:["מעגל תופים על זן ביץ׳ בשקיעה של יום שישי. אין כניסה, אין רשימה, ואין מי שמנצח — אנשים מביאים תוף, יושבים במעגל, ומתחילים.",
           "אם אין לך תוף, בוא בלי. תמיד יש כמה כלים מיותרים ומישהו ישמח להעביר לך אחד, ובכל מקרה חצי מהמעגל פשוט יושב ומקשיב.",
           "אין צורך בניסיון. תמצא דופק אחד פשוט ותישאר עליו — זה מה שמחזיק מעגל תופים, לא הסולו. מי שמנסה להרשים הוא בדרך כלל זה שמפרק את הקצב."],
    sched:["כל שישי, מ-18:00"], facts:[["כניסה","חופשית"]], note:"" },
  en: { t:"Drum circle", v:"Zen Beach",
    about:["A drum circle on Zen Beach at Friday sunset. No entry, no list, nobody conducting — people bring a drum, sit in a circle, and start.",
           "If you don't have a drum, come anyway. There are always a few spare instruments and someone glad to hand you one, and half the circle is just sitting and listening in any case.",
           "No experience needed. Find one simple pulse and stay on it — that is what holds a drum circle together, not the solos. Whoever is trying to impress is usually the one breaking the groove."],
    sched:["Every Friday, from 18:00"], facts:[["Entry","Free"]], note:"" }
},

"rasta-home": {
  q: "Rasta Home Koh Phangan", topic:"music", img: "",
  he: { t:"ערב מוזיקה ב-Rasta Home", v:"Rasta Home",
    about:["ערב מוזיקה ב־Rasta Home, פעמיים בשבוע, מ־19:30 והלאה. זה מקום קטן ולא מתוכנן מדי — לפעמים זו הופעה, לפעמים זה ג׳אם, ולפעמים זה פשוט מישהו עם גיטרה.",
           "זה אחד המקומות הבודדים באי שבהם הערב נגמר מתי שהוא נגמר ולא בשעה שרשומה. אל תתכנן אחריו משהו.",
           "אם אתה מנגן — תביא כלי. כאן זה עובד ככה."],
    sched:["שני ושישי, 19:30 עד 02:00"], facts:[], note:"" },
  en: { t:"Night session at Rasta Home", v:"Rasta Home",
    about:["A music night at Rasta Home, twice a week, from 19:30 onwards. It is a small place and not over-programmed — sometimes it is a set, sometimes a jam, and sometimes just someone with a guitar.",
           "It is one of the few places on the island where the evening ends when it ends rather than at a listed hour. Don't plan anything after it.",
           "If you play, bring your instrument. That is how it works here."],
    sched:["Monday and Friday, 19:30 until 02:00"], facts:[], note:"" }
},

"body-combat": {
  q: "Ready To Move Koh Phangan", topic:"sport", img: "",
  he: { t:"באדי קומבט", v:"Ready To Move",
    about:["באדי קומבט הוא אימון קרדיו שבנוי כולו מתנועות של אמנויות לחימה — אגרופים, בעיטות, חסימות וברכיים — מסודרות לכוריאוגרפיה על מוזיקה. חצי שיעור ריקוד, חצי אימון אגרוף.",
           "אין מגע, ואין יריב. אתה עובד מול האוויר, וזה בדיוק מה שהופך אותו לנגיש: אין ממי לפחד, אין פציעות מהתנגשות, ואף אחד לא בודק לך את הטכניקה. מי שמעולם לא התקרב לחדר לחימה נכנס לכאן בלי בעיה.",
           "זה גם אומר שלא תלמד כאן להילחם, וחשוב שתדע את זה מראש. מי שרוצה מוי תאי אמיתי — יש באי חדרי כושר בדיוק בשביל זה. באדי קומבט הוא אימון כושר בשפה של לחימה, וזה בדיוק מה שהוא מבטיח.",
           "בשיעור הראשון לא תספיק את הכוריאוגרפיה, וזה נורמלי לגמרי. תתפוס קודם את הרגליים — הידיים יגיעו אחר כך. ואל תיתן כוח מלא בכל מכה; זה מה ששורף אנשים אחרי עשר דקות ומשאיר אותם בצד.",
           "מה להביא: נעלי ספורט — לא יחפים, יש הרבה סיבובים על כרית כף הרגל והברך משלמת על זה — מים, ומגבת. בגדים שלא מגבילים את הכתפיים."],
    sched:["17:00–18:00 — שיעור"],
    price:[["שיעור","חינם"]], p:"חינם",
    facts:[["המקום","Ready To Move"]],
    note:"" },
  en: { t:"Body Combat", v:"Ready To Move",
    about:["Body Combat is a cardio workout built entirely from martial-arts movement — punches, kicks, blocks and knees — set to choreography over music. Half dance class, half boxing session.",
           "There is no contact and no opponent. You work against the air, and that is exactly what makes it approachable: nobody to be afraid of, no collision injuries, and nobody checking your technique. People who have never gone near a fight gym walk straight into this one.",
           "It also means you will not learn to fight here, and it is worth knowing that going in. If you want real Muay Thai, the island has gyms for exactly that. Body Combat is a fitness class in the language of fighting, which is precisely what it promises.",
           "You will not keep up with the choreography in your first class, and that is completely normal. Get the feet first — the arms come later. And don't put full power into every strike; that is what burns people out ten minutes in and leaves them standing at the side.",
           "What to bring: trainers — not bare feet, there is a lot of pivoting on the ball of the foot and the knee pays for it — water, and a towel. Clothes that don't restrict your shoulders."],
    sched:["17:00–18:00 — class"],
    price:[["Class","Free"]], p:"Free",
    facts:[["Venue","Ready To Move"]],
    note:"" }
},
"salsa-sunday": {
  q: "Love Space Koh Phangan", topic:"dance", img: "",
  he: { t:"ערב סלסה", v:"Love Space (ex Sushi Love)",
    about:["סלסה היא הריקוד הכי חברותי שקיים, ובערב אחד היא תלמד אותך יותר על עצמך מכל מה שציפית. היא מהירה, היא עליזה, והכי חשוב — היא סולחת. פספסת צעד? הקצב חוזר אליך אחרי שמונה ספירות ואתה שוב בפנים.",
           "בשיעור הראשון לא תלמד לסובב אף אחד באוויר. תלמד ללכת בקצב, ולהעביר משקל מרגל לרגל בזמן. זה נשמע מעט וזה הכול — כל מה שבא אחר כך נבנה על ההליכה הזאת. מי שמגיע עם ציפייה לפירוטכניקה יוצא מתוסכל, ומי שמגיע ללמוד ללכת יוצא רוקד.",
           "מחליפים בני ובנות זוג כל כמה דקות, וזה לא נימוס אלא שיטת לימוד. כל גוף מוביל ומגיב קצת אחרת, וההחלפות מכריחות אותך להקשיב במקום לשנן רצף. לכן באמת לא צריך להגיע עם מישהו — רוב האנשים בחדר הגיעו לבד.",
           "מה להביא: משהו שאפשר להזיע בו, ובקבוק מים. נעליים שמחליקות קצת על הרצפה עדיפות על נעלי ספורט שנתקעות — סנדל עם רצועה אחורית עובד מצוין. והכי חשוב, תגיע לחלק של הסושיאל גם אם אתה בטוח שאתה לא מוכן. אתה מוכן."],
    sched:["19:00 — שיעור מתחילים","20:00 — מתקדמים וסושיאל"],
    price:PRICE.he, p:PLINE.he,
    facts:[["המקום","Love Space, לשעבר Sushi Love"],["אינסטגרם","@love_space_phangan"]],
    note:"" },
  en: { t:"Salsa night", v:"Love Space (ex Sushi Love)",
    about:["Salsa is the most sociable dance there is, and one evening of it will teach you more about yourself than you expected. It is fast, it is bright, and above all it is forgiving. Missed a step? The count comes back around in eight and you are in again.",
           "In your first class you will not learn to spin anyone through the air. You will learn to walk in time, and to shift your weight from foot to foot on the beat. That sounds like very little and it is everything — all the rest is built on that walk. People who arrive expecting fireworks leave frustrated; people who arrive to learn to walk leave dancing.",
           "Partners rotate every few minutes. That is not etiquette, it is the teaching method: every body leads and answers a little differently, and rotating forces you to listen rather than memorise a sequence. It is also why you genuinely do not need to bring anyone — most of the room came alone.",
           "What to bring: something you can sweat in, and water. Shoes that slide a little beat trainers that grip and catch your knee — a sandal with a back strap works well. And stay for the social even if you are certain you are not ready. You are ready."],
    sched:["19:00 — beginners class","20:00 — improvers and social"],
    price:PRICE.en, p:PLINE.en,
    facts:[["Venue","Love Space, formerly Sushi Love"],["Instagram","@love_space_phangan"]],
    note:"" }
},

"bachata-monday": {
  q: "Love Space Koh Phangan", topic:"dance", img: "",
  he: { t:"ערב באצ׳טה", v:"Love Space (ex Sushi Love)",
    about:["באצ׳טה היא ארבעה צעדים ושעות של הקשבה. היא איטית מסלסה וקרובה ממנה, ובדיוק בגלל זה היא מפחידה אנשים בשיעור הראשון — ואז הופכת לריקוד שהם הכי אוהבים.",
           "הצעד הבסיסי: שלושה צעדים הצידה, ובספירה הרביעית הירך עולה. זהו. באמת זהו. מה שלוקח זמן זה לא הצעדים — זה ללמוד להוריד את הכתפיים ולהפסיק לנסות לשלוט בכל תנועה.",
           "ומילה על קרבה, כי זה מה שכולם חושבים עליו ולא שואלים: המרחק בין שני רוקדים נקבע תמיד על ידי מי שמרגיש פחות בנוח. אפשר לרקוד באצ׳טה מצוינת במרחק של זרוע שלמה, אף אחד לא יסתכל עליך מוזר, ומורה טוב אומר את זה בקול בשיעור הראשון.",
           "אם רקדת סלסה — תצטרך להאט, וזה יהיה החלק הקשה. באצ׳טה לא מתגמלת מהירות. היא מתגמלת את מי שמוכן להישאר רגע אחד יותר מדי בתוך תנועה."],
    sched:["19:00 — שיעור מתחילים","20:00 — מתקדמים וסושיאל"],
    price:PRICE.he, p:PLINE.he,
    facts:[["המקום","Love Space, לשעבר Sushi Love"],["אינסטגרם","@love_space_phangan"]],
    note:"" },
  en: { t:"Bachata night", v:"Love Space (ex Sushi Love)",
    about:["Bachata is four steps and hours of listening. It is slower than salsa and closer than salsa, and that is exactly why it frightens people in their first class — and then becomes the dance they love most.",
           "The basic step: three steps to the side, and on the fourth count the hip lifts. That is it. Genuinely, that is it. What takes time is not the footwork — it is learning to drop your shoulders and stop trying to control every movement.",
           "A word about closeness, because everyone thinks about it and nobody asks: the distance between two dancers is always set by whoever is less comfortable. You can dance excellent bachata at full arm's length, nobody will look at you strangely, and a good teacher says so out loud in the first class.",
           "If you have danced salsa, you will have to slow down, and that will be the hard part. Bachata does not reward speed. It rewards staying inside a movement one beat longer than feels necessary."],
    sched:["19:00 — beginners class","20:00 — improvers and social"],
    price:PRICE.en, p:PLINE.en,
    facts:[["Venue","Love Space, formerly Sushi Love"],["Instagram","@love_space_phangan"]],
    note:"" }
},

"zouk-tuesday": {
  q: "Haad Yao Bayview Resort Koh Phangan", topic:"dance", img: "",
  he: { t:"ערב זוק", v:"Haad Yao Bayview Resort",
    about:["זוק ברזילאי הוא ריקוד של גלים. התנועה לא נגמרת בצעד — היא ממשיכה דרך הברכיים, דרך עמוד השדרה, ולפעמים דרך השיער. זה הריקוד שאנשים עוצרים להסתכל עליו בלי לדעת מה שמם רואים.",
           "הוא איטי יותר מסלסה ומבאצ׳טה, ואל תטעה לחשוב שאיטי זה קל. בזוק אין לאן להתחבא. כל העברת משקל נראית, וזו בדיוק הסיבה שהוא מלמד אותך לרקוד טוב יותר גם בכל ריקוד אחר.",
           "בשיעור הראשון לא נוגעים בתנועות ראש. מתחילים בהליכה, בהעברת משקל ובדחיפה והמשיכה הבסיסית, כי כל התנועות הגדולות בנויות על זה. מי שמנסה לקפוץ ישר לגלים נפצע או מתייאש, ולרוב שניהם.",
           "ובאמת חשוב: תנועות הראש והצוואר בזוק נלמדות לאט, בשליטה, ואף פעם לא בכוח. אם משהו כואב — זה לא נכון. תגיד למורה, הוא יעדכן את התנועה. צוואר זה לא מקום להתעקש בו.",
           "למי שמגיע מסלסה: תצטרך להאט, ותשנא את זה שבועיים. אחר כך זה ייפתח."],
    sched:["18:30 — שיעור למתחילים לגמרי","19:30 — מתקדמים וסושיאל"],
    price:PRICE_ZOUK.he, p:PLINE_ZOUK.he,
    facts:[["המקום","Haad Yao Bayview Resort, על החוף"]],
    note:"" },
  en: { t:"Zouk night", v:"Haad Yao Bayview Resort",
    about:["Brazilian zouk is a dance of waves. The movement does not end with the step — it carries on through the knees, through the spine, and sometimes through the hair. This is the dance people stop to watch without knowing what they are looking at.",
           "It is slower than salsa and bachata, and do not mistake slow for easy. In zouk there is nowhere to hide. Every weight change is visible, which is exactly why it makes you a better dancer in every other style too.",
           "The first class does not touch head movement. It starts with walking, with weight transfer, and with the basic push and pull, because every large movement is built on those. People who try to jump straight to the waves get hurt or get discouraged, and usually both.",
           "And this matters: head and neck movement in zouk is taught slowly, under control, and never by force. If something hurts, it is wrong. Tell the teacher and they will adapt it. A neck is not a thing to be stubborn about.",
           "Coming from salsa? You will have to slow down, and you will hate it for a fortnight. Then it opens up."],
    sched:["18:30 — absolute beginners class","19:30 — improvers and social"],
    price:PRICE_ZOUK.en, p:PLINE_ZOUK.en,
    facts:[["Venue","Haad Yao Bayview Resort, on the beach"]],
    note:"" }
},

"kizomba-wednesday": {
  q: "Love Space Koh Phangan", topic:"dance", img: "",
  he: { t:"ערב קיזומבה", v:"Love Space (ex Sushi Love)",
    about:["קיזומבה היא ריקוד אנגולי, והיא כנראה האיטית והקרובה מכל מה שתמצא באי. אין בה סיבובים ראוותניים ואין בה תנועות גדולות. יש בה הליכה — והליכה אחת טובה בקיזומבה לוקחת שנים.",
           "ההובלה בקיזומבה לא מגיעה מהידיים אלא מהמרכז ומהחזה. זה אומר שני דברים: אי אפשר לזייף אותה, ואי אפשר למהר אותה. זה גם אומר שמי שחושב שהוא לא מוזיקלי מגלה בקיזומבה שהוא כן — פשוט לאט.",
           "המוזיקה עוזרת. היא כבדה, יש בה דופק נמוך וברור, והיא כמעט גוררת את הגוף לקצב גם בלי שתתכוון. תעמוד בצד חמש דקות ותקשיב לפני שאתה נכנס; זה שווה יותר מחצי שיעור.",
           "על קרבה, שוב ובמפורש: קיזומבה נרקדת קרוב, אבל המרחק נקבע תמיד על ידי מי שמרגיש פחות בנוח. אפשר ללמוד את כל הבסיס במסגרת פתוחה לגמרי. מי שמנסה לקבוע לך את המרחק — פשוט אל תרקוד איתו שוב."],
    sched:["19:00 — שיעור מתחילים","20:00 — מתקדמים וסושיאל"],
    price:PRICE.he, p:PLINE.he,
    facts:[["המקום","Love Space, לשעבר Sushi Love"],["אינסטגרם","@love_space_phangan"]],
    note:"" },
  en: { t:"Kizomba night", v:"Love Space (ex Sushi Love)",
    about:["Kizomba is an Angolan dance, and it is probably the slowest and closest thing you will find on this island. There are no show spins and no big shapes. There is walking — and one good kizomba walk takes years.",
           "The lead does not come from the hands but from the centre and the chest. That means two things: it cannot be faked, and it cannot be rushed. It also means people who are sure they are unmusical discover in kizomba that they are not — just slow.",
           "The music does a lot of the work. It is heavy, with a low clear pulse, and it pulls the body into time almost without your permission. Stand at the side for five minutes and listen before you join; it is worth more than half a class.",
           "On closeness, again and plainly: kizomba is danced close, but the distance is always set by whoever is less comfortable. You can learn the entire basis in a fully open frame. Anyone who tries to set that distance for you — simply don't dance with them again."],
    sched:["19:00 — beginners class","20:00 — improvers and social"],
    price:PRICE.en, p:PLINE.en,
    facts:[["Venue","Love Space, formerly Sushi Love"],["Instagram","@love_space_phangan"]],
    note:"" }
},

"bachata-thursday": {
  q: "Love Space Koh Phangan", topic:"dance", img: "",
  he: { t:"ערב באצ׳טה", v:"Love Space (ex Sushi Love)",
    about:["הערב השני של השבוע לבאצ׳טה, ולרוב הוא נעים יותר למתחילים — חלק מהאנשים כבר רקדו ביום שני, האווירה פחות טרייה ויותר מגובשת.",
           "אם זו הפעם הראשונה שלך, אל תדאג שפספסת את יום שני. השיעור למתחילים מתחיל מאפס בכל פעם, ובריקודים חברתיים אין סילבוס שרודפים אחריו. נכנסים באמצע, תמיד.",
           "ואם כבר היית בשני — תבוא גם היום. שום דבר לא משפר ריקוד זוגי כמו שתי פעמים בשבוע במקום אחת. הגוף זוכר דברים בין שלישי לרביעי שהוא שוכח בין שני לשני."],
    sched:["19:00 — שיעור מתחילים","20:00 — מתקדמים וסושיאל"],
    price:PRICE.he, p:PLINE.he,
    facts:[["המקום","Love Space, לשעבר Sushi Love"],["אינסטגרם","@love_space_phangan"]],
    note:"" },
  en: { t:"Bachata night", v:"Love Space (ex Sushi Love)",
    about:["The week's second bachata night, and usually the gentler one for beginners — some of the room danced on Monday, so the atmosphere is less brand-new and more settled.",
           "If this is your first time, don't worry that you missed Monday. The beginners class starts from zero every week; social dancing has no syllabus to catch up with. You join in the middle, always.",
           "And if you were there on Monday, come again. Nothing improves a partner dance like twice a week instead of once. The body remembers things between Tuesday and Thursday that it forgets between one Monday and the next."],
    sched:["19:00 — beginners class","20:00 — improvers and social"],
    price:PRICE.en, p:PLINE.en,
    facts:[["Venue","Love Space, formerly Sushi Love"],["Instagram","@love_space_phangan"]],
    note:"" }
}
,


/* ------------------------------------------------------------------
   Classes and gatherings other people on the island run every week.
   Everything below was read off each venue's own public listing for the
   week of 30 Nov - 5 Dec 2026. Only days actually seen are listed, which
   is why none of these carries a Sunday: Sunday was not checked.
   ------------------------------------------------------------------ */
 "yoga-aum-hatha": {
  q: "Aum Sound Healing Center Koh Phangan", topic:"yoga", img: "",
  he: { t:"שיעור האטה יוגה", v:"Aum Sound Healing Center",
    about:["האטה קלאסי: תנוחות שמחזיקים בהן, נשימה איטית, בלי מוזיקה שמכתיבה קצב. זה שיעור הבוקר הקבוע של Aum, ואפשר להגיע בלי להירשם."],
    sched:["שני, שלישי, חמישי ושבת ב-09:30"],
    price:[["Drop-in", "฿400"]],
    note:"היום, השעה והמחיר הם של המקום עצמו, כפי שפורסמו לשבוע של 30 בנובמבר 2026. לוחות הזמנים באי זזים עם העונה, ולכן שווה לשלוח הודעה לפני שנוסעים במיוחד." },
  en: { t:"Hatha yoga class", v:"Aum Sound Healing Center",
    about:["Classic hatha: held postures, slow breath, no music to chase. It is the house morning class at Aum, and you can walk in."],
    sched:["Monday, Tuesday, Thursday and Saturday at 09:30"],
    price:[["Drop-in", "฿400"]],
    note:"Day, time and price are the venue's own, as published for the week of 30 November 2026. Schedules on the island move with the season, so it is worth a message before you travel across for it." }
 },
 "yoga-samma-hatha": {
  q: "Samma Karuna Koh Phangan", topic:"yoga", img: "",
  he: { t:"האטה יוגה מסורתי", v:"Samma Karuna",
    about:["ב-Samma Karuna מלמדים האטה בדרך הארוכה — קודם יישור, אחר כך נשימה, ואז החזקה. תשעים דקות, בלי הרשמה מראש."],
    sched:["שני וחמישי ב-09:30"],
    price:[["Drop-in", "฿450"]],
    note:"היום, השעה והמחיר הם של המקום עצמו, כפי שפורסמו לשבוע של 30 בנובמבר 2026. לוחות הזמנים באי זזים עם העונה, ולכן שווה לשלוח הודעה לפני שנוסעים במיוחד." },
  en: { t:"Traditional hatha yoga", v:"Samma Karuna",
    about:["Samma Karuna teaches hatha the long way round - alignment first, then breath, then holding. Ninety minutes, drop-in."],
    sched:["Monday and Thursday at 09:30"],
    price:[["Drop-in", "฿450"]],
    note:"Day, time and price are the venue's own, as published for the week of 30 November 2026. Schedules on the island move with the season, so it is worth a message before you travel across for it." }
 },
 "yoga-ananda-beginner": {
  q: "Ananda Yoga & Detox Koh Phangan", topic:"yoga", img: "",
  he: { t:"יוגה למתחילים", v:"Ananda Yoga & Detox",
    about:["שיעור מתחילים אמיתי, לא גרסה קלה של שיעור מתקדמים. מזרנים יש במקום, אין מה להביא ואין מה להזמין."],
    sched:["שני ושישי ב-09:45"],
    price:[["Drop-in", "฿400"]],
    note:"היום, השעה והמחיר הם של המקום עצמו, כפי שפורסמו לשבוע של 30 בנובמבר 2026. לוחות הזמנים באי זזים עם העונה, ולכן שווה לשלוח הודעה לפני שנוסעים במיוחד." },
  en: { t:"Beginner yoga", v:"Ananda Yoga & Detox",
    about:["A genuine beginners class, not an easy version of an advanced one. Mats are there, nothing to bring, nothing to book."],
    sched:["Monday and Friday at 09:45"],
    price:[["Drop-in", "฿400"]],
    note:"Day, time and price are the venue's own, as published for the week of 30 November 2026. Schedules on the island move with the season, so it is worth a message before you travel across for it." }
 },
 "yoga-samma-yin": {
  q: "Samma Karuna Koh Phangan", topic:"yoga", img: "",
  he: { t:"יין יוגה בשקיעה", v:"Samma Karuna",
    about:["יין הוא ההפך מאימון: קומץ תנוחות על הרצפה, כל אחת מוחזקת דקות ארוכות, ועובדות על רקמת החיבור ולא על השריר."],
    sched:["שני ושבת ב-16:30"],
    price:[["Drop-in", "฿450"]],
    note:"היום, השעה והמחיר הם של המקום עצמו, כפי שפורסמו לשבוע של 30 בנובמבר 2026. לוחות הזמנים באי זזים עם העונה, ולכן שווה לשלוח הודעה לפני שנוסעים במיוחד." },
  en: { t:"Sunset yin yoga", v:"Samma Karuna",
    about:["Yin is the opposite of a workout: a handful of floor postures, each held for minutes, working on connective tissue rather than muscle."],
    sched:["Monday and Saturday at 16:30"],
    price:[["Drop-in", "฿450"]],
    note:"Day, time and price are the venue's own, as published for the week of 30 November 2026. Schedules on the island move with the season, so it is worth a message before you travel across for it." }
 },
 "yoga-acro-jam": {
  q: "Zen Beach Koh Phangan", topic:"yoga", img: "",
  he: { t:"אקרו יוגה — ג׳אם פתוח", v:"Happy Beach",
    about:["ג׳אם פתוח על החול, לא שיעור. מתחילים מקבלים תפיסה וליווי ממי שנמצא שם; אפשר לבוא לבד, יחברו אותך לזוג."],
    sched:["שני, שלישי, שישי ושבת ב-17:00"],
    price:[["Free", "Free"]],
    note:"היום, השעה והמחיר הם של המקום עצמו, כפי שפורסמו לשבוע של 30 בנובמבר 2026. לוחות הזמנים באי זזים עם העונה, ולכן שווה לשלוח הודעה לפני שנוסעים במיוחד." },
  en: { t:"Acro yoga jam", v:"Happy Beach",
    about:["An open jam on the sand, not a class. Beginners get caught and spotted by whoever is there; come alone, you will be paired up."],
    sched:["Monday, Tuesday, Friday and Saturday at 17:00"],
    price:[["Free", "Free"]],
    note:"Day, time and price are the venue's own, as published for the week of 30 November 2026. Schedules on the island move with the season, so it is worth a message before you travel across for it." }
 },
 "med-osho": {
  q: "Samma Karuna Koh Phangan", topic:"meditation", img: "",
  he: { t:"מדיטציית OSHO דינמית", v:"Samma Karuna",
    about:["זו לא ישיבה. חמישה שלבים — נשימה כאוטית, קתרזיס, קפיצות, עצירה, ושקט — והשקט שבסוף הוא כל הסיבה לרעש שלפניו."],
    sched:["שני עד שבת ב-08:00"],
    price:[["Drop-in", "฿300"]],
    note:"היום, השעה והמחיר הם של המקום עצמו, כפי שפורסמו לשבוע של 30 בנובמבר 2026. לוחות הזמנים באי זזים עם העונה, ולכן שווה לשלוח הודעה לפני שנוסעים במיוחד." },
  en: { t:"OSHO dynamic meditation", v:"Samma Karuna",
    about:["Not a sitting practice. Five stages - chaotic breathing, catharsis, jumping, freeze, silence - and the silence at the end is the point of the noise before it."],
    sched:["Monday to Saturday at 08:00"],
    price:[["Drop-in", "฿300"]],
    note:"Day, time and price are the venue's own, as published for the week of 30 November 2026. Schedules on the island move with the season, so it is worth a message before you travel across for it." }
 },
 "med-metta": {
  q: "Samma Karuna Koh Phangan", topic:"meditation", img: "",
  he: { t:"מטה: מדיטציית חסד", v:"Samma Karuna",
    about:["תרגול המטה המסורתי: משפט שחוזר קודם כלפי עצמך ואז כלפי חוץ, עד שהוא מגיע גם לאנשים שהיית מעדיף לדלג עליהם. בתרומה."],
    sched:["שלישי וחמישי ב-11:45"],
    price:[["Donation", "By donation"]],
    note:"היום, השעה והמחיר הם של המקום עצמו, כפי שפורסמו לשבוע של 30 בנובמבר 2026. לוחות הזמנים באי זזים עם העונה, ולכן שווה לשלוח הודעה לפני שנוסעים במיוחד." },
  en: { t:"Metta: loving-kindness meditation", v:"Samma Karuna",
    about:["The traditional metta practice: a phrase repeated towards yourself first, then outwards, until it reaches people you would rather not include. Donation based."],
    sched:["Tuesday and Thursday at 11:45"],
    price:[["Donation", "By donation"]],
    note:"Day, time and price are the venue's own, as published for the week of 30 November 2026. Schedules on the island move with the season, so it is worth a message before you travel across for it." }
 },
 "med-gong-aum": {
  q: "Aum Sound Healing Center Koh Phangan", topic:"meditation", img: "",
  he: { t:"סאונד הילינג עדין", v:"Aum Sound Healing Center",
    about:["נשכבים והחדר מנוגן לעברך — גונגים, קערות, הרמוניות. ב-Aum זה קורה פעמיים ביום, בבוקר המאוחר ואחר הצהריים."],
    sched:["שני, רביעי ושישי ב-11:30", "שני, רביעי ושישי ב-16:30"],
    price:[["Drop-in", "฿600"]],
    note:"היום, השעה והמחיר הם של המקום עצמו, כפי שפורסמו לשבוע של 30 בנובמבר 2026. לוחות הזמנים באי זזים עם העונה, ולכן שווה לשלוח הודעה לפני שנוסעים במיוחד." },
  en: { t:"Gentle sound healing", v:"Aum Sound Healing Center",
    about:["You lie down and the room is played at you - gongs, bowls, overtones. Aum runs it twice a day, late morning and late afternoon."],
    sched:["Monday, Wednesday and Friday at 11:30", "Monday, Wednesday and Friday at 16:30"],
    price:[["Drop-in", "฿600"]],
    note:"Day, time and price are the venue's own, as published for the week of 30 November 2026. Schedules on the island move with the season, so it is worth a message before you travel across for it." }
 },
 "med-candlelight": {
  q: "Koh Phangan", topic:"meditation", img: "",
  he: { t:"סאונד הילינג לאור נרות", v:"Breath Body Balance",
    about:["איפוס של סוף יום, לא טקס: שעה על הגב בחדר באור נרות, בזמן שהכלים עושים את העבודה. כדאי להזמין מראש, החדר קטן."],
    sched:["שלישי, חמישי ושבת ב-20:30"],
    price:[["Booking required", "฿500"]],
    note:"היום, השעה והמחיר הם של המקום עצמו, כפי שפורסמו לשבוע של 30 בנובמבר 2026. לוחות הזמנים באי זזים עם העונה, ולכן שווה לשלוח הודעה לפני שנוסעים במיוחד." },
  en: { t:"Candlelight sound healing", v:"Breath Body Balance",
    about:["An evening reset rather than a ceremony: an hour on your back in a candlelit room while the instruments do the work. Book ahead, the room is small."],
    sched:["Tuesday, Thursday and Saturday at 20:30"],
    price:[["Booking required", "฿500"]],
    note:"Day, time and price are the venue's own, as published for the week of 30 November 2026. Schedules on the island move with the season, so it is worth a message before you travel across for it." }
 },
 "heal-sauna-ice": {
  q: "HEXAGON Koh Phangan", topic:"healing", img: "",
  he: { t:"סאונה ואמבט קרח בערב", v:"HEXAGON",
    about:["חם, אחר כך קר מאוד, ושוב חם, בחוץ, ארבעה ערבים בשבוע. בלי מדריך ובלי טקס — נכנסים כשמוכנים ויוצאים כשלא."],
    sched:["רביעי, חמישי, שישי ושבת ב-16:00"],
    price:[["Walk-in", "฿300"]],
    note:"היום, השעה והמחיר הם של המקום עצמו, כפי שפורסמו לשבוע של 30 בנובמבר 2026. לוחות הזמנים באי זזים עם העונה, ולכן שווה לשלוח הודעה לפני שנוסעים במיוחד." },
  en: { t:"Evening sauna and ice bath", v:"HEXAGON",
    about:["Hot, then very cold, then hot again, outdoors, four evenings a week. No instructor and no ceremony - you go in when you are ready and get out when you are not."],
    sched:["Wednesday, Thursday, Friday and Saturday at 16:00"],
    price:[["Walk-in", "฿300"]],
    note:"Day, time and price are the venue's own, as published for the week of 30 November 2026. Schedules on the island move with the season, so it is worth a message before you travel across for it." }
 },
 "heal-rebirthing": {
  q: "Orion Healing Koh Phangan", topic:"healing", img: "",
  he: { t:"נשימה מעגלית — ריברת׳ינג", v:"Orion Healing",
    about:["שעתיים של נשימה רציפה עם מנחה בחדר. זה פיזי וזה יכול להעלות דברים, ובדיוק בשביל זה מישהו נשאר איתך לאורך כל התהליך."],
    sched:["רביעי ושישי ב-17:00"],
    price:[["Drop-in", "฿800"]],
    note:"היום, השעה והמחיר הם של המקום עצמו, כפי שפורסמו לשבוע של 30 בנובמבר 2026. לוחות הזמנים באי זזים עם העונה, ולכן שווה לשלוח הודעה לפני שנוסעים במיוחד." },
  en: { t:"Rebirthing breathwork", v:"Orion Healing",
    about:["Two hours of connected breathing with a facilitator in the room. It is physical and it can bring things up, which is why someone stays with you through it."],
    sched:["Wednesday and Friday at 17:00"],
    price:[["Drop-in", "฿800"]],
    note:"Day, time and price are the venue's own, as published for the week of 30 November 2026. Schedules on the island move with the season, so it is worth a message before you travel across for it." }
 },
 "heal-icebath-siam": {
  q: "Koh Phangan", topic:"healing", img: "",
  he: { t:"נשימה ואמבט קרח", v:"Home of Siam",
    about:["קודם תרגילי נשימה ואחר כך הקרח — בסדר הזה, כי הנשימה היא מה שהופך את הקור לאפשרי. שעתיים, אחר הצהריים."],
    sched:["רביעי ושישי ב-13:45"],
    price:[["Drop-in", "฿700"]],
    note:"היום, השעה והמחיר הם של המקום עצמו, כפי שפורסמו לשבוע של 30 בנובמבר 2026. לוחות הזמנים באי זזים עם העונה, ולכן שווה לשלוח הודעה לפני שנוסעים במיוחד." },
  en: { t:"Breathwork and ice bath", v:"Home of Siam",
    about:["Breathing drills first, the ice second - in that order, because the breathing is what makes the cold survivable. Two hours, afternoon."],
    sched:["Wednesday and Friday at 13:45"],
    price:[["Drop-in", "฿700"]],
    note:"Day, time and price are the venue's own, as published for the week of 30 November 2026. Schedules on the island move with the season, so it is worth a message before you travel across for it." }
 },
 "heal-constellations": {
  q: "Koh Phangan", topic:"healing", img: "",
  he: { t:"קונסטלציה משפחתית", v:"Chaloklum",
    about:["שיטה קבוצתית שבה אנשים אחרים מייצגים בני משפחה שלך, ואתה מסתכל על התמונה מבחוץ. שעתיים וחצי, בהרשמה מראש."],
    sched:["רביעי ושישי ב-10:00"],
    price:[["Booking required", "฿600"]],
    note:"היום, השעה והמחיר הם של המקום עצמו, כפי שפורסמו לשבוע של 30 בנובמבר 2026. לוחות הזמנים באי זזים עם העונה, ולכן שווה לשלוח הודעה לפני שנוסעים במיוחד." },
  en: { t:"Family constellations", v:"Chaloklum",
    about:["A group method where other people stand in for members of your family while you watch the shape of it from outside. Two and a half hours, booking required."],
    sched:["Wednesday and Friday at 10:00"],
    price:[["Booking required", "฿600"]],
    note:"Day, time and price are the venue's own, as published for the week of 30 November 2026. Schedules on the island move with the season, so it is worth a message before you travel across for it." }
 },
 "craft-cooking-chilli": {
  q: "Koh Phangan", topic:"workshops", img: "",
  he: { t:"סדנת בישול תאילנדי: ממחית קארי", v:"Chilli Restaurant",
    about:["כתישת המחית ביד במכתש היא רוב השיעור, וזה גם החלק שמסביר למה קארי מהצנצנת טועם איך שהוא טועם. כל יום, בהזמנה מראש."],
    sched:["שני עד שבת ב-12:00"],
    price:[["Booking required", "฿1,500"]],
    note:"היום, השעה והמחיר הם של המקום עצמו, כפי שפורסמו לשבוע של 30 בנובמבר 2026. לוחות הזמנים באי זזים עם העונה, ולכן שווה לשלוח הודעה לפני שנוסעים במיוחד." },
  en: { t:"Thai cooking class: make your own curry paste", v:"Chilli Restaurant",
    about:["Pounding the paste by hand in a mortar is most of the class, and it is the part that explains why shop-bought curry tastes the way it does. Daily, book ahead."],
    sched:["Monday to Saturday at 12:00"],
    price:[["Booking required", "฿1,500"]],
    note:"Day, time and price are the venue's own, as published for the week of 30 November 2026. Schedules on the island move with the season, so it is worth a message before you travel across for it." }
 },
 "craft-jewellery": {
  q: "Koh Phangan", topic:"workshops", img: "",
  he: { t:"סדנת תכשיטים", v:"Wear It",
    about:["הסדנה הזולה באי ב-199 באט — מתיישבים, בוחרים חומרים, והולכים עם מה שהכנתם. אפשר להגיע בלי הרשמה, כל יום."],
    sched:["שני עד שבת ב-13:00"],
    price:[["Walk-in", "฿199"]],
    note:"היום, השעה והמחיר הם של המקום עצמו, כפי שפורסמו לשבוע של 30 בנובמבר 2026. לוחות הזמנים באי זזים עם העונה, ולכן שווה לשלוח הודעה לפני שנוסעים במיוחד." },
  en: { t:"DIY jewellery workshop", v:"Wear It",
    about:["The cheapest workshop on the island at ฿199 - you sit down, pick your materials and leave with the thing you made. Walk in, daily."],
    sched:["Monday to Saturday at 13:00"],
    price:[["Walk-in", "฿199"]],
    note:"Day, time and price are the venue's own, as published for the week of 30 November 2026. Schedules on the island move with the season, so it is worth a message before you travel across for it." }
 },
 "craft-artjam-spirit": {
  q: "Koh Phangan", topic:"workshops", img: "",
  he: { t:"ג׳אם אמנות — ערב יצירה", v:"Spirit House Gallery",
    about:["חומרים על השולחן, בלי נושא ובלי מורה. למבוגרים, בערבי שני, 200 באט ואפשר להגיע בלי הרשמה."],
    sched:["שני ב-18:00"],
    price:[["Walk-in", "฿200"]],
    note:"היום, השעה והמחיר הם של המקום עצמו, כפי שפורסמו לשבוע של 30 בנובמבר 2026. לוחות הזמנים באי זזים עם העונה, ולכן שווה לשלוח הודעה לפני שנוסעים במיוחד." },
  en: { t:"Art jam: creative evening", v:"Spirit House Gallery",
    about:["Materials on the table, no brief and no teacher. For adults, Monday evenings, ฿200 and you can walk in."],
    sched:["Monday at 18:00"],
    price:[["Walk-in", "฿200"]],
    note:"Day, time and price are the venue's own, as published for the week of 30 November 2026. Schedules on the island move with the season, so it is worth a message before you travel across for it." }
 },
 "craft-paint-sip": {
  q: "Koh Phangan", topic:"workshops", img: "",
  he: { t:"Paint N Sip — ציור על החוף", v:"Tiki Beach",
    about:["חינם על החוף ב-Tiki, משלמים רק על מה ששותים. רביעי בשעות אחר הצהריים המאוחרות, בלי הרשמה."],
    sched:["רביעי ב-17:00"],
    price:[["Free", "Free, drinks extra"]],
    note:"היום, השעה והמחיר הם של המקום עצמו, כפי שפורסמו לשבוע של 30 בנובמבר 2026. לוחות הזמנים באי זזים עם העונה, ולכן שווה לשלוח הודעה לפני שנוסעים במיוחד." },
  en: { t:"Paint n sip", v:"Tiki Beach",
    about:["Free to join on the beach at Tiki, you pay only for what you drink. Wednesday late afternoon, no booking."],
    sched:["Wednesday at 17:00"],
    price:[["Free", "Free, drinks extra"]],
    note:"Day, time and price are the venue's own, as published for the week of 30 November 2026. Schedules on the island move with the season, so it is worth a message before you travel across for it." }
 },
 "craft-permaculture": {
  q: "Koh Phangan", topic:"workshops", img: "",
  he: { t:"סדנת פרמקלצ׳ר בחווה אורגנית", v:"Kung Garden",
    about:["חווה עובדת ולא חלקת תצוגה. בשבתות עם Kung, עם הידיים באדמה, כדאי להזמין מראש."],
    sched:["שבת ב-11:00"],
    price:[["Booking advised", "฿1,000"]],
    note:"היום, השעה והמחיר הם של המקום עצמו, כפי שפורסמו לשבוע של 30 בנובמבר 2026. לוחות הזמנים באי זזים עם העונה, ולכן שווה לשלוח הודעה לפני שנוסעים במיוחד." },
  en: { t:"Permaculture workshop on an organic farm", v:"Kung Garden",
    about:["A working farm rather than a demonstration plot. Saturdays with Kung, hands in the soil, booking advised."],
    sched:["Saturday at 11:00"],
    price:[["Booking advised", "฿1,000"]],
    note:"Day, time and price are the venue's own, as published for the week of 30 November 2026. Schedules on the island move with the season, so it is worth a message before you travel across for it." }
 },
 "comm-run-founders": {
  q: "Koh Phangan", topic:"community", img: "",
  he: { t:"מועדון ריצה — ריצה וקפה", v:"Kaif",
    about:["ריצה חברתית איטית שנגמרת בקפה, וזו הסיבה האמיתית שרוב האנשים באים. בוקר יום שני, חינם, פשוט מגיעים."],
    sched:["שני ב-07:30"],
    price:[["Free", "Free"]],
    note:"היום, השעה והמחיר הם של המקום עצמו, כפי שפורסמו לשבוע של 30 בנובמבר 2026. לוחות הזמנים באי זזים עם העונה, ולכן שווה לשלוח הודעה לפני שנוסעים במיוחד." },
  en: { t:"Founders running club: social run and coffee", v:"Kaif",
    about:["A slow social run that ends at coffee, which is the real reason most people come. Monday mornings, free, just turn up."],
    sched:["Monday at 07:30"],
    price:[["Free", "Free"]],
    note:"Day, time and price are the venue's own, as published for the week of 30 November 2026. Schedules on the island move with the season, so it is worth a message before you travel across for it." }
 },
 "comm-dinner-samma": {
  q: "Samma Karuna Koh Phangan", topic:"community", img: "",
  he: { t:"ארוחת קהילה", v:"Samma Karuna",
    about:["ארוחה משותפת חינם ב-Samma Karuna בכל יום שני בערב. בחינם, אבל צריך להודיע שאתם באים."],
    sched:["שני ב-19:45"],
    price:[["Free, RSVP required", "Free"]],
    note:"היום, השעה והמחיר הם של המקום עצמו, כפי שפורסמו לשבוע של 30 בנובמבר 2026. לוחות הזמנים באי זזים עם העונה, ולכן שווה לשלוח הודעה לפני שנוסעים במיוחד." },
  en: { t:"Community dinner", v:"Samma Karuna",
    about:["A free shared dinner at Samma Karuna every Monday evening. Free, but they need to know you are coming."],
    sched:["Monday at 19:45"],
    price:[["Free, RSVP required", "Free"]],
    note:"Day, time and price are the venue's own, as published for the week of 30 November 2026. Schedules on the island move with the season, so it is worth a message before you travel across for it." }
 },
 "comm-walk-club": {
  q: "Koh Phangan", topic:"community", img: "",
  he: { t:"מועדון הליכה", v:"Chacha Coffee",
    about:["הליכה, לא טיול, ולא מהר. חמישי בבוקר מוקדם מ-Chacha, חינם, כדאי להודיע שאתם מצטרפים."],
    sched:["חמישי ב-07:30"],
    price:[["Free", "Free"]],
    note:"היום, השעה והמחיר הם של המקום עצמו, כפי שפורסמו לשבוע של 30 בנובמבר 2026. לוחות הזמנים באי זזים עם העונה, ולכן שווה לשלוח הודעה לפני שנוסעים במיוחד." },
  en: { t:"Walk club", v:"Chacha Coffee",
    about:["Walking, not hiking, and not fast. Thursday early morning from Chacha, free, let them know you are joining."],
    sched:["Thursday at 07:30"],
    price:[["Free", "Free"]],
    note:"Day, time and price are the venue's own, as published for the week of 30 November 2026. Schedules on the island move with the season, so it is worth a message before you travel across for it." }
 },
 "comm-nomads-tiki": {
  q: "Koh Phangan", topic:"community", img: "",
  he: { t:"מיטאפ נומדים דיגיטליים", v:"Tiki Beach",
    about:["המיטאפ הקבוע של העובדים מרחוק באי, על החוף ב-Tiki. בערבי חמישי, חינם, בלי הרשמה."],
    sched:["חמישי ב-18:00"],
    price:[["Free", "Free"]],
    note:"היום, השעה והמחיר הם של המקום עצמו, כפי שפורסמו לשבוע של 30 בנובמבר 2026. לוחות הזמנים באי זזים עם העונה, ולכן שווה לשלוח הודעה לפני שנוסעים במיוחד." },
  en: { t:"Digital nomad meet-up", v:"Tiki Beach",
    about:["The island's regular remote-worker meet-up, on the beach at Tiki. Thursday evenings, free, walk in."],
    sched:["Thursday at 18:00"],
    price:[["Free", "Free"]],
    note:"Day, time and price are the venue's own, as published for the week of 30 November 2026. Schedules on the island move with the season, so it is worth a message before you travel across for it." }
 },
 "comm-trivia": {
  q: "Koh Phangan", topic:"community", img: "",
  he: { t:"ערב טריוויה", v:"Culture Club",
    about:["קבוצות, מנחה, ו-100 באט כניסה. בערבי חמישי ב-Culture Club — אפשר לבוא בשניים והם יצרפו אתכם לשולחן."],
    sched:["חמישי ב-20:00"],
    price:[["Walk-in", "฿100"]],
    note:"היום, השעה והמחיר הם של המקום עצמו, כפי שפורסמו לשבוע של 30 בנובמבר 2026. לוחות הזמנים באי זזים עם העונה, ולכן שווה לשלוח הודעה לפני שנוסעים במיוחד." },
  en: { t:"Trivia night", v:"Culture Club",
    about:["Teams, a host, and ฿100 in. Thursday nights at Culture Club - come as a pair and they will fold you into a table."],
    sched:["Thursday at 20:00"],
    price:[["Walk-in", "฿100"]],
    note:"Day, time and price are the venue's own, as published for the week of 30 November 2026. Schedules on the island move with the season, so it is worth a message before you travel across for it." }
 },
 "comm-bonfire-hexagon": {
  q: "HEXAGON Koh Phangan", topic:"community", img: "",
  he: { t:"מפגש קהילה סביב המדורה", v:"HEXAGON",
    about:["מדורה ומי שמגיע. בערבי חמישי ב-HEXAGON, חינם, בלי שום מסגרת."],
    sched:["חמישי ב-19:00"],
    price:[["Free", "Free"]],
    note:"היום, השעה והמחיר הם של המקום עצמו, כפי שפורסמו לשבוע של 30 בנובמבר 2026. לוחות הזמנים באי זזים עם העונה, ולכן שווה לשלוח הודעה לפני שנוסעים במיוחד." },
  en: { t:"Community gathering around the bonfire", v:"HEXAGON",
    about:["A bonfire and whoever turns up. Thursday evenings at HEXAGON, free, no structure to it."],
    sched:["Thursday at 19:00"],
    price:[["Free", "Free"]],
    note:"Day, time and price are the venue's own, as published for the week of 30 November 2026. Schedules on the island move with the season, so it is worth a message before you travel across for it." }
 },
 "kids-crossfit-8-12": {
  q: "Koh Phangan", topic:"kids", img: "",
  he: { t:"קרוספיט לילדים, גילי 8-12", v:"Podium Gym",
    about:["קרוספיט מותאם לגילי 8 עד 12 עם Kate — תנועה ומשחקים ולא מוטות עמוסים. אחר הצהריים ביום שני."],
    sched:["שני ב-16:15"],
    price:[["Booking advised", "฿500"]],
    note:"היום, השעה והמחיר הם של המקום עצמו, כפי שפורסמו לשבוע של 30 בנובמבר 2026. לוחות הזמנים באי זזים עם העונה, ולכן שווה לשלוח הודעה לפני שנוסעים במיוחד." },
  en: { t:"CrossFit kids, ages 8-12", v:"Podium Gym",
    about:["Scaled CrossFit for 8 to 12 year olds with Kate - movement and games rather than loaded barbells. Monday afternoons."],
    sched:["Monday at 16:15"],
    price:[["Booking advised", "฿500"]],
    note:"Day, time and price are the venue's own, as published for the week of 30 November 2026. Schedules on the island move with the season, so it is worth a message before you travel across for it." }
 },
 "kids-crossfit-4-7": {
  q: "Koh Phangan", topic:"kids", img: "",
  he: { t:"קרוספיט לילדים, גילי 4-7", v:"Podium Gym",
    about:["השיעור של הקטנים, 4 עד 7. ארבעים וחמש דקות, בעיקר טיפוס, נשיאה וריצה במעגלים בכוונה."],
    sched:["רביעי ב-16:15"],
    price:[["Booking advised", "฿500"]],
    note:"היום, השעה והמחיר הם של המקום עצמו, כפי שפורסמו לשבוע של 30 בנובמבר 2026. לוחות הזמנים באי זזים עם העונה, ולכן שווה לשלוח הודעה לפני שנוסעים במיוחד." },
  en: { t:"CrossFit kids, ages 4-7", v:"Podium Gym",
    about:["The little ones' class, 4 to 7. Forty-five minutes, mostly climbing, carrying and running in circles on purpose."],
    sched:["Wednesday at 16:15"],
    price:[["Booking advised", "฿500"]],
    note:"Day, time and price are the venue's own, as published for the week of 30 November 2026. Schedules on the island move with the season, so it is worth a message before you travel across for it." }
 },
 "kids-crossfit-teens": {
  q: "Koh Phangan", topic:"kids", img: "",
  he: { t:"קרוספיט לנערים, גילי 13-16", v:"Podium Gym",
    about:["שיעור לנערים עם Daniel ו-Luke, ששם מתחילה טכניקה אמיתית: מכניקה של הרמה לפני משקל. אחר הצהריים ביום שישי."],
    sched:["שישי ב-16:15"],
    price:[["Booking advised", "฿600"]],
    note:"היום, השעה והמחיר הם של המקום עצמו, כפי שפורסמו לשבוע של 30 בנובמבר 2026. לוחות הזמנים באי זזים עם העונה, ולכן שווה לשלוח הודעה לפני שנוסעים במיוחד." },
  en: { t:"CrossFit for teens, ages 13-16", v:"Podium Gym",
    about:["Teen class with Daniel and Luke, where actual technique starts: lifting mechanics before load. Friday afternoons."],
    sched:["Friday at 16:15"],
    price:[["Booking advised", "฿600"]],
    note:"Day, time and price are the venue's own, as published for the week of 30 November 2026. Schedules on the island move with the season, so it is worth a message before you travel across for it." }
 },
 "kids-hiphop": {
  q: "Koh Phangan", topic:"kids", img: "",
  he: { t:"היפ-הופ לילדים, מגיל 10", v:"Maduea Wan",
    about:["שיעור כוריאוגרפיה אמיתי לילדים מגיל 10 — הם לומדים רוטינה לאורך שבועות ולא ריקוד חדש כל פעם. בהרשמה מראש."],
    sched:["שני ב-17:30"],
    price:[["RSVP required", "฿400"]],
    note:"היום, השעה והמחיר הם של המקום עצמו, כפי שפורסמו לשבוע של 30 בנובמבר 2026. לוחות הזמנים באי זזים עם העונה, ולכן שווה לשלוח הודעה לפני שנוסעים במיוחד." },
  en: { t:"Hip-hop kids, 10 and up", v:"Maduea Wan",
    about:["A real choreography class for kids from 10 up - they learn a routine over the weeks rather than a new dance each time. Register ahead."],
    sched:["Monday at 17:30"],
    price:[["RSVP required", "฿400"]],
    note:"Day, time and price are the venue's own, as published for the week of 30 November 2026. Schedules on the island move with the season, so it is worth a message before you travel across for it." }
 },
 "kids-combat": {
  q: "Koh Phangan", topic:"kids", img: "",
  he: { t:"שיעור קומבט לילדים", v:"Martial Arts Academy",
    about:["חבטות מעורבות לילדים בבקרי שבת. בלי הרשמה, כפפות יש במקום."],
    sched:["שבת ב-10:00"],
    price:[["Drop-in", "฿400"]],
    note:"היום, השעה והמחיר הם של המקום עצמו, כפי שפורסמו לשבוע של 30 בנובמבר 2026. לוחות הזמנים באי זזים עם העונה, ולכן שווה לשלוח הודעה לפני שנוסעים במיוחד." },
  en: { t:"Kids combat class", v:"Martial Arts Academy",
    about:["Mixed striking for children on Saturday mornings. Drop-in, gloves at the gym."],
    sched:["Saturday at 10:00"],
    price:[["Drop-in", "฿400"]],
    note:"Day, time and price are the venue's own, as published for the week of 30 November 2026. Schedules on the island move with the season, so it is worth a message before you travel across for it." }
 },
 "kids-muaythai-juniors": {
  q: "Koh Phangan", topic:"kids", img: "",
  he: { t:"מוי תאי לילדים, גילי 8-12", v:"Martial Arts Academy",
    about:["מוי תאי אמיתי לגילי 8 עד 12, מיד אחרי שיעור הקומבט, כך שאחים בגילים שונים יכולים ללכת אחד אחרי השני."],
    sched:["שבת ב-11:00"],
    price:[["Drop-in", "฿450"]],
    note:"היום, השעה והמחיר הם של המקום עצמו, כפי שפורסמו לשבוע של 30 בנובמבר 2026. לוחות הזמנים באי זזים עם העונה, ולכן שווה לשלוח הודעה לפני שנוסעים במיוחד." },
  en: { t:"Muay Thai for juniors, ages 8-12", v:"Martial Arts Academy",
    about:["Proper muay thai for 8 to 12 year olds, straight after the combat class, so siblings of different ages can go back to back."],
    sched:["Saturday at 11:00"],
    price:[["Drop-in", "฿450"]],
    note:"Day, time and price are the venue's own, as published for the week of 30 November 2026. Schedules on the island move with the season, so it is worth a message before you travel across for it." }
 }

};

/* k: the stage shown next to the title in a day's list */
window.WEEKLY = [
 {e:"muay-thai",          d:[1,2,3,4,5,6], t:"08:00", v:{he:"Rittisak · Chaysee", en:"Rittisak · Chaysee"}},
 {e:"muay-thai",          d:[1,2,3,4,5,6], t:"08:30", v:{he:"Worawut", en:"Worawut"}},
 {e:"zipline",            d:[0,1,2,3,4,5,6], t:"10:00"},
 {e:"muay-thai",          d:[1,2,3,4,5,6], t:"16:00", v:{he:"Rittisak · Chaysee · Worawut", en:"Rittisak · Chaysee · Worawut"}},
 {e:"market-chaloklum",   d:[0], t:"17:00"},
 {e:"market-saturday",    d:[6], t:"17:00"},
 {e:"saudade",            d:[2], t:"18:00"},
 {e:"drum-circle",        d:[5], t:"18:00"},
 {e:"zouk-tuesday",       d:[2], t:"18:30", k:"beg"},
 {e:"salsa-sunday",       d:[0], t:"19:00", k:"beg"},
 {e:"bachata-monday",     d:[1], t:"19:00", k:"beg"},
 {e:"body-combat",       d:[4], t:"17:00"},
 {e:"bachata-thursday",   d:[4], t:"19:00", k:"beg"},
 {e:"kizomba-wednesday",  d:[3], t:"19:00", k:"beg"},
 {e:"rasta-home",         d:[1,5], t:"19:30"},
 {e:"zouk-tuesday",       d:[2], t:"19:30", k:"soc"},
 {e:"salsa-sunday",       d:[0], t:"20:00", k:"soc"},
 {e:"bachata-monday",     d:[1], t:"20:00", k:"soc"},
 {e:"kizomba-wednesday",  d:[3], t:"20:00", k:"soc"},
 {e:"bachata-thursday",   d:[4], t:"20:00", k:"soc"},


 /* the weekly classes added above */
 {e:"yoga-aum-hatha",           d:[1,2,4,6], t:"09:30"},
 {e:"yoga-samma-hatha",         d:[1,4], t:"09:30"},
 {e:"yoga-ananda-beginner",     d:[1,5], t:"09:45"},
 {e:"yoga-samma-yin",           d:[1,6], t:"16:30"},
 {e:"yoga-acro-jam",            d:[1,2,5,6], t:"17:00"},
 {e:"med-osho",                 d:[1,2,3,4,5,6], t:"08:00"},
 {e:"med-metta",                d:[2,4], t:"11:45"},
 {e:"med-gong-aum",             d:[1,3,5], t:"11:30"},
 {e:"med-gong-aum",             d:[1,3,5], t:"16:30"},
 {e:"med-candlelight",          d:[2,4,6], t:"20:30"},
 {e:"heal-sauna-ice",           d:[3,4,5,6], t:"16:00"},
 {e:"heal-rebirthing",          d:[3,5], t:"17:00"},
 {e:"heal-icebath-siam",        d:[3,5], t:"13:45"},
 {e:"heal-constellations",      d:[3,5], t:"10:00"},
 {e:"craft-cooking-chilli",     d:[1,2,3,4,5,6], t:"12:00"},
 {e:"craft-jewellery",          d:[1,2,3,4,5,6], t:"13:00"},
 {e:"craft-artjam-spirit",      d:[1], t:"18:00"},
 {e:"craft-paint-sip",          d:[3], t:"17:00"},
 {e:"craft-permaculture",       d:[6], t:"11:00"},
 {e:"comm-run-founders",        d:[1], t:"07:30"},
 {e:"comm-dinner-samma",        d:[1], t:"19:45"},
 {e:"comm-walk-club",           d:[4], t:"07:30"},
 {e:"comm-nomads-tiki",         d:[4], t:"18:00"},
 {e:"comm-trivia",              d:[4], t:"20:00"},
 {e:"comm-bonfire-hexagon",     d:[4], t:"19:00"},
 {e:"kids-crossfit-8-12",       d:[1], t:"16:15"},
 {e:"kids-crossfit-4-7",        d:[3], t:"16:15"},
 {e:"kids-crossfit-teens",      d:[5], t:"16:15"},
 {e:"kids-hiphop",              d:[1], t:"17:30"},
 {e:"kids-combat",              d:[6], t:"10:00"},
 {e:"kids-muaythai-juniors",    d:[6], t:"11:00"}
];

/* ONCE = things that happen on one date only. SKIP = weekly rows that do
   not run on that date, because the one-off has taken their place. Both are
   safe to leave here after the date passes: the day list only ever looks at
   the date being shown. */
window.ONCE = [
 {e:"feminine-dance-rihanna", date:"2026-11-01", t:"20:00"},
 {e:"feminine-dance-rihanna", date:"2026-11-01", t:"21:30", k:"party"}
];
window.SKIP = [
 /* Sunday 1 Nov the regular 19:00 and 20:00 salsa classes give way to the
    special night at the same venue. */
 {e:"salsa-sunday", date:"2026-11-01"}
];

window.STAGE = {
  he:{beg:"שיעור מתחילים", soc:"מתקדמים וסושיאל", party:"מסיבת סלסה"},
  en:{beg:"beginners class", soc:"improvers and social", party:"salsa party"}
};
