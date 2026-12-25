(function () {
  var L = "bn";
  try { L = localStorage.getItem("mjlang") || "bn"; } catch (e) {}
  var els = [].slice.call(document.querySelectorAll("[data-en]"));
  els.forEach(function (e) { e.setAttribute("data-bn", e.textContent); });
  var btn = document.getElementById("lang");
  function set(l) {
    L = l;
    els.forEach(function (e) { e.textContent = e.getAttribute("data-" + l); });
    document.documentElement.lang = l;
    btn.textContent = l === "bn" ? "EN" : "বাং";
    try { localStorage.setItem("mjlang", l); } catch (e) {}
  }
  btn.onclick = function () { set(L === "bn" ? "en" : "bn"); };
  if (L === "en") set("en");
  var rv = [].slice.call(document.querySelectorAll(".rv"));
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("on"); io.unobserve(x.target); } });
    }, { threshold: 0.12 });
    rv.forEach(function (e) { io.observe(e); });
  } else {
    rv.forEach(function (e) { e.classList.add("on"); });
  }
})();
