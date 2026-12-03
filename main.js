/* Two behaviours: copy-email buttons, and the step-through trace on case-study pages. */
(function () {
  "use strict";

  document.querySelectorAll(".copy-email").forEach(function (btn) {
    var label = btn.textContent;
    btn.addEventListener("click", function () {
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(btn.getAttribute("data-email")).then(function () {
        btn.textContent = "Copied";
        setTimeout(function () { btn.textContent = label; }, 1600);
      });
    });
  });

  var trace = document.querySelector(".trace");
  if (!trace) return;
  var steps = Array.prototype.slice.call(trace.querySelectorAll(".trace-steps li"));
  var nodes = Array.prototype.slice.call(trace.querySelectorAll("rect[data-node]"));
  var controls = trace.querySelector(".trace-controls");
  var back = controls.querySelector("[data-dir='-1']");
  var next = controls.querySelector("[data-dir='1']");
  var count = controls.querySelector(".trace-count");
  var current = 0;

  function show(i) {
    current = Math.max(0, Math.min(steps.length - 1, i));
    steps.forEach(function (li, n) { li.hidden = n !== current; });
    var active = steps[current].getAttribute("data-nodes").split(" ");
    nodes.forEach(function (r) { r.classList.toggle("on", active.indexOf(r.getAttribute("data-node")) !== -1); });
    back.disabled = current === 0;
    next.disabled = current === steps.length - 1;
    count.textContent = "Step " + (current + 1) + " of " + steps.length;
  }

  trace.classList.add("is-live");
  controls.hidden = false;
  back.addEventListener("click", function () { show(current - 1); });
  next.addEventListener("click", function () { show(current + 1); });
  trace.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") show(current + 1);
    if (e.key === "ArrowLeft") show(current - 1);
  });
  show(0);
})();
