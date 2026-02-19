import { Tabs } from 'expo-router';

import { Icon } from '@/components/design-system';
import { CustomTabBar } from '@/components/modules/CustomTabBar';
import { locale } from '@/constants/locale';

export default function TabLayout() {
  return (
    <Tabs
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: locale.tabs.home,
          tabBarIcon: ({ color, focused }) => (
            <Icon
              name={focused ? 'HomeSelectedCustom' : 'HomeCustom'}
              size={24}
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="rooster"
        options={{
          title: locale.tabs.rooster,
          tabBarIcon: ({ color, focused }) => (
            <Icon
              name={focused ? 'CalendarSelectedCustom' : 'CalendarCustom'}
              size={24}
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="publications"
        options={{
          title: locale.tabs.publications,
          tabBarIcon: ({ color, focused }) => (
            <Icon
              name={
                focused ? 'PublicationsSelectedCustom' : 'PublicationsCustom'
              }
              size={24}
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: locale.tabs.profile,
          tabBarIcon: ({ color, focused }) => (
            <Icon
              name={focused ? 'UserSelectedCustom' : 'ProfileCustom'}
              size={24}
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  );
}
