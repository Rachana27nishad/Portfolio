(function () {
    "use strict";
  
    /* =========================================================
       1. THEME TOGGLE (light / dark, saved in localStorage)
    ========================================================= */
    var root = document.documentElement;
    var themeBtn = document.getElementById("theme-toggle");
    var THEME_KEY = "rv-theme";
  
    function applyTheme(theme) {
      if (theme === "light" || theme === "dark") {
        root.setAttribute("data-theme", theme);
      } else {
        root.removeAttribute("data-theme"); // follow system preference
      }
      if (themeBtn) {
        themeBtn.textContent = theme === "light" ? "☀" : theme === "dark" ? "☾" : "◐";
      }
    }
  
    try {
      var savedTheme = localStorage.getItem(THEME_KEY);
      if (savedTheme) applyTheme(savedTheme);
    } catch (e) { /* localStorage blocked, ignore */ }
  
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        var current = root.getAttribute("data-theme");
        var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        var effectiveCurrent = current || (prefersDark ? "dark" : "light");
        var next = effectiveCurrent === "dark" ? "light" : "dark";
        applyTheme(next);
        try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
      });
    }
  
    /* =========================================================
       2. MOBILE NAV TOGGLE (hamburger)
    ========================================================= */
    var navToggle = document.getElementById("nav-toggle");
    var nav = document.getElementById("site-nav");
  
    if (navToggle && nav) {
      navToggle.addEventListener("click", function () {
        var isOpen = nav.classList.toggle("open");
        navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
        navToggle.textContent = isOpen ? "✕" : "☰";
      });
  
      // Close the menu after tapping a link
      nav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          nav.classList.remove("open");
          navToggle.setAttribute("aria-expanded", "false");
          navToggle.textContent = "☰";
        });
      });
    }
  
    /* =========================================================
       3. SCROLL SPY — highlight the current section in the nav
    ========================================================= */
    var sections = Array.prototype.filter.call(
      document.querySelectorAll("main section[id]"),
      function (s) { return s.id; }
    );
    var navLinks = nav ? Array.prototype.slice.call(nav.querySelectorAll("a")) : [];
  
    function setActiveLink() {
      var scrollPos = window.scrollY + 120; // offset for sticky header
      var current = null;
  
      sections.forEach(function (section) {
        if (section.offsetTop <= scrollPos) current = section.id;
      });
  
      navLinks.forEach(function (link) {
        var isActive = current && link.getAttribute("href") === "#" + current;
        link.classList.toggle("active", !!isActive);
      });
    }
  
    window.addEventListener("scroll", setActiveLink, { passive: true });
    setActiveLink();
  
    /* =========================================================
       4. SCROLL-REVEAL ANIMATIONS
    ========================================================= */
    var revealTargets = document.querySelectorAll(
      ".about-grid, .skill-grid, .proj, .timeline, .duo, footer .contact-head"
    );
  
    revealTargets.forEach(function (el) { el.classList.add("reveal"); });
  
    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("in-view");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15 }
      );
      revealTargets.forEach(function (el) { observer.observe(el); });
    } else {
      // Fallback: just show everything
      revealTargets.forEach(function (el) { el.classList.add("in-view"); });
    }
  
    /* =========================================================
       5. AUTO-NUMBER SECTION & PROJECT INDEXES
       (fills the empty .sec-num / .proj-idx spans already in the HTML)
    ========================================================= */
    document.querySelectorAll(".sec-num").forEach(function (el, i) {
      el.textContent = "SEC.0" + (i + 1);
    });
    document.querySelectorAll(".proj-idx").forEach(function (el, i) {
      el.textContent = "PROJECT 0" + (i + 1);
    });
  
    /* =========================================================
       6. BACK-TO-TOP BUTTON
    ========================================================= */
    var backToTop = document.createElement("button");
    backToTop.id = "back-to-top";
    backToTop.type = "button";
    backToTop.setAttribute("aria-label", "Back to top");
    backToTop.textContent = "↑";
    document.body.appendChild(backToTop);
  
    window.addEventListener("scroll", function () {
      backToTop.classList.toggle("show", window.scrollY > 500);
    }, { passive: true });
  
    backToTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  
    /* =========================================================
       7. COPY EMAIL TO CLIPBOARD (footer + hero email link)
    ========================================================= */
    document.querySelectorAll('a[href^="mailto:"]').forEach(function (link) {
      link.addEventListener("click", function (e) {
        var email = link.getAttribute("href").replace("mailto:", "").split("?")[0];
        if (navigator.clipboard) {
          navigator.clipboard.writeText(email).catch(function () {});
        }
      });
    });
  })();