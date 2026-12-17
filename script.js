document.getElementById("year").textContent = new Date().getFullYear();

const inquiryForm = document.getElementById("project-inquiry-form");

if (inquiryForm instanceof HTMLFormElement) {
  inquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(inquiryForm);
    const name = String(formData.get("name") ?? "").trim();
    const contact = String(formData.get("contact") ?? "").trim();
    const description = String(formData.get("description") ?? "").trim();
    const subject = `Website inquiry from ${name}`;
    const body = [
      `Name: ${name}`,
      `Best contact: ${contact}`,
      "",
      "What they want to build:",
      description,
    ].join("\n");

    window.location.href = `mailto:jbiggs2575@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}
