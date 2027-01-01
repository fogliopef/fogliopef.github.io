(function () {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("/sw.js");
  }
  var chiave = "fogliopef-installa-chiuso";
  var banner = document.getElementById("installa-app");
  if (!banner) return;
  var chiuso = false;
  try { chiuso = localStorage.getItem(chiave) === "1"; } catch (e) {}
  var evento = null;
  window.addEventListener("beforeinstallprompt", function (e) {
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
    try { localStorage.setItem(chiave, "1"); } catch (e) {}
  });
})();
