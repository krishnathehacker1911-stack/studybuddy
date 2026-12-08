import { router } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BuddyMascot } from '@/src/components/BuddyMascot';
import { getStudentProfile, StudentProfile } from '@/src/services/profileStorage';
import { palette, radius, useAppTheme } from '@/src/theme';

export default function HomeScreen() {
  const theme = useAppTheme();
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let active = true;
    getStudentProfile().then((savedProfile) => {
      if (active) {
        setProfile(savedProfile);
        setLoaded(true);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const dateLabel = useMemo(
    () => new Intl.DateTimeFormat('en-IN', { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date()),
    [],
  );
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const firstName = profile?.name.split(' ')[0] ?? 'there';

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.page}>
          <View style={styles.topRow}>
            <View>
              <Text style={[styles.date, { color: theme.colors.muted }]}>{dateLabel}</Text>
              <Text style={[styles.greeting, { color: theme.colors.text }]}>{greeting}, {loaded ? firstName : '…'}!</Text>
            </View>
            <View style={[styles.avatar, { backgroundColor: theme.colors.lavender }]}>
              <Text style={styles.avatarGlyph}>✦</Text>
            </View>
          </View>

          <View style={[styles.heroCard, { backgroundColor: theme.colors.lavender }]}>
            <View style={styles.heroCopy}>
              <Text style={styles.heroEyebrow}>YOUR STUDY SPACE</Text>
              <Text style={[styles.heroTitle, { color: theme.colors.text }]}>One small step{ '\n' }is a good start.</Text>
              <Text style={[styles.heroDescription, { color: theme.colors.muted }]}>A flexible plan should help your day, not fill every minute.</Text>
            </View>
            <View style={styles.heroBuddy}>
              <BuddyMascot size={106} expression="encouraging" />
            </View>
            <View style={styles.heroSparkle}><Text style={styles.sparkleText}>✦</Text></View>
          </View>

          <View style={styles.sectionHeadingRow}>
            <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Today's rhythm</Text>
            <View style={[styles.todayTag, { backgroundColor: theme.colors.mint }]}>
              <Text style={styles.todayTagText}>A FRESH START</Text>
            </View>
          </View>

          <Pressable
            accessibilityRole="button"
            accessibilityHint="Opens your weekly timetable"
            onPress={() => router.push('/(tabs)/timetable')}
            style={({ pressed }) => [
              styles.emptyPlanCard,
              { backgroundColor: theme.colors.surface, borderColor: theme.colors.border },
              pressed && styles.pressed,
            ]}>
            <View style={[styles.emptyIcon, { backgroundColor: theme.colors.sky }]}>
              <Text style={styles.emptyIconText}>▦</Text>
            </View>
            <View style={styles.emptyCopy}>
              <Text style={[styles.emptyTitle, { color: theme.colors.text }]}>Your timetable is still empty</Text>
              <Text style={[styles.emptyDescription, { color: theme.colors.muted }]}>Open the timetable tab to see what's coming next in the build.</Text>
            </View>
            <Text style={[styles.chevron, { color: theme.colors.primary }]}>›</Text>
          </Pressable>

          <View style={[styles.tipCard, { backgroundColor: theme.colors.peach }]}>
            <View style={styles.tipIcon}><Text style={styles.tipIconText}>☼</Text></View>
            <View style={styles.tipCopy}>
              <Text style={[styles.tipTitle, { color: theme.colors.text }]}>Buddy's gentle reminder</Text>
              <Text style={[styles.tipDescription, { color: theme.colors.muted }]}>You don't need a perfect day. Just choose one thing to begin.</Text>
            </View>
          </View>

          <Text style={[styles.buildNote, { color: theme.colors.muted }]}>Your starter profile is stored on this device. Timetable, planning, and progress features are being built next.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  scrollContent: { flexGrow: 1, paddingHorizontal: 20, paddingTop: 18, paddingBottom: 22, alignItems: 'center' },
  page: { width: '100%', maxWidth: 480 },
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 },
  date: { fontSize: 12, lineHeight: 17, fontWeight: '600' },
  greeting: { marginTop: 3, fontSize: 23, lineHeight: 29, fontWeight: '800', letterSpacing: -0.5 },
  avatar: { width: 43, height: 43, alignItems: 'center', justifyContent: 'center', borderRadius: 15 },
  avatarGlyph: { color: palette.purpleDeep, fontSize: 23, fontWeight: '800' },
  heroCard: { minHeight: 205, flexDirection: 'row', overflow: 'hidden', padding: 20, borderRadius: radius.lg, position: 'relative' },
  heroCopy: { flex: 1, zIndex: 2, justifyContent: 'center', paddingRight: 0 },
  heroEyebrow: { color: palette.purpleDeep, fontSize: 9, fontWeight: '800', letterSpacing: 1.1 },
  heroTitle: { marginTop: 8, fontSize: 22, lineHeight: 27, fontWeight: '800', letterSpacing: -0.5 },
  heroDescription: { maxWidth: 205, marginTop: 7, fontSize: 12, lineHeight: 17 },
  heroBuddy: { position: 'absolute', right: -3, bottom: 4 },
  heroSparkle: { position: 'absolute', right: 116, top: 18 },
  sparkleText: { color: '#E5A54E', fontSize: 20, fontWeight: '800' },
  sectionHeadingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 25, marginBottom: 12 },
  sectionTitle: { fontSize: 18, lineHeight: 23, fontWeight: '800' },
  todayTag: { paddingHorizontal: 9, paddingVertical: 6, borderRadius: radius.pill },
  todayTagText: { color: '#397754', fontSize: 8, fontWeight: '800', letterSpacing: 0.7 },
  emptyPlanCard: { minHeight: 94, flexDirection: 'row', alignItems: 'center', padding: 14, borderWidth: 1, borderRadius: radius.md },
  emptyIcon: { width: 43, height: 43, alignItems: 'center', justifyContent: 'center', borderRadius: 14 },
  emptyIconText: { color: palette.purpleDeep, fontSize: 20, fontWeight: '800' },
  emptyCopy: { flex: 1, marginLeft: 12, marginRight: 8 },
  emptyTitle: { fontSize: 13, lineHeight: 18, fontWeight: '700' },
  emptyDescription: { marginTop: 3, fontSize: 11, lineHeight: 16 },
  chevron: { fontSize: 27, lineHeight: 30, fontWeight: '400' },
  pressed: { opacity: 0.84 },
  tipCard: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 13, padding: 15, borderRadius: radius.md },
  tipIcon: { width: 38, height: 38, alignItems: 'center', justifyContent: 'center', borderRadius: 13, backgroundColor: '#FFFFFF' },
  tipIconText: { color: '#D18C35', fontSize: 23, fontWeight: '700' },
  tipCopy: { flex: 1 },
  tipTitle: { fontSize: 12, fontWeight: '800' },
  tipDescription: { marginTop: 3, fontSize: 11, lineHeight: 16 },
  buildNote: { marginTop: 18, textAlign: 'center', fontSize: 10, lineHeight: 15 },
});
