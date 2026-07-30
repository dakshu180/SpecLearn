document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  const disabilitySelect = document.getElementById('disabilityType');
  const customDisabilityContainer = document.getElementById('customDisabilityContainer');
  const customDisabilityInput = document.getElementById('customDisability');
  const messageDiv = document.getElementById('message');

  // Show/hide custom disability textarea on select change
  disabilitySelect.addEventListener('change', () => {
    if (disabilitySelect.value === 'custom') {
      customDisabilityContainer.style.display = 'block';
      customDisabilityInput.setAttribute('required', 'true');
    } else {
      customDisabilityContainer.style.display = 'none';
      customDisabilityInput.removeAttribute('required');
    }
  });

  // Redirect if user already logged in
  const user = JSON.parse(localStorage.getItem('user'));
  if (user && user.mobile) {
    messageDiv.textContent = `Welcome back, ${user.firstName}! Redirecting...`;
    setTimeout(() => window.location.href = 'dashboard.html', 1500);
    return;
  }

  loginForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    messageDiv.textContent = '';
    messageDiv.style.color = '#a9ff83';

    const firstName = loginForm.firstName.value.trim();
    const lastName = loginForm.lastName.value.trim();
    const mobile = loginForm.mobile.value.trim();
    let disabilityType = disabilitySelect.value;
    const customDisability = customDisabilityInput.value.trim();
    const board = loginForm.boardSelect.value;
    const selectedClass = loginForm.classSelect.value;

    // If custom disability, use textarea value
    if (disabilityType === 'custom') {
      if (!customDisability) {
        messageDiv.style.color = 'tomato';
        messageDiv.textContent = 'Please specify your disabilities in the text box.';
        return;
      }
      disabilityType = customDisability; // Override with custom description
    }

    // Basic validations
    if (!firstName || !lastName || !mobile.match(/^\d{10}$/) || !disabilityType || !board || !selectedClass) {
      messageDiv.style.color = 'tomato';
      messageDiv.textContent = 'Please fill all fields correctly.';
      return;
    }

    try {
      const response = await fetch('http://127.0.0.1:5000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ firstName, lastName, mobile, disabilityType, board, selectedClass }),
      });
      const data = await response.json();
      if (response.ok) {
        // Save user locally
        localStorage.setItem('user', JSON.stringify({ firstName, lastName, mobile, disabilityType, board, selectedClass, attendance: [] }));
        messageDiv.style.color = '#a9ff83';
        messageDiv.textContent = 'Registration successful! Redirecting...';
        setTimeout(() => window.location.href = 'dashboard.html', 1500);
		localStorage.setItem('disabilityType', user.disabilityType);
		const disability = user.disabilityType;
if (disability === "hearing") {
  window.location.href = "dashboard-hearing.html";
} else {
  window.location.href = "dashboard.html";
}

      } else {
        messageDiv.style.color = 'tomato';
        messageDiv.textContent = `Error: ${data.error || 'Registration failed.'}`;
      }
    } catch (error) {
      messageDiv.style.color = 'tomato';
      messageDiv.textContent = 'Network error. Please check your backend server and try again.';
    }
  });
});
localStorage.setItem('user', JSON.stringify(response.user));
const user = localStorage.getItem('user');
if (!user) window.location.href = 'login.html'; // redirect if not logged in
