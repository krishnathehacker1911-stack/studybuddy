import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { radius, useAppTheme } from '@/src/theme';

export default function NotFoundScreen() {
  const theme = useAppTheme();
  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: theme.colors.background }]}>
      <View style={[styles.mark, { backgroundColor: theme.colors.lavender }]}>
        <Text style={[styles.sparkle, { color: theme.colors.primary }]}>✦</Text>
      </View>
      <Text style={[styles.title, { color: theme.colors.text }]}>This page wandered off.</Text>
      <Text style={[styles.description, { color: theme.colors.muted }]}>Let's get you back to your study space.</Text>
      <Link href="/" asChild>
        <Pressable style={[styles.button, { backgroundColor: theme.colors.primary }]}>
          <Text style={styles.buttonText}>Back to welcome</Text>
        </Pressable>
      </Link>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 28 },
  mark: { width: 62, height: 62, alignItems: 'center', justifyContent: 'center', borderRadius: 22 },
  sparkle: { fontSize: 32, fontWeight: '800' },
  title: { marginTop: 18, textAlign: 'center', fontSize: 22, fontWeight: '800' },
  description: { marginTop: 7, textAlign: 'center', fontSize: 14, lineHeight: 21 },
  button: { marginTop: 22, minHeight: 50, justifyContent: 'center', paddingHorizontal: 20, borderRadius: radius.md },
  buttonText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
});
