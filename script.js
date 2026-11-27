/* =====================================================
   SETTINGS - default values (the Admin panel can override these)
   ===================================================== */
var WHATSAPP_NUMBER = "918824299670";
var WHATSAPP_TEXT   = "Hello Riya Hair Studio, I would like to book an appointment.";

var firebaseConfig = {
  apiKey: "AIzaSyB1qazOiqAJ7OCEwdR4WwnDvK0Vhulcyzk",
  authDomain: "riya-hair-studio-a00b0.firebaseapp.com",
  projectId: "riya-hair-studio-a00b0",
  storageBucket: "riya-hair-studio-a00b0.firebasestorage.app",
  messagingSenderId: "1045765573819",
  appId: "1:1045765573819:web:d1a5a5119849dfa3016d9e"
};

var DEFAULT_GALLERY = [
  { title: "Layered Styling", img: "" },
  { title: "Bridal Hairstyle", img: "" },
  { title: "Hair Colour", img: "" },
  { title: "Party Hairstyle", img: "" },
  { title: "Keratin Smoothing", img: "" },
  { title: "Kids Hairstyle", img: "" }
];
var DEFAULT_PRICES = [
  { name: "Hair Styling (Women)", price: "300" },
  { name: "Layer / Step Styling", price: "500" },
  { name: "Hair Colour", price: "1500" },
  { name: "Hair Spa", price: "800" },
  { name: "Party Hairstyle", price: "700" },
  { name: "Bridal Hairstyle", price: "2500" }
];

/* Text that the Admin panel can change: [key, page, CSS selector] */
var TEXT_FIELDS = [
  ["home_tag", "index", ".hero .tag"],
  ["home_title", "index", ".hero h1"],
  ["home_sub", "index", ".hero .sub"],
  ["home_btn1", "index", ".cta-row a.btn:not(.btn-ghost)"],
  ["home_btn2", "index", "#waHero"],
  ["home_gal_h", "index", ".section:not(.alt) h2"],
  ["home_gal_sub", "index", ".section:not(.alt) .section-sub"],
  ["home_why_h", "index", ".section.alt h2"],
  ["home_why_sub", "index", ".section.alt .section-sub"],
  ["home_f1_h", "index", ".section.alt .feature:nth-child(1) h4"],
  ["home_f1_p", "index", ".section.alt .feature:nth-child(1) p"],
  ["home_f2_h", "index", ".section.alt .feature:nth-child(2) h4"],
  ["home_f2_p", "index", ".section.alt .feature:nth-child(2) p"],
  ["home_f3_h", "index", ".section.alt .feature:nth-child(3) h4"],
  ["home_f3_p", "index", ".section.alt .feature:nth-child(3) p"],
  ["home_band_h", "index", ".band h2"],
  ["home_band_btn", "index", ".band .btn"],
  ["services_head_h", "services", ".page-head h1"],
  ["services_head_p", "services", ".page-head p"],
  ["services_price_h", "services", ".section.alt h2"],
  ["services_price_sub", "services", ".section.alt .section-sub"],
  ["services_price_btn", "services", ".section.alt .btn"],
  ["services_gal_h", "services", ".section:not(.alt) h2"],
  ["services_gal_sub", "services", ".section:not(.alt) .section-sub"],
  ["about_head_h", "about", ".page-head h1"],
  ["about_head_p", "about", ".page-head p"],
  ["about_p1", "about", ".prose p:nth-child(1)"],
  ["about_p2", "about", ".prose p:nth-child(2)"],
  ["about_p3", "about", ".prose p:nth-child(3)"],
  ["about_f1_h", "about", ".features .feature:nth-child(1) h4"],
  ["about_f1_p", "about", ".features .feature:nth-child(1) p"],
  ["about_f2_h", "about", ".features .feature:nth-child(2) h4"],
  ["about_f2_p", "about", ".features .feature:nth-child(2) p"],
  ["about_f3_h", "about", ".features .feature:nth-child(3) h4"],
  ["about_f3_p", "about", ".features .feature:nth-child(3) p"],
  ["about_band_h", "about", ".band h2"],
  ["about_band_btn", "about", ".band .btn"],
  ["book_head_h", "book", ".page-head h1"],
  ["book_head_p", "book", ".page-head p"],
  ["book_wa", "book", "#waBook"]
];

/* Sections the Admin panel can hide: [key, page, CSS selector] */
var HIDE_FIELDS = [
  ["hide_home_gallery", "index", ".section:not(.alt)"],
  ["hide_home_why", "index", ".section.alt"],
  ["hide_home_band", "index", ".band"],
  ["hide_services_gallery", "services", ".section:not(.alt)"],
  ["hide_about_features", "about", ".features"],
  ["hide_about_band", "about", ".band"],
  ["hide_wa_float", "all", "#waFloat"]
];

/* =====================================================
   DO NOT EDIT BELOW THIS LINE
   ===================================================== */
function $(id) { return document.getElementById(id); }
function esc(t) {
  var d = document.createElement("div");
  d.textContent = t == null ? "" : String(t);
  return d.innerHTML;
}

var PAGE = (location.pathname.split("/").pop() || "index.html").replace(".html", "") || "index";

function setWa() {
  var link = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(WHATSAPP_TEXT);
  ["waHero", "waBook", "waFloat", "waBand"].forEach(function (id) { if ($(id)) $(id).href = link; });
}
setWa();
if ($("year")) $("year").textContent = new Date().getFullYear();
if ($("fDate")) $("fDate").min = new Date().toISOString().split("T")[0];

/* Mobile menu */
if ($("menuBtn")) {
  $("menuBtn").addEventListener("click", function () {
    var open = $("navLinks").classList.toggle("open");
    $("menuBtn").setAttribute("aria-expanded", open);
  });
}

function renderGallery(items) {
  if (!$("galleryGrid")) return;
  if (!items || !items.length) items = DEFAULT_GALLERY;
  $("galleryGrid").innerHTML = items.map(function (it) {
    var pic = it.img
      ? '<img src="' + esc(it.img) + '" alt="' + esc(it.title) + '" loading="lazy">'
      : '<div class="ph">R</div>';
    return '<div class="card">' + pic + '<h4>' + esc(it.title) + '</h4></div>';
  }).join("");
}

function renderPrices(items) {
  if (!items || !items.length) items = DEFAULT_PRICES;
  if ($("priceList")) {
    $("priceList").innerHTML = items.map(function (it) {
      return '<div class="price-row"><span>' + esc(it.name) + '</span><b>&#8377;' + esc(it.price) + '</b></div>';
    }).join("");
  }
  if ($("serviceSelect")) {
    $("serviceSelect").innerHTML = '<option value="">Choose a service</option>' +
      items.map(function (it) {
        return '<option value="' + esc(it.name) + ' - Rs ' + esc(it.price) + '">' + esc(it.name) + ' - &#8377;' + esc(it.price) + '</option>';
      }).join("");
  }
}
renderGallery(DEFAULT_GALLERY);
renderPrices(DEFAULT_PRICES);

/* ---------- Content saved from the Admin panel ---------- */
function loadFont(name) {
  if (!name) return;
  var id = "gf-" + name.replace(/\s+/g, "-");
  if (document.getElementById(id)) return;
  var l = document.createElement("link");
  l.id = id;
  l.rel = "stylesheet";
  l.href = "https://fonts.googleapis.com/css2?family=" + encodeURIComponent(name).replace(/%20/g, "+") + ":wght@400;500;600;700&display=swap";
  document.head.appendChild(l);
}

function applySite(d) {
  if (!d) return;
  var t = d.texts || {}, s = d.settings || {};

  TEXT_FIELDS.forEach(function (f) {
    if (f[1] !== PAGE) return;
    var v = t[f[0]];
    if (!v) return;
    var el = document.querySelector(f[2]);
    if (el) el.textContent = v;
  });

  if (t.logo_first || t.logo_second) {
    var a = t.logo_first || "Riya", b = t.logo_second || "Hair Studio";
    document.querySelectorAll(".logo").forEach(function (el) {
      el.innerHTML = esc(a) + ' <span>' + esc(b) + '</span>';
    });
  }
  if (t.footer_name) {
    var fp = document.querySelector(".footer p");
    if (fp) {
      fp.innerHTML = '&copy; <span id="year"></span> ' + esc(t.footer_name) + '. All rights reserved.';
      $("year").textContent = new Date().getFullYear();
    }
  }

  if (d.prices && d.prices.length) renderPrices(d.prices);

  if (s.whatsapp) WHATSAPP_NUMBER = String(s.whatsapp).replace(/\D/g, "");
  if (s.waText) WHATSAPP_TEXT = s.waText;
  setWa();

  var root = document.documentElement.style;
  var c = s.colors || {};
  var cmap = { plum: "--plum", plum2: "--plum-2", gold: "--gold", rose: "--rose", roseDark: "--rose-dark", orchid: "--orchid" };
  Object.keys(cmap).forEach(function (k) { if (c[k]) root.setProperty(cmap[k], c[k]); });

  var fo = s.fonts || {};
  if (fo.heading) { loadFont(fo.heading); root.setProperty("--display", '"' + fo.heading + '", Georgia, serif'); }
  if (fo.body) { loadFont(fo.body); root.setProperty("--body", '"' + fo.body + '", Arial, sans-serif'); }

  var h = s.hidden || {};
  HIDE_FIELDS.forEach(function (f) {
    if (!h[f[0]]) return;
    if (f[1] !== "all" && f[1] !== PAGE) return;
    var el = document.querySelector(f[2]);
    if (el) el.style.display = "none";
  });
}

// Show the last saved version instantly, then refresh it from Firebase
try {
  var cached = localStorage.getItem("riya_site");
  if (cached) applySite(JSON.parse(cached));
} catch (e) {}

/* Firebase */
var fbReady = firebaseConfig.apiKey.indexOf("PASTE") !== 0 && window.firebase;
var auth = null, db = null;
if (fbReady) {
  firebase.initializeApp(firebaseConfig);
  auth = firebase.auth();
  db = firebase.firestore();

  db.collection("site").doc("content").get().then(function (doc) {
    if (doc.exists) {
      var d = doc.data();
      try { localStorage.setItem("riya_site", JSON.stringify(d)); } catch (e) {}
      applySite(d);
    }
  }).catch(function () {});

  if ($("galleryGrid")) {
    db.collection("gallery").orderBy("order").get().then(function (snap) {
      var items = [];
      snap.forEach(function (x) { items.push(x.data()); });
      if (items.length) renderGallery(PAGE === "index" ? items.slice(0, 6) : items);
    }).catch(function () {});
  }

  auth.onAuthStateChanged(function (user) {
    $("authBtn").textContent = user ? "Logout" : "Login";
    if (user && $("fEmail")) $("fEmail").value = user.email || "";
  });
  // Result of Google login when the browser used the redirect method
  auth.getRedirectResult().catch(function (err) {
    showAuthError(err);
    modal.classList.add("open");
  });
}

/* Login / Sign up popup */
var isSignup = false;
var modal = $("authModal");
var authMsg = $("authMsg");

function friendlyError(err) {
  var c = err && err.code;
  if (c === "auth/invalid-email") return "This email address is not valid.";
  if (c === "auth/email-already-in-use") return "This email already has an account. Please Login.";
  if (c === "auth/weak-password") return "Password must be at least 6 characters.";
  if (c === "auth/user-not-found" || c === "auth/wrong-password" || c === "auth/invalid-credential" || c === "auth/invalid-login-credentials")
    return "Wrong email or password. New here? Tap Sign Up.";
  if (c === "auth/too-many-requests") return "Too many tries. Please wait a few minutes.";
  if (c === "auth/network-request-failed") return "No internet connection. Please try again.";
  if (c === "auth/unauthorized-domain") return "This website address is not allowed in Firebase yet (Authorized domains).";
  if (c === "auth/operation-not-allowed") return "This login method is not enabled in Firebase.";
  if (c === "auth/popup-closed-by-user" || c === "auth/cancelled-popup-request") return "Login window was closed.";
  return "Problem: " + ((err && err.message) || "unknown error");
}
function showAuthError(err) {
  authMsg.textContent = friendlyError(err);
  authMsg.className = "form-msg error";
}

function setMode(signup) {
  isSignup = signup;
  $("authTitle").textContent = signup ? "Create Account" : "Login";
  $("authSubmit").textContent = signup ? "Sign Up" : "Login";
  $("authSwitchText").textContent = signup ? "Already have an account?" : "New here?";
  $("authSwitch").textContent = signup ? "Login" : "Sign Up";
  authMsg.textContent = "";
}

/* "Continue with Google" button (added by script, no HTML change needed) */
var gBtn = document.createElement("button");
gBtn.type = "button";
gBtn.className = "btn btn-full";
gBtn.id = "googleBtn";
gBtn.textContent = "Continue with Google";
gBtn.style.cssText = "background:#fff;color:#2a1a2e;border:1.5px solid #d9bfd4;";
authMsg.parentNode.insertBefore(gBtn, authMsg.previousElementSibling);

gBtn.addEventListener("click", function () {
  if (!fbReady) { alert("Login is not available yet."); return; }
  authMsg.textContent = "";
  authMsg.className = "form-msg";
  var provider = new firebase.auth.GoogleAuthProvider();
  auth.signInWithPopup(provider).then(function () {
    modal.classList.remove("open");
  }).catch(function (err) {
    if (err.code === "auth/popup-blocked" || err.code === "auth/operation-not-supported-in-this-environment") {
      auth.signInWithRedirect(provider);
    } else {
      showAuthError(err);
    }
  });
});

$("authBtn").addEventListener("click", function () {
  if (!fbReady) { alert("Login is not available yet."); return; }
  if (auth.currentUser) { auth.signOut(); return; }
  setMode(false);
  modal.classList.add("open");
});
$("authClose").addEventListener("click", function () { modal.classList.remove("open"); });
$("authSwitch").addEventListener("click", function (e) { e.preventDefault(); setMode(!isSignup); });
$("authSubmit").addEventListener("click", function () {
  var email = $("authEmail").value.trim();
  var pass = $("authPass").value;
  authMsg.className = "form-msg";
  if (!email || pass.length < 6) {
    authMsg.textContent = "Enter your email and a password of at least 6 characters.";
    authMsg.className = "form-msg error";
    return;
  }
  var job = isSignup ? auth.createUserWithEmailAndPassword(email, pass) : auth.signInWithEmailAndPassword(email, pass);
  job.then(function () {
    modal.classList.remove("open");
    $("authPass").value = "";
  }).catch(function (err) {
    showAuthError(err);
  });
});

/* Booking form -> Gmail (Web3Forms) */
var form = $("bookingForm");
if (form) {
  var formMsg = $("formMsg"), submitBtn = $("submitBtn");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    formMsg.textContent = "";
    formMsg.className = "form-msg";
    var data = {};
    new FormData(form).forEach(function (v, k) { data[k] = v; });
    fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(data)
    })
    .then(function (r) { return r.json(); })
    .then(function (res) {
      if (res.success) {
        formMsg.textContent = "Thank you! We received your booking and will confirm shortly.";
        formMsg.className = "form-msg success";
        form.reset();
      } else { throw new Error(res.message || "Error"); }
    })
    .catch(function () {
      formMsg.textContent = "Booking could not be sent. Please contact us on WhatsApp.";
      formMsg.className = "form-msg error";
    })
    .finally(function () {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Booking";
    });
  });
}
