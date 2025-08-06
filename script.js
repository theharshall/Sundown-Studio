const scroll = new LocomotiveScroll({
  el: document.querySelector("#main"),
  smooth: true,
});

function page4Animation() {
  var elemC = document.querySelector("#elem-container");
  var fixedImg = document.querySelector("#fixed-image");
  var elems = document.querySelectorAll(".elem");

  // Desktop hover behavior
  if (window.innerWidth > 600) {
    elemC.addEventListener("mouseenter", function () {
      fixedImg.style.display = "block";
    });
    elemC.addEventListener("mouseleave", function () {
      fixedImg.style.display = "none";
    });

    elems.forEach(function (e) {
      e.addEventListener("mouseenter", function () {
        var image = e.getAttribute("data-img");
        fixedImg.style.backgroundImage = `url(${image})`;
      });
    });
  }
  // Mobile: Show images directly under headings
  else {
    elems.forEach(function (e) {
      const imgSrc = e.getAttribute("data-img");
      if (!e.querySelector("img.elem-image")) {
        const img = document.createElement("img");
        img.src = imgSrc;
        img.classList.add("elem-image");
        e.appendChild(img);
      }
    });
  }
}

page4Animation();
window.addEventListener("resize", page4Animation);

function swiperAnimation() {
  var swiper = new Swiper(".mySwiper", {
    slidesPerView: "3",
    centeredSlides: false,
    spaceBetween: 0,
    grabCursor: true,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
  });
}

function menuAnimation() {
  var menu = document.querySelector("nav h3");
  var full = document.querySelector("#full-src");
  var navimg = document.querySelector("nav img");
  var flag = 0;
  menu.addEventListener("click", function () {
    if (flag == 0) {
      full.style.top = 0;
      navimg.style.opacity = 0;
      flag = 1;
    } else {
      full.style.top = "-100%";
      navimg.style.opacity = 1;
      flag = 0;
    }
  });
}

function loaderAnimation() {
  var load = document.querySelector("#loader");
  setTimeout(function () {
    load.style.top = "-100%";
  }, 4000);
}

swiperAnimation();
page4Animation();
menuAnimation();
loaderAnimation();
