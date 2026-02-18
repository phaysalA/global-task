import React, { useState } from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import {
  LoadingState,
  ErrorState,
  EmptyState,
} from '@/components/design-system';
import { useThemeStyle } from '@/components/theme/useThemeStyle';
import { spacing } from '@/constants/spacing';
import { locale } from '@/constants/locale';

type LoadingStatus = 'idle' | 'loading' | 'error' | 'success';

export default function PublicationsScreen() {
  const { c } = useThemeStyle();
  const [status, setStatus] = useState<LoadingStatus>('success');
  const [hasPublications] = useState(false);

  const handleRetry = () => {
    setStatus('loading');
    setTimeout(() => setStatus('success'), 1000);
  };

  const renderContent = () => {
    if (status === 'loading') {
      return <LoadingState message={locale.publications.loading} />;
    }

    if (status === 'error') {
      return (
        <ErrorState
          title={locale.publications.errorTitle}
          message={locale.publications.errorMessage}
          retryLabel={locale.publications.retry}
          onRetry={handleRetry}
        />
      );
    }

    if (!hasPublications) {
      return (
        <EmptyState
          icon="List"
          title={locale.publications.emptyTitle}
          message={locale.publications.emptyMessage}
        />
      );
    }

    return null;
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: c.bgPrimary }]}
      edges={['top']}
    >
      {renderContent()}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.lg,
  },
});
