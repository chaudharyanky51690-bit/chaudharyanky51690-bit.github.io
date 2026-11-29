/* =====================================================
   Riya Hair Studio - script.js (saare pages ke liye)
   SETTINGS - sirf yahi badalna hai
   ===================================================== */
var WHATSAPP_NUMBER = "918824299670";
var WHATSAPP_TEXT = "Hello Riya Hair Studio, mujhe appointment book karni hai.";

/* Instagram - Instagram link (username: hairstyle.specialist) */
var INSTAGRAM_URL = "https://www.instagram.com/hairstyle.specialist/";

/* Firebase ki details (project: riya-hair-studio) */
var firebaseConfig = {
  apiKey: "AIzaSyC4SgvSF74Vyc7dQ3p559-U6BMcnyqbYEo",
  authDomain: "riya-hair-studio-4a27f.firebaseapp.com",
  projectId: "riya-hair-studio-4a27f",
  storageBucket: "riya-hair-studio-4a27f.firebasestorage.app",
  messagingSenderId: "778042997541",
  appId: "1:778042997541:web:1103559315d847a5a1f8cc"
};

/* Jab tak admin panel se kuch na daalein, ye default dikhega */
var DEFAULT_GALLERY = [
  { title: "Layer Cut", img: "" },
  { title: "Bridal Hairstyle", img: "" },
  { title: "Hair Colour", img: "" },
  { title: "Party Hairstyle", img: "" },
  { title: "Keratin Smoothing", img: "" },
  { title: "Kids Haircut", img: "" }
];
/* Personal Booking: service, price, travel charge, waiting charge */
var DEFAULT_PERSONAL = [
  { name: "Bridal Hairstyle", price: "2000", travel: "0", waiting: "0" },
  { name: "Bridal Function Hairstyle", price: "1500", travel: "0", waiting: "0" },
  { name: "Party Hairstyle", price: "800", travel: "0", waiting: "0" },
  { name: "Waves Hairstyle", price: "700", travel: "0", waiting: "0" },
  { name: "Simple Hairstyle / Starting Price", price: "500", travel: "0", waiting: "0" }
];
/* Booking by Makeup Artist: service, price */
var DEFAULT_ARTIST = [
  { name: "Bridal Hairstyle", price: "2000" },
  { name: "Bridal Function Hairstyle", price: "1500" },
  { name: "Party Hairstyle", price: "800" },
  { name: "Waves Hairstyle", price: "700" },
  { name: "Simple Hairstyle / Starting Price", price: "500" }
];

/* =====================================================
   NEECHE KA CODE CHHUNA NAHI HAI
   ===================================================== */
function $(id) { return document.getElementById(id); }

function esc(t) {
  var d = document.createElement("div");
  d.textContent = t == null ? "" : String(t);
  return d.innerHTML;
}

/* ---------- WhatsApp links ---------- */
var waLink = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(WHATSAPP_TEXT);
document.querySelectorAll(".wa-link").forEach(function (a) { a.href = waLink; });
document.querySelectorAll(".ig-link").forEach(function (a) { a.href = INSTAGRAM_URL; });

/* ---------- Floating WhatsApp + Login popup (khud judte hain) ---------- */
document.body.insertAdjacentHTML("beforeend",
  '<a href="' + INSTAGRAM_URL + '" target="_blank" rel="noopener" class="ig-float ig-link" aria-label="Instagram">' +
  '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
  '<rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle>' +
  '<circle cx="17.5" cy="6.5" r="1" fill="#fff"></circle></svg></a>' +
  '<a href="' + waLink + '" target="_blank" rel="noopener" class="wa-float" aria-label="WhatsApp">WhatsApp</a>' +
  '<div id="authModal" class="modal"><div class="modal-box">' +
  '<button class="modal-close" id="authClose" aria-label="Band karein">&times;</button>' +
  '<h3 id="authTitle">Login Karein</h3>' +
  '<input type="email" id="authEmail" placeholder="Gmail / Email">' +
  '<input type="password" id="authPass" placeholder="Password (kam se kam 6 akshar)">' +
  '<button class="btn btn-full" id="authSubmit">Login</button>' +
  '<a href="#" id="authForgot" class="forgot">Password bhool gaye?</a>' +
  '<p class="switch-text"><span id="authSwitchText">Naya account banana hai?</span> ' +
  '<a href="#" id="authSwitch">Sign Up</a></p>' +
  '<p id="authMsg" class="form-msg"></p></div></div>'
);

/* ---------- Menu (phone) ---------- */
if ($("menuBtn")) {
  $("menuBtn").addEventListener("click", function () {
    $("navLinks").classList.toggle("open");
  });
}
if ($("year")) { $("year").textContent = new Date().getFullYear(); }
if ($("fDate")) { $("fDate").min = new Date().toISOString().split("T")[0]; }

/* ---------- Gallery aur Price list dikhana ---------- */
function renderGallery(items) {
  var box = $("galleryGrid");
  if (!box) return;
  if (!items || !items.length) { items = DEFAULT_GALLERY; }
  var limit = parseInt(box.getAttribute("data-limit"), 10);
  if (limit) { items = items.slice(0, limit); }
  box.innerHTML = items.map(function (it) {
    var pic = it.img
      ? '<img src="' + esc(it.img) + '" alt="' + esc(it.title) + '" loading="lazy">'
      : '<div class="ph">&#9986;</div>';
    return '<div class="card">' + pic + '<h4>' + esc(it.title) + '</h4></div>';
  }).join("");
}

function renderPrices(personal, artist) {
  if (!personal || !personal.length) { personal = DEFAULT_PERSONAL; }
  if (!artist || !artist.length) { artist = DEFAULT_ARTIST; }

  if ($("personalRows")) {
    $("personalRows").innerHTML = personal.map(function (it) {
      return '<div class="trow four"><span class="sv">' + esc(it.name) +
        '</span><span class="pr">&#8377;' + esc(it.price) +
        '</span><span class="ex">&#8377;' + esc(it.travel || 0) +
        '</span><span class="ex">&#8377;' + esc(it.waiting || 0) + '</span></div>';
    }).join("");
  }
  if ($("artistRows")) {
    $("artistRows").innerHTML = artist.map(function (it) {
      return '<div class="trow two"><span class="sv">' + esc(it.name) +
        '</span><span class="pr">&#8377;' + esc(it.price) + '</span></div>';
    }).join("");
  }
  if ($("serviceSelect")) {
    $("serviceSelect").innerHTML = '<option value="">Service chunein</option>' +
      '<optgroup label="Personal Booking">' +
      personal.map(function (it) {
        return '<option value="Personal - ' + esc(it.name) + ' - Rs ' + esc(it.price) + '">' +
          esc(it.name) + ' - &#8377;' + esc(it.price) + '</option>';
      }).join("") + '</optgroup>' +
      '<optgroup label="Makeup Artist Booking">' +
      artist.map(function (it) {
        return '<option value="Makeup Artist - ' + esc(it.name) + ' - Rs ' + esc(it.price) + '">' +
          esc(it.name) + ' - &#8377;' + esc(it.price) + '</option>';
      }).join("") + '</optgroup>';
  }
}

renderGallery(DEFAULT_GALLERY);
renderPrices(DEFAULT_PERSONAL, DEFAULT_ARTIST);

/* ---------- Firebase ---------- */
var fbReady = typeof firebase !== "undefined" && firebaseConfig.apiKey.indexOf("PASTE") !== 0;
var auth = null, db = null;

if (fbReady) {
  firebase.initializeApp(firebaseConfig);
  auth = firebase.auth();
  db = firebase.firestore();

  db.collection("gallery").orderBy("createdAt").get().then(function (snap) {
    var items = [];
    snap.forEach(function (d) { items.push(d.data()); });
    if (items.length) { renderGallery(items); }
  }).catch(function () {});

  db.collection("site").doc("prices").get().then(function (doc) {
    if (doc.exists) {
      var d = doc.data();
      renderPrices(d.personal, d.artist);
    }
  }).catch(function () {});

  auth.onAuthStateChanged(function (user) {
    if ($("authBtn")) { $("authBtn").textContent = user ? "Logout" : "Login"; }
    if (user && $("fEmail")) { $("fEmail").value = user.email || ""; }
  });
}

/* ---------- Login / Sign up ---------- */
var isSignup = false;
var modal = $("authModal");
var authMsg = $("authMsg");

function setMode(signup) {
  isSignup = signup;
  $("authTitle").textContent = signup ? "Naya Account Banayein" : "Login Karein";
  $("authSubmit").textContent = signup ? "Sign Up" : "Login";
  $("authSwitchText").textContent = signup ? "Pehle se account hai?" : "Naya account banana hai?";
  $("authSwitch").textContent = signup ? "Login" : "Sign Up";
  $("authForgot").style.display = signup ? "none" : "block";
  authMsg.textContent = "";
}

if ($("authBtn")) {
  $("authBtn").addEventListener("click", function () {
    if (!fbReady) { alert("Login abhi chalu nahi hai."); return; }
    if (auth.currentUser) { auth.signOut(); return; }
    setMode(false);
    modal.classList.add("open");
  });
}
$("authClose").addEventListener("click", function () { modal.classList.remove("open"); });
$("authSwitch").addEventListener("click", function (e) { e.preventDefault(); setMode(!isSignup); });

$("authForgot").addEventListener("click", function (e) {
  e.preventDefault();
  var em = $("authEmail").value.trim();
  authMsg.className = "form-msg";
  if (!em) { authMsg.textContent = "Pehle upar apni Gmail likhein, phir dobara dabayein."; authMsg.className = "form-msg error"; return; }
  if (!fbReady) { return; }
  auth.sendPasswordResetEmail(em).then(function () {
    authMsg.textContent = "Password reset ka link aapki Gmail par bhej diya. Spam bhi check karein.";
    authMsg.className = "form-msg success";
  }).catch(function (err) {
    authMsg.textContent = "Dikkat: " + err.message;
    authMsg.className = "form-msg error";
  });
});

$("authSubmit").addEventListener("click", function () {
  var email = $("authEmail").value.trim();
  var pass = $("authPass").value;
  authMsg.className = "form-msg";
  if (!email || pass.length < 6) {
    authMsg.textContent = "Email aur kam se kam 6 akshar ka password daalein.";
    authMsg.className = "form-msg error";
    return;
  }
  var job = isSignup
    ? auth.createUserWithEmailAndPassword(email, pass)
    : auth.signInWithEmailAndPassword(email, pass);
  job.then(function () {
    modal.classList.remove("open");
    $("authPass").value = "";
  }).catch(function (err) {
    authMsg.textContent = "Dikkat: " + err.message;
    authMsg.className = "form-msg error";
  });
});

/* ---------- Booking form -> Gmail ---------- */
var form = $("bookingForm");
if (form) {
  var formMsg = $("formMsg");
  var submitBtn = $("submitBtn");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    submitBtn.disabled = true;
    submitBtn.textContent = "Bhej rahe hain...";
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
        formMsg.textContent = "Dhanyavaad! Aapki booking mil gayi. Hum jaldi confirm karenge.";
        formMsg.className = "form-msg success";
        form.reset();
      } else {
        throw new Error(res.message || "Error");
      }
    })
    .catch(function () {
      formMsg.textContent = "Booking nahi ja saki. Kripya WhatsApp par contact karein.";
      formMsg.className = "form-msg error";
    })
    .finally(function () {
      submitBtn.disabled = false;
      submitBtn.textContent = "Booking Bhejein";
    });
  });
}
