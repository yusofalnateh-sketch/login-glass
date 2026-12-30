const email = document.getElementById("email");
const pass = document.getElementById("password");
const emailBox = document.getElementById("emailbox");
const passBox = document.getElementById("passbox");
const emailMsg = document.getElementById("emailmsg");
const passMsg = document.getElementById("passmsg");
const passRules = document.getElementById("passRulesWrap");
const loginBtn = document.getElementById("loginBtn");
const remember = document.getElementById("remember");
const checkBox = document.getElementById("checkBox");
const checkIcon = document.getElementById("checkIcon");

let okEmail = false;
let okPass = false;

function checkBtn() {
  let ok = okEmail && okPass;
  loginBtn.disabled = !ok;
  loginBtn.style.opacity = ok ? "1" : "0.6";
  loginBtn.style.background = ok ? "linear-gradient(to right, #0578b7, #0543ae)" : "";
  loginBtn.style.cursor = ok ? "pointer" : "not-allowed";
}

function setRule(id, ok) {
  let el = document.getElementById(id);
  el.style.color = ok ? "#67a8dc" : "#ff6b78";
  el.querySelector("i").className = ok ? "fa-regular fa-circle-check" : "fa-regular fa-circle-xmark";
  return ok;
}

email.addEventListener("input", function () {
  let val = email.value.trim();
  if (val === "") {
    okEmail = false;
    emailMsg.classList.add("hidden");
    emailBox.style.borderColor = "";
    checkBtn();
    return;
  }
  okEmail = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(val);
  emailMsg.classList.remove("hidden");
  emailBox.style.borderColor = okEmail ? "#67a8dc" : "#ff6b78";
  emailMsg.style.color = okEmail ? "#67a8dc" : "#ff6b78";
  emailMsg.innerHTML = okEmail
    ? '<i class="fa-regular fa-circle-check"></i> Looks good!'
    : '<i class="fa-solid fa-circle-exclamation"></i> Please enter a valid email, like name@example.com';
  checkBtn();
});

pass.addEventListener("focus", function () {
  if (pass.value !== "") passRules.classList.add("is-open");
});

pass.addEventListener("input", function () {
  let val = pass.value;
  if (val === "") {
    okPass = false;
    passRules.classList.remove("is-open");
    passMsg.classList.add("hidden");
    passBox.style.borderColor = "";
    checkBtn();
    return;
  }
  passRules.classList.add("is-open");
  let r1 = setRule("r-len", val.length >= 8);
  let r2 = setRule("r-upper", /[A-Z]/.test(val));
  let r3 = setRule("r-lower", /[a-z]/.test(val));
  let r4 = setRule("r-num", /[0-9]/.test(val));
  let r5 = setRule("r-spec", /[!@#$%]/.test(val));
  okPass = r1 && r2 && r3 && r4 && r5;
  passBox.style.borderColor = okPass ? "#67a8dc" : "#ff6b78";
  passMsg.classList.remove("hidden");
  passMsg.style.color = okPass ? "#67a8dc" : "#ff6b78";
  passMsg.innerHTML = okPass
    ? '<i class="fa-regular fa-circle-check"></i> Strong password!'
    : '<i class="fa-solid fa-circle-exclamation"></i> Password is too weak. Check the rules below.';
  checkBtn();
});

document.getElementById("togglePass").addEventListener("click", function () {
  let hide = pass.type === "password";
  pass.type = hide ? "text" : "password";
  document.getElementById("eyeIcon").className = hide ? "fa-regular fa-eye-slash" : "fa-regular fa-eye";
});

remember.addEventListener("change", function () {
  checkIcon.classList.toggle("hidden", !remember.checked);
  checkBox.style.background = remember.checked ? "#0578b7" : "";
  checkBox.style.borderColor = remember.checked ? "#0578b7" : "";
});

document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();
  if (!okEmail || !okPass) return;
  let val = email.value.trim();
  let name = val.split("@")[0] || "Ahmad";
  document.getElementById("successTitle").textContent = "Welcome back, " + name.charAt(0).toUpperCase() + name.slice(1) + "!";
  document.getElementById("savedEmail").textContent = val;
  document.getElementById("loginCard").classList.add("hidden");
  document.getElementById("successCard").classList.remove("hidden");
});

document.getElementById("continueBtn").addEventListener("click", function () {
  document.getElementById("successCard").classList.add("hidden");
  document.getElementById("loginCard").classList.remove("hidden");
});