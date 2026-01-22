export interface TimeSlot {
    start_time: string;
    end_time: string;
    available: boolean;
}

export type AvailabilityMap = {
    [date: string]: TimeSlot[];
};
