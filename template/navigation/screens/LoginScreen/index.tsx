import { useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { Button, Card, HelperText, Surface, Text, TextInput, useTheme, type MD2Theme } from 'react-native-paper';

import { radius, spacing, typography } from '@/constants/tokens';
import { useAppDispatch, useAppSelector } from '@/navigation/store/hooks';
import { signInAction } from '@/navigation/store/actions/authActions';
import types from '@/navigation/store/constants/actionTypes';

export default function LoginScreen() {
  const dispatch = useAppDispatch();
  const isLoading = useAppSelector((state) =>
    state.fetching.pendingActionTypes.includes(types.SIGN_IN),
  );
  const { message } = useAppSelector((state) => state.auth);
  const { colors } = useTheme<MD2Theme>();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!username.trim() || !password.trim()) {
      Alert.alert('錯誤', '請輸入使用者名稱和密碼');
      return;
    }
    dispatch(signInAction({ username: username.trim(), password }));
  };

  return (
    <View style={styles.container}>
      <Card>
        <Card.Content style={styles.form}>
          <Text style={[typography.h5, styles.centered]}>歡迎登入</Text>
          <Text style={[typography.body1, styles.centered, { color: colors.placeholder }]}>
            請輸入您的帳號密碼
          </Text>

          <Surface style={styles.hint}>
            <Text style={typography.subtitle2}>測試帳號</Text>
            <Text style={[typography.body2, { color: colors.placeholder }]}>使用者名稱: demo</Text>
            <Text style={[typography.body2, { color: colors.placeholder }]}>密碼: password</Text>
          </Surface>

          <TextInput
            testID="username-input"
            mode="outlined"
            label="使用者名稱"
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
            autoCorrect={false}
            disabled={isLoading}
          />

          <TextInput
            testID="password-input"
            mode="outlined"
            label="密碼"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            disabled={isLoading}
            onSubmitEditing={handleLogin}
          />

          {message ? (
            <View testID="login-error-message">
              <HelperText type="error" style={styles.centered}>
                {message}
              </HelperText>
            </View>
          ) : null}

          <Button
            testID="login-button"
            mode="contained"
            loading={isLoading}
            disabled={isLoading}
            onPress={handleLogin}
          >
            登入
          </Button>
        </Card.Content>
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing(2),
  },
  form: {
    gap: spacing(2),
  },
  hint: {
    padding: spacing(1.5),
    borderRadius: radius,
    elevation: 1,
  },
  centered: {
    textAlign: 'center',
  },
});
