chrome.action.onClicked.addListener(async (tab) => {
    const windows = await chrome.windows.getAll({
        windowTypes: ["normal"]
    });

    if (windows.length !== 2) {
        return;
    }

    const otherWindow = windows.find(
        window => window.id !== tab.windowId
    );

    if (otherWindow) {
        await chrome.windows.update(otherWindow.id, {
            focused: true
        });
    }
});