import { Tabs } from 'expo-router';
import { StyleSheet, Text } from 'react-native';

import { useAppTheme } from '@/src/theme';

const tabMeta = {
  home: { title: 'Home', icon: '⌂' },
  timetable: { title: 'Timetable', icon: '▦' },
  planner: { title: 'AI Planner', icon: '✦' },
  progress: { title: 'Progress', icon: '↗' },
  profile: { title: 'Profile', icon: '◉' },
} as const;

export default function TabLayout() {
  const theme = useAppTheme();

  return (
    <Tabs
      screenOptions={({ route }) => {
        const meta = tabMeta[route.name as keyof typeof tabMeta] ?? tabMeta.home;
        return {
          headerShown: false,
          tabBarActiveTintColor: theme.colors.primary,
          tabBarInactiveTintColor: theme.colors.tabInactive,
          tabBarLabel: meta.title,
          tabBarLabelStyle: styles.label,
          tabBarIcon: ({ color, focused }) => (
            <Text style={[styles.icon, { color }, focused && styles.focusedIcon]}>{meta.icon}</Text>
          ),
          tabBarStyle: [
            styles.tabBar,
            {
              backgroundColor: theme.colors.surface,
              borderTopColor: theme.colors.border,
            },
          ],
        };
      }}>
      <Tabs.Screen name="home" />
      <Tabs.Screen name="timetable" />
      <Tabs.Screen name="planner" />
      <Tabs.Screen name="progress" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: { height: 66, paddingTop: 6, paddingBottom: 8, borderTopWidth: StyleSheet.hairlineWidth, elevation: 10 },
  label: { fontSize: 10, lineHeight: 13, fontWeight: '700' },
  icon: { fontSize: 19, lineHeight: 23, fontWeight: '700' },
  focusedIcon: { transform: [{ scale: 1.07 }] },
});
