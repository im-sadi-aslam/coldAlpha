document.getElementById("ageForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const day = parseInt(document.getElementById("day").value);
  const month = parseInt(document.getElementById("month").value) - 1;
  const year = parseInt(document.getElementById("year").value);

  const birthDate = new Date(year, month, day);
  const today = new Date();

  if (birthDate > today) {
    document.getElementById("result").innerHTML = "❌ Invalid Date: You haven't been born yet!";
    return;
  }

  let ageYear = today.getFullYear() - birthDate.getFullYear();
  let ageMonth = today.getMonth() - birthDate.getMonth();
  let ageDay = today.getDate() - birthDate.getDate();

  if (ageDay < 0) {
    ageMonth--;
    ageDay += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
  }

  if (ageMonth < 0) {
    ageYear--;
    ageMonth += 12;
  }

  document.getElementById("result").innerHTML = `
    ✅ You are <strong>${ageYear}</strong> years, <strong>${ageMonth}</strong> months, and <strong>${ageDay}</strong> days old.
  `;
});
