/* Aurelle — interactions. Hover states live in CSS; JS handles
   menu, reveal-on-scroll (opacity only) and the bag drawer. */

(function () {
  "use strict";

  /* ----- mobile menu ----- */
  var menuBtn = document.querySelector(".menu-btn");
  var mobileNav = document.getElementById("mobile-nav");

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", function () {
      var open = mobileNav.classList.toggle("is-open");
      mobileNav.hidden = !open;
      menuBtn.setAttribute("aria-expanded", String(open));
    });

    mobileNav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        mobileNav.classList.remove("is-open");
        mobileNav.hidden = true;
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ----- fitting form: inline status, no navigation ----- */
  var form = document.querySelector(".form");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var status = form.querySelector(".form-status");
      var name = form.querySelector("#f-name");
      var email = form.querySelector("#f-email");

      status.classList.remove("is-error");

      if (!name.value.trim()) {
        status.textContent = "Add a name so we know who to reply to.";
        status.classList.add("is-error");
        name.focus();
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        status.textContent = "That email address looks incomplete.";
        status.classList.add("is-error");
        email.focus();
        return;
      }

      status.textContent = "Request received — the bench replies within one working day.";
      form.reset();
    });
  }

  /* ----- reveal: opacity fade only, no movement ----- */
  var reveals = document.querySelectorAll(".reveal");

  if (reveals.length && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px" });

    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }
})();
