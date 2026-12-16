// Put the email address that should receive inquiries and demo requests here.
const RECEIVER_EMAIL = "YOUR_EMAIL_HERE";

document.querySelectorAll("form[data-send]").forEach((form) => {
  const status = form.querySelector(".form-status");
  const button = form.querySelector('button[type="submit"]');
  const say = (text, kind) => { status.textContent = text; status.className = "form-status " + kind; };

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!RECEIVER_EMAIL.includes("@")) {
      say("This form is not set up yet. Please email hello@stacksprint.example.", "error");
      return;
    }
    button.disabled = true;
    say("Sending...", "");
    try {
      const data = Object.fromEntries(new FormData(form));
      data._subject = form.dataset.send + " - StackSprint Academy";
      const response = await fetch("https://formsubmit.co/ajax/" + RECEIVER_EMAIL, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok || String(result.success) !== "true") throw new Error(result.message);
      form.reset();
      say("Sent. Our team will reply by email.", "ok");
    } catch (error) {
      say("Could not send. Please try again or email hello@stacksprint.example.", "error");
    } finally {
      button.disabled = false;
    }
  });
});

// Demo dates: today or later, weekdays only.
const demoDate = document.getElementById("demo-date");
if (demoDate) {
  const now = new Date();
  demoDate.min = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  demoDate.addEventListener("input", () => {
    const day = new Date(demoDate.value + "T00:00").getDay();
    demoDate.setCustomValidity(day === 0 || day === 6 ? "Please choose a weekday (Monday to Friday)." : "");
  });
}
