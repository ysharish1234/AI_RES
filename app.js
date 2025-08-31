let resumeData = loadFromLocal() || {
  name: "",
  email: "",
  phone: "",
  education: [],
  skills: [],
  experience: []
};

let step = 0;
const chat = document.getElementById("chat");
const input = document.getElementById("userInput");

function addMessage(text, sender = "bot") {
  const div = document.createElement("div");
  div.className = sender === "bot" 
    ? "bg-blue-100 dark:bg-blue-900 p-2 rounded-lg text-gray-900 dark:text-gray-100"
    : "bg-green-100 dark:bg-green-900 p-2 rounded-lg text-right text-gray-900 dark:text-gray-100";
  div.innerText = text;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;

  if (sender === "bot") speak(text);
}

function nextQuestion(answer) {
  if (step === 0) resumeData.name = answer;
  else if (step === 1 && validateEmail(answer)) resumeData.email = answer;
  else if (step === 2 && validatePhone(answer)) resumeData.phone = answer;
  else if (step === 3) resumeData.education.push(answer);
  else if (step === 4) resumeData.skills.push(answer);
  else if (step === 5) resumeData.experience.push({ role: answer, company: "Company", duration: "Year" });

  step++;
  saveToLocal(resumeData);
  updateProgressBar(calculateProgress(resumeData));
  updatePreview();

  const questions = [
    "What’s your full name?",
    "Your email address?",
    "Your phone number?",
    "Tell me about your education (e.g., B.Tech CSE, XYZ University, 2025).",
    "List a skill (e.g., JavaScript, Python, Communication).",
    "Describe your work experience (e.g., Software Intern at ABC, 2023 - 2024).",
    "All done 🎉 Want to download your resume?"
  ];

  if (step < questions.length) addMessage(questions[step]);
}

function updatePreview() {
  const preview = document.getElementById("resumePreview");
  preview.innerHTML = `
    <h2 class="text-lg font-bold">${resumeData.name || "Your Name"}</h2>
    <p>${resumeData.email || ""} | ${resumeData.phone || ""}</p>
    <hr class="my-2">
    <h3 class="font-semibold">Education</h3>
    <ul>${resumeData.education.map(e => `<li>${e}</li>`).join("")}</ul>
    <h3 class="font-semibold">Skills</h3>
    <ul>${resumeData.skills.map(s => `<li>${s}</li>`).join("")}</ul>
    <h3 class="font-semibold">Experience</h3>
    <ul>${resumeData.experience.map(e => `<li>${e.role} at ${e.company} (${e.duration})</li>`).join("")}</ul>
  `;
}

// Event Listeners
document.getElementById("sendBtn").addEventListener("click", () => {
  const val = input.value.trim();
  if (!val) return;
  addMessage(val, "user");
  input.value = "";
  nextQuestion(val);
});

document.getElementById("micBtn").addEventListener("click", () => {
  startListening((text) => {
    input.value = text;
    document.getElementById("sendBtn").click();
  });
});

document.getElementById("downloadBtn").addEventListener("click", () => {
  exportToPDF(resumeData);
});

// Dark mode toggle
document.getElementById("themeToggle").addEventListener("click", () => {
  document.documentElement.classList.toggle("dark");
});

// Start Conversation
addMessage("👋 Welcome to Resume Smarter! Let’s build your professional resume. What’s your full name?");
