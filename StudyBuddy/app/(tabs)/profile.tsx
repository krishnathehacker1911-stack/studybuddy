import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BuddyMascot } from '@/src/components/BuddyMascot';
import { getStudentProfile, StudentProfile, clearStudentProfile } from '@/src/services/profileStorage';
import { palette, radius, useAppTheme } from '@/src/theme';

const educationLabels = {
  school: 'School',
  college: 'College or university',
  'exam-prep': 'Exam preparation',
} as const;

export default function ProfileScreen() {
  const theme = useAppTheme();
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    getStudentProfile().then((savedProfile) => {
      if (active) {
        setProfile(savedProfile);
        setLoading(false);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  async function removeProfile() {
    await clearStudentProfile();
    router.replace('/');
  }

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.page}>
          <Text style={[styles.eyebrow, { color: theme.colors.primary }]}>YOUR SPACE</Text>
          <Text style={[styles.heading, { color: theme.colors.text }]}>Profile</Text>

          <View style={[styles.profileCard, { backgroundColor: theme.colors.surface, borderColor: theme.colors.border }]}>
            <View style={styles.mascotHolder}><BuddyMascot size={100} expression="happy" /></View>
            {loading ? (
              <Text style={[styles.statusText, { color: theme.colors.muted }]}>Loading your local profile…</Text>
            ) : profile ? (
              <>
                <Text style={[styles.name, { color: theme.colors.text }]}>{profile.name}</Text>
                <Text style={[styles.level, { color: theme.colors.muted }]}>{educationLabels[profile.educationLevel]}</Text>
                <View style={[styles.localPill, { backgroundColor: theme.colors.mint }]}>
                  <View style={styles.localDot} />
                  <Text style={styles.localPillText}>SAVED ON THIS DEVICE</Text>
                </View>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => router.push('/onboarding')}
                  style={({ pressed }) => [styles.editButton, { borderColor: theme.colors.border }, pressed && styles.pressed]}>
                  <Text style={[styles.editText, { color: theme.colors.primary }]}>Edit starter profile</Text>
                </Pressable>
              </>
            ) : (
              <>
                <Text style={[styles.name, { color: theme.colors.text }]}>No profile yet</Text>
                <Text style={[styles.level, { color: theme.colors.muted }]}>Create a local starter profile to personalize the app.</Text>
                <Pressable accessibilityRole="button" onPress={() => router.push('/onboarding')} style={styles.editButton}>
                  <Text style={[styles.editText, { color: theme.colors.primary }]}>Set up profile</Text>
                </Pressable>
              </>
            )}
          </View>

          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Privacy for this build</Text>
          <Text style={[styles.privacyCopy, { color: theme.colors.muted }]}>Your name and study path are stored locally with AsyncStorage. No account, cloud sync, or password is used yet.</Text>

          {profile ? (
            confirmClear ? (
              <View style={[styles.confirmCard, { backgroundColor: theme.colors.rose, borderColor: '#F2D5DE' }]}>
                <Text style={[styles.confirmTitle, { color: theme.colors.text }]}>Remove this local profile?</Text>
                <Text style={[styles.confirmCopy, { color: theme.colors.muted }]}>This clears the saved name and study path from this device.</Text>
                <View style={styles.confirmActions}>
                  <Pressable accessibilityRole="button" onPress={() => setConfirmClear(false)} style={styles.keepButton}>
                    <Text style={[styles.keepText, { color: theme.colors.text }]}>Keep it</Text>
                  </Pressable>
                  <Pressable accessibilityRole="button" onPress={() => void removeProfile()} style={styles.removeButton}>
                    <Text style={styles.removeText}>Remove profile</Text>
                  </Pressable>
                </View>
              </View>
            ) : (
              <Pressable accessibilityRole="button" onPress={() => setConfirmClear(true)} style={styles.removeLink}>
                <Text style={[styles.removeLinkText, { color: theme.colors.danger }]}>Remove local profile</Text>
              </Pressable>
            )
          ) : null}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  scrollContent: { flexGrow: 1, paddingHorizontal: 20, paddingTop: 22, paddingBottom: 30, alignItems: 'center' },
  page: { width: '100%', maxWidth: 480 },
  eyebrow: { fontSize: 10, fontWeight: '800', letterSpacing: 1.2 },
  heading: { marginTop: 5, marginBottom: 18, fontSize: 28, lineHeight: 34, fontWeight: '800', letterSpacing: -0.6 },
  profileCard: { alignItems: 'center', padding: 20, borderWidth: 1, borderRadius: radius.lg },
  mascotHolder: { height: 103, justifyContent: 'center', overflow: 'hidden' },
  name: { marginTop: 4, fontSize: 21, lineHeight: 27, fontWeight: '800' },
  level: { marginTop: 4, textAlign: 'center', fontSize: 13, lineHeight: 19 },
  statusText: { fontSize: 13, lineHeight: 19 },
  localPill: { flexDirection: 'row', alignItems: 'center', gap: 7, marginTop: 12, paddingHorizontal: 10, paddingVertical: 7, borderRadius: radius.pill },
  localDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#3C8D67' },
  localPillText: { color: '#397754', fontSize: 9, fontWeight: '800', letterSpacing: 0.7 },
  editButton: { marginTop: 16, minHeight: 44, minWidth: 190, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderRadius: radius.md },
  editText: { fontSize: 13, fontWeight: '800' },
  pressed: { opacity: 0.75 },
  sectionTitle: { marginTop: 24, fontSize: 16, lineHeight: 22, fontWeight: '800' },
  privacyCopy: { marginTop: 6, fontSize: 13, lineHeight: 20 },
  removeLink: { alignSelf: 'flex-start', marginTop: 18, paddingVertical: 10, paddingRight: 12 },
  removeLinkText: { fontSize: 13, fontWeight: '700' },
  confirmCard: { marginTop: 16, padding: 15, borderWidth: 1, borderRadius: radius.md },
  confirmTitle: { fontSize: 14, fontWeight: '800' },
  confirmCopy: { marginTop: 4, fontSize: 12, lineHeight: 18 },
  confirmActions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 10, marginTop: 13 },
  keepButton: { minHeight: 40, justifyContent: 'center', paddingHorizontal: 12 },
  keepText: { fontSize: 12, fontWeight: '700' },
  removeButton: { minHeight: 40, justifyContent: 'center', paddingHorizontal: 14, borderRadius: 12, backgroundColor: palette.red },
  removeText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
});
