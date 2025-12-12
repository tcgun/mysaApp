export interface UserProfile {
    name: string;
    cycleDuration: number; // e.g., 28 days
    periodDuration: number; // e.g., 5 days
    lastPeriodStart: string; // ISO Date string
}

export type SymptomCategory = 'mood' | 'flow' | 'physical' | 'other';

export interface Symptom {
    id: string;
    name: string;
    category: SymptomCategory;
}

export interface DayLog {
    date: string; // ISO Date string (YYYY-MM-DD)
    symptoms: string[]; // IDs of symptoms
    flowLevel?: 'light' | 'medium' | 'heavy' | 'spotting' | null;
    isPeriodStart?: boolean;
    note?: string;
}

export const STORAGE_KEYS = {
    USER_PROFILE: '@mysa_user_profile',
    CYCLE_LOGS: '@mysa_cycle_logs',
};
