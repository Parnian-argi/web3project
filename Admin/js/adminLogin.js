fetch('http://localhost:1337/api/users', {
  headers: {
    Authorization: 'Bearer ddc9fb7d75e415fd04aad1bdde1755cd0c463c3f1a601afadd1438c6734d96da254f6d51b36404daa3ee84a0027e642c9d7fde5c10035644b19bd3871bf6a693e16d8a97622c9b1c100e84a13903f155491db6156090405d851db728c21f4485adfdc07493ebd9d5bf0effa5be71d779888e6e037bd1f2f3b1b428fbdb9caeda'
  }
})
.then(res => res.json())
.then(data => {
  const container = document.getElementById('users');
  data.forEach(user => {
    const div = document.createElement('div');
    div.textContent = `نام: ${user.username}`;
    container.appendChild(div);
  });
})
.catch(err => console.error('خطا:', err));


document.querySelector(".btn-captcha").addEventListener("click", function (e) {
  e.preventDefault(); 
  
  const username = document.querySelector(".userName").value;

  fetch("http://localhost:1337/api/users")
    .then(res => res.json())
    .then(data => {
      const userExists = data.some(user => user.username === username);
      if (userExists) {
        document.getElementById("result").textContent = "✅ نام کاربری معتبر است";
      } else {
        document.getElementById("result").textContent = "❌ نام کاربری یافت نشد";
      }
    })
    .catch(err => {
      console.error("خطا در دریافت اطلاعات:", err);
      document.getElementById("result").textContent = "⚠️ خطا در ارتباط با سرور";
    });
});


//SHOW-HIDE PASSWORD
const TXTBOX = document.querySelectorAll(".pw-input");
const ICON = document.querySelector(".bi");

ICON.addEventListener("click", function () {
    if (ICON.classList.contains("bi-eye-slash")) {
        ICON.classList.replace("bi-eye-slash", "bi-eye");
        let content = TXTBOX[0].value;
        TXTBOX[0].classList.add("hidden");
        TXTBOX[1].classList.remove("hidden");
        TXTBOX[1].value = content;
    }
    else {
        ICON.classList.replace("bi-eye", "bi-eye-slash");
        let content = TXTBOX[1].value;
        TXTBOX[1].classList.add("hidden");
        TXTBOX[0].classList.remove("hidden");
        TXTBOX[0].value = content;
    }
});


//CAPTCHA
function generateCaptcha() {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let captcha = '';
    for (let i = 0; i < 6; i++) {
        captcha += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    document.getElementById('captchaCode').innerText = captcha;
}

function validateCaptcha() {
    const input = document.getElementById('captchaInput').value;
    const captcha = document.getElementById('captchaCode').innerText;
    const result = document.getElementById('result');

    if (input === captcha) {
        result.innerText = " !صحیح است";
        result.style.color = "green";
    } else {
        result.innerText = " .اشتباه است، لطفا دوباره تلاش کنید";
        result.style.color = "red";
    }
}

window.onload = generateCaptcha;

function validateCaptcha() {
  const captchaCode = document.getElementById("captchaCode").textContent.trim();
  const captchaInput = document.getElementById("captchaInput").value.trim();
  const userName = document.querySelector(".userName").value.trim();
  const password = document.querySelector(".pw-input").value.trim();
  const result = document.getElementById("result");

  // نمونه ساده برای اعتبارسنجی
  if (userName === "admin" && password === "1234" && captchaInput === captchaCode) {
    result.textContent = "ورود موفق!";
    result.style.color = "green";

    // هدایت به پنل مدیریت
    window.location.href = "admin.html"; // 
  } else {
    result.textContent = "اطلاعات اشتباه است!";
    result.style.color = "red";
  }
}

// تولید کد کپچا تصادفی
window.onload = function () {
  const captchaCode = document.getElementById("captchaCode");
  captchaCode.textContent = Math.random().toString(36).substring(2, 7).toUpperCase();
};




document.getElementById("adminLoginForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const userName = document.querySelector(".userName").value.trim();
  const password = document.querySelector(".pw-input").value.trim();
  const captchaInput = document.getElementById("captchaInput").value.trim();
  const captchaCode = document.getElementById("captchaCode").textContent.trim();
  const result = document.getElementById("result");

  if (captchaInput !== captchaCode) {
    result.textContent = "کد کپچا اشتباه است!";
    result.style.color = "red";
    return;
  }

  try {
    const response = await fetch("http://localhost:1337/api/auth/local", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        identifier: userName,
        password: password
      })
    });

    const data = await response.json();

    if (response.ok) {
      result.textContent = "ورود موفق!";
      result.style.color = "green";

      // ذخیره توکن در localStorage
      localStorage.setItem("jwt", data.jwt);

      // هدایت به پنل مدیریت
      window.location.href = "adminPanel.html";
    } else {
      result.textContent = data.error?.message || "ورود ناموفق!";
      result.style.color = "red";
    }
  } catch (error) {
    result.textContent = "خطا در ارتباط با سرور!";
    result.style.color = "red";
    console.error(error);
  }
});





window.location.href = "adminLogin.html"; 