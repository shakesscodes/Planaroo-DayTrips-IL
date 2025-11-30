// 1. קונפיגורציה ומאגר נתונים
const WEATHER_API_KEY = '9cfa32ad9edbdc0f03ee9c9e0c022fda';

const database = {
    hiking: {
        north: [
            { name: "הר תבור", weatherCity: "Kfar Tavor", desc: "טיול מעגלי לפסגת ההר עם נוף פנורמי.", eat: "מסעדת הצוק", fact: "זהו ההר הגבוה בגליל התחתון." },
            { name: "נחל כזיב", weatherCity: "Ma'alot-Tarshiha", desc: "מסלול מוצל במים זורמים ומבצר מונפורט.", eat: "אסאדו במושב", fact: "המבצר היה שייך למסדר הטבטוני." }
        ],
        center: [
            { name: "שביל הירקון", weatherCity: "Tel Aviv", desc: "הליכה נעימה לאורך הנחל מתל אביב לראש העין.", eat: "פיקניק בפארק", fact: "הירקון הוא הנחל הגדול ביותר במרכז." }
        ],
        south: [
            { name: "קניון האדום", weatherCity: "Eilat", desc: "מסלול קצר וצבעוני בתוך סלעי אבן חול.", eat: "פונדק יוטבתה", fact: "הצבע האדום נובע מתחמוצות ברזל." },
            { name: "עין עבדת", weatherCity: "Mitzpe Ramon", desc: "נווה מדבר מרהיב עם מפלים.", eat: "צריף בן גוריון", fact: "בן גוריון נהג לטייל כאן מדי בוקר." }
        ]
    },
    museums: {
        north: [
            { name: "מוזיאון המדע בחיפה", weatherCity: "Haifa", desc: "תערוכות אינטראקטיביות לכל המשפחה.", eat: "שווארמה בחיפה", fact: "המבנה שימש בעבר כבית ספר הטכניון." }
        ],
        center: [
            { name: "מוזיאון תל אביב", weatherCity: "Tel Aviv", desc: "אוספי אמנות מודרנית וקלאסית.", eat: "קפה המוזיאון", fact: "יש כאן את האוסף הגדול ביותר של אמנות ישראלית." },
            { name: "המוזיאון הישראלי לרבין", weatherCity: "Tel Aviv", desc: "סיור בעקבות ההיסטוריה הישראלית.", eat: "מסעדות שרונה", fact: "המבנה מעוצב בצורת יונה." }
        ],
        south: [
            { name: "צריף בן גוריון", weatherCity: "Sde Boker", desc: "הבית הצנוע של ראש הממשלה הראשון.", eat: "קפה פולה", fact: "בן גוריון הוריש את הבית למדינה." }
        ]
    },
    restaurants: {
        north: [
            { name: "אורי בורי", weatherCity: "Akko", desc: "חוויה קולינרית בעכו העתיקה.", eat: "אורי בורי (כמובן)", fact: "השף אורי ירמיאס הוא דמות אגדית בעכו." }
        ],
        center: [
            { name: "שוק הכרמל", weatherCity: "Tel Aviv", desc: "סיור טעימות בין הדוכנים.", eat: "בוריקה", fact: "השוק הוקם בשנות ה-20 של המאה הקודמת." }
        ],
        south: [
            { name: "המחבוא של אדי", weatherCity: "Eilat", desc: "מוסד קולינרי ותיק באילת.", eat: "סטייק פילה", fact: "המסעדה שרדה שיטפונות ושרפות." }
        ]
    },
    city: {
        north: [
            { name: "מושבה גרמנית חיפה", weatherCity: "Haifa", desc: "רחובות יפים עם בתי אבן וגנים.", eat: "שטרודל", fact: "הטמפלרים בנו את המושבה במאה ה-19." }
        ],
        center: [
            { name: "נווה צדק", weatherCity: "Tel Aviv", desc: "סמטאות ציוריות וחנויות בוטיק.", eat: "גלידה אניטה", fact: "זו השכונה היהודית הראשונה מחוץ ליפו." }
        ],
        south: [
            { name: "טיילת אילת", weatherCity: "Eilat", desc: "סיבוב שופינג וים.", eat: "מסעדת הים", fact: "אילת היא האזור הפטור ממעמ היחיד בארץ." }
        ]
    },
    water: {
        north: [
            { name: "הכנרת", weatherCity: "Tiberias", desc: "חופים ושייט רגוע.", eat: "דגים בטבריה", fact: "הכנרת היא ימת המים המתוקים הנמוכה בעולם." }
        ],
        center: [
            { name: "חוף הצוק", weatherCity: "Herzliya", desc: "חוף מסודר ומטופח בצפון תל אביב.", eat: "מסעדת מנדרין", fact: "החוף קיבל דגל כחול בינלאומי." }
        ],
        south: [
            { name: "ריף הדולפינים", weatherCity: "Eilat", desc: "שחייה עם דולפינים בים הפתוח.", eat: "בר על החוף", fact: "הדולפינים כאן חופשיים לצאת לים הפתוח." }
        ]
    },
    history: {
        north: [
            { name: "עכו העתיקה", weatherCity: "Akko", desc: "אולמות האבירים ומנהרות הטמפלרים.", eat: "חומוס סעיד", fact: "נפוליאון נכשל בניסיון לכבוש את עכו." }
        ],
        center: [
            { name: "יפו העתיקה", weatherCity: "Tel Aviv", desc: "נמל עתיק וסמטאות המזלות.", eat: "הזקן והים", fact: "יפו היא אחת הערים העתיקות בעולם." }
        ],
        south: [
            { name: "מצדה", weatherCity: "Arad", desc: "עליה ברכבל למבצר המדברי.", eat: "קפטריה למטה", fact: "הורדוס בנה כאן ארמון מפואר." }
        ]
    },
    nature: {
        north: [
            { name: "אגמון החולה", weatherCity: "Kiryat Shmona", desc: "צפייה בציפורים נודדות בעגלת מסתור.", eat: "פיקניק באגם", fact: "חצי מיליארד ציפורים עוברות כאן בשנה." }
        ],
        center: [
            { name: "פארק אוטופיה", weatherCity: "Netanya", desc: "גן בוטני עם סחלבים ויער גשם.", eat: "קפה בפארק", fact: "יש כאן צמחים טורפים!" }
        ],
        south: [
            { name: "מכתש רמון", weatherCity: "Mitzpe Ramon", desc: "תצפית כוכבים ומרכז מבקרים.", eat: "קפה מצפה", fact: "זהו מכתש אירוזי הגדול מסוגו בעולם." }
        ]
    }
};

// 2. הפניות לאלמנטים ב-DOM
const dom = {
    category: document.getElementById('category'),
    region: document.getElementById('region'),
    place: document.getElementById('place'),
    resultCard: document.getElementById('result-card'),
    resTitle: document.getElementById('res-title'),
    resWeather: document.getElementById('res-weather'),
    resDesc: document.getElementById('res-desc'),
    resEat: document.getElementById('res-eat'),
    resFact: document.getElementById('res-fact')
};

// 3. לוגיקה של אירועים (Event Listeners)

dom.category.addEventListener('change', () => {
    dom.region.value = "";
    dom.place.innerHTML = '<option value="">-- קודם בחר אזור --</option>';
    dom.place.disabled = true;
    dom.resultCard.classList.add('hidden');

    if (dom.category.value) {
        dom.region.disabled = false;
    } else {
        dom.region.disabled = true;
    }
});

dom.region.addEventListener('change', () => {
    const cat = dom.category.value;
    const reg = dom.region.value;

    dom.place.innerHTML = '<option value="">-- בחר מקום --</option>';
    dom.resultCard.classList.add('hidden');

    if (cat && reg && database[cat] && database[cat][reg]) {
        const places = database[cat][reg];
        places.forEach((site, index) => {
            const opt = document.createElement('option');
            opt.value = index;
            opt.textContent = site.name;
            dom.place.appendChild(opt);
        });
        dom.place.disabled = false;
    } else {
        dom.place.disabled = true;
    }
});

dom.place.addEventListener('change', () => {
    const cat = dom.category.value;
    const reg = dom.region.value;
    const placeIndex = dom.place.value;

    if (placeIndex === "") {
        dom.resultCard.classList.add('hidden');
        return;
    }

    const siteData = database[cat][reg][placeIndex];

    dom.resTitle.textContent = siteData.name;
    dom.resDesc.textContent = siteData.desc;
    dom.resEat.textContent = siteData.eat;
    dom.resFact.textContent = siteData.fact;
    
    dom.resultCard.classList.remove('hidden');

    // שליחת שם העיר המוגדר למזג אוויר במקום שם המקום
    getWeather(siteData.weatherCity);
});

// 4. פונקציית מזג אוויר המתוקנת
async function getWeather(weatherCity) {
    dom.resWeather.textContent = "טוען מזג אוויר...";
    
    try {
        // שימוש בעיר הספציפית שהגדרנו במאגר הנתונים
        const url = `https://api.openweathermap.org/data/2.5/weather?q=${weatherCity},IL&units=metric&lang=he&appid=${WEATHER_API_KEY}`;
        const response = await fetch(url);
        
        if (!response.ok) throw new Error('Weather not found');
        
        const data = await response.json();
        const temp = Math.round(data.main.temp);
        const desc = data.weather[0].description;
        
        dom.resWeather.textContent = `🌡️ ${temp}°C, ${desc} (ב${weatherCity})`;
    } catch (error) {
        console.error(error);
        dom.resWeather.textContent = "לא ניתן לקבל נתוני מזג אוויר כרגע";
    }
}