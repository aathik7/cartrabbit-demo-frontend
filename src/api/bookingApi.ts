const API_BASE_URL = import.meta.env.VITE_API_BASE_URL as string;

export interface Slot {
  start_time: string;
  end_time: string;
  available: boolean;
}

export interface AvailabilityResponse {
  date: string;
  slots: Slot[];
}

export async function fetchAvailability(date: string): Promise<AvailabilityResponse> {
  const res = await fetch(`${API_BASE_URL}/availability?date=${date}`);

  if (!res.ok) {
    throw new Error("Failed to load availability");
  }

  return res.json();
}

export async function createBooking(payload: {
  name: string;
  email: string;
  date: string;
  start_time: string;
}) {
  const res = await fetch(`${API_BASE_URL}/bookings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message || "Booking failed");
  }

  return res.json();
}
