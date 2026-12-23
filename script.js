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
