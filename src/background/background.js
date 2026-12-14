import { switchWindow } from "../services/window-service.js";
import { updateBadge } from "../services/badge-service.js";

chrome.action.onClicked.addListener(async (tab) => {
    try {
        await switchWindow(tab.windowId);
    } catch (error) {
        console.error("Failed to switch browser window:", error);
    } finally {
        await updateBadge();
    }
});

chrome.windows.onCreated.addListener(() => {
    void updateBadge();
});

chrome.windows.onRemoved.addListener(() => {
    void updateBadge();
});

chrome.runtime.onInstalled.addListener(() => {
    void updateBadge();
});

chrome.runtime.onStartup.addListener(() => {
    void updateBadge();
});