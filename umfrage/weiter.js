// Leitet auf die Umfrage weiter, die in links.js fuer diesen Kanal eingetragen ist.
(function () {
  var kanal = document.documentElement.getAttribute("data-kanal");
  var ziel = ((window.UMFRAGE_LINKS || {})[kanal] || "").trim();
  if (/^https:\/\//i.test(ziel)) {
    var link = document.getElementById("link");
    link.href = ziel;
    document.getElementById("weiter").hidden = false;
    location.replace(ziel);
  } else {
    document.getElementById("bald").hidden = false;
  }
})();
