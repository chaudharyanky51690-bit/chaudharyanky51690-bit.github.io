/* =====================================================
   SETTINGS - change only these
   ===================================================== */
var WHATSAPP_NUMBER = "918824299670";
var WHATSAPP_TEXT   = "Hello Riya Hair Studio, I would like to book an appointment.";

var firebaseConfig = {
  apiKey: "PASTE_API_KEY",
  authDomain: "PASTE_AUTH_DOMAIN",
  projectId: "PASTE_PROJECT_ID",
  appId: "PASTE_APP_ID"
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

/* =====================================================
   DO NOT EDIT BELOW THIS LINE
   ===================================================== */
function $(id) { return document.getElementById(id); }
function esc(t) {
  var d = document.createElement("div");
  d.textContent = t == null ? "" : String(t);
  return d.innerHTML;
}

var waLink = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(WHATSAPP_TEXT);
["waHero", "waBook", "waFloat", "waBand"].forEach(function (id) { if ($(id)) $(id).href = waLink; });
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

/* Firebase */
var fbReady = firebaseConfig.apiKey.indexOf("PASTE") !== 0 && window.firebase;
var auth = null, db = null;
if (fbReady) {
  firebase.initializeApp(firebaseConfig);
  auth = firebase.auth();
  db = firebase.firestore();
  db.collection("site").doc("content").get().then(function (doc) {
    if (doc.exists) { var d = doc.data(); renderGallery(d.gallery); renderPrices(d.prices); }
  }).catch(function () {});
  auth.onAuthStateChanged(function (user) {
    $("authBtn").textContent = user ? "Logout" : "Login";
    if (user && $("fEmail")) $("fEmail").value = user.email || "";
  });
}

/* Login / Sign up popup */
var isSignup = false;
var modal = $("authModal");
var authMsg = $("authMsg");
function setMode(signup) {
  isSignup = signup;
  $("authTitle").textContent = signup ? "Create Account" : "Login";
  $("authSubmit").textContent = signup ? "Sign Up" : "Login";
  $("authSwitchText").textContent = signup ? "Already have an account?" : "New here?";
  $("authSwitch").textContent = signup ? "Login" : "Sign Up";
  authMsg.textContent = "";
}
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
    authMsg.textContent = "Problem: " + err.message;
    authMsg.className = "form-msg error";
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
