/* ==========================================================================
   NexTour — dashboard shell behavior (admin / vendor / customer)
   Sidebar off-canvas toggle, active link, counters. Vanilla JS (no jQuery
   dependency required, though jQuery is present on these pages too).
   ========================================================================== */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var sidebar = document.querySelector(".nx-sidebar");
    var toggle = document.querySelector(".nx-sidebar-toggle");
    var overlay = document.querySelector(".nx-sidebar-overlay");

    function openSidebar() {
      if (sidebar) sidebar.classList.add("open");
      if (overlay) overlay.classList.add("show");
    }
    function closeSidebar() {
      if (sidebar) sidebar.classList.remove("open");
      if (overlay) overlay.classList.remove("show");
    }
    if (toggle) {
      toggle.addEventListener("click", function () {
        if (sidebar && sidebar.classList.contains("open")) closeSidebar();
        else openSidebar();
      });
    }
    if (overlay) overlay.addEventListener("click", closeSidebar);

    // Highlight the sidebar link matching the current file name.
    var current = location.pathname.split("/").pop() || "dashboard.html";
    document.querySelectorAll(".nx-sidebar-nav .nx-nav-item > a").forEach(function (a) {
      var href = (a.getAttribute("href") || "").split("/").pop();
      if (href === current) a.parentElement.classList.add("active");
    });

    // (Re)initialise PureCounter stat tiles if the library is present.
    if (typeof PureCounter !== "undefined") {
      /* eslint-disable no-new */
      new PureCounter();
    }

    // Availability calendar (vendor) — range picker on click.
    if (window.jQuery && jQuery.fn && jQuery.fn.daterangepicker) {
      jQuery(".nx-hs-calendar-input").each(function () {
        jQuery(this).daterangepicker({
          autoApply: true,
          minDate: moment(),
          opens: "center",
          locale: { format: "MMM DD, YYYY" }
        });
      });
    }

    // Simple image-upload preview for .nx-upload dropzones.
    document.querySelectorAll(".nx-upload").forEach(function (zone) {
      var input = zone.querySelector('input[type="file"]');
      var grid = zone.parentElement.querySelector(".nx-upload-grid");
      if (!input) return;
      zone.addEventListener("click", function () { input.click(); });
      input.addEventListener("change", function () {
        if (!grid) return;
        Array.prototype.forEach.call(input.files, function (file) {
          var reader = new FileReader();
          reader.onload = function (e) {
            var cell = document.createElement("div");
            cell.className = "nx-upload-thumb";
            cell.innerHTML = '<img src="' + e.target.result + '" alt=""><button type="button" class="nx-upload-remove">&times;</button>';
            grid.appendChild(cell);
          };
          reader.readAsDataURL(file);
        });
      });
    });
    document.addEventListener("click", function (e) {
      if (e.target && e.target.classList.contains("nx-upload-remove")) {
        e.target.closest(".nx-upload-thumb").remove();
      }
    });
  });
})();
