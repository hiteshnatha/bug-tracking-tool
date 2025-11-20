let isCapturing = false;
let annotationFrame = null;

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'startCapture') {
    if (!isCapturing) {
      startScreenshotCapture();
    }
  }
});

async function startScreenshotCapture() {
  isCapturing = true;
  
  const response = await chrome.runtime.sendMessage({ action: 'captureVisibleTab' });
  
  if (response && response.screenshotUrl) {
    showAnnotationInterface(response.screenshotUrl);
  }
}

function showAnnotationInterface(screenshotUrl) {
  if (annotationFrame) {
    annotationFrame.remove();
  }
  
  annotationFrame = document.createElement('iframe');
  annotationFrame.id = 'bug-reporter-annotation-frame';
  annotationFrame.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    border: none;
    z-index: 2147483647;
    background: rgba(0, 0, 0, 0.9);
  `;
  
  const pageMetadata = {
    url: window.location.href,
    title: document.title,
    userAgent: navigator.userAgent,
    timestamp: new Date().toISOString(),
    screenResolution: `${window.screen.width}x${window.screen.height}`
  };
  
  annotationFrame.src = chrome.runtime.getURL('screenshot.html');
  
  annotationFrame.onload = () => {
    annotationFrame.contentWindow.postMessage({
      action: 'initScreenshot',
      screenshotUrl: screenshotUrl,
      metadata: pageMetadata
    }, '*');
  };
  
  document.body.appendChild(annotationFrame);
  
  window.addEventListener('message', (event) => {
    if (event.data.action === 'closeAnnotation') {
      closeAnnotationInterface();
    }
  });
}

function closeAnnotationInterface() {
  if (annotationFrame) {
    annotationFrame.remove();
    annotationFrame = null;
  }
  isCapturing = false;
}
