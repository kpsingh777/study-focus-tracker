// Save the token into chrome.storage so background.js can use it later
document.getElementById('saveTokenBtn').addEventListener('click', () => {
  const token = document.getElementById('tokenInput').value;
  chrome.storage.local.set({ authToken: token }, () => {
    document.getElementById('status').innerText = 'Token saved!';
  });
});

// Start session button
document.getElementById('startBtn').addEventListener('click', async () => {
  const { authToken } = await chrome.storage.local.get('authToken');

  if (!authToken) {
    document.getElementById('status').innerText = 'Please save your token first';
    return;
  }

  chrome.runtime.sendMessage({ type: 'START_SESSION', token: authToken }, (response) => {
    if (response.success) {
      document.getElementById('status').innerText = 'Tracking started...';
    } else {
      document.getElementById('status').innerText = 'Error starting session';
    }
  });
});

// End session button
document.getElementById('endBtn').addEventListener('click', async () => {
  const { authToken } = await chrome.storage.local.get('authToken');

  chrome.runtime.sendMessage({ type: 'END_SESSION', token: authToken }, (response) => {
    if (response.success) {
      document.getElementById('status').innerText =
        `Session saved! Distraction: ${response.data.distractionSeconds}s`;
    } else {
      document.getElementById('status').innerText = 'Error ending session';
    }
  });
});

// When popup opens, show current tracking status
window.addEventListener('DOMContentLoaded', () => {
  chrome.runtime.sendMessage({ type: 'GET_STATUS' }, (response) => {
    if (response.sessionActive) {
      document.getElementById('status').innerText =
        `Tracking... (${response.distractionSeconds}s on Instagram)`;
    }
  });
});