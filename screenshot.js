let canvas, ctx;
let screenshotImg = null;
let currentTool = 'select';
let isDrawing = false;
let startX, startY;
let annotations = [];
let currentColor = '#ff0000';
let metadata = {};

const tools = {
  select: 'selectTool',
  highlight: 'highlightTool',
  arrow: 'arrowTool',
  text: 'textTool',
  redact: 'redactTool'
};

window.addEventListener('message', (event) => {
  if (event.data.action === 'initScreenshot') {
    metadata = event.data.metadata;
    initializeCanvas(event.data.screenshotUrl);
  }
});

function initializeCanvas(screenshotUrl) {
  canvas = document.getElementById('annotationCanvas');
  ctx = canvas.getContext('2d');
  
  const img = new Image();
  img.onload = () => {
    screenshotImg = img;
    canvas.width = img.width;
    canvas.height = img.height;
    redrawCanvas();
  };
  img.src = screenshotUrl;
  
  setupEventListeners();
}

function setupEventListeners() {
  Object.keys(tools).forEach(tool => {
    document.getElementById(tools[tool]).addEventListener('click', () => selectTool(tool));
  });
  
  document.getElementById('colorPicker').addEventListener('change', (e) => {
    currentColor = e.target.value;
  });
  
  document.getElementById('undoBtn').addEventListener('click', undo);
  document.getElementById('clearBtn').addEventListener('click', clearAll);
  document.getElementById('nextBtn').addEventListener('click', showBugReportForm);
  document.getElementById('cancelBtn').addEventListener('click', closeInterface);
  
  canvas.addEventListener('mousedown', handleMouseDown);
  canvas.addEventListener('mousemove', handleMouseMove);
  canvas.addEventListener('mouseup', handleMouseUp);
  
  document.getElementById('submitBtn').addEventListener('click', submitBugReport);
  document.getElementById('backBtn').addEventListener('click', hideBugReportForm);
  document.getElementById('cancelFormBtn').addEventListener('click', closeInterface);
}

function selectTool(tool) {
  currentTool = tool;
  Object.values(tools).forEach(id => {
    document.getElementById(id).classList.remove('active');
  });
  document.getElementById(tools[tool]).classList.add('active');
}

function handleMouseDown(e) {
  if (currentTool === 'select') return;
  
  isDrawing = true;
  const rect = canvas.getBoundingClientRect();
  startX = (e.clientX - rect.left) * (canvas.width / rect.width);
  startY = (e.clientY - rect.top) * (canvas.height / rect.height);
  
  if (currentTool === 'text') {
    const text = prompt('Enter text:');
    if (text) {
      annotations.push({
        type: 'text',
        x: startX,
        y: startY,
        text: text,
        color: currentColor
      });
      redrawCanvas();
    }
    isDrawing = false;
  }
}

function handleMouseMove(e) {
  if (!isDrawing || currentTool === 'select' || currentTool === 'text') return;
  
  const rect = canvas.getBoundingClientRect();
  const currentX = (e.clientX - rect.left) * (canvas.width / rect.width);
  const currentY = (e.clientY - rect.top) * (canvas.height / rect.height);
  
  redrawCanvas();
  
  ctx.strokeStyle = currentColor;
  ctx.fillStyle = currentColor;
  ctx.lineWidth = 3;
  
  if (currentTool === 'highlight') {
    ctx.globalAlpha = 0.3;
    ctx.fillRect(startX, startY, currentX - startX, currentY - startY);
    ctx.globalAlpha = 1.0;
  } else if (currentTool === 'arrow') {
    drawArrow(startX, startY, currentX, currentY);
  } else if (currentTool === 'redact') {
    ctx.fillStyle = '#000000';
    ctx.fillRect(startX, startY, currentX - startX, currentY - startY);
  }
}

function handleMouseUp(e) {
  if (!isDrawing || currentTool === 'select' || currentTool === 'text') return;
  
  const rect = canvas.getBoundingClientRect();
  const endX = (e.clientX - rect.left) * (canvas.width / rect.width);
  const endY = (e.clientY - rect.top) * (canvas.height / rect.height);
  
  annotations.push({
    type: currentTool,
    startX: startX,
    startY: startY,
    endX: endX,
    endY: endY,
    color: currentColor
  });
  
  isDrawing = false;
  redrawCanvas();
}

function drawArrow(fromX, fromY, toX, toY) {
  const headLength = 15;
  const angle = Math.atan2(toY - fromY, toX - fromX);
  
  ctx.beginPath();
  ctx.moveTo(fromX, fromY);
  ctx.lineTo(toX, toY);
  ctx.stroke();
  
  ctx.beginPath();
  ctx.moveTo(toX, toY);
  ctx.lineTo(toX - headLength * Math.cos(angle - Math.PI / 6), toY - headLength * Math.sin(angle - Math.PI / 6));
  ctx.lineTo(toX - headLength * Math.cos(angle + Math.PI / 6), toY - headLength * Math.sin(angle + Math.PI / 6));
  ctx.closePath();
  ctx.fillStyle = ctx.strokeStyle;
  ctx.fill();
}

function redrawCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  if (screenshotImg) {
    ctx.drawImage(screenshotImg, 0, 0);
  }
  
  annotations.forEach(annotation => {
    ctx.strokeStyle = annotation.color;
    ctx.fillStyle = annotation.color;
    ctx.lineWidth = 3;
    
    if (annotation.type === 'highlight') {
      ctx.globalAlpha = 0.3;
      ctx.fillRect(annotation.startX, annotation.startY, 
                   annotation.endX - annotation.startX, 
                   annotation.endY - annotation.startY);
      ctx.globalAlpha = 1.0;
    } else if (annotation.type === 'arrow') {
      drawArrow(annotation.startX, annotation.startY, annotation.endX, annotation.endY);
    } else if (annotation.type === 'redact') {
      ctx.fillStyle = '#000000';
      ctx.fillRect(annotation.startX, annotation.startY, 
                   annotation.endX - annotation.startX, 
                   annotation.endY - annotation.startY);
    } else if (annotation.type === 'text') {
      ctx.font = '16px Arial';
      ctx.fillStyle = annotation.color;
      ctx.fillText(annotation.text, annotation.x, annotation.y);
    }
  });
}

function undo() {
  annotations.pop();
  redrawCanvas();
}

function clearAll() {
  annotations = [];
  redrawCanvas();
}

function showBugReportForm() {
  document.querySelector('.canvas-container').classList.add('hidden');
  document.querySelector('.toolbar').classList.add('hidden');
  document.getElementById('bugReportForm').classList.remove('hidden');
  
  const metadataDisplay = document.getElementById('metadataDisplay');
  metadataDisplay.innerHTML = `
    <p><strong>URL:</strong> ${metadata.url}</p>
    <p><strong>Page Title:</strong> ${metadata.title}</p>
    <p><strong>Timestamp:</strong> ${new Date(metadata.timestamp).toLocaleString()}</p>
    <p><strong>Screen Resolution:</strong> ${metadata.screenResolution}</p>
  `;
}

function hideBugReportForm() {
  document.querySelector('.canvas-container').classList.remove('hidden');
  document.querySelector('.toolbar').classList.remove('hidden');
  document.getElementById('bugReportForm').classList.add('hidden');
}

async function submitBugReport() {
  const title = document.getElementById('title').value;
  const projectCode = document.getElementById('projectCode').value;
  const description = document.getElementById('description').value;
  const priority = document.getElementById('priority').value;
  
  if (!title || !projectCode || !description) {
    showStatus('Please fill in all required fields', 'error');
    return;
  }
  
  const annotatedScreenshot = canvas.toDataURL('image/png');
  
  const formData = {
    title,
    projectCode,
    description,
    priority,
    status: document.getElementById('status').value,
    milestone: document.getElementById('milestone').value,
    module: document.getElementById('module').value,
    efforts: parseInt(document.getElementById('efforts').value) || 100,
    assignedTo: [],
    assigner: [],
    metadata: metadata
  };
  
  showStatus('Submitting bug report...', 'info');
  document.getElementById('submitBtn').disabled = true;
  
  try {
    const response = await chrome.runtime.sendMessage({
      action: 'uploadAndSubmit',
      data: {
        screenshot: annotatedScreenshot,
        formData: formData
      }
    });
    
    if (response.success) {
      showStatus('Bug report submitted successfully!', 'success');
      setTimeout(() => {
        closeInterface();
      }, 2000);
    } else {
      showStatus(`Error: ${response.error}`, 'error');
      document.getElementById('submitBtn').disabled = false;
    }
  } catch (error) {
    showStatus(`Error: ${error.message}`, 'error');
    document.getElementById('submitBtn').disabled = false;
  }
}

function showStatus(message, type) {
  const statusEl = document.getElementById('statusMessage');
  statusEl.textContent = message;
  statusEl.className = `status-message ${type}`;
  statusEl.classList.remove('hidden');
}

function closeInterface() {
  window.parent.postMessage({ action: 'closeAnnotation' }, '*');
}
