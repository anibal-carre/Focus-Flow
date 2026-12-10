import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { getLocalDateKey } from "../utils/time";

function MetricCard({ value, label, accent }) {
  return (
    <View style={styles.metricCard}>
      <Text style={[styles.metricValue, { color: accent }]}>{value}</Text>
      <Text style={styles.metricLabel}>{label}</Text>
    </View>
  );
}

export default function StatsScreen({ sessions }) {
  const todayKey = getLocalDateKey();
  const todaySessions = sessions.filter((session) => getLocalDateKey(new Date(session.completedAt)) === todayKey);
  const focusSessions = todaySessions.filter((session) => session.mode === "focus");
  const totalMinutes = focusSessions.reduce((sum, session) => sum + session.durationMinutes, 0);
  const allFocusMinutes = sessions
    .filter((session) => session.mode === "focus")
    .reduce((sum, session) => sum + session.durationMinutes, 0);

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <Text style={styles.eyebrow}>YOUR PROGRESS</Text>
      <Text style={styles.title}>Small steps add up.</Text>
      <Text style={styles.subtitle}>A quick look at the focus time you've built.</Text>

      <View style={styles.metrics}>
        <MetricCard value={focusSessions.length} label="Sessions today" accent="#6C63FF" />
        <MetricCard value={`${totalMinutes}m`} label="Focus today" accent="#22A699" />
      </View>
      <View style={styles.totalCard}>
        <Text style={styles.totalLabel}>ALL-TIME FOCUS</Text>
        <Text style={styles.totalValue}>{Math.floor(allFocusMinutes / 60)}h {allFocusMinutes % 60}m</Text>
        <Text style={styles.totalDescription}>Time spent working toward your goals.</Text>
      </View>

      <Text style={styles.sectionTitle}>Recent sessions</Text>
      {sessions.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyTitle}>Your story starts here</Text>
          <Text style={styles.emptyText}>Complete your first focus session and it will appear here.</Text>
        </View>
      ) : (
        sessions.slice(0, 12).map((session) => (
          <View key={session.id} style={styles.sessionRow}>
            <View style={styles.sessionDot} />
            <View style={styles.sessionInfo}>
              <Text style={styles.sessionName}>{session.mode === "focus" ? "Focus session" : session.mode === "shortBreak" ? "Short break" : "Long break"}</Text>
              <Text style={styles.sessionDate}>{new Date(session.completedAt).toLocaleString()}</Text>
            </View>
            <Text style={styles.sessionDuration}>{session.durationMinutes} min</Text>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1 },
  content: { padding: 22, paddingBottom: 35 },
  eyebrow: { color: "#8C8A9B", fontSize: 10, fontWeight: "800", letterSpacing: 1.2, marginTop: 24, marginBottom: 7 },
  title: { color: "#25243A", fontSize: 29, fontWeight: "800" },
  subtitle: { color: "#898797", fontSize: 13, marginTop: 7, marginBottom: 22 },
  metrics: { flexDirection: "row", gap: 12 },
  metricCard: { flex: 1, backgroundColor: "#FFFFFF", borderRadius: 18, padding: 19 },
  metricValue: { fontSize: 30, fontWeight: "800" },
  metricLabel: { color: "#898797", fontSize: 11, marginTop: 5, fontWeight: "600" },
  totalCard: { backgroundColor: "#28273E", borderRadius: 20, padding: 22, marginTop: 14 },
  totalLabel: { color: "#B9B6DC", fontSize: 10, fontWeight: "800", letterSpacing: 1.3 },
  totalValue: { color: "#FFFFFF", fontSize: 32, fontWeight: "800", marginTop: 9 },
  totalDescription: { color: "#C3C1D5", fontSize: 11, marginTop: 5 },
  sectionTitle: { color: "#25243A", fontSize: 18, fontWeight: "800", marginTop: 28, marginBottom: 12 },
  emptyCard: { backgroundColor: "#FFFFFF", padding: 22, borderRadius: 17 },
  emptyTitle: { color: "#34334A", fontWeight: "800", fontSize: 14 },
  emptyText: { color: "#898797", fontSize: 12, marginTop: 6, lineHeight: 18 },
  sessionRow: { flexDirection: "row", alignItems: "center", backgroundColor: "#FFFFFF", borderRadius: 15, padding: 14, marginBottom: 9 },
  sessionDot: { width: 9, height: 9, borderRadius: 5, backgroundColor: "#6C63FF", marginRight: 12 },
  sessionInfo: { flex: 1 },
  sessionName: { color: "#34334A", fontSize: 13, fontWeight: "700" },
  sessionDate: { color: "#9A98A7", fontSize: 10, marginTop: 4 },
  sessionDuration: { color: "#6C63FF", fontWeight: "800", fontSize: 12 }
});
