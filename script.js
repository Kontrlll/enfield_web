document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
  const form = document.getElementById("applicationForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const result = document.getElementById("formResult");
      if (result) {
        result.innerHTML = "<strong>Application submitted.</strong> Thank you for applying to Enfield Dev Ltd. In a real website, this form would send your details to the recruitment team.";
      }
      form.reset();
    });
  }
});