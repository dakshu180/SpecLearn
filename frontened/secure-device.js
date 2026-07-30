document.addEventListener('DOMContentLoaded', () => {
  const lockScreen = document.getElementById('lockScreen');
  const pinInput = document.getElementById('pinInput');
  const unlockBtn = document.getElementById('unlockBtn');
  const lockMessage = document.getElementById('lockMessage');
  const deviceInterface = document.getElementById('deviceInterface');
  const lockBtn = document.getElementById('lockBtn');
  const appButtons = document.querySelectorAll('.app-btn');
  const appContent = document.getElementById('appContent');
  const sessionTimer = document.getElementById('sessionTimer');

  const CORRECT_PIN = '1234'; // Set your PIN here - secure with backend for production

  let timerSeconds = 1800; // 30 minutes session

  function pad(num) {
    return num < 10 ? '0' + num : num;
  }

  function updateTimerDisplay() {
    const mins = Math.floor(timerSeconds / 60);
    const secs = timerSeconds % 60;
    sessionTimer.textContent = `${pad(mins)}:${pad(secs)}`;
  }

  let countdownInterval = null;

  function startSessionTimer() {
    updateTimerDisplay();
    countdownInterval = setInterval(() => {
      timerSeconds--;
      updateTimerDisplay();
      if (timerSeconds <= 0) {
        clearInterval(countdownInterval);
        alert('Session expired. Locking device.');
        lockDevice();
      }
    }, 1000);
  }

  function lockDevice() {
    deviceInterface.hidden = true;
    lockScreen.style.display = 'block';
    pinInput.value = '';
    lockMessage.textContent = '';
    timerSeconds = 1800; // Reset timer
    if (countdownInterval) clearInterval(countdownInterval);
  }

  function unlockDevice() {
    if (pinInput.value === CORRECT_PIN) {
      lockScreen.style.display = 'none';
      deviceInterface.hidden = false;
      lockMessage.textContent = '';
      startSessionTimer();
      loadApp('home');
    } else {
      lockMessage.textContent = 'Wrong PIN, try again.';
      pinInput.value = '';
      pinInput.focus();
    }
  }

  function loadApp(appName) {
    switch (appName) {
      case 'studyMaterials':
        appContent.innerHTML = '<h3>Study Materials</h3><ul><li>Math Basics PDF</li><li>Science Videos</li><li>Interactive Quizzes</li></ul>';
        break;
      case 'aiTutor':
        appContent.innerHTML = '<h3>AI Tutor</h3><p>Ask your questions freely!</p>';
        break;
      case 'attendance':
        appContent.innerHTML = '<h3>Attendance Tracker</h3><p>Mark and view your attendance here.</p>';
        break;
      default:
        appContent.innerHTML = '<h2>Welcome!</h2><p>Select an app to begin your study session.</p>';
    }
  }

  unlockBtn.addEventListener('click', unlockDevice);

  pinInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') unlockDevice();
  });

  lockBtn.addEventListener('click', () => {
    alert('Device locked.');
    lockDevice();
  });

  appButtons.forEach(button => {
    button.addEventListener('click', () => {
      loadApp(button.dataset.app);
    });
  });

  // Initialize locked state
  lockDevice();
});
