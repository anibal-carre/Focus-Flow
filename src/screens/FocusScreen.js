import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { MODES } from "../constants";
import { formatTime } from "../utils/time";
import PrimaryButton from "../components/PrimaryButton";

export default function FocusScreen({
  mode,
  setMode,
  remainingSeconds,
  isRunning,
  onStartPause,
  onReset,
  completedToday,
  durationSeconds
}) {
  const accent = MODES[mode].color;
  const progress = durationSeconds > 0 ? 1 - remainingSeconds / durationSeconds : 0;

  return (
    <View style={styles.page}>
      <View style={styles.headingRow}>
        <View>
          <Text style={styles.eyebrow}>MAKE SPACE FOR WHAT MATTERS</Text>
          <Text style={styles.title}>Stay focused.</Text>
        </View>
        <View style={styles.counter}>
          <Text style={styles.counterNumber}>{completedToday}</Text>
          <Text style={styles.counterCaption}>TODAY</Text>
        </View>
      </View>

      <View style={styles.modeRow}>
        {Object.entries(MODES).map(([key, item]) => {
          const selected = mode === key;
          return (
            <Pressable
              key={key}
              onPress={() => setMode(key)}
              style={[
                styles.modeButton,
                selected && { backgroundColor: item.color, borderColor: item.color }
              ]}
            >
              <Text style={[styles.modeText, selected && styles.selectedModeText]}>
                {item.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.timerCard}>
        <View style={[styles.progressRing, { borderColor: accent }]}>
          <View style={styles.timerInner}>
            <Text style={[styles.modeCaption, { color: accent }]}>{MODES[mode].shortLabel}</Text>
            <Text style={styles.timerText}>{formatTime(remainingSeconds)}</Text>
            <Text style={styles.timerHint}>{isRunning ? "YOU'RE IN THE ZONE" : "READY WHEN YOU ARE"}</Text>
          </View>
        </View>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${Math.max(0, Math.min(100, progress * 100))}%`, backgroundColor: accent }]} />
        </View>
        <Text style={styles.encouragement}>
          {mode === "focus" ? "One task at a time. You've got this." : "Take a breath. You earned this break."}
        </Text>
      </View>

      <View style={styles.actions}>
        <View style={styles.primaryAction}>
          <PrimaryButton title={isRunning ? "Pause" : "Start focus"} onPress={onStartPause} />
        </View>
        <Pressable accessibilityRole="button" onPress={onReset} style={styles.resetButton}>
          <Text style={styles.resetText}>↺  Reset</Text>
        </Pressable>
      </View>

      <View style={styles.tipCard}>
        <Text style={styles.tipTitle}>A small reminder</Text>
        <Text style={styles.tipText}>Choose one clear task before you start. When the timer ends, step away from your screen for a moment.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, paddingHorizontal: 22, paddingTop: 24 },
  headingRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginBottom: 24 },
  eyebrow: { color: "#8C8A9B", fontSize: 10, fontWeight: "800", letterSpacing: 1.2, marginBottom: 7 },
  title: { color: "#25243A", fontSize: 30, fontWeight: "800" },
  counter: { backgroundColor: "#FFFFFF", borderRadius: 15, paddingVertical: 9, paddingHorizontal: 15, alignItems: "center" },
  counterNumber: { color: "#6C63FF", fontSize: 20, fontWeight: "800" },
  counterCaption: { color: "#9694A4", fontSize: 9, fontWeight: "800", letterSpacing: 1 },
  modeRow: { flexDirection: "row", backgroundColor: "#ECEBF2", borderRadius: 14, padding: 4, gap: 3 },
  modeButton: { flex: 1, paddingVertical: 11, borderRadius: 11, alignItems: "center", borderWidth: 1, borderColor: "transparent" },
  modeText: { color: "#777587", fontSize: 11, fontWeight: "700" },
  selectedModeText: { color: "#FFFFFF" },
  timerCard: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#FFFFFF", borderRadius: 26, marginTop: 20, padding: 22, maxHeight: 390 },
  progressRing: { width: 245, height: 245, borderRadius: 123, borderWidth: 8, justifyContent: "center", alignItems: "center", backgroundColor: "#FBFAFF" },
  timerInner: { alignItems: "center" },
  modeCaption: { fontSize: 11, fontWeight: "800", letterSpacing: 2, marginBottom: 7 },
  timerText: { fontSize: 54, fontWeight: "800", color: "#25243A", fontVariant: ["tabular-nums"] },
  timerHint: { color: "#A09EAD", fontSize: 9, fontWeight: "800", letterSpacing: 1.2, marginTop: 8 },
  progressTrack: { height: 6, width: "88%", backgroundColor: "#F0EFF5", borderRadius: 5, overflow: "hidden", marginTop: 23 },
  progressFill: { height: "100%", borderRadius: 5 },
  encouragement: { color: "#858394", fontSize: 12, marginTop: 15, textAlign: "center" },
  actions: { flexDirection: "row", alignItems: "center", gap: 12, marginTop: 18 },
  primaryAction: { flex: 1 },
  resetButton: { paddingHorizontal: 15, paddingVertical: 17, backgroundColor: "#FFFFFF", borderRadius: 15 },
  resetText: { color: "#555367", fontWeight: "700", fontSize: 13 },
  tipCard: { backgroundColor: "#EEEDFF", borderRadius: 16, padding: 15, marginTop: 18, marginBottom: 14 },
  tipTitle: { color: "#5149C6", fontWeight: "800", fontSize: 12, marginBottom: 5 },
  tipText: { color: "#69658E", fontSize: 11, lineHeight: 17 }
});
