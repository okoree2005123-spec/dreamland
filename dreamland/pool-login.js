document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("Registration");

  form.addEventListener("submit", function (event) {
    const fullname = document.getElementById("fullname").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const age = document.getElementById("age").value.trim();
    const rate = document.querySelector("input[name='rate']:checked");

    if (!fullname || !phone || !email || !age || !rate) {
      event.preventDefault();
      alert("⚠️ Please fill all fields before registering!");
    }
  });
});