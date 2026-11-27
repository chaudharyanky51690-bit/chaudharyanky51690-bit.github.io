/* =====================================================
   SETTINGS - change only these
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
