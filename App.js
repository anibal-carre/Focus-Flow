import React, { useEffect, useRef, useState } from "react";
import { SafeAreaView, StatusBar, StyleSheet, Text, Vibration, View } from "react-native";
import { DEFAULT_SETTINGS } from "./src/constants";
import { getDurationForMode, getLocalDateKey } from "./src/utils/time";
import { loadSessions, loadSettings, saveSessions, saveSettings } from "./src/storage";
import BottomNavigation from "./src/components/BottomNavigation";
import FocusScreen from "./src/screens/FocusScreen";
import StatsScreen from "./src/screens/StatsScreen";
import SettingsScreen from "./src/screens/SettingsScreen";

export default function App() {
  const [activeTab, setActiveTab] = useState("focus");
  const [mode, setMode] = useState("focus");
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [sessions, setSessions] = useState([]);
  const [remainingSeconds, setRemainingSeconds] = useState(DEFAULT_SETTINGS.focusMinutes * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const completionHandled = useRef(false);
  const sessionStarted = useRef(false);


  useEffect(() => {
    async function initialize() {
      const [savedSettings, savedSessions] = await Promise.all([loadSettings(), loadSessions()]);
      setSettings(savedSettings);
      setSessions(savedSessions);
      setRemainingSeconds(getDurationForMode("focus", savedSettings));
      setIsReady(true);
    }
    initialize();
  }, []);


  useEffect(() => {
    if (!isRunning) return undefined;
    const intervalId = setInterval(() => {
      setRemainingSeconds((current) => Math.max(0, current - 1));
    }, 1000);
    return () => clearInterval(intervalId);
  }, [isRunning]);


  useEffect(() => {
    if (remainingSeconds !== 0 || !sessionStarted.current || completionHandled.current) return;
    completionHandled.current = true;
    sessionStarted.current = false;
    setIsRunning(false);

    const completedSession = {
      id: `${Date.now()}`,
      mode,
      durationMinutes: settings[mode === "focus" ? "focusMinutes" : mode === "shortBreak" ? "shortBreakMinutes" : "longBreakMinutes"],
      completedAt: new Date().toISOString()
    };
    setSessions((current) => {
      const updated = [completedSession, ...current].slice(0, 100);
      saveSessions(updated);
      return updated;
    });

    if (settings.vibrationEnabled) Vibration.vibrate(500);
  }, [remainingSeconds, mode, settings]);

  const selectMode = (nextMode) => {
    setIsRunning(false);
    sessionStarted.current = false;
    completionHandled.current = false;
    setMode(nextMode);
    setRemainingSeconds(getDurationForMode(nextMode, settings));
  };

  const startPause = () => {
    if (isRunning) {
      setIsRunning(false);
      return;
    }
    if (remainingSeconds === 0) {
      setRemainingSeconds(getDurationForMode(mode, settings));
      completionHandled.current = false;
    }
    sessionStarted.current = true;
    setIsRunning(true);
  };

  const resetTimer = () => {
    setIsRunning(false);
    sessionStarted.current = false;
    completionHandled.current = false;
    setRemainingSeconds(getDurationForMode(mode, settings));
  };

  const updateSettings = (nextSettings) => {
    setSettings(nextSettings);
  };

  const persistSettings = async () => {
    await saveSettings(settings);
    setRemainingSeconds(getDurationForMode(mode, settings));
    setIsRunning(false);
    sessionStarted.current = false;
    completionHandled.current = false;
    setSaveMessage("Settings saved on this device.");
    setTimeout(() => setSaveMessage(""), 2500);
  };

  const restoreSettings = () => {
    setSettings(DEFAULT_SETTINGS);
    saveSettings(DEFAULT_SETTINGS);
    setIsRunning(false);
    sessionStarted.current = false;
    completionHandled.current = false;
    setRemainingSeconds(getDurationForMode(mode, DEFAULT_SETTINGS));
    setSaveMessage("Default settings restored.");
    setTimeout(() => setSaveMessage(""), 2500);
  };

  const todayKey = getLocalDateKey();
  const completedToday = sessions.filter((item) =>
    item.mode === "focus" && getLocalDateKey(new Date(item.completedAt)) === todayKey
  ).length;

  if (!isReady) {
    return (
      <SafeAreaView style={styles.loading}>
        <StatusBar barStyle="dark-content" />
        <Text style={styles.brand}>FOCUSFLOW</Text>
        <Text style={styles.loadingText}>Preparing your focus space...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F7F7FB" />
      <View style={styles.header}>
        <Text style={styles.brand}>FOCUSFLOW</Text>
        <View style={styles.statusDot} />
      </View>

      <View style={styles.content}>
        {activeTab === "focus" && (
          <FocusScreen
            mode={mode}
            setMode={selectMode}
            remainingSeconds={remainingSeconds}
            isRunning={isRunning}
            onStartPause={startPause}
            onReset={resetTimer}
            completedToday={completedToday}
            durationSeconds={getDurationForMode(mode, settings)}
          />
        )}
        {activeTab === "stats" && <StatsScreen sessions={sessions} />}
        {activeTab === "settings" && (
          <SettingsScreen
            settings={settings}
            onChange={updateSettings}
            onSave={persistSettings}
            onReset={restoreSettings}
          />
        )}
      </View>

      {saveMessage ? <Text style={styles.saveMessage}>{saveMessage}</Text> : null}
      <BottomNavigation activeTab={activeTab} onChange={setActiveTab} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#F7F7FB" },
  loading: { flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: "#F7F7FB" },
  loadingText: { color: "#898797", marginTop: 10, fontSize: 12 },
  header: { height: 48, paddingHorizontal: 23, flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  brand: { color: "#34334A", fontSize: 12, fontWeight: "900", letterSpacing: 2 },
  statusDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: "#22A699" },
  content: { flex: 1 },
  saveMessage: { color: "#FFFFFF", backgroundColor: "#34334A", textAlign: "center", padding: 10, fontSize: 11, fontWeight: "700" }
});
