document.addEventListener('DOMContentLoaded', () => {
  const boardSelect = document.getElementById('boardSelect');
  const submitBtn = document.getElementById('submitBtn');

  // Check if board already selected
  const savedBoard = localStorage.getItem('selectedBoard');

  if (savedBoard) {
    // Disable selection and button if already selected
    boardSelect.value = savedBoard;
    boardSelect.disabled = true;
    submitBtn.disabled = true;
    alert(`You have already selected the board: ${savedBoard.toUpperCase()}. You cannot change it now.`);
    // You can redirect straight to dashboard here after testing, for now keep it here for dev
  }

  document.getElementById('boardForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const board = boardSelect.value;
    if (!board) {
      alert('Please select a board to continue.');
      return;
    }

    if (!localStorage.getItem('selectedBoard')) {
      // Save board selection
      localStorage.setItem('selectedBoard', board);
      alert(`Board ${board.toUpperCase()} selected successfully!`);
      // Simulate redirect to dashboard after selection
      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 1000);
    } else {
      alert('Board selection is locked and cannot be changed.');
    }
  });
});
