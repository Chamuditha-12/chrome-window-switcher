import { APP_CONFIG } from "../config/app-config.js";

export async function getBrowserWindows() {
    return chrome.windows.getAll({
        windowTypes: APP_CONFIG.WINDOW_TYPES
    });
}

export async function switchWindow(currentWindowId) {
    const windows = await getBrowserWindows();

    if (windows.length !== APP_CONFIG.REQUIRED_WINDOW_COUNT) {
        return false;
    }

    const currentWindow = windows.find(
        window => window.id === currentWindowId
    );

    if (!currentWindow) {
        return false;
    }

    const otherWindow = windows.find(
        window => window.id !== currentWindowId
    );

    if (!otherWindow) {
        return false;
    }

    if (otherWindow.state === "minimized") {
        await chrome.windows.update(otherWindow.id, {
            state: "normal"
        });
    }

    await chrome.windows.update(otherWindow.id, {
        focused: true
    });

    return true;
}