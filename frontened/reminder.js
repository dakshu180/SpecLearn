document.getElementById('backBtn').addEventListener('click', () => history.back());

const setReminderBtn = document.getElementById('setReminder');
const studyHoursInput = document.getElementById('studyHours');
const status = document.getElementById('reminderStatus');

setReminderBtn.addEventListener('click', () => {
  const hours = parseInt(studyHoursInput.value);
  if (!hours || hours < 1 || hours > 10) {
    status.textContent = 'Please enter a valid number between 1 and 10.';
    return;
  }
  // Save schedule to localStorage (simulate backend)
  localStorage.setItem('studyHours', hours);
  
  // Simple reminder notification example (browser Notification API)
  if ('Notification' in window) {
    if (Notification.permission === 'granted') {
      showNotification(hours);
    } else if (Notification.permission !== 'denied') {
      Notification.requestPermission().then(permission => {
        if (permission === 'granted') {
          showNotification(hours);
        }
      });
    }
  }
  status.textContent = `Reminder set for ${hours} hours per day!`;
});

function showNotification(hours) {
  new Notification('Study Reminder', {
    body: `Remember to study for ${hours} hour${hours > 1 ? 's' : ''} daily for best results!`,
    icon: 'https://cdn-icons-png.flaticon.com/512/2942/2942370.png'
  });
}
