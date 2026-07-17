/* ==========================================================================
   NexTour dashboard glue
   - ApexCharts init (only if the container exists on the page)
   - Session: fill the profile chip from /api/auth/me, wire Log Out
   - Soft auth guard: bounce to sign-in ONLY when the API is reachable and
     says we're not logged in. If the API is offline the page still renders
     (static design preview stays usable).
   ========================================================================== */
window.NEXTOUR_API = window.NEXTOUR_API || "http://localhost:7500/api/auth";

(function () {
  "use strict";

  var BRAND = "#1781FE", SUCCESS = "#45B369", WARNING = "#FF9F29", DANGER = "#EF4A00", GRID = "#D1D5DB";

  var ROLE_LABELS = { admin: "Administrator", vendor: "Homestay Host", customer: "Traveller" };

  // sign-in.html lives at the NexTour root; admin/ and vendor/ pages are one level deep
  function signInUrl() {
    return /\/(admin|vendor)\//.test(location.pathname) ? "../sign-in.html" : "sign-in.html";
  }

  /* ------------------------------ charts ------------------------------ */
  function chart(id, opts) {
    var el = document.querySelector("#" + id);
    if (!el || typeof ApexCharts === "undefined") return;
    new ApexCharts(el, opts).render();
  }

  var baseLine = {
    chart: { height: 264, type: "area", toolbar: { show: false }, zoom: { enabled: false } },
    dataLabels: { enabled: false },
    stroke: { curve: "smooth", width: 3 },
    grid: { borderColor: GRID, strokeDashArray: 3 },
    legend: { show: false }
  };

  document.addEventListener("DOMContentLoaded", function () {
    // Admin — bookings trend
    chart("bookingsTrendChart", Object.assign({}, baseLine, {
      series: [{ name: "Bookings", data: [68, 84, 76, 102, 96, 128, 118, 142, 136, 158, 149, 172] }],
      colors: [BRAND],
      fill: { type: "gradient", gradient: { shadeIntensity: 1, opacityFrom: 0.35, opacityTo: 0.05, stops: [0, 90] } },
      xaxis: { categories: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"], axisBorder: { show: false } },
      yaxis: { labels: { style: { fontSize: "13px" } } }
    }));

    // Admin — revenue split
    chart("revenueDonutChart", {
      series: [52, 28, 20],
      chart: { height: 264, type: "donut" },
      labels: ["Packages", "Homestays", "Offers"],
      colors: [BRAND, SUCCESS, WARNING],
      stroke: { show: false },
      dataLabels: { enabled: false },
      legend: { position: "bottom", horizontalAlign: "center" }
    });

    // Vendor — occupancy
    chart("occupancyChart", {
      series: [{ name: "Occupied nights", data: [12, 16, 14, 20, 22, 19, 24, 26, 21, 25, 23, 28] }],
      chart: { height: 264, type: "bar", toolbar: { show: false } },
      colors: [BRAND],
      plotOptions: { bar: { borderRadius: 4, columnWidth: "45%" } },
      dataLabels: { enabled: false },
      grid: { borderColor: GRID, strokeDashArray: 3 },
      xaxis: { categories: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"], axisBorder: { show: false } }
    });

    wireSession();
  });

  /* ------------------------------ session ----------------------------- */
  function wireSession() {
    var logout = document.getElementById("nx-logout");
    if (logout) {
      logout.addEventListener("click", function (e) {
        e.preventDefault();
        fetch(window.NEXTOUR_API + "/sign-out", { method: "POST", credentials: "include" })
          .catch(function () { /* offline: still send them to sign-in */ })
          .then(function () { location.href = signInUrl(); });
      });
    }

    fetch(window.NEXTOUR_API + "/me", { credentials: "include" })
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (!d || !d.isLoggedIn) {
          // API reachable and says not authenticated → go sign in
          location.href = signInUrl();
          return;
        }
        var name = document.getElementById("nx-user-name");
        var role = document.getElementById("nx-user-role");
        if (name) name.textContent = ((d.user.firstName || "") + " " + (d.user.lastName || "")).trim();
        if (role) role.textContent = ROLE_LABELS[d.user.role] || "Traveller";
      })
      .catch(function () { /* API offline → leave the static preview alone */ });
  }
})();
