import React from "react";
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from "react-native";
import PrimaryButton from "../components/PrimaryButton";

function DurationControl({ label, value, onChange }) {
  return (
    <View style={styles.durationRow}>
      <Text style={styles.durationLabel}>{label}</Text>
      <View style={styles.stepper}>
        <Pressable onPress={() => onChange(Math.max(1, value - 1))} style={styles.stepButton}>
          <Text style={styles.stepText}>−</Text>
        </Pressable>
        <Text style={styles.durationValue}>{value} min</Text>
        <Pressable onPress={() => onChange(Math.min(90, value + 1))} style={styles.stepButton}>
          <Text style={styles.stepText}>+</Text>
        </Pressable>
      </View>
    </View>
  );
}

export default function SettingsScreen({ settings, onChange, onSave, onReset }) {
  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <Text style={styles.eyebrow}>MAKE IT YOURS</Text>
      <Text style={styles.title}>Settings</Text>
      <Text style={styles.subtitle}>Set a rhythm that works for you.</Text>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Timer durations</Text>
        <DurationControl label="Focus session" value={settings.focusMinutes} onChange={(value) => onChange({ ...settings, focusMinutes: value })} />
        <DurationControl label="Short break" value={settings.shortBreakMinutes} onChange={(value) => onChange({ ...settings, shortBreakMinutes: value })} />
        <DurationControl label="Long break" value={settings.longBreakMinutes} onChange={(value) => onChange({ ...settings, longBreakMinutes: value })} />
        <Text style={styles.helper}>Choose a duration between 1 and 90 minutes.</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.switchRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.sectionTitle}>Vibration feedback</Text>
            <Text style={styles.helper}>Use a short vibration when a timer finishes.</Text>
          </View>
          <Switch
            value={settings.vibrationEnabled}
            onValueChange={(value) => onChange({ ...settings, vibrationEnabled: value })}
            trackColor={{ false: "#DAD9E3", true: "#B9B4FF" }}
            thumbColor={settings.vibrationEnabled ? "#6C63FF" : "#F5F5F5"}
          />
        </View>
      </View>

      <PrimaryButton title="Save settings" onPress={onSave} />
      <View style={{ height: 10 }} />
      <PrimaryButton title="Restore defaults" onPress={onReset} secondary />
      <Text style={styles.footer}>Your preferences are stored locally on this device.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1 },
  content: { padding: 22, paddingBottom: 35 },
  eyebrow: { color: "#8C8A9B", fontSize: 10, fontWeight: "800", letterSpacing: 1.2, marginTop: 24, marginBottom: 7 },
  title: { color: "#25243A", fontSize: 29, fontWeight: "800" },
  subtitle: { color: "#898797", fontSize: 13, marginTop: 7, marginBottom: 22 },
  card: { backgroundColor: "#FFFFFF", borderRadius: 18, padding: 18, marginBottom: 14 },
  sectionTitle: { color: "#34334A", fontSize: 14, fontWeight: "800", marginBottom: 12 },
  durationRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: "#F0EFF5" },
  durationLabel: { color: "#686678", fontSize: 12, fontWeight: "600" },
  stepper: { flexDirection: "row", alignItems: "center", gap: 11 },
  stepButton: { width: 30, height: 30, borderRadius: 10, backgroundColor: "#F0EFFF", alignItems: "center", justifyContent: "center" },
  stepText: { color: "#6259E8", fontSize: 19, fontWeight: "700" },
  durationValue: { color: "#34334A", fontSize: 12, fontWeight: "800", minWidth: 48, textAlign: "center" },
  helper: { color: "#9694A3", fontSize: 10, lineHeight: 16, marginTop: 9 },
  switchRow: { flexDirection: "row", alignItems: "center" },
  footer: { color: "#9A98A7", fontSize: 10, textAlign: "center", marginTop: 18 }
});
