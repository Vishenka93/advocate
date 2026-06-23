window.addEventListener("DOMContentLoaded", () => {
  const locations = {
    dnipro: {
      title: "Карта офісу в Дніпрі",
      mapUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2049.9334269645037!2d35.07983041960348!3d48.53365142958439!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40d959e4d46aeb89%3A0x61453dbb1d54da96!2z0JDQtNCy0L7QutCw0YIg0KPQu9GP0L3QsCDQltC40LLQvtCz0LvRj9C00L7QstCw!5e1!3m2!1sru!2sua!4v1781177637940!5m2!1sru!2sua",
    },
    magdalynivka: {
      title: "Карта офісу в Магдалинівці",
      mapUrl:
        "https://www.google.com/maps?q=%D0%B2%D1%83%D0%BB.%20%D0%A6%D0%B5%D0%BD%D1%82%D1%80%D0%B0%D0%BB%D1%8C%D0%BD%D0%B0%2C%20%D0%B1%D1%83%D0%B4.%2032%2C%20%D1%81-%D1%89%D0%B5%20%D0%9C%D0%B0%D0%B3%D0%B4%D0%B0%D0%BB%D0%B8%D0%BD%D1%96%D0%B2%D0%BA%D0%B0%2C%20%D0%A1%D0%B0%D0%BC%D0%B0%D1%80%D1%96%D0%B2%D1%81%D1%8C%D0%BA%D0%B8%D0%B9%20%D1%80%D0%B0%D0%B9%D0%BE%D0%BD%2C%20%D0%94%D0%BD%D1%96%D0%BF%D1%80%D0%BE%D0%BF%D0%B5%D1%82%D1%80%D0%BE%D0%B2%D1%81%D1%8C%D0%BA%D0%B0%20%D0%BE%D0%B1%D0%BB%D0%B0%D1%81%D1%82%D1%8C%2C%2051100&output=embed",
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

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const situationCards = document.querySelectorAll(".situation-card");
  const workTimeline = document.querySelector(".work-timeline");
  const timelineSteps = document.querySelectorAll(".timeline-step");
  const serviceDemoToggles = document.querySelectorAll(".service-demo-toggle");
  const serviceTabs = document.querySelectorAll(".services-tab");

  const closeServiceDemo = (toggle) => {
    const content = document.getElementById(toggle.getAttribute("aria-controls"));

    if (!content || toggle.getAttribute("aria-expanded") !== "true") {
      return;
    }

    toggle.setAttribute("aria-expanded", "false");
    toggle.textContent = "Дивитись ще";

    content.style.maxHeight = `${content.scrollHeight}px`;
    content.offsetHeight;
    content.classList.remove("is-open");
    content.style.maxHeight = "0px";

    window.setTimeout(() => {
      if (toggle.getAttribute("aria-expanded") === "false") {
        content.hidden = true;
      }

      if (window.ScrollTrigger) {
        ScrollTrigger.refresh();
      }
    }, 360);
  };

  const openServiceDemo = (toggle) => {
    const content = document.getElementById(toggle.getAttribute("aria-controls"));

    if (!content) {
      return;
    }

    serviceDemoToggles.forEach((item) => {
      if (item !== toggle) {
        closeServiceDemo(item);
      }
    });

    content.hidden = false;
    content.classList.add("is-open");
    content.style.maxHeight = "0px";

    requestAnimationFrame(() => {
      content.style.maxHeight = `${content.scrollHeight}px`;

      if (window.ScrollTrigger) {
        ScrollTrigger.refresh();
      }
    });

    toggle.setAttribute("aria-expanded", "true");
    toggle.textContent = "Згорнути";
  };

  serviceDemoToggles.forEach((toggle) => {
    const content = document.getElementById(toggle.getAttribute("aria-controls"));

    if (content) {
      content.style.maxHeight = "0px";
    }

    toggle.addEventListener("click", () => {
      if (toggle.getAttribute("aria-expanded") === "true") {
        closeServiceDemo(toggle);
      } else {
        openServiceDemo(toggle);
      }
    });
  });

  serviceTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const tabContainer = tab.closest(".services-tabs");
      const tabScope = tab.closest(".services-tabs-layout") || tab.closest(".services-tabs-demo");
      const scopedTabs = tabContainer ? tabContainer.querySelectorAll(".services-tab") : [];

      scopedTabs.forEach((item) => {
        const isActive = item === tab;
        const panelId = item.getAttribute("aria-controls");
        const panel = tabScope ? tabScope.querySelector(`#${panelId}`) : document.getElementById(panelId);

        item.classList.toggle("is-active", isActive);
        item.setAttribute("aria-selected", String(isActive));

        if (panel) {
          panel.hidden = !isActive;
          panel.classList.toggle("is-active", isActive);
        }
      });
    });
  });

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

    gsap.utils.toArray(".section, .contact, .services-preview, .services-tabs-demo").forEach((section) => {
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
      .toArray(
        ".situation-card, .service-demo, .services-tab, .services-tab-panels, .step, .contact-item, .contact-map"
      )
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

});
