import AsyncStorage from "@react-native-async-storage/async-storage";
import { DEFAULT_SETTINGS, STORAGE_KEYS } from "./constants";


export async function loadSettings() {
  try {
    const saved = await AsyncStorage.getItem(STORAGE_KEYS.settings);
    return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS;
  } catch (error) {
    console.warn("Could not load settings:", error);
    return DEFAULT_SETTINGS;
  }
}

export async function saveSettings(settings) {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
  } catch (error) {
    console.warn("Could not save settings:", error);
  }
}

export async function loadSessions() {
  try {
    const saved = await AsyncStorage.getItem(STORAGE_KEYS.sessions);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.warn("Could not load session history:", error);
    return [];
  }
}

export async function saveSessions(sessions) {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.sessions, JSON.stringify(sessions));
  } catch (error) {
    console.warn("Could not save session history:", error);
  }
}
