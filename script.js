window.addEventListener("DOMContentLoaded", () => {
  const locations = {
    dnipro: {
      title: "Карта офісу в Дніпрі",
      mapUrl:
        "https://www.google.com/maps?q=%D0%94%D0%BD%D1%96%D0%BF%D1%80%D0%BE%2C%20%D0%93%D0%BE%D0%B3%D0%BE%D0%BB%D1%8F%2017-%D0%90&output=embed",
    },
    magdalynivka: {
      title: "Карта офісу в Магдалинівці",
      mapUrl:
        "https://www.google.com/maps?q=%D0%9C%D0%B0%D0%B3%D0%B4%D0%B0%D0%BB%D0%B8%D0%BD%D1%96%D0%B2%D0%BA%D0%B0%2C%20%D0%94%D0%BD%D1%96%D0%BF%D1%80%D0%BE%D0%BF%D0%B5%D1%82%D1%80%D0%BE%D0%B2%D1%81%D1%8C%D0%BA%D0%B0%20%D0%BE%D0%B1%D0%BB%D0%B0%D1%81%D1%82%D1%8C&output=embed",
    },
  };
  const mapFrame = document.querySelector("#contact-map-frame");
  const locationCards = document.querySelectorAll(".location-card");

  locationCards.forEach((card) => {
    card.addEventListener("click", () => {
      const location = locations[card.dataset.location];

      if (!location || !mapFrame) {
        return;
      }

      mapFrame.src = location.mapUrl;
      mapFrame.title = location.title;

      locationCards.forEach((item) => {
        const isActive = item === card;

        item.classList.toggle("is-active", isActive);
        item.setAttribute("aria-pressed", String(isActive));
      });
    });
  });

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
