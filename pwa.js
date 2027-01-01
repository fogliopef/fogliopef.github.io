(function () {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/sw.js");
  }
  var chiave = "fogliopef-installa-chiuso";
  var trentaGiorni = 30 * 24 * 60 * 60 * 1000;
  var banner = document.getElementById("installa-app");
  if (!banner) return;
  function chiusoDiRecente() {
    try {
      var valore = localStorage.getItem(chiave);
      if (!valore) return false;
      var quando = Number(valore);
      if (!quando) return true;
      return Date.now() - quando < trentaGiorni;
    } catch (e) {
      return false;
    }
  }
  function ricordaChiusura() {
    try { localStorage.setItem(chiave, String(Date.now())); } catch (e) {}
  }
  var ua = navigator.userAgent || "";
  var ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var standalone = navigator.standalone === true || (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches);
  var chiuso = chiusoDiRecente();
  if (ios && !standalone && !chiuso) {
    banner.classList.add("senza-installa");
    var testoApp = document.getElementById("installa-testo-app");
    var testoIos = document.getElementById("installa-ios");
    var pulsante = document.getElementById("installa-app-btn");
    if (testoApp) testoApp.hidden = true;
    if (pulsante) pulsante.hidden = true;
    if (testoIos) testoIos.hidden = false;
    banner.hidden = false;
  }
  var evento = null;
  window.addEventListener("beforeinstallprompt", function (e) {
    if (ios) return;
    e.preventDefault();
    evento = e;
    if (!chiuso) banner.hidden = false;
  });
  var vai = document.getElementById("installa-app-btn");
  var chiudi = document.getElementById("installa-app-chiudi");
  if (vai) vai.addEventListener("click", function () {
    if (!evento) return;
    banner.hidden = true;
    evento.prompt();
    evento = null;
  });
  if (chiudi) chiudi.addEventListener("click", function () {
    banner.hidden = true;
    ricordaChiusura();
  });
})();
