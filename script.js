// ===== CUSTOM CURSOR =====
const cursor = document.getElementById("cursor");
const follower = document.getElementById("cursorFollower");

let mouseX = 0,
  mouseY = 0;
let followerX = 0,
  followerY = 0;

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + "px";
  cursor.style.top = mouseY + "px";
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  follower.style.left = followerX + "px";
  follower.style.top = followerY + "px";
  requestAnimationFrame(animateFollower);
}
animateFollower();

document
  .querySelectorAll("a, button, span[onclick], .pricing-card, .loc-item")
  .forEach((el) => {
    el.addEventListener("mouseenter", () => {
      cursor.style.transform = "translate(-50%,-50%) scale(2.5)";
      follower.style.width = "60px";
      follower.style.height = "60px";
      follower.style.opacity = "0.5";
    });
    el.addEventListener("mouseleave", () => {
      cursor.style.transform = "translate(-50%,-50%) scale(1)";
      follower.style.width = "36px";
      follower.style.height = "36px";
      follower.style.opacity = "1";
    });
  });

// ===== NAVBAR SCROLL =====
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// ===== MOBILE MENU =====
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");
let menuOpen = false;

hamburger.addEventListener("click", () => {
  menuOpen = !menuOpen;
  mobileMenu.classList.toggle("open", menuOpen);
  hamburger.style.opacity = menuOpen ? "0.5" : "1";
});

function closeMobile() {
  menuOpen = false;
  mobileMenu.classList.remove("open");
  hamburger.style.opacity = "1";
}

// ===== SCROLL TO SECTION =====
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

// ===== AUTH TABS =====
const tabIndicator = document.getElementById("tabIndicator");
const loginSection = document.getElementById("loginSection");
const signupSection = document.getElementById("signupSection");

function switchTab(tab) {
  if (tab === "login") {
    document.getElementById("tab-login").classList.add("active");
    document.getElementById("tab-signup").classList.remove("active");
    tabIndicator.classList.remove("right");
    loginSection.style.display = "block";
    signupSection.style.display = "none";
    clearMessages();
  } else {
    document.getElementById("tab-login").classList.remove("active");
    document.getElementById("tab-signup").classList.add("active");
    tabIndicator.classList.add("right");
    loginSection.style.display = "none";
    signupSection.style.display = "block";
    clearMessages();
  }
}

function clearMessages() {
  ["loginMsg", "signupMsg"].forEach((id) => {
    const el = document.getElementById(id);
    el.textContent = "";
    el.className = "auth-error";
  });
}

// ===== PASSWORD TOGGLE =====
function togglePassword(inputId, btn) {
  const input = document.getElementById(inputId);
  if (input.type === "password") {
    input.type = "text";
    btn.textContent = "🙈";
  } else {
    input.type = "password";
    btn.textContent = "👁️";
  }
}

// ===== PASSWORD STRENGTH =====
document.getElementById("signupPass").addEventListener("input", function () {
  const val = this.value;
  const fill = document.getElementById("strengthFill");
  const label = document.getElementById("strengthLabel");

  let strength = 0;
  if (val.length >= 6) strength++;
  if (val.length >= 10) strength++;
  if (/[A-Z]/.test(val)) strength++;
  if (/[0-9]/.test(val)) strength++;
  if (/[^A-Za-z0-9]/.test(val)) strength++;

  const levels = [
    { width: "0%", color: "transparent", text: "" },
    { width: "20%", color: "#ff453a", text: "Very weak" },
    { width: "40%", color: "#ff9f0a", text: "Weak" },
    { width: "60%", color: "#ffd60a", text: "Fair" },
    { width: "80%", color: "#30d158", text: "Strong" },
    { width: "100%", color: "#34c759", text: "Very strong" },
  ];

  const lvl = levels[strength] || levels[0];
  fill.style.width = lvl.width;
  fill.style.background = lvl.color;
  label.textContent = lvl.text;
  label.style.color = lvl.color;
});

// ===== SIGNUP =====
document.getElementById("signupForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const username = document.getElementById("signupUser").value.trim();
  const password = document.getElementById("signupPass").value;
  const msg = document.getElementById("signupMsg");

  if (username.length < 3) {
    showMsg(msg, "Username must be at least 3 characters", "error");
    return;
  }
  if (password.length < 6) {
    showMsg(msg, "Password must be at least 6 characters", "error");
    return;
  }

  let users = JSON.parse(localStorage.getItem("nesthive_users")) || [];

  if (users.find((u) => u.username === username)) {
    showMsg(msg, "⚠️ Username already taken", "error");
    return;
  }

  users.push({ username, password });
  localStorage.setItem("nesthive_users", JSON.stringify(users));
  showMsg(msg, "✅ Account created! Please log in.", "success");
  this.reset();
  document.getElementById("strengthFill").style.width = "0";
  document.getElementById("strengthLabel").textContent = "";

  setTimeout(() => switchTab("login"), 1500);
});

// ===== LOGIN =====
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const username = document.getElementById("loginUser").value.trim();
  const password = document.getElementById("loginPass").value;
  const msg = document.getElementById("loginMsg");

  const users = JSON.parse(localStorage.getItem("nesthive_users")) || [];
  const found = users.find(
    (u) => u.username === username && u.password === password,
  );

  if (found) {
    showMsg(msg, `✅ Welcome back, ${username}!`, "success");
    this.reset();
  } else {
    showMsg(msg, "❌ Invalid username or password", "error");
  }
});

function showMsg(el, text, type) {
  el.textContent = text;
  el.className = "auth-error " + type;
}

// ===== LEAVE FORM =====
document.getElementById("leaveForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const btn = this.querySelector(".form-submit-btn");
  const submitText = document.getElementById("leaveSubmitText");
  const msgEl = document.getElementById("leaveMsg");

  submitText.textContent = "Submitting...";
  btn.disabled = true;

  setTimeout(() => {
    submitText.textContent = "Submit Application";
    btn.disabled = false;
    msgEl.style.display = "flex";
    this.reset();

    setTimeout(() => {
      msgEl.style.display = "none";
    }, 5000);
  }, 1200);
});

// ===== DATE VALIDATION FOR LEAVE =====
const leaveFrom = document.getElementById("leaveFrom");
const leaveTo = document.getElementById("leaveTo");

const today = new Date().toISOString().split("T")[0];
leaveFrom.setAttribute("min", today);
leaveTo.setAttribute("min", today);

leaveFrom.addEventListener("change", () => {
  leaveTo.setAttribute("min", leaveFrom.value);
});

// ===== SCROLL REVEAL =====
const revealEls = document.querySelectorAll(
  ".pricing-card, .glass-card, .lf-item, .loc-item, .leave-info, .section-header",
);

revealEls.forEach((el, i) => {
  el.classList.add("reveal");
  if (i % 3 === 1) el.classList.add("reveal-delay-1");
  if (i % 3 === 2) el.classList.add("reveal-delay-2");
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.12 },
);

document
  .querySelectorAll(".reveal")
  .forEach((el) => revealObserver.observe(el));
