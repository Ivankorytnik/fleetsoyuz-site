(() => {
  "use strict";
  const get = id => document.getElementById(id);
  const form = get("demo-feedback");
  if (!form) return;
  const ids = ["last", "first", "middle", "phone", "company", "message"];
  const fields = ids.map(id => get("demo-" + id));
  const labels = ["Фамилия", "Имя", "Отчество", "Телефон", "Компания", "Задача"];
  const example = ["Примеров", "Иван", "Тестович", "000 000 00 00", "Демо Автопарк", "Хотим проверить ресурс комплекта шин на вымышленном городском маршруте."];
  let count = 0;
  get("demo-fill").addEventListener("click", () => {
    fields.forEach((f, i) => { f.value = example[i]; f.setCustomValidity(""); });
    get("demo-feedback-status").textContent = "";
  });
  fields.forEach(f => f.addEventListener("input", () => f.setCustomValidity("")));
  form.addEventListener("submit", event => {
    event.preventDefault();
    const values = fields.map(f => f.value.trim());
    fields.forEach((f, i) => {
      const bad = f.required && !values[i];
      f.setCustomValidity(bad ? "Заполните это поле." : "");
    });
    if (!form.reportValidity()) return;
    const dl = get("demo-receipt-details");
    dl.replaceChildren();
    labels.forEach((label, i) => {
      const dt = document.createElement("dt"), dd = document.createElement("dd");
      dt.textContent = label;
      dd.textContent = values[i] || "Не указано";
      dl.append(dt, dd);
    });
    get("demo-receipt").hidden = false;
    get("demo-receipt").open = true;
    get("demo-feedback-status").textContent = "Тестовая заявка №" + (++count) + " принята в этой вкладке. На сервер ничего не отправлено.";
    form.reset();
  });
  get("demo-fields").disabled = false;
})();
