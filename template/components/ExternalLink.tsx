import { openBrowserAsync } from 'expo-web-browser';
import { Platform, StyleSheet } from 'react-native';
import { Button } from 'react-native-paper';

type Props = {
  href: string;
  children: string;
};

export function ExternalLink({ href, children }: Props) {
  const handlePress = async () => {
    if (Platform.OS === 'web') {
      // On web, open in new tab
      window.open(href, '_blank');
    } else {
      // On native, open in in-app browser
      await openBrowserAsync(href);
    }
  };

  return (
    <Button mode="text" onPress={handlePress} style={styles.button}>
      {children}
    </Button>
  );
}

const styles = StyleSheet.create({
  button: {
    alignSelf: 'flex-start',
  },
});
