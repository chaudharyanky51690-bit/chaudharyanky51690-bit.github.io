/* Instagram + WhatsApp buttons on every page. Instagram username is set in the Admin panel (Settings tab). */
(function () {
  var DEFAULT_INSTAGRAM = "hairstyle.specialist"; /* shown until you change it in the Admin panel */
  var GRAD = "linear-gradient(45deg,#f09433 0%,#e6683c 25%,#dc2743 50%,#cc2366 75%,#bc1888 100%)";
  var IG = '<svg viewBox="0 0 24 24" width="__S__" height="__S__" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.4"/><circle cx="17.4" cy="6.6" r="1.1" fill="#fff" stroke="none"/></svg>';
  var WA = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11.5a8 8 0 0 1-11.9 7L4 20l1.5-4A8 8 0 1 1 20 11.5z"/><path d="M9.2 8.8c.3 2.2 2.4 4.3 4.7 4.8l1-1.1-1.6-.9-.7.5c-.9-.4-1.6-1.1-2-2l.5-.7-.9-1.6z" fill="#fff" stroke="none"/></svg>';

  var st = document.createElement("style");
  st.textContent =
    ".ig-float{position:fixed;right:16px;bottom:76px;width:52px;height:52px;border-radius:50%;background:" + GRAD + ";display:flex;align-items:center;justify-content:center;box-shadow:0 4px 14px rgba(0,0,0,.3);z-index:90}" +
    ".ig-btn{background:" + GRAD + ";display:inline-flex;align-items:center;justify-content:center;gap:10px;color:#fff}" +
    ".ig-btn:hover{background:" + GRAD + ";filter:brightness(.92)}" +
    ".social-cta{background:var(--plum,#2a1230);padding:44px 20px;text-align:center;color:#fff}" +
    ".social-cta h3{font:500 26px var(--display,Georgia,serif);margin-bottom:6px}" +
    ".social-cta p{color:#d9c4d6;margin-bottom:20px}" +
    ".social-cta .srow{display:flex;flex-direction:column;gap:12px;align-items:center}" +
    ".social-btn{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;max-width:320px;padding:13px 24px;border-radius:4px;color:#fff;font:600 16px var(--body,Arial,sans-serif);text-decoration:none}" +
    ".social-btn.wa{background:var(--wa,#1fa855)}" +
    ".social-btn.ig{background:" + GRAD + "}" +
    ".social-cta small{display:block;margin-top:16px;color:#d9c4d6}" +
    ".social-cta small a{color:#f3c9dd;text-decoration:underline}" +
    "@media(min-width:700px){.social-cta .srow{flex-direction:row;justify-content:center}.social-btn{width:auto}}";
  document.head.appendChild(st);

  function clean(v) {
    v = String(v || "").trim().replace(/^https?:\/\/(www\.)?instagram\.com\//i, "").replace(/^@/, "").split(/[/?#]/)[0];
    return /^[A-Za-z0-9._]{1,30}$/.test(v) ? v : "";
  }
  function waLink(d) {
    var s = (d && d.settings) || {};
    var n = s.whatsapp ? String(s.whatsapp).replace(/\D/g, "") : (window.WHATSAPP_NUMBER || "");
    var t = s.waText || window.WHATSAPP_TEXT || "";
    return "https://wa.me/" + n + "?text=" + encodeURIComponent(t);
  }

  function render(user, d) {
    ["igFloat", "igHero", "socialCta"].forEach(function (id) { var o = document.getElementById(id); if (o) o.remove(); });
    user = clean(user);
    var chat = "https://ig.me/m/" + user, prof = "https://instagram.com/" + user;

    if (user) {
      var f = document.createElement("a");
      f.id = "igFloat"; f.className = "ig-float"; f.href = chat; f.target = "_blank"; f.rel = "noopener";
      f.setAttribute("aria-label", "Chat on Instagram");
      f.innerHTML = IG.replace(/__S__/g, "28");
      document.body.appendChild(f);

      var row = document.querySelector(".cta-row");
      if (row) {
        var h = document.createElement("a");
        h.id = "igHero"; h.className = "btn ig-btn"; h.href = chat; h.target = "_blank"; h.rel = "noopener";
        h.innerHTML = IG.replace(/__S__/g, "20") + "<span>Chat on Instagram</span>";
        row.appendChild(h);
      }
    }

    var ft = document.querySelector(".footer");
    if (ft) {
      var b = document.createElement("div");
      b.id = "socialCta"; b.className = "social-cta";
      b.innerHTML = '<h3>Ready for Your New Look?</h3><p>Message us and we will confirm your slot.</p><div class="srow">' +
        '<a class="social-btn wa" href="' + waLink(d) + '" target="_blank" rel="noopener">' + WA + '<span>Chat on WhatsApp</span></a>' +
        (user ? '<a class="social-btn ig" href="' + chat + '" target="_blank" rel="noopener">' + IG.replace(/__S__/g, "22") + '<span>Chat on Instagram</span></a>' : '') +
        '</div>' + (user ? '<small>Follow <a href="' + prof + '" target="_blank" rel="noopener">@' + user + '</a> for our latest work</small>' : '');
      ft.parentNode.insertBefore(b, ft);
    }
  }

  function user(d) { var u = d && d.settings && d.settings.instagram; return u === undefined ? DEFAULT_INSTAGRAM : u; }

  render(DEFAULT_INSTAGRAM, null);
  try {
    var c = localStorage.getItem("riya_site");
    if (c) { var d0 = JSON.parse(c); render(user(d0), d0); }
  } catch (e) {}
  if (window.db) {
    db.collection("site").doc("content").get().then(function (doc) {
      if (doc.exists) { var d = doc.data(); render(user(d), d); }
    }).catch(function () {});
  }
})();
