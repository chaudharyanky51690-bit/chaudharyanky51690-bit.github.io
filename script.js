/* =====================================================
   Riya Hair Studio - script.js (saare pages ke liye)
   Text, rang, links, features sab admin panel se badalte hain.
   ===================================================== */

/* Firebase ki details (project: riya-hair-studio) */
var firebaseConfig = {
  apiKey: "AIzaSyC4SgvSF74Vyc7dQ3p559-U6BMcnyqbYEo",
  authDomain: "riya-hair-studio-4a27f.firebaseapp.com",
  projectId: "riya-hair-studio-4a27f",
  storageBucket: "riya-hair-studio-4a27f.firebasestorage.app",
  messagingSenderId: "778042997541",
  appId: "1:778042997541:web:1103559315d847a5a1f8cc"
};

/* ----- Default text (admin panel mein badalne se ye badal jaata hai) ----- */
var SITE_DEFAULTS = {
  "logo_main": "Riya",
  "logo_rest": "Hair Studio",
  "nav_home": "Home",
  "nav_services": "Services & Price",
  "nav_gallery": "Gallery",
  "nav_book": "Book Now",
  "nav_about": "About",
  "whatsapp_number": "918824299670",
  "whatsapp_text": "Hello Riya Hair Studio, mujhe appointment book karni hai.",
  "instagram_url": "https://www.instagram.com/hairstyle.specialist/",
  "footer_tagline": "Professional hair styling aur beauty services.",
  "footer_copy": "Riya Hair Studio. Saare adhikaar surakshit.",
  "color_gold": "#b8893b",
  "color_dark": "#1c1917",
  "hero_eyebrow": "Hair Style Specialist",
  "hero_title": "Aapka Perfect Look,\nHamari Expertise",
  "hero_sub": "Haircut, colour, bridal aur party hairstyles. Ek baar try karein, aap baar baar aayenge.",
  "hero_btn1": "Appointment Book Karein",
  "hero_btn2": "WhatsApp Par Baat Karein",
  "home_why_eyebrow": "Kyun Riya Hair Studio",
  "home_why_title": "Style Jo Aap Par Jachey",
  "home_gallery_eyebrow": "Hamara Kaam",
  "home_gallery_title": "Kuch Khaas Hairstyles",
  "home_gallery_btn": "Poori Gallery Dekhein",
  "banner_title": "Naya Look Try Karne Ko Taiyaar?",
  "banner_sub": "Abhi slot book karein, hum aapka intezaar kar rahe hain.",
  "banner_btn1": "Abhi Book Karein",
  "banner_btn2": "Price List Dekhein",
  "about_head_title": "Hamare Baare Mein",
  "about_head_sub": "Riya Hair Studio - Hair Style Specialist",
  "about_eyebrow": "Hum Kaun Hain",
  "about_title": "Aapke Har Khaas Mauke Ka Perfect Hairstyle",
  "about_p1": "Riya Hair Studio mein hum bridal, function, party aur roz ke hairstyles banate hain. Hamara maksad hai ki aap jab bhi shishe mein dekhein, to apne look par garv mahsoos karein.",
  "about_p2": "Aap seedhe hume book kar sakte hain, ya apne makeup artist ke saath booking karwa sakte hain. Price list saaf hai, koi chhupa hua charge nahi.",
  "about_feat_title": "Hamari Khaasiyat",
  "about_banner_title": "Chaliye, Aapka Look Banate Hain",
  "about_banner_sub": "Abhi appointment book karein.",
  "about_banner_btn1": "Abhi Book Karein",
  "about_banner_btn2": "Services & Price",
  "gallery_head_title": "Hamari Gallery",
  "gallery_head_sub": "Humare banaye hue hairstyles",
  "gallery_btn": "Aisa Look Book Karein",
  "services_head_title": "Services & Price",
  "services_head_sub": "Saaf aur seedhe rate. Sab price Indian rupees mein.",
  "personal_title": "Personal Booking",
  "artist_title": "Booking by Makeup Artist",
  "col_service": "Service",
  "col_price": "Price",
  "col_travel": "Travel Charge",
  "col_waiting": "Waiting Charge",
  "services_btn": "Book a Service",
  "book_head_title": "Appointment Book Karein",
  "book_head_sub": "Form bharein, hum aapko jaldi confirm karenge",
  "book_submit": "Booking Bhejein",
  "book_wa_btn": "WhatsApp Par Contact Karein"
};
var SITE_LISTS = {
  "features_home": [
    {
      "icon": "✂",
      "title": "Expert Styling",
      "text": "Aapke face aur hair type ke hisaab se sahi style."
    },
    {
      "icon": "✨",
      "title": "Premium Products",
      "text": "Aapke baalon ki safety ke liye acchi quality ke products."
    },
    {
      "icon": "📅",
      "title": "Easy Booking",
      "text": "Ghar baithe site ya WhatsApp se appointment lein."
    }
  ],
  "features_about": [
    {
      "icon": "💍",
      "title": "Bridal & Function",
      "text": "Shaadi aur function ke liye khaas hairstyles."
    },
    {
      "icon": "👑",
      "title": "Party & Waves",
      "text": "Party aur daily look ke liye stylish hairstyles."
    },
    {
      "icon": "📅",
      "title": "Aasan Booking",
      "text": "Site se ya WhatsApp se, jaise aapko theek lage."
    }
  ]
};
var SITE_SCHEMA = [
  {
    "title": "1. Poori Site ki Settings",
    "fields": [
      {
        "key": "logo_main",
        "label": "Logo - pehla shabd (sunehri)",
        "type": "text"
      },
      {
        "key": "logo_rest",
        "label": "Logo - baaki naam",
        "type": "text"
      },
      {
        "key": "whatsapp_number",
        "label": "WhatsApp number (91 ke saath, bina + ke)",
        "type": "text"
      },
      {
        "key": "whatsapp_text",
        "label": "WhatsApp ka pehla message",
        "type": "textarea"
      },
      {
        "key": "instagram_url",
        "label": "Instagram link",
        "type": "text"
      },
      {
        "key": "nav_home",
        "label": "Menu: Home",
        "type": "text"
      },
      {
        "key": "nav_services",
        "label": "Menu: Services & Price",
        "type": "text"
      },
      {
        "key": "nav_gallery",
        "label": "Menu: Gallery",
        "type": "text"
      },
      {
        "key": "nav_book",
        "label": "Menu: Book Now",
        "type": "text"
      },
      {
        "key": "nav_about",
        "label": "Menu: About",
        "type": "text"
      },
      {
        "key": "footer_tagline",
        "label": "Footer ki line",
        "type": "textarea"
      },
      {
        "key": "footer_copy",
        "label": "Footer copyright naam",
        "type": "text"
      },
      {
        "key": "color_gold",
        "label": "Mukhya rang (sunehri)",
        "type": "color"
      },
      {
        "key": "color_dark",
        "label": "Gehra rang (header/footer)",
        "type": "color"
      }
    ]
  },
  {
    "title": "2. Home Page",
    "fields": [
      {
        "key": "hero_eyebrow",
        "label": "Sabse upar chhota text",
        "type": "text"
      },
      {
        "key": "hero_title",
        "label": "Bada heading",
        "type": "textarea"
      },
      {
        "key": "hero_sub",
        "label": "Heading ke neeche ki line",
        "type": "textarea"
      },
      {
        "key": "hero_btn1",
        "label": "Pehla button",
        "type": "text"
      },
      {
        "key": "hero_btn2",
        "label": "WhatsApp button",
        "type": "text"
      },
      {
        "key": "home_why_eyebrow",
        "label": "'Kyun' section - chhota text",
        "type": "text"
      },
      {
        "key": "home_why_title",
        "label": "'Kyun' section - heading",
        "type": "text"
      },
      {
        "key": "home_gallery_eyebrow",
        "label": "Gallery section - chhota text",
        "type": "text"
      },
      {
        "key": "home_gallery_title",
        "label": "Gallery section - heading",
        "type": "text"
      },
      {
        "key": "home_gallery_btn",
        "label": "Gallery ka button",
        "type": "text"
      },
      {
        "key": "banner_title",
        "label": "Neeche wala banner - heading",
        "type": "text"
      },
      {
        "key": "banner_sub",
        "label": "Banner - line",
        "type": "textarea"
      },
      {
        "key": "banner_btn1",
        "label": "Banner - pehla button",
        "type": "text"
      },
      {
        "key": "banner_btn2",
        "label": "Banner - doosra button",
        "type": "text"
      }
    ],
    "lists": [
      {
        "key": "features_home",
        "label": "'Kyun' ke cards (add / edit / delete)",
        "fields": [
          {
            "key": "icon",
            "label": "Icon (emoji)"
          },
          {
            "key": "title",
            "label": "Title"
          },
          {
            "key": "text",
            "label": "Chhota text"
          }
        ]
      }
    ]
  },
  {
    "title": "3. Services & Price Page",
    "fields": [
      {
        "key": "services_head_title",
        "label": "Page ka heading",
        "type": "text"
      },
      {
        "key": "services_head_sub",
        "label": "Heading ke neeche ki line",
        "type": "textarea"
      },
      {
        "key": "personal_title",
        "label": "Pehli table ka naam",
        "type": "text"
      },
      {
        "key": "artist_title",
        "label": "Doosri table ka naam",
        "type": "text"
      },
      {
        "key": "col_service",
        "label": "Column: Service",
        "type": "text"
      },
      {
        "key": "col_price",
        "label": "Column: Price",
        "type": "text"
      },
      {
        "key": "col_travel",
        "label": "Column: Travel",
        "type": "text"
      },
      {
        "key": "col_waiting",
        "label": "Column: Waiting",
        "type": "text"
      },
      {
        "key": "services_btn",
        "label": "Neeche ka button",
        "type": "text"
      }
    ],
    "extra": "prices"
  },
  {
    "title": "4. Gallery Page",
    "fields": [
      {
        "key": "gallery_head_title",
        "label": "Page ka heading",
        "type": "text"
      },
      {
        "key": "gallery_head_sub",
        "label": "Heading ke neeche ki line",
        "type": "text"
      },
      {
        "key": "gallery_btn",
        "label": "Neeche ka button",
        "type": "text"
      }
    ],
    "extra": "gallery"
  },
  {
    "title": "5. Book Now Page",
    "fields": [
      {
        "key": "book_head_title",
        "label": "Page ka heading",
        "type": "text"
      },
      {
        "key": "book_head_sub",
        "label": "Heading ke neeche ki line",
        "type": "text"
      },
      {
        "key": "book_submit",
        "label": "Form ka button",
        "type": "text"
      },
      {
        "key": "book_wa_btn",
        "label": "WhatsApp button",
        "type": "text"
      }
    ]
  },
  {
    "title": "6. About Page",
    "fields": [
      {
        "key": "about_head_title",
        "label": "Page ka heading",
        "type": "text"
      },
      {
        "key": "about_head_sub",
        "label": "Heading ke neeche ki line",
        "type": "text"
      },
      {
        "key": "about_eyebrow",
        "label": "Chhota text",
        "type": "text"
      },
      {
        "key": "about_title",
        "label": "Section heading",
        "type": "text"
      },
      {
        "key": "about_p1",
        "label": "Pehla paragraph",
        "type": "textarea"
      },
      {
        "key": "about_p2",
        "label": "Doosra paragraph",
        "type": "textarea"
      },
      {
        "key": "about_feat_title",
        "label": "Khaasiyat section heading",
        "type": "text"
      },
      {
        "key": "about_banner_title",
        "label": "Banner heading",
        "type": "text"
      },
      {
        "key": "about_banner_sub",
        "label": "Banner line",
        "type": "text"
      },
      {
        "key": "about_banner_btn1",
        "label": "Banner pehla button",
        "type": "text"
      },
      {
        "key": "about_banner_btn2",
        "label": "Banner doosra button",
        "type": "text"
      }
    ],
    "lists": [
      {
        "key": "features_about",
        "label": "Khaasiyat ke cards (add / edit / delete)",
        "fields": [
          {
            "key": "icon",
            "label": "Icon (emoji)"
          },
          {
            "key": "title",
            "label": "Title"
          },
          {
            "key": "text",
            "label": "Chhota text"
          }
        ]
      }
    ]
  }
];

/* ----- Default gallery aur prices ----- */
var DEFAULT_GALLERY = [
  { title: "Layer Cut", img: "" },
  { title: "Bridal Hairstyle", img: "" },
  { title: "Hair Colour", img: "" },
  { title: "Party Hairstyle", img: "" },
  { title: "Keratin Smoothing", img: "" },
  { title: "Kids Haircut", img: "" }
];
var DEFAULT_PERSONAL = [
  { name: "Bridal Hairstyle", price: "2000", travel: "0", waiting: "0" },
  { name: "Bridal Function Hairstyle", price: "1500", travel: "0", waiting: "0" },
  { name: "Party Hairstyle", price: "800", travel: "0", waiting: "0" },
  { name: "Waves Hairstyle", price: "700", travel: "0", waiting: "0" },
  { name: "Simple Hairstyle / Starting Price", price: "500", travel: "0", waiting: "0" }
];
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
function clone(o) { return JSON.parse(JSON.stringify(o)); }

var TEXTS = {};   /* admin se badle hue text */
var LISTS = {};   /* admin se badle hue cards */
function tx(k) {
  var v = TEXTS[k];
  return (v !== undefined && v !== null && v !== "") ? v : SITE_DEFAULTS[k];
}
function getList(k) {
  return Array.isArray(LISTS[k]) ? LISTS[k] : SITE_LISTS[k];
}

/* ---------- Links (WhatsApp / Instagram) ---------- */
function refreshLinks() {
  var num = String(tx("whatsapp_number")).replace(/\D/g, "");
  var wa = "https://wa.me/" + num + "?text=" + encodeURIComponent(tx("whatsapp_text"));
  document.querySelectorAll(".wa-link").forEach(function (a) { a.href = wa; });
  document.querySelectorAll(".ig-link").forEach(function (a) { a.href = tx("instagram_url"); });
}

/* ---------- Floating buttons + Login popup (khud judte hain) ---------- */
document.body.insertAdjacentHTML("beforeend",
  '<a href="#" target="_blank" rel="noopener" class="ig-float ig-link" aria-label="Instagram">' +
  '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
  '<rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle>' +
  '<circle cx="17.5" cy="6.5" r="1" fill="#fff"></circle></svg></a>' +
  '<a href="#" target="_blank" rel="noopener" class="wa-float wa-link" aria-label="WhatsApp">WhatsApp</a>' +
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
refreshLinks();

/* ---------- Menu (phone) ---------- */
if ($("menuBtn")) {
  $("menuBtn").addEventListener("click", function () { $("navLinks").classList.toggle("open"); });
}
if ($("year")) { $("year").textContent = new Date().getFullYear(); }
if ($("fDate")) { $("fDate").min = new Date().toISOString().split("T")[0]; }

/* ---------- Text aur rang lagana ---------- */
function applyTexts() {
  document.querySelectorAll("[data-t]").forEach(function (el) {
    var v = tx(el.getAttribute("data-t"));
    if (v !== undefined && v !== null) { el.innerHTML = esc(v).replace(/\n/g, "<br>"); }
  });
  var r = document.documentElement.style;
  r.setProperty("--gold", tx("color_gold"));
  r.setProperty("--dark", tx("color_dark"));
  refreshLinks();
  renderFeatures("featuresHome", "features_home");
  renderFeatures("featuresAbout", "features_about");
}

function renderFeatures(id, key) {
  var box = $(id);
  if (!box) return;
  box.innerHTML = getList(key).map(function (f) {
    return '<div class="feature"><div class="icon">' + esc(f.icon) + '</div><h3>' + esc(f.title) +
      '</h3><p>' + esc(f.text) + '</p></div>';
  }).join("");
}

/* ---------- Gallery aur Price list ---------- */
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
  if (!Array.isArray(personal)) { personal = DEFAULT_PERSONAL; }
  if (!Array.isArray(artist)) { artist = DEFAULT_ARTIST; }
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

renderFeatures("featuresHome", "features_home");
renderFeatures("featuresAbout", "features_about");
renderGallery(DEFAULT_GALLERY);
renderPrices(DEFAULT_PERSONAL, DEFAULT_ARTIST);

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
      TEXTS = d.texts || {};
      LISTS = d.lists || {};
      applyTexts();
    }
  }).catch(function () {});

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
  if (!fbReady) { return; }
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
      submitBtn.textContent = tx("book_submit");
    });
  });
}
