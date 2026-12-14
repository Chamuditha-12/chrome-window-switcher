# Chrome Window Switcher

A lightweight, privacy-friendly Chrome extension that instantly switches between two open browser windows with a single click.

## Overview

Chrome Window Switcher provides a simple way to navigate between two Chrome browser windows without using the Windows taskbar.

The extension identifies the other open browser window and brings it to the foreground without automatically changing its size or position.

## Features

- One-click window switching
- Automatic window detection
- Dynamic window-count badge
- Customizable keyboard shortcut
- Minimized window restoration
- Preserves existing tabs and browsing sessions
- Preserves normal window size and position
- Lightweight and fast
- Offline functionality
- No additional permissions
- No data collection

## Window Status

| Open Windows | Badge | Status |
|---|---|---|
| 1 | Gray 1 | Inactive |
| 2 | Green 2 | Ready |
| 3 or more | Gray 3+ | Inactive |

## Installation

1. Clone or download this repository.
2. Open Google Chrome.
3. Navigate to `chrome://extensions`.
4. Enable Developer mode.
5. Click Load unpacked.
6. Select the project folder.
7. Pin the extension to the Chrome toolbar.

## Usage

1. Open exactly two normal Chrome browser windows.
2. Click the extension icon.
3. The other browser window will be brought to the foreground.
4. Click the extension again to switch back.

## Keyboard Shortcut

Suggested default shortcut: Alt + Shift + W

The shortcut can be customized through:

`chrome://extensions/shortcuts`

## Technologies

- JavaScript
- Chrome Manifest V3
- Chrome Windows API
- Chrome Action API
- Chrome Commands API
- Node.js Test Runner

## Project Structure

- `src/background/` - Background service worker
- `src/services/` - Window switching and badge services
- `src/config/` - Centralized application configuration
- `icons/` - Extension icons
- `tests/` - Automated tests
- `screenshots/` - Extension screenshots
- `manifest.json` - Extension configuration
- `PRIVACY.md` - Privacy policy
- `CHANGELOG.md` - Version history

## Testing

Run the automated tests using:

`npm test`

## Limitations

- Requires exactly two normal Chrome windows.
- Both windows should belong to the same Chrome profile.
- Does not provide always-on-top functionality.
- Restoring a minimized window may change its previous maximized state.

## Privacy

The extension operates locally and does not collect or transmit personal information.

See [Privacy Policy](PRIVACY.md) for more information.

## Contributing

Contributions, suggestions, and bug reports are welcome.

## License

This project is licensed under the MIT License.

See the [LICENSE](LICENSE) file for details.