# Bug Reporter Chrome Extension

A Chrome extension for capturing screenshots, annotating issues, and submitting bug reports directly to your API endpoint.

## Features

- **Keyboard Shortcut Activation**: Press `Ctrl+Shift+E` (or `Cmd+Shift+E` on Mac) to trigger bug reporting mode
- **Screenshot Capture**: Automatically captures the visible portion of the current page
- **Annotation Tools**:
  - Highlight areas
  - Draw arrows
  - Add text annotations
  - Redact sensitive information
- **Automatic Metadata Collection**: Captures URL, page title, timestamp, browser info, and screen resolution
- **Direct API Submission**: Submits bug reports with annotated screenshots to your configured API endpoint
- **Universal**: Works on any website without domain restrictions

## Installation

### 1. Create Icon Files

Before loading the extension, you need to create icon files. You can either:

**Option A: Use the icon generator**
1. Open `icons/create_icons.html` in a browser
2. Right-click each canvas and save as:
   - `icon16.png` (16x16)
   - `icon48.png` (48x48)
   - `icon128.png` (128x128)
3. Save all icons in the `icons/` directory

**Option B: Create custom icons**
- Create three PNG files: `icon16.png`, `icon48.png`, and `icon128.png`
- Place them in the `icons/` directory
- Recommended: Use a simple "B" letter or bug icon with a blue background

**Option C: Use provided SVG as template**
- Use `icons/icon.svg` as a template and convert to PNG at different sizes

### 2. Load Extension in Chrome

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable "Developer mode" using the toggle in the top right corner
3. Click "Load unpacked" button
4. Select the extension directory (the folder containing `manifest.json`)
5. The Bug Reporter extension should now appear in your extensions list

### 3. Configure Settings

1. Click the Bug Reporter extension icon in your Chrome toolbar
2. Fill in the required settings:
   - **API Token**: Your Bearer token for API authentication
   - **API Endpoint**: Default is `https://sam.smartdocsgpt.io/microservices/ticket`
   - **Owner Email**: Your email address
   - **Owner First Name**: Your first name
   - **Owner Last Name**: Your last name
3. Click "Save Settings"

## Usage

1. Navigate to any webpage where you want to report a bug
2. Press `Ctrl+Shift+E` (Windows/Linux) or `Cmd+Shift+E` (Mac)
3. The page will be captured and the annotation interface will appear
4. Use the toolbar to annotate the screenshot:
   - **Select Tool**: Default cursor for navigation
   - **Highlight Tool**: Draw semi-transparent highlight boxes
   - **Arrow Tool**: Draw arrows to point out specific areas
   - **Text Tool**: Add text annotations (click to place, enter text in prompt)
   - **Redact Tool**: Black out sensitive information
   - **Color Picker**: Change annotation color
   - **Undo**: Remove last annotation
   - **Clear All**: Remove all annotations
5. Click "Next: Report Bug" when finished annotating
6. Fill out the bug report form:
   - Title (required)
   - Project Code (required)
   - Description (required)
   - Priority (High/Medium/Low/Critical)
   - Status (Open/In Progress/Blocked)
   - Milestone
   - Module
   - Efforts (hours)
7. Review the automatically captured metadata
8. Click "Submit Bug Report"
9. Wait for confirmation of successful submission

## Testing

Open `test-page.html` in your browser to see installation instructions and try the extension on a sample page.

## Project Structure

```
.
├── manifest.json           # Chrome extension configuration
├── background.js          # Service worker for handling commands and API calls
├── content.js            # Content script injected into web pages
├── content.css           # Styles for content script elements
├── screenshot.html       # Annotation interface
├── screenshot.js         # Screenshot annotation logic
├── annotation.css        # Annotation interface styles
├── popup.html           # Extension popup settings UI
├── popup.js             # Popup logic
├── popup.css            # Popup styles
├── icons/               # Extension icons
│   ├── icon16.png       # 16x16 icon
│   ├── icon48.png       # 48x48 icon
│   ├── icon128.png      # 128x128 icon
│   ├── icon.svg         # SVG template
│   └── create_icons.html # Icon generator utility
├── test-page.html       # Test/demo page
└── README.md            # This file
```

## API Integration

The extension submits bug reports to the configured API endpoint with the following structure:

```json
{
  "title": "Bug title",
  "projectCode": "PROJECT_CODE",
  "description": "Bug description with metadata",
  "workspace": "",
  "status": "Open",
  "priority": "High",
  "type": "",
  "milestone": "MILESTONE_NAME",
  "module": "MODULE_NAME",
  "assignedTo": [],
  "owner": {
    "email": "user@example.com",
    "firstName": "First",
    "lastName": "Last"
  },
  "efforts": 100,
  "attachments": [
    {
      "documentid": "GENERATED_ID",
      "filename": "screenshot_timestamp.png",
      "filetype": "png",
      "createdate": "timestamp",
      "isUploading": false,
      "data": "base64_encoded_screenshot_data"
    }
  ],
  "eta": "ISO_DATE_STRING",
  "assigner": []
}
```

The metadata (URL, timestamp, user agent, screen resolution) is automatically appended to the description field.

## Troubleshooting

### Extension won't load
- Make sure all icon files exist in the `icons/` directory
- Check that `manifest.json` is in the root directory
- Verify Developer mode is enabled in Chrome

### Screenshot capture not working
- Ensure the extension has permission to access the current site
- Check that you're not on a restricted Chrome page (chrome://, chrome-extension://)
- Try reloading the extension

### API submission fails
- Verify your API token is correct in the settings
- Check that the API endpoint URL is correct
- Ensure you have internet connectivity
- Check browser console for error messages

### Annotations not appearing
- Make sure you've selected the correct tool
- Try clicking and dragging to create annotations
- Check that you're not in select mode

## Development

To modify or extend the extension:

1. Make changes to the source files
2. Go to `chrome://extensions/`
3. Click the refresh icon on the Bug Reporter extension card
4. Test your changes

## Privacy & Security

- API tokens are stored securely in Chrome's sync storage
- Screenshot data is only sent to your configured API endpoint
- No data is collected or sent to third parties
- All processing happens locally in your browser

## License

This extension is provided as-is for bug reporting purposes.

## Support

For issues or questions, please contact your development team or refer to the API documentation at your organization.
