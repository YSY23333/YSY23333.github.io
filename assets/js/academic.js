/* Interactive details for the academic homepage. No external dependencies. */
(function () {
  "use strict";

  var root = document.documentElement;
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var finePointer = window.matchMedia("(pointer: fine)");

  /* Scroll progress and back-to-top control. */
  var progress = document.querySelector(".scroll-progress span");
  var backToTop = document.querySelector(".back-to-top");
  var scrollQueued = false;

  function updateScrollUI() {
    var scrollable = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    var ratio = Math.min(Math.max(window.scrollY / scrollable, 0), 1);
    if (progress) progress.style.transform = "scaleX(" + ratio + ")";
    if (backToTop) backToTop.classList.toggle("is-visible", window.scrollY > 650);
    scrollQueued = false;
  }

  window.addEventListener("scroll", function () {
    if (!scrollQueued) {
      scrollQueued = true;
      window.requestAnimationFrame(updateScrollUI);
    }
  }, { passive: true });
  updateScrollUI();

  if (backToTop) {
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "auto" : "smooth" });
    });
  }

  /* Reveal sections only when motion is welcome; content remains visible without JS. */
  var sections = Array.prototype.slice.call(document.querySelectorAll(".content-section"));
  if (!reducedMotion.matches && "IntersectionObserver" in window) {
    root.classList.add("motion-ready");
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    sections.forEach(function (section) { revealObserver.observe(section); });
  } else {
    sections.forEach(function (section) { section.classList.add("is-visible"); });
  }

  /* Highlight the current section in both desktop and collapsed navigation. */
  var navTargets = Array.prototype.slice.call(document.querySelectorAll(".hero[id], .content-section [id]"));
  if ("IntersectionObserver" in window) {
    var activeObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.id;
        document.querySelectorAll(".greedy-nav a[href]").forEach(function (link) {
          var href = link.getAttribute("href");
          if (href.indexOf("#") === -1) return;
          var active = href.indexOf("#" + id) !== -1;
          link.classList.toggle("is-active", active);
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-18% 0px -68% 0px", threshold: 0 });
    navTargets.forEach(function (target) { activeObserver.observe(target); });
  }

  /* Count academic highlights once, when they enter the viewport. */
  var counters = Array.prototype.slice.call(document.querySelectorAll("[data-count]"));
  function showFinalCounts() {
    counters.forEach(function (counter) {
      counter.textContent = String(counter.dataset.count).padStart(2, "0");
    });
  }
  function animateCounter(counter) {
    if (counter.dataset.counted) return;
    counter.dataset.counted = "true";
    var target = Number(counter.dataset.count);
    var start = null;
    function frame(timestamp) {
      if (!start) start = timestamp;
      var progressValue = Math.min((timestamp - start) / 950, 1);
      var eased = 1 - Math.pow(1 - progressValue, 3);
      counter.textContent = String(Math.round(target * eased)).padStart(2, "0");
      if (progressValue < 1) window.requestAnimationFrame(frame);
    }
    window.requestAnimationFrame(frame);
  }
  if (!reducedMotion.matches && "IntersectionObserver" in window) {
    var countObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach(function (counter) { countObserver.observe(counter); });
  } else {
    showFinalCounts();
  }

  /* Pointer-following light and restrained 3D tilt on desktop cards. */
  if (finePointer.matches && !reducedMotion.matches) {
    document.querySelectorAll(".research-grid li, .skills-grid li, .publication-list li").forEach(function (card) {
      card.addEventListener("pointermove", function (event) {
        var rect = card.getBoundingClientRect();
        var x = (event.clientX - rect.left) / rect.width;
        var y = (event.clientY - rect.top) / rect.height;
        card.style.setProperty("--mouse-x", (x * 100) + "%");
        card.style.setProperty("--mouse-y", (y * 100) + "%");
        if (card.parentElement.matches(".research-grid, .skills-grid")) {
          card.style.setProperty("--tilt-x", ((0.5 - y) * 4) + "deg");
          card.style.setProperty("--tilt-y", ((x - 0.5) * 4) + "deg");
        }
      });
      card.addEventListener("pointerleave", function () {
        card.style.setProperty("--tilt-x", "0deg");
        card.style.setProperty("--tilt-y", "0deg");
      });
    });
  }

  /* Lightweight signal field: waves, drifting particles, and local connections. */
  var canvas = document.querySelector(".hero__canvas");
  var hero = document.querySelector(".hero");
  if (!canvas || !hero || reducedMotion.matches) return;

  var context = canvas.getContext("2d");
  if (!context) return;
  var width = 0;
  var height = 0;
  var particles = [];
  var animationFrame = null;
  var fieldVisible = true;

  function resizeField() {
    var rect = hero.getBoundingClientRect();
    var ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    var count = Math.max(18, Math.min(38, Math.floor(width / 25)));
    particles = Array.from({ length: count }, function () {
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.16,
        radius: Math.random() * 1.2 + 0.45,
        gold: Math.random() > 0.78
      };
    });
  }

  function drawField(time) {
    context.clearRect(0, 0, width, height);
    context.lineWidth = 0.65;

    for (var wave = 0; wave < 3; wave += 1) {
      context.beginPath();
      for (var x = -10; x <= width + 10; x += 7) {
        var y = height * (0.28 + wave * 0.2) +
          Math.sin(x * 0.014 + time * 0.00045 + wave * 1.7) * (11 + wave * 5) +
          Math.sin(x * 0.004 - time * 0.0002) * 8;
        if (x === -10) context.moveTo(x, y);
        else context.lineTo(x, y);
      }
      context.strokeStyle = wave === 1 ? "rgba(197,165,106,0.12)" : "rgba(125,201,226,0.10)";
      context.stroke();
    }

    particles.forEach(function (particle, index) {
      particle.x += particle.vx;
      particle.y += particle.vy;
      if (particle.x < -5) particle.x = width + 5;
      if (particle.x > width + 5) particle.x = -5;
      if (particle.y < -5) particle.y = height + 5;
      if (particle.y > height + 5) particle.y = -5;

      for (var otherIndex = index + 1; otherIndex < particles.length; otherIndex += 1) {
        var other = particles[otherIndex];
        var dx = particle.x - other.x;
        var dy = particle.y - other.y;
        var distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < 95) {
          context.beginPath();
          context.moveTo(particle.x, particle.y);
          context.lineTo(other.x, other.y);
          context.strokeStyle = "rgba(151,202,222," + ((1 - distance / 95) * 0.1) + ")";
          context.stroke();
        }
      }

      context.beginPath();
      context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
      context.fillStyle = particle.gold ? "rgba(221,201,159,0.52)" : "rgba(178,221,237,0.42)";
      context.fill();
    });
  }

  function animateField(time) {
    drawField(time);
    animationFrame = fieldVisible && !document.hidden ? window.requestAnimationFrame(animateField) : null;
  }

  function syncFieldAnimation() {
    if (fieldVisible && !document.hidden && animationFrame === null) {
      animationFrame = window.requestAnimationFrame(animateField);
    } else if ((!fieldVisible || document.hidden) && animationFrame !== null) {
      window.cancelAnimationFrame(animationFrame);
      animationFrame = null;
    }
  }

  resizeField();
  drawField(0);
  syncFieldAnimation();

  if ("ResizeObserver" in window) {
    new ResizeObserver(function () { resizeField(); }).observe(hero);
  } else {
    window.addEventListener("resize", resizeField, { passive: true });
  }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      fieldVisible = entries[0].isIntersecting;
      syncFieldAnimation();
    }, { threshold: 0.01 }).observe(hero);
  }
  document.addEventListener("visibilitychange", syncFieldAnimation);
})();
