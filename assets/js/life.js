/* Blog filters, map-linked gallery, and accessible photo lightbox. */
(function () {
  "use strict";

  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* Blog category filters. */
  var blogCards = Array.prototype.slice.call(document.querySelectorAll("[data-blog-card]"));
  var blogButtons = Array.prototype.slice.call(document.querySelectorAll("[data-blog-filter]"));
  if (blogCards.length && blogButtons.length) {
    var emptyBlogMessage = document.querySelector("[data-blog-empty]");
    var blogCount = document.querySelector(".blog-count");
    blogButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        var category = button.dataset.blogFilter;
        var visible = 0;
        blogCards.forEach(function (card) {
          var show = category === "all" || card.dataset.category === category;
          card.hidden = !show;
          if (show) visible += 1;
        });
        blogButtons.forEach(function (filterButton) {
          var active = filterButton === button;
          filterButton.classList.toggle("is-active", active);
          filterButton.setAttribute("aria-pressed", String(active));
        });
        if (emptyBlogMessage) emptyBlogMessage.hidden = visible !== 0;
        if (blogCount) blogCount.textContent = visible + (visible === 1 ? " note" : " notes") + (category === "all" ? " and counting" : " in this category");
      });
    });
  }

  /* Gallery filtering shared by map markers and location pills. */
  var galleryCards = Array.prototype.slice.call(document.querySelectorAll("[data-gallery-card]"));
  var galleryButtons = Array.prototype.slice.call(document.querySelectorAll("[data-gallery-filter]"));
  if (!galleryCards.length || !galleryButtons.length) return;

  var currentLocation = document.querySelector("[data-gallery-current]");
  var galleryNote = document.querySelector("[data-gallery-note]");
  var galleryCount = document.querySelector("[data-gallery-count]");
  var photoLog = document.querySelector("#photo-log");
  var defaultNote = galleryNote ? galleryNote.textContent : "";

  function applyGalleryFilter(location, updateHash) {
    var marker = document.querySelector('.map-marker[data-gallery-filter="' + location + '"]');
    if (location !== "all" && !marker) location = "all";
    var visible = 0;
    galleryCards.forEach(function (card) {
      var show = location === "all" || card.dataset.location === location;
      card.hidden = !show;
      if (show) visible += 1;
    });
    galleryButtons.forEach(function (button) {
      var active = button.dataset.galleryFilter === location;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    if (currentLocation) currentLocation.textContent = location === "all" ? "All moments" : marker.dataset.name;
    if (galleryNote) galleryNote.textContent = location === "all" ? defaultNote : marker.dataset.note;
    if (galleryCount) galleryCount.textContent = String(visible).padStart(2, "0");
    if (updateHash && window.history && window.history.replaceState) {
      window.history.replaceState(null, "", location === "all" ? window.location.pathname : "#" + location);
    }
  }

  galleryButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var location = button.dataset.galleryFilter;
      applyGalleryFilter(location, true);
      if (button.classList.contains("map-marker") && photoLog) {
        photoLog.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth", block: "start" });
      }
    });
  });

  var initialLocation = window.location.hash.substring(1);
  applyGalleryFilter(initialLocation || "all", false);
  window.addEventListener("hashchange", function () {
    applyGalleryFilter(window.location.hash.substring(1) || "all", false);
  });

  /* Native dialog lightbox with previous/next and keyboard navigation. */
  var lightbox = document.querySelector(".lightbox");
  if (!lightbox || typeof lightbox.showModal !== "function") return;
  var lightboxImage = lightbox.querySelector("img");
  var lightboxTitle = lightbox.querySelector("h3");
  var lightboxPlace = lightbox.querySelector(".lightbox__place");
  var lightboxCaption = lightbox.querySelector(".lightbox__caption");
  var lightboxPosition = lightbox.querySelector(".lightbox__position");
  var visibleCards = [];
  var currentIndex = 0;

  function renderLightbox() {
    var card = visibleCards[currentIndex];
    if (!card) return;
    lightboxImage.src = card.dataset.full;
    lightboxImage.alt = card.dataset.title;
    lightboxTitle.textContent = card.dataset.title;
    lightboxPlace.textContent = card.dataset.place;
    lightboxCaption.textContent = card.dataset.caption;
    lightboxPosition.textContent = String(currentIndex + 1).padStart(2, "0") + " / " + String(visibleCards.length).padStart(2, "0");
  }

  function moveLightbox(direction) {
    currentIndex = (currentIndex + direction + visibleCards.length) % visibleCards.length;
    renderLightbox();
  }

  galleryCards.forEach(function (card) {
    card.addEventListener("click", function () {
      visibleCards = galleryCards.filter(function (candidate) { return !candidate.hidden; });
      currentIndex = visibleCards.indexOf(card);
      renderLightbox();
      lightbox.showModal();
      document.body.classList.add("lightbox-open");
    });
  });

  lightbox.querySelector(".lightbox__close").addEventListener("click", function () { lightbox.close(); });
  lightbox.querySelector(".lightbox__nav--previous").addEventListener("click", function () { moveLightbox(-1); });
  lightbox.querySelector(".lightbox__nav--next").addEventListener("click", function () { moveLightbox(1); });
  lightbox.addEventListener("close", function () { document.body.classList.remove("lightbox-open"); });
  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) lightbox.close();
  });
  lightbox.addEventListener("keydown", function (event) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      moveLightbox(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      moveLightbox(1);
    }
  });
})();
