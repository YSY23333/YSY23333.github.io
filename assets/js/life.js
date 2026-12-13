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

  const albumWall = document.querySelector('.gallery-wall');
  const photoGrid = document.querySelector('.photo-grid');
  const albumsView = document.querySelector('#albums-view');
  const photosView = document.querySelector('#photos-view');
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
    for (const tile of photoGrid.children) {
      tile.hidden = location !== 'all' && tile.dataset.location !== location;
    }
    updateGalleryLabels(location);
    if (galleryCount) galleryCount.textContent = String(visible).padStart(2, "0");
    if (location === "all") { setMapTransform(1, 0, 0); } else { focusMapOnMarker(marker); }
    if (updateHash && window.history && window.history.replaceState) {
      window.history.replaceState(null, "", location === "all" ? window.location.pathname : "#" + location);
    }
  }

  function updateGalleryLabels(location) {
    var locationButton = document.querySelector('.gallery-filters [data-gallery-filter="' + location + '"]');
    var locationName = "All moments";
    var locationNote = defaultNote;
    if (locationButton && location !== "all") {
      locationName = locationButton.dataset.galleryName;
      locationNote = locationButton.dataset.galleryNote;
    }
    if (currentLocation) currentLocation.textContent = language.text(locationName);
    if (galleryNote) galleryNote.textContent = language.text(locationNote);
  }

  galleryButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var location = button.dataset.galleryFilter;
      applyGalleryFilter(location, true);

    });
  });


  /* Interactive map zoom, drag-to-pan, China provincial map switch, and animated focus. */
  var mapViewport = document.querySelector("[data-map-viewport]");
  var worldCanvas = document.querySelector('[data-map-canvas="world"]');
  var chinaCanvas = document.querySelector('[data-map-canvas="china"]');
  var provinceBadge = document.querySelector("[data-province-badge]");
  var activeMode = "world";
  var mapState = { scale: 1, x: 0, y: 0, minScale: 1, maxScale: 6 };

  function getActiveCanvas() {
    return activeMode === "china" && chinaCanvas ? chinaCanvas : worldCanvas;
  }

  function clampMapTransform(scale, x, y) {
    if (!mapViewport) return { scale: 1, x: 0, y: 0 };
    var w = mapViewport.clientWidth;
    var h = mapViewport.clientHeight;
    scale = Math.max(mapState.minScale, Math.min(mapState.maxScale, scale));
    x = Math.min(0, Math.max(w * (1 - scale), x));
    y = Math.min(0, Math.max(h * (1 - scale), y));
    return { scale: scale, x: x, y: y };
  }

  function setMapTransform(scale, x, y) {
    var canvas = getActiveCanvas();
    if (!canvas) return;
    var next = clampMapTransform(scale, x, y);
    mapState.scale = next.scale;
    mapState.x = next.x;
    mapState.y = next.y;
    canvas.style.transform = "translate3d(" + next.x.toFixed(2) + "px, " + next.y.toFixed(2) + "px, 0) scale(" + next.scale.toFixed(3) + ")";
    canvas.style.setProperty("--map-scale", String(next.scale.toFixed(3)));
  }

  function switchMapMode(mode) {
    activeMode = mode === "china" && chinaCanvas ? "china" : "world";
    if (worldCanvas) worldCanvas.hidden = activeMode !== "world";
    if (chinaCanvas) chinaCanvas.hidden = activeMode !== "china";
    if (provinceBadge) provinceBadge.hidden = true;
    setMapTransform(1, 0, 0);
  }

  function focusMapOnMarker(marker) {
    if (!mapViewport || !marker) {
      setMapTransform(1, 0, 0);
      return;
    }
    var canvas = getActiveCanvas();
    var target = canvas ? canvas.querySelector('.map-marker[data-map-pin="' + (marker.dataset.mapPin || marker.dataset.galleryFilter) + '"]') : marker;
    if (!target) {
      setMapTransform(1, 0, 0);
      return;
    }
    var w = mapViewport.clientWidth;
    var h = mapViewport.clientHeight;
    var px = (parseFloat(target.dataset.x) / 100) * w;
    var py = (parseFloat(target.dataset.y) / 100) * h;
    var targetScale = activeMode === "china" ? 2.1 : 3.6;
    setMapTransform(targetScale, w * 0.5 - px * targetScale, h * 0.5 - py * targetScale);
  }

  var regionButtons = Array.prototype.slice.call(document.querySelectorAll("[data-map-region]"));
  function setRegionActive(region) {
    regionButtons.forEach(function (b) {
      b.classList.toggle("is-active", b.dataset.mapRegion === region);
    });
  }

  function focusRegion(region) {
    setRegionActive(region);
    if (region === "china") {
      switchMapMode("china");
      return;
    }
    switchMapMode("world");
    if (region === "europe" && mapViewport) {
      var w = mapViewport.clientWidth;
      var h = mapViewport.clientHeight;
      var px = 0.502 * w;
      var py = 0.205 * h;
      setMapTransform(3.8, w * 0.5 - px * 3.8, h * 0.5 - py * 3.8);
    }
  }

  regionButtons.forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      focusRegion(btn.dataset.mapRegion);
    });
  });

  if (chinaCanvas && provinceBadge) {
    chinaCanvas.addEventListener("mouseover", function (e) {
      var prov = e.target.closest(".china-map__province");
      if (prov) {
        provinceBadge.textContent = prov.dataset.province;
        provinceBadge.hidden = false;
      }
    });
    chinaCanvas.addEventListener("mouseleave", function () {
      provinceBadge.hidden = true;
    });
  }

  if (mapViewport && worldCanvas) {
    document.querySelectorAll("[data-map-zoom]").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        var action = btn.dataset.mapZoom;
        if (action === "reset") {
          setMapTransform(1, 0, 0);
          return;
        }
        var w = mapViewport.clientWidth;
        var h = mapViewport.clientHeight;
        var factor = action === "in" ? 1.4 : 1 / 1.4;
        var newScale = Math.max(mapState.minScale, Math.min(mapState.maxScale, mapState.scale * factor));
        var ratio = newScale / mapState.scale;
        setMapTransform(newScale, w * 0.5 - (w * 0.5 - mapState.x) * ratio, h * 0.5 - (h * 0.5 - mapState.y) * ratio);
      });
    });

    mapViewport.addEventListener("wheel", function (e) {
      e.preventDefault();
      var rect = mapViewport.getBoundingClientRect();
      var cx = e.clientX - rect.left;
      var cy = e.clientY - rect.top;
      var factor = e.deltaY < 0 ? 1.18 : 1 / 1.18;
      var newScale = Math.max(mapState.minScale, Math.min(mapState.maxScale, mapState.scale * factor));
      var ratio = newScale / mapState.scale;
      setMapTransform(newScale, cx - (cx - mapState.x) * ratio, cy - (cy - mapState.y) * ratio);
    }, { passive: false });

    var dragging = false;
    var startX = 0, startY = 0, origX = 0, origY = 0;
    mapViewport.addEventListener("pointerdown", function (e) {
      if (e.target.closest(".map-controls") || e.target.closest(".map-region-tabs") || e.target.closest(".map-marker")) return;
      dragging = true;
      startX = e.clientX;
      startY = e.clientY;
      origX = mapState.x;
      origY = mapState.y;
      mapViewport.classList.add("is-dragging");
      mapViewport.setPointerCapture(e.pointerId);
    });
    mapViewport.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      setMapTransform(mapState.scale, origX + (e.clientX - startX), origY + (e.clientY - startY));
    });
    function endDrag(e) {
      if (!dragging) return;
      dragging = false;
      mapViewport.classList.remove("is-dragging");
      if (e && e.pointerId !== undefined) {
        try { mapViewport.releasePointerCapture(e.pointerId); } catch (err) {}
      }
    }
    mapViewport.addEventListener("pointerup", endDrag);
    mapViewport.addEventListener("pointercancel", endDrag);
    window.addEventListener("resize", function () {
      setMapTransform(mapState.scale, mapState.x, mapState.y);
    });
  }

  
  document.querySelectorAll("[data-map-pin]").forEach(function (pin) {
    pin.addEventListener("click", function () {
      document.querySelectorAll("[data-map-pin]").forEach(function (p) {
        p.classList.toggle("is-active", p.dataset.mapPin === pin.dataset.mapPin);
      });
      if (!pin.dataset.galleryFilter) {
        focusMapOnMarker(pin);
      }
    });
  });

  const expand = document.querySelector('.map-expand');
  const mapSection = document.querySelector('.travel-map');
  const mapDialog = document.createElement('dialog');
  mapDialog.className = 'map-dialog';
  mapDialog.setAttribute('aria-label', 'Travel map');
  mapSection.after(mapDialog);
  expand.onclick = () => {
    if (mapDialog.open) {
      mapDialog.close();
      return;
    }
    mapDialog.append(mapSection);
    expand.textContent = language.text('Close map');
    expand.setAttribute('aria-expanded', 'true');
    mapDialog.showModal();
    expand.focus();
    focusRegion(mapSection.querySelector('.map-region-btn.is-active')?.dataset.mapRegion || 'world');
  };
  mapDialog.onclose = () => {
    mapDialog.before(mapSection);
    expand.textContent = language.text('Expand map');
    expand.setAttribute('aria-expanded', 'false');
    expand.focus({preventScroll: true});
    focusRegion(mapSection.querySelector('.map-region-btn.is-active')?.dataset.mapRegion || 'world');
  };
  mapSection.addEventListener('click', event => {
    if (mapDialog.open && event.target.closest('[data-gallery-filter]')) {
      mapDialog.close();
      photoLog.scrollIntoView();
    }
  });

  const query = document.querySelector('#piece-query');
  const period = document.querySelector('#period');
  const composers = [...document.querySelectorAll('.repertoire-accordion')];
  const normalize = value => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
  const searchTerms = new Map();
  document.querySelectorAll('.repertoire-accordion__composer, .repertoire-subgroup__label, .repertoire-subgroup li').forEach(node => {
    searchTerms.set(node, normalize(language.searchable(node.textContent)));
  });
  let previouslyOpen = null;
  query.oninput = period.onchange = () => {
    const term = normalize(query.value);
    if (term && !previouslyOpen) previouslyOpen = composers.filter(item => item.open);
    let matches = 0;
    for (const composer of composers) {
      const outsidePeriod = period.value && composer.closest('[data-period]').dataset.period !== period.value;
      const byComposer = searchTerms.get(composer.querySelector('.repertoire-accordion__composer')).includes(term);
      for (const section of composer.querySelectorAll('.repertoire-subgroup')) {
        const byGenre = searchTerms.get(section.querySelector('.repertoire-subgroup__label')).includes(term);
        for (const piece of section.querySelectorAll('li')) {
          piece.hidden = outsidePeriod || !(byComposer || byGenre || searchTerms.get(piece).includes(term));
          if (!piece.hidden) matches++;
        }
        section.hidden = !section.querySelector('li:not([hidden])');
      }
      composer.hidden = !composer.querySelector('li:not([hidden])');
      if (term) composer.open = !composer.hidden;
      else if (previouslyOpen) composer.open = previouslyOpen.includes(composer);
    }
    for (const group of document.querySelectorAll('.repertoire-group')) {
      group.hidden = !group.querySelector('details:not([hidden])');
    }
    document.querySelector('#piece-result').textContent = term || period.value ? language.choose(matches + (matches === 1 ? ' piece' : ' pieces'), matches + ' 首') : '';
    if (!term) previouslyOpen = null;
  };

  document.addEventListener('languagechange', () => {
    const selected = document.querySelector('.gallery-filters [aria-pressed="true"]');
    updateGalleryLabels(selected?.dataset.galleryFilter || 'all');
    expand.textContent = language.text(mapDialog.open ? 'Close map' : 'Expand map');
    if (query.value.trim() || period.value) query.oninput();
    for (const preview of photoGrid.querySelectorAll('img')) {
      preview.alt = language.text(preview.dataset.title);
    }
  });

  var initialLocation = window.location.hash.substring(1);
  applyGalleryFilter(initialLocation || "all", false);
  window.addEventListener("hashchange", function () {
    applyGalleryFilter(window.location.hash.substring(1) || "all", false);
  });

  /* Native dialog album lightbox with thumbnail strip, prev/next, and keyboard navigation. */
  var lightbox = document.querySelector(".lightbox");
  if (!lightbox || typeof lightbox.showModal !== "function") return;
  var lightboxImage = lightbox.querySelector(".lightbox__image-wrap img");
  var lightboxThumbs = lightbox.querySelector("[data-lightbox-thumbs]");
  var lightboxTitle = lightbox.querySelector("h3");
  var lightboxPlace = lightbox.querySelector(".lightbox__place");
  var lightboxCaption = lightbox.querySelector(".lightbox__caption");
  var lightboxPosition = lightbox.querySelector(".lightbox__position");
  var albumPhotos = [];
  var currentPlace = "";
  var currentIndex = 0;

  function renderLightbox() {
    var photo = albumPhotos[currentIndex];
    if (!photo) return;
    lightboxImage.src = photo.image;
    lightboxImage.alt = language.text(photo.title || "");
    lightboxTitle.textContent = language.text(photo.title || "");
    lightboxPlace.textContent = currentPlace + (photo.date ? " · " + photo.date : "");
    lightboxCaption.textContent = language.text(photo.caption || "");
    lightboxPosition.textContent = String(currentIndex + 1).padStart(2, "0") + " / " + String(albumPhotos.length).padStart(2, "0");
    if (lightboxThumbs) {
      var thumbBtns = lightboxThumbs.querySelectorAll(".lightbox__thumb");
      thumbBtns.forEach(function (btn, idx) {
        var active = idx === currentIndex;
        btn.classList.toggle("is-active", active);
        if (active && btn.scrollIntoView) {
          btn.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
        }
      });
    }
  }

  function buildThumbs() {
    if (!lightboxThumbs) return;
    lightboxThumbs.innerHTML = "";
    lightboxThumbs.hidden = albumPhotos.length <= 1;
    albumPhotos.forEach(function (photo, idx) {
      var tbtn = document.createElement("button");
      tbtn.type = "button";
      tbtn.className = "lightbox__thumb" + (idx === currentIndex ? " is-active" : "");
      tbtn.setAttribute("aria-label", language.text(photo.title || "Photo " + (idx + 1)));
      var img = document.createElement("img");
      img.loading = 'lazy';
      img.src = photo.preview || photo.image;
      img.alt = language.text(photo.title || "");
      tbtn.appendChild(img);
      tbtn.addEventListener("click", function () {
        currentIndex = idx;
        renderLightbox();
      });
      lightboxThumbs.appendChild(tbtn);
    });
  }

  function moveLightbox(direction) {
    if (!albumPhotos.length) return;
    currentIndex = (currentIndex + direction + albumPhotos.length) % albumPhotos.length;
    renderLightbox();
  }

  function openAlbum(card, photos, index) {
    albumPhotos = photos;
    currentPlace = language.text(card.dataset.place || '');
    currentIndex = index;
    buildThumbs();
    renderLightbox();
    lightbox.showModal();
    document.body.classList.add('lightbox-open');
  }

  for (const card of galleryCards) {
    const json = card.querySelector('.album-photos-json');
    const photos = json ? JSON.parse(json.textContent) :
      [{ image: card.dataset.full, title: card.dataset.title, caption: card.dataset.caption }];
    if (!photos.length) continue;
    card.onclick = () => openAlbum(card, photos, 0);
    photos.forEach((photo, index) => {
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.dataset.location = card.dataset.location;
      tile.hidden = card.hidden;
      const preview = new Image();
      preview.loading = 'lazy';
      preview.dataset.title = photo.title;
      preview.alt = language.text(photo.title);
      preview.dataset.src = photo.preview || photo.image;
      tile.append(preview);
      tile.onclick = () => openAlbum(card, photos, index);
      photoGrid.append(tile);
    });
  }

  function showPhotos(enabled) {
    if (enabled) {
      for (const preview of photoGrid.querySelectorAll('img[data-src]')) {
        preview.src = preview.dataset.src;
        delete preview.dataset.src;
      }
    }
    albumWall.hidden = enabled;
    photoGrid.hidden = !enabled;
    albumsView.setAttribute('aria-pressed', String(!enabled));
    photosView.setAttribute('aria-pressed', String(enabled));
  }
  albumsView.onclick = () => showPhotos(false);
  photosView.onclick = () => showPhotos(true);

  lightbox.querySelector(".lightbox__close").addEventListener("click", function () { lightbox.close(); });
  lightbox.querySelector(".lightbox__nav--previous").addEventListener("click", function () { moveLightbox(-1); });
  lightbox.querySelector(".lightbox__nav--next").addEventListener("click", function () { moveLightbox(1); });
  lightbox.addEventListener("close", function () { document.body.classList.remove("lightbox-open"); });
  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) lightbox.close();
  });
  let swipeStart;
  const frame = lightbox.querySelector('.lightbox__image-wrap');
  frame.addEventListener('touchstart', event => {
    swipeStart = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive: true});
  frame.addEventListener('touchend', event => {
    if (!swipeStart || event.touches.length) return;
    const dx = event.changedTouches[0].clientX - swipeStart.clientX;
    const dy = event.changedTouches[0].clientY - swipeStart.clientY;
    swipeStart = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      moveLightbox(dx < 0 ? 1 : -1);
    }
  }, {passive: true});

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

