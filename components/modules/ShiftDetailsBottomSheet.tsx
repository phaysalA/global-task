import {
  BottomSheetModal,
  BottomSheetScrollView,
  BottomSheetBackdrop,
  BottomSheetBackdropProps,
} from '@gorhom/bottom-sheet';
import React, {
  forwardRef,
  useMemo,
  useCallback,
  useImperativeHandle,
  useRef,
} from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  ImageSourcePropType,
  Image,
} from 'react-native';

import { Text, Icon, IconBox, Divider } from '../design-system';
import { useThemeStyle } from '../theme/useThemeStyle';
import { spacing, borderRadius } from '@/constants/spacing';
import { locale } from '@/constants/locale';

type TeamMember = {
  id: string;
  name: string;
  avatarUrl?: ImageSourcePropType;
  timeRange: string;
  variant?: 'blue' | 'orange';
};

type Notice = {
  id: string;
  userName: string;
  message: string;
  timeAgo: string;
  avatarUrl?: ImageSourcePropType;
};

type ShiftDetailsData = {
  timeRange: string;
  date: string;
  description: string;
  service: {
    time: string;
    room: string;
  };
  team: TeamMember[];
  notices: Notice[];
};

type ShiftDetailsBottomSheetProps = {
  data: ShiftDetailsData | null;
  onClose?: () => void;
};

export type ShiftDetailsBottomSheetRef = {
  show: () => void;
  hide: () => void;
};

export const ShiftDetailsBottomSheet = forwardRef<
  ShiftDetailsBottomSheetRef,
  ShiftDetailsBottomSheetProps
>(({ data, onClose }, ref) => {
  const { c } = useThemeStyle();
  const bottomSheetRef = useRef<BottomSheetModal>(null);
  const snapPoints = useMemo(() => ['80%', '95%'], []);

  useImperativeHandle(ref, () => ({
    show: () => {
      bottomSheetRef.current?.present();
    },
    hide: () => {
      bottomSheetRef.current?.dismiss();
    },
  }));

  const renderBackdrop = useCallback(
    (props: BottomSheetBackdropProps) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
        opacity={0.5}
      />
    ),
    []
  );

  const renderTeamMember = (member: TeamMember) => {
    const bgColor =
      member.variant === 'orange' ? c.accentOrangeLight : c.accentBlueLight;
    const timeColor =
      member.variant === 'orange' ? c.accentOrange : c.accentBlue;

    return (
      <View
        key={member.id}
        style={[
          styles.teamMemberCard,
          styles.pillContainer,
          { backgroundColor: bgColor },
        ]}
      >
        <View style={styles.teamMemberInfo}>
          {member.avatarUrl ? (
            <Image source={member.avatarUrl} style={styles.avatar} />
          ) : (
            <View style={[styles.avatar, { backgroundColor: c.bgSecondary }]} />
          )}
          <Text.Body1 style={{ color: c.textPrimary }}>
            {member.name}
          </Text.Body1>
        </View>
        <Text.Body2 style={{ color: timeColor }}>{member.timeRange}</Text.Body2>
      </View>
    );
  };

  const renderNotice = (notice: Notice) => (
    <View key={notice.id} style={styles.noticeItem}>
      {notice.avatarUrl ? (
        <Image source={notice.avatarUrl} style={styles.avatar} />
      ) : (
        <View style={[styles.avatar, { backgroundColor: c.bgSecondary }]} />
      )}
      <View style={styles.noticeContent}>
        <View style={styles.noticeHeader}>
          <Text.Body1 style={{ color: c.textPrimary }}>
            {notice.userName}
          </Text.Body1>
          <Text.Caption1 style={{ color: c.textSecondary }}>
            {notice.timeAgo}
          </Text.Caption1>
        </View>
        <Text.Body2 style={{ color: c.textSecondary }}>
          {notice.message}
        </Text.Body2>
      </View>
    </View>
  );

  return (
    <BottomSheetModal
      ref={bottomSheetRef}
      snapPoints={snapPoints}
      enablePanDownToClose
      backgroundStyle={{ backgroundColor: c.bgPrimary }}
      handleIndicatorStyle={{ backgroundColor: c.borderPrimary }}
      backdropComponent={renderBackdrop}
    >
      <BottomSheetScrollView style={styles.container}>
        {data ? (
          <>
            <View style={styles.header}>
              <TouchableOpacity onPress={onClose} hitSlop={8}>
                <IconBox
                  iconName="CaretLeft"
                  iconSize={24}
                  iconColor={c.textPrimary}
                />
              </TouchableOpacity>
              <Text.H3 style={{ color: c.textPrimary }}>
                {locale.shiftDetails.title}
              </Text.H3>
              <TouchableOpacity onPress={onClose} hitSlop={8}>
                <IconBox iconName="X" iconSize={24} iconColor={c.textPrimary} />
              </TouchableOpacity>
            </View>

            <View style={styles.serviceSection}>
              <View style={styles.timeItem}>
                <Icon name="ClockCustom" size={20} color={c.textSecondary} />
                <Text.Body1 style={{ color: c.textPrimary }}>
                  {data.timeRange}
                </Text.Body1>
              </View>
              <Divider orientation="vertical" />
              <View style={styles.timeItem}>
                <Icon name="CalendarCustom" size={20} color={c.textSecondary} />
                <Text.Body1 style={{ color: c.textPrimary }}>
                  {data.date}
                </Text.Body1>
              </View>
            </View>

            <View style={styles.section}>
              <Text.Body1 style={{ color: c.textPrimary, fontWeight: '600' }}>
                {locale.shiftDetails.description}
              </Text.Body1>
              <Text.Body2
                style={{ color: c.textSecondary, marginTop: spacing.sm }}
              >
                {data.description}
              </Text.Body2>
            </View>

            <View style={styles.serviceSection}>
              <View style={styles.serviceItem}>
                <Text.Body1 style={{ color: c.textPrimary, fontWeight: '600' }}>
                  {locale.shiftDetails.service}
                </Text.Body1>
                <View
                  style={[
                    styles.pillContainer,
                    { backgroundColor: c.accentOrangeLight },
                  ]}
                >
                  <Text.Body1 style={{ color: c.accentOrange }}>
                    {data.service.time}
                  </Text.Body1>
                </View>
              </View>
              <Divider orientation="vertical" />
              <View style={styles.serviceItem}>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'flex-end',
                  }}
                >
                  <Icon name="RoomsCustom" size={20} color={c.textSecondary} />
                  <Text.Caption1 style={{ color: c.textSecondary }}>
                    {locale.shiftDetails.rooms}
                  </Text.Caption1>
                </View>

                <Text.Body2 style={{ color: c.textPrimary }}>
                  {data.service.room}
                </Text.Body2>
              </View>
            </View>

            <View style={styles.section}>
              <Text.Body1 style={{ color: c.textPrimary, fontWeight: '600' }}>
                {locale.shiftDetails.team}
              </Text.Body1>
              <View style={styles.teamList}>
                {data.team.map(renderTeamMember)}
              </View>
            </View>

            <View style={styles.section}>
              <View style={styles.noticesHeader}>
                <Text.Body1 style={{ color: c.textPrimary, fontWeight: '600' }}>
                  {locale.shiftDetails.notices}
                </Text.Body1>
                <View
                  style={[
                    styles.noticesCount,
                    styles.pillContainer,
                    { backgroundColor: c.bgColorGrey },
                  ]}
                >
                  <Text.Body2 style={{ color: c.textSecondary }}>
                    {data.notices.length} {locale.shiftDetails.noticesCount}
                  </Text.Body2>
                  <Icon name="ArrowRight" size={16} color={c.textSecondary} />
                </View>
              </View>
              <View style={styles.noticesList}>
                {data.notices.slice(0, 2).map(renderNotice)}
              </View>
            </View>
          </>
        ) : null}
      </BottomSheetScrollView>
    </BottomSheetModal>
  );
});

ShiftDetailsBottomSheet.displayName = 'ShiftDetailsBottomSheet';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  timeSection: {
    flexDirection: 'row',
    gap: spacing.xl,
    paddingVertical: spacing.lg,
  },
  timeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    flex: 1,
  },
  section: {
    paddingVertical: spacing.lg,
  },
  serviceSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.lg,
    gap: spacing.md,
  },
  serviceItem: {
    alignItems: 'flex-start',
    flex: 1,
    gap: spacing.sm,
  },
  teamList: {
    marginTop: spacing.md,
    gap: spacing.sm,
  },
  teamMemberCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  pillContainer: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.full,
  },
  teamMemberInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: borderRadius.full,
  },
  noticesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  noticesCount: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  noticesList: {
    marginTop: spacing.md,
    gap: spacing.md,
  },
  noticeItem: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  noticeContent: {
    flex: 1,
  },
  noticeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
});
