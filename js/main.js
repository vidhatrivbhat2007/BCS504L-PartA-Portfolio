document.addEventListener("DOMContentLoaded", () => {
  // Highlight active page in top navigation
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((link) => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });

  // Print / Save PDF button on Resume page
  const printBtn = document.getElementById("printResumeBtn");
  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }

  // Contact form validation
  const form = document.getElementById("contactForm");
  const statusBox = document.getElementById("formStatus");

  if (form && statusBox) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("fullName")?.value.trim() || "";
      const email = document.getElementById("email")?.value.trim() || "";
      const phone = document.getElementById("phone")?.value.trim() || "";
      const role = document.getElementById("inquiryType")?.value || "";
      const gmail = document.getElementById("gmail")?.value.trim() || "";
      const message = document.getElementById("message")?.value.trim() || "";

      const digitsOnlyPhone = phone.replace(/\D/g, "");
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const gmailPattern = /^[^\s@]+@gmail\.com$/i;

      const errors = [];
      if (name.length < 2) errors.push("Enter your full name.");
      if (!emailPattern.test(email)) errors.push("Enter a valid email address.");
      if (!/^\d{10}$/.test(digitsOnlyPhone)) errors.push("Enter a 10-digit phone number.");
      if (!role) errors.push("Select an inquiry type.");
      if (!gmailPattern.test(gmail)) errors.push("Enter a valid @gmail.com address.");
      if (message.length < 10) errors.push("Write a message of at least 10 characters.");

      statusBox.className = "status-box";
      if (errors.length > 0) {
        statusBox.classList.add("error");
        statusBox.innerHTML = `<strong>Please fix:</strong> ${errors.join(" ")}`;
        return;
      }

      statusBox.classList.add("success");
      statusBox.innerHTML = `<strong>Success:</strong> Thank you, ${escapeHtml(name)} (${escapeHtml(role)}). Your inquiry from ${escapeHtml(gmail)} is validated.`;
      form.reset();
    });

    form.addEventListener("reset", () => {
      statusBox.className = "status-box";
      statusBox.textContent = "";
    });
  }

  // Optional project filter buttons (if present on projects.html)
  const filterButtons = document.querySelectorAll("[data-filter]");
  const projectCards = document.querySelectorAll("[data-category]");
  if (filterButtons.length > 0 && projectCards.length > 0) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const selected = btn.getAttribute("data-filter");
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        projectCards.forEach((card) => {
          const category = card.getAttribute("data-category");
          const show = selected === "all" || category === selected;
          card.style.display = show ? "" : "none";
        });
      });
    });
  }
});

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
