import React from 'react';
import { ScrollView, View, Text, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { getApiHealth, getItems } from './lib/api';
import { getAuthHealth, startMockOAuth } from './lib/auth';
import { API_BASE_URL, AUTH_BASE_URL, detectMode } from './lib/mode';

type ResultState = {
  action: string;
  url: string;
  payload: unknown;
  error?: string;
} | null;

export default function App() {
  const [result, setResult] = React.useState<ResultState>(null);
  const [loading, setLoading] = React.useState<string | null>(null);

  const run = async (label: string, fn: () => Promise<{ url: string; json: unknown }>) => {
    setLoading(label);
    try {
      const out = await fn();
      setResult({ action: label, url: out.url, payload: out.json });
    } catch (error) {
      setResult({
        action: label,
        url: 'request_failed',
        payload: null,
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    } finally {
      setLoading(null);
    }
  };

  const mode = detectMode();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Network Showcase</Text>
        <Text style={styles.subtitle}>Auto local mode + ngrok tunnel mode (nginx optional)</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Current Mode</Text>
          <Text style={styles.modeValue}>{mode}</Text>
          <Text style={styles.meta}>API: {API_BASE_URL}</Text>
          <Text style={styles.meta}>AUTH: {AUTH_BASE_URL}</Text>
        </View>

        <View style={styles.actions}>
          <ActionButton label="Ping API Health" disabled={!!loading} onPress={() => run('Ping API Health', getApiHealth)} />
          <ActionButton label="Fetch API Items" disabled={!!loading} onPress={() => run('Fetch API Items', getItems)} />
          <ActionButton label="Ping Auth Health" disabled={!!loading} onPress={() => run('Ping Auth Health', getAuthHealth)} />
          <ActionButton label="Start Mock OAuth" disabled={!!loading} onPress={() => run('Start Mock OAuth', startMockOAuth)} />
        </View>

        {loading && <Text style={styles.loading}>Running: {loading}</Text>}

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Latest Result</Text>
          {result ? (
            <>
              <Text style={styles.meta}>Action: {result.action}</Text>
              <Text style={styles.meta}>URL: {result.url}</Text>
              {result.error ? <Text style={styles.error}>Error: {result.error}</Text> : null}
              <Text style={styles.json}>{JSON.stringify(result.payload, null, 2)}</Text>
            </>
          ) : (
            <Text style={styles.meta}>Tap a button to test connectivity.</Text>
          )}
        </View>

        <Text style={styles.note}>This demo uses mock auth endpoints to explain networking concepts. It does not implement real OAuth providers.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function ActionButton({ label, onPress, disabled }: { label: string; onPress: () => void; disabled: boolean }) {
  return (
    <Pressable style={[styles.button, disabled && styles.buttonDisabled]} onPress={onPress} disabled={disabled}>
      <Text style={styles.buttonText}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f3f6fb',
  },
  container: {
    padding: 16,
    gap: 14,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#0f172a',
  },
  subtitle: {
    fontSize: 14,
    color: '#334155',
  },
  card: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#dbe5f3',
    borderRadius: 12,
    padding: 12,
    gap: 6,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1e293b',
  },
  modeValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0f172a',
    textTransform: 'uppercase',
  },
  meta: {
    fontSize: 13,
    color: '#334155',
  },
  actions: {
    gap: 10,
  },
  button: {
    backgroundColor: '#0f172a',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 12,
  },
  buttonDisabled: {
    opacity: 0.55,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '600',
    textAlign: 'center',
  },
  loading: {
    fontSize: 13,
    color: '#0f172a',
  },
  json: {
    marginTop: 6,
    fontSize: 12,
    color: '#1e293b',
    fontFamily: 'Menlo',
  },
  error: {
    marginTop: 4,
    color: '#b91c1c',
    fontSize: 13,
  },
  note: {
    fontSize: 12,
    color: '#475569',
    lineHeight: 18,
  },
});
