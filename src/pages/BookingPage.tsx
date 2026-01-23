import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DatePicker from "../components/DatePicker";
import TimeSlotList from "../components/TimeSlotList";
import BookingForm from "../components/BookingForm";
import Confirmation from "../components/Confirmation";
import { fetchAvailability, createBooking } from "../api/bookingApi";
import type { Slot } from "../api/bookingApi";

export default function BookingPage() {
    const navigate = useNavigate();

    const [date, setDate] = useState<string>("");
    const [slots, setSlots] = useState<Slot[]>([]);
    const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null);
    const [confirmed, setConfirmed] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleDateChange = async (value: string) => {
        setDate(value);
        setSelectedSlot(null);
        setConfirmed(false);
        setError(null);
        setIsLoading(true);

        try {
            const response = await fetchAvailability(value);
            setSlots(response.slots);
        } catch (err: any) {
            setError(err.message ?? "Failed to load availability");
        } finally {
            setIsLoading(false);
        }
    };

    const handleConfirm = async (name: string, email: string) => {
        if (!selectedSlot) return;

        setIsLoading(true);
        setError(null);

        try {
            await createBooking({
                name,
                email,
                date,
                start_time: selectedSlot.start_time,
            });
            setConfirmed(true);
        } catch (err: any) {
            setError(err.message ?? "Failed to create booking");
        } finally {
            setIsLoading(false);
        }
    };

    // Auto redirect after confirmation
    useEffect(() => {
        if (!confirmed) return;

        const timer = setTimeout(() => {
            setConfirmed(false);
            setSelectedSlot(null);
            setSlots([]);
            setDate("");
            setError(null);
        }, 3000);

        return () => clearTimeout(timer);
    }, [confirmed]);

    return (
        <div className="app-shell">
            <div className="booking-wrapper">

                {/* Top right admin action */}
                <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 12 }}>
                    <button
                        className="admin-link"
                        onClick={() => navigate("/admin/slots")}
                    >
                        + Add Slot
                    </button>
                </div>

                {/* Header */}
                <header className="booking-header align-class">
                    <h1>Book an Appointment</h1>
                    <p>Select a date and time that works for you</p>
                </header>

                {!confirmed && (
                    <div className="booking-card">

                        {/* Step 1 */}
                        <section className="step ">
                            <h3 className="align-class">1. Select Date</h3>
                            <DatePicker onChange={handleDateChange} />
                        </section>

                        {/* Loading / Error */}
                        {isLoading && (
                            <p className="loading-text">Loading available slots…</p>
                        )}

                        {error && (
                            <div className="error-box">{error}</div>
                        )}

                        {/* Step 2 */}
                        {slots.length > 0 && (
                            <section className="step">
                                <h3 className="align-class">2. Choose a Time Slot</h3>
                                <TimeSlotList
                                    slots={slots}
                                    selectedSlot={selectedSlot}
                                    onSelect={setSelectedSlot}
                                />
                            </section>
                        )}

                        {/* Step 3 */}
                        <section className="step">
                            <h3 className="align-class">3. Your Details</h3>
                            <BookingForm
                                disabled={!selectedSlot}
                                loading={isLoading}
                                onConfirm={handleConfirm}
                            />
                        </section>
                    </div>
                )}

                {confirmed && selectedSlot && (
                    <div className="booking-card success-card">
                        <Confirmation date={date} slot={selectedSlot} />
                        <p className="muted">
                            Redirecting you back to booking page…
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
