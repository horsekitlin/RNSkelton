#!/bin/bash

PROJ_NAME=$1

if [ -z "$PROJ_NAME" ]; then
  echo "錯誤: 請提供專案名稱"
  echo "使用方式: ./init_project.sh <專案名稱>"
  exit 1
fi

# Expo SDK 53+ 需要 Node.js 22+
NODE_MAJOR=$(node -e "process.stdout.write(process.version.split('.')[0].replace('v',''))" 2>/dev/null)
if [ -z "$NODE_MAJOR" ] || [ "$NODE_MAJOR" -lt 22 ]; then
  echo "錯誤: 此專案需要 Node.js 22 或更高版本（目前版本: $(node -v 2>/dev/null || echo '未安裝')）"
  echo "請升級 Node.js：https://nodejs.org/"
  exit 1
fi

echo "初始化 React Native 專案: $PROJ_NAME"
npx create-expo-app $PROJ_NAME --example with-react-navigation
cd $PROJ_NAME

echo "remove node_modules folder"
rm -rf node_modules

echo "remove package-lock.json"
rm -f package-lock.json

echo "yarn install dependencies"
yarn install

echo "move files"
rm -rf src
mkdir src
cp -a -R ../template/* ./src/
# 只複製特定的隱藏檔案，避免複製 . 和 ..
if [ -f ../template/.gitignore ]; then
  cp ../template/.gitignore ./src/
fi
if [ -f ../template/.env.example ]; then
  cp ../template/.env.example ./src/
fi
rm -f src/App.js

echo "設定 tsconfig.json（啟用 paths 路徑別名，取代 babel-plugin-root-import）"
cp ../lastest/tsconfig.json ./tsconfig.json

echo "設定 metro.config.js（啟用 unstable_enablePackageExports 支援 color v5 等 ESM-only 套件）"
cp ../lastest/metro.config.js ./metro.config.js

echo "設定 eas.json（EAS Build 設定，含 E2E build profile）"
cp ../lastest/eas.json ./eas.json

echo "安裝套件"
../lastest/add_packages.sh

cd ..

echo "提升專案檔案到當前目錄"
# 使用 find 來移動所有檔案（包括隱藏檔案），但排除 . 和 ..
shopt -s dotglob
mv $PROJ_NAME/* ./ 2>/dev/null || true
shopt -u dotglob

echo "清理無用檔案和資料夾"
rm -rf ./$PROJ_NAME ./lastest ./template ./README.md ./docs ./CHANGELOG.md

if [ -f e2e/mobile/.env.example ]; then
  cp e2e/mobile/.env.example e2e/mobile/.env
  echo "已建立 e2e/mobile/.env，請填入實際的 APP_ID、TEST_USERNAME、TEST_PASSWORD"
fi

echo "初始化專案 $PROJ_NAME 完成！"
echo ""
echo "後續步驟："
echo "  1. 更新 app.json（name、slug、bundleIdentifier、package）"
echo "  2. 填入 e2e/mobile/.env 的測試帳號與 APP_ID"
echo "  3. 設定 GitHub Secrets："
echo "       EXPO_TOKEN      - EAS 認證 token（https://expo.dev/settings/access-tokens）"
echo "       TEST_USERNAME   - E2E 測試帳號"
echo "       TEST_PASSWORD   - E2E 測試密碼"
echo "  4. 設定 GitHub Variables："
echo "       ANDROID_APP_ID  - Android App ID（如 com.yourcompany.app）"
echo "       IOS_APP_ID      - iOS Bundle ID（如 com.yourcompany.app）"
echo "  5. 在 src/navigation/store/sagas/authSagas.ts 替換 loginApi 為實際 API 呼叫"