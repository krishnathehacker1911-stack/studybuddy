import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { radius, useAppTheme } from '@/src/theme';

type FeatureInProgressProps = {
  icon: string;
  title: string;
  description: string;
  nextStep: string;
};

export function FeatureInProgress({ icon, title, description, nextStep }: FeatureInProgressProps) {
  const theme = useAppTheme();

  return (
    <View style={styles.wrap}>
      <View style={[styles.iconCircle, { backgroundColor: theme.colors.lavender }]}>
        <Text style={styles.icon}>{icon}</Text>
      </View>
      <Text style={[styles.title, { color: theme.colors.text }]}>{title}</Text>
      <Text style={[styles.description, { color: theme.colors.muted }]}>{description}</Text>
      <View style={[styles.nextPill, { backgroundColor: theme.colors.softSurface, borderColor: theme.colors.border }]}>
        <View style={[styles.statusDot, { backgroundColor: theme.colors.primary }]} />
        <Text style={[styles.nextText, { color: theme.colors.muted }]}>{nextStep}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 28, paddingBottom: 38 },
  iconCircle: { width: 76, height: 76, alignItems: 'center', justifyContent: 'center', borderRadius: 28 },
  icon: { color: '#7256B3', fontSize: 31, fontWeight: '700' },
  title: { marginTop: 22, textAlign: 'center', fontSize: 21, lineHeight: 28, fontWeight: '800', letterSpacing: -0.3 },
  description: { maxWidth: 320, marginTop: 9, textAlign: 'center', fontSize: 14, lineHeight: 21 },
  nextPill: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 22, paddingHorizontal: 13, paddingVertical: 9, borderWidth: 1, borderRadius: radius.pill },
  statusDot: { width: 7, height: 7, borderRadius: 4 },
  nextText: { fontSize: 10, lineHeight: 13, fontWeight: '800', letterSpacing: 0.6, textTransform: 'uppercase' },
});
