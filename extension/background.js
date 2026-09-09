let sessionActive = false;
let sessionId = null;
let distractionSeconds = 0;
let trackingInterval = null;

// Listen for messages coming from the popup (Start/Stop button clicks)
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'START_SESSION') {
    startSession(message.token).then(sendResponse);
    return true; // keep the message channel open for async response
  }

  if (message.type === 'END_SESSION') {
    endSession(message.token).then(sendResponse);
    return true;
  }

  if (message.type === 'GET_STATUS') {
    sendResponse({ sessionActive, distractionSeconds });
  }
});

async function startSession(token) {
  try {
    const res = await fetch('http://localhost:5000/api/sessions/start', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });
    const data = await res.json();

    sessionId = data._id;
    sessionActive = true;
    distractionSeconds = 0;

    // Check the active tab every second
    trackingInterval = setInterval(checkActiveTab, 1000);

    return { success: true };
  } catch (err) {
    return { success: false, error: err.message };
  }
}

async function checkActiveTab() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  if (tab && tab.url && tab.url.includes('instagram.com')) {
    distractionSeconds += 1;
  }
}

async function endSession(token) {
  try {
    clearInterval(trackingInterval);
    sessionActive = false;

    const res = await fetch(`http://localhost:5000/api/sessions/${sessionId}/end`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ distractionSeconds }),
    });

    const data = await res.json();
    return { success: true, data };
  } catch (err) {
    return { success: false, error: err.message };
  }
}