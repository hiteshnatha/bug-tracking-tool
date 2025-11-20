chrome.commands.onCommand.addListener((command) => {
  if (command === 'capture-screenshot') {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]) {
        chrome.tabs.sendMessage(tabs[0].id, { action: 'startCapture' });
      }
    });
  }
});

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'captureVisibleTab') {
    chrome.tabs.captureVisibleTab(null, { format: 'png' }, (dataUrl) => {
      sendResponse({ screenshotUrl: dataUrl });
    });
    return true;
  }
  
  if (request.action === 'uploadAndSubmit') {
    handleTicketSubmission(request.data)
      .then(response => sendResponse({ success: true, response }))
      .catch(error => sendResponse({ success: false, error: error.message }));
    return true;
  }
});

async function handleTicketSubmission(data) {
  const { screenshot, formData } = data;
  
  const settings = await chrome.storage.sync.get(['apiToken', 'apiEndpoint', 'ownerEmail', 'ownerFirstName', 'ownerLastName']);
  
  const apiEndpoint = settings.apiEndpoint || 'https://sam.smartdocsgpt.io/microservices/ticket';
  const apiToken = settings.apiToken || '';
  
  let attachments = [];
  
  if (screenshot) {
    const filename = `screenshot_${Date.now()}.png`;
    const documentId = generateDocumentId();
    
    const base64Data = screenshot.split(',')[1];
    
    attachments.push({
      documentid: documentId,
      filename: filename,
      filetype: 'png',
      createdate: Date.now().toString(),
      isUploading: false,
      data: base64Data
    });
  }
  
  const ticketData = {
    title: formData.title,
    projectCode: formData.projectCode,
    description: formData.description,
    workspace: formData.workspace || '',
    status: formData.status || 'Open',
    priority: formData.priority,
    type: formData.type || '',
    milestone: formData.milestone,
    module: formData.module,
    assignedTo: formData.assignedTo || [],
    owner: {
      email: settings.ownerEmail || 'user@example.com',
      firstName: settings.ownerFirstName || 'User',
      lastName: settings.ownerLastName || 'Name'
    },
    efforts: formData.efforts || 100,
    attachments: attachments,
    eta: formData.eta || new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    assigner: formData.assigner || []
  };
  
  const metadata = {
    url: formData.metadata.url,
    userAgent: formData.metadata.userAgent,
    timestamp: formData.metadata.timestamp,
    screenResolution: formData.metadata.screenResolution
  };
  
  ticketData.description += `\n\n---\n**Metadata:**\n- URL: ${metadata.url}\n- Timestamp: ${metadata.timestamp}\n- User Agent: ${metadata.userAgent}\n- Screen: ${metadata.screenResolution}`;
  
  const response = await fetch(apiEndpoint, {
    method: 'POST',
    headers: {
      'accept': 'application/json, text/plain, */*',
      'authorization': `Bearer ${apiToken}`,
      'content-type': 'application/json'
    },
    body: JSON.stringify(ticketData)
  });
  
  if (!response.ok) {
    throw new Error(`API request failed: ${response.status} ${response.statusText}`);
  }
  
  return await response.json();
}

function generateDocumentId() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < 32; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}
