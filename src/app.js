const school = {
  name: "Blessed International School",
  location: "Adjara Layout, Iwhre-Ovie, Ughelli, Delta State, Nigeria",
  phone: "0806 488 5064",
  email: "info@blessedinternationalschool.edu.ng",
  whatsapp: "https://wa.me/2348064885064"
};

const images = {
  hero1: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1800&q=80",
  hero2: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1800&q=80",
  hero3: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1800&q=80",
  about: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1200&q=80",
  students: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=1200&q=80",
  principal: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80",
  classrooms: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1200&q=80",
  ict: "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?auto=format&fit=crop&w=1200&q=80",
  library: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1200&q=80",
  playground: "https://images.unsplash.com/photo-1558021212-51b6ecfa0db9?auto=format&fit=crop&w=1200&q=80",
  bus: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1200&q=80",
  science: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80",
  graduation: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=80",
  culture: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80",
  sports: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1200&q=80",
  admission: "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=1200&q=80"
};

const navItems = [
  ["Home", "#/"],
  ["About", "#/about"],
  ["Academics", "#/academics"],
  ["Admissions", "#/admissions"],
  ["Gallery", "#/gallery"],
  ["Contact", "#/contact"]
];

const programs = [
  ["Nursery School", "A caring early years foundation with phonics, numeracy, creativity, manners, and faith-based character formation."],
  ["Primary School", "Strong literacy, numeracy, science, ICT, social studies, arts, and leadership habits for confident learners."],
  ["Secondary School", "A disciplined academic pathway preparing students for excellence, examinations, innovation, and responsible citizenship."]
];

const reasons = ["Qualified Teachers", "Safe Environment", "Moral Excellence", "ICT Education", "Leadership Training", "Extracurricular Activities"];
const facilities = [
  ["Modern Classrooms", images.classrooms],
  ["ICT Laboratory", images.ict],
  ["Library", images.library],
  ["Playground", images.playground],
  ["School Bus", images.bus],
  ["Science Laboratory", images.science]
];
const gallery = [
  ["Classroom Learning", images.classrooms, "large"],
  ["Graduation Ceremony", images.graduation, "medium"],
  ["Cultural Day", images.culture, "small"],
  ["Science Practicals", images.science, "small"],
  ["Sports Activities", images.sports, "medium"],
  ["Library Session", images.library, "small"]
];
const testimonials = [
  ["Blessed International School combines discipline, academic focus, and care. My children have grown in confidence and character.", "Mrs. Oghenekaro, Parent"],
  ["The teachers challenge us to work hard, lead well, and trust God in everything we do.", "Senior Secondary Student"],
  ["The foundation I received here helped me approach higher education with discipline and boldness.", "Alumni Feedback"]
];
const news = [
  ["School Resumption", "New term begins with orientation, classroom readiness, and parent updates.", images.classrooms],
  ["Graduation Ceremony", "Celebrating excellence, leadership, and the achievements of our graduating students.", images.graduation],
  ["Admissions Update", "Enrollment is open for nursery, primary, and secondary school learners.", images.admission]
];

const icon = () => '<span class="icon" aria-hidden="true"></span>';
const active = (path) => (location.hash || "#/") === path ? "active" : "";

function navbar() {
  return `
    <header class="nav" id="nav">
      <div class="nav-inner">
        <a href="#/" class="brand" aria-label="Blessed International School home">
          <span class="brand-mark">BIS</span>
          <span><span class="brand-title">Blessed International</span><span class="brand-subtitle">Nursery, Primary & Secondary</span></span>
        </a>
        <nav class="nav-links" aria-label="Primary navigation">
          <a class="nav-link ${active("#/")}" href="#/">Home</a>
          <div class="dropdown">
            <button class="dropdown-trigger" type="button">About</button>
            <div class="dropdown-menu"><a href="#/about">Our Story</a><a href="#/about">Mission & Vision</a><a href="#/about">Principal's Message</a></div>
          </div>
          <div class="dropdown">
            <button class="dropdown-trigger" type="button">Academics</button>
            <div class="dropdown-menu"><a href="#/academics">Nursery School</a><a href="#/academics">Primary School</a><a href="#/academics">Secondary School</a></div>
          </div>
          ${navItems.slice(3).map(([label, path]) => `<a class="nav-link ${active(path)}" href="${path}">${label}</a>`).join("")}
        </nav>
        <a class="btn btn-primary nav-cta" href="#/admissions">${icon()} Apply Now</a>
        <button class="hamburger" id="hamburger" aria-label="Open menu" type="button"><span></span><span></span><span></span></button>
      </div>
      <nav class="mobile-panel" id="mobilePanel" aria-label="Mobile navigation" hidden>
        ${navItems.map(([label, path]) => `<a class="${active(path)}" href="${path}">${label}</a>`).join("")}
        <a href="#/admissions">Apply Now</a>
      </nav>
    </header>
  `;
}

function hero() {
  return `
    <section class="hero">
      ${[images.hero1, images.hero2, images.hero3].map((img, index) => `<div class="hero-slide ${index === 0 ? "active" : ""}" style="background-image:url('${img}')"></div>`).join("")}
      <span class="particle one"></span><span class="particle two"></span><span class="particle three"></span>
      <div class="container hero-grid">
        <div class="hero-copy">
          <span class="eyebrow">${icon()} Faith, Excellence & Character</span>
          <h1>Raising Future Leaders Through Excellence and Character</h1>
          <p>A premium faith-based institution committed to academic excellence, discipline, leadership, and holistic child development.</p>
          <div class="hero-actions"><a class="btn btn-primary" href="#/admissions">${icon()} Apply Now</a><a class="btn btn-secondary" href="#/academics">${icon()} Explore Academics</a></div>
        </div>
        <div class="hero-card">
          <img src="${images.students}" alt="Students learning in a modern school environment" />
          <div class="hero-card-row"><div class="hero-mini"><strong>3</strong><span>School levels</span></div><div class="hero-mini"><strong>2026</strong><span>Admissions open</span></div></div>
        </div>
      </div>
    </section>
  `;
}

function stats() {
  return `
    <section class="stats-band"><div class="container stats-grid reveal">
      ${[["Students", 650, "+"], ["Qualified Teachers", 45, "+"], ["Graduation Success", 98, "%"], ["Years of Excellence", 15, "+"]].map(([label, value, suffix]) => `
        <div class="stat-card"><div class="stat-number"><span class="counter" data-end="${value}" data-suffix="${suffix}">0</span></div><div class="stat-label">${label}</div></div>
      `).join("")}
    </div></section>
  `;
}

function sectionHead(eyebrow, title, lead = "") {
  return `<div class="section-head reveal"><span class="eyebrow">${icon()} ${eyebrow}</span><h2 class="section-title">${title}</h2>${lead ? `<p class="section-lead">${lead}</p>` : ""}</div>`;
}

function aboutPreview() {
  return `
    <section class="section"><div class="container split">
      <div class="image-stack reveal"><img src="${images.about}" alt="Teacher supporting pupils in class" /><div class="image-badge"><strong>Holistic Education</strong><p>Academic strength, moral discipline, ICT exposure, leadership, and faith-based formation.</p></div></div>
      <div class="content-panel reveal">
        <span class="eyebrow">${icon()} About Our School</span><h2 class="section-title">A trusted learning community in Ughelli.</h2>
        <p class="card-text">Blessed International School is a private nursery, primary, and secondary school focused on academic excellence, moral integrity, discipline, leadership development, ICT education, and holistic student growth.</p>
        <div class="value-list">${["Mission Driven", "Clear Vision", "Faith Values", "Discipline", "ICT Learning", "Leadership"].map((item) => `<div class="value-pill">${icon()} ${item}</div>`).join("")}</div>
        <a class="btn btn-royal mt-4" href="#/about">${icon()} Learn More</a>
      </div>
    </div></section>
  `;
}

function academicPrograms() {
  return `
    <section class="section section-soft"><div class="container">
      ${sectionHead("Academic Programs", "Strong foundations at every stage.", "Our learning pathways support children from early discovery to confident secondary school achievement.")}
      <div class="program-grid">${programs.map(([title, text]) => `<article class="program-card reveal"><div class="icon-tile">${icon()}</div><h3 class="card-title">${title}</h3><p class="card-text">${text}</p></article>`).join("")}</div>
    </div></section>
  `;
}

function whyChoose() {
  return `
    <section class="section"><div class="container">
      ${sectionHead("Why Choose Us", "Built for trust, excellence, and future readiness.")}
      <div class="why-grid">${reasons.map((title) => `<article class="why-card reveal"><div class="icon-tile">${icon()}</div><h3 class="card-title">${title}</h3><p class="card-text">A focused environment where students are guided to grow with knowledge, values, and confidence.</p></article>`).join("")}</div>
    </div></section>
  `;
}

function facilitiesSection() {
  return `
    <section class="section section-soft"><div class="container">
      ${sectionHead("Facilities", "Modern spaces that support better learning.")}
      <div class="facility-grid">${facilities.map(([title, image]) => `<article class="facility-card reveal"><img src="${image}" alt="${title}" /><div class="facility-label">${title}</div></article>`).join("")}</div>
    </div></section>
  `;
}

function galleryGrid(preview = false) {
  const list = preview ? gallery.slice(0, 5) : gallery;
  return `<div class="gallery-grid">${list.map(([title, image, size]) => `<button class="gallery-item ${size} reveal" data-lightbox-title="${title}" data-lightbox-image="${image}" type="button"><img src="${image}" alt="${title}" /><span class="gallery-caption">${title}</span></button>`).join("")}</div>`;
}

function gallerySection() {
  return `<section class="section"><div class="container">${sectionHead("Gallery", "Moments from our learning community.")}${galleryGrid(true)}<div class="text-center mt-8 reveal"><a class="btn btn-royal" href="#/gallery">${icon()} View Full Gallery</a></div></div></section>`;
}

function testimonialsSection() {
  return `
    <section class="section section-soft"><div class="container">
      ${sectionHead("Testimonials", "Parents and students feel the difference.")}
      <div class="testimonial-shell reveal">
        <article class="testimonial-card"><p class="quote" id="quoteText"></p><p class="testimonial-author" id="quoteAuthor"></p></article>
        <div class="slider-dots">${testimonials.map((_, index) => `<button data-testimonial="${index}" aria-label="Show testimonial ${index + 1}" type="button"></button>`).join("")}</div>
      </div>
    </div></section>
  `;
}

function newsSection() {
  return `
    <section class="section"><div class="container">
      ${sectionHead("News & Events", "School life, updates, and celebrations.")}
      <div class="news-grid">${news.map(([title, text, image]) => `<article class="news-card reveal"><img src="${image}" alt="${title}" /><div class="news-body"><div class="news-date">2026 Academic Session</div><h3 class="card-title">${title}</h3><p class="card-text">${text}</p></div></article>`).join("")}</div>
    </div></section>
  `;
}

function cta() {
  return `
    <section class="section"><div class="container"><div class="cta reveal"><div class="cta-content">
      <span class="eyebrow">${icon()} Admissions</span><h2>Admissions Open for 2026 Academic Session</h2>
      <p class="mt-4 text-white-muted text-lg leading-8">Give your child a strong academic, moral, and spiritual foundation in a school built for excellence.</p>
      <div class="hero-actions"><a class="btn btn-primary" href="#/admissions">${icon()} Apply Now</a><a class="btn btn-secondary" href="#/contact">${icon()} Contact School</a></div>
    </div></div></div></section>
  `;
}

function footer() {
  return `
    <footer class="footer"><div class="container">
      <div class="footer-grid">
        <div><div class="brand"><span class="brand-mark">BIS</span><span><span class="brand-title">Blessed International</span><span class="brand-subtitle">Excellence and Character</span></span></div><p class="mt-4">A faith-based private nursery, primary, and secondary school serving families in Ughelli, Delta State.</p><div class="socials"><a href="#" aria-label="Facebook">${icon()}</a><a href="#" aria-label="Instagram">${icon()}</a><a href="${school.whatsapp}" aria-label="WhatsApp">${icon()}</a></div></div>
        <div><h4>Quick Links</h4><div class="footer-links mt-4">${navItems.map(([label, path]) => `<a href="${path}">${label}</a>`).join("")}</div></div>
        <div><h4>Contact</h4><p class="mt-4">${school.location}</p><p>${school.phone}</p><p>${school.email}</p></div>
        <div><h4>Newsletter</h4><p class="mt-4">Receive school notices, admission updates, and event highlights.</p><form class="newsletter mt-4"><input type="email" placeholder="Email address" aria-label="Email address" /><button class="btn btn-primary" type="submit">Join</button></form></div>
      </div><div class="footer-bottom">&copy; 2026 Blessed International School. All rights reserved.</div>
    </div></footer>
  `;
}

function pageHero(title, text, image) {
  return `<section class="page-hero" style="--page-image:url('${image}')"><div class="container"><span class="eyebrow">${icon()} Blessed International School</span><h1>${title}</h1><p>${text}</p></div></section>`;
}

function detailCard(title, text, eyebrow = "Our School") {
  return `<div class="detail-card reveal"><span class="eyebrow">${icon()} ${eyebrow}</span><h2 class="card-title">${title}</h2><p class="card-text">${text}</p></div>`;
}

function inquiryForm(title = "Contact Form") {
  return `<form class="form-card reveal"><span class="eyebrow">${icon()} ${title}</span><div class="form-grid mt-5"><input type="text" placeholder="Parent or guardian name" aria-label="Parent or guardian name" /><input type="tel" placeholder="Phone number" aria-label="Phone number" /><input type="email" placeholder="Email address" aria-label="Email address" /><select aria-label="Interested class"><option>Interested class</option><option>Nursery</option><option>Primary</option><option>Secondary</option></select><textarea placeholder="How can we help?" aria-label="Message"></textarea><button class="btn btn-royal" type="submit">${icon()} Send Inquiry</button></div></form>`;
}

function home() {
  return hero() + stats() + aboutPreview() + academicPrograms() + whyChoose() + facilitiesSection() + gallerySection() + testimonialsSection() + newsSection() + cta();
}

function aboutPage() {
  const values = ["Academic Excellence", "Moral Integrity", "Discipline", "Faith-Based Values", "Leadership", "Holistic Development"];
  return `
    ${pageHero("About Blessed International School", "A disciplined, faith-based learning community raising confident students with academic strength, moral clarity, and leadership capacity.", images.hero2)}
    <section class="section"><div class="container story-grid">${detailCard("Rooted in excellence and service.", "Blessed International School was established to provide families in Ughelli with a trusted private school experience where children are known, guided, challenged, and prepared for a future of meaningful contribution.", "Our History")}${detailCard("Educating the whole child.", "Our mission is to nurture academic excellence, moral discipline, faith-based values, and leadership skills. Our vision is to become a model school for quality education in Delta State and beyond.", "Mission & Vision")}</div></section>
    <section class="section section-soft"><div class="container split"><div class="content-panel reveal"><span class="eyebrow">${icon()} Principal's Message</span><h2 class="section-title">Every child carries God-given potential.</h2><p class="card-text">At Blessed International School, we see education as a partnership with parents. We combine dedicated teaching, discipline, prayerful values, ICT awareness, and rich school culture to help each learner become responsible, capable, and compassionate.</p></div><div class="image-stack reveal"><img src="${images.principal}" alt="School leader in a professional education setting" /></div></div></section>
    <section class="section"><div class="container">${sectionHead("Core Values", "The culture we build every day.")}<div class="culture-grid">${values.map((value) => `<article class="culture-card reveal"><div class="icon-tile">${icon()}</div><h3 class="card-title">${value}</h3><p class="card-text">A visible standard shaping classroom conduct, relationships, and student growth.</p></article>`).join("")}</div></div></section>
  `;
}

function academicsPage() {
  const levels = [
    ["Nursery Education", ["Phonics, early reading, and expressive language", "Number sense, creative play, songs, stories, and social habits", "Warm routines that build confidence, manners, and curiosity"]],
    ["Primary Education", ["Core literacy, numeracy, science, social studies, civic education, and arts", "Project work, ICT exposure, reading culture, and class leadership roles", "Balanced academic support for confident independent learning"]],
    ["Secondary Education", ["Structured subject teaching for examination readiness", "Science practicals, ICT integration, debate, clubs, and leadership", "Discipline, study skills, career awareness, and responsible citizenship"]]
  ];
  return `${pageHero("Academics for Every Stage", "Nursery, primary, and secondary education designed for strong foundations, disciplined thinking, creativity, ICT exposure, and leadership development.", images.hero3)}<section class="section"><div class="container academics-detail">${levels.map(([title, points]) => `<article class="detail-card reveal"><div class="icon-tile">${icon()}</div><h2 class="card-title">${title}</h2><ul>${points.map((point) => `<li>${point}</li>`).join("")}</ul></article>`).join("")}</div></section>${whyChoose()}${cta()}`;
}

function admissionsPage() {
  return `
    ${pageHero("Admissions Open for 2026", "Start your child's journey with a school committed to excellence, character, discipline, faith, and future-ready education.", images.admission)}
    <section class="section"><div class="container">${sectionHead("Admission Process", "Simple, clear, and parent-friendly.")}<div class="steps-grid">${["Submit inquiry or visit the school", "Complete application and assessment", "Receive admission guidance and begin enrollment"].map((step, index) => `<article class="admission-step reveal"><div class="stat-number">0${index + 1}</div><h3 class="card-title">${step}</h3><p class="card-text">Our admissions team will guide parents through each stage with clarity and care.</p></article>`).join("")}</div></div></section>
    <section class="section section-soft"><div class="container contact-grid"><div class="detail-card reveal"><span class="eyebrow">${icon()} Requirements</span><h2 class="card-title">What parents should prepare</h2><ul><li>Completed admission form</li><li>Birth certificate or age declaration</li><li>Recent passport photographs</li><li>Previous school report where applicable</li><li>Transfer certificate for continuing learners</li></ul><a class="btn btn-royal mt-5" href="#">${icon()} Download Admission Form</a></div>${inquiryForm("School Inquiry Form")}</div></section>
    <section class="section"><div class="container">${sectionHead("FAQ", "Questions parents often ask.")}<div class="story-grid">${[["What levels are available?", "Nursery, primary, and secondary school admissions are available."], ["Is the school faith-based?", "Yes. We promote Christian values, moral discipline, excellence, and respect."], ["Can I visit the school?", "Yes. Parents are welcome to contact the school and schedule a visit."], ["Is ICT included?", "Yes. ICT education is part of our commitment to future-ready learning."]].map(([q, a]) => `<article class="faq-item reveal"><h3 class="card-title">${q}</h3><p class="card-text">${a}</p></article>`).join("")}</div></div></section>
  `;
}

function galleryPage() {
  return `${pageHero("Gallery", "A visual look at learning, celebrations, culture, science, sports, and everyday excellence at Blessed International School.", images.graduation)}<section class="section"><div class="container">${galleryGrid(false)}</div></section>`;
}

function contactPage() {
  return `
    ${pageHero("Contact Us", "Visit or contact Blessed International School at Adjara Layout, Iwhre-Ovie, Ughelli, Delta State, Nigeria.", images.classrooms)}
    <section class="section"><div class="container contact-grid"><div class="content-panel reveal"><span class="eyebrow">${icon()} Visit Us</span><h2 class="section-title">We would love to welcome your family.</h2><div class="detail-card"><h3 class="card-title">School Address</h3><p class="card-text">${school.location}</p><p class="card-text mt-3"><strong>Phone:</strong> ${school.phone}</p><p class="card-text"><strong>Email:</strong> ${school.email}</p><div class="hero-actions"><a class="btn btn-primary" href="${school.whatsapp}">${icon()} WhatsApp</a><a class="btn btn-royal" href="tel:${school.phone.replace(/\s/g, "")}">${icon()} Call School</a></div></div></div>${inquiryForm()}</div></section>
    <section class="section section-soft"><div class="container"><div class="map-card reveal"><iframe title="Map showing Ughelli, Delta State" loading="lazy" allowfullscreen src="https://www.google.com/maps?q=Ughelli%20Delta%20State%20Nigeria&output=embed"></iframe></div></div></section>
  `;
}

function render() {
  const route = location.hash || "#/";
  const pages = {
    "#/about": aboutPage,
    "#/academics": academicsPage,
    "#/admissions": admissionsPage,
    "#/gallery": galleryPage,
    "#/contact": contactPage
  };
  document.getElementById("root").innerHTML = `<div class="site-shell">${navbar()}<main>${(pages[route] || home)()}</main>${footer()}<a class="btn whatsapp" href="${school.whatsapp}" aria-label="Chat on WhatsApp">${icon()} WhatsApp</a></div>`;
  bind();
}

function bind() {
  const nav = document.getElementById("nav");
  const hamburger = document.getElementById("hamburger");
  const mobile = document.getElementById("mobilePanel");
  const updateNav = () => nav.classList.toggle("scrolled", window.scrollY > 24);
  updateNav();
  window.onscroll = updateNav;
  hamburger.addEventListener("click", () => {
    const open = mobile.hasAttribute("hidden");
    mobile.toggleAttribute("hidden", !open);
    hamburger.classList.toggle("open", open);
    nav.classList.toggle("menu-open", open);
  });
  mobile.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
    mobile.setAttribute("hidden", "");
    hamburger.classList.remove("open");
    nav.classList.remove("menu-open");
  }));
  document.querySelectorAll("form").forEach((form) => form.addEventListener("submit", (event) => event.preventDefault()));
  reveal();
  counters();
  heroSlider();
  testimonialSlider();
  lightbox();
}

function reveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((node) => observer.observe(node));
}

function counters() {
  const runCounter = (node) => {
    if (node.dataset.counted === "true") return;
    node.dataset.counted = "true";
    const end = Number(node.dataset.end);
    const suffix = node.dataset.suffix;
    const start = performance.now();
    const tick = (time) => {
      const progress = Math.min((time - start) / 1500, 1);
      node.textContent = `${Math.floor(progress * end)}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      runCounter(entry.target);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.35 });

  document.querySelectorAll(".counter").forEach((node) => {
    node.textContent = `0${node.dataset.suffix}`;
    observer.observe(node);
  });
}

function heroSlider() {
  const slides = [...document.querySelectorAll(".hero-slide")];
  if (!slides.length) return;
  let index = 0;
  setInterval(() => {
    slides[index].classList.remove("active");
    index = (index + 1) % slides.length;
    slides[index].classList.add("active");
  }, 5200);
}

function testimonialSlider() {
  const quote = document.getElementById("quoteText");
  const author = document.getElementById("quoteAuthor");
  const dots = [...document.querySelectorAll("[data-testimonial]")];
  if (!quote || !author) return;
  let index = 0;
  const set = (next) => {
    index = next;
    quote.textContent = `"${testimonials[index][0]}"`;
    author.textContent = testimonials[index][1];
    dots.forEach((dot, dotIndex) => dot.classList.toggle("active", dotIndex === index));
  };
  dots.forEach((dot) => dot.addEventListener("click", () => set(Number(dot.dataset.testimonial))));
  set(0);
  setInterval(() => set((index + 1) % testimonials.length), 4700);
}

function lightbox() {
  document.querySelectorAll("[data-lightbox-image]").forEach((item) => {
    item.addEventListener("click", () => {
      const overlay = document.createElement("div");
      overlay.className = "lightbox";
      overlay.innerHTML = `<div class="lightbox-content"><img src="${item.dataset.lightboxImage}" alt="${item.dataset.lightboxTitle}" /><div class="lightbox-bar"><span>${item.dataset.lightboxTitle}</span><button class="btn btn-royal" type="button">Close</button></div></div>`;
      overlay.addEventListener("click", () => overlay.remove());
      overlay.querySelector(".lightbox-content").addEventListener("click", (event) => event.stopPropagation());
      overlay.querySelector("button").addEventListener("click", () => overlay.remove());
      document.body.appendChild(overlay);
    });
  });
}

window.addEventListener("hashchange", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
  render();
});

render();
