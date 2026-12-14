import { switchWindow } from "../services/window-service.js";

chrome.action.onClicked.addListener(async (tab) => {
    try {
        await switchWindow(tab.windowId);
    } catch (error) {
        console.error("Failed to switch browser window:", error);
    }
});