// --------------------------------------------------
// LOAD HEADER & FOOTER
// --------------------------------------------------

async function loadHeaderAndFooter() {
  if (
    !window.location.pathname.endsWith("index.html") &&
    !window.location.pathname.endsWith("home.html")
  ) {
    try {
      const res = await fetch("../index.html");
      const text = await res.text();

      const temp = document.createElement("div");
      temp.innerHTML = text;

      const header = temp.querySelector("#site-header");
      const footer = temp.querySelector("#site-footer");

      document.getElementById("header-placeholder").innerHTML =
        header.outerHTML;
      document.getElementById("footer-placeholder").innerHTML =
        footer.outerHTML;

      // Фікс картинок
      document.querySelectorAll("img").forEach((img) => {
        const src = img.getAttribute("src");
        if (src && src.startsWith("images/")) {
          img.setAttribute("src", "../" + src);
        }
      });

      fixHeaderLinks();
      updateCartCounter();

setTimeout(() => initLoginModalLogic(), 0);
    } catch (err) {
      console.error("Помилка при завантаженні хедера або футера:", err);
    }
  } else {
    updateCartCounter();
setTimeout(() => initLoginModalLogic(), 0);
  }
}

injectLoginModal();
loadHeaderAndFooter();

// --------------------------------------------------
// FIX HEADER LINKS
// --------------------------------------------------

function fixHeaderLinks() {
  const isInsideHtmlFolder = window.location.pathname.includes("/html/");
  const prefix = isInsideHtmlFolder ? "../" : "";

  document.querySelectorAll("nav a").forEach((a) => {
    const href = a.getAttribute("href");
    if (!href || href.startsWith("http")) return;
    a.href = prefix + href.replace("./", "");
  });

  const logoLink = document.querySelector(".logo-nav .logo");
  if (logoLink) {
    const href = logoLink.getAttribute("href");
    if (href && !href.startsWith("http")) {
      logoLink.href = prefix + href.replace("./", "");
    }
  }
}

// --------------------------------------------------
// CART
// --------------------------------------------------

document.addEventListener("click", (e) => {
  if (e.target.classList.contains("add-to-cart")) {
    const id = Number(e.target.dataset.id);
    addToCart(id);
    updateCartCounter();
  }
});

function addToCart(productId) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const existing = cart.find((item) => item.id === productId);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ id: productId, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartCounter() {
  const el = document.getElementById("cart-count");
  if (!el) return;

  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const total = cart.reduce((sum, item) => sum + item.quantity, 0);

  el.textContent = total;
}



// --------------------------------------------------
// LOGIN MODAL + VALIDATION + SHOW/HIDE PASSWORD
// --------------------------------------------------

function initLoginModalLogic() {
  const userIcon = document.getElementById("user-icon");
  const loginModal = document.getElementById("login-modal");
  const closeBtn = document.querySelector(".modal .close");

  if (!userIcon || !loginModal) return;

  userIcon.addEventListener("click", (e) => {
    e.preventDefault();
    loginModal.classList.add("active");
  });

  closeBtn?.addEventListener("click", () => {
    loginModal.classList.remove("active");
  });

  window.addEventListener("click", (e) => {
    if (e.target === loginModal) loginModal.classList.remove("active");
  });

  // ---------------------
  // VALIDATION + PASSWORD TOGGLE
  // ---------------------

  const emailInput = document.getElementById("login-email");
  const passwordInput = document.getElementById("login-password");
  const loginBtn = document.getElementById("login-btn");
  const togglePassword = document.getElementById("toggle-password");

  if (!emailInput || !passwordInput || !loginBtn) return;

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  loginBtn.addEventListener("click", function (e) {
    e.preventDefault()

    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    const emailError = emailInput.parentElement.querySelector(".error-message");
  const passwordError = passwordInput.closest(".form-field").querySelector(".error-message");
  const emailLabelStar = emailInput.parentElement.querySelector(".req");
  const passwordLabelStar = passwordInput.closest(".form-field").querySelector(".req");

emailLabelStar.style.display = "none";
  passwordLabelStar.style.display = "none";

    emailInput.classList.remove("error", "valid");
    passwordInput.classList.remove("error", "valid");
emailError.textContent = "";
  passwordError.textContent = "";

    let hasError = false;

    if(email===""){
            emailInput.classList.add("error");
            emailLabelStar.style.display = "inline";
emailError.textContent="Email is required";
hasError=true;
    }else if (!emailRegex.test(email)) {
      emailInput.classList.add("error");
      emailError.textContent = "Invalid email format.";

      emailLabelStar.style.display = "inline";
      hasError = true;
    }else{
      emailInput.classList.add("valid")
    }

    if (password === "") {
      passwordInput.classList.add("error");
      passwordLabelStar.style.display = "inline";
          passwordError.textContent = "Password is required.";

      hasError = true;
    }else {
    passwordInput.classList.add("valid");
  }

    if (!hasError) {
      console.log("VALID FORM — continue login...");
        loginModal.classList.remove("active");
  localStorage.setItem("userEmail", email);

    }
  });

  togglePassword?.addEventListener("click", function () {
    const isPassword = passwordInput.type === "password";
    passwordInput.type = isPassword ? "text" : "password";
    togglePassword.src = isPassword
      ? "../images/svg/eye.svg"
      : "../images/svg/eye.svg";
  });
}






function injectLoginModal() {
  const modalHTML = `
    <div id="login-modal" class="modal">
      <div class="modal-content">
        <span class="close">&times;</span>

        <div class="form-field">
          <label>Email address <span class="req">*</span></label>
          <input type="email" id="login-email" required>
          <small class="error-message"></small>
        </div>

        <div class="form-field">
          <label>Password <span class="req">*</span></label>
          <div class="password-wrapper">
            <input type="password" id="login-password" required/>
            <img src="images/svg/eye.svg" alt="Show password" id="toggle-password">
          </div>
          <small class="error-message"></small>
        </div>

        <div class="remember-row">
          <label class="remember">
            <input type="checkbox">
            <span>Remember me</span>
          </label>

          <a href="#" class="forgot">Forgot Your Password?</a>
        </div>

        <button id="login-btn">Log In</button>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML("beforeend", modalHTML);
}
