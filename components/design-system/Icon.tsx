import React from 'react';
import { TouchableOpacity, type StyleProp, type ViewStyle } from 'react-native';
import Animated from 'react-native-reanimated';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CalendarIcon,
  CaretDownIcon,
  CaretLeftIcon,
  CaretRightIcon,
  CaretUpIcon,
  CheckIcon,
  GearSixIcon,
  HouseIcon,
  ListIcon,
  PlusIcon,
  UserCircleIcon,
  XIcon,
  DotsThreeVerticalIcon,
  type IconProps as PhosphorIconProps,
} from 'phosphor-react-native';

import { spacing } from '@/constants/spacing';

const availableIcons = {
  ArrowLeft: ArrowLeftIcon,
  ArrowRight: ArrowRightIcon,
  Calendar: CalendarIcon,
  CaretDown: CaretDownIcon,
  CaretLeft: CaretLeftIcon,
  CaretRight: CaretRightIcon,
  CaretUp: CaretUpIcon,
  Check: CheckIcon,
  GearSix: GearSixIcon,
  House: HouseIcon,
  List: ListIcon,
  Plus: PlusIcon,
  UserCircle: UserCircleIcon,
  DotsThreeVertical: DotsThreeVerticalIcon,
  X: XIcon,
};

type IconName = keyof typeof availableIcons;

type IconProps = {
  name: IconName;
  size?: number;
  width?: number;
  height?: number;
  color?: string;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  hitSlop?: number;
} & Omit<PhosphorIconProps, 'size' | 'color'>;

export function Icon({
  name,
  size = spacing.lg,
  color,
  style,
  onPress,
  hitSlop,
  ...phosphorProps
}: IconProps) {
  const IconComponent = availableIcons[name];
  const WrapperComponent = onPress ? TouchableOpacity : Animated.View;

  return (
    <WrapperComponent
      onPress={onPress}
      hitSlop={hitSlop}
      style={style}
      activeOpacity={onPress ? 0.7 : 1}
    >
      <IconComponent size={size} color={color} {...phosphorProps} />
    </WrapperComponent>
  );
}

export type { IconName, IconProps };
