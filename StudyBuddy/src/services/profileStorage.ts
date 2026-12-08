import AsyncStorage from '@react-native-async-storage/async-storage';

const PROFILE_KEY = '@studybuddy/profile/v1';

export type EducationLevel = 'school' | 'college' | 'exam-prep';

export type StudentProfile = {
  name: string;
  educationLevel: EducationLevel;
  savedAt: string;
};

export async function getStudentProfile(): Promise<StudentProfile | null> {
  try {
    const stored = await AsyncStorage.getItem(PROFILE_KEY);
    if (!stored) return null;

    const parsed: unknown = JSON.parse(stored);
    if (!isStudentProfile(parsed)) {
      await AsyncStorage.removeItem(PROFILE_KEY);
      return null;
    }

    return parsed;
  } catch {
    // A corrupt or unavailable local value should not prevent the app from opening.
    return null;
  }
}

export async function saveStudentProfile(
  profile: Omit<StudentProfile, 'savedAt'>,
): Promise<StudentProfile> {
  const saved: StudentProfile = { ...profile, savedAt: new Date().toISOString() };
  await AsyncStorage.setItem(PROFILE_KEY, JSON.stringify(saved));
  return saved;
}

export async function clearStudentProfile(): Promise<void> {
  await AsyncStorage.removeItem(PROFILE_KEY);
}

function isStudentProfile(value: unknown): value is StudentProfile {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Partial<StudentProfile>;
  return (
    typeof candidate.name === 'string' &&
    candidate.name.trim().length > 0 &&
    (candidate.educationLevel === 'school' ||
      candidate.educationLevel === 'college' ||
      candidate.educationLevel === 'exam-prep') &&
    typeof candidate.savedAt === 'string'
  );
}
