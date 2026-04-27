const metrics = {
  viewsKey: "phase1_views",
  ctaKey: "phase1_cta_clicks",
};

function updateMetricsDisplay() {
  const note = document.getElementById("metrics-note");
  if (!note) return;

  const views = Number(localStorage.getItem(metrics.viewsKey) || 0);
  const clicks = Number(localStorage.getItem(metrics.ctaKey) || 0);
  note.textContent = `Local demo metrics — page views: ${views}, CTA clicks: ${clicks}.`;
}

function trackPageView() {
  const views = Number(localStorage.getItem(metrics.viewsKey) || 0) + 1;
  localStorage.setItem(metrics.viewsKey, String(views));
}

function setupCtaTracking() {
  const cta = document.getElementById("primary-cta");
  if (!cta) return;

  cta.addEventListener("click", () => {
    const clicks = Number(localStorage.getItem(metrics.ctaKey) || 0) + 1;
    localStorage.setItem(metrics.ctaKey, String(clicks));
  });
}

function setupContactForm() {
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");
  if (!form || !feedback) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !email || !message) {
      feedback.className = "feedback error";
      feedback.textContent = "Please complete all required fields.";
      return;
    }

    if (!emailValid) {
      feedback.className = "feedback error";
      feedback.textContent = "Please enter a valid email address.";
      return;
    }

    feedback.className = "feedback success";
    feedback.textContent = "Thanks! Your message was submitted successfully.";
    form.reset();
  });
}

trackPageView();
setupCtaTracking();
setupContactForm();
updateMetricsDisplay();
