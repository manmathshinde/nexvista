(function () {
  "use strict";

  var body = document.body;
  var menuButton = document.querySelector(".nav-toggle");
  var nav = document.getElementById("primary-nav");
  var dropdownButtons = Array.prototype.slice.call(
    document.querySelectorAll(".dropdown-toggle")
  );

  if (!menuButton || !nav) return;

  function setMenu(open) {
    body.classList.toggle("menu-open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  function setDropdown(button, open) {
    var target = document.getElementById(button.getAttribute("aria-controls"));
    if (!target) return;
    button.setAttribute("aria-expanded", String(open));
    target.classList.toggle("is-open", open);
    var parent = button.closest(".has-dropdown");
    if (parent) parent.classList.toggle("is-open", open);
  }

  function closeAllDropdowns() {
    dropdownButtons.forEach(function (button) {
      setDropdown(button, false);
    });
  }

  menuButton.addEventListener("click", function () {
    setMenu(!body.classList.contains("menu-open"));
  });

  dropdownButtons.forEach(function (button) {
    button.addEventListener("click", function (event) {
      event.stopPropagation();
      var willOpen = button.getAttribute("aria-expanded") !== "true";
      closeAllDropdowns();
      setDropdown(button, willOpen);
    });
  });

  document.addEventListener("click", function (event) {
    if (!nav.contains(event.target) && !menuButton.contains(event.target)) {
      closeAllDropdowns();
      if (body.classList.contains("menu-open")) setMenu(false);
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    closeAllDropdowns();
    if (body.classList.contains("menu-open")) {
      setMenu(false);
      menuButton.focus();
    }
  });

  nav.addEventListener("click", function (event) {
    if (event.target.closest("a")) {
      closeAllDropdowns();
      if (body.classList.contains("menu-open")) setMenu(false);
    }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 900 && body.classList.contains("menu-open")) {
      setMenu(false);
    }
  });
})();
