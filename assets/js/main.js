/**
 * RapidRide — Main JavaScript
 * File: assets/js/main.js
 *
 * Features:
 *  1. Active nav link highlighting (matches current page filename)
 *  2. Mobile navbar auto-close on link click
 *  3. Navbar shadow on scroll
 *  4. Smooth scroll for in-page anchor links
 *  5. Animated counters (data-count + data-suffix attributes)
 *  6. Contact topic button selection
 *  7. Blog / rentals filter button active state
 *  8. Booking form validation (#bookingForm)
 *  9. Contact help form validation (#contactHelpForm)
 * 10. Newsletter subscription forms (.newsletter-form)
 * 11. Toast notification helper
 * 12. Bootstrap Tooltip initialisation
 * 13. Bootstrap Carousel auto-play
 */

(function () {
  "use strict";

  /* =============================================
       1. ACTIVE NAV LINK
       Matches the current page filename to nav hrefs
       ============================================= */
  function setActiveNav() {
    var currentPage = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".navbar-nav .nav-link").forEach(function (link) {
      var href = (link.getAttribute("href") || "").split("/").pop();
      if (href && href !== "#" && href !== "" && href === currentPage) {
        link.classList.add("active", "text-primary");
      }
    });
  }
  setActiveNav();

  /* =============================================
       2. MOBILE MENU — close on nav link click
       ============================================= */
  document.querySelectorAll(".navbar-nav .nav-link").forEach(function (link) {
    link.addEventListener("click", function () {
      var collapse = document.querySelector(".navbar-collapse");
      if (collapse && collapse.classList.contains("show")) {
        var toggler = document.querySelector(".navbar-toggler");
        if (toggler) toggler.click();
      }
    });
  });

  /* =============================================
       3. NAVBAR SHADOW ON SCROLL
       ============================================= */
  var navbar = document.querySelector(".navbar");
  if (navbar) {
    window.addEventListener("scroll", function () {
      navbar.classList.toggle("shadow-sm", window.scrollY > 30);
    });
  }

  /* =============================================
       4. SMOOTH SCROLL — in-page anchor links
       ============================================= */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      var id = this.getAttribute("href");
      var target = id && id.length > 1 ? document.querySelector(id) : null;
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  /* =============================================
       5. ANIMATED COUNTERS
       Usage: <span data-count="100" data-suffix="+ Cars">100+ Cars</span>
       ============================================= */
  var countersAnimated = false;

  function animateCounter(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    var suffix = el.getAttribute("data-suffix") || "";
    var start = 0;
    var duration = 1500;
    var startTime = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease-out
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent =
        Math.floor(eased * target) + (progress === 1 ? suffix : "+");
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target + suffix;
    }
    requestAnimationFrame(step);
  }

  function checkCounters() {
    if (countersAnimated) return;
    var counters = document.querySelectorAll(".counter-value[data-count]");
    if (!counters.length) return;
    var rect = counters[0].getBoundingClientRect();
    if (rect.top < window.innerHeight) {
      countersAnimated = true;
      counters.forEach(animateCounter);
    }
  }
  window.addEventListener("scroll", checkCounters, { passive: true });
  checkCounters();

  /* =============================================
       6. CONTACT — TOPIC BUTTON SELECTION
       ============================================= */
  document.querySelectorAll(".topic-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      // Deactivate all
      document.querySelectorAll(".topic-btn").forEach(function (b) {
        b.classList.remove("active-topic", "btn-primary");
        b.classList.add("btn-outline-secondary");
      });
      // Activate clicked
      this.classList.add("active-topic", "btn-primary");
      this.classList.remove("btn-outline-secondary");
      // Store value
      var topicField = document.getElementById("selected-topic");
      if (topicField) topicField.value = this.textContent.trim();
    });
  });

  /* =============================================
       7. BLOG / RENTALS — FILTER BUTTONS
       ============================================= */
  document.querySelectorAll(".filter-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".filter-btn").forEach(function (b) {
        b.classList.remove("active-filter", "btn-primary");
        b.classList.add("btn-outline-primary");
      });
      this.classList.add("active-filter", "btn-primary");
      this.classList.remove("btn-outline-primary");
    });
  });

  /* =============================================
       8. BOOKING FORM VALIDATION  (#bookingForm)
       ============================================= */
  var bookingForm = document.getElementById("bookingForm");
  if (bookingForm) {
    // Set today as minimum date for both date inputs
    var today = new Date().toISOString().split("T")[0];
    ["pickupDate", "dropoffDate"].forEach(function (name) {
      var el = bookingForm.querySelector('[name="' + name + '"]');
      if (el) el.setAttribute("min", today);
    });

    bookingForm.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!bookingForm.checkValidity()) {
        bookingForm.classList.add("was-validated");
        return;
      }

      // Cross-validate dates
      var pickup = bookingForm.querySelector('[name="pickupDate"]');
      var dropoff = bookingForm.querySelector('[name="dropoffDate"]');
      if (pickup && dropoff && pickup.value && dropoff.value) {
        if (dropoff.value < pickup.value) {
          showToast("Drop-off date must be after pick-up date.", "danger");
          return;
        }
      }

      bookingForm.classList.add("was-validated");
      showToast(
        "Your booking request has been submitted! We will contact you shortly.",
        "success",
      );
      bookingForm.reset();
      bookingForm.classList.remove("was-validated");
    });
  }

  /* =============================================
       9. CONTACT HELP FORM  (#contactHelpForm)
       ============================================= */
  var contactHelpForm = document.getElementById("contactHelpForm");
  if (contactHelpForm) {
    contactHelpForm.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!contactHelpForm.checkValidity()) {
        contactHelpForm.classList.add("was-validated");
        return;
      }
      showToast(
        "Your message has been sent! We will get back to you soon.",
        "success",
      );
      contactHelpForm.reset();
      contactHelpForm.classList.remove("was-validated");
      // Reset topic buttons
      document.querySelectorAll(".topic-btn").forEach(function (b) {
        b.classList.remove("active-topic", "btn-primary");
        b.classList.add("btn-outline-secondary");
      });
    });
  }

  /* =============================================
       10. NEWSLETTER SUBSCRIPTION
       ============================================= */
  document.querySelectorAll(".newsletter-form").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var emailInput = form.querySelector('input[type="email"]');
      if (!emailInput || !emailInput.value.trim()) {
        if (emailInput) emailInput.classList.add("is-invalid");
        return;
      }
      emailInput.classList.remove("is-invalid");
      showToast("Thank you for subscribing to our newsletter!", "success");
      form.reset();
    });
  });

  /* =============================================
       11. TOAST NOTIFICATION HELPER
       ============================================= */
  function showToast(message, type) {
    var container = document.getElementById("toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "toast-container";
      document.body.appendChild(container);
    }
    var bg = type === "success" ? "bg-success" : "bg-danger";
    var toastEl = document.createElement("div");
    toastEl.className =
      "toast align-items-center text-white " + bg + " border-0 show mb-2";
    toastEl.setAttribute("role", "alert");
    toastEl.setAttribute("aria-live", "assertive");
    toastEl.innerHTML =
      '<div class="d-flex">' +
      '  <div class="toast-body">' +
      message +
      "</div>" +
      '  <button type="button" class="btn-close btn-close-white me-2 m-auto" ' +
      '    aria-label="Close"></button>' +
      "</div>";
    container.appendChild(toastEl);

    // Close button
    toastEl.querySelector(".btn-close").addEventListener("click", function () {
      toastEl.remove();
    });
    // Auto-dismiss
    setTimeout(function () {
      if (toastEl.parentNode) toastEl.remove();
    }, 4500);
  }

  // Expose for global use (optional)
  window.showToast = showToast;

  /* =============================================
       12. BOOTSTRAP TOOLTIPS — init all
       ============================================= */
  if (typeof bootstrap !== "undefined" && bootstrap.Tooltip) {
    document
      .querySelectorAll('[data-bs-toggle="tooltip"]')
      .forEach(function (el) {
        new bootstrap.Tooltip(el);
      });
  }

  /* =============================================
       13. BOOTSTRAP CAROUSEL — ensure auto-play
       ============================================= */
  if (typeof bootstrap !== "undefined" && bootstrap.Carousel) {
    document.querySelectorAll(".carousel").forEach(function (el) {
      bootstrap.Carousel.getOrCreateInstance(el, {
        interval: 5000,
        ride: "carousel",
        wrap: true,
      });
    });
  }
})();
