
<div align="center">

<img src="icons/icon128.png" alt="Chrome Window Switcher Logo" width="110" />

# Chrome Window Switcher

### Two Windows. One Click.

A lightweight, fast, and privacy-friendly Chrome extension that instantly switches between two open browser windows.

![Version](https://img.shields.io/badge/Version-1.0.0-2563EB?style=for-the-badge)
![Manifest](https://img.shields.io/badge/Manifest-V3-7C3AED?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-16A34A?style=for-the-badge)
![Platform](https://img.shields.io/badge/Platform-Chrome-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)

![Status](https://img.shields.io/badge/Status-Released-success?style=flat-square)
![Price](https://img.shields.io/badge/Price-Free-blue?style=flat-square)
![Privacy](https://img.shields.io/badge/Privacy-No%20Data%20Collection-green?style=flat-square)

[Features](#features) •
[Installation](#installation) •
[Usage](#usage) •
[Development](#development) •
[License](#license)

<br />

<img src="store-assets/marquee-promo.png" alt="Chrome Window Switcher Banner" width="100%" />

</div>

---

## Overview

Chrome Window Switcher is a simple browser extension designed to make switching between two Chrome windows faster and easier.

Instead of navigating through the Windows taskbar, users can instantly bring the other Chrome window to the foreground by clicking the extension icon or using a keyboard shortcut.

The extension works locally, requires no additional permissions, and does not collect personal information.

## Features

| Feature | Description |
| :--- | :--- |
| One-Click Switching | Instantly switch between two Chrome windows. |
| Automatic Detection | Automatically detects open browser windows. |
| Dynamic Badge | Displays the current number of open windows. |
| Keyboard Shortcuts | Switch windows using a customizable shortcut. |
| Window Restoration | Restores and focuses minimized windows. |
| Window Preservation | Preserves normal window size and position. |
| Lightweight | Minimal implementation without external dependencies. |
| Privacy-Friendly | No tracking, analytics, or personal data collection. |
| Offline Support | Works without an internet connection. |

---

## Visual Preview

### One-Click Window Switching

Switch between two existing browser windows without opening a new window.

<div align="center">
<img src="store-assets/screenshot-01.png" alt="Window switching illustration" width="90%" />
</div>

### Dynamic Window Detection

The extension automatically updates its badge based on the number of open browser windows.

<div align="center">
<img src="store-assets/screenshot-02.png" alt="Dynamic badge illustration" width="90%" />
</div>

| Window Count | Badge Color | Status |
| :---: | :---: | :--- |
| 1 | Gray | Inactive |
| 2 | Green | Ready |
| 3+ | Gray | Inactive |

### Customizable Keyboard Shortcuts

Switch between browser windows without clicking the extension icon.

<div align="center">
<img src="store-assets/screenshot-03.png" alt="Keyboard shortcut illustration" width="90%" />
</div>

> The images above are promotional illustrations of the extension's functionality.

---

## Installation

Chrome Window Switcher is currently available through GitHub Releases.

### Method 1 — Install from Release

1. Open the Releases section of this repository.
2. Download `chrome-window-switcher-v1.0.0.zip`.
3. Extract the downloaded ZIP file.
4. Open Google Chrome.
5. Navigate to `chrome://extensions`.
6. Enable Developer mode.
7. Click **Load unpacked**.
8. Select the extracted extension folder.
9. Pin the extension to the Chrome toolbar.

### Method 2 — Install from Source

1. Clone or download this repository.
2. Open `chrome://extensions`.
3. Enable Developer mode.
4. Click **Load unpacked**.
5. Select the project root folder.

No additional dependencies are required to run the extension.

---

## Usage

1. Open exactly two normal Chrome browser windows.
2. Ensure the extension is pinned to the toolbar.
3. Wait until the extension displays a green badge with the number `2`.
4. Click the extension icon to switch to the other window.
5. Click the icon again to switch back.

### Keyboard Shortcut

The suggested default keyboard shortcut is:

<kbd>Alt</kbd> + <kbd>Shift</kbd> + <kbd>W</kbd>

To customize the shortcut, navigate to:

`chrome://extensions/shortcuts`

Choose Chrome Window Switcher and assign your preferred keyboard shortcut.

---

## Technologies

<div align="center">

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Google Chrome](https://img.shields.io/badge/Chrome_API-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![JSON](https://img.shields.io/badge/JSON-000000?style=for-the-badge&logo=json&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)

</div>

- Chrome Manifest V3
- Chrome Windows API
- Chrome Action API
- Chrome Commands API
- JavaScript ES Modules
- Node.js Test Runner

---

## Project Structure

```text
chrome-window-switcher/
├── icons/
│   ├── icon16.png
│   ├── icon32.png
│   ├── icon48.png
│   └── icon128.png
├── src/
│   ├── background/
│   │   └── background.js
│   ├── config/
│   │   └── app-config.js
│   └── services/
│       ├── window-service.js
│       └── badge-service.js
├── store-assets/
│   ├── screenshot-01.png
│   ├── screenshot-02.png
│   ├── screenshot-03.png
│   ├── small-promo.png
│   └── marquee-promo.png
├── tests/
│   └── window-service.test.js
├── manifest.json
├── package.json
├── README.md
├── PRIVACY.md
├── CHANGELOG.md
├── LICENSE
└── .gitignore
```

---

## Development

The extension follows a modular architecture with separate configuration, background processing, and reusable services.

### Architecture

```mermaid
flowchart TD
    A[Toolbar Click or Keyboard Shortcut] --> B[Background Service Worker]
    B --> C[Window Service]
    C --> D{Exactly Two Windows?}
    D -->|Yes| E[Identify Other Window]
    E --> F[Restore if Minimized]
    F --> G[Focus Target Window]
    D -->|No| H[Skip Switching]
    G --> I[Update Badge]
    H --> I
```

### Automated Testing

Node.js 20 or later is recommended for running the automated tests.

```bash
npm test
```

The automated tests cover:

- Browser window detection
- Window switching in both directions
- Invalid window counts
- Minimized window restoration
- Invalid window identifiers
- Window size and position preservation
- Browser API error handling

---

## Privacy and Security

Chrome Window Switcher is designed with privacy in mind.

- No personal data collection
- No browsing history collection
- No screenshot capture
- No external servers
- No advertisements
- No third-party tracking
- No additional browser permissions

All extension operations are performed locally within the browser.

Read the full [Privacy Policy](PRIVACY.md).

---

## Limitations

- Exactly two normal Chrome windows must be open.
- Both windows should belong to the same Chrome profile.
- The extension does not provide always-on-top functionality.
- Restoring a minimized window may change its previous maximized state.
- Chrome Web Store distribution is not currently available.

---

## Roadmap

- [x] Initial extension implementation
- [x] Modular project architecture
- [x] Dynamic window-count badge
- [x] Keyboard shortcut support
- [x] Minimized window restoration
- [x] Professional extension icons
- [x] Automated test implementation
- [x] Project documentation
- [x] GitHub release v1.0.0
- [ ] Chrome Web Store publication

---

## Version History

| Version | Description |
| :--- | :--- |
| v1.0.0 | Initial public release |

For detailed changes, see the [Changelog](CHANGELOG.md).

## Contributing

Contributions, suggestions, and bug reports are welcome.

1. Fork the repository.
2. Create a new branch.
3. Make your changes.
4. Commit your changes.
5. Submit a pull request.

## License

This project is licensed under the MIT License.

See the [LICENSE](LICENSE) file for more information.

---

<div align="center">

<img src="store-assets/small-promo.png" alt="Chrome Window Switcher" width="440" />

### Fast. Simple. Privacy-Friendly.

If you find this project useful, consider giving it a star on GitHub.

Made with JavaScript and Chrome APIs.

Copyright © 2026 Chrome Window Switcher Contributors.

</div>
