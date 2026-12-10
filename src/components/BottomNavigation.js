import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

const tabs = [
  { key: "focus", label: "Focus", icon: "◷" },
  { key: "stats", label: "Stats", icon: "▥" },
  { key: "settings", label: "Settings", icon: "⚙" }
];

export default function BottomNavigation({ activeTab, onChange }) {
  return (
    <View style={styles.container}>
      {tabs.map((tab) => {
        const active = activeTab === tab.key;
        return (
          <Pressable
            key={tab.key}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            onPress={() => onChange(tab.key)}
            style={styles.tab}
          >
            <Text style={[styles.icon, active && styles.active]}>{tab.icon}</Text>
            <Text style={[styles.label, active && styles.active]}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#ECEBF2",
    paddingTop: 10,
    paddingBottom: 12
  },
  tab: { flex: 1, alignItems: "center", gap: 3 },
  icon: { fontSize: 21, color: "#9A99A8" },
  label: { fontSize: 11, color: "#9A99A8", fontWeight: "600" },
  active: { color: "#6C63FF" }
});
