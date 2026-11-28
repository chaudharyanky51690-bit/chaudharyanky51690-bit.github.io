/* Instagram button + CTA. The username is set from the Admin panel (Settings tab). */
(function () {
  var DEFAULT_INSTAGRAM = "hairstyle.specialist"; /* shown until you change it in the Admin panel */
  var GRAD = "linear-gradient(45deg,#f09433 0%,#e6683c 25%,#dc2743 50%,#cc2366 75%,#bc1888 100%)";
  var ICON = '<svg viewBox="0 0 24 24" width="__S__" height="__S__" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.4"/><circle cx="17.4" cy="6.6" r="1.1" fill="#fff" stroke="none"/></svg>';

  var st = document.createElement("style");
  st.textContent =
    ".ig-float{position:fixed;right:16px;bottom:76px;width:52px;height:52px;border-radius:50%;background:" + GRAD + ";display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(0,0,0,.3);z-index:90}" +
    ".ig-cta{display:inline-flex;align-items:center;gap:10px;background:" + GRAD + ";color:#fff;font-weight:600;font-size:16px;padding:12px 24px;border-radius:50px;text-decoration:none;box-shadow:0 4px 14px rgba(220,39,67,.35)}" +
    ".ig-wrap{margin:6px 0 18px;text-align:center}" +
    ".ig-wrap small{display:block;margin-top:8px;color:#d9c4d6}" +
    ".ig-wrap small a{color:#f3c9dd;text-decoration:underline}";
  document.head.appendChild(st);

  function clean(v) {
    v = String(v || "").trim().replace(/^https?:\/\/(www\.)?instagram\.com\//i, "").replace(/^@/, "").split(/[/?#]/)[0];
    return /^[A-Za-z0-9._]{1,30}$/.test(v) ? v : "";
  }

  function render(user) {
    ["igFloat", "igWrap"].forEach(function (id) { var o = document.getElementById(id); if (o) o.remove(); });
    user = clean(user);
    if (!user) return;
    var chat = "https://ig.me/m/" + user, prof = "https://instagram.com/" + user;

    var f = document.createElement("a");
    f.id = "igFloat"; f.className = "ig-float"; f.href = chat; f.target = "_blank"; f.rel = "noopener";
    f.setAttribute("aria-label", "Chat on Instagram");
    f.innerHTML = ICON.replace(/__S__/g, "28");
    document.body.appendChild(f);

    var ft = document.querySelector(".footer");
    if (ft) {
      var w = document.createElement("div");
      w.id = "igWrap"; w.className = "ig-wrap";
      w.innerHTML = '<a class="ig-cta" href="' + chat + '" target="_blank" rel="noopener">' + ICON.replace(/__S__/g, "22") + '<span>Chat with us on Instagram</span></a>' +
        '<small>Follow <a href="' + prof + '" target="_blank" rel="noopener">@' + user + '</a> for our latest work</small>';
      var logo = ft.querySelector(".logo");
      if (logo && logo.nextSibling) ft.insertBefore(w, logo.nextSibling); else ft.insertBefore(w, ft.firstChild);
    }
  }

  function fromData(d) { return d && d.settings && d.settings.instagram; }

  render(DEFAULT_INSTAGRAM);
  try {
    var c = localStorage.getItem("riya_site");
    if (c) { var u = fromData(JSON.parse(c)); if (u !== undefined) render(u); }
  } catch (e) {}
  if (window.db) {
    db.collection("site").doc("content").get().then(function (doc) {
      if (doc.exists) { var u = fromData(doc.data()); if (u !== undefined) render(u); }
    }).catch(function () {});
  }
})();
