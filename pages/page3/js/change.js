// /***********************  
// ========================
//    CHANGE PASSWORD JS
// ========================
// ************************/


document.getElementById("passwordForm").addEventListener("submit", async function(e) {
  e.preventDefault();
  const current = document.getElementById("currentPassword").value;
  const newPass = document.getElementById("newPassword").value;
  const confirm = document.getElementById("confirmPassword").value;
  const message = document.getElementById("message");

  if (newPass.length < 6) {
    message.textContent = "رمز جدید باید حداقل ۶ کاراکتر باشد.";
    return;
  }

  if (newPass !== confirm) {
    message.textContent = "رمز جدید با تأیید آن مطابقت ندارد.";
    return;
  }

  try {
    const response = await fetch("/api/change-password", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        currentPassword: current,
        newPassword: newPass
      })
    });

    const data = await response.json();

    if (response.ok) {
      message.style.color = "green";
      message.textContent = "رمز عبور با موفقیت تغییر یافت!";
    } else {
      message.textContent = data.error || "خطایی رخ داده است.";
    }
  } catch (error) {
    message.textContent = "ارتباط با سرور برقرار نشد.";
  }
});
