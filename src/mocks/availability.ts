import type { AvailabilityMap } from "../types/booking";

export const availability: AvailabilityMap = {
    "2026-01-21": [
        { start: "10:00", end: "10:30", available: true },
        { start: "10:30", end: "11:00", available: false },
        { start: "11:00", end: "11:30", available: true },
        { start: "11:30", end: "12:00", available: true }
    ]
};
