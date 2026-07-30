document.getElementById('backBtn').addEventListener('click', () => {
  history.back();
});

const attendanceKey = (() => {
  const userStr = localStorage.getItem('user');
  if (!userStr) {
    alert('Please login first.');
    window.location.href = 'login.html';
    return null;
  }
  const user = JSON.parse(userStr);
  return 'attendance_' + user.mobile;
})();

if (!attendanceKey) throw new Error('User not logged in.');

let attendance = JSON.parse(localStorage.getItem(attendanceKey)) || [];
const markBtn = document.getElementById('markAttendanceBtn');
const statusText = document.getElementById('statusText');
const progressBar = document.getElementById('progressBar');
const progressContainer = document.getElementById('progressContainer');
const attendanceList = document.getElementById('attendanceList');

const today = new Date().toISOString().slice(0, 10);
const totalDays = 30;

function updateUI() {
  const attendanceCount = attendance.length;
  const percent = Math.min(100, Math.round((attendanceCount / totalDays) * 100));

  statusText.textContent = attendance.includes(today)
    ? `Attendance marked for today (${today}).`
    : `You have NOT marked attendance for today (${today}).`;

  progressBar.style.width = percent + '%';
  progressContainer.setAttribute('aria-valuenow', percent);

  if (attendance.includes(today)) {
    markBtn.disabled = true;
  } else {
    markBtn.disabled = false;
  }

  attendanceList.innerHTML = '';
  attendance.forEach(date => {
    const li = document.createElement('li');
    li.textContent = `Present on: ${date}`;
    attendanceList.appendChild(li);
  });
}

markBtn.addEventListener('click', () => {
  if (!attendance.includes(today)) {
    attendance.push(today);
    localStorage.setItem(attendanceKey, JSON.stringify(attendance));
    alert('Attendance marked successfully.');
    updateUI();
  }
});

// Initial UI update
updateUI();
