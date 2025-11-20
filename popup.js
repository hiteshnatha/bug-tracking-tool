document.addEventListener('DOMContentLoaded', async () => {
  const settings = await chrome.storage.sync.get([
    'apiToken',
    'apiEndpoint',
    'ownerEmail',
    'ownerFirstName',
    'ownerLastName'
  ]);
  
  if (settings.apiToken) {
    document.getElementById('apiToken').value = settings.apiToken;
  }
  
  if (settings.apiEndpoint) {
    document.getElementById('apiEndpoint').value = settings.apiEndpoint;
  } else {
    document.getElementById('apiEndpoint').value = 'https://sam.smartdocsgpt.io/microservices/ticket';
  }
  
  if (settings.ownerEmail) {
    document.getElementById('ownerEmail').value = settings.ownerEmail;
  }
  
  if (settings.ownerFirstName) {
    document.getElementById('ownerFirstName').value = settings.ownerFirstName;
  }
  
  if (settings.ownerLastName) {
    document.getElementById('ownerLastName').value = settings.ownerLastName;
  }
  
  document.getElementById('saveBtn').addEventListener('click', saveSettings);
});

async function saveSettings() {
  const apiToken = document.getElementById('apiToken').value.trim();
  const apiEndpoint = document.getElementById('apiEndpoint').value.trim();
  const ownerEmail = document.getElementById('ownerEmail').value.trim();
  const ownerFirstName = document.getElementById('ownerFirstName').value.trim();
  const ownerLastName = document.getElementById('ownerLastName').value.trim();
  
  if (!apiToken) {
    showStatus('Please enter an API token', 'error');
    return;
  }
  
  if (!ownerEmail || !ownerFirstName || !ownerLastName) {
    showStatus('Please fill in all owner information fields', 'error');
    return;
  }
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(ownerEmail)) {
    showStatus('Please enter a valid email address', 'error');
    return;
  }
  
  await chrome.storage.sync.set({
    apiToken,
    apiEndpoint: apiEndpoint || 'https://sam.smartdocsgpt.io/microservices/ticket',
    ownerEmail,
    ownerFirstName,
    ownerLastName
  });
  
  showStatus('Settings saved successfully!', 'success');
}

function showStatus(message, type) {
  const statusEl = document.getElementById('statusMessage');
  statusEl.textContent = message;
  statusEl.className = `status-message ${type}`;
  statusEl.classList.remove('hidden');
  
  setTimeout(() => {
    statusEl.classList.add('hidden');
  }, 3000);
}
