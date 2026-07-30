document.addEventListener('DOMContentLoaded', () => {
  const logoutBtn = document.getElementById('logoutBtn');
  const scholarshipForm = document.getElementById('scholarshipForm');
  const appMessage = document.getElementById('appMessage');
  const scholarshipStatus = document.getElementById('scholarshipStatus');

  let user = JSON.parse(localStorage.getItem('user'));
  if (!user || !user.mobile) {
    alert('Please login first!');
    window.location.href = 'login.html';
    return;
  }

  // Placeholder for scholarship application data
  let scholarshipData = null;

  // Load saved scholarship data from backend or localStorage (extend with backend API later)
  function loadScholarshipStatus() {
    // For now, no backend API, will show default message
    scholarshipStatus.textContent = scholarshipData ? 
      `Your application status: ${scholarshipData.status ||}` : 
      'You have applied for 1 scholarship yet.';
  }

  loadScholarshipStatus();

  scholarshipForm.addEventListener('submit', (e) => {
    e.preventDefault();
    appMessage.textContent = '';

    const guardianName = scholarshipForm.guardianName.value.trim();
    const annualIncome = scholarshipForm.annualIncome.value.trim();
    const documents = scholarshipForm.documents.files;

    if (!guardianName || !annualIncome || isNaN(Number(annualIncome))) {
      appMessage.style.color = 'tomato';
      appMessage.textContent = 'Please fill all required fields correctly.';
      return;
    }

    // For demo, simulate successful submission and approval
    appMessage.style.color = '#3a7d44';
    appMessage.textContent = 'Application submitted successfully!';

    // Save mock data
    scholarshipData = {
      guardianName,
      annualIncome: Number(annualIncome),
      status: 'Pending',
      appliedOn: new Date().toISOString(),
      documentsCount: documents.length
    };

    loadScholarshipStatus();

    // Clear form inputs and files
    scholarshipForm.reset();
  });

  logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('user');
    alert('Logged out successfully.');
    window.location.href = 'login.html';
  });
});
