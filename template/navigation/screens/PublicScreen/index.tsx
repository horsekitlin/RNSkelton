import { useNavigation } from '@react-navigation/native';
import { StyleSheet, View } from 'react-native';
import { Button, Text, useTheme, type MD2Theme } from 'react-native-paper';

import { spacing, typography } from '@/constants/tokens';

export default function PublicScreen() {
  const navigation = useNavigation();
  const { colors } = useTheme<MD2Theme>();

  const handleGoToLogin = () => {
    navigation.navigate('Login' as never);
  };

  return (
    <View style={styles.container}>
      <Text style={typography.h5}>公開頁面</Text>
      <Text style={[typography.body1, styles.description, { color: colors.placeholder }]}>
        這是一個公開頁面，所有人都可以訪問。
      </Text>

      <Button testID="go-to-login-button" mode="contained" onPress={handleGoToLogin}>
        前往登入
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing(2),
    gap: spacing(2),
  },
  description: {
    textAlign: 'center',
  },
});
