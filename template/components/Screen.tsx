import type { PropsWithChildren } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { AppHeader } from '@/components/AppHeader';
import { spacing } from '@/constants/tokens';

type Props = PropsWithChildren<{
  title: string;
  titleTestID?: string;
}>;

export function Screen({ title, titleTestID, children }: Props) {
  return (
    <View style={styles.container}>
      <AppHeader title={title} testID={titleTestID} />
      <ScrollView contentContainerStyle={styles.content}>{children}</ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: spacing(2),
    gap: spacing(2),
  },
});
