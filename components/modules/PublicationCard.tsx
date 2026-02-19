import React, { useMemo } from 'react';
import {
  View,
  Image,
  StyleSheet,
  Pressable,
  useWindowDimensions,
} from 'react-native';

import { Text } from '../design-system';
import { useThemeStyle } from '../theme/useThemeStyle';
import { borderRadius, spacing } from '@/constants/spacing';
import { locale } from '@/constants/locale';
import type { Publication } from '@/constants/mockData';

type PublicationCardProps = {
  publication: Publication;
  onPress?: () => void;
};

export const PublicationCard = React.memo(
  ({ publication, onPress }: PublicationCardProps) => {
    const { c } = useThemeStyle();
    const { width, height } = useWindowDimensions();

    const imageHeight = useMemo(() => Math.max(180, height * 0.25), [height]);
    const avatarSize = useMemo(() => Math.max(30, width * 0.07), [width]);

    const containerStyle = useMemo(
      () => [
        styles.container,
        { backgroundColor: c.bgPrimary, borderColor: c.borderSecondary },
      ],
      [c.bgPrimary, c.borderSecondary]
    );

    const imageStyle = useMemo(
      () => [styles.image, { height: imageHeight }],
      [imageHeight]
    );

    const avatarStyle = useMemo(
      () => [styles.avatar, { width: avatarSize, height: avatarSize }],
      [avatarSize]
    );

    return (
      <Pressable style={containerStyle} onPress={onPress}>
        <Image
          source={publication.imageUrl}
          style={imageStyle}
          resizeMode="cover"
        />
        <View style={styles.content}>
          <View style={styles.tags}>
            {publication.tags.map((tag, index) => (
              <View
                key={index}
                style={[styles.tag, { backgroundColor: c.accentBlueLight }]}
              >
                <Text.Caption1 style={{ color: c.accentBlue }}>
                  {tag}
                </Text.Caption1>
              </View>
            ))}
          </View>
          <Text.Subtitle1 style={[styles.title, { color: c.textPrimary }]}>
            {publication.title}
          </Text.Subtitle1>
          <Text.Body2 style={[styles.description, { color: c.textSecondary }]}>
            {publication.description}
          </Text.Body2>
          <View style={styles.footer}>
            {publication.author.avatarUrl && (
              <Image
                source={publication.author.avatarUrl}
                style={avatarStyle}
              />
            )}
            <View>
              <Text.Caption1 style={{ color: c.textTertiary }}>
                {publication.author.name}
              </Text.Caption1>
              <View style={styles.meta}>
                <Text.Caption1 style={{ color: c.textTertiary }}>
                  {publication.date}
                </Text.Caption1>
                <View
                  style={[
                    styles.eventIndicator,
                    { backgroundColor: c.textTertiary },
                  ]}
                />
                <Text.Caption1 style={{ color: c.textTertiary }}>
                  {publication.readTime} {locale.home.readTime}
                </Text.Caption1>
              </View>
            </View>
          </View>
        </View>
      </Pressable>
    );
  }
);

const styles = StyleSheet.create({
  container: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    marginBottom: spacing.xl,
    borderWidth: 1,
    padding: spacing.md,
  },
  image: {
    width: '100%',
    borderRadius: borderRadius.lg,
  },
  content: {
    padding: spacing.md,
  },
  tags: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  tag: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  title: {
    marginBottom: spacing.xs,
  },
  description: {
    marginBottom: spacing.md,
  },
  footer: {
    flexDirection: 'row',
    gap: spacing.md,
    alignItems: 'center',
  },
  author: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  avatar: {
    borderRadius: borderRadius.full,
  },
  meta: {
    flexDirection: 'row',
    gap: spacing.sm,
    alignItems: 'center',
  },
  eventIndicator: {
    width: 6,
    height: 6,
    borderRadius: borderRadius.full,
  },
});
