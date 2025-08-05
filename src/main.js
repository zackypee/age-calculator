import './style.css'
window.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("calculateBtn");
  if (btn) {
    btn.addEventListener("click", calculateAge);
  }
});

function calculateAge() {
  const dobInput = document.getElementById("dob").value;
  const todayInput = document.getElementById("today").value;

  if (!dobInput || !todayInput) {
    alert("Please select both dates!");
    return;
  }

  const dob = new Date(dobInput);
  const today = new Date(todayInput);

  // Calculate age difference
  let ageYears = today.getFullYear() - dob.getFullYear();
  let ageMonths = today.getMonth() - dob.getMonth();
  let ageDays = today.getDate() - dob.getDate();

  if (ageDays < 0) {
    ageMonths -= 1;
    ageDays += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
  }

  if (ageMonths < 0) {
    ageYears -= 1;
    ageMonths += 12;
  }

  // Calculate next birthday
  let nextBirthdayYear = today.getFullYear();
  const nextBirthday = new Date(dob);
  nextBirthday.setFullYear(nextBirthdayYear);

  if (nextBirthday < today) {
    nextBirthday.setFullYear(nextBirthdayYear + 1);
  }

  const diffTime = nextBirthday - today;
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  const nbMonths = Math.floor(diffDays / 30);
  const nbDays = diffDays % 30;

  // Output
  document.getElementById("age").innerHTML =
    `<span class="text-3xl text-orange-500 font-bold">${ageYears}</span> Year<br>` +
    `<span class="text-sm">${ageMonths} Months | ${ageDays} Days</span>`;

  document.getElementById("next-birthday").innerHTML =
    `<span class="text-sm">${nbMonths} Months | ${nbDays} Days</span>`;
}
