import { APP_CONFIG } from "../config/app-config.js";
import { getBrowserWindows } from "./window-service.js";

export async function updateBadge() {
    try {
        const windows = await getBrowserWindows();
        const windowCount = windows.length;

        const isActive =
            windowCount === APP_CONFIG.REQUIRED_WINDOW_COUNT;

        const badgeText =
            windowCount > 2 ? "3+" : String(windowCount);

        const badgeColor = isActive
            ? APP_CONFIG.BADGE_COLORS.ACTIVE
            : APP_CONFIG.BADGE_COLORS.INACTIVE;

        const title = isActive
            ? APP_CONFIG.MESSAGES.ACTIVE
            : APP_CONFIG.MESSAGES.INACTIVE;

        await chrome.action.setBadgeText({
            text: badgeText
        });

        await chrome.action.setBadgeBackgroundColor({
            color: badgeColor
        });

        await chrome.action.setTitle({
            title: title
        });

    } catch (error) {
        console.error("Failed to update badge:", error);

        await chrome.action.setBadgeText({
            text: "!"
        });

        await chrome.action.setBadgeBackgroundColor({
            color: APP_CONFIG.BADGE_COLORS.ERROR
        });

        await chrome.action.setTitle({
            title: APP_CONFIG.MESSAGES.ERROR
        });
    }
}