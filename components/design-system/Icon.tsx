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
  ClockIcon,
  DoorIcon,
  GearSixIcon,
  HouseIcon,
  ListIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  UserCircleIcon,
  XIcon,
  DotsThreeVerticalIcon,
  type IconProps as PhosphorIconProps,
} from 'phosphor-react-native';

import CalendarCustom from '@/assets/icons/calendar.svg';
import CalendarSelectedCustom from '@/assets/icons/calendar-selected.svg';
import ClockCustom from '@/assets/icons/clock.svg';
import HomeCustom from '@/assets/icons/home.svg';
import HomeSelectedCustom from '@/assets/icons/home-selected.svg';
import ProfileCustom from '@/assets/icons/profile.svg';
import UserSelectedCustom from '@/assets/icons/user-selected.svg';
import PublicationsCustom from '@/assets/icons/publications.svg';
import PublicationsSelectedCustom from '@/assets/icons/publications-selected.svg';
import RoomsCustom from '@/assets/icons/rooms.svg';
import SearchCustom from '@/assets/icons/search.svg';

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
  Clock: ClockIcon,
  Door: DoorIcon,
  GearSix: GearSixIcon,
  House: HouseIcon,
  List: ListIcon,
  MagnifyingGlass: MagnifyingGlassIcon,
  Plus: PlusIcon,
  UserCircle: UserCircleIcon,
  DotsThreeVertical: DotsThreeVerticalIcon,
  X: XIcon,
  CalendarCustom,
  CalendarSelectedCustom,
  ClockCustom,
  HomeCustom,
  HomeSelectedCustom,
  ProfileCustom,
  UserSelectedCustom,
  PublicationsCustom,
  PublicationsSelectedCustom,
  RoomsCustom,
  SearchCustom,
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
