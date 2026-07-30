document.addEventListener('DOMContentLoaded', () => {
  const welcomeMsg = document.getElementById('welcomeMsg');
  const logoutBtn = document.getElementById('logoutBtn');
  const materialsContainer = document.getElementById('materialsContainer');
  const attendanceList = document.getElementById('attendanceList');
  const markAttendanceBtn = document.getElementById('markAttendanceBtn');
  const aiQuestionInput = document.getElementById('aiQuestion');
  const askAiBtn = document.getElementById('askAiBtn');
  const aiAnswerPara = document.getElementById('aiAnswer');
  const sessionInfo = document.getElementById('sessionInfo');

  // Load user info from localStorage
  let user = JSON.parse(localStorage.getItem('user'));
  if (!user || !user.mobile) {
    alert('Not logged in, redirecting...');
    window.location.href = 'login.html';
    return;
  }

  welcomeMsg.textContent = `Welcome, ${user.firstName}! Board: ${user.board.toUpperCase()}, Class: ${user.selectedClass}`;

  // Populate study materials (placeholder static content)
  materialsContainer.innerHTML = getMaterialsHTML(user.selectedClass);

  
  askAiBtn.addEventListener('click', async () => {
    const question = aiQuestionInput.value.trim();
    if (!question) {
      alert('Please enter a question for AI Tutor.');
      return;
    }

    aiAnswerPara.textContent = 'Thinking...';

    try {
      const res = await fetch('https://127.0.0.1:5000/api/ai-tutor', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({question})
      });
      const json = await res.json();
      if (res.ok) {
        aiAnswerPara.textContent = json.answer || 'Sorry, no answer found.';
      } else {
        aiAnswerPara.textContent = `Error: ${json.error || 'AI Tutor unavailable.'}`;
      }
    } catch {
      aiAnswerPara.textContent = 'Error contacting AI tutor. Try again later.';
    }
  });

  logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('user');
    alert('Logged out.');
    window.location.href = 'login.html';
  });

  function getMaterialsHTML(selectedClass) {
    const data = {
      nursery: ['Alphabet song video', 'Basic Shapes and Colors PDF', 'Interactive Storybook'],
      '1-5': ['Math basics PDF', 'Science videos', 'English grammar exercises'],
      '6-8': ['Advanced Math worksheets', 'History charts', 'Science lab tour'],
      '9-10': ['CBSE Physics book', 'Practice question papers', 'Interactive quizzes'],
      '11-12': ['Calculus notes', 'College prep guide', 'AI project tutorials']
    };
    const items = data[selectedClass] || [];
    return '<ul>' + items.map(item => `<li>${item}</li>`).join('') + '</ul>';
  }

  // Placeholder: show upcoming AI sessions info
  sessionInfo.textContent = 'Next AI Tutor sessions at 9:00 AM and 4:00 PM daily.';
});
// Call attendance API if user logged in & lecture completed
fetch('/api/attendance', {
  method: 'POST',
  headers: {'Content-Type': 'application/json'},
  body: JSON.stringify({ mobile: user.mobile, date: todayDate })
});
let totalDays = lectureDays.length;
let attendedDays = user.attendance.length;
let attendancePercent = Math.round((attendedDays / totalDays) * 100);
document.getElementById('attendancePercent').textContent = attendancePercent + '%';
const savedUser = localStorage.getItem('user');
if (!savedUser) {
  window.location.href = 'login.html';
} else {
  const user = JSON.parse(savedUser);
  const welcomeMsg = document.getElementById('welcomeMsg');

  // Append personalized user name in current UI language
  const lang = localStorage.getItem('userLang') || 'en';
  const userGreeting = {
    en: `Welcome, ${user.firstName}!`,
    hi: `स्वागत है, ${user.firstName}!`
  };
  welcomeMsg.textContent = userGreeting[lang] || userGreeting.en;
}

document.getElementById('logoutBtn').addEventListener('click', () => {
  localStorage.removeItem('user');
  alert('You have logged out.');
  window.location.href = 'login.html';
});
