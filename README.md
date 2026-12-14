# Chrome Window Switcher

A lightweight Chrome extension that allows users to switch between two open Chrome browser windows with a single click.

## Overview

Chrome Window Switcher simplifies navigation between two browser windows without using the Windows taskbar or keyboard shortcuts.

When the extension icon is clicked, it identifies the other open Chrome window and brings it to the foreground without changing its existing size or position.

## Features

- One-click window switching
- Automatic detection of two open Chrome windows
- Preserves existing window size and position
- Preserves existing tabs and browsing sessions
- Lightweight and fast
- No additional permissions required
- No external dependencies
- Works offline
- No data collection

## How It Works

1. Open exactly two Chrome browser windows.
2. Pin the extension to the Chrome toolbar.
3. Click the extension icon.
4. The other browser window is brought to the foreground.

The extension only performs the switching action when exactly two normal Chrome windows are available.

## Technologies Used

- JavaScript
- Chrome Extension Manifest V3
- Chrome Windows API
- Chrome Action API

## Installation

1. Clone or download this repository.
2. Open Google Chrome.
3. Navigate to `chrome://extensions`.
4. Enable Developer mode.
5. Click Load unpacked.
6. Select the project folder.
7. Pin the extension to the Chrome toolbar.

## Current Limitations

- Requires exactly two normal Chrome windows.
- Both windows should belong to the same Chrome profile.
- Does not provide always-on-top functionality.

## Future Improvements

- Custom extension icons
- Keyboard shortcut support
- Dynamic window-count indicators
- Improved error handling
- Minimized window support
- Automated testing
- Chrome Web Store publication

## Privacy

The extension operates locally and does not collect, store or transmit personal information or browsing history.

## Contributing

Contributions, suggestions and bug reports are welcome.

## License

This project is licensed under the MIT License.

See the LICENSE file for more information.
