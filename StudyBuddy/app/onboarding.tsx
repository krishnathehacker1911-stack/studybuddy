import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PrimaryButton } from '@/src/components/PrimaryButton';
import { EducationLevel, getStudentProfile, saveStudentProfile } from '@/src/services/profileStorage';
import { palette, radius, useAppTheme } from '@/src/theme';

const educationOptions: { value: EducationLevel; title: string; detail: string; icon: string }[] = [
  { value: 'school', title: 'School', detail: 'Classes, homework, and exams', icon: '✎' },
  { value: 'college', title: 'College or university', detail: 'Courses, projects, and semesters', icon: '⌂' },
  { value: 'exam-prep', title: 'Exam preparation', detail: 'A focused plan for a big goal', icon: '✦' },
];

export default function OnboardingScreen() {
  const theme = useAppTheme();
  const [name, setName] = useState('');
  const [educationLevel, setEducationLevel] = useState<EducationLevel | null>(null);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    getStudentProfile().then((profile) => {
      if (active && profile) {
        setName(profile.name);
        setEducationLevel(profile.educationLevel);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  async function handleContinue() {
    const cleanedName = name.trim().replace(/\s+/g, ' ');
    if (cleanedName.length < 2) {
      setError('Please enter at least two characters for your name.');
      return;
    }
    if (!educationLevel) {
      setError('Choose the study path that fits you best.');
      return;
    }

    setError('');
    setSaving(true);
    try {
      await saveStudentProfile({ name: cleanedName, educationLevel });
      router.replace('/(tabs)/home');
    } catch {
      setError('Your profile could not be saved on this device. Please try again.');
      setSaving(false);
    }
  }

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.colors.background }]}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
          <View style={styles.page}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Go back to the welcome screen"
              onPress={() => router.back()}
              style={styles.backButton}>
              <Text style={[styles.backArrow, { color: theme.colors.text }]}>‹</Text>
              <Text style={[styles.backLabel, { color: theme.colors.text }]}>Back</Text>
            </Pressable>

            <View style={styles.stepLabel}>
              <View style={styles.stepDot} />
              <Text style={styles.stepText}>YOUR FIRST STEP · 1 OF 1</Text>
            </View>
            <Text style={[styles.title, { color: theme.colors.text }]}>Let's make this{ '\n' }feel like yours.</Text>
            <Text style={[styles.subtitle, { color: theme.colors.muted }]}>Just the basics for now. You can add your routine and subjects later.</Text>

            <View style={styles.formSection}>
              <Text style={[styles.label, { color: theme.colors.text }]}>What should Buddy call you?</Text>
              <TextInput
                accessibilityLabel="Your name"
                autoCapitalize="words"
                autoCorrect={false}
                maxLength={40}
                onChangeText={(value) => {
                  setName(value);
                  if (error) setError('');
                }}
                placeholder="Your first name"
                placeholderTextColor={theme.colors.muted}
                returnKeyType="done"
                style={[
                  styles.input,
                  {
                    color: theme.colors.text,
                    backgroundColor: theme.colors.surface,
                    borderColor: error ? theme.colors.danger : theme.colors.border,
                  },
                ]}
                value={name}
              />
            </View>

            <View style={styles.formSection}>
              <Text style={[styles.label, { color: theme.colors.text }]}>What best describes your studies?</Text>
              <View style={styles.options}>
                {educationOptions.map((option) => {
                  const selected = educationLevel === option.value;
                  return (
                    <Pressable
                      key={option.value}
                      accessibilityRole="radio"
                      accessibilityState={{ checked: selected }}
                      onPress={() => {
                        setEducationLevel(option.value);
                        if (error) setError('');
                      }}
                      style={[
                        styles.option,
                        {
                          backgroundColor: selected ? theme.colors.lavender : theme.colors.surface,
                          borderColor: selected ? theme.colors.primary : theme.colors.border,
                        },
                      ]}>
                      <View style={styles.optionIconWrap}>
                        <Text style={styles.optionIcon}>{option.icon}</Text>
                      </View>
                      <View style={styles.optionCopy}>
                        <Text style={[styles.optionTitle, { color: theme.colors.text }]}>{option.title}</Text>
                        <Text style={[styles.optionDetail, { color: theme.colors.muted }]}>{option.detail}</Text>
                      </View>
                      <View style={[styles.radio, { borderColor: selected ? theme.colors.primary : theme.colors.border }]}>
                        {selected ? <View style={[styles.radioSelected, { backgroundColor: theme.colors.primary }]} /> : null}
                      </View>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            {error ? (
              <Text accessibilityRole="alert" style={[styles.errorText, { color: theme.colors.danger }]}>
                {error}
              </Text>
            ) : null}

            <PrimaryButton
              title="Continue to StudyBuddy"
              onPress={() => void handleContinue()}
              loading={saving}
              style={styles.continueButton}
              accessibilityHint="Saves your starter profile on this device and opens the app"
            />
            <Text style={[styles.localNote, { color: theme.colors.muted }]}>For this foundation build, this starter profile stays on this device. Account sync comes later.</Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  flex: { flex: 1 },
  scrollContent: { flexGrow: 1, paddingHorizontal: 22, paddingVertical: 12, alignItems: 'center' },
  page: { width: '100%', maxWidth: 460, flex: 1 },
  backButton: { alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 7, minHeight: 44, paddingRight: 12 },
  backArrow: { fontSize: 30, lineHeight: 32, marginTop: -4 },
  backLabel: { fontSize: 14, fontWeight: '700' },
  stepLabel: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 22 },
  stepDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: palette.purple },
  stepText: { color: palette.purpleDeep, fontSize: 10, fontWeight: '800', letterSpacing: 1 },
  title: { marginTop: 13, fontSize: 33, lineHeight: 39, fontWeight: '800', letterSpacing: -0.8 },
  subtitle: { marginTop: 9, fontSize: 15, lineHeight: 22 },
  formSection: { marginTop: 27 },
  label: { marginBottom: 10, fontSize: 14, fontWeight: '700' },
  input: { height: 55, borderWidth: 1, borderRadius: radius.md, paddingHorizontal: 16, fontSize: 16 },
  options: { gap: 10 },
  option: { minHeight: 75, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 13, paddingVertical: 11, borderWidth: 1.5, borderRadius: radius.md },
  optionIconWrap: { width: 42, height: 42, alignItems: 'center', justifyContent: 'center', borderRadius: 14, backgroundColor: '#F3EEFF' },
  optionIcon: { color: palette.purpleDeep, fontSize: 20, fontWeight: '800' },
  optionCopy: { flex: 1, marginLeft: 12 },
  optionTitle: { fontSize: 14, fontWeight: '700' },
  optionDetail: { marginTop: 3, fontSize: 11, lineHeight: 15 },
  radio: { width: 20, height: 20, borderRadius: 10, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center', marginLeft: 8 },
  radioSelected: { width: 10, height: 10, borderRadius: 5 },
  errorText: { marginTop: 13, fontSize: 13, lineHeight: 19, fontWeight: '600' },
  continueButton: { marginTop: 24 },
  localNote: { marginTop: 13, marginBottom: 16, fontSize: 11, lineHeight: 17, textAlign: 'center' },
});
