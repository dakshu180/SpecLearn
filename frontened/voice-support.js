document.getElementById('backBtn').addEventListener('click', () => history.back());

const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');
const transcriptDiv = document.getElementById('transcript');

let recognition;

if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  recognition = new SpeechRecognition();
  recognition.continuous = true;
  recognition.interimResults = true;
  recognition.lang = 'en-US';

  recognition.onresult = (event) => {
    let transcript = '';
    for (let i = event.resultIndex; i < event.results.length; i++) {
      transcript += event.results[i][0].transcript;
    }
    transcriptDiv.textContent = transcript;
  };

  recognition.onerror = (event) => {
    console.error('Recognition error', event.error);
  };

  recognition.onend = () => {
    startBtn.disabled = false;
    stopBtn.disabled = true;
  };

  startBtn.onclick = () => {
    recognition.start();
    startBtn.disabled = true;
    stopBtn.disabled = false;
    transcriptDiv.textContent = 'Listening...';
  };

  stopBtn.onclick = () => {
    recognition.stop();
  };

} else {
  transcriptDiv.textContent = 'Speech recognition not supported in this browser.';
  startBtn.disabled = true;
}
