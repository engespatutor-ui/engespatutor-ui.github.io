// ===== Settings you may want to change =====
const BOOKING_URL = "https://calendly.com/engespatutor/30min";

// Prices in USD. Replace null with a number, e.g. single: 15
const PRICES = { single: null, pack5: null, pack10: null };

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
    "footer.tg": "DM me on Telegram",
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
    "goals.3t": "Progress at your pace", "goals.3d": "Every lesson is shaped around your goals, your level and your schedule.",
    "offer.title": "What I offer",
    "offer.method": "Lessons follow the direct method: we speak only English in class. It feels like a challenge at first, and it's the fastest way to start thinking in the language.",
    "offer.1t": "Individual lessons", "offer.1d": "One-to-one, fully tailored to your goals and needs.",
    "offer.2t": "Group lessons", "offer.2d": "Learn with others and practise real conversation together.",
    "offer.3t": "Business English", "offer.3d": "Meetings, emails and presentations for your work.",
    "offer.4t": "Flexible schedule", "offer.4d": "Book lesson times that fit your routine.", "offer.4cta": "See available times →",
    "spanish.title": "I also teach Spanish",
    "spanish.p": "Spanish is my native language, and I teach it the same way I teach English: conversation first, in Spanish from the very first minute, adapted to your level and goals.",
    "spanish.l1": "Beginner to advanced", "spanish.l2": "Individual or group lessons", "spanish.l3": "Ask about it in your free trial lesson",
    "prices.title": "Prices",
    "prices.sub": "Simple rates in US dollars. Your first lesson is a free trial.",
    "prices.p1": "Single lesson", "prices.p5": "5-lesson pack", "prices.p10": "10-lesson pack",
    "prices.popular": "Most popular", "prices.per": "per lesson", "prices.soon": "Coming soon",
    "prices.note": "Prices in USD. Your bank or payment provider converts the amount to your currency at checkout.",
    "reviews.title": "What students say",
    "final.title": "Not sure if it's for you? Try a free lesson!",
    "footer.follow": "Follow on Instagram:"
  },
  es: {
    "footer.tg": "Escríbeme por Telegram",
    "about.d1": "¡Hola y bienvenido! Soy Arturo, profesor de inglés y español en Lima, Perú. El español es mi lengua materna, tengo la certificación TEFL y doy clases particulares desde 2020. He trabajado con personas de muchas partes del mundo y disfruto mucho conociendo sus historias y culturas.", "about.d2": "Mis clases se centran en hablar desde el primer minuto. Trabajamos en el idioma que estás aprendiendo, con preguntas, respuestas y situaciones cotidianas, para que lo practiques en lugar de solo estudiar reglas. Explico con claridad, corrijo con apoyo y te doy tiempo para encontrar tus palabras. Mi experiencia en entrenamiento personal y enseñanza de música me ayuda a que cada clase sea clara, constante y llena de energía.", "about.d3": "Enseño todos los niveles, desde principiante hasta avanzado (A1–C1), y me especializo en adultos. Ya sea que necesites inglés o español para el trabajo, los viajes o la vida diaria, construiremos tus clases en torno a tus metas. Reserva una clase de prueba gratis y cuéntame qué te gustaría lograr. ¡Tengo muchas ganas de conocerte!", "fact.since": "Doy clases desde 2020", "fact.world": "Alumnos de todo el mundo",
    "fact.place": "Desde Lima, Perú", "fact.native": "Español como lengua materna", "fact.tefl": "Certificación TEFL", "fact.teach": "Enseño inglés y español", "fact.online": "Online, niveles A1–C1", "fact.bg": "Experiencia en música y entrenamiento personal",
    "nav.about": "Sobre mí", "nav.lessons": "Clases", "nav.prices": "Precios",
    "hero.eyebrow": "Clases de inglés online para adultos",
    "hero.title": "Habla inglés con confianza desde tu primera clase.",
    "hero.sub": "Clases individuales y grupales según tus metas y necesidades, con enfoque en la conversación y un horario flexible a tu ritmo.",
    "cta.book": "Reserva una clase de prueba gratis", "cta.prices": "Ver precios",
    "badge.tefl": "Certificación TEFL", "badge.online": "100% online",
    "about.title": "Quién soy",
    "about.p1": "Hola, soy Arturo, profesor de inglés con certificación TEFL, de Lima, Perú, y con el español como lengua materna. Enseño inglés online a adultos (y también a algunos más jóvenes), desde cero hasta nivel avanzado (A1–C1).",
    "about.p2": "Mi experiencia en entrenamiento personal y enseñanza de música se nota en cada clase: pasos claros, práctica constante y mucha energía para mantenerte motivado semana tras semana.",
    "goals.title": "Mis objetivos",
    "goals.1t": "Fluidez real y útil", "goals.1d": "Aprendes a entender y responder preguntas reales, no solo a memorizar reglas de gramática.",
    "goals.2t": "Confianza para hablar", "goals.2d": "Hablar y escuchar es lo primero, así te sientes cómodo desde el primer minuto.",
    "goals.3t": "Avanza a tu ritmo", "goals.3d": "Cada clase se adapta a tus metas, tu nivel y tu horario.",
    "offer.title": "Qué ofrezco",
    "offer.method": "Las clases siguen el método directo: en clase solo hablamos inglés. Al principio es un reto, y es la forma más rápida de empezar a pensar en el idioma.",
    "offer.1t": "Clases individuales", "offer.1d": "Uno a uno, totalmente adaptadas a tus metas y necesidades.",
    "offer.2t": "Clases grupales", "offer.2d": "Aprende con otros y practica conversación real.",
    "offer.3t": "Inglés para negocios", "offer.3d": "Reuniones, correos y presentaciones para tu trabajo.",
    "offer.4t": "Horario flexible", "offer.4d": "Reserva en los horarios que mejor te vengan.", "offer.4cta": "Ver horarios disponibles →",
    "spanish.title": "", "spanish.p": "", "spanish.l1": "", "spanish.l2": "", "spanish.l3": "",
    "prices.title": "Precios",
    "prices.sub": "Tarifas sencillas en dólares (USD). Tu primera clase es de prueba y gratis.",
    "prices.p1": "1 clase", "prices.p5": "Paquete de 5 clases", "prices.p10": "Paquete de 10 clases",
    "prices.popular": "Más popular", "prices.per": "por clase", "prices.soon": "Próximamente",
    "prices.note": "Precios en USD. Tu banco o el sistema de pago convierte el importe a tu moneda al pagar.",
    "reviews.title": "Lo que dicen mis alumnos",
    "final.title": "¿No sabes si es para ti? ¡Prueba una clase gratis!",
    "footer.follow": "Sígueme en Instagram:"
  },
  uk: {
    "footer.tg": "Напиши мені в Telegram",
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
    "goals.3t": "Прогрес у твоєму темпі", "goals.3d": "Кожен урок підлаштований під твої цілі, рівень і розклад.",
    "offer.title": "Що я пропоную",
    "offer.method": "Уроки проходять за прямим методом: на занятті ми говоримо тільки англійською. Спершу це виклик, але саме так найшвидше починаєш думати мовою.",
    "offer.1t": "Індивідуальні уроки", "offer.1d": "Один на один, повністю під твої цілі та потреби.",
    "offer.2t": "Групові уроки", "offer.2d": "Навчайся разом з іншими та практикуй живу розмову.",
    "offer.3t": "Бізнес-англійська", "offer.3d": "Зустрічі, листи й презентації для роботи.",
    "offer.4t": "Гнучкий розклад", "offer.4d": "Обирай час уроків, який підходить саме тобі.", "offer.4cta": "Переглянути вільний час →",
    "spanish.title": "Також викладаю іспанську",
    "spanish.p": "Іспанська — моя рідна мова. Хочеш її вивчати? Запитай про це на безкоштовному пробному уроці.",
    "spanish.l1": "", "spanish.l2": "", "spanish.l3": "",
    "prices.title": "Ціни",
    "prices.sub": "Прості ціни в доларах США. Перший урок — безкоштовний пробний.",
    "prices.p1": "1 урок", "prices.p5": "Пакет із 5 уроків", "prices.p10": "Пакет із 10 уроків",
    "prices.popular": "Найпопулярніше", "prices.per": "за урок", "prices.soon": "Скоро",
    "prices.note": "Ціни в USD. Банк або платіжна система конвертує суму у твою валюту під час оплати.",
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
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t[el.dataset.i18n] ?? ""; });
  document.querySelectorAll("[data-hide-in]").forEach(el => { el.hidden = el.dataset.hideIn === lang; });
  document.querySelectorAll("[data-only-in]").forEach(el => { el.hidden = el.dataset.onlyIn !== lang; });
  document.querySelectorAll("[data-price]").forEach(el => {
    const v = PRICES[el.dataset.price];
    el.textContent = v == null ? t["prices.soon"] : "$" + v;
    el.classList.toggle("soon", v == null);
  });
  document.querySelectorAll(".lang button").forEach(b => b.classList.toggle("active", b.dataset.lang === lang));
  try { localStorage.setItem("lang", lang); } catch (e) {}
  // Greeting starts in the language the visitor chose
  helloIndex = helloOrder.indexOf(lang);
  const ht = document.querySelector(".hello-text");
  if (ht) ht.textContent = HELLOS[lang];
  equalizeGoalCards();
}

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

document.querySelectorAll(".book").forEach(a => { a.href = BOOKING_URL; });
document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));
setLang(pickInitialLang());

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
