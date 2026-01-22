import { useEffect, useState } from "react";
import DatePicker from "../components/DatePicker";
import TimeSlotList from "../components/TimeSlotList";
import BookingForm from "../components/BookingForm";
import Confirmation from "../components/Confirmation";
import { fetchAvailability, createBooking } from "../api/bookingApi";
import type { Slot } from "../api/bookingApi";

export default function BookingPage() {
    const [date, setDate] = useState<string>("");
    const [slots, setSlots] = useState<Slot[]>([]);
    const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null);
    const [confirmed, setConfirmed] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleDateChange = async (value: string) => {
        console.log('value', value);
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

    console.log('selectedSlot', selectedSlot);
    console.log('confirmed', confirmed);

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
        <header className="booking-header">
            <h1>Book an Appointment</h1>
            <p>Select a date and time that works for you</p>
        </header>

        {!confirmed && (
            <div className="booking-card">
            {/* Step 1: Date */}
            <section className="step">
                <h3>1. Select Date</h3>
                <DatePicker onChange={handleDateChange} />
            </section>

            {/* Loading / Error */}
            {isLoading && <p className="loading-text">Loading available slots…</p>}

            {error && <div className="error-box">{error}</div>}

            {/* Step 2: Slots */}
            {slots.length > 0 && (
                <section className="step">
                <h3>2. Choose a Time Slot</h3>
                <TimeSlotList
                    slots={slots}
                    selectedSlot={selectedSlot}
                    onSelect={setSelectedSlot}
                />
                </section>
            )}

            {/* Step 3: Details */}
            <section className="step">
                <h3>3. Your Details</h3>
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
            <p className="muted">Redirecting you back to booking page…</p>
            </div>
        )}
        </div>
    </div>
    );
}
