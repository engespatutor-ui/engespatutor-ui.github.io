// ===== Settings you may want to change =====
const BOOKING_URL = "https://calendly.com/engespatutor/30min";

// Lesson packages. usd = PayPal price (covers PayPal's fees), pen = Yape/Plin price in soles (Spanish page).
// tag: "popular" or "best" adds a ribbon to that card.
const PACKS = [
  { n: 1,  usd: 16,  pen: 45 },
  { n: 4,  usd: 60,  pen: 165 },
  { n: 8,  usd: 110, pen: 315, tag: "popular" },
  { n: 12, usd: 160, pen: 450, tag: "best" }
];
const PRICES = { single: PACKS[0].usd };
// "Bring a friend" small groups (2–4 people): monthly price per person, for 2 or 3 lessons a week
const GROUP_PLANS = [
  { perWeek: 2, usd: 80,  pen: 225 },
  { perWeek: 3, usd: 120, pen: 335 }
];
const TELEGRAM = "engespatutorua";   // group requests on the Ukrainian page go here

// The calendar's free times come straight from Calendly (your working hours, the 4-hour notice,
// bookings and Google Calendar blocks), through the connector in the engespatutor-calendly folder.
// To change your hours, change them in Calendly.
const CALENDAR_URL = "https://engespatutor-calendly.engespatutorteam.workers.dev/calendar";
const VISIT_URL = "https://engespatutor-calendly.engespatutorteam.workers.dev/visit";
let VISITS = null;
// Same as Calendly's "minimum notice": times sooner than this are never shown
const MIN_NOTICE_HOURS = 4;

// ===== Payment for classes: pay first, then confirm the time in Calendly =====
// Trial lessons stay free. Payment switches on once PAYPAL_ID and PRICES.single are both filled in;
// until then "Class" books straight in Calendly like before.
const PAYPAL_ID = "CCPFN6N4H438C";                      // PayPal Merchant ID (PayPal → Account settings → Business information)
const YAPE = { number: "930 168 969", name: "Arturo Ch" };     // Yape/Plin, shown on the Spanish page only
const PRICE_PEN = 45;                    // Yape/Plin price of one lesson in soles, e.g. 70
const WHATSAPP = "51930168969";                       // where students send the Yape/Plin screenshot: digits with country code, e.g. 51987654321
const SITE_URL = "https://engespatutor-ui.github.io/";
// Calendly fills its first booking question ("Trial or paid?") with these answers
const TAG = { trial: "Trial", paypal: "Paid – PayPal", yape: "Paid – Yape/Plin", pack: "Package" };

// ===== Light / dark theme =====
// Starts from the visitor's saved choice, otherwise their device setting. ?theme=dark|light forces one.
function currentTheme() {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}
function applyTheme(t) {
  document.documentElement.dataset.theme = t;
  const btn = document.querySelector(".theme-toggle");
  if (btn) {
    btn.textContent = t === "dark" ? "☀️" : "🌙";
    btn.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
  }
}

// ===== Text in each language =====
const T = {
  en: {
    "cal.pay": "Pay & book →", "how.pay": "Classes are paid before booking: PayPal (or Yape/Plin in Peru). Trial lessons are free.",
    "pay.title": "1 lesson", "pay.lead": "Pay first, then confirm this time in Calendly.", "pay.paypal": "Pay with PayPal",
    "pay.yape": "Yape / Plin", "pay.yapeText": "Send {amount} to {number}, then book your time.", "pay.yapeDone": "I've paid, book this time →",
    "pay.wa": "Send the screenshot on WhatsApp", "pay.waMsg": "Hi Arturo! I paid by Yape/Plin for the lesson on {time}. Here is the screenshot:",
    "pay.item": "Lesson with Arturo", "paid.title": "Thank you, your payment went through!", "paid.text": "Last step: confirm your time in Calendly.",
    "paid.btn": "Confirm {time} →", "paid.pick": "Choose your time →", "paid.close": "Close",
    "footer.tg": "DM me on Telegram",
    "footer.visits": "Visits: {n}",
    "about.d1": "Hi, and welcome! I'm Arturo, an English and Spanish teacher based in Lima, Peru. I'm a native Spanish speaker with a TEFL certification, and I've been teaching private students since 2020. I've worked with people from many parts of the world, and I really enjoy getting to know their backgrounds and cultures.", "about.d2": "My lessons focus on speaking from the very first minute. We work in the language you're learning, using questions, answers and everyday situations, so you practise using it instead of only studying rules. I explain things clearly, correct you in a supportive way and give you time to find your words. My background in personal training and music teaching helps me keep every lesson clear, steady and full of energy.", "about.d3": "I teach every level from complete beginner to advanced (A1–C1), and I specialise in adults. Whether you need English or Spanish for work, travel or daily life, we'll build your lessons around your goals. Book a free trial lesson and tell me what you'd like to achieve. I look forward to meeting you!", "fact.since": "Teaching since 2020", "fact.world": "Students from around the world",
    "fact.place": "Based in Lima, Peru", "fact.native": "Native Spanish speaker", "fact.tefl": "TEFL certified", "fact.teach": "Teaches English & Spanish", "fact.online": "Online, levels A1–C1", "fact.bg": "Background in music & personal training",
    "nav.about": "About", "nav.lessons": "Lessons", "nav.prices": "Prices",
    "hero.eyebrow": "Online English lessons for adults",
    "hero.title": "Speak English with confidence, from your very first lesson.",
    "hero.sub": "Individual and group lessons built around your goals, with a focus on real conversation and a flexible schedule that fits your life.",
    "cta.book": "Book a free trial lesson", "cta.prices": "See prices",
    "badge.tefl": "TEFL certified", "badge.online": "100% online",
    "about.title": "Who I am",
    "about.p1": "Hi, I'm Arturo, a TEFL-certified English teacher based in Lima, Peru, with Spanish as my native language. I teach English online to adults (and some younger learners too), from complete beginners to advanced level (A1–C1).",
    "about.p2": "My background in personal training and music teaching shapes every lesson: clear steps, steady practice, and plenty of energy to keep you motivated week after week.",
    "goals.title": "My objectives",
    "goals.1t": "Real, usable fluency", "goals.1d": "You learn to understand and answer real questions, not just memorise grammar rules.",
    "goals.2t": "Confidence to speak", "goals.2d": "Speaking and listening come first, so you feel comfortable talking from minute one.",
    "goals.3t": "Progress you can see", "goals.3d": "Every month you notice clear progress in what you understand and how you speak.",
    "offer.title": "What I offer",
    "offer.method": "Lessons follow the direct method: we speak only English in class. It feels like a challenge at first, and it's the fastest way to start thinking in the language.",
    "offer.1t": "Individual lessons", "offer.1d": "One-to-one, fully tailored to your goals and needs.",
    "offer.2t": "Group lessons", "offer.2d": "Learn with others and practise real conversation together.",
    "offer.3t": "Business English", "offer.3d": "Meetings, emails and presentations for your work.",
    "offer.4t": "Book your lesson!", "offer.4d": "Book lesson times that fit your routine.", "offer.4cta": "See available times →",
    "cal.tz": "Peru time (Lima)", "cal.soon": "Available times coming soon. Book a free trial lesson and we'll find a time that works for you.",
    "cal.more": "↓ More times until 22:00", "cal.loading": "Loading available times…",
    "how.1": "Choose Trial lesson, or Class if you already study with me. Pick your colour with the arrow next to Class.",
    "how.2": "Tap a free time in the calendar.", "how.3": "Press \u201cBook this time\u201d, then add your name and email on the next page. You'll get the lesson link by email.",
    "how.notice": "Please book at least 4 hours ahead.", "how.note": "*Striped times are already taken.", "cal.trial": "Trial lesson", "cal.class": "Class", "cal.color": "Choose your colour", "cal.pick": "Pick a free time in the calendar.", "cal.book": "Book this time →",
    "spanish.title": "I also teach Spanish",
    "spanish.p": "Spanish is my native language, and I teach it the same way I teach English: conversation first, in Spanish from the very first minute, adapted to your level and goals.",
    "spanish.l1": "Beginner to advanced", "spanish.l2": "Individual or group lessons", "spanish.l3": "Ask about it in your free trial lesson",
    "spanish.btn": "Message me about Spanish", "spanish.note": "Ask me about levels, prices or times. ¡Te espero!", "spanish.msg": "¡Hola Arturo! I'm interested in Spanish lessons.",
    "prices.title": "Prices",
    "prices.sub": "Your first lesson is a free trial. Packages are monthly: the more lessons you take each month, the less each one costs.",
    "prices.one": "1 lesson", "prices.n": "{n} lessons", "prices.nMonth": "{n} lessons a month", "prices.monthly": "Monthly package", "prices.once": "Single payment", "prices.popular": "Most popular", "prices.best": "Best value",
    "prices.per": "per lesson", "prices.total": "{total} total", "prices.each": "{price} per lesson", "prices.save": "Save {amount}", "prices.free1": "1 free lesson", "prices.freeN": "{n} free lessons", "prices.full": "Pay as you go",
    "prices.buy": "Buy with PayPal", "prices.pick": "Choose a time", "prices.yape": "Pay with Yape/Plin", "prices.or": "or {usd} with PayPal",
    "prices.note": "",
    "prices.item": "Monthly package of {n} lessons with Arturo", "prices.waMsg": "",
    "group.title": "Bring a friend", "group.lead": "Learn together in a small group of 2–4 people and pay less!",
    "group.badge": "About 25% less than private lessons", "group.plan": "{n} lessons a week", "group.month": "/month per person", "group.each": "{price} a lesson",
    "group.fast": "Faster progress", "group.btn": "Ask about a group on WhatsApp", "group.msg": "Hi Arturo! I'd like group lessons with a friend (Bring a friend).",
    "group.note": "Same level, a fixed time each week, paid monthly.",
    "pay.havePack": "I have a package: book this time →", "paid.packText": "Your {n}-lesson package is ready. Now book your first lesson.", "paid.packBtn": "Book my first lesson →",
    "reviews.title": "What students say",
    "final.title": "Not sure if it's for you? Try a free lesson!",
    "footer.follow": "Follow on Instagram:"
  },
  es: {
    "cal.pay": "Pagar y reservar →", "how.pay": "Las clases se pagan antes de reservar: PayPal o Yape/Plin. La clase de prueba es gratis.",
    "pay.title": "1 clase", "pay.lead": "Primero pagas y luego confirmas este horario en Calendly.", "pay.paypal": "Pagar con PayPal",
    "pay.yape": "Yape / Plin", "pay.yapeText": "Envía {amount} al {number} y luego reserva tu horario.", "pay.yapeDone": "Ya pagué, reservar este horario →",
    "pay.wa": "Enviar la captura por WhatsApp", "pay.waMsg": "¡Hola Arturo! Pagué por Yape/Plin la clase del {time}. Te envío la captura:",
    "pay.item": "Clase con Arturo", "paid.title": "¡Gracias, tu pago se realizó!", "paid.text": "Último paso: confirma tu horario en Calendly.",
    "paid.btn": "Confirmar {time} →", "paid.pick": "Elegir mi horario →", "paid.close": "Cerrar",
    "footer.tg": "Escríbeme por Telegram",
    "footer.visits": "Visitas: {n}",
    "about.d1": "¡Hola y bienvenido! Soy Arturo, profesor de inglés y español en Lima, Perú. El español es mi lengua materna, tengo la certificación TEFL y doy clases particulares desde 2020. He trabajado con personas de muchas partes del mundo y disfruto mucho conociendo sus historias y culturas.", "about.d2": "Mis clases se centran en hablar desde el primer minuto. Trabajamos en el idioma que estás aprendiendo, con preguntas, respuestas y situaciones cotidianas, para que lo practiques en lugar de solo estudiar reglas. Explico con claridad, corrijo con apoyo y te doy tiempo para encontrar tus palabras. Mi experiencia en entrenamiento personal y enseñanza de música me ayuda a que cada clase sea clara, constante y llena de energía.", "about.d3": "Enseño todos los niveles, desde principiante hasta avanzado (A1–C1), y me especializo en adultos. Ya sea que necesites inglés o español para el trabajo, los viajes o la vida diaria, construiremos tus clases en torno a tus metas. Reserva una clase de prueba gratis y cuéntame qué te gustaría lograr. ¡Tengo muchas ganas de conocerte!", "fact.since": "Doy clases desde 2020", "fact.world": "Alumnos de todo el mundo",
    "fact.place": "Desde Lima, Perú", "fact.native": "Español como lengua materna", "fact.tefl": "Certificación TEFL", "fact.teach": "Enseño inglés y español", "fact.online": "Online, niveles A1–C1", "fact.bg": "Experiencia en música y entrenamiento personal",
    "nav.about": "Sobre mí", "nav.lessons": "Clases", "nav.prices": "Precios",
    "hero.eyebrow": "Clases de inglés online para adultos",
    "hero.title": "Habla inglés con confianza desde tu primera clase.",
    "hero.sub": "Clases individuales y grupales según tus metas y necesidades, con enfoque en la conversación y un horario flexible a tu ritmo.",
    "cta.book": "Clase de prueba gratis", "cta.prices": "Ver precios",
    "badge.tefl": "Certificación TEFL", "badge.online": "100% online",
    "about.title": "Quién soy",
    "about.p1": "Hola, soy Arturo, profesor de inglés con certificación TEFL, de Lima, Perú, y con el español como lengua materna. Enseño inglés online a adultos (y también a algunos más jóvenes), desde cero hasta nivel avanzado (A1–C1).",
    "about.p2": "Mi experiencia en entrenamiento personal y enseñanza de música se nota en cada clase: pasos claros, práctica constante y mucha energía para mantenerte motivado semana tras semana.",
    "goals.title": "Mis objetivos",
    "goals.1t": "Fluidez real y útil", "goals.1d": "Aprendes a entender y responder preguntas reales, no solo a memorizar reglas de gramática.",
    "goals.2t": "Confianza para hablar", "goals.2d": "Hablar y escuchar es lo primero, así te sientes cómodo desde el primer minuto.",
    "goals.3t": "Progreso que se nota", "goals.3d": "Cada mes ves avances claros en lo que entiendes y en cómo hablas.",
    "offer.title": "Qué ofrezco",
    "offer.method": "Las clases siguen el método directo: en clase solo hablamos inglés. Al principio es un reto, y es la forma más rápida de empezar a pensar en el idioma.",
    "offer.1t": "Clases individuales", "offer.1d": "Uno a uno, totalmente adaptadas a tus metas y necesidades.",
    "offer.2t": "Clases grupales", "offer.2d": "Aprende con otros y practica conversación real.",
    "offer.3t": "Inglés para negocios", "offer.3d": "Reuniones, correos y presentaciones para tu trabajo.",
    "offer.4t": "¡Reserva tu clase!", "offer.4d": "Reserva en los horarios que mejor te vengan.", "offer.4cta": "Ver horarios disponibles →",
    "cal.tz": "Hora de Perú (Lima)", "cal.soon": "Horarios disponibles muy pronto. Reserva una clase de prueba gratis y buscamos un horario que te venga bien.",
    "cal.more": "↓ Más horarios hasta las 22:00", "cal.loading": "Cargando horarios disponibles…",
    "how.1": "Elige Clase de prueba, o Clase si ya estudias conmigo. Escoge tu color con la flecha junto a Clase.",
    "how.2": "Toca un horario libre en el calendario.", "how.3": "Pulsa \u201cReservar este horario\u201d y en la siguiente página añade tu nombre y email. Recibirás el enlace de la clase por email.",
    "how.notice": "Reserva con al menos 4 horas de antelación.", "how.note": "*Los horarios rayados ya están ocupados.", "cal.trial": "Clase de prueba", "cal.class": "Clase", "cal.color": "Elige tu color", "cal.pick": "Elige un horario libre en el calendario.", "cal.book": "Reservar este horario →",
    "spanish.title": "", "spanish.p": "", "spanish.l1": "", "spanish.l2": "", "spanish.l3": "",
    "spanish.btn": "", "spanish.note": "", "spanish.msg": "",
    "prices.title": "Precios",
    "prices.sub": "Tu primera clase es de prueba y gratis. Los paquetes son mensuales: mientras más clases tomas al mes, menos pagas por cada una.",
    "prices.one": "1 clase", "prices.n": "{n} clases", "prices.nMonth": "{n} clases por mes", "prices.monthly": "Paquete mensual", "prices.once": "Pago único", "prices.popular": "Más popular", "prices.best": "Mejor precio",
    "prices.per": "por clase", "prices.total": "{total} en total", "prices.each": "{price} por clase", "prices.save": "Ahorras {amount}", "prices.free1": "1 clase gratis", "prices.freeN": "{n} clases gratis", "prices.full": "Sin paquete",
    "prices.buy": "Pagar con PayPal", "prices.pick": "Elegir un horario", "prices.yape": "Pagar con Yape/Plin", "prices.or": "o {usd} con PayPal",
    "prices.note": "Yape/Plin: envía el monto al {number} y mándame la captura por WhatsApp.",
    "prices.item": "Paquete mensual de {n} clases con Arturo", "prices.waMsg": "¡Hola Arturo! Quiero el paquete de {n} clases ({amount}). Te envío la captura del Yape/Plin:",
    "group.title": "Trae a un amigo", "group.lead": "Aprendan juntos en un grupo pequeño de 2 a 4 personas ¡y paguen menos!",
    "group.badge": "Más de 25% menos que las clases privadas", "group.plan": "{n} clases por semana", "group.month": "/mes por persona", "group.each": "{price} por clase",
    "group.fast": "Avanzas más rápido", "group.btn": "Pregunta por un grupo en WhatsApp", "group.msg": "¡Hola Arturo! Quiero clases en grupo con un amigo (Trae a un amigo).",
    "group.note": "Mismo nivel, un horario fijo cada semana, pago mensual. Con PayPal: {usd2} o {usd3} al mes.",
    "pay.havePack": "Tengo un paquete: reservar este horario →", "paid.packText": "Tu paquete de {n} clases está listo. Ahora reserva tu primera clase.", "paid.packBtn": "Reservar mi primera clase →",
    "reviews.title": "Lo que dicen mis alumnos",
    "final.title": "¿No sabes si es para ti? ¡Prueba una clase gratis!",
    "footer.follow": "Sígueme en Instagram:"
  },
  uk: {
    "cal.pay": "Оплатити й записатися →", "how.pay": "Уроки оплачуються перед записом через PayPal. Пробний урок безкоштовний.",
    "pay.title": "1 урок", "pay.lead": "Спершу оплата, потім підтверди цей час у Calendly.", "pay.paypal": "Оплатити через PayPal",
    "pay.yape": "Yape / Plin", "pay.yapeText": "Надішли {amount} на {number}, потім запишись.", "pay.yapeDone": "Я оплатив(ла), записатися →",
    "pay.wa": "Надіслати скриншот у WhatsApp", "pay.waMsg": "Привіт, Артуро! Я оплатив(ла) через Yape/Plin урок {time}. Ось скриншот:",
    "pay.item": "Урок з Артуро", "paid.title": "Дякую, оплата пройшла!", "paid.text": "Останній крок: підтверди свій час у Calendly.",
    "paid.btn": "Підтвердити {time} →", "paid.pick": "Обрати час →", "paid.close": "Закрити",
    "footer.tg": "Напиши мені в Telegram",
    "footer.visits": "Відвідувань: {n}",
    "about.d1": "Привіт і ласкаво просимо! Я Артуро, викладач англійської та іспанської з Ліми, Перу. Іспанська — моя рідна мова, у мене є сертифікат TEFL, і з 2020 року я даю приватні уроки. Я працював з людьми з різних куточків світу й дуже люблю дізнаватися про їхнє життя та культуру.", "about.d2": "На моїх уроках ми говоримо з першої хвилини. Ми працюємо мовою, яку ти вивчаєш, через запитання, відповіді та повсякденні ситуації, щоб замість зубріння правил була жива практика. Я пояснюю зрозуміло, виправляю з підтримкою і даю час підібрати слова. Досвід у персональних тренуваннях і викладанні музики допомагає мені робити кожен урок чітким, послідовним і енергійним.", "about.d3": "Я викладаю всі рівні — від початкового до просунутого (A1–C1) — і спеціалізуюся на дорослих. Англійська чи іспанська потрібна тобі для роботи, подорожей або повсякденного життя — ми побудуємо уроки навколо твоїх цілей. Запишись на безкоштовний пробний урок і розкажи, чого хочеш досягти. Чекаю на зустріч!", "fact.since": "Викладаю з 2020 року", "fact.world": "Учні з усього світу",
    "fact.place": "Ліма, Перу", "fact.native": "Рідна мова — іспанська", "fact.tefl": "Сертифікат TEFL", "fact.teach": "Викладаю англійську та іспанську", "fact.online": "Онлайн, рівні A1–C1", "fact.bg": "Досвід у музиці та персональних тренуваннях",
    "nav.about": "Про мене", "nav.lessons": "Уроки", "nav.prices": "Ціни",
    "hero.eyebrow": "Онлайн-уроки англійської для дорослих",
    "hero.title": "Говори англійською впевнено з першого уроку.",
    "hero.sub": "Індивідуальні та групові уроки під твої цілі та потреби, з акцентом на спілкуванні та гнучким розкладом під твій ритм.",
    "cta.book": "Безкоштовний пробний урок", "cta.prices": "Дивитися ціни",
    "badge.tefl": "Сертифікат TEFL", "badge.online": "100% онлайн",
    "about.title": "Хто я",
    "about.p1": "Привіт, я Артуро, викладач англійської з сертифікатом TEFL із Ліми, Перу. Моя рідна мова — іспанська. Я викладаю англійську онлайн для дорослих (а також для молодших учнів), від нуля до просунутого рівня (A1–C1).",
    "about.p2": "Мій досвід у персональних тренуваннях і викладанні музики видно на кожному уроці: чіткі кроки, регулярна практика і багато енергії, щоб мотивація не зникала тиждень за тижнем.",
    "goals.title": "Мої цілі",
    "goals.1t": "Справжня, жива мова", "goals.1d": "Ти вчишся розуміти реальні запитання й відповідати на них, а не просто зубрити правила граматики.",
    "goals.2t": "Впевненість у розмові", "goals.2d": "Говоріння та слухання на першому місці, тож тобі комфортно говорити з першої хвилини.",
    "goals.3t": "Помітний прогрес", "goals.3d": "Щомісяця ти бачиш чіткий прогрес у тому, що розумієш, і в тому, як говориш.",
    "offer.title": "Що я пропоную",
    "offer.method": "Уроки проходять за прямим методом: на занятті ми говоримо тільки англійською. Спершу це виклик, але саме так найшвидше починаєш думати мовою.",
    "offer.1t": "Індивідуальні уроки", "offer.1d": "Один на один, повністю під твої цілі та потреби.",
    "offer.2t": "Групові уроки", "offer.2d": "Навчайся разом з іншими та практикуй живу розмову.",
    "offer.3t": "Бізнес-англійська", "offer.3d": "Зустрічі, листи й презентації для роботи.",
    "offer.4t": "Запишись на урок!", "offer.4d": "Обирай час уроків, який підходить саме тобі.", "offer.4cta": "Переглянути вільний час →",
    "cal.tz": "Час за Києвом (Україна)", "cal.soon": "Вільний час з'явиться зовсім скоро. Запишись на безкоштовний пробний урок, і ми знайдемо зручний час.",
    "cal.more": "↓ Більше часу до 22:00", "cal.loading": "Завантажуємо вільний час…",
    "how.1": "Обери Пробний урок або Урок, якщо ти вже навчаєшся зі мною. Свій колір обирай стрілкою поруч з «Урок».",
    "how.2": "Натисни на вільний час у календарі.", "how.3": "Натисни «Записатися на цей час» і на наступній сторінці додай ім'я та email. Посилання на урок прийде на пошту.",
    "how.notice": "Записуйся щонайменше за 4 години до уроку.", "how.note": "*Заштриховані години вже зайняті.", "cal.trial": "Пробний урок", "cal.class": "Урок", "cal.color": "Обери свій колір", "cal.pick": "Обери вільний час у календарі.", "cal.book": "Записатися на цей час →",
    "spanish.title": "Також викладаю іспанську",
    "spanish.p": "Іспанська — моя рідна мова. Хочеш її вивчати? Запитай про це на безкоштовному пробному уроці.",
    "spanish.l1": "", "spanish.l2": "", "spanish.l3": "",
    "spanish.btn": "Напиши мені про іспанську", "spanish.note": "Запитай про рівні, ціни чи розклад. ¡Te espero!", "spanish.msg": "",
    "prices.title": "Ціни",
    "prices.sub": "Перший урок — безкоштовний пробний. Пакети місячні: що більше уроків на місяць, то дешевший кожен.",
    "prices.one": "1 урок", "prices.n": "{n} уроків", "prices.nMonth": "{n} уроків на місяць", "prices.nMonth2": "{n} уроки на місяць", "prices.monthly": "Місячний пакет", "prices.once": "Разова оплата", "prices.n2": "{n} уроки", "prices.popular": "Найпопулярніше", "prices.best": "Найвигідніше",
    "prices.per": "за урок", "prices.total": "{total} разом", "prices.each": "{price} за урок", "prices.save": "Економія {amount}", "prices.free1": "1 урок у подарунок", "prices.freeN": "{n} уроки у подарунок", "prices.full": "Без пакета",
    "prices.buy": "Оплатити через PayPal", "prices.pick": "Обрати час", "prices.yape": "", "prices.or": "",
    "prices.note": "",
    "prices.item": "Місячний пакет із {n} уроків з Артуро", "prices.waMsg": "",
    "group.title": "Приводь друга", "group.lead": "Навчайтеся разом у маленькій групі з 2–4 людей і платіть менше!",
    "group.badge": "Приблизно на 25% дешевше за індивідуальні уроки", "group.plan": "{n} уроки на тиждень", "group.month": "/місяць з людини", "group.each": "{price} за урок",
    "group.fast": "Швидший прогрес", "group.btn": "Запитати про групу в Telegram", "group.msg": "",
    "group.note": "Однаковий рівень, фіксований час щотижня, оплата щомісяця.",
    "pay.havePack": "У мене є пакет: записатися на цей час →", "paid.packText": "Твій пакет із {n} уроків готовий. Тепер запишись на перший урок.", "paid.packBtn": "Записатися на перший урок →",
    "reviews.title": "Відгуки учнів",
    "final.title": "Сумніваєшся, чи це для тебе? Спробуй безкоштовний урок!",
    "footer.follow": "Instagram:"
  }
};

const TITLES = {
  en: "Engespatutor · English lessons",
  es: "Engespatutor · Clases de inglés",
  uk: "Engespatutor · Уроки англійської"
};

function pickInitialLang() {
  const fromUrl = new URLSearchParams(location.search).get("lang");
  if (fromUrl && T[fromUrl]) return fromUrl;
  try { const saved = localStorage.getItem("lang"); if (saved && T[saved]) return saved; } catch (e) {}
  const nav = (navigator.language || "en").slice(0, 2).toLowerCase();
  if (nav === "es") return "es";
  if (nav === "uk" || nav === "ru") return "uk";
  return "en";
}

const HELLOS = { en: "Hi! How are you?", es: "¡Hola! ¿Qué tal?", uk: "Привіт! Як справи?" };
let helloIndex = 0;
const helloOrder = ["en", "es", "uk"];

function setLang(lang) {
  const t = T[lang];
  document.documentElement.lang = lang;
  document.title = TITLES[lang];
  renderVisits(lang);
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t[el.dataset.i18n] ?? ""; });
  document.querySelectorAll("[data-hide-in]").forEach(el => { el.hidden = el.dataset.hideIn === lang; });
  document.querySelectorAll("[data-only-in]").forEach(el => { el.hidden = el.dataset.onlyIn !== lang; });
  renderPrices(t, lang);
  document.querySelectorAll(".lang button").forEach(b => b.classList.toggle("active", b.dataset.lang === lang));
  try { localStorage.setItem("lang", lang); } catch (e) {}
  // Greeting starts in the language the visitor chose
  helloIndex = helloOrder.indexOf(lang);
  const ht = document.querySelector(".hello-text");
  if (ht) ht.textContent = HELLOS[lang];
  document.querySelectorAll(".how-pay").forEach(el => { el.hidden = !payOn(); });
  // Spanish section: message button (WhatsApp, or Telegram on the Ukrainian page)
  document.querySelectorAll(".spanish-btn").forEach(a => {
    a.href = lang === "uk" ? "https://t.me/" + TELEGRAM : "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(t["spanish.msg"]);
  });
  equalizeGoalCards();
  renderCalendar();
}

// ===== Week calendar (7:00–22:00, half-hour rows) =====
// EN + ES show Peru time, UA shows Ukraine time. Every page reads the same data from Calendly,
// so a time taken in one language is taken in all of them.
const CAL_ZONES = { en: "America/Lima", es: "America/Lima", uk: "Europe/Kyiv" };
const LOCALES = { en: "en-GB", es: "es-ES", uk: "uk-UA" };
const DAY_KEYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
const CAL_START = 7 * 60, CAL_END = 22 * 60, CAL_STEP = 30; // minutes
const TRIAL_COLOR = "#FFD500";
const CLASS_COLORS = [
  ["#E63946", "Red"], ["#F4845F", "Coral"], ["#F79D3B", "Orange"], ["#E9B949", "Gold"], ["#A7C957", "Olive"],
  ["#43AA8B", "Green"], ["#06D6A0", "Mint"], ["#2A9D8F", "Teal"], ["#4CC9F0", "Sky"], ["#277DA1", "Ocean"],
  ["#4361EE", "Blue"], ["#3A0CA3", "Indigo"], ["#7209B7", "Purple"], ["#B5179E", "Magenta"], ["#F72585", "Pink"],
  ["#FF99C8", "Rose"], ["#9C6644", "Brown"], ["#264653", "Slate"], ["#6C757D", "Grey"], ["#14213D", "Navy"]
];

// From Calendly (filled once the connector answers):
//   freeSlots.trial / .class: Map of start time (ms) -> direct Calendly link for that time
//   busyRanges: [start, end] in ms, shown as "taken"
let freeSlots = { trial: new Map(), class: null };
let busyRanges = [];
let calStatus = "loading"; // "loading", "ready" or "error"
let calScrollKey = ""; // phone: jump to the first free time once per week/language shown
let calMode = "trial";
let calColor = CLASS_COLORS[10][0];
let calPicked = null; // timestamp (ms) of the chosen slot
try {
  const c = localStorage.getItem("classColor"); if (CLASS_COLORS.some(x => x[0] === c)) calColor = c;
  const m = localStorage.getItem("lessonMode"); if (m === "trial" || m === "class") calMode = m;
} catch (e) {}

// Wall-clock parts of a moment in a time zone
function zoneParts(ms, zone) {
  const p = {};
  new Intl.DateTimeFormat("en-US", { timeZone: zone, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", weekday: "short" })
    .formatToParts(new Date(ms)).forEach(x => { p[x.type] = x.value; });
  return { y: +p.year, m: +p.month, d: +p.day, h: +p.hour % 24, min: +p.minute, wd: p.weekday.slice(0, 3).toLowerCase() };
}
// The real moment for a wall-clock time in a time zone (handles summer/winter time)
function zoneToMs(y, m, d, minutes, zone) {
  const guess = Date.UTC(y, m - 1, d, 0, minutes);
  let ms = guess;
  for (let i = 0; i < 2; i++) {
    const p = zoneParts(ms, zone);
    const shown = Date.UTC(p.y, p.m - 1, p.d, p.h, p.min);
    ms += guess - shown;
  }
  return ms;
}
// Free times for the lesson type chosen (Class falls back to the trial times if there's no class event)
function modeSlots() { return (calMode === "class" && freeSlots.class) || freeSlots.trial; }
// "open" (free to book in Calendly), "taken" (busy) or "" (not offered)
function slotState(ms) {
  if (ms <= Date.now() + MIN_NOTICE_HOURS * 3600000) return "";
  if (modeSlots().has(ms)) return "open";
  const end = ms + CAL_STEP * 60000;
  return busyRanges.some(([s, e]) => ms < e && end > s) ? "taken" : "";
}
function isOpen(ms) { return slotState(ms) === "open"; }
function textOn(hex) {
  const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  return (0.299 * r + 0.587 * g + 0.114 * b) > 160 ? "#14213D" : "#fff";
}
function slotColor() { return calMode === "trial" ? getComputedStyle(document.querySelector(".cal-box")).getPropertyValue("--trial").trim() || TRIAL_COLOR : calColor; }

function renderCalendar() {
  const box = document.querySelector(".cal-box");
  if (!box) return;
  const lang = document.documentElement.lang || "en";
  const t = T[lang], loc = LOCALES[lang] || "en-GB", zone = CAL_ZONES[lang] || "America/Lima";

  // Mode buttons + colour
  box.style.setProperty("--pick", calColor);
  box.style.setProperty("--slot", slotColor());
  box.querySelectorAll(".mode-btn").forEach(b => { const on = b.dataset.mode === calMode; b.classList.toggle("active", on); b.setAttribute("aria-pressed", on); });
  box.querySelector(".color-toggle").setAttribute("aria-label", t["cal.color"]);
  box.querySelectorAll(".swatch").forEach(s => s.setAttribute("aria-checked", s.dataset.color === calColor));

  // Monday to Saturday, no dates: each column is the NEXT upcoming day of that name
  // (today included), in the page's time zone
  const now = zoneParts(Date.now(), zone);
  const todayIdx = DAY_KEYS.indexOf(now.wd);
  const days = [1, 2, 3, 4, 5, 6].map(wd => {
    let ahead = (wd - todayIdx + 7) % 7;
    // Today is over (nothing left to book before 22:00 with the notice) -> show next week's day
    if (ahead === 0 && now.h * 60 + now.min + MIN_NOTICE_HOURS * 60 >= CAL_END) ahead = 7;
    const u = new Date(Date.UTC(now.y, now.m - 1, now.d + ahead));
    return { y: u.getUTCFullYear(), m: u.getUTCMonth() + 1, d: u.getUTCDate(), date: u, today: ahead === 0 };
  });
  box.querySelector(".tz-note").textContent = t["cal.tz"];

  // Grid: header row, then one row per half hour
  const grid = box.querySelector(".cal-grid");
  const fmtWd = new Intl.DateTimeFormat(loc, { weekday: "short", timeZone: "UTC" });
  const fmtFull = new Intl.DateTimeFormat(loc, { weekday: "long", day: "numeric", month: "long", timeZone: zone });
  const fmtDayName = new Intl.DateTimeFormat(loc, { weekday: "long", timeZone: zone });
  const fmtTime = new Intl.DateTimeFormat(loc, { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: zone });
  const frag = document.createDocumentFragment();
  const corner = document.createElement("div"); corner.className = "cal-corner"; frag.appendChild(corner);
  days.forEach(day => {
    const h = document.createElement("div");
    h.className = "cal-dh" + (day.today ? " today" : "");
    h.innerHTML = "<b></b>";
    h.firstChild.textContent = fmtWd.format(day.date).replace(".", "");
    frag.appendChild(h);
  });
  let anyOpen = false;
  for (let min = CAL_START; min < CAL_END; min += CAL_STEP) {
    const lbl = document.createElement("div");
    lbl.className = "cal-time" + (min % 60 ? " half" : "");
    lbl.textContent = Math.floor(min / 60) + ":" + String(min % 60).padStart(2, "0");
    frag.appendChild(lbl);
    days.forEach(day => {
      const ms = zoneToMs(day.y, day.m, day.d, min, zone);
      const state = slotState(ms);
      const open = state === "open", taken = state === "taken";
      if (open) anyOpen = true;
      const c = document.createElement("button");
      c.type = "button";
      c.className = "cal-cell" + (open ? " open" : taken ? " taken" : "") + (open && ms === calPicked ? " selected" : "");
      c.disabled = !open;
      c.setAttribute("aria-label", fmtFull.format(ms) + ", " + fmtTime.format(ms));
      if (open) c.addEventListener("click", () => { calPicked = ms; calPayOpen = false; renderCalendar(); });
      frag.appendChild(c);
    });
  }
  grid.replaceChildren(frag);
  const soon = box.querySelector(".cal-soon");
  soon.hidden = anyOpen;
  soon.lastElementChild.textContent = calStatus === "loading" ? t["cal.loading"] : t["cal.soon"];

  // Phones: open the scroll window at the first free time (else at the top)
  const wrap = box.querySelector(".cal-grid-wrap");
  const key = lang;
  if (key !== calScrollKey) {
    calScrollKey = key;
    const cells = [...grid.querySelectorAll(".cal-cell")];
    const firstOpen = cells.findIndex(c => c.classList.contains("open"));
    if (firstOpen >= 0 && wrap.scrollHeight > wrap.clientHeight) {
      const row = cells[firstOpen].offsetTop - grid.querySelector(".cal-dh").offsetHeight - 4;
      wrap.scrollTop = Math.max(0, row);
    } else {
      wrap.scrollTop = 0;
    }
  }
  updateCalEnd();

  // Footer: what's picked, then the name field + book button
  const pick = box.querySelector(".cal-pick"), form = box.querySelector(".cal-form");
  const book = box.querySelector(".cal-book");
  const paying = calMode === "class" && payOn();
  book.textContent = paying ? t["cal.pay"] : t["cal.book"];
  const panel = box.querySelector(".pay-panel");
  if (calPicked && isOpen(calPicked)) {
    pick.innerHTML = "";
    const b = document.createElement("b");
    b.textContent = (calMode === "trial" ? t["cal.trial"] : t["cal.class"]) + " · ";
    const when = fmtDayName.format(calPicked) + ", " + fmtTime.format(calPicked);
    pick.append(b, when);
    // Calendly's own link for exactly this time (the time is already picked there)
    calBookUrl = modeSlots().get(calPicked) || BOOKING_URL;
    if (calMode === "trial") calBookUrl = tagUrl(calBookUrl, TAG.trial);
    form.hidden = paying && calPayOpen;
    if (paying && calPayOpen) renderPayPanel(panel, t, lang, when, calBookUrl); else panel.hidden = true;
  } else {
    calPicked = null;
    calBookUrl = "";
    calPayOpen = false;
    pick.textContent = "";
    form.hidden = true;
    panel.hidden = true;
  }
  box.querySelector(".cal-foot").style.display = calPicked ? "" : "none";
  renderPaidBanner(box, t, fmtDayName, fmtTime);
}
let calBookUrl = "";
let calPayOpen = false;

// ===== Payment helpers =====
function payOn() { return !!(PAYPAL_ID && PRICES.single); }
// Prefill Calendly's first booking question
function tagUrl(url, answer) {
  try { const u = new URL(url); u.searchParams.set("a1", answer); return u.toString(); } catch (e) { return url; }
}
function fill(s, v) { return s.replace(/\{(\w+)\}/g, (_, k) => (v[k] ?? "")); }
function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}

// The box under the calendar: PayPal button, plus Yape/Plin on the Spanish page
// ===== Price cards: per-lesson price big, total and savings below, a buy button on each =====
function money(v, cur) {
  const r = Math.round(v * 100) / 100;
  const txt = Number.isInteger(r) ? String(r) : r.toFixed(2);
  return cur === "pen" ? "S/ " + txt : "$" + txt;
}
function renderPrices(t, lang) {
  const box = document.querySelector(".prices");
  if (!box) return;
  box.replaceChildren();
  const soles = lang === "es" && PRICE_PEN && YAPE.number;
  const cur = soles ? "pen" : "usd";
  const base = PACKS[0][cur];
  const back = SITE_URL + "?lang=" + lang;
  PACKS.forEach(p => {
    const card = el("article", "card price" + (p.tag === "popular" ? " featured" : "") + (p.tag === "best" ? " best" : ""));
    if (p.tag) card.append(el("span", "tag", t[p.tag === "best" ? "prices.best" : "prices.popular"]));
    // Ukrainian: 2–4 take "уроки", 5+ take "уроків"
    const few = t["prices.nMonth2"] && [2, 3, 4].includes(p.n % 10) && !(p.n % 100 >= 12 && p.n % 100 <= 14);
    card.append(el("h3", null, p.n === 1 ? t["prices.one"] : fill(t[few ? "prices.nMonth2" : "prices.nMonth"], { n: p.n })));
    // Total price big, the full price (single-lesson rate) crossed out next to it, per-lesson price below
    const save = base * p.n - p[cur];
    const amt = el("p", "amount");
    amt.append(document.createTextNode(money(p[cur], cur)));
    if (save > 0) amt.append(el("del", "amount-was", money(base * p.n, cur)));
    amt.append(el("span", "amount-per", t[p.n === 1 ? "prices.once" : "prices.monthly"]));
    card.append(amt);
    card.append(el("p", "price-total", p.n === 1 ? t["prices.full"] : fill(t["prices.each"], { price: money(p[cur] / p.n, cur) })));
    // A saving worth whole lessons reads better as "free lessons"
    const free = save > 0 && save % base === 0 ? save / base : 0;
    const saveTxt = free ? (free === 1 ? t["prices.free1"] : fill(t["prices.freeN"], { n: free })) : fill(t["prices.save"], { amount: money(save, cur) });
    card.append(el("p", "price-save" + (save > 0 ? "" : " none"), save > 0 ? saveTxt : "\u00a0"));
    if (soles) card.append(el("p", "price-or", fill(t["prices.or"], { usd: money(p.usd, "usd") })));
    const acts = el("div", "price-actions");
    if (p.n === 1) {
      const a = el("a", "pay-btn pay-btn-pp", t["prices.pick"]);
      a.href = "#schedule";
      acts.append(a);
    } else {
      if (soles && WHATSAPP) {
        const y = el("a", "pay-btn pay-btn-yape", t["prices.yape"]);
        y.href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(fill(t["prices.waMsg"], { n: p.n, amount: money(p.pen, "pen") }));
        y.target = "_blank"; y.rel = "noopener";
        acts.append(y);
      }
      if (PAYPAL_ID) {
        const f = el("form", "pay-paypal");
        f.method = "post";
        f.action = "https://www.paypal.com/cgi-bin/webscr";
        const fields = {
          cmd: "_xclick", business: PAYPAL_ID, item_name: fill(t["prices.item"], { n: p.n }),
          amount: String(p.usd), currency_code: "USD", no_shipping: "1", charset: "utf-8", rm: "1",
          return: back + "&paid=paypal&pack=" + p.n + "#schedule", cancel_return: back + "#prices"
        };
        Object.entries(fields).forEach(([k, v]) => { const i = el("input"); i.type = "hidden"; i.name = k; i.value = v; f.append(i); });
        const b = el("button", "pay-btn " + (soles ? "pay-btn-ghost" : "pay-btn-pp"), t["prices.buy"]);
        b.type = "submit";
        f.append(b);
        acts.append(f);
      }
    }
    card.append(acts);
    box.append(card);
  });
  renderGroups(t, lang, cur);
  const note = document.querySelector("#prices .note");
  // Only the Spanish page has a note (the Yape/Plin number); hidden elsewhere
  if (note) {
    note.textContent = fill(t["prices.note"], { number: YAPE.number + (YAPE.name ? " (" + YAPE.name + ")" : "") });
    note.hidden = !t["prices.note"];
  }
}

// ===== "Bring a friend": small-group monthly plans, booked by message =====
function renderGroups(t, lang, cur) {
  const box = document.querySelector(".group-offer");
  if (!box) return;
  box.replaceChildren();
  const head = el("div", "group-head");
  head.append(el("h3", null, "👋 " + t["group.title"]), el("span", "group-badge", t["group.badge"]));
  box.append(head, el("p", "group-lead", t["group.lead"]));
  const plans = el("div", "group-plans");
  GROUP_PLANS.forEach((g, i) => {
    const lessons = g.perWeek * 4;
    const card = el("div", "group-plan");
    card.append(el("p", "group-plan-name", fill(t["prices.nMonth"], { n: lessons })));
    const price = el("p", "group-price");
    price.append(document.createTextNode(money(g[cur], cur)), el("span", null, " " + t["group.month"]));
    card.append(price);
    const sub = fill(t["group.each"], { price: cur === "pen" ? "≈ " + money(Math.round(g.pen / lessons), "pen") : money(g.usd / lessons, "usd") }) + (i === GROUP_PLANS.length - 1 ? " · " + t["group.fast"] : "");
    card.append(el("p", "group-each", sub));
    plans.append(card);
  });
  box.append(plans);
  const foot = el("div", "group-foot");
  const btn = el("a", "pay-btn pay-btn-pp", t["group.btn"]);
  btn.href = lang === "uk" ? "https://t.me/" + TELEGRAM : "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(t["group.msg"]);
  btn.target = "_blank"; btn.rel = "noopener";
  foot.append(btn, el("p", "group-note", fill(t["group.note"], {
    usd2: money(GROUP_PLANS[0].usd, "usd"), usd3: money(GROUP_PLANS[1].usd, "usd") })));
  box.append(foot);
}

function renderPayPanel(panel, t, lang, when, slotUrl) {
  panel.replaceChildren();
  const head = el("p", "pay-head");
  head.append(el("b", null, t["pay.title"] + " · $" + PRICES.single + " USD"));
  panel.append(head, el("p", "pay-lead", t["pay.lead"]));

  // PayPal: after paying, PayPal sends the student back here (?paid=paypal) to confirm the time
  const back = SITE_URL + "?lang=" + lang;
  const f = el("form", "pay-paypal");
  f.method = "post";
  f.action = "https://www.paypal.com/cgi-bin/webscr";
  const fields = {
    cmd: "_xclick", business: PAYPAL_ID, item_name: t["pay.item"] + " · " + when,
    amount: String(PRICES.single), currency_code: "USD", no_shipping: "1", charset: "utf-8", rm: "1",
    return: back + "&paid=paypal&slot=" + calPicked + "#schedule",
    cancel_return: back + "#schedule"
  };
  Object.entries(fields).forEach(([k, v]) => { const i = el("input"); i.type = "hidden"; i.name = k; i.value = v; f.append(i); });
  const pp = el("button", "pay-btn pay-btn-pp", t["pay.paypal"]);
  pp.type = "submit";
  f.append(pp);
  panel.append(f);

  if (lang === "es" && YAPE.number && PRICE_PEN) {
    const y = el("div", "pay-yape");
    y.append(el("p", "pay-yape-title", t["pay.yape"]));
    y.append(el("p", null, fill(t["pay.yapeText"], { amount: "S/ " + PRICE_PEN, number: YAPE.number + (YAPE.name ? " (" + YAPE.name + ")" : "") })));
    const done = el("a", "pay-btn pay-btn-yape", t["pay.yapeDone"]);
    done.href = tagUrl(slotUrl, TAG.yape);
    done.target = "_blank"; done.rel = "noopener";
    y.append(done);
    if (WHATSAPP) {
      const wa = el("a", "pay-wa", t["pay.wa"]);
      wa.href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(fill(t["pay.waMsg"], { time: when }));
      wa.target = "_blank"; wa.rel = "noopener";
      y.append(wa);
    }
    panel.append(y);
  }
  // Students who already bought a package book without paying again
  const pk = el("a", "pay-pack", t["pay.havePack"]);
  pk.href = tagUrl(slotUrl, TAG.pack);
  pk.target = "_blank"; pk.rel = "noopener";
  panel.append(pk);
  panel.hidden = false;
}

// Back from PayPal: "Thank you" box with the button that opens Calendly on the paid time
const paidParams = new URLSearchParams(location.search);
let paidSlot = paidParams.get("paid") === "paypal" ? Number(paidParams.get("slot")) || 0 : 0;
const paidPack = paidParams.get("paid") === "paypal" ? Number(paidParams.get("pack")) || 0 : 0;
let paidShown = !!(paidSlot || paidPack);
function renderPaidBanner(box, t, fmtDayName, fmtTime) {
  const ban = box.querySelector(".paid-banner");
  if (!ban) return;
  if (!paidShown) { ban.hidden = true; return; }
  ban.replaceChildren();
  const close = el("button", "paid-close", "×");
  close.type = "button";
  close.setAttribute("aria-label", t["paid.close"]);
  close.addEventListener("click", () => { paidShown = false; ban.hidden = true; });
  ban.append(close, el("p", "paid-title", "✅ " + t["paid.title"]),
    el("p", "paid-text", paidPack ? fill(t["paid.packText"], { n: paidPack }) : t["paid.text"]));
  if (paidPack) {
    const go = el("a", "pay-btn pay-btn-pp", t["paid.packBtn"]);
    go.href = tagUrl(BOOKING_URL, "Package " + paidPack + " – PayPal");
    go.target = "_blank"; go.rel = "noopener";
    ban.append(go);
    ban.hidden = false;
    return;
  }
  // The paid time if it's still free, otherwise Calendly's normal page to pick another
  const direct = paidSlot && (freeSlots.class || freeSlots.trial).get(paidSlot);
  const go = el("a", "pay-btn pay-btn-pp",
    direct ? fill(t["paid.btn"], { time: fmtDayName.format(paidSlot) + ", " + fmtTime.format(paidSlot) }) : t["paid.pick"]);
  go.href = tagUrl(direct || BOOKING_URL, TAG.paypal);
  go.target = "_blank"; go.rel = "noopener";
  ban.append(go);
  ban.hidden = false;
}

// Hide the fade + "more times" hint once the bottom of the scroll window is reached
function updateCalEnd() {
  const wrap = document.querySelector(".cal-grid-wrap");
  if (!wrap) return;
  wrap.parentElement.classList.toggle("at-end", wrap.scrollTop + wrap.clientHeight >= wrap.scrollHeight - 4);
}

// Colour swatches (built once)
(function initCalendar() {
  const box = document.querySelector(".cal-box");
  if (!box) return;
  const sw = box.querySelector(".swatches"), menu = box.querySelector(".color-menu"), toggle = box.querySelector(".color-toggle");
  sw.setAttribute("role", "radiogroup");
  CLASS_COLORS.forEach(([hex, name]) => {
    const s = document.createElement("button");
    s.type = "button"; s.className = "swatch"; s.dataset.color = hex; s.style.background = hex;
    s.setAttribute("role", "radio"); s.setAttribute("aria-label", name);
    s.addEventListener("click", () => {
      calColor = hex; calMode = "class";
      try { localStorage.setItem("classColor", hex); localStorage.setItem("lessonMode", "class"); } catch (e) {}
      closeMenu(); renderCalendar();
    });
    sw.appendChild(s);
  });
  function closeMenu() { menu.hidden = true; toggle.setAttribute("aria-expanded", "false"); }
  toggle.addEventListener("click", e => { e.stopPropagation(); const open = menu.hidden; menu.hidden = !open; toggle.setAttribute("aria-expanded", open); });
  document.addEventListener("click", e => { if (!menu.hidden && !menu.contains(e.target)) closeMenu(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });
  box.querySelectorAll(".mode-btn").forEach(b => b.addEventListener("click", () => {
    calMode = b.dataset.mode;
    calPayOpen = false;
    try { localStorage.setItem("lessonMode", calMode); } catch (e) {}
    renderCalendar();
  }));
  box.querySelector(".cal-grid-wrap").addEventListener("scroll", updateCalEnd, { passive: true });

  // "Book this time" opens Calendly on the chosen date (name and email are asked there)
  box.querySelector(".cal-form").addEventListener("submit", e => {
    e.preventDefault();
    if (!calBookUrl) return;
    if (calMode === "class" && payOn()) { calPayOpen = true; renderCalendar(); return; }
    window.open(calBookUrl, "_blank", "noopener");
  });
  window.addEventListener("resize", updateCalEnd);

  // Load free times and busy times from Calendly (through the connector)
  const toMap = ev => ev && Array.isArray(ev.slots)
    ? new Map(ev.slots.map(s => [Date.parse(s.start), s.url]).filter(([ms]) => !isNaN(ms)))
    : null;
  fetch(CALENDAR_URL).then(r => (r.ok ? r.json() : Promise.reject())).then(d => {
    freeSlots = { trial: toMap(d.trial) || new Map(), class: toMap(d.class) };
    busyRanges = (d.busy || []).map(b => [Date.parse(b.start), Date.parse(b.end)]).filter(([a, b]) => a < b);
    calStatus = "ready";
    calScrollKey = "";
    renderCalendar();
  }).catch(() => { calStatus = "error"; renderCalendar(); });
})();

// Phones: make the three objective cards the same height as the tallest one
function equalizeGoalCards() {
  const cards = [...document.querySelectorAll("#goals .card")];
  cards.forEach(c => { c.style.minHeight = ""; });
  if (window.innerWidth > 600) return;
  const tallest = Math.max(...cards.map(c => c.getBoundingClientRect().height));
  cards.forEach(c => { c.style.minHeight = tallest + "px"; });
}
window.addEventListener("resize", equalizeGoalCards);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(equalizeGoalCards);

document.querySelectorAll(".book").forEach(a => { a.href = tagUrl(BOOKING_URL, TAG.trial); });
document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));
setLang(pickInitialLang());

// Visit counter: count once per browser session (not on every reload), then show the total
function renderVisits(lang) {
  const e = document.querySelector(".visits");
  if (!e || VISITS == null) return;
  e.textContent = T[lang]["footer.visits"].replace("{n}", VISITS.toLocaleString(lang === "uk" ? "uk-UA" : lang));
  e.hidden = false;
}
(function countVisit() {
  let seen = false;
  try { seen = sessionStorage.getItem("counted") === "1"; } catch (e) {}
  const local = location.hostname === "localhost";
  fetch(VISIT_URL, { method: seen || local ? "GET" : "POST" })
    .then(r => r.json())
    .then(d => {
      if (typeof d.visits !== "number") return;
      VISITS = d.visits;
      try { sessionStorage.setItem("counted", "1"); } catch (e) {}
      renderVisits(document.documentElement.lang);
    })
    .catch(() => {});
})();

applyTheme(currentTheme());
document.querySelector(".theme-toggle")?.addEventListener("click", () => {
  const t = currentTheme() === "dark" ? "light" : "dark";
  applyTheme(t);
  try { localStorage.setItem("theme", t); } catch (e) {}
});
if (window.matchMedia) {
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener?.("change", e => {
    let saved = null; try { saved = localStorage.getItem("theme"); } catch (err) {}
    if (!saved) applyTheme(e.matches ? "dark" : "light");
  });
}

// Cycle the greeting every few seconds (skipped if the visitor prefers less motion)
const helloEl = document.querySelector(".hello-text");
const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (helloEl && !reduceMotion) {
  setInterval(() => {
    helloEl.classList.add("out");
    setTimeout(() => {
      helloIndex = (helloIndex + 1) % helloOrder.length;
      helloEl.textContent = HELLOS[helloOrder[helloIndex]];
      helloEl.classList.remove("out");
    }, 350);
  }, 2600);
}

// Phones: show the floating booking button once the main buttons scroll away,
// and hide it again when another booking button is on screen.
const bar = document.querySelector(".mobile-cta");
const inlineButtons = [...document.querySelectorAll(".book")].filter(b => b !== bar);
function updateBar() {
  const h = window.innerHeight;
  const anyVisible = inlineButtons.some(b => {
    const r = b.getBoundingClientRect();
    return r.bottom > 0 && r.top < h;
  });
  // Also hide it while a full-screen section ("Who I am", "My objectives") fills the view
  const onFullScreen = ["about", "goals"].some(id => {
    const el = document.getElementById(id);
    if (!el) return false;
    const r = el.getBoundingClientRect();
    return r.top < h * 0.5 && r.bottom > h * 0.5;
  });
  bar.classList.toggle("show", !anyVisible && !onFullScreen);
}
if (bar) {
  window.addEventListener("scroll", updateBar, { passive: true });
  window.addEventListener("resize", updateBar);
  updateBar();
}
