import { Platform, StyleSheet, View } from 'react-native';
import { Button, Card, Text, useTheme, type MD2Theme } from 'react-native-paper';

import { HelloWave } from '@/components/HelloWave';
import { Screen } from '@/components/Screen';
import { spacing, typography } from '@/constants/tokens';
import { useAppDispatch, useAppSelector } from '@/navigation/store/hooks';
import { signOutAction } from '@/navigation/store/actions/authActions';

export default function Home() {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const { colors } = useTheme<MD2Theme>();

  const handleLogout = () => {
    dispatch(signOutAction());
  };

  return (
    <Screen title="Home">
      <View style={styles.titleContainer}>
        <Text testID="home-welcome-title" style={[typography.h5, styles.title]}>
          Welcome{user?.name ? `, ${user.name}` : ''}!
        </Text>
        <HelloWave />
      </View>

      <Card>
        <Card.Content style={styles.cardContent}>
          <Text style={typography.h6}>使用者資訊</Text>
          {user?.id && (
            <View testID="home-user-info" style={styles.userInfo}>
              <Text>ID: {user.id}</Text>
              <Text>名稱: {user.name}</Text>
            </View>
          )}

          <Button testID="logout-button" mode="contained" buttonColor={colors.error} onPress={handleLogout}>
            登出
          </Button>
        </Card.Content>
      </Card>

      <Card>
        <Card.Content style={styles.cardContent}>
          <Text style={typography.h6}>Step 1: Try it</Text>
          <Text style={typography.body1}>
            Edit <Text style={styles.strong}>src/navigation/screens/Home.tsx</Text> to see changes.
            Press{' '}
            <Text style={styles.strong}>
              {Platform.select({
                ios: 'cmd + d',
                android: 'cmd + m',
                web: 'F12',
              })}
            </Text>{' '}
            to open developer tools.
          </Text>
        </Card.Content>
      </Card>

      <Card>
        <Card.Content style={styles.cardContent}>
          <Text style={typography.h6}>Step 2: Explore</Text>
          <Text style={typography.body1}>
            {`Tap the Explore tab to learn more about what's included in this starter app.`}
          </Text>
        </Card.Content>
      </Card>

      <Card>
        <Card.Content style={styles.cardContent}>
          <Text style={typography.h6}>Step 3: Get a fresh start</Text>
          <Text style={typography.body1}>
            {`When you're ready, run `}
            <Text style={styles.strong}>npm run reset-project</Text> to get a fresh{' '}
            <Text style={styles.strong}>app</Text> directory. This will move the current{' '}
            <Text style={styles.strong}>app</Text> to{' '}
            <Text style={styles.strong}>app-example</Text>.
          </Text>
        </Card.Content>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing(1),
  },
  title: {
    flexShrink: 1,
  },
  cardContent: {
    gap: spacing(1.5),
  },
  userInfo: {
    gap: spacing(1),
  },
  strong: {
    fontWeight: '600',
  },
});
