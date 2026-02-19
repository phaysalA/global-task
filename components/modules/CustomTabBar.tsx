import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';

import { Text } from '@/components/design-system';
import { useThemeStyle } from '@/components/theme/useThemeStyle';
import { borderRadius, spacing } from '@/constants/spacing';

export function CustomTabBar({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) {
  const { c } = useThemeStyle();

  const renderTabItem = (
    route: (typeof state.routes)[number],
    index: number
  ) => {
    const { options } = descriptors[route.key];
    const label = options.tabBarLabel ?? options.title ?? route.name;
    const isFocused = state.index === index;
    const iconColor = isFocused ? c.accentPurple : c.textTertiary;

    const onPress = () => {
      const event = navigation.emit({
        type: 'tabPress',
        target: route.key,
        canPreventDefault: true,
      } as any);

      if (!isFocused && !(event as any).defaultPrevented) {
        navigation.navigate(route.name);
      }
    };

    const onLongPress = () => {
      navigation.emit({
        type: 'tabLongPress',
        target: route.key,
      } as any);
    };

    return (
      <TouchableOpacity
        key={route.key}
        accessibilityRole="button"
        accessibilityState={isFocused ? { selected: true } : {}}
        accessibilityLabel={options.tabBarAccessibilityLabel}
        onPress={onPress}
        onLongPress={onLongPress}
        style={styles.tab}
      >
        {isFocused && (
          <View
            style={[styles.indicator, { backgroundColor: c.accentPurple }]}
          />
        )}
        {options.tabBarIcon?.({
          focused: isFocused,
          color: iconColor,
          size: 24,
        })}
        <Text.Caption1 style={{ color: iconColor, marginTop: 4 }}>
          {label as string}
        </Text.Caption1>
      </TouchableOpacity>
    );
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: c.bgPrimary, borderTopColor: c.borderSecondary },
      ]}
    >
      {state.routes.map((route, index) => renderTabItem(route, index))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderTopWidth: 1,
    paddingBottom: spacing.md,
    paddingHorizontal: spacing.xxl,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.lg,
  },
  indicator: {
    position: 'absolute',
    top: -1,
    left: 0,
    right: 0,
    height: spacing.xs,
    borderRadius: borderRadius.full,
  },
});
