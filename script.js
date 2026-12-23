const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-nav");
const inquiryDialog = document.querySelector("#inquiry-dialog");
const inquiryForm = document.querySelector("#inquiry-form");
const inquiryStepOne = document.querySelector("#inquiry-step-one");
const inquiryStepTwo = document.querySelector("#inquiry-step-two");
const inquiryName = inquiryForm.elements.namedItem("name");
const inquiryPhone = inquiryForm.elements.namedItem("phone");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  navigation.classList.toggle("is-open", !isExpanded);
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  });
});

navigation.querySelector(".nav-cta").addEventListener("click", (event) => {
  event.preventDefault();
  inquiryDialog.showModal();
});

document.querySelector(".inquiry-close").addEventListener("click", () => inquiryDialog.close());
document.querySelector("#inquiry-done").addEventListener("click", () => inquiryDialog.close());

inquiryDialog.addEventListener("close", () => {
  inquiryForm.reset();
  inquiryForm.hidden = false;
  inquiryStepOne.hidden = false;
  inquiryStepTwo.hidden = true;
  document.querySelector("#inquiry-confirmation").hidden = true;
});

document.querySelector("#inquiry-next").addEventListener("click", () => {
  if (!inquiryName.reportValidity() || !inquiryPhone.reportValidity()) return;

  document.querySelector("#inquiry-welcome").textContent = `Welcome, ${inquiryName.value.trim()}!`;
  inquiryStepOne.hidden = true;
  inquiryStepTwo.hidden = false;
  inquiryStepTwo.querySelector("select").focus();
});

document.querySelector("#inquiry-back").addEventListener("click", () => {
  inquiryStepTwo.hidden = true;
  inquiryStepOne.hidden = false;
  inquiryName.focus();
});

inquiryForm.addEventListener("submit", (event) => {
  event.preventDefault();
  document.querySelector("#inquiry-form").hidden = true;
  document.querySelector("#inquiry-thanks").textContent = `Thanks, ${inquiryName.value.trim()}!`;
  document.querySelector("#inquiry-confirmation").hidden = false;
  document.querySelector("#inquiry-done").focus();
});

document.querySelector("#current-year").textContent = new Date().getFullYear();

const revealElements = document.querySelectorAll(".reveal");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const hero = document.querySelector(".hero");
const logoOrigin = document.querySelector(".logo-origin");
const logoDestination = document.querySelector(".logo-destination");
const logoNextDestination = document.querySelector(".logo-next-destination");
const logoTargets = [logoDestination, logoNextDestination];
const logoFlight = document.querySelector(".logo-flight");
const bannerVideo = logoFlight.querySelector("video");

if (prefersReducedMotion) {
  bannerVideo.pause();
  document.documentElement.classList.add("logo-motion-static");
} else {
  document.documentElement.classList.add("logo-motion-enhanced");

  let animationFrame = 0;
  const releaseLogo = () => {
    if (!logoFlight.classList.contains("is-landed")) return;

    document.body.appendChild(logoFlight);
    logoFlight.classList.remove("is-landed");
    logoFlight.style.removeProperty("left");
    logoFlight.style.removeProperty("top");
    logoFlight.style.removeProperty("width");
    logoFlight.style.removeProperty("height");
  };

  const landLogo = (destination) => {
    logoTargets.forEach((target) => target.classList.toggle("has-video", target === destination));
    logoFlight.classList.add("is-landed");
    destination.appendChild(logoFlight);
    logoFlight.style.removeProperty("left");
    logoFlight.style.removeProperty("top");
    logoFlight.style.removeProperty("width");
    logoFlight.style.removeProperty("height");
    logoFlight.style.transform = "none";
    logoFlight.style.opacity = "1";
  };

  const updateLogoFlight = () => {
    animationFrame = 0;

    const heroTop = hero.getBoundingClientRect().top + window.scrollY;
    const startScroll = heroTop + hero.offsetHeight * 0.12;
    const destinationTop = logoDestination.getBoundingClientRect().top + window.scrollY;
    const firstEndScroll = Math.max(startScroll + 1, destinationTop - window.innerHeight * 0.42);
    const secondStartScroll = firstEndScroll + Math.max(120, window.innerHeight * 0.18);
    const nextDestinationTop = logoNextDestination.getBoundingClientRect().top + window.scrollY;
    const secondEndScroll = Math.max(secondStartScroll + 1, nextDestinationTop - window.innerHeight * 0.42);
    const isSecondLeg = window.scrollY > secondStartScroll;
    const from = isSecondLeg ? logoDestination : logoOrigin;
    const to = isSecondLeg ? logoNextDestination : logoDestination;
    const legStartScroll = isSecondLeg ? secondStartScroll : startScroll;
    const legEndScroll = isSecondLeg ? secondEndScroll : firstEndScroll;
    const progress = Math.max(0, Math.min(1, (window.scrollY - legStartScroll) / (legEndScroll - legStartScroll)));

    if (progress >= 1) {
      if (bannerVideo.readyState >= 2 || bannerVideo.error) {
        if (logoFlight.parentElement !== to) landLogo(to);
        return;
      }

      releaseLogo();
      const end = to.getBoundingClientRect();
      const start = from.getBoundingClientRect();
      logoFlight.style.width = `${start.width}px`;
      logoFlight.style.height = `${start.height}px`;
      logoFlight.style.transform = `translate3d(${end.left}px, ${end.top}px, 0) scale(${end.width / start.width}, ${end.height / start.height})`;
      logoFlight.style.opacity = "1";
      return;
    }

    releaseLogo();

    const easedProgress = progress * progress * (3 - 2 * progress);
    const start = from.getBoundingClientRect();
    const end = to.getBoundingClientRect();
    logoFlight.style.width = `${start.width}px`;
    logoFlight.style.height = `${start.height}px`;
    const centerX = start.left + start.width / 2 + (end.left + end.width / 2 - start.left - start.width / 2) * easedProgress;
    const centerY = start.top + start.height / 2 + (end.top + end.height / 2 - start.top - start.height / 2) * easedProgress;
    const pop = Math.sin(progress * Math.PI);
    const width = (start.width + (end.width - start.width) * easedProgress) * (1 + pop * 0.12);
    const height = (start.height + (end.height - start.height) * easedProgress) * (1 + pop * 0.12);
    const left = centerX - width / 2;
    const top = centerY - height / 2 - pop * Math.min(110, window.innerHeight * 0.14);
    const scaleX = width / start.width;
    const scaleY = height / start.height;

    logoFlight.style.transform = `translate3d(${left}px, ${top}px, 0) scale(${scaleX}, ${scaleY})`;
    logoFlight.style.opacity = "1";
  };

  const scheduleLogoFlightUpdate = () => {
    if (!animationFrame) animationFrame = window.requestAnimationFrame(updateLogoFlight);
  };

  window.addEventListener("scroll", scheduleLogoFlightUpdate, { passive: true });
  window.addEventListener("resize", scheduleLogoFlightUpdate);
  bannerVideo.addEventListener("loadeddata", scheduleLogoFlightUpdate);
  updateLogoFlight();
}

if ("IntersectionObserver" in window && !prefersReducedMotion) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}
