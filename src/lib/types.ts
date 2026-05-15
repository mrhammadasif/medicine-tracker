/**
 * Database row types — mirrors the Supabase schema.
 * Replace / extend these as your schema evolves.
 */

export interface Medicine {
  id: string;
  user_id: string;
  name: string;
  dosage: string;
  instructions: string | null;
  schedule_times: string[]; // TIME[] stored as ISO time strings
  is_active: boolean;
  created_at: string;
}

export interface DoseLog {
  id: string;
  medicine_id: string;
  user_id: string;
  scheduled_at: string;
  taken_at: string | null;
  status: "taken" | "missed" | "pending";
  photo_base64: string | null;
  latitude: number | null;
  longitude: number | null;
  created_at: string;
}

/**
 * Joined type for display purposes — a dose with its medicine info.
 */
export interface DoseWithMedicine extends DoseLog {
  medicine: Medicine;
}
