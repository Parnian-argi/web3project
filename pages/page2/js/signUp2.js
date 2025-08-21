const INPUT = document.querySelector(".input-password");
const BTN = document.querySelector(".eye-icon");
const PASS_STRENGTH = document.querySelector(".password-strength");
const CONTENT = document.querySelector("result-text");

function remove_class() {
    PASS_STRENGTH.classList.remove("weak")
    PASS_STRENGTH.classList.remove("not-bad")
    PASS_STRENGTH.classList.remove("normal")
    PASS_STRENGTH.classList.remove("good")
    PASS_STRENGTH.classList.remove("excelent")
}

INPUT.addEventListener("input", function() {
    let character_types = [0, 0, 0, 0, 0];
    let message = INPUT.value;
    for (let i = 0; i < message.length; i++) {
        if (message.charCodeAt(i) >= 97 && message.charCodeAt(i) <= 122) {
            character_types[0] = 1;
        }
        else if (message.charCodeAt(i) >= 65 && message.charCodeAt(i) <= 90) {
            character_types[1] = 1;
        }
        else if (message.charCodeAt(i) >= 48 && message.charCodeAt(i) <= 57) {
            character_types[2] = 1;
        }
        else {
            character_types[3] = 1;
        }
    }
        if (message.length >= 12) {
        character_types[4] = 1;
    }
    let result = character_types[0] + character_types[1] + character_types[2] + character_types[3] + character_types[4];
    if (result == 0) {
        remove_class();
    }
    else if (result == 1) {
        remove_class();
        PASS_STRENGTH.classList.add("weak");
        CONTENT.textContent = "Weak";
    }
    else if (result == 2) {
        remove_class();
        PASS_STRENGTH.classList.add("not-bad");
        CONTENT.textContent = "Not Bad";
    }
    else if (result == 3) {
        remove_class();
        PASS_STRENGTH.classList.add("normal");
        CONTENT.textContent = "Normal";
    }
    else if (result == 4) {
        remove_class();
        PASS_STRENGTH.classList.add("good");
        CONTENT.textContent = "Good";
    }
    else if (result == 5) {
        remove_class();
        PASS_STRENGTH.classList.add("excelent");
        CONTENT.textContent = "Excelent";
    }
});

BTN.addEventListener("click", function () {
    if (INPUT.getAttribute("type") == "password") {
        INPUT.setAttribute("type", "text");
    }
    else {
        INPUT.setAttribute("type", "password");
    }
});
