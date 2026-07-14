/* ==========================================================================
   NexTour — site glue (public pages)
   - External-service redirect config (click2pays.com)
   - Homestay card image sliders (Swiper)
   - Inline availability calendar (daterangepicker) on homestay details
   ========================================================================== */
(function ($) {
  "use strict";

  /* --- External services redirect targets (PRD: all go to existing portal) ---
     Deep-link paths are an open item; default everything to the portal root.
     Update per-service paths here once the client confirms them. */
  window.NEXTOUR_REDIRECTS = {
    base: "https://click2pays.com",
    services: {
      flight: "/",
      hotel: "/",
      bus: "/",
      cruise: "/",
      visa: "/",
      insurance: "/",
      "airport-transfer": "/",
      "car-rental": "/"
    }
  };

  // Wire any element with data-nx-redirect="<service>" to the portal.
  function resolveRedirect(service) {
    var cfg = window.NEXTOUR_REDIRECTS;
    var path = (cfg.services && cfg.services[service]) || "/";
    return cfg.base.replace(/\/$/, "") + path;
  }
  $(document).on("click", "[data-nx-redirect]", function (e) {
    var svc = $(this).attr("data-nx-redirect");
    var url = resolveRedirect(svc);
    if (this.tagName === "A") { this.setAttribute("href", url); return; }
    e.preventDefault();
    window.open(url, "_blank", "noopener");
  });
  // Also set hrefs on anchors up front so hover/preview shows the real URL.
  $("a[data-nx-redirect]").each(function () {
    this.setAttribute("href", resolveRedirect($(this).attr("data-nx-redirect")));
    this.setAttribute("target", "_blank");
    this.setAttribute("rel", "noopener");
  });

  $(function () {
    /* --- Auto-highlight the active main-nav item by current filename --- */
    var current = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    $(".tp-main-menu nav > ul > li").each(function () {
      var $li = $(this);
      $li.find("a").each(function () {
        var href = ($(this).attr("href") || "").split("/").pop().toLowerCase();
        if (href && href === current) { $li.addClass("active"); }
      });
    });

    /* --- Homestay listing card image sliders --- */
    if (typeof Swiper !== "undefined") {
      document.querySelectorAll(".nx-hs-slider").forEach(function (el) {
        /* eslint-disable no-new */
        new Swiper(el, {
          slidesPerView: 1,
          loop: true,
          pagination: { el: el.querySelector(".swiper-pagination"), clickable: true },
          navigation: {
            prevEl: el.querySelector(".nx-hs-prev"),
            nextEl: el.querySelector(".nx-hs-next")
          }
        });
      });
    }

    /* --- Availability calendar (check-in / check-out range) --- */
    if ($.fn && $.fn.daterangepicker) {
      $(".nx-hs-calendar-input").each(function () {
        $(this).daterangepicker({
          autoApply: true,
          minDate: moment(),
          opens: "center",
          locale: { format: "MMM DD, YYYY" }
        });
      });
    }
  });
})(jQuery);
