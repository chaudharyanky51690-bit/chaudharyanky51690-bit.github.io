/* =====================================================
   Riya Hair Studio - script.js (saare pages ke liye)
   SETTINGS - sirf yahi badalna hai
   ===================================================== */
var WHATSAPP_NUMBER = "918824299670";
var WHATSAPP_TEXT = "Hello Riya Hair Studio, mujhe appointment book karni hai.";

/* Firebase ki details - Firebase step mein yahan paste karenge */
var firebaseConfig = {
  apiKey: "PASTE_API_KEY",
  authDomain: "PASTE_AUTH_DOMAIN",
  projectId: "PASTE_PROJECT_ID",
  appId: "PASTE_APP_ID"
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
var DEFAULT_PRICES = [
  { name: "Haircut (Women)", price: "300" },
  { name: "Layer / Step Cut", price: "500" },
  { name: "Hair Colour", price: "1500" },
  { name: "Hair Spa", price: "800" },
  { name: "Party Hairstyle", price: "700" },
  { name: "Bridal Hairstyle", price: "2500" }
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

/* ---------- Floating WhatsApp + Login popup (khud judte hain) ---------- */
document.body.insertAdjacentHTML("beforeend",
  '<a href="' + waLink + '" target="_blank" rel="noopener" class="wa-float" aria-label="WhatsApp">WhatsApp</a>' +
  '<div id="authModal" class="modal"><div class="modal-box">' +
  '<button class="modal-close" id="authClose" aria-label="Band karein">&times;</button>' +
  '<h3 id="authTitle">Login Karein</h3>' +
  '<input type="email" id="authEmail" placeholder="Gmail / Email">' +
  '<input type="password" id="authPass" placeholder="Password (kam se kam 6 akshar)">' +
  '<button class="btn btn-full" id="authSubmit">Login</button>' +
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

function renderPrices(items) {
  if (!items || !items.length) { items = DEFAULT_PRICES; }
  if ($("priceList")) {
    $("priceList").innerHTML = items.map(function (it) {
      return '<div class="price-row"><span class="pn">' + esc(it.name) +
        '</span><span class="dots"></span><b>&#8377;' + esc(it.price) + '</b></div>';
    }).join("");
  }
  if ($("serviceSelect")) {
    $("serviceSelect").innerHTML = '<option value="">Service chunein</option>' +
      items.map(function (it) {
        return '<option value="' + esc(it.name) + ' - Rs ' + esc(it.price) + '">' +
          esc(it.name) + ' - &#8377;' + esc(it.price) + '</option>';
      }).join("");
  }
}

renderGallery(DEFAULT_GALLERY);
renderPrices(DEFAULT_PRICES);

/* ---------- Firebase ---------- */
var fbReady = typeof firebase !== "undefined" && firebaseConfig.apiKey.indexOf("PASTE") !== 0;
var auth = null, db = null;

if (fbReady) {
  firebase.initializeApp(firebaseConfig);
  auth = firebase.auth();
  db = firebase.firestore();

  db.collection("site").doc("content").get().then(function (doc) {
    if (doc.exists) {
      var d = doc.data();
      renderGallery(d.gallery);
      renderPrices(d.prices);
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
