import AsyncStorage from '@react-native-async-storage/async-storage';
import { DayLog, UserProfile, STORAGE_KEYS } from '../types';

export const saveUserProfile = async (profile: UserProfile): Promise<boolean> => {
    try {
        await AsyncStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(profile));
        return true;
    } catch (error) {
        console.error('Error saving user profile:', error);
        return false;
    }
};

export const getUserProfile = async (): Promise<UserProfile | null> => {
    try {
        const jsonValue = await AsyncStorage.getItem(STORAGE_KEYS.USER_PROFILE);
        return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (error) {
        console.error('Error getting user profile:', error);
        return null;
    }
};

export const saveDayLog = async (log: DayLog): Promise<boolean> => {
    try {
        // We need to merge with existing logs, or better, store by date key if possible.
        // For simplicity in MVP, let's store a map of logs or just append to a list.
        // A Map/Object structure keyed by date is best for O(1) lookup.

        const existingLogsStr = await AsyncStorage.getItem(STORAGE_KEYS.CYCLE_LOGS);
        const logs: Record<string, DayLog> = existingLogsStr ? JSON.parse(existingLogsStr) : {};

        logs[log.date] = log; // Upsert based on date

        await AsyncStorage.setItem(STORAGE_KEYS.CYCLE_LOGS, JSON.stringify(logs));
        return true;
    } catch (error) {
        console.error('Error saving day log:', error);
        return false;
    }
};

export const getDayLog = async (date: string): Promise<DayLog | null> => {
    try {
        const existingLogsStr = await AsyncStorage.getItem(STORAGE_KEYS.CYCLE_LOGS);
        const logs: Record<string, DayLog> = existingLogsStr ? JSON.parse(existingLogsStr) : {};
        return logs[date] || null;
    } catch (error) {
        console.error('Error getting day log:', error);
        return null;
    }
};

export const getAllLogs = async (): Promise<Record<string, DayLog>> => {
    try {
        const existingLogsStr = await AsyncStorage.getItem(STORAGE_KEYS.CYCLE_LOGS);
        return existingLogsStr ? JSON.parse(existingLogsStr) : {};
    } catch (error) {
        console.error('Error getting all logs:', error);
        return {};
    }
};

export const clearAllData = async () => {
    try {
        await AsyncStorage.multiRemove([STORAGE_KEYS.USER_PROFILE, STORAGE_KEYS.CYCLE_LOGS]);
    } catch (e) {
        console.error('Error clearing data', e);
    }
}
