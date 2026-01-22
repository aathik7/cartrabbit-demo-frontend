import { useState } from "react";

interface Props {
    disabled: boolean;
    loading: boolean;
    onConfirm: (name: string, email: string) => void;
}

export default function BookingForm({ disabled, loading, onConfirm }: Props) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    const canSubmit = Boolean(name && email && !disabled && !loading);

    // console.log('name', name);
    // console.log('email', email);
    // console.log('disabled', !disabled);
    // console.log('canSubmit', canSubmit);

    return (
        <div className="form-group">

            <input
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={loading}
            />

            <input
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
            />

            <button
                disabled={!canSubmit}
                onClick={() => onConfirm(name, email)}
                className="primary"
            >
                {loading ? "Booking..." : "Confirm Booking"}
            </button>
        </div>
    );
}
