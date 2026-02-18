import { Tabs } from 'expo-router';

import { Icon } from '@/components/design-system';
import { useThemeStyle } from '@/components/theme/useThemeStyle';
import { locale } from '@/constants/locale';

export default function TabLayout() {
  const { c } = useThemeStyle();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: c.accentPurple,
        tabBarInactiveTintColor: c.textTertiary,
        tabBarStyle: {
          backgroundColor: c.bgPrimary,
          borderTopColor: c.borderSecondary,
          paddingTop: 8,
        },
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: locale.tabs.home,
          tabBarIcon: ({ color }) => (
            <Icon name="House" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="roster"
        options={{
          title: locale.tabs.rooster,
          tabBarIcon: ({ color }) => (
            <Icon name="Calendar" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="publications"
        options={{
          title: locale.tabs.publications,
          tabBarIcon: ({ color }) => (
            <Icon name="List" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: locale.tabs.profile,
          tabBarIcon: ({ color }) => (
            <Icon name="UserCircle" size={24} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
