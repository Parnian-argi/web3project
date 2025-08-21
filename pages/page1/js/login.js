// /***********************  
// ========================
//      LOGIN PAGE JS
// ========================
// ************************/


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

