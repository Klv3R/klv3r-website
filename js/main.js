// klv3r - main script (intentionally unminified for the "before" test)

// Mobile menu toggle
var menuBtn = document.querySelector(".menu-btn");
var menuList = document.querySelector(".nav ul");
if (menuBtn && menuList) {
  menuBtn.addEventListener("click", function () {
    menuList.classList.toggle("open");
  });
}

// Footer year
var yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Gallery filters
var filterButtons = document.querySelectorAll(".filters button");
var galleryCards = document.querySelectorAll("[data-cat]");
filterButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    filterButtons.forEach(function (b) {
      b.classList.remove("on");
    });
    btn.classList.add("on");
    var cat = btn.getAttribute("data-filter");
    galleryCards.forEach(function (card) {
      var show = cat === "all" || card.getAttribute("data-cat") === cat;
      card.classList.toggle("hidden", !show);
    });
  });
});

// Lightbox
var lightbox = document.getElementById("lightbox");
if (lightbox) {
  var lbImg = lightbox.querySelector("img");
  var lbText = lightbox.querySelector("p");
  document.querySelectorAll("[data-cat] img").forEach(function (img) {
    img.style.cursor = "zoom-in";
    img.addEventListener("click", function () {
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lbText.textContent = img.alt;
      lightbox.classList.add("open");
    });
  });
  lightbox.addEventListener("click", function () {
    lightbox.classList.remove("open");
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      lightbox.classList.remove("open");
    }
  });
}

// Contact form (static site: no server, so show a friendly confirmation)
var form = document.getElementById("contact-form");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = document.getElementById("name").value;
    document.getElementById("form-msg").textContent =
      "Thanks " + name + "! Your message was received (demo form).";
    form.reset();
  });
}
