document.addEventListener('DOMContentLoaded', () => {
  const logoutBtn = document.getElementById('logoutBtn');
  const assignmentsList = document.getElementById('assignmentsList');
  const assignmentSelect = document.getElementById('assignmentSelect');
  const submitForm = document.getElementById('submitForm');
  const submitMessage = document.getElementById('submitMessage');
  const feedbackList = document.getElementById('feedbackList');

  let user = JSON.parse(localStorage.getItem('user'));
  if (!user || !user.mobile) {
    alert('Please login first!');
    window.location.href = 'login.html';
    return;
  }

  // Sample assignments data - replace with backend fetch
  const assignments = [
    { id: "assign1", title: "Math Worksheet - Fractions", dueDate: "2025-12-05" },
    { id: "assign2", title: "Science Project - Water Cycle", dueDate: "2025-12-10" },
    { id: "assign3", title: "English Essay - My Day", dueDate: "2025-12-12" }
  ];

  // Sample feedbacks - replace with backend data
  const feedbacks = [
    { assignmentId: "assign1", grade: "A-", comment: "Well done! Great understanding of fractions." },
    { assignmentId: "assign2", grade: "B+", comment: "Good effort! Add more on evaporation." }
  ];

  // Populate assignments list
  assignmentsList.innerHTML = assignments.map(a => `<li><strong>${a.title}</strong> (Due: ${a.dueDate})</li>`).join('');
  
  // Populate assignment select
  assignmentSelect.innerHTML += assignments.map(a => `<option value="${a.id}">${a.title} (Due: ${a.dueDate})</option>`).join('');

  // Populate feedback list
  function renderFeedback() {
    if(feedbacks.length === 0) {
      feedbackList.innerHTML = '<li>No feedback available yet.</li>';
    } else {
      feedbackList.innerHTML = feedbacks.map(f => {
        const assignment = assignments.find(a => a.id === f.assignmentId);
        return `<li><strong>${assignment ? assignment.title : 'Unknown Assignment'}</strong>: Grade ${f.grade}<br/>Comment: ${f.comment}</li>`;
      }).join('');
    }
  }

  renderFeedback();

  // Submit new assignment (simulation)
  submitForm.addEventListener('submit', (e) => {
    e.preventDefault();
    submitMessage.textContent = '';

    const selectedAssignmentId = assignmentSelect.value;
    const submissionText = submitForm.submissionText.value.trim();
    const files = submitForm.submissionFile.files;

    if(!selectedAssignmentId){
      submitMessage.style.color = 'tomato';
      submitMessage.textContent = 'Please select an assignment to submit.';
      return;
    }

    if(!submissionText && files.length === 0) {
      submitMessage.style.color = 'tomato';
      submitMessage.textContent = 'Please provide submission text or upload files.';
      return;
    }

    // Here you would send data to the backend API

    submitMessage.style.color = 'green';
    submitMessage.textContent = 'Assignment submitted successfully!';

    // Reset form
    submitForm.reset();
  });

  logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('user');
    alert('Logged out successfully!');
    window.location.href = 'login.html';
  });
});
