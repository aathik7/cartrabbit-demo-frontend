import type { TimeSlot } from "../types/booking";

interface Props {
    date: string;
    slot: TimeSlot;
}

export default function Confirmation({ date, slot }: Props) {
    return (
        <div className="card success">
            <h2>Booking Confirmed 🎉</h2>
            <p>Date: {date}</p>
            <p>
                Time: {slot.start_time} – {slot.end_time}
            </p>
        </div>
    );
}
