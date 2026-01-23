const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export interface AdminSlot {
    id: number;
    date: string;
    start_time: string;
    end_time: string;
    is_active: boolean;
    is_booked: boolean;
}

export async function fetchAdminAvailability(date: string): Promise<AdminSlot[]> {
    const res = await fetch(`${API_BASE_URL}/admin/availability?date=${date}`);
    if (!res.ok) throw new Error("Failed to fetch availability");
    return res.json();
}

export async function addAdminSlot(payload: {
    date: string;
    start_time: string;
    end_time: string;
}) {
    const res = await fetch(`${API_BASE_URL}/admin/availability`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });

    if (!res.ok) throw new Error("Failed to add slot");
}

export async function toggleAdminSlot(id: number) {
    await fetch(`${API_BASE_URL}/admin/availability/${id}/toggle`, {
        method: "PATCH",
    });
}
