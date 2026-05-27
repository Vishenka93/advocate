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

  const faqItems = document.querySelectorAll(".faq-item");
  const closeFaqItem = (item) => {
    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");

    if (!answer) {
      return;
    }

    item.classList.remove("is-open");
    question?.setAttribute("aria-expanded", "false");
    answer.style.height = `${answer.scrollHeight}px`;

    requestAnimationFrame(() => {
      answer.style.height = "0px";
    });
  };

  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");

    if (!question || !answer) {
      return;
    }

    question.addEventListener("click", () => {
      const shouldOpen = !item.classList.contains("is-open");

      faqItems.forEach((otherItem) => {
        if (otherItem.classList.contains("is-open")) {
          closeFaqItem(otherItem);
        }
      });

      if (shouldOpen) {
        item.classList.add("is-open");
        question.setAttribute("aria-expanded", "true");
        answer.style.height = `${answer.scrollHeight}px`;
      }
    });

    answer.addEventListener("transitionend", () => {
      if (item.classList.contains("is-open")) {
        answer.style.height = "auto";
      }
    });
  });

  window.addEventListener("resize", () => {
    faqItems.forEach((item) => {
      const answer = item.querySelector(".faq-answer");

      if (answer && item.classList.contains("is-open")) {
        answer.style.height = "auto";
      }
    });
  });

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const situationCards = document.querySelectorAll(".situation-card");
  const workTimeline = document.querySelector(".work-timeline");
  const timelineSteps = document.querySelectorAll(".timeline-step");

  if (!reduceMotion) {
    situationCards.forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        const rotateY = ((x / rect.width) - 0.5) * 10;
        const rotateX = ((y / rect.height) - 0.5) * -10;

        card.style.setProperty("--tilt-x", `${(x / rect.width) * 100}%`);
        card.style.setProperty("--tilt-y", `${(y / rect.height) * 100}%`);
        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
      });

      card.addEventListener("pointerleave", () => {
        card.style.removeProperty("--tilt-x");
        card.style.removeProperty("--tilt-y");
        card.style.transform = "";
      });
    });
  }

  const updateTimeline = () => {
    if (!workTimeline || !timelineSteps.length) {
      return;
    }

    const rect = workTimeline.getBoundingClientRect();
    const viewportMarker = window.innerHeight * 0.68;
    const progress = Math.min(Math.max((viewportMarker - rect.top) / rect.height, 0), 1);

    workTimeline.style.setProperty("--timeline-progress", `${progress * 100}%`);

    timelineSteps.forEach((step) => {
      const stepRect = step.getBoundingClientRect();
      const isActive = stepRect.top < viewportMarker;

      step.classList.toggle("is-active", isActive);
    });
  };
  let timelineFrame = 0;
  const requestTimelineUpdate = () => {
    cancelAnimationFrame(timelineFrame);
    timelineFrame = requestAnimationFrame(updateTimeline);
  };

  updateTimeline();
  window.addEventListener("scroll", requestTimelineUpdate, { passive: true });
  window.addEventListener("resize", requestTimelineUpdate);

  if (window.gsap && window.ScrollTrigger && !reduceMotion) {
    gsap.registerPlugin(ScrollTrigger);

    gsap.utils.toArray(".section, .contact").forEach((section) => {
      gsap.from(section, {
        autoAlpha: 0,
        y: 56,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 82%",
          once: true,
        },
      });
    });

    gsap.utils
      .toArray(".situation-card, .service-card, .step, .case-list article, .faq-item, .contact-item, .contact-map")
      .forEach((item, index) => {
        gsap.from(item, {
          autoAlpha: 0,
          y: 28,
          duration: 0.72,
          delay: (index % 4) * 0.035,
          ease: "power2.out",
          scrollTrigger: {
            trigger: item,
            start: "top 88%",
            once: true,
          },
        });
      });

    gsap.to(".hero-image", {
      yPercent: 7,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

    window.addEventListener("load", () => {
      ScrollTrigger.refresh();
      updateTimeline();
    });
  }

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
