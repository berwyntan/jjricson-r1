/* Mobile menu, gallery lightbox, and contact mailto fallback. */
(function () {
  var body = document.body;
  var toggle = document.querySelector(".nav-toggle");
  var panel = document.querySelector(".mobile-panel");
  var overlay = document.querySelector(".nav-overlay");
  var closeBtn = document.querySelector(".mobile-close");

  function setMenu(open) {
    body.classList.toggle("menu-open", open);
    if (toggle) toggle.setAttribute("aria-expanded", open ? "true" : "false");
    if (toggle) {
      toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    }
    if (panel) {
      if (open) panel.removeAttribute("hidden");
      else panel.setAttribute("hidden", "");
    }
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      setMenu(!body.classList.contains("menu-open"));
    });
  }
  if (overlay) overlay.addEventListener("click", function () { setMenu(false); });
  if (closeBtn) closeBtn.addEventListener("click", function () { setMenu(false); });

  document.querySelectorAll(".show-more").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var gallery = btn.parentElement.querySelector(".gallery");
      if (gallery) gallery.classList.remove("is-collapsed");
      btn.hidden = true;
    });
  });

  /* Lightbox */
  var lightbox = document.querySelector(".lightbox");
  var lightImg = lightbox && lightbox.querySelector("img");
  var lightCap = lightbox && lightbox.querySelector("figcaption");
  var tiles = Array.prototype.slice.call(document.querySelectorAll(".tile"));
  var index = 0;

  function show(i) {
    if (!tiles.length || !lightbox) return;
    index = (i + tiles.length) % tiles.length;
    var tile = tiles[index];
    var img = tile.querySelector("img");
    lightImg.src = img.getAttribute("src");
    lightImg.alt = img.alt;
    lightCap.textContent = tile.getAttribute("data-title") || img.alt;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function hide() {
    if (!lightbox) return;
    lightbox.hidden = true;
    lightImg.removeAttribute("src");
    document.body.style.overflow = "";
  }

  tiles.forEach(function (tile, i) {
    tile.addEventListener("click", function () { show(i); });
  });

  if (lightbox) {
    lightbox.querySelector(".lightbox-close").addEventListener("click", hide);
    lightbox.querySelector(".lightbox-prev").addEventListener("click", function () { show(index - 1); });
    lightbox.querySelector(".lightbox-next").addEventListener("click", function () { show(index + 1); });
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) hide();
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      if (lightbox && !lightbox.hidden) hide();
      if (body.classList.contains("menu-open")) setMenu(false);
    }
    if (lightbox && !lightbox.hidden && event.key === "ArrowRight") show(index + 1);
    if (lightbox && !lightbox.hidden && event.key === "ArrowLeft") show(index - 1);
  });

  /* Contact form.
     The Wix form posted to Wix's servers; the recipient address is not
     published on the site. Set data-email on the form (or CONTACT_EMAIL
     below) to turn the button into a mailto fallback. */
  var CONTACT_EMAIL = "";
  var form = document.querySelector(".contact-form");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var email = form.getAttribute("data-email") || CONTACT_EMAIL;
      var success = form.querySelector(".form-success");
      var data = new FormData(form);
      if (email) {
        var subject = data.get("subject") || "Website enquiry";
        var bodyText = [
          "Name: " + (data.get("name") || ""),
          "Email: " + (data.get("email") || ""),
          "",
          data.get("message") || ""
        ].join("\n");
        window.location.href =
          "mailto:" + email +
          "?subject=" + encodeURIComponent(subject) +
          "&body=" + encodeURIComponent(bodyText);
      }
      if (success) {
        success.hidden = false;
        success.textContent = email
          ? "Success! Message received."
          : "This form is not connected yet. Add a recipient address in contact.html (data-email) to send it by email.";
      }
    });
  }
})();
