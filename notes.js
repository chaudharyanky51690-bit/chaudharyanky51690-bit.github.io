/* Notes under the price list (editable from the Admin panel) */
(function () {
  var box = document.getElementById("priceNotes");
  if (!box) return;
  var DEFAULT_NOTES = [
    "Waiting charge: \u20B9100 per hour.",
    "Travel charge: \u20B91500."
  ];
  function render(list) {
    box.innerHTML = "";
    list.forEach(function (t) {
      if (!t) return;
      var li = document.createElement("li");
      li.textContent = t;
      box.appendChild(li);
    });
  }
  render(DEFAULT_NOTES);
  try {
    var c = localStorage.getItem("riya_site");
    if (c) { var d0 = JSON.parse(c); if (Array.isArray(d0.notes)) render(d0.notes); }
  } catch (e) {}
  if (window.db) {
    db.collection("site").doc("content").get().then(function (doc) {
      if (doc.exists) { var d = doc.data(); if (Array.isArray(d.notes)) render(d.notes); }
    }).catch(function () {});
  }
})();
