import type { Slot } from "../api/bookingApi";

interface Props {
    slots: Slot[];
    selectedSlot: Slot | null;
    onSelect: (slot: Slot) => void;
}

export default function TimeSlotList({
    slots,
    selectedSlot,
    onSelect
}: Props) {
    if (!slots.length) return null;

    return (
        <div className="card">
            <h3 className="align-class">Available Time Slots</h3>
            <div className="slots">
                {slots.map((slot, index) => (
                    <button
                        key={index}
                        className={
                            selectedSlot === slot ? "slot selected" : "slot"
                        }
                        onClick={() => onSelect(slot)}
                    >
                        {slot.start_time}
                    </button>
                ))}
            </div>
        </div>
    );
}
