// Helpers

function calculateProgress(data) {
  let filled = 0, total = 6;

  if (data.name) filled++;
  if (data.email) filled++;
  if (data.phone) filled++;
  if (data.education.length) filled++;
  if (data.skills.length) filled++;
  if (data.experience.length) filled++;

  return (filled / total) * 100;
}

function updateProgressBar(progress) {
  const bar = document.getElementById("progress");
  const text = document.getElementById("progressText");
  bar.style.width = `${progress}%`;
  text.innerText = `${Math.round(progress)}%`;
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePhone(phone) {
  return /^[0-9]{10}$/.test(phone);
}

function saveToLocal(data) {
  localStorage.setItem("resumeData", JSON.stringify(data));
}

function loadFromLocal() {
  return JSON.parse(localStorage.getItem("resumeData")) || null;
}
