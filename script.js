// 🔥 Firebase Config (ضع بياناتك هنا)
const firebaseConfig = {
  apiKey: "AIzaSyCetGmmSGewNEded8zE9_RJBEV-DGvShLE",
  authDomain: "traincheck-a1848.firebaseapp.com",
  projectId: "traincheck-a1848",
  storageBucket: "traincheck-a1848.firebasestorage.app",
  messagingSenderId: "836369236165",
  appId: "1:836369236165:web:8f93a548952430427330ac",
  measurementId: "G-8PLQWFREG6"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

// Elements
const statusText = document.getElementById("statusText");
const statusIcon = document.getElementById("statusIcon");
const statusDesc = document.getElementById("statusDesc");

const driverBtn = document.getElementById("driverBtn");

const loginModal = document.getElementById("loginModal");
const closeLogin = document.getElementById("closeLogin");
const loginBtn = document.getElementById("loginBtn");
const loginMsg = document.getElementById("loginMsg");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const driverModal = document.getElementById("driverModal");
const comingBtn = document.getElementById("comingBtn");
const notComingBtn = document.getElementById("notComingBtn");
const logoutBtn = document.getElementById("logoutBtn");

// -------------------- UI Helpers --------------------
function show(el) {
  el.classList.remove("hidden");
}
function hide(el) {
  el.classList.add("hidden");
}

// -------------------- Train Status Listener --------------------
db.collection("status").doc("train").onSnapshot((doc) => {
  const data = doc.data();
  if (!data) return;

  if (data.isComing) {
    statusText.textContent = "🚆 القطار قادم";
    statusDesc.textContent = "القطار في طريقه إلى المحطة";
    statusIcon.textContent = "🚆";
    statusText.style.color = "#22c55e";
  } else {
    statusText.textContent = "⛔ القطار غير قادم";
    statusDesc.textContent = "لا يوجد قطار حاليًا";
    statusIcon.textContent = "⛔";
    statusText.style.color = "#ef4444";
  }
});

// -------------------- Open / Close Login --------------------
driverBtn.onclick = () => show(loginModal);
closeLogin.onclick = () => hide(loginModal);

// -------------------- Login --------------------
loginBtn.onclick = () => {
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  if (!email || !password) {
    loginMsg.textContent = "⚠️ الرجاء إدخال البريد وكلمة المرور";
    return;
  }

  loginMsg.textContent = "⏳ جاري تسجيل الدخول...";

  auth.signInWithEmailAndPassword(email, password)
    .then(() => {
      loginMsg.textContent = "";
      hide(loginModal);
    })
    .catch(() => {
      loginMsg.textContent = "❌ بيانات الدخول غير صحيحة";
    });
};

// -------------------- Auth State --------------------
auth.onAuthStateChanged((user) => {
  if (user) {
    show(driverModal);
    hide(loginModal);
    hide(driverBtn);
  } else {
    hide(driverModal);
    show(driverBtn);
  }
});

// -------------------- Driver Actions --------------------
comingBtn.onclick = () => {
  db.collection("status").doc("train").set({ isComing: true });
};

notComingBtn.onclick = () => {
  db.collection("status").doc("train").set({ isComing: false });
};

logoutBtn.onclick = () => {
  auth.signOut();
};
