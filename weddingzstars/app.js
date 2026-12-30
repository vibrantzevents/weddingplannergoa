(function () {
  "use strict";

  // 1. Mobile Navigation Drawer
  var menuBtn = document.getElementById("menu-toggle");
  var mobileNav = document.getElementById("mobile-nav");
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", function () {
      var isOpen = !mobileNav.hasAttribute("hidden");
      if (isOpen) {
        mobileNav.setAttribute("hidden", "");
        menuBtn.setAttribute("aria-expanded", "false");
      } else {
        mobileNav.removeAttribute("hidden");
        menuBtn.setAttribute("aria-expanded", "true");
      }
    });
  }

  // 2. Hero Search Form -> venues.html?q=...
  var heroForm = document.getElementById("hero-search-form");
  if (heroForm) {
    heroForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = document.getElementById("hero-venue-search");
      var q = input ? input.value.trim() : "";
      window.location.href = q ? "venues.html?q=" + encodeURIComponent(q) : "venues.html";
    });
  }

  // 3. Home Page Signature Resorts Tier Filter
  var homeTierBtns = document.querySelectorAll("[data-tier-btn]");
  var homeVenues = document.querySelectorAll("[data-home-venue]");
  if (homeTierBtns.length && homeVenues.length) {
    homeTierBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var tier = btn.getAttribute("data-tier-btn");
        homeTierBtns.forEach(function (b) { b.classList.toggle("active", b === btn); });
        var shown = 0;
        homeVenues.forEach(function (card) {
          var match = tier === "All" || card.getAttribute("data-tier") === tier;
          if (match && shown < 3) {
            card.removeAttribute("hidden");
            shown += 1;
          } else {
            card.setAttribute("hidden", "");
          }
        });
      });
    });
  }

  // 4. FAQ Accordion
  var faqItems = document.querySelectorAll("[data-faq-item]");
  faqItems.forEach(function (item) {
    var btn = item.querySelector("[data-faq-btn]");
    var panel = item.querySelector("[data-faq-panel]");
    if (!btn || !panel) return;
    btn.addEventListener("click", function () {
      var willOpen = panel.hasAttribute("hidden");
      faqItems.forEach(function (other) {
        var ob = other.querySelector("[data-faq-btn]");
        var op = other.querySelector("[data-faq-panel]");
        other.classList.remove("is-open");
        if (ob) ob.setAttribute("aria-expanded", "false");
        if (op) op.setAttribute("hidden", "");
      });
      if (willOpen) {
        item.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
        panel.removeAttribute("hidden");
      }
    });
  });

  // 5. Venues Page Interactive Filters + URL Query Params (?q=... & ?region=...)
  var venueCards = document.querySelectorAll("[data-venue-card]");
  if (venueCards.length) {
    var vState = { region: "All", tier: "All", search: "" };
    var vSearch = document.getElementById("venue-search-input");
    var vCount = document.getElementById("venue-count-label");
    var vEmpty = document.getElementById("venue-empty");
    var vReset = document.getElementById("venue-reset-btn");
    var vEmptyReset = document.getElementById("venue-empty-reset");
    var regionBtns = document.querySelectorAll("[data-region-btn]");
    var vtierBtns = document.querySelectorAll("[data-vtier-btn]");
    var areaPicks = document.querySelectorAll("[data-area-pick]");

    function applyVenueFilters() {
      var needle = vState.search.trim().toLowerCase();
      var visible = 0;
      venueCards.forEach(function (card) {
        var okRegion = vState.region === "All" || card.getAttribute("data-region") === vState.region;
        var okTier = vState.tier === "All" || card.getAttribute("data-tier") === vState.tier;
        var okSearch = !needle || (card.getAttribute("data-search") || "").indexOf(needle) !== -1;
        if (okRegion && okTier && okSearch) {
          card.removeAttribute("hidden");
          visible += 1;
        } else {
          card.setAttribute("hidden", "");
        }
      });
      if (vCount) vCount.textContent = "Showing " + visible + " of " + venueCards.length + " featured Goa venues";
      if (vEmpty) {
        if (visible === 0) vEmpty.removeAttribute("hidden");
        else vEmpty.setAttribute("hidden", "");
      }
      var hasFilter = vState.region !== "All" || vState.tier !== "All" || needle !== "";
      if (vReset) {
        if (hasFilter) vReset.removeAttribute("hidden");
        else vReset.setAttribute("hidden", "");
      }
      regionBtns.forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-region-btn") === vState.region); });
      vtierBtns.forEach(function (b) { b.classList.toggle("active", b.getAttribute("data-vtier-btn") === vState.tier); });
    }

    function resetVenues() {
      vState.region = "All";
      vState.tier = "All";
      vState.search = "";
      if (vSearch) vSearch.value = "";
      applyVenueFilters();
    }

    // Read query string on load
    var params = new URLSearchParams(window.location.search);
    var qParam = params.get("q");
    var rParam = (params.get("region") || "").toLowerCase();
    if (qParam) {
      vState.search = qParam;
      if (vSearch) vSearch.value = qParam;
    }
    if (rParam === "north-goa" || rParam === "north goa") vState.region = "North Goa";
    else if (rParam === "south-goa" || rParam === "south goa") vState.region = "South Goa";

    if (vSearch) {
      vSearch.addEventListener("input", function () {
        vState.search = vSearch.value;
        applyVenueFilters();
      });
    }
    regionBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        vState.region = btn.getAttribute("data-region-btn") || "All";
        applyVenueFilters();
      });
    });
    vtierBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        vState.tier = btn.getAttribute("data-vtier-btn") || "All";
        applyVenueFilters();
      });
    });
    areaPicks.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var area = btn.getAttribute("data-area-pick") || "";
        vState.search = area;
        if (vSearch) vSearch.value = area;
        applyVenueFilters();
        window.scrollTo({ top: 180, behavior: "smooth" });
      });
    });
    if (vReset) vReset.addEventListener("click", resetVenues);
    if (vEmptyReset) vEmptyReset.addEventListener("click", resetVenues);
    applyVenueFilters();
  }

  // 6. Services Category Filter
  var serviceBtns = document.querySelectorAll("[data-scat-btn]");
  var serviceCards = document.querySelectorAll("[data-service-card]");
  if (serviceBtns.length && serviceCards.length) {
    serviceBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var cat = btn.getAttribute("data-scat-btn");
        serviceBtns.forEach(function (b) { b.classList.toggle("active", b === btn); });
        serviceCards.forEach(function (card) {
          if (cat === "All" || card.getAttribute("data-category") === cat) {
            card.removeAttribute("hidden");
          } else {
            card.setAttribute("hidden", "");
          }
        });
      });
    });
  }

  // 7. Packages Budget Estimator
  var estGuests = document.getElementById("est-guests");
  if (estGuests) {
    var estState = { guests: 150, nights: 2, tier: "Premium 4-Star", region: "North Goa" };
    var roomRates = {
      "Boutique Beachfront": [0.16, 0.22],
      "Premium 4-Star": [0.22, 0.30],
      "Luxury 5-Star": [0.34, 0.48]
    };
    var decorBase = {
      "Boutique Beachfront": [11, 16],
      "Premium 4-Star": [16, 24],
      "Luxury 5-Star": [26, 40]
    };

    function updateEstimate() {
      var guests = Math.max(40, Math.min(600, Math.round(estState.guests)));
      var rooms = Math.ceil(guests / 2.2);
      var rates = roomRates[estState.tier] || roomRates["Premium 4-Star"];
      var dBase = decorBase[estState.tier] || decorBase["Premium 4-Star"];
      var nightFactor = estState.nights === 3 ? 1.18 : 1.0;
      var guestFactor = guests > 250 ? 1.25 : guests > 150 ? 1.1 : 1.0;

      var stayMin = Math.round(rooms * estState.nights * rates[0]);
      var stayMax = Math.round(rooms * estState.nights * rates[1]);
      var decorMin = Math.round(dBase[0] * nightFactor * guestFactor);
      var decorMax = Math.round(dBase[1] * nightFactor * guestFactor);
      var totalMin = stayMin + decorMin;
      var totalMax = stayMax + decorMax;

      var plan = "Silver Plan";
      if (estState.tier === "Luxury 5-Star" || guests >= 240) plan = "Platinum Plan";
      else if (estState.tier === "Premium 4-Star" || guests >= 120) plan = "Gold Plan";

      var airport = estState.region === "North Goa" ? "Mopa Intl Airport (GOX)" : "Dabolim Airport (GOI)";

      document.getElementById("est-guests-val").textContent = guests + " Guests";
      document.getElementById("est-rooms").textContent = rooms + " Rooms";
      document.getElementById("est-stay").textContent = "₹" + stayMin + "L – ₹" + stayMax + "L";
      document.getElementById("est-decor").textContent = "₹" + decorMin + "L – ₹" + decorMax + "L";
      document.getElementById("est-total").textContent = "₹" + totalMin + "L – ₹" + totalMax + "L";
      document.getElementById("est-plan").textContent = plan;
      document.getElementById("est-airport").textContent = airport;

      var cta = document.getElementById("est-cta");
      if (cta) {
        cta.textContent = "Lock Custom Quote for " + plan + " →";
        cta.setAttribute("href", "contact.html?plan=" + encodeURIComponent(plan));
      }
    }

    estGuests.addEventListener("input", function () {
      estState.guests = Number(estGuests.value) || 150;
      updateEstimate();
    });
    document.querySelectorAll("[data-est-nights]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        estState.nights = Number(btn.getAttribute("data-est-nights")) === 3 ? 3 : 2;
        document.querySelectorAll("[data-est-nights]").forEach(function (b) { b.classList.toggle("active", b === btn); });
        updateEstimate();
      });
    });
    document.querySelectorAll("[data-est-tier]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        estState.tier = btn.getAttribute("data-est-tier") || "Premium 4-Star";
        document.querySelectorAll("[data-est-tier]").forEach(function (b) { b.classList.toggle("active", b === btn); });
        updateEstimate();
      });
    });
    document.querySelectorAll("[data-est-region]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        estState.region = btn.getAttribute("data-est-region") || "North Goa";
        document.querySelectorAll("[data-est-region]").forEach(function (b) { b.classList.toggle("active", b === btn); });
        updateEstimate();
      });
    });
    updateEstimate();
  }

  // 8. Consultation Form Validation & Pre-selection (?plan=...)
  var planQuery = new URLSearchParams(window.location.search).get("plan");
  document.querySelectorAll("[data-consult-wrapper]").forEach(function (wrapper) {
    var form = wrapper.querySelector("[data-consult-form]");
    var successBox = wrapper.querySelector("[data-consult-success]");
    var summaryEl = wrapper.querySelector("[data-success-summary]");
    var waBtn = wrapper.querySelector("[data-whatsapp-handoff]");
    var resetBtn = wrapper.querySelector("[data-reset-form]");
    if (!form) return;

    if (planQuery) {
      var serviceSel = form.querySelector('select[name="service"]');
      if (serviceSel) {
        var matched = false;
        for (var i = 0; i < serviceSel.options.length; i++) {
          if (serviceSel.options[i].value.toLowerCase().indexOf(planQuery.toLowerCase()) !== -1) {
            serviceSel.selectedIndex = i;
            matched = true;
            break;
          }
        }
        if (!matched) {
          var opt = document.createElement("option");
          opt.value = planQuery;
          opt.textContent = planQuery;
          serviceSel.appendChild(opt);
          serviceSel.value = planQuery;
        }
      }
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var fullName = (form.elements.fullName.value || "").trim();
      var phone = (form.elements.phone.value || "").trim();
      var email = (form.elements.email.value || "").trim();
      var eventMonth = (form.elements.eventMonth.value || "").trim();
      var region = form.elements.region.value;
      var service = form.elements.service.value;

      var errors = {};
      if (fullName.length < 2) errors.fullName = "Please enter your full name.";
      var digits = phone.replace(/\D/g, "");
      if (digits.length < 10 || digits.length > 14) errors.phone = "Enter a valid 10-digit WhatsApp or phone number.";
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Please enter a valid email address.";
      if (!eventMonth) errors.eventMonth = "Select your preferred wedding month.";

      form.querySelectorAll("[data-error-for]").forEach(function (el) {
        var key = el.getAttribute("data-error-for");
        el.textContent = errors[key] || "";
      });

      if (Object.keys(errors).length > 0) return;

      var msg = "Hi WeddingzStars, I am " + fullName + " (" + phone + "). Planning a Goa wedding in " + region + " around " + eventMonth + " — interested in " + service + ".";
      if (summaryEl) {
        summaryEl.textContent = "Thank you, " + fullName + ". Your " + region + " wedding brief for " + eventMonth + " (" + service + ") is ready. Tap below to send directly to our Mapusa planners on WhatsApp.";
      }
      if (waBtn) {
        waBtn.setAttribute("href", "https://wa.me/917666679004?text=" + encodeURIComponent(msg));
      }
      form.setAttribute("hidden", "");
      if (successBox) successBox.removeAttribute("hidden");
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        form.reset();
        form.removeAttribute("hidden");
        if (successBox) successBox.setAttribute("hidden", "");
      });
    }
  });
})();

// Floating WhatsApp Button (shows on all 5 pages)
  var waLink = document.createElement("a");
  waLink.href = "https://wa.me/917666679004?text=Hi%20WeddingzStars%2C%20I%27d%20like%20to%20plan%20a%20wedding%20in%20Goa.";
  waLink.target = "_blank";
  waLink.rel = "noopener";
  waLink.setAttribute("aria-label", "Chat with WeddingzStars on WhatsApp");
  waLink.textContent = "WhatsApp Us";
  waLink.style.cssText = "position:fixed;bottom:20px;right:20px;z-index:90;background:#1E8E4E;color:#FFFFFF;padding:12px 18px;border-radius:999px;font-weight:600;font-size:14px;text-decoration:none;box-shadow:0 6px 20px rgba(0,0,0,0.22);";
  document.body.appendChild(waLink);
