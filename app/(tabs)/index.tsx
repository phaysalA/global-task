import React, { useState, useCallback, useMemo } from 'react';
import { StyleSheet, View, Image, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { FlashList } from '@shopify/flash-list';

import { Text } from '@/components/design-system';
import { SearchBar } from '@/components/modules/SearchBar';
import { PublicationCard } from '@/components/modules/PublicationCard';
import { useThemeStyle } from '@/components/theme/useThemeStyle';
import { borderRadius, spacing } from '@/constants/spacing';
import { locale } from '@/constants/locale';
import { type Publication } from '@/constants/mockData';
import { usePublications } from '@/api/hooks/usePublications';
import asianDoctor from '@/assets/images/asian-doctor.png';

export default function HomeScreen() {
  const { c } = useThemeStyle();
  const { width } = useWindowDimensions();
  const [searchQuery, setSearchQuery] = useState('');
  const { publications, isLoading, error } = usePublications();

  const avatarSize = useMemo(() => Math.max(48, width * 0.12), [width]);

  const containerStyle = useMemo(
    () => [styles.container, { backgroundColor: c.bgPrimary }],
    [c.bgPrimary]
  );

  const avatarStyle = useMemo(
    () => [styles.avatar, { width: avatarSize, height: avatarSize }],
    [avatarSize]
  );

  const keyExtractor = useCallback((item: Publication) => item.id, []);

  const renderItem = useCallback(
    ({ item }: { item: Publication }) => <PublicationCard publication={item} />,
    []
  );

  const renderHeader = useCallback(
    () => (
      <>
        <View style={styles.header}>
          <View style={styles.headerText}>
            <Text.H2 style={{ color: c.textPrimary }}>
              {locale.home.welcomeBack}
            </Text.H2>
            <Text.Body2 style={{ color: c.textSecondary }}>
              {locale.home.subtitle}
            </Text.Body2>
          </View>
          <Image source={asianDoctor} style={avatarStyle} />
        </View>

        <SearchBar
          placeholder={locale.home.searchPlaceholder}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />

        <Text.H3 style={[styles.sectionTitle, { color: c.textPrimary }]}>
          {locale.home.latestPublications}
        </Text.H3>
      </>
    ),
    [c.textPrimary, c.textSecondary, avatarStyle, searchQuery]
  );

  if (isLoading) {
    return (
      <SafeAreaView style={containerStyle} edges={['top']}>
        <View style={styles.scrollContent}>
          <View style={styles.header}>
            <View style={styles.headerText}>
              <Text.H2 style={{ color: c.textPrimary }}>
                {locale.home.welcomeBack}
              </Text.H2>
              <Text.Body2 style={{ color: c.textSecondary }}>
                {locale.home.subtitle}
              </Text.Body2>
            </View>
            <Image source={asianDoctor} style={avatarStyle} />
          </View>
        </View>
        <View style={styles.centerContent}>
          <Text.Body2 style={{ color: c.textSecondary }}>
            {locale.home.loading}
          </Text.Body2>
        </View>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={containerStyle} edges={['top']}>
        <View style={styles.scrollContent}>
          <View style={styles.header}>
            <View style={styles.headerText}>
              <Text.H2 style={{ color: c.textPrimary }}>
                {locale.home.welcomeBack}
              </Text.H2>
              <Text.Body2 style={{ color: c.textSecondary }}>
                {locale.home.subtitle}
              </Text.Body2>
            </View>
            <Image source={asianDoctor} style={avatarStyle} />
          </View>
        </View>
        <View style={styles.centerContent}>
          <Text.Body2 style={{ color: c.textSecondary }}>
            {locale.home.error}
          </Text.Body2>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={containerStyle} edges={['top']}>
      <FlashList
        data={publications}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  headerText: {
    flex: 1,
    gap: spacing.xs,
  },
  avatar: {
    borderRadius: borderRadius.full,
  },
  sectionTitle: {
    marginTop: spacing.md,
    marginBottom: spacing.md,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
