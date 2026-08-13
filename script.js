/* ===== ТАНЗИМОТ ===== */
// Рақами WhatsApp-ро дар ин ҷо гузоред (бо формати байналмилалӣ, бе + ва фосила)
// Масалан: "992901234567"
const WHATSAPP_NUMBER = "992200881133";

/* ===== ТАРҶУМАҲО (TG / RU / EN) ===== */
const translations = {
  tg: {
    nav_home: "Асосӣ", nav_about: "Дар бораи ман", nav_skills: "Малакаҳо",
    nav_projects: "Лоиҳаҳо", nav_services: "Хидматҳо", nav_contact: "Тамос",
    hero_badge: "Дизайнер ва Frontend Developer",
    hero_title_1: "Ман на танҳо код менависам —",
    hero_title_2: "ман идеяро ба реаллият табдил медиҳам",
    hero_desc: "Frontend Development ва UI/UX дизайн. Донишҷӯи Донишгоҳи давлатии тиҷорати Тоҷикистон. Меомӯзам ва ба дигарон низ ёд медиҳам.",
    hero_btn_contact: "Тамос гиред", hero_btn_projects: "Лоиҳаҳо",
    stat_projects: "лоиҳаҳои иҷрошуда", stat_fields: "соҳа: код ва дизайн", stat_langs: "забон дар сайт",
    photo_placeholder: "Ҷои сурати шумо",
    about_badge: "Дар бораи ман",
    about_title_grad: "роҳи ман",
    about_text: "Ман Мирзозода Нуриддин ҳастам, донишҷӯи Донишгоҳи давлатии тиҷорати Тоҷикистон. Дар баробари таҳсил, ман фронтенд девелопментро ва дизайнро амиқ меомӯзам. Мақсади асосии ман на танҳо сохтани сайтҳои зебо ва коргар аст, балки ин донишро ба дигар ҷавонон низ омӯзонидан аст.",
    skills_badge: "Малакаҳои ман",
    skill_frontend: "Frontend Development", skill_design: "UI/UX Дизайн", skill_colortheory: "Рангшиносӣ",
    projects_badge: "Портфолио", projects_sub: "Намунаи корҳои ман дар код ва дизайн",
    project_1_name: "Лоиҳаи 1", project_2_name: "Лоиҳаи 2", project_3_name: "Лоиҳаи 3",
    services_badge: "Хидматҳо",
    service_1_title: "Дарсҳои Frontend", service_1_desc: "Аз асос то React, инфиродӣ ё гурӯҳӣ, онлайн.",
    service_2_title: "Дарсҳои Дизайн", service_2_desc: "UI/UX принсипҳо, Figma, рангшиносӣ.",
    rating_badge: "Фикри шумо муҳим аст",
    rating_no_votes: "Ҳанӯз баҳо дода нашудааст — аввалин шавед",
    rating_placeholder: "Фикри худро нависед...",
    rating_submit: "Фиристодани баҳо",
    rating_need_star: "Аввал ситора интихоб кунед",
    contact_sub: "Савол доред ё лоиҳа муҳокима кардан мехоҳед?",
    contact_name: "Номи шумо", contact_email: "Email", contact_message: "Паёми шумо",
    contact_send: "Фиристодан",
    contact_error: "Лутфан ҳамаи майдонҳоро пур кунед",
    contact_sent: "WhatsApp кушода мешавад...",
    footer_made: "Сохта бо ♥ дар Тоҷикистон",
    whatsapp_text: "Дар WhatsApp нависед",
  },
  ru: {
    nav_home: "Главная", nav_about: "Обо мне", nav_skills: "Навыки",
    nav_projects: "Проекты", nav_services: "Услуги", nav_contact: "Контакты",
    hero_badge: "Дизайнер и Frontend Developer",
    hero_title_1: "Я не просто пишу код —",
    hero_title_2: "я превращаю идеи в реальность",
    hero_desc: "Frontend Development и UI/UX дизайн. Студент Таджикского государственного университета коммерции. Учусь и обучаю других.",
    hero_btn_contact: "Связаться", hero_btn_projects: "Проекты",
    stat_projects: "выполненных проектов", stat_fields: "направления: код и дизайн", stat_langs: "языка на сайте",
    photo_placeholder: "Место для вашего фото",
    about_badge: "Обо мне",
    about_title_grad: "мой путь",
    about_text: "Я Мирзозода Нуриддин, студент Таджикского государственного университета коммерции. Наряду с учёбой я глубоко изучаю frontend разработку и дизайн. Моя главная цель — не только создавать красивые и рабочие сайты, но и обучать этому других молодых людей.",
    skills_badge: "Мои навыки",
    skill_frontend: "Frontend Development", skill_design: "UI/UX Дизайн", skill_colortheory: "Теория цвета",
    projects_badge: "Портфолио", projects_sub: "Примеры моих работ в коде и дизайне",
    project_1_name: "Проект 1", project_2_name: "Проект 2", project_3_name: "Проект 3",
    services_badge: "Услуги",
    service_1_title: "Уроки Frontend", service_1_desc: "От основ до React, индивидуально или в группе, онлайн.",
    service_2_title: "Уроки Дизайна", service_2_desc: "Принципы UI/UX, Figma, теория цвета.",
    rating_badge: "Ваше мнение важно",
    rating_no_votes: "Пока нет оценок — станьте первым",
    rating_placeholder: "Напишите ваш отзыв...",
    rating_submit: "Отправить оценку",
    rating_need_star: "Сначала выберите звезду",
    contact_sub: "Есть вопрос или хотите обсудить проект?",
    contact_name: "Ваше имя", contact_email: "Email", contact_message: "Ваше сообщение",
    contact_send: "Отправить",
    contact_error: "Пожалуйста, заполните все поля",
    contact_sent: "Открывается WhatsApp...",
    footer_made: "Сделано с ♥ в Таджикистане",
    whatsapp_text: "Написать в WhatsApp",
  },
  en: {
    nav_home: "Home", nav_about: "About", nav_skills: "Skills",
    nav_projects: "Projects", nav_services: "Services", nav_contact: "Contact",
    hero_badge: "Designer & Frontend Developer",
    hero_title_1: "I don't just write code —",
    hero_title_2: "I turn ideas into reality",
    hero_desc: "Frontend Development and UI/UX design. Student at Tajik State University of Commerce. Learning and teaching others.",
    hero_btn_contact: "Get in touch", hero_btn_projects: "Projects",
    stat_projects: "completed projects", stat_fields: "fields: code and design", stat_langs: "languages on site",
    photo_placeholder: "Your photo goes here",
    about_badge: "About me",
    about_title_grad: "my path",
    about_text: "I'm Mirzozoda Nuriddin, a student at Tajik State University of Commerce. Alongside my studies, I'm deeply learning frontend development and design. My main goal isn't just building beautiful, functional websites — it's teaching this knowledge to other young people too.",
    skills_badge: "My skills",
    skill_frontend: "Frontend Development", skill_design: "UI/UX Design", skill_colortheory: "Color theory",
    projects_badge: "Portfolio", projects_sub: "Examples of my work in code and design",
    project_1_name: "Project 1", project_2_name: "Project 2", project_3_name: "Project 3",
    services_badge: "Services",
    service_1_title: "Frontend lessons", service_1_desc: "From basics to React, one-on-one or group, online.",
    service_2_title: "Design lessons", service_2_desc: "UI/UX principles, Figma, color theory.",
    rating_badge: "Your opinion matters",
    rating_no_votes: "No ratings yet — be the first",
    rating_placeholder: "Write your feedback...",
    rating_submit: "Submit rating",
    rating_need_star: "Pick a star first",
    contact_sub: "Have a question or want to discuss a project?",
    contact_name: "Your name", contact_email: "Email", contact_message: "Your message",
    contact_send: "Send",
    contact_error: "Please fill in all fields",
    contact_sent: "Opening WhatsApp...",
    footer_made: "Made with ♥ in Tajikistan",
    whatsapp_text: "Message on WhatsApp",
  }
};

let currentLang = "tg";

function applyTranslations(lang){
  currentLang = lang;
  const dict = translations[lang];
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key = el.getAttribute("data-i18n");
    if(dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>{
    const key = el.getAttribute("data-i18n-placeholder");
    if(dict[key]) el.placeholder = dict[key];
  });
  document.querySelectorAll("[data-i18n-span]").forEach(el=>{
    const key = el.getAttribute("data-i18n-span");
    if(dict[key]) el.textContent = dict[key];
  });
  // элементҳое, ки дохилашон HTML (масалан <span class="grad-text">) доранд
  const htmlMap = {
    "skills_title": `${dict.skills_badge_pair || ""}`,
  };
  document.documentElement.lang = lang;
}

document.querySelectorAll(".lang-btn").forEach(btn=>{
  btn.addEventListener("click", ()=>{
    document.querySelectorAll(".lang-btn").forEach(b=>b.classList.remove("active"));
    btn.classList.add("active");
    applyTranslations(btn.dataset.lang);
  });
});

/* ===== RATING ===== */
(function(){
  const starsEl = document.getElementById("stars");
  const stars = Array.from(starsEl.querySelectorAll("i"));
  const summaryEl = document.getElementById("rating-summary");
  const commentEl = document.getElementById("rating-comment");
  const errorEl = document.getElementById("rating-error");
  const submitBtn = document.getElementById("rating-submit");
  const listEl = document.getElementById("reviews-list");

  let selected = 0;
  let reviews = []; // {stars, text} — дар хотираи саҳифа нигоҳ дошта мешавад

  function paintStars(val){
    stars.forEach(s=>{
      const v = parseInt(s.dataset.val);
      s.classList.toggle("active", v <= val);
      s.classList.toggle("ti-star-filled", v <= val);
      s.classList.toggle("ti-star", v > val);
    });
  }

  stars.forEach(s=>{
    s.addEventListener("mouseenter", ()=> paintStars(parseInt(s.dataset.val)));
    s.addEventListener("mouseleave", ()=> paintStars(selected));
    s.addEventListener("click", ()=>{
      selected = parseInt(s.dataset.val);
      paintStars(selected);
      errorEl.textContent = "";
    });
  });

  function updateSummary(){
    if(reviews.length === 0){
      summaryEl.textContent = translations[currentLang].rating_no_votes;
      return;
    }
    const avg = reviews.reduce((a,r)=>a+r.stars,0) / reviews.length;
    summaryEl.textContent = `${avg.toFixed(1)} / 5 — ${reviews.length}`;
  }

  submitBtn.addEventListener("click", ()=>{
    if(selected === 0){
      errorEl.textContent = translations[currentLang].rating_need_star;
      return;
    }
    reviews.push({ stars: selected, text: commentEl.value.trim() });
    updateSummary();

    const item = document.createElement("div");
    item.className = "review-item";
    item.innerHTML = `<div class="review-stars">${"★".repeat(selected)}${"☆".repeat(5-selected)}</div><div class="review-text">${commentEl.value.trim() ? commentEl.value.trim().replace(/</g,"&lt;") : ""}</div>`;
    listEl.prepend(item);

    commentEl.value = "";
    selected = 0;
    paintStars(0);
    errorEl.textContent = "";
  });
})();

/* ===== CONTACT FORM ===== */
document.getElementById("contact-form").addEventListener("submit", function(e){
  e.preventDefault();
  const name = document.getElementById("cf-name").value.trim();
  const email = document.getElementById("cf-email").value.trim();
  const message = document.getElementById("cf-message").value.trim();
  const errorEl = document.getElementById("contact-error");

  if(!name || !email || !message){
    errorEl.textContent = translations[currentLang].contact_error;
    errorEl.style.color = "#f87171";
    return;
  }

  const text = `Ном: ${name}\nEmail: ${email}\nПаём: ${message}`;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank");

  errorEl.style.color = "#5eead4";
  errorEl.textContent = translations[currentLang].contact_sent;
  this.reset();
});

/* ===== WHATSAPP BUTTON ===== */
const waBtn = document.getElementById("whatsapp-btn");
waBtn.href = `https://wa.me/${WHATSAPP_NUMBER}`;

/* ===== FOOTER YEAR ===== */
document.getElementById("year").textContent = new Date().getFullYear();

/* ===== BURGER MENU (мобилӣ) ===== */
document.getElementById("burger").addEventListener("click", ()=>{
  const nav = document.getElementById("nav");
  nav.style.display = nav.style.display === "flex" ? "none" : "flex";
  nav.style.flexDirection = "column";
  nav.style.position = "absolute";
  nav.style.top = "72px";
  nav.style.left = "0";
  nav.style.right = "0";
  nav.style.background = "#0a0a12";
  nav.style.padding = "20px 24px";
  nav.style.borderBottom = "0.5px solid rgba(255,255,255,0.1)";
});
