document.addEventListener("DOMContentLoaded", () => {
  const hireBtn = document.getElementById("hireMeBtn");
  const services = document.getElementById("services");

  if (hireBtn && services) {
    hireBtn.addEventListener("click", () => {
      services.scrollIntoView({ behavior: "smooth" });
    });
  }
});
