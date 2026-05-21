import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>🌍</Text>
      <Text style={styles.title}>Climate Watchdog</Text>
      <Text style={styles.subtitle}>
        Holding oil & gas companies accountable
      </Text>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Coming Soon</Text>
        <Text style={styles.cardBody}>
          Upload and audit climate reports from oil & gas companies.
          Spot greenwashing. Surface the data.
        </Text>
      </View>
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Start Auditing</Text>
      </TouchableOpacity>
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f2027', alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24 },
  emoji: { fontSize: 64, marginBottom: 12 },
  title: { fontSize: 32, fontWeight: '800', color: '#e0f2e9', letterSpacing: 1, marginBottom: 6 },
  subtitle: { fontSize: 14, color: '#7ecba1', marginBottom: 36, textAlign: 'center' },
  card: { backgroundColor: '#1a3a2a', borderRadius: 16, padding: 20, width: '100%', marginBottom: 28, borderWidth: 1, borderColor: '#2d5a40' },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#7ecba1', marginBottom: 8 },
  cardBody: { fontSize: 14, color: '#b0cfc0', lineHeight: 22 },
  button: { backgroundColor: '#2d8653', paddingVertical: 14, paddingHorizontal: 40, borderRadius: 30 },
  buttonText: { color: '#e0f2e9', fontSize: 16, fontWeight: '700', letterSpacing: 0.5 },
});