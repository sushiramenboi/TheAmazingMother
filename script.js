const form = document.querySelector("[data-booking-form]");
const dateInput = document.querySelector("[data-date]");
const timezoneInput = document.querySelector("[data-timezone]");
const year = document.querySelector("[data-year]");

const today = new Date();
const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
  .toISOString()
  .split("T")[0];

if (dateInput) {
  dateInput.min = localDate;
}

if (timezoneInput) {
  timezoneInput.value =
    Intl.DateTimeFormat().resolvedOptions().timeZone || "Not provided";
}

if (year) {
  year.textContent = String(today.getFullYear());
}

if (form) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const status = form.querySelector("[data-form-status]");
    const submitButton = form.querySelector('button[type="submit"]');
    const endpoint = form.action;

    if (endpoint.includes("YOUR_FORM_ID")) {
      status.dataset.state = "error";
      status.textContent =
        "The form is ready, but the email service still needs its Formspree form ID.";
      return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "Sending request…";
    status.dataset.state = "";
    status.textContent = "";

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });

      if (!response.ok) {
        throw new Error("The request could not be sent.");
      }

      form.reset();
      timezoneInput.value =
        Intl.DateTimeFormat().resolvedOptions().timeZone || "Not provided";
      status.dataset.state = "success";
      status.textContent =
        "Your request was sent. Astraea will reply by email to confirm the call.";
    } catch (error) {
      status.dataset.state = "error";
      status.textContent =
        "Something went wrong. Please try again, or contact Astraea directly by email.";
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = "Request this call";
    }
  });
}
