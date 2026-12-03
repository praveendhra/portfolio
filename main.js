/* Rail progress: stages above the one in view are done, the one in view is active. */
(function () {
  "use strict";
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  var items = Array.prototype.slice.call(document.querySelectorAll(".rail li"));
  var stages = Array.prototype.slice.call(document.querySelectorAll(".stage"));
  if (!items.length || !("IntersectionObserver" in window)) return;

  function setActive(index) {
    items.forEach(function (li, i) {
      li.classList.toggle("done", i < index);
      li.classList.toggle("active", i === index);
      var a = li.querySelector("a");
      if (i === index) a.setAttribute("aria-current", "step");
      else a.removeAttribute("aria-current");
    });
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) setActive(stages.indexOf(entry.target));
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  stages.forEach(function (s) { observer.observe(s); });
})();
