// /***********************  
// ========================
//        CAROUSEL
// ========================
// ************************/

fetch("http://localhost:1337/api/slides?populate=image")
  .then(res => res.json())
  .then(data => {
    const slides = data.data;
      `<div class="container-fluid">
        <div class="row">
            <div class="col-12">
                <div id="carouselExampleCaptions" class="carousel slide">
                    <div class="carousel-indicators mb-0">
                        <button type="button" data-bs-target="#carouselExampleCaptions" id="p1" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1">
                        </button>
    
                        <button type="button" data-bs-target="#carouselExampleCaptions" id="p2" data-bs-slide-to="1" aria-label="Slide 2"></button>
    
                        <button type="button" data-bs-target="#carouselExampleCaptions" id="p3" data-bs-slide-to="2" aria-label="Slide 3"></button>
                    </div>
                    <div class="carousel-inner">
                        <div class="carousel-item active">
                            <img src="images/1.jpg">
                            <div class="carousel-caption">
                                <p>تمایل داری با محصولات جدید ما آشنا بشی؟</p>
                                <button class="carousel-button">!اینجا کلیک کن</button>
                            </div>
                        </div>

                        <div class="carousel-item">
                            <img src="images/2.jpg">
                            <div class="carousel-caption">
                                <p>میخوای از تخفیفات شگفت انگیز با خبر بشی؟</p>
                                <button class="carousel-button">!اینجا کلیک کن</button>
                            </div>
                        </div>

                        <div class="carousel-item">
                            <img src="images/3.jpg">
                            <div class="carousel-caption">
                                <p>دوست داری از خدمات ما بهره مند بشی؟</p>
                                <button class="carousel-button">!اینجا کلیک کن</button>
                            </div>
                        </div>
                    </div>
                    <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
                        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                        <span class="visually-hidden">Previous</span>
                    </button>
                    <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
                        <span class="carousel-control-next-icon" aria-hidden="true"></span>
                        <span class="visually-hidden">Next</span>
                    </button>

                </div>    
            </div>    
        </div>  
      </div> `
  });


// /***********************  
// ========================
//       SEARCH BOX
// ========================
// ************************/

document.getElementById("searchInput").addEventListener("keydown", function(e) {
  if (e.key === "Enter") {
    performSearch();
  }
});


// /***********************  
// ========================
//  OFFCANVAS سایز دسکتاپ
// ========================
// ************************/
const OVERLAY = document.querySelector(".overlay");
const HAM = document.querySelector(".ham");
const OFFCANVAS = document.querySelector(".offcanvas");
const ICON = document.querySelector(".close");
let opacity = 0;

function close_overlay() {
    OFFCANVAS.classList.remove("show-offcanvas");
    let key = setInterval(function () {
        opacity -= 5;
        OVERLAY.style.opacity = `${opacity}%`;
        if (opacity <= 0) {
            clearInterval(key);
        }
    }, 1);
    setTimeout(function () {
        OVERLAY.classList.remove("show-overlay");
    }, 300);
}

HAM.addEventListener("click", function () {
    OVERLAY.classList.add("show-overlay");
    let key = setInterval(function () {
        opacity += 5;
        OVERLAY.style.opacity = `${opacity}%`;
        if (opacity >= 100) {
            clearInterval(key);
        }
    }, 1);
    OFFCANVAS.classList.add("show-offcanvas");
});

ICON.addEventListener("click", close_overlay);

document.addEventListener("click", function (X) {
    if (X.target == OVERLAY) {
        close_overlay();
    }
});



// /***********************  
// ========================
// NAV سایز تبلت و موبایل
// ========================
// ************************/
const LINE1 = document.querySelector(".line-1");
const LINE2 = document.querySelector(".line-2");
const LINE3 = document.querySelector(".line-3");
const NAV = document.querySelector(".navigation");

HAM.addEventListener("click", function () {
    LINE2.classList.toggle("hide-line-2");
    LINE1.classList.toggle("change-line-1");
    LINE3.classList.toggle("change-line-3");
    NAV.classList.toggle("show-navigation");
})


// /***********************  
// ========================
//       PRELOADING
// ========================
// ************************/

const PRELOADING = document.querySelector(".preloading-container");
let opacity2 = 100;
window.addEventListener("load", function () {
    this.setInterval(function () {
        opacity2--;
        PRELOADING.style.opacity = `${opacity2}%`;
        if (opacity2 <= 0) {
            PRELOADING.classList.add("hidden");
        }
    });
});



// /***********************  
// ========================
//         SLIDER
// ========================
// ************************/

const SLIDER = document.querySelector(".slider-img");
const BI = document.querySelectorAll(".icon");
const PICTURES = ["images/7.jpg", "images/8.jpg", "images/9.jpg"];
let active_index = 0;
let opacity3 = 100;
let key;
let running = false;

function fade_out() {
    if (opacity3 >= 0) {
        opacity3--;
        SLIDER.style.opacity = `${opacity3}%`;
    }
    else {
        clearInterval(key);
        SLIDER.setAttribute("src", PICTURES[active_index]);
        key = setInterval(fade_in, 2);
    }
}

function fade_in() {
    if (opacity3 <= 100) {
        opacity3++;
        SLIDER.style.opacity = `${opacity3}%`;
    }
    else {
        clearInterval(key);
        running = false;
    }
}

BI[0].addEventListener("click", function () {
    if (running == false) {
        running = true;
        active_index--;
        if (active_index == -1) {
            active_index = PICTURES.length - 1;
        }
        key = setInterval(fade_out, 2);
    }
});

BI[1].addEventListener("click", function () {
    if (running == false) {
        running = true;
        active_index++;
        if (active_index == PICTURES.length) {
            active_index = 0;
        }
        key = setInterval(fade_out, 2);
    }
});

// /***********************  
// ========================
//        GALLERY
// ========================
// ************************/

const imgEls = document.querySelectorAll(".gly");

function removeActive() {
    imgEls.forEach((imgEl) => imgEl.classList.remove("active"));
}

imgEls.forEach((imgEls) => {
    imgEls.addEventListener("click", function () {
        removeActive();
        this.classList.add("active");
    });
});


// /***********************  
// ========================
//          MODAL
// ========================
// ************************/

const CMBTN = document.querySelector(".cm-button");
const MDBTN = document.querySelector(".modal-button");
const MODAL =document.querySelector(".modal-container");
const MDICON = document.querySelector(".modal-icon");

function close_modal() {
    MODAL.classList.add("hidden");
}

CMBTN.addEventListener("click", function () {
    MODAL.classList.remove("hidden");
});

MDBTN.addEventListener("click", close_modal);

MDICON.addEventListener("click", close_modal);

document.addEventListener("click", function (y) {
    if (y.target == MODAL) {
        close_modal();
    }
});


// /***********************  
// ========================
//          CLOCK
// ========================
// ************************/

const HOUR = document.querySelector(".hour");
const MINUTE = document.querySelector(".minute");
const SECOND = document.querySelector(".second");
const PARAGRAPH = document.querySelector(".clock-text");
const MONTH = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const WEEKDAY = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

window.addEventListener("load", show_time);

function show_time() {
    let date = new Date();
    let year = date.getFullYear();
    let month = MONTH[date.getMonth()];
    let day = date.getDate();
    let weekday = WEEKDAY[date.getDay()];
    let hour = date.getHours();
    let minute = date.getMinutes();
    let second = date.getSeconds();
    let millisecond = date.getMilliseconds();
    HOUR.style.transform = `rotate(${(hour * 30) + (minute * 0.5)}deg)`;
    MINUTE.style.transform = `rotate(${(minute * 6) + (second * 0.1)}deg)`;
    SECOND.style.transform = `rotate(${(second * 6) + (millisecond * 0.006)}deg)`;

    PARAGRAPH.textContent = `${weekday} - ${day} ${month} ${year}`;
}

setInterval(show_time, 1);


// /***********************  
// ========================
//       SCROLL TO TOP
// ========================
// ************************/

window.addEventListener("scroll", function() {
    var scrollButton = document.getElementById("scrollToTop");
    if (window.scrollY > 300) {
        scrollButton.style.display = "flex";
    } else {
        scrollButton.style.display = "none";
    }
});

document.getElementById("scrollToTop").addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


if (localStorage.getItem("jwt")) {
  const adminLink = document.createElement("a");
  adminLink.href = "adminPanel.html";
  adminLink.textContent = "پنل مدیریت";
  document.body.appendChild(adminLink);
}

