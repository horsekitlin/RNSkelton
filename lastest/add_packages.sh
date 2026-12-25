#!/bin/bash

echo "移除 package-lock.json"
rm -f package-lock.json

echo "安裝基礎依賴"
yarn install

# Redux 相關（版本需同步升級，不可單獨升級）
# 追蹤 issues：#7（redux）、#2（redux-persist）、#11（redux-saga）
echo "新增 Redux 相關套件..."
yarn add react-redux@^9.3.1 redux@^5.0.1 redux-saga@^1.6.0 redux-persist@^6.0.0
yarn add --dev redux-devtools-expo-dev-plugin@^2.0.0

# Expo 管理套件（版本由 expo install 自動配對，不手動指定）
# 追蹤 issues：#1（Expo SDK 升級）
echo "安裝 AsyncStorage（redux-persist 在 RN 的儲存引擎）..."
npx expo install @react-native-async-storage/async-storage

echo "安裝 SecureStore（token 安全儲存，使用 iOS Keychain / Android Keystore）..."
npx expo install expo-secure-store

echo "安裝 Expo 管理的 UI 套件..."
npx expo install expo-haptics expo-web-browser expo-image expo-linking

# Paper 的圖示使用 @expo/vector-icons（Expo SDK 內建，issue #5）
echo "安裝 React Native Paper（MD2 主題，對齊 web 的 MUI；6.x 尚為 beta，勿升級）..."
yarn add react-native-paper@^5.15.5

echo "使用 expo install 安裝 React Native 相關套件（確保版本相容）..."
npx expo install react-native-safe-area-context

echo "修復套件版本相容性..."
npx expo install --fix

echo "套件安裝完成！"
echo ""
echo "注意事項："
echo "  - 需要 Node.js 22+ 環境（Expo SDK 53+）"
echo "  - New Architecture 預設啟用（Expo SDK 53+）"
