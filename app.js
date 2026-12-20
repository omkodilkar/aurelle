/* Aurelle — interactions. Hover states live in CSS; JS handles
   menu, reveal-on-scroll (opacity only) and the bag drawer. */

(function () {
  "use strict";

  /* ----- bag drawer (injected once per page) ----- */
  var bagItems = [];
  var drawerTrigger = null;
  try {
    var savedBag = JSON.parse(window.localStorage.getItem("aurelle-bag") || "[]");
    if (Array.isArray(savedBag)) bagItems = savedBag;
  } catch (error) { /* The bag still works when storage is unavailable. */ }

  function saveBag() {
    try { window.localStorage.setItem("aurelle-bag", JSON.stringify(bagItems)); }
    catch (error) { /* Keep the current bag in memory. */ }
  }

  function buildDrawer() {
    if (document.getElementById("cart-drawer")) return;

    var wrap = document.createElement("div");
    wrap.innerHTML =
      '<div class="drawer-backdrop" data-drawer-backdrop hidden></div>' +
      '<aside class="cart-drawer" id="cart-drawer" role="dialog" aria-modal="true" aria-label="Shopping bag" aria-hidden="true" hidden>' +
        '<div class="drawer-head">' +
          '<h2>Your bag</h2>' +
          '<button class="icon-btn" type="button" aria-label="Close bag" data-drawer-close>' +
            '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>' +
          '</button>' +
        '</div>' +
        '<div class="drawer-body" data-drawer-body></div>' +
        '<div class="drawer-foot" data-drawer-foot hidden>' +
          '<div class="drawer-total"><span>Subtotal</span><span data-drawer-total>£0</span></div>' +
          '<a class="btn btn-accent" href="index.html#contact">Arrange a fitting</a>' +
          '<p class="drawer-note">Made-to-order pieces ship in 3–4 weeks.</p>' +
        '</div>' +
      '</aside>';
    while (wrap.firstChild) document.body.appendChild(wrap.firstChild);
  }

  function renderDrawer() {
    var body = document.querySelector("[data-drawer-body]");
    var foot = document.querySelector("[data-drawer-foot]");
    var totalEl = document.querySelector("[data-drawer-total]");
    if (!body) return;

    if (!bagItems.length) {
      body.innerHTML =
        '<div class="empty-state empty-state-tight">' +
          '<p class="empty-title">Your bag is empty</p>' +
          '<p class="empty-note">Browse the collection to add a piece.</p>' +
          '<a class="btn btn-ghost" href="collection.html">Browse all pieces</a>' +
        '</div>';
      if (foot) foot.hidden = true;
      return;
    }

    body.innerHTML = "";
    bagItems.forEach(function (item, i) {
      var row = document.createElement("div");
      row.className = "bag-row";
      var main = document.createElement("span");
      main.className = "bag-row-main";
      var name = document.createElement("strong");
      name.textContent = item.name;
      main.appendChild(name);
      if (item.detail) {
        var detail = document.createElement("span");
        detail.className = "bag-row-spec";
        detail.textContent = item.detail;
        main.appendChild(detail);
      }
      var price = document.createElement("span");
      price.className = "bag-row-price";
      price.textContent = item.price;
      var remove = document.createElement("button");
      remove.className = "bag-remove";
      remove.type = "button";
      remove.dataset.remove = String(i);
      remove.setAttribute("aria-label", "Remove " + item.name);
      remove.textContent = "Remove";
      row.append(main, price, remove);
      body.appendChild(row);
    });

    var sum = bagItems.reduce(function (n, item) {
      return n + Number(String(item.price).replace(/[^0-9]/g, ""));
    }, 0);

    if (totalEl) totalEl.textContent = "£" + sum.toLocaleString("en-GB");
    if (foot) foot.hidden = false;
  }

  function openDrawer() {
    var drawer = document.getElementById("cart-drawer");
    var backdrop = document.querySelector("[data-drawer-backdrop]");
    if (!drawer) return;

    if (drawer.hidden) drawerTrigger = document.activeElement;
    renderDrawer();
    drawer.hidden = false;
    document.body.classList.add("bag-open");
    drawer.setAttribute("aria-hidden", "false");
    if (backdrop) backdrop.hidden = false;
    document.querySelectorAll(".bag-btn").forEach(function (b) {
      b.setAttribute("aria-expanded", "true");
    });
    var close = drawer.querySelector("[data-drawer-close]");
    if (close) close.focus();
  }

  function closeDrawer() {
    var drawer = document.getElementById("cart-drawer");
    var backdrop = document.querySelector("[data-drawer-backdrop]");
    if (!drawer || drawer.hidden) return;

    drawer.hidden = true;
    document.body.classList.remove("bag-open");
    drawer.setAttribute("aria-hidden", "true");
    if (backdrop) backdrop.hidden = true;
    document.querySelectorAll(".bag-btn").forEach(function (b) {
      b.setAttribute("aria-expanded", "false");
    });
    if (drawerTrigger && drawerTrigger.isConnected) drawerTrigger.focus();
    drawerTrigger = null;
  }

  buildDrawer();

  document.querySelectorAll(".bag-btn").forEach(function (btn) {
    btn.addEventListener("click", openDrawer);
  });

  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-drawer-close]") ||
        e.target.closest("[data-drawer-backdrop]")) {
      closeDrawer();
      return;
    }

    var remove = e.target.closest("[data-remove]");
    if (remove) {
      bagItems.splice(Number(remove.dataset.remove), 1);
      saveBag();
      updateCount();
      renderDrawer();
      var next = document.querySelector("[data-remove]") || document.querySelector("[data-drawer-close]");
      if (next) next.focus();
    }
  });

  document.addEventListener("keydown", function (e) {
    var drawer = document.getElementById("cart-drawer");
    if (!drawer || drawer.hidden) return;
    if (e.key === "Escape") {
      e.preventDefault();
      closeDrawer();
    } else if (e.key === "Tab") {
      var focusable = Array.prototype.slice.call(drawer.querySelectorAll("a[href], button:not([disabled]), input:not([disabled]), select:not([disabled])"))
        .filter(function (el) { return el.getClientRects().length > 0; });
      if (!focusable.length) return;
      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      if (e.shiftKey && (document.activeElement === first || !drawer.contains(document.activeElement))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (document.activeElement === last || !drawer.contains(document.activeElement))) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  function updateCount() {
    document.querySelectorAll("[data-cart-count]").forEach(function (el) {
      el.textContent = String(bagItems.length);
    });
  }

  window.aurelleAddToBag = function (item) {
    bagItems.push(item);
    saveBag();
    updateCount();
    openDrawer();
  };

  updateCount();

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

      status.textContent = "Preview only. Your request has not been sent.";
      form.reset();
    });
  }

  /* ----- collection search and category filters ----- */
  var filterBar = document.querySelector(".filter-bar");
  var grid = document.querySelector("[data-product-grid]");

  if (filterBar && grid) {
    var cards = Array.prototype.slice.call(grid.querySelectorAll(".product-card"));
    var countEl = document.querySelector("[data-result-count]");
    var emptyEl = document.querySelector("[data-empty-state]");
    var resetBtn = document.querySelector("[data-reset-filter]");
    var searchForm = document.querySelector(".collection-search");
    var searchInput = document.getElementById("collection-query");
    var params = new URLSearchParams(window.location.search);
    var category = params.get("category") || "all";
    var query = params.get("search") || "";
    var filterButtons = Array.prototype.slice.call(filterBar.querySelectorAll(".filter-btn"));
    if (!filterButtons.some(function (b) { return b.dataset.filter === category; })) category = "all";
    if (searchInput) searchInput.value = query;

    function applyFilter() {
      var shown = 0;
      var term = query.trim().toLowerCase();
      cards.forEach(function (card) {
        var match = (category === "all" || card.dataset.category === category) &&
          (!term || card.textContent.toLowerCase().indexOf(term) !== -1);
        card.classList.toggle("is-hidden", !match);
        if (match) shown++;
      });
      filterButtons.forEach(function (button) {
        var active = button.dataset.filter === category;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
      });
      if (countEl) countEl.textContent = "Showing " + shown + " of " + cards.length + " pieces";
      if (emptyEl) emptyEl.hidden = shown !== 0;
      grid.hidden = shown === 0;
    }

    filterBar.addEventListener("click", function (e) {
      var btn = e.target.closest(".filter-btn");
      if (!btn) return;
      category = btn.dataset.filter;
      applyFilter();
    });

    if (searchForm && searchInput) {
      searchForm.addEventListener("submit", function (e) {
        e.preventDefault();
        query = searchInput.value;
        applyFilter();
      });
      searchInput.addEventListener("input", function () {
        query = searchInput.value;
        applyFilter();
      });
      if (params.has("search")) searchInput.focus();
    }

    if (resetBtn) resetBtn.addEventListener("click", function () {
      category = "all";
      query = "";
      if (searchInput) searchInput.value = "";
      applyFilter();
      if (searchInput) searchInput.focus();
    });
    applyFilter();
  }

  /* ----- product details from the selected piece ----- */
  var productForm = document.querySelector("[data-buy-form]");
  var catalog = window.aurelleCatalog || [];
  var selectedId = new URLSearchParams(window.location.search).get("piece") || "signet-ruby-ring";
  var selectedPiece = catalog.find(function (piece) { return piece.id === selectedId; });

  if (productForm && !selectedPiece) {
    var article = document.querySelector(".pdp");
    article.classList.add("product-not-found");
    article.innerHTML = '<div class="empty-state"><h1>Piece not found</h1><p>Return to the collection to choose another piece.</p><a class="btn" href="collection.html">View collection</a></div>';
  } else if (productForm && selectedPiece && selectedPiece.id !== "signet-ruby-ring") {
    document.title = selectedPiece.name + " — Aurelle";
    document.querySelector(".crumbs [aria-current]").textContent = selectedPiece.name;
    document.querySelector(".pdp-info h1").textContent = selectedPiece.name;
    document.querySelector(".pdp-price").textContent = selectedPiece.price;
    document.querySelector(".pdp-desc").textContent = selectedPiece.description;
    var image = document.querySelector(".pdp-main img");
    image.src = selectedPiece.image.replace(/w=\d+/, "w=1000");
    image.alt = selectedPiece.alt;
    var thumbnails = document.querySelector(".pdp-thumbs");
    if (thumbnails) thumbnails.hidden = true;
    var specs = document.querySelector(".spec-list");
    specs.innerHTML = "";
    [["Material", selectedPiece.spec], ["Availability", "Made to order · 3–4 weeks"]].forEach(function (pair) {
      var row = document.createElement("div");
      var term = document.createElement("dt");
      var detail = document.createElement("dd");
      term.textContent = pair[0];
      detail.textContent = pair[1];
      row.append(term, detail);
      specs.appendChild(row);
    });
    var sizeField = productForm.querySelector(".field");
    var sizeLabel = sizeField.querySelector("label");
    var sizeSelect = sizeField.querySelector("select");
    if (selectedPiece.category !== "rings") {
      if (selectedPiece.category === "earrings") {
        sizeField.hidden = true;
        sizeSelect.value = "";
      } else {
        sizeLabel.textContent = "Length";
        var lengths = selectedPiece.category === "bracelets" ? ["17 cm", "19 cm", "21 cm"] : ["38 cm", "42 cm", "46 cm"];
        sizeSelect.innerHTML = "";
        lengths.forEach(function (length, i) {
          sizeSelect.add(new Option(length, length, false, i === 1));
        });
      }
    }
    productForm.querySelector("button[type=submit]").textContent = "Add to bag — " + selectedPiece.price;
  }

  /* ----- product gallery: swap main image ----- */
  var thumbs = document.querySelectorAll(".pdp-thumbs .thumb");
  var mainImg = document.querySelector(".pdp-main img");

  if (thumbs.length && mainImg) {
    thumbs.forEach(function (thumb) {
      thumb.addEventListener("click", function () {
        var img = thumb.querySelector("img");
        if (!img) return;

        mainImg.src = img.src.replace(/w=\d+/, "w=1000");
        mainImg.alt = img.alt;

        thumbs.forEach(function (t) {
          var active = t === thumb;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-pressed", String(active));
        });
      });
    });
  }

  /* ----- add to bag ----- */
  var buyForm = document.querySelector("[data-buy-form]");

  if (buyForm) {
    buyForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var status = buyForm.querySelector("[data-buy-status]");
      var size = buyForm.querySelector("#size").value;

      if (typeof window.aurelleAddToBag === "function") {
        window.aurelleAddToBag({
          name: selectedPiece ? selectedPiece.name : "Signet Ruby Ring",
          price: selectedPiece ? selectedPiece.price : "£1,480",
          detail: selectedPiece && selectedPiece.category === "earrings" ? "Pair" :
            (selectedPiece && selectedPiece.category !== "rings" ? "Length: " : "Ring size: ") + size
        });
      }

      if (status) {
        status.classList.remove("is-error");
        status.textContent = "Added to the bag — size " + size + ".";
      }
    });
  }

  /* ----- reveal: opacity fade only, no movement -----
     Scroll-position check instead of IntersectionObserver so the
     state is deterministic (works in background tabs too). */
  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  var pending = reveals.slice();
  var ticking = false;

  function revealVisible() {
    var vh = window.innerHeight || document.documentElement.clientHeight;

    pending = pending.filter(function (el) {
      if (el.classList.contains("is-visible")) return false;
      var rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.92 && rect.bottom > 0) {
        el.classList.add("is-visible");
        return false;
      }
      return true;
    });

    if (!pending.length) {
      window.removeEventListener("scroll", onMove);
      window.removeEventListener("resize", onMove);
    }
  }

  function onMove() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      ticking = false;
      revealVisible();
    });
  }

  if (pending.length && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.documentElement.classList.add("js-reveal");
    window.addEventListener("scroll", onMove, { passive: true });
    window.addEventListener("resize", onMove);
    revealVisible();
    window.addEventListener("load", revealVisible);
  }
})();
