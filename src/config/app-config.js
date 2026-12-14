export const APP_CONFIG = Object.freeze({
    REQUIRED_WINDOW_COUNT: 2,

    WINDOW_TYPES: Object.freeze(["normal"]),

    BADGE_COLORS: Object.freeze({
        ACTIVE: "#16A34A",
        INACTIVE: "#64748B",
        ERROR: "#DC2626"
    }),

    MESSAGES: Object.freeze({
        ACTIVE: "Click to switch to the other Chrome window",
        INACTIVE: "Exactly two Chrome windows are required",
        ERROR: "Unable to detect Chrome windows"
    })
});