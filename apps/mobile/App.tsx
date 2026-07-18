import { displayName } from "@company/core";
import React from "react";
import { SafeAreaView, StyleSheet, Text, View } from "react-native";

const currentUser = {
  name: "Admin",
  email: "admin@company.com",
};

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Enterprise App</Text>
        <Text style={styles.subtitle}>Mobile client — hello, {displayName(currentUser)}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, justifyContent: "center", alignItems: "center", gap: 8 },
  title: { fontSize: 24, fontWeight: "700" },
  subtitle: { fontSize: 15, color: "#555" },
});
