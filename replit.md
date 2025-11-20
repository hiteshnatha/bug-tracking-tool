# Bug Reporter Chrome Extension

## Project Overview
A Chrome extension that allows users to capture screenshots, annotate them with various tools, and submit bug reports directly to a custom API endpoint. The extension works universally across all websites and includes automatic metadata collection.

## Current State
**Status**: MVP Complete ✓  
**Version**: 1.0.0  
**Last Updated**: November 20, 2025

The extension is fully functional with all core features implemented:
- Screenshot capture with keyboard shortcut (Ctrl+Shift+E)
- Full annotation toolkit (highlight, arrow, text, redaction)
- Bug report form with API integration
- Settings popup for configuration
- Development test server running on port 5000

## Recent Changes (November 20, 2025)
1. Created complete Chrome extension structure with Manifest V3
2. Implemented background service worker for command handling and API submission
3. Built content script for screenshot capture and overlay injection
4. Developed full annotation interface with canvas-based drawing tools
5. Created comprehensive bug report form with all required fields
6. Integrated API submission with metadata appending
7. Added settings popup for API token and user configuration
8. Generated extension icons (16x16, 48x48, 128x128)
9. Set up development environment with test page and HTTP server
10. Added complete documentation in README.md

## Project Architecture

### Extension Components
- **manifest.json**: Chrome Extension Manifest V3 configuration
- **background.js**: Service worker handling keyboard shortcuts, screenshot capture, and API communication
- **content.js**: Content script injected into web pages to initialize capture mode
- **screenshot.html/js**: Full-screen annotation interface with drawing tools
- **popup.html/js**: Extension settings and configuration UI

### Key Features
1. **Keyboard Shortcut**: Ctrl+Shift+E (Cmd+Shift+E on Mac) triggers screenshot capture
2. **Annotation Tools**:
   - Select tool (default)
   - Highlight with opacity
   - Arrows with proper arrowheads
   - Text annotations
   - Redaction (black boxes)
   - Color picker
   - Undo and clear functions
3. **Metadata Collection**: Automatically captures URL, page title, timestamp, browser info, screen resolution
4. **API Integration**: Submits to configurable endpoint with Bearer token authentication

### File Structure
```
.
├── manifest.json           # Extension configuration
├── background.js          # Service worker
├── content.js/css         # Content script
├── screenshot.html/js     # Annotation UI
├── annotation.css         # Annotation styles
├── popup.html/js/css      # Settings UI
├── icons/                 # Extension icons
├── test-page.html         # Development test page
├── generate_icons.py      # Icon generator script
└── README.md              # Documentation
```

## User Preferences
No specific user preferences recorded yet.

## API Configuration
- **Default Endpoint**: https://sam.smartdocsgpt.io/microservices/ticket
- **Authentication**: Bearer token (configured per user)
- **Payload Structure**: JSON with ticket details and base64 screenshot attachment

## Development Setup
- **Language**: JavaScript (ES6+)
- **Environment**: Chrome Extension Manifest V3
- **Test Server**: Python HTTP server on port 5000
- **Dependencies**: None (vanilla JavaScript)

## Installation & Usage
See README.md for complete installation instructions and usage guide.

## Next Steps (Future Enhancements)
- Add console error log capture and attach to bug reports
- Implement network activity recording for failed requests
- Add template system for common bug types
- Create issue history view within extension popup
- Add ability to edit and re-submit failed uploads
- Implement draft saving for incomplete reports
- Add keyboard shortcuts for annotation tools
- Support for multiple screenshot captures in one report
