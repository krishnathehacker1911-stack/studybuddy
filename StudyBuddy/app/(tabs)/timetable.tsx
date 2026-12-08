import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { FeatureInProgress } from '@/src/components/FeatureInProgress';
import { radius, useAppTheme } from '@/src/theme';

export default function TimetableScreen() {
  const theme = useAppTheme();
  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <View style={styles.header}>
        <Text style={[styles.eyebrow, { color: theme.colors.primary }]}>YOUR WEEK</Text>
        <Text style={[styles.heading, { color: theme.colors.text }]}>Timetable</Text>
      </View>
      <View style={[styles.contentCard, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
        <FeatureInProgress
          icon="▦"
          title="Your week is a blank page"
          description="The timetable editor is next. It will support recurring classes, manual entry, uploads, and one-off changes."
          nextStep="Next up · timetable editor"
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, paddingHorizontal: 20, paddingTop: 18, paddingBottom: 8 },
  header: { marginBottom: 17 },
  eyebrow: { fontSize: 10, fontWeight: '800', letterSpacing: 1.2 },
  heading: { marginTop: 5, fontSize: 28, lineHeight: 34, fontWeight: '800', letterSpacing: -0.6 },
  contentCard: { flex: 1, borderWidth: 1, borderRadius: radius.lg },
});
