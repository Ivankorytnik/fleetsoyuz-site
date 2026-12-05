(() => {
  "use strict";
  const dialog = document.getElementById("park-avenue");
  if (!dialog || typeof dialog.showModal !== "function") return;
  let trigger = null;
  document.querySelectorAll("[data-park-avenue]").forEach(button => {
    button.addEventListener("click", () => {
      if (!dialog.open) { trigger = button; dialog.showModal(); }
    });
  });
  dialog.querySelector(".park-profile-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => { if (trigger) trigger.focus(); });
})();
