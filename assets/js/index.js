var html = document.documentElement;
var body = document.body;

var navBox = document.querySelector(".nav-links");
var navLinks = document.querySelectorAll(".nav-links a");
var themeBtn = document.getElementById("theme-toggle-button");
var topBtn = document.getElementById("scroll-to-top");

var filterBtns = document.querySelectorAll(".portfolio-filter");
var projects = document.querySelectorAll(".portfolio-item");

var carousel = document.getElementById("testimonials-carousel");
var cards = document.querySelectorAll(".testimonial-card");
var nextBtn = document.getElementById("next-testimonial");
var prevBtn = document.getElementById("prev-testimonial");
var dotsBox = document.querySelector(".carousel-indicator").parentElement;

var sidebar = document.getElementById("settings-sidebar");
var settingsBtn = document.getElementById("settings-toggle");
var closeBtn = document.getElementById("close-settings");
var resetBtn = document.getElementById("reset-settings");
var colorsBox = document.getElementById("theme-colors-grid");
var fontBtns = document.querySelectorAll(".font-option");

var colors = [
  { name: "Purple Blue", primary: "#6366f1", secondary: "#8b5cf6", accent: "#a855f7" },
  { name: "Pink Orange", primary: "#ec4899", secondary: "#f97316", accent: "#fb923c" },
  { name: "Green Emerald", primary: "#10b981", secondary: "#059669", accent: "#34d399" },
  { name: "Blue Cyan", primary: "#3b82f6", secondary: "#06b6d4", accent: "#22d3ee" },
  { name: "Red Rose", primary: "#ef4444", secondary: "#f43f5e", accent: "#fb7185" },
  { name: "Amber Orange", primary: "#f59e0b", secondary: "#ea580c", accent: "#fbbf24" },
];

var currentSlide = 0;

function setActiveLink() {
  var activeIndex = 0;

  for (var i = 0; i < navLinks.length; i++) {
    var section = document.querySelector(navLinks[i].getAttribute("href"));
    if (section.getBoundingClientRect().top <= 150) {
      activeIndex = i;
    }
  }

  for (var i = 0; i < navLinks.length; i++) {
    navLinks[i].classList.remove("active");
  }
  navLinks[activeIndex].classList.add("active");
}

function showTopBtn() {
  if (window.scrollY > 300) {
    topBtn.classList.remove("opacity-0", "invisible");
  } else {
    topBtn.classList.add("opacity-0", "invisible");
  }
}

window.addEventListener("scroll", function () {
  setActiveLink();
  showTopBtn();
});

topBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

var menuBtn = document.querySelector(".mobile-menu-btn");
if (menuBtn === null) {
  menuBtn = document.createElement("button");
  menuBtn.className = "mobile-menu-btn lg:hidden text-slate-900 dark:text-white text-2xl";
  menuBtn.setAttribute("aria-label", "فتح القائمة");
  menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
  navBox.parentElement.appendChild(menuBtn);
}

menuBtn.addEventListener("click", function () {
  navBox.classList.toggle("active");
});

for (var i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener("click", function () {
    navBox.classList.remove("active");
  });
}

themeBtn.addEventListener("click", function () {
  html.classList.toggle("dark");
  themeBtn.setAttribute("aria-pressed", html.classList.contains("dark"));
  localStorage.setItem("mode", html.classList.contains("dark") ? "dark" : "light");
});

var activeFilter = ["active", "bg-linear-to-r", "from-primary", "to-secondary", "text-white", "shadow-lg", "shadow-primary/50"];
var normalFilter = ["bg-white", "dark:bg-slate-800", "text-slate-600", "dark:text-slate-300", "border", "border-slate-300", "dark:border-slate-700"];

function changeClasses(element, oldClasses, newClasses) {
  for (var i = 0; i < oldClasses.length; i++) {
    element.classList.remove(oldClasses[i]);
  }
  for (var i = 0; i < newClasses.length; i++) {
    element.classList.add(newClasses[i]);
  }
}

function filterProjects(category) {
  for (var i = 0; i < projects.length; i++) {
    if (category === "all" || projects[i].getAttribute("data-category") === category) {
      projects[i].style.display = "block";
    } else {
      projects[i].style.display = "none";
    }
    projects[i].style.opacity = "0";
  }

  setTimeout(function () {
    for (var i = 0; i < projects.length; i++) {
      projects[i].style.opacity = "1";
    }
  }, 50);
}

for (var i = 0; i < filterBtns.length; i++) {
  filterBtns[i].addEventListener("click", function (e) {
    for (var j = 0; j < filterBtns.length; j++) {
      changeClasses(filterBtns[j], activeFilter, normalFilter);
      filterBtns[j].setAttribute("aria-pressed", "false");
    }
    changeClasses(e.target, normalFilter, activeFilter);
    e.target.setAttribute("aria-pressed", "true");
    filterProjects(e.target.getAttribute("data-filter"));
  });
}

function getVisibleCards() {
  if (window.innerWidth >= 1024) {
    return 3;
  } else if (window.innerWidth >= 640) {
    return 2;
  }
  return 1;
}

function displayDots() {
  var slidesCount = cards.length - getVisibleCards() + 1;
  var dots = "";

  for (var i = 0; i < slidesCount; i++) {
    var color = i === currentSlide ? "bg-accent scale-125" : "bg-slate-400 dark:bg-slate-600";
    dots += `<button class="carousel-indicator w-3 h-3 rounded-full transition-all duration-300 hover:scale-125 cursor-pointer ${color}" data-index="${i}" aria-label="${i + 1}"></button>`;
  }
  dotsBox.innerHTML = dots;
}

function goToSlide(index) {
  var lastSlide = cards.length - getVisibleCards();

  if (index > lastSlide) {
    index = 0;
  } else if (index < 0) {
    index = lastSlide;
  }

  currentSlide = index;
  carousel.style.transform = "translateX(" + (currentSlide * 100) / getVisibleCards() + "%)";
  displayDots();
}

nextBtn.addEventListener("click", function () {
  goToSlide(currentSlide + 1);
});

prevBtn.addEventListener("click", function () {
  goToSlide(currentSlide - 1);
});

dotsBox.addEventListener("click", function (e) {
  if (e.target.classList.contains("carousel-indicator")) {
    goToSlide(Number(e.target.getAttribute("data-index")));
  }
});

window.addEventListener("resize", function () {
  goToSlide(0);
});

function closeSidebar() {
  sidebar.classList.add("translate-x-full");
  sidebar.setAttribute("aria-hidden", "true");
  settingsBtn.setAttribute("aria-expanded", "false");
  settingsBtn.style.right = "0";
}

settingsBtn.addEventListener("click", function () {
  if (sidebar.classList.contains("translate-x-full")) {
    sidebar.classList.remove("translate-x-full");
    sidebar.setAttribute("aria-hidden", "false");
    settingsBtn.setAttribute("aria-expanded", "true");
    settingsBtn.style.right = "20rem";
  } else {
    closeSidebar();
  }
});

closeBtn.addEventListener("click", closeSidebar);

function displayColors() {
  var buttons = "";

  for (var i = 0; i < colors.length; i++) {
    buttons += `<button class="color-option w-12 h-12 rounded-full cursor-pointer transition-transform hover:scale-110 border-2 border-slate-200 dark:border-slate-700 hover:border-primary shadow-sm" title="${colors[i].name}" data-index="${i}" style="background: linear-gradient(135deg, ${colors[i].primary}, ${colors[i].secondary})"></button>`;
  }
  colorsBox.innerHTML = buttons;
}

function changeColor(index) {
  html.style.setProperty("--color-primary", colors[index].primary);
  html.style.setProperty("--color-secondary", colors[index].secondary);
  html.style.setProperty("--color-accent", colors[index].accent);

  var colorBtns = document.querySelectorAll(".color-option");
  for (var i = 0; i < colorBtns.length; i++) {
    colorBtns[i].style.outline = "none";
  }
  colorBtns[index].style.outline = "3px solid " + colors[index].primary;
  colorBtns[index].style.outlineOffset = "2px";

  localStorage.setItem("color", index);
}

function changeFont(font) {
  for (var i = 0; i < fontBtns.length; i++) {
    var btnFont = fontBtns[i].getAttribute("data-font");
    body.classList.remove("font-" + btnFont);
    fontBtns[i].classList.remove("active", "border-primary");
    fontBtns[i].setAttribute("aria-checked", btnFont === font);

    if (btnFont === font) {
      fontBtns[i].classList.add("active", "border-primary");
    }
  }
  body.classList.add("font-" + font);
  localStorage.setItem("font", font);
}

colorsBox.addEventListener("click", function (e) {
  if (e.target.classList.contains("color-option")) {
    changeColor(Number(e.target.getAttribute("data-index")));
  }
});

for (var i = 0; i < fontBtns.length; i++) {
  fontBtns[i].addEventListener("click", function (e) {
    changeFont(e.currentTarget.getAttribute("data-font"));
  });
}

resetBtn.addEventListener("click", function () {
  changeColor(0);
  changeFont("tajawal");
});

var selects = document.querySelectorAll(".custom-select");

function closeSelects() {
  for (var i = 0; i < selects.length; i++) {
    selects[i].nextElementSibling.classList.add("hidden");
    selects[i].setAttribute("aria-expanded", "false");
  }
}

for (var i = 0; i < selects.length; i++) {
  selects[i].addEventListener("click", function (e) {
    var options = e.currentTarget.nextElementSibling;
    var isClosed = options.classList.contains("hidden");

    closeSelects();
    if (isClosed) {
      options.classList.remove("hidden");
      e.currentTarget.setAttribute("aria-expanded", "true");
    }
  });

  selects[i].nextElementSibling.addEventListener("click", function (e) {
    if (e.target.classList.contains("custom-option")) {
      var select = e.currentTarget.previousElementSibling;
      select.querySelector(".selected-text").textContent = e.target.getAttribute("data-value");
      closeSelects();
    }
  });
}

if (localStorage.getItem("mode") === "light") {
  html.classList.remove("dark");
}
themeBtn.setAttribute("aria-pressed", html.classList.contains("dark"));

displayColors();
changeColor(localStorage.getItem("color") !== null ? Number(localStorage.getItem("color")) : 0);
changeFont(localStorage.getItem("font") !== null ? localStorage.getItem("font") : "tajawal");
goToSlide(0);
setActiveLink();
showTopBtn();
