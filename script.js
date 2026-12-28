document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-button").forEach((item) => {
      const selected = item === button;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    let visible = 0;
    document.querySelectorAll(".listing-grid .listing").forEach((listing) => {
      const matches = button.dataset.filter === "all" || listing.dataset.type === button.dataset.filter;
      listing.classList.toggle("hidden", !matches);
      if (matches) visible += 1;
    });
    document.querySelector("#listing-empty").hidden = visible !== 0;
  });
});

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.documentElement.classList.add("js-reveal");
  document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
}

const form = document.querySelector("#contact-form");
const status = document.querySelector("#form-status");
const submitButton = form.querySelector('button[type="submit"]');
const notice = document.querySelector("#contact-notice");
const emailLink = document.querySelector("#contact-email-link");
const config = typeof siteConfig === "undefined" ? { contactEmail: "", formspreeFormId: "" } : siteConfig;
const contactEmail = config.contactEmail.trim();
const formId = config.formspreeFormId.trim();
const hasForm = /^[a-zA-Z0-9]+$/.test(formId);
const params = new URLSearchParams(window.location.search);
const subject = params.get("subject");
const reference = params.get("reference");
if (subject && Array.from(form.elements.subject.options).some((option) => option.value === subject)) {
  form.elements.subject.value = subject;
}
if (reference) {
  form.elements.reference.value = reference.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, 160);
}

if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)) {
  emailLink.href = `mailto:${contactEmail}`;
  emailLink.textContent = contactEmail;
  emailLink.parentElement.hidden = false;
  notice.textContent = "The enquiry form is not yet available. Please use the email address below.";
}

if (hasForm) {
  submitButton.disabled = false;
  notice.hidden = true;
  document.querySelector("#form-privacy").hidden = false;
}

["name", "message"].forEach((field) => {
  form.elements[field].addEventListener("input", (event) => event.target.setCustomValidity(""));
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!hasForm) {
    status.textContent = "Enquiries are not yet available.";
    return;
  }
  if (form.elements._gotcha.value) {
    status.textContent = "Your enquiry could not be submitted. Please try again.";
    return;
  }

  ["name", "message"].forEach((field) => {
    const input = form.elements[field];
    input.setCustomValidity(input.value.trim() ? "" : "Please complete this field.");
  });
  if (!form.checkValidity()) {
    status.textContent = "Please complete the required fields with a valid email address.";
    form.reportValidity();
    return;
  }

  submitButton.disabled = true;
  status.textContent = "Sending your enquiry…";
  try {
    const response = await fetch(`https://formspree.io/f/${formId}`, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new FormData(form)
    });
    if (!response.ok) throw new Error(`Form service returned HTTP ${response.status}`);
    form.reset();
    status.textContent = "Your enquiry was accepted by the form service. Thank you.";
  } catch (error) {
    console.error("Enquiry submission failed:", error);
    status.textContent = "We could not confirm submission. Please try again or use the contact email if available.";
  } finally {
    submitButton.disabled = false;
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();
