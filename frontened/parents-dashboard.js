document.addEventListener('DOMContentLoaded', () => {
  const logoutBtn = document.getElementById('logoutBtn');
  const attendanceList = document.getElementById('attendanceList');
  const scholarshipStatus = document.getElementById('scholarshipStatus');
  const materialsAccessList = document.getElementById('materialsAccessList');

  // Normally user info for guardian is linked with ward; here we simulate by using stored user data
  let user = JSON.parse(localStorage.getItem('user'));
  if (!user || !user.mobile) {
    alert('Please log in first!');
    window.location.href = 'login.html';
    return;
  }

  // Load attendance from backend or localStorage (mock here)
  let attendanceRecords = user.attendance || [];
  if (attendanceRecords.length === 0) {
    attendanceList.innerHTML = '<li>No attendance records available.</li>';
  } else {
    attendanceList.innerHTML = attendanceRecords.map(date => `<li>${date}</li>`).join('');
  }

  // Load scholarship status from backend or localStorage (mock)
  scholarshipStatus.textContent = user.scholarshipStatus || 'You have not applied for any scholarship yet.';

  // Load study materials access - mock data for example
  const materialsAccessed = ['Math basics PDF', 'Science videos', 'English grammar exercises'];
  if (materialsAccessed.length === 0) {
    materialsAccessList.innerHTML = '<li>No study materials accessed yet.</li>';
  } else {
    materialsAccessList.innerHTML = materialsAccessed.map(item => `<li>${item}</li>`).join('');
  }

  logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('user');
    alert('Logged out.');
    window.location.href = 'login.html';
  });
});
