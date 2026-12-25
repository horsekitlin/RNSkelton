import { Image } from 'expo-image';
import { StyleSheet, View } from 'react-native';
import { List, Text } from 'react-native-paper';

import { ExternalLink } from '@/components/ExternalLink';
import { Screen } from '@/components/Screen';
import { spacing } from '@/constants/tokens';

export default function Explore() {
  return (
    <Screen title="Explore" titleTestID="explore-title">
      <Text>This app includes example code to help you get started.</Text>
      <List.Accordion title="React Navigation">
        <View style={styles.section}>
          <Text>
            This app has two screens:{' '}
            <Text style={styles.strong}>src/navigation/screens/Home.tsx</Text> and{' '}
            <Text style={styles.strong}>src/navigation/screens/Explore.tsx</Text>
          </Text>
          <Text>
            The entry point file in{' '}
            <Text style={styles.strong}>src/navigation/index.tsx</Text> sets up the tab
            navigator.
          </Text>
          <ExternalLink href="https://reactnavigation.org/docs/getting-started">Learn more</ExternalLink>
        </View>
      </List.Accordion>
      <List.Accordion title="Android, iOS, and web support">
        <View style={styles.section}>
          <Text>
            You can open this project on Android, iOS, and the web. To open the web version, press{' '}
            <Text style={styles.strong}>w</Text> in the terminal running this project.
          </Text>
        </View>
      </List.Accordion>
      <List.Accordion title="Images">
        <View style={styles.section}>
          <Text>
            For static images, you can use the <Text style={styles.strong}>@2x</Text> and{' '}
            <Text style={styles.strong}>@3x</Text> suffixes to provide files for
            different screen densities
          </Text>
          <Image source={require('@/assets/images/react-logo.png')} style={{ alignSelf: 'center' }} />
          <ExternalLink href="https://reactnative.dev/docs/images">Learn more</ExternalLink>
        </View>
      </List.Accordion>
      <List.Accordion title="Custom fonts">
        <View style={styles.section}>
          <Text>
            Open <Text style={styles.strong}>app/_layout.tsx</Text> to see how to load{' '}
            <Text style={{ fontFamily: 'SpaceMono' }}>
              custom fonts such as this one.
            </Text>
          </Text>
          <ExternalLink href="https://docs.expo.dev/versions/latest/sdk/font">Learn more</ExternalLink>
        </View>
      </List.Accordion>
      <List.Accordion title="Light and dark mode components">
        <View style={styles.section}>
          <Text>
            This template has light and dark mode support. The{' '}
            <Text style={styles.strong}>useColorScheme()</Text> hook lets you inspect
            what the user&apos;s current color scheme is, and so you can adjust UI colors accordingly.
          </Text>
          <ExternalLink href="https://docs.expo.dev/develop/user-interface/color-themes/">Learn more</ExternalLink>
        </View>
      </List.Accordion>
      <List.Accordion title="Animations">
        <View style={styles.section}>
          <Text>
            This template includes an example of an animated component. The{' '}
            <Text style={styles.strong}>components/HelloWave.tsx</Text> component uses
            the powerful <Text style={styles.strong}>react-native-reanimated</Text>{' '}
            library to create a waving hand animation.
          </Text>
        </View>
      </List.Accordion>
    </Screen>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingHorizontal: spacing(2),
    paddingBottom: spacing(2),
    gap: spacing(1),
  },
  strong: {
    fontWeight: '600',
  },
});
