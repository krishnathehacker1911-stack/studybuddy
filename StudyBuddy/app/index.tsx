import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BuddyMascot } from '@/src/components/BuddyMascot';
import { PrimaryButton } from '@/src/components/PrimaryButton';
import { getStudentProfile, StudentProfile } from '@/src/services/profileStorage';
import { palette, radius, useAppTheme } from '@/src/theme';

export default function WelcomeScreen() {
  const theme = useAppTheme();
  const [profile, setProfile] = useState<StudentProfile | null>(null);

  useEffect(() => {
    let active = true;
    getStudentProfile().then((savedProfile) => {
      if (active) setProfile(savedProfile);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.colors.background }]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.page}>
          <View style={styles.brandRow}>
            <View style={styles.brandMark}>
              <Text style={styles.brandSparkle}>✦</Text>
            </View>
            <View>
              <Text style={[styles.brandName, { color: theme.colors.text }]}>StudyBuddy</Text>
              <Text style={[styles.brandCaption, { color: theme.colors.muted }]}>YOUR STUDY SIDEKICK</Text>
            </View>
          </View>

          <View style={styles.illustrationCard}>
            <View style={styles.blobLarge} />
            <View style={styles.blobSmall} />
            <View style={styles.dotOne} />
            <View style={styles.dotTwo} />
            <View style={styles.mascotWrap}>
              <BuddyMascot size={196} expression="happy" />
            </View>
            <View style={styles.mascotNote}>
              <Text style={styles.noteSparkle}>✦</Text>
              <Text style={styles.noteText}>One step at a time</Text>
            </View>
            <View style={styles.floatingHeart}>
              <Text style={styles.heartText}>♡</Text>
            </View>
          </View>

          <View style={styles.copyBlock}>
            <View style={[styles.eyebrow, { backgroundColor: theme.colors.lavender }]}>
              <Text style={styles.eyebrowText}>A LITTLE PLAN. A LOT LESS STRESS.</Text>
            </View>
            <Text style={[styles.title, { color: theme.colors.text }]}>
              Make room for{ '\n' }your <Text style={styles.titleAccent}>best work.</Text>
            </Text>
            <Text style={[styles.subtitle, { color: theme.colors.muted }]}>
              Your friendly AI companion for smarter studying. Build a routine that fits real life, with Buddy cheering you on.
            </Text>
          </View>

          <View style={styles.actions}>
            <PrimaryButton
              title={profile ? `Open my planner, ${profile.name.split(' ')[0]}` : 'Start my study journey'}
              onPress={() => router.push(profile ? '/(tabs)/home' : '/onboarding')}
              accessibilityHint={profile ? 'Opens the StudyBuddy home screen' : 'Begins a short local profile setup'}
            />
            {profile ? (
              <Pressable
                accessibilityRole="button"
                onPress={() => router.push('/onboarding')}
                style={styles.editProfileButton}>
                <Text style={[styles.editProfileText, { color: theme.colors.muted }]}>Edit my starter profile</Text>
              </Pressable>
            ) : (
              <Text style={[styles.privacyNote, { color: theme.colors.muted }]}>No pressure. You can change your details later.</Text>
            )}
          </View>

          <View style={styles.valueRow}>
            <ValuePill icon="◷" label="Focus" color={theme.colors.sky} textColor={theme.colors.text} />
            <ValuePill icon="▦" label="Plan" color={theme.colors.mint} textColor={theme.colors.text} />
            <ValuePill icon="✦" label="Progress" color={theme.colors.peach} textColor={theme.colors.text} />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

type ValuePillProps = { icon: string; label: string; color: string; textColor: string };

function ValuePill({ icon, label, color, textColor }: ValuePillProps) {
  return (
    <View style={[styles.valuePill, { backgroundColor: color }]}>
      <Text style={[styles.valueIcon, { color: palette.purpleDeep }]}>{icon}</Text>
      <Text style={[styles.valueLabel, { color: textColor }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  scrollContent: { flexGrow: 1, paddingHorizontal: 22, paddingVertical: 18, alignItems: 'center' },
  page: { width: '100%', maxWidth: 460, flexGrow: 1 },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 11, marginBottom: 22 },
  brandMark: {
    width: 43,
    height: 43,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.purple,
    borderRadius: 15,
  },
  brandSparkle: { color: '#FFFFFF', fontSize: 24, fontWeight: '700', marginTop: -2 },
  brandName: { fontSize: 19, lineHeight: 23, fontWeight: '800', letterSpacing: -0.4 },
  brandCaption: { marginTop: 2, fontSize: 9, fontWeight: '700', letterSpacing: 1.3 },
  illustrationCard: {
    height: 242,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3EEFF',
    borderRadius: radius.lg,
    position: 'relative',
  },
  blobLarge: {
    position: 'absolute',
    width: 204,
    height: 204,
    top: 17,
    left: '50%',
    marginLeft: -102,
    borderRadius: 105,
    backgroundColor: '#E7DFFF',
  },
  blobSmall: {
    position: 'absolute',
    width: 85,
    height: 85,
    top: 40,
    left: 29,
    borderRadius: 50,
    backgroundColor: '#E5F0FF',
  },
  dotOne: { position: 'absolute', top: 41, right: 39, width: 11, height: 11, borderRadius: 6, backgroundColor: '#F3B974' },
  dotTwo: { position: 'absolute', bottom: 45, left: 52, width: 8, height: 8, borderRadius: 5, backgroundColor: '#9CD8B7' },
  mascotWrap: { marginTop: 4 },
  mascotNote: {
    position: 'absolute',
    right: 14,
    bottom: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: radius.pill,
    backgroundColor: '#FFFFFF',
    shadowColor: '#6D5B9A',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 2,
  },
  noteSparkle: { color: palette.purple, fontSize: 13, fontWeight: '800' },
  noteText: { color: palette.ink, fontSize: 11, fontWeight: '700' },
  floatingHeart: {
    position: 'absolute',
    top: 23,
    right: 40,
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    transform: [{ rotate: '9deg' }],
  },
  heartText: { color: '#D87998', fontSize: 21, lineHeight: 25, fontWeight: '700' },
  copyBlock: { paddingTop: 25 },
  eyebrow: { alignSelf: 'flex-start', borderRadius: radius.pill, paddingHorizontal: 11, paddingVertical: 7 },
  eyebrowText: { color: palette.purpleDeep, fontSize: 9, fontWeight: '800', letterSpacing: 1 },
  title: { marginTop: 13, fontSize: 35, lineHeight: 40, fontWeight: '800', letterSpacing: -1.1 },
  titleAccent: { color: palette.purpleDeep },
  subtitle: { marginTop: 11, fontSize: 15, lineHeight: 23, fontWeight: '400' },
  actions: { marginTop: 21 },
  editProfileButton: { alignSelf: 'center', paddingVertical: 13, paddingHorizontal: 16 },
  editProfileText: { fontSize: 13, fontWeight: '600' },
  privacyNote: { marginTop: 12, textAlign: 'center', fontSize: 12, lineHeight: 18 },
  valueRow: { flexDirection: 'row', gap: 9, marginTop: 18, marginBottom: 8 },
  valuePill: { flex: 1, minHeight: 39, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, borderRadius: radius.pill, paddingHorizontal: 7 },
  valueIcon: { fontSize: 13, fontWeight: '800' },
  valueLabel: { fontSize: 11, fontWeight: '700' },
});
