import React, { useState } from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { LoadingState, ErrorState } from '@/components/design-system';
import { useThemeStyle } from '@/components/theme/useThemeStyle';
import { spacing } from '@/constants/spacing';
import { locale } from '@/constants/locale';

type LoadingStatus = 'idle' | 'loading' | 'error' | 'success';

export default function ProfileScreen() {
  const { c } = useThemeStyle();
  const [status, setStatus] = useState<LoadingStatus>('loading');

  const handleRetry = () => {
    setStatus('loading');
    setTimeout(() => setStatus('success'), 1000);
  };

  const renderContent = () => {
    if (status === 'loading') {
      return <LoadingState message={locale.profile.loading} />;
    }

    if (status === 'error') {
      return (
        <ErrorState
          title={locale.profile.errorTitle}
          message={locale.profile.errorMessage}
          retryLabel={locale.profile.retry}
          onRetry={handleRetry}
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
