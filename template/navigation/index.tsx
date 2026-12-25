import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator, type NativeStackHeaderProps } from '@react-navigation/native-stack';
import * as Haptics from 'expo-haptics';
import { StyleSheet, View } from 'react-native';
import { ActivityIndicator, useTheme, type MD2Theme } from 'react-native-paper';
import { createMaterialBottomTabNavigator } from 'react-native-paper/react-navigation';
import { useAppSelector } from './store/hooks';
import types from './store/constants/actionTypes';

import Explore from './screens/ExploreScreen';
import Home from './screens/HomeScreen';
import NotFound from './screens/NotFoundScreen';
import PublicScreen from './screens/PublicScreen';
import LoginScreen from './screens/LoginScreen';

import { AppHeader } from '@/components/AppHeader';

const Tab = createMaterialBottomTabNavigator();

function handleTabPress() {
  if (process.env.EXPO_OS === 'ios') {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  }
}

function HomeTabs() {
  const { colors } = useTheme<MD2Theme>();

  return (
    <Tab.Navigator
      activeColor={colors.primary}
      inactiveColor={colors.placeholder}
      barStyle={{ backgroundColor: colors.surface }}
      screenListeners={{ tabPress: handleTabPress }}
    >
      <Tab.Screen
        name="Home"
        component={Home}
        options={{ tabBarIcon: 'home', tabBarButtonTestID: 'tab-home' }}
      />
      <Tab.Screen
        name="Explore"
        component={Explore}
        options={{ tabBarIcon: 'send', tabBarButtonTestID: 'tab-explore' }}
      />
    </Tab.Navigator>
  );
}

function StackHeader({ navigation, options, route, back }: NativeStackHeaderProps) {
  return <AppHeader title={options.title ?? route.name} onBack={back ? navigation.goBack : undefined} />;
}

const Stack = createNativeStackNavigator();

// 覆蓋在目前堆疊上方而非取代它，登入失敗後才能停留在原本的畫面
function LoadingOverlay() {
  const { colors } = useTheme<MD2Theme>();

  return (
    <View style={[styles.loadingOverlay, { backgroundColor: colors.background }]}>
      <ActivityIndicator size="large" />
    </View>
  );
}

function AuthenticatedStack() {
  return (
    <Stack.Navigator screenOptions={{ header: StackHeader }}>
      <Stack.Screen name="HomeTabs" component={HomeTabs} options={{ headerShown: false }} />
      <Stack.Screen
        name="NotFound"
        component={NotFound}
        options={{ title: '404' }}
      />
    </Stack.Navigator>
  );
}

function PublicStack() {
  return (
    <Stack.Navigator screenOptions={{ header: StackHeader }}>
      <Stack.Screen
        name="Public"
        component={PublicScreen}
        options={{ title: 'Public' }}
      />
      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{ title: 'Login' }}
      />
    </Stack.Navigator>
  );
}

export function Navigation(props: any) {
  const { isAuth } = useAppSelector((state) => state.auth);
  const isLoading = useAppSelector((state) =>
    state.fetching.pendingActionTypes.includes(types.SIGN_IN),
  );

  return (
    <NavigationContainer {...props}>
      {isAuth ? <AuthenticatedStack /> : <PublicStack />}
      {isLoading && <LoadingOverlay />}
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

type RootStackParamList = {
  HomeTabs: undefined;
  NotFound: undefined;
};

type PublicStackParamList = {
  Public: undefined;
  Login: undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList, PublicStackParamList {}
  }
}
