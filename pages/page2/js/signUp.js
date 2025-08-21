// /***********************  
// ========================
//      SIGNUP PAGE JS
// ========================
// ************************/

document.querySelector(".btn-next").addEventListener("click", function (e) {
  const email = document.querySelector('input[name="email"]').value;
  const phone = document.querySelector('input[name="phone"]').value;

  fetch("http://localhost:1337/api/users")
    .then(res => res.json())
    .then(data => {
      const emailExists = data.some(user => user.email === email);
      const phoneExists = data.some(user => user.phone === phone);

      if (emailExists || phoneExists) {
        alert("❌ ایمیل یا شماره تلفن قبلاً ثبت شده است");
      } else {
        console.log("✅ اطلاعات معتبر است، ادامه ثبت‌نام");
        // اینجا می‌تونی اجازه بدی مرحله بعدی فعال بشه
      }
    })
    .catch(err => {
      console.error("خطا در دریافت اطلاعات:", err);
      alert("⚠️ خطا در ارتباط با سرور");
    });
});



document.addEventListener('DOMContentLoaded', function() {
  const steps = document.querySelectorAll('.step');
  const stepContents = document.querySelectorAll('.step-content');
  const btnPrev = document.querySelector('.btn-prev');
  const btnNext = document.querySelector('.btn-next');
  const btnSubmit = document.querySelector('.btn-submit');
  const form = document.getElementById('registrationForm');
  let currentStep = 1;

  // تابع برای به‌روزرسانی نمایش stepper
  function updateStepper() {
    // به‌روزرسانی هدر
    steps.forEach(step => {
      const stepNum = parseInt(step.dataset.step);
      step.classList.toggle('active', stepNum === currentStep);
      step.classList.toggle('completed', stepNum < currentStep);
    });
    
    // به‌روزرسانی محتوا
    stepContents.forEach(content => {
      content.classList.toggle('active', parseInt(content.dataset.step) === currentStep);
    });
    
    // به‌روزرسانی دکمه‌ها
    btnPrev.disabled = currentStep === 1;
    btnNext.style.display = currentStep === steps.length ? 'none' : 'block';
    btnSubmit.style.display = currentStep === steps.length ? 'block' : 'none';
    
    // اگر در مرحله آخر هستیم، اطلاعات را نمایش دهید
    if (currentStep === steps.length) {
      displayReviewData();
    }
  }
  
  // نمایش اطلاعات برای بررسی نهایی
  function displayReviewData() {
    const formData = new FormData(form);
    let reviewHTML = '<ul>';
    
    for (let [key, value] of formData.entries()) {
      reviewHTML += `<li><strong>${key}:</strong> ${value}</li>`;
    }
    
    reviewHTML += '</ul>';
    document.getElementById('reviewData').innerHTML = reviewHTML;
  }
  
  // اعتبارسنجی مرحله فعلی
  function validateStep(step) {
    const inputs = document.querySelectorAll(`.step-content[data-step="${step}"] input`);
    let isValid = true;
    
    inputs.forEach(input => {
      if (!input.value.trim()) {
        isValid = false;
        input.classList.add('error');
      } else {
        input.classList.remove('error');
      }
    });
    
    return isValid;
  }
  
  // رویدادهای کلیک
  btnNext.addEventListener('click', function() {
    if (validateStep(currentStep)) {
      currentStep++;
      updateStepper();
    } else {
      alert('لطفا تمام فیلدهای این بخش را پر کنید');
    }
  });
  
  btnPrev.addEventListener('click', function() {
    currentStep--;
    updateStepper();
  });
  
  btnSubmit.addEventListener('click', function(e) {
    e.preventDefault();
    submitForm();
  });
  
  // ارسال فرم به سرور
  function submitForm() {
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    
    // اینجا می‌توانید از fetch برای ارسال داده به سرور استفاده کنید
    fetch('/api/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    })
    .then(response => response.json())
    .then(data => {
      alert('ثبت‌نام با موفقیت انجام شد!');
      // هدایت کاربر به صفحه بعد از ثبت‌نام
      window.location.href = '/welcome';
    })
    .catch(error => {
      console.error('Error:', error);
      alert('خطا در ثبت‌نام! لطفا مجددا تلاش کنید.');
    });
  }
  
  // مقداردهی اولیه
  updateStepper();
});

// ذخیره داده‌ها در localStorage هنگام تغییر مرحله
localStorage.setItem('formData', JSON.stringify(data));

// بازیابی داده‌ها هنگام بارگذاری صفحه
const savedData = localStorage.getItem('formData');
if (savedData) {
  const data = JSON.parse(savedData);
  // پر کردن فیلدها با داده‌های ذخیره شده
}

document.addEventListener('keydown', function(e) {
  if (e.key === 'Enter') {
    if (currentStep < steps.length) {
      btnNext.click();
    } else {
      btnSubmit.click();
    }
  }
});

steps.forEach(step => {
  step.addEventListener('click', function() {
    const stepNum = parseInt(this.dataset.step);
    if (stepNum < currentStep) {
      currentStep = stepNum;
      updateStepper();
    }
  });
});


// اضافه کردن رویداد تغییر رمز عبور
document.querySelector('input[name="password"]').addEventListener('input', updatePasswordStrength);

// اصلاح تابع validateStep برای مرحله رمز عبور
function validateStep(step) {
  const inputs = document.querySelectorAll(`.step-content[data-step="${step}"] input`);
  let isValid = true;
  
  if (step === 3) { // اعتبارسنجی ویژه مرحله رمز عبور
    const password = document.querySelector('input[name="password"]').value;
    const confirmPassword = document.querySelector('input[name="confirm_password"]').value;
    
    if (!validatePassword(password)) {
      alert('رمز عبور باید حداقل ۸ کاراکتر و شامل حروف بزرگ و کوچک و عدد یا نماد باشد');
      return false;
    }
    
    if (password !== confirmPassword) {
      alert('رمز عبور و تکرار آن مطابقت ندارند');
      return false;
    }
    
    return true;
  }
  
  // اعتبارسنجی معمول برای سایر مراحل
  inputs.forEach(input => {
    if (!input.value.trim()) {
      isValid = false;
      input.classList.add('error');
    } else {
      input.classList.remove('error');
    }
  });
  
  return isValid;
}
