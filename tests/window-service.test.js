import { test } from "node:test";
import assert from "node:assert/strict";

import {
    getBrowserWindows,
    switchWindow
} from "../src/services/window-service.js";

function mockChrome(windows) {
    const updates = [];

    globalThis.chrome = {
        windows: {
            getAll: async () => windows,

            update: async (windowId, options) => {
                updates.push({ windowId, options });
            }
        }
    };

    return updates;
}

test("Detect available browser windows", async () => {
    const windows = [
        { id: 1, state: "normal" },
        { id: 2, state: "normal" }
    ];

    mockChrome(windows);

    const result = await getBrowserWindows();

    assert.deepEqual(result, windows);
});

test("Switch from the first window to the second", async () => {
    const updates = mockChrome([
        { id: 1, state: "normal" },
        { id: 2, state: "normal" }
    ]);

    const result = await switchWindow(1);

    assert.equal(result, true);

    assert.deepEqual(updates, [
        {
            windowId: 2,
            options: { focused: true }
        }
    ]);
});

test("Switch from the second window to the first", async () => {
    const updates = mockChrome([
        { id: 1, state: "normal" },
        { id: 2, state: "normal" }
    ]);

    const result = await switchWindow(2);

    assert.equal(result, true);
    assert.equal(updates[0].windowId, 1);
});

test("Do not switch when only one window exists", async () => {
    const updates = mockChrome([
        { id: 1, state: "normal" }
    ]);

    const result = await switchWindow(1);

    assert.equal(result, false);
    assert.equal(updates.length, 0);
});

test("Do not switch when three windows exist", async () => {
    const updates = mockChrome([
        { id: 1, state: "normal" },
        { id: 2, state: "normal" },
        { id: 3, state: "normal" }
    ]);

    const result = await switchWindow(1);

    assert.equal(result, false);
    assert.equal(updates.length, 0);
});

test("Restore and focus a minimized window", async () => {
    const updates = mockChrome([
        { id: 1, state: "normal" },
        { id: 2, state: "minimized" }
    ]);

    const result = await switchWindow(1);

    assert.equal(result, true);

    assert.deepEqual(updates, [
        {
            windowId: 2,
            options: { state: "normal" }
        },
        {
            windowId: 2,
            options: { focused: true }
        }
    ]);
});

test("Do not switch from an invalid window", async () => {
    const updates = mockChrome([
        { id: 1, state: "normal" },
        { id: 2, state: "normal" }
    ]);

    const result = await switchWindow(99);

    assert.equal(result, false);
    assert.equal(updates.length, 0);
});

test("Preserve existing window dimensions and position", async () => {
    const updates = mockChrome([
        { id: 1, state: "normal" },
        {
            id: 2,
            state: "normal",
            width: 800,
            height: 600,
            left: 100,
            top: 100
        }
    ]);

    await switchWindow(1);

    assert.deepEqual(updates, [
        {
            windowId: 2,
            options: { focused: true }
        }
    ]);
});

test("Handle zero available windows", async () => {
    const updates = mockChrome([]);

    const result = await switchWindow(1);

    assert.equal(result, false);
    assert.equal(updates.length, 0);
});

test("Propagate browser API errors", async () => {
    mockChrome([
        { id: 1, state: "normal" },
        { id: 2, state: "normal" }
    ]);

    chrome.windows.update = async () => {
        throw new Error("Window not found");
    };

    await assert.rejects(
        () => switchWindow(1),
        /Window not found/
    );
});