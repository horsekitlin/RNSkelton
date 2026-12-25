import { useNavigation } from '@react-navigation/native';
import { StyleSheet, View } from 'react-native';
import { Button, Text } from 'react-native-paper';

import { spacing, typography } from '@/constants/tokens';

export default function NotFound() {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={typography.h4}>404</Text>
      <Button mode="contained" onPress={() => navigation.navigate('HomeTabs' as never)}>
        Go to Home
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: spacing(1),
  },
});
