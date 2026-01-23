import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    fetchAdminAvailability,
    addAdminSlot,
    toggleAdminSlot,
} from "../api/adminApi";
import type { AdminSlot } from "../api/adminApi";

export default function AdminAvailabilityPage() {
    const navigate = useNavigate();

    const [date, setDate] = useState("");
    const [slots, setSlots] = useState<AdminSlot[]>([]);
    const [startTime, setStartTime] = useState("");
    const [endTime, setEndTime] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const loadSlots = async () => {
        if (!date) return;

        setLoading(true);
        setError(null);

        try {
            const data = await fetchAdminAvailability(date);
            setSlots(data);
        } catch (err: any) {
            setError(err.message ?? "Failed to load slots");
        } finally {
            setLoading(false);
        }
    };

    const addSlot = async () => {
        if (!date || !startTime || !endTime) return;

        setLoading(true);
        setError(null);

        try {
            await addAdminSlot({
                date,
                start_time: startTime,
                end_time: endTime,
            });
            setStartTime("");
            setEndTime("");
            loadSlots();
        } catch (err: any) {
            setError(err.message ?? "Failed to add slot");
            setLoading(false);
        }
    };

    const toggleSlot = async (id: number) => {
        await toggleAdminSlot(id);
        loadSlots();
    };

    return (
        <div className="page">
            <div className="container">

                {/* Top navigation */}
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
                    <button className="admin-link" onClick={() => navigate("/")}>
                        ← Back to Booking
                    </button>
                </div>

                <header className="booking-header">
                    <h1>Admin – Availability</h1>
                    <p>Manage available time slots</p>
                </header>

                {/* Select Date */}
                <div className="card form-group">
                    <h3 className="section-title">Select Date</h3>
                    <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                    />
                    <button className="primary" onClick={loadSlots} disabled={loading}>
                        {loading ? "Loading..." : "Load Slots"}
                    </button>
                </div>

                {/* Add Slot */}
                <div className="card form-group">
                    <h3 className="section-title">Add New Slot</h3>

                    <input
                        type="time"
                        value={startTime}
                        onChange={(e) => setStartTime(e.target.value)}
                    />

                    <input
                        type="time"
                        value={endTime}
                        onChange={(e) => setEndTime(e.target.value)}
                    />

                    <button
                        className="primary"
                        onClick={addSlot}
                        disabled={loading}
                    >
                        Add Slot
                    </button>
                </div>

                {/* Error */}
                {error && <div className="error">{error}</div>}

                {/* Slot List */}
                {slots.map((slot) => (
                    <div key={slot.id} className="card">
                        <strong>
                            {slot.start_time.slice(0, 5)} – {slot.end_time.slice(0, 5)}
                        </strong>

                        <p className="muted">
                            Status: {slot.is_booked ? "Booked" : (slot.is_active ? "Active" : "Disabled")}
                        </p>

                        <button
                            className="admin-link"
                            onClick={() => toggleSlot(slot.id)}
                        >
                            Toggle Status
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
