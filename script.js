window.addEventListener("DOMContentLoaded", () => {
  if (!window.Swiper) {
    return;
  }

  new Swiper(".practice-slider", {
    loop: true,
    grabCursor: true,
    keyboard: {
      enabled: true,
    },
    slidesPerView: 1,
    spaceBetween: 14,
    navigation: {
      prevEl: ".expertise-prev",
      nextEl: ".expertise-next",
    },
    pagination: {
      el: ".expertise-pagination",
      clickable: true,
      bulletClass: "slider-dot",
      bulletActiveClass: "is-active",
    },
    breakpoints: {
      641: {
        slidesPerView: 2,
      },
      961: {
        slidesPerView: 3,
      },
    },
  });
});
