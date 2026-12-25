# React Native Expo Skeleton

基於 Expo 與 React Navigation 的 React Native 專案骨架，整合 React Native Paper（Material Design 2）、Redux、Redux Saga、redux-persist、TypeScript 及 Maestro E2E 測試。

## 技術棧

| 類別 | 套件 |
|------|------|
| 框架 | [Expo](https://docs.expo.dev/) + React Native New Architecture |
| UI | [React Native Paper 5.x](https://oss.callstack.com/react-native-paper/)（MD2 主題）+ 共用 design tokens |
| 路由 | [React Navigation](https://reactnavigation.org/)（Native Stack）+ Paper Material Bottom Tabs |
| 狀態管理 | [Redux](https://redux.js.org/) + [Redux Saga](https://redux-saga.js.org/) + [redux-persist](https://github.com/rt2zz/redux-persist) |
| 安全儲存 | [expo-secure-store](https://docs.expo.dev/versions/latest/sdk/securestore/)（JWT token） |
| 除錯工具 | [redux-devtools-expo-dev-plugin](https://github.com/expo/dev-plugins/tree/main/packages/redux-devtools) |
| E2E 測試 | [Maestro](https://maestro.mobile.dev/) + [EAS Build](https://docs.expo.dev/build/introduction/) |
| CI/CD | [GitHub Actions](https://docs.github.com/en/actions) |
| 語言 | TypeScript（`verbatimModuleSyntax: true`） |

---

## 專案現狀

| 項目 | 狀態 | 說明 |
|------|------|------|
| UI 元件與主題 | 完成 | React Native Paper 5.x（MD2），顏色與字級取自 MUI 預設值 |
| Redux Store 架構 | 完成 | `legacy_createStore` + `redux-persist` + DevTools |
| 條件式路由 | 完成 | 依 `isAuth` 與 `isLoading` 切換導航堆疊 |
| Token 安全儲存 | 完成 | `expo-secure-store`，key 為 `authToken` |
| Fetching 狀態追蹤 | 完成 | `fetchingMiddleware` 自動追蹤非同步 action |
| Maestro E2E 流程 | 已撰寫，未實際執行 | `smoke.yaml` 與 `regression.yaml`，見[已知問題](#已知問題) |
| GitHub Actions CI | 完成 | Android（KVM）+ iOS（Simulator）兩個 job |
| `loginApi` | **需替換** | 目前為 mock，只接受 `demo` / `password` |

---

## 快速開始

### 前置需求

- Node.js 22+（`init_project.sh` 會在啟動時檢查版本）
- EAS CLI：`npm install -g eas-cli`

> Expo SDK 版本未固定，由 `create-expo-app --example with-react-navigation` 當下提供的 example 決定。2026-12-26 實際初始化的結果為 `expo` 57.0.34、`react-native` 0.86.3。

### 初始化新專案

```bash
# 給腳本執行權限
chmod +x lastest/init_project.sh lastest/add_packages.sh

# 建立新專案（替換 YourProjectName）
./lastest/init_project.sh YourProjectName
```

初始化腳本依序執行：

1. `npx create-expo-app YourProjectName --example with-react-navigation`
2. 移除 `node_modules`、`package-lock.json`，以 `yarn install` 重裝
3. 建立 `src/`，將 `template/` 所有檔案複製進去
4. 複製 `lastest/tsconfig.json`、`lastest/metro.config.js`、`lastest/eas.json` 到根目錄
5. 執行 `add_packages.sh` 安裝所有套件
6. 將 `YourProjectName/` 內容提升到當前目錄
7. 刪除 `lastest/`、`template/`、`README.md`、`docs/`、`CHANGELOG.md`
8. 若 `e2e/mobile/.env.example` 存在，自動複製為 `e2e/mobile/.env`

### 初始化後的後續步驟

**Step 1 — 更新 `app.json`**

```json
{
  "name": "YourApp",
  "slug": "your-app",
  "ios": {
    "bundleIdentifier": "com.yourcompany.yourapp"
  },
  "android": {
    "package": "com.yourcompany.yourapp"
  }
}
```

**Step 2 — 連結 EAS 專案**

```bash
eas init
```

執行後 `app.json` 會自動加入 `extra.eas.projectId`，GitHub Actions 的 EAS Build 才能正確執行。

**Step 3 — 填入 `e2e/mobile/.env`**

初始化腳本已自動從 `.env.example` 建立 `.env`，填入實際值：

```
APP_ID=com.yourcompany.yourapp
TEST_USERNAME=your_test_account
TEST_PASSWORD=your_test_password
```

**Step 4 — 設定 GitHub Secrets**

前往 `Settings > Secrets and variables > Actions`：

| 名稱 | 說明 |
|------|------|
| `EXPO_TOKEN` | EAS 認證 token（[取得方式](https://expo.dev/settings/access-tokens)） |
| `TEST_USERNAME` | E2E 測試帳號（與 `.env` 一致） |
| `TEST_PASSWORD` | E2E 測試密碼（與 `.env` 一致） |

**Step 5 — 設定 GitHub Variables**

前往 `Settings > Secrets and variables > Actions > Variables`：

| 名稱 | 說明 |
|------|------|
| `ANDROID_APP_ID` | Android App ID（與 `android.package` 一致） |
| `IOS_APP_ID` | iOS Bundle ID（與 `ios.bundleIdentifier` 一致） |

**Step 6 — 替換 mock loginApi**

`src/navigation/store/sagas/authSagas.ts` 中的 `loginApi` 為 mock 實作（只接受帳號 `demo` / 密碼 `password`）：

```typescript
// 替換這個 mock 函式
async function loginApi(credentials: LoginCredentials): Promise<LoginResponse> {
  const response = await fetch('https://your-api.com/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  });
  if (!response.ok) throw new Error('登入失敗');
  return response.json();
}
```

`LoginResponse` 的型別定義在同一檔案中：

```typescript
interface LoginResponse {
  id: string;
  name: string;
  token: string;
}
```

### 啟動開發伺服器

```bash
npx expo start          # 啟動開發伺服器
npx expo start --ios    # iOS 模擬器
npx expo start --android  # Android 模擬器
```

---

## 專案結構

初始化後，生成的專案結構如下：

```
src/
├── App.tsx                          # 應用程式入口（Provider → PersistGate → Navigation）
├── assets/
│   ├── fonts/SpaceMono-Regular.ttf
│   └── images/
├── components/
│   ├── AppHeader.tsx                # Paper Appbar 頁首
│   ├── ExternalLink.tsx             # 以 Paper Button 開啟外部連結
│   ├── HelloWave.tsx
│   └── Screen.tsx                   # 頁首 + 可捲動內容的版型
├── constants/
│   ├── tokens.ts                    # 與 web 共用的 design tokens
│   └── theme.ts                     # Paper 與 React Navigation 主題
└── navigation/
    ├── index.tsx                    # 根導航（條件式路由）
    ├── screens/
    │   ├── ExploreScreen/
    │   ├── HomeScreen/
    │   ├── LoginScreen/
    │   ├── NotFoundScreen/
    │   └── PublicScreen/
    └── store/
        ├── configureStore.ts        # Store 配置（redux-persist + DevTools）
        ├── hooks.ts                 # 型別安全的 Redux Hooks
        ├── actions/
        │   ├── authActions.ts       # signInAction、signOutAction
        │   └── globalActions.ts     # startFetchingAction、stopFetchingAction
        ├── constants/
        │   └── actionTypes.ts       # Action 常數
        ├── middlewares/
        │   └── fetchingMiddleware.ts
        ├── reducers/
        │   ├── authReducer.ts
        │   ├── fetchingReducer.ts
        │   ├── initialState.ts
        │   └── index.ts
        └── sagas/
            ├── authSagas.ts
            ├── watcher.ts
            └── index.ts
```

---

## 架構說明

### App.tsx — 元件樹

```
<Provider store={store}>
  <PersistGate loading={null} persistor={persistor}>
    <PaperProvider theme={paperThemes[colorMode]}>
      <Navigation theme={navigationThemes[colorMode]} linking={{ prefixes: ['helloworld://'] }} />
    </PaperProvider>
  </PersistGate>
</Provider>
```

- 字型（SpaceMono）載入前回傳 `null`，SplashScreen 在 Navigation `onReady` 後隱藏。
- `colorMode` 依 `useColorScheme()` 為 `light` 或 `dark`。

### UI 主題與 design tokens

```
constants/tokens.ts（顏色、間距、圓角、字級，不依賴任何框架）
 └─ constants/theme.ts
     ├─ paperThemes       MD2LightTheme / MD2DarkTheme 覆寫顏色與圓角
     └─ navigationThemes  React Navigation 的 DefaultTheme / DarkTheme 覆寫顏色
```

`tokens.ts` 的數值取自 `@mui/material` 9.6.0 `createTheme()` 預設值，字級與字距已由 `rem` / `em` 換算為數字。web 端若自訂了 MUI theme，需同步修改 `tokens.ts`。

web 端使用方式（本 repo 不含 web 程式碼，以下為示意）：

```typescript
import { colorTokens, radius } from './tokens';

createTheme({
  palette: {
    primary: { main: colorTokens.light.primary },
    secondary: { main: colorTokens.light.secondary },
    error: { main: colorTokens.light.error },
  },
  shape: { borderRadius: radius },
});
```

使用慣例：

- 顏色由 `useTheme<MD2Theme>()` 取得，不在畫面中寫死色碼。
- 間距用 `spacing(n)`（`n * 8`），字級用 `typography.h5`、`typography.body1` 等。

與 MUI web 的已知差異：

- 字型使用系統字型，未載入 Roboto。
- Paper 圖示使用 MaterialCommunityIcons，與 `@mui/icons-material` 的 Material Icons 不同。
- `Button` 的字距為 Paper 預設值，未套用 `typography.button`。
- 空欄位驗證仍使用原生 `Alert.alert`，未改為 Dialog。

React Native Paper 固定在 5.x；6.x 目前為 beta。

### 導航架構（條件式路由）

`src/navigation/index.tsx` 讀取兩個 Redux 狀態決定渲染哪個堆疊：

```typescript
const { isAuth } = useAppSelector((state) => state.auth);
const isLoading = useAppSelector((state) =>
  state.fetching.pendingActionTypes.includes(types.SIGN_IN),
);
```

```
isLoading === true  →  LoadingOverlay（覆蓋在目前堆疊上方，堆疊保持掛載）

isAuth === true     →  AuthenticatedStack（Native Stack）
                          └── HomeTabs（Paper Material Bottom Tabs）
                                ├── Home
                                └── Explore
                          └── NotFound

isAuth === false    →  PublicStack（Native Stack）
                          ├── Public
                          └── Login
```

### Redux Store 架構

**初始狀態（`initialState.ts`）：**

```typescript
{
  auth: {
    isAuth: false,
    user: {},      // { id?: string; name?: string }
    message: '',
  },
  fetching: {
    pendingActionTypes: [],
  }
}
```

**Persist 設定（`configureStore.ts`）：**

```typescript
const persistConfig = {
  storage: AsyncStorage,
  key: 'rn-skelton',
  blacklist: ['fetching'],  // fetching 狀態不持久化
};
```

**Middleware 順序：**

```
startFetchingMiddleware → sagaMiddleware → stopFetchingMiddleware
```

開發環境使用 `composeWithDevTools`，生產環境使用 `compose`。

### Action 常數（`actionTypes.ts`）

| Action | 類型 | 說明 |
|--------|------|------|
| `SIGN_IN` | 非同步（起始） | 觸發登入 Saga |
| `SIGN_IN_SUCCESS` | 非同步（成功） | 自動產生 |
| `SIGN_IN_ERROR` | 非同步（失敗） | 自動產生 |
| `SIGN_OUT_REQUEST` | 同步 | 觸發登出 Saga |
| `SIGN_OUT` | 同步 | 實際清除狀態 |
| `START_FETCHING` | 同步 | 由 middleware 自動 dispatch |
| `STOP_FETCHING` | 同步 | 由 middleware 自動 dispatch |

`basicAsyncActionTypes` 目前只有 `['SIGN_IN']`。新增 Action 時加入此陣列，`fetchingMiddleware` 與 Action 常數展開會自動處理。

---

## 完整資料流程

以登入為例，從使用者點擊到畫面切換的完整流程：

```
1. 使用者點擊登入按鈕
   LoginScreen → dispatch(signInAction({ username, password }))
   → { type: 'SIGN_IN', payload: { username, password } }

2. startFetchingMiddleware 攔截
   SIGN_IN ∈ basicAsyncActionTypes
   → dispatch({ type: 'START_FETCHING', payload: 'SIGN_IN' })
   → fetchingReducer: pendingActionTypes = ['SIGN_IN']
   → Navigation: isLoading = true → 顯示 LoadingOverlay

3. sagaMiddleware 攔截
   watchSignInSaga: takeLatest('SIGN_IN', signInSaga)
   → signInSaga 執行

4a. 成功路徑
   call(loginApi, payload)
   → call(SecureStore.setItemAsync, 'authToken', response.token)
   → put({ type: 'SIGN_IN_SUCCESS', payload: { isAuth: true, user: { id, name } } })
   → authReducer: isAuth = true, user = { id, name }, message = ''

4b. 失敗路徑
   call(loginApi, payload) → throw Error(message)
   → put({ type: 'SIGN_IN_ERROR', payload: { message } })
   → authReducer: isAuth = false, user = {}, message = error.message

5. stopFetchingMiddleware 攔截（成功或失敗）
   SIGN_IN_SUCCESS / SIGN_IN_ERROR 匹配 /_SUCCESS|_ERROR/
   → dispatch({ type: 'STOP_FETCHING', payload: 'SIGN_IN' })
   → fetchingReducer: pendingActionTypes = []
   → Navigation: isLoading = false

6. 路由切換
    成功：isAuth = true → 渲染 AuthenticatedStack
   失敗：isAuth = false → 停留在 LoginScreen，顯示 message
   失敗：isAuth = false → 渲染 PublicStack，LoginScreen 顯示 message
```

**登出流程：**

```
HomeScreen → dispatch(signOutAction())
→ { type: 'SIGN_OUT_REQUEST' }
→ watchSignOutSaga: takeLatest('SIGN_OUT_REQUEST', signOutSaga)
→ signOutSaga:
    call(SecureStore.deleteItemAsync, 'authToken')
    put({ type: 'SIGN_OUT' })
→ authReducer: 重設為 initialState.auth
→ Navigation: isAuth = false → 渲染 PublicStack
```

---

## 錯誤處理設計

### 錯誤狀態流向

```
loginApi 拋出 Error
  ↓
signInSaga catch (error: any)
  ↓
errSignIn(error.message)
  = { type: 'SIGN_IN_ERROR', payload: { message: error.message } }
  ↓
authReducer case SIGN_IN_ERROR:
  return { ...initialState.auth, message: payload?.message ?? '' }
  ↓
state.auth = { isAuth: false, user: {}, message: '使用者名稱或密碼錯誤' }
```

### UI 顯示

`LoginScreen` 讀取 `state.auth.message`，非空時以 Paper `HelperText` 顯示：

```typescript
{message ? (
  <View testID="login-error-message">
    <HelperText type="error" style={styles.centered}>
      {message}
    </HelperText>
  </View>
) : null}
```

### 新增 Action 的錯誤處理

1. 在 `actionTypes.ts` 的 `basicAsyncActionTypes` 加入新 Action 名稱
2. 建立對應 Saga，`catch` 區塊 `put` `YOUR_ACTION_ERROR` action
3. 在對應 Reducer 處理 `YOUR_ACTION_ERROR` case
4. `fetchingMiddleware` 與 Action 常數展開會自動處理其餘部分

---

## Redux Saga 架構

```typescript
// watcher.ts
export function* watchSignInSaga() {
  yield takeLatest(types.SIGN_IN, signInSaga);
}

export function* watchSignOutSaga() {
  yield takeLatest(types.SIGN_OUT_REQUEST, signOutSaga);
}

// index.ts（rootSaga）
// 動態 fork watcher.ts 中所有匯出的 generator function
```

新增 Saga 只需在 `watcher.ts` 新增並匯出 watcher function，`rootSaga` 會自動 fork。

---

## 型別安全的 Redux Hooks

```typescript
// 使用型別安全的 hooks（src/navigation/store/hooks.ts）
import { useAppDispatch, useAppSelector } from '@/navigation/store/hooks';

const dispatch = useAppDispatch();
const isAuth = useAppSelector(state => state.auth.isAuth);
const message = useAppSelector(state => state.auth.message);
const isSigningIn = useAppSelector(state =>
  state.fetching.pendingActionTypes.includes('SIGN_IN')
);
```

### 路徑別名（tsconfig paths）

```typescript
"paths": {
  "@/*":           ["src/*"],
  "@components/*": ["src/components/*"],
  "@navigation/*": ["src/navigation/*"],
  "@store/*":      ["src/navigation/store/*"],
  "@screens/*":    ["src/navigation/screens/*"],
  "@assets/*":     ["src/assets/*"],
  "@hooks/*":      ["src/hooks/*"],
  "@constants/*":  ["src/constants/*"]
}
```

---

## Redux DevTools

開發時按 `shift + m`，選擇 `redux-devtools-expo-dev-plugin`，即可在瀏覽器中查看：

- 所有 Redux Actions 歷史
- State 變化差異（diff）
- 時間旅行除錯

---

## E2E 測試（Maestro）

### 初始化後的 E2E 步驟

`init_project.sh` 不會刪除 `e2e/` 與 `.github/`，初始化後兩者都保留在專案根目錄，並已複製 `eas.json`（含 `e2e` build profile）。`template/` 內的畫面已帶有流程所需的 `testID`，會一併複製到 `src/`。

**已由初始化腳本完成：**

- 保留 `e2e/mobile/flows/`（`smoke.yaml`、`regression.yaml` 及 `auth/`、`home/`、`navigation/` 內的子流程）
- 保留 `.github/workflows/e2e-mobile.yml`
- 複製 `eas.json`
- 將 `e2e/mobile/.env.example` 複製為 `e2e/mobile/.env`（已列入 `.gitignore`，不會被提交）

**需自行完成 — 本地執行：**

1. 填入 `e2e/mobile/.env`：`APP_ID`（與 `android.package` / `ios.bundleIdentifier` 一致）、`TEST_USERNAME`、`TEST_PASSWORD`
2. 安裝 Maestro（初始化腳本不會安裝）：

   ```bash
   curl -Ls "https://get.maestro.mobile.dev" | bash
   ```

3. 將 App 安裝到 iOS 或 Android 模擬器（流程以 `launchApp` 啟動 `APP_ID` 指定的 App）
4. 執行測試：

   ```bash
   maestro test e2e/mobile/flows/smoke.yaml \
     --env APP_ID=com.yourcompany.yourapp \
     --env TEST_USERNAME=demo \
     --env TEST_PASSWORD=password
   ```

**需自行完成 — CI（GitHub Actions）：**

1. 在 `app.json` 設定 `ios.bundleIdentifier`、`android.package`
2. 執行 `eas init`，產生 `extra.eas.projectId`
3. 設定 GitHub Secrets：`EXPO_TOKEN`、`TEST_USERNAME`、`TEST_PASSWORD`
4. 設定 GitHub Variables：`ANDROID_APP_ID`、`IOS_APP_ID`
5. 提交 `yarn.lock`（workflow 以 `yarn install --frozen-lockfile` 安裝套件）
6. push 或對 `main` / `master` 開 PR，或手動執行 `workflow_dispatch`

**替換 `loginApi` 後：**

`.env.example` 預設的 `demo` / `password` 對應 `authSagas.ts` 中的 mock `loginApi`。改接實際 API 後，需將 `e2e/mobile/.env` 與 GitHub Secrets（`TEST_USERNAME`、`TEST_PASSWORD`）改為實際可登入的測試帳號。

### 測試流程

```
e2e/mobile/
├── flows/
│   ├── smoke.yaml           # 依序執行 auth/login.yaml → auth/logout.yaml
│   ├── regression.yaml      # 依序執行 login-error、session-persist、user-info、tabs
│   ├── auth/
│   │   ├── login.yaml       # 登入流程
│   │   ├── logout.yaml      # 登出流程
│   │   ├── login-error.yaml # 登入失敗顯示錯誤訊息
│   │   └── session-persist.yaml  # 登入後重啟 App 仍保持登入
│   ├── home/
│   │   └── user-info.yaml   # 登入後顯示使用者資訊
│   └── navigation/
│       └── tabs.yaml        # Home / Explore 分頁切換
└── .env.example             # 環境變數範本
```

`smoke.yaml` 與 `regression.yaml` 位於 `flows/` 根目錄，其餘為被它們引用的子流程。CI 的 `maestro test e2e/mobile/flows` 以目錄為目標；Maestro 文件的 workspace 設定說明 `flows` 預設為 `*`（僅根目錄的 YAML），本專案未提供 `config.yaml`，以文件預設值為前提，只有這兩個根目錄檔案會被執行。

**login.yaml 步驟（實際）：**

1. `launchApp: clearState: true`
2. tap `go-to-login-button`
3. tap `username-input`，inputText `${TEST_USERNAME}`
4. tap `password-input`，inputText `${TEST_PASSWORD}`
5. tap `login-button`
6. assertVisible `home-welcome-title`

**logout.yaml 步驟（實際）：**

1. tap `logout-button`
2. assertVisible `go-to-login-button`

**login-error.yaml 步驟：**

1. `launchApp: clearState: true`
2. tap `go-to-login-button`
3. 輸入固定的無效帳密（`invalid-user` / `invalid-password`）
4. tap `login-button`
5. assertVisible `login-error-message`（只檢查元件存在，不比對訊息文字）

**session-persist.yaml 步驟：**

1. 執行 `login.yaml`
2. `launchApp: clearState: false`（Maestro 文件：不帶參數的 `launchApp` 會先停止執行中的 App 再重新啟動）
3. assertVisible `home-welcome-title`

**user-info.yaml 步驟：**

1. 執行 `auth/login.yaml`
2. assertVisible `home-user-info`（`HomeScreen` 在 `user.id` 存在時才渲染）

**tabs.yaml 步驟：**

1. 執行 `auth/login.yaml`
2. tap `tab-explore`，assertVisible `explore-title`
3. tap `tab-home`，assertVisible `home-welcome-title`

### 尚未涵蓋的功能

| 功能 | 原因 |
|------|------|
| 空欄位驗證（`Alert.alert`） | Maestro 文件未說明如何斷言原生 Alert 文字 |
| 登入中的載入畫面 | 載入時間取決於 `loginApi`，mock 為 1 秒，換成實際 API 後無法穩定斷言 |
| `NotFound` 畫面 | 目前沒有確認可到達該畫面的操作路徑 |
| Deep link（`helloworld://`） | `linking` 僅設定 `prefixes`，未確認路由對應 |
| 登出後 `authToken` 是否自 SecureStore 刪除 | 無法由畫面斷言 |

### testID 規範

| testID | 元件 | 位置 |
|--------|------|------|
| `go-to-login-button` | Button | PublicScreen |
| `username-input` | TextInput | LoginScreen |
| `password-input` | TextInput | LoginScreen |
| `login-button` | Button | LoginScreen |
| `login-error-message` | View | LoginScreen（有錯誤訊息時顯示） |
| `home-welcome-title` | Text | HomeScreen |
| `logout-button` | Button | HomeScreen |
| `home-user-info` | View | HomeScreen（`user.id` 存在時顯示） |
| `explore-title` | Appbar.Content | ExploreScreen 頁首 |
| `tab-home` | Material Bottom Tab（`tabBarButtonTestID`） | 底部 Tab（Home） |
| `tab-explore` | Material Bottom Tab（`tabBarButtonTestID`） | 底部 Tab（Explore） |

### 本地執行

```bash
curl -Ls "https://get.maestro.mobile.dev" | bash

maestro test e2e/mobile/flows/smoke.yaml \
  --env APP_ID=com.yourcompany.yourapp \
  --env TEST_USERNAME=demo \
  --env TEST_PASSWORD=password

maestro test e2e/mobile/flows/regression.yaml \
  --env APP_ID=com.yourcompany.yourapp \
  --env TEST_USERNAME=demo \
  --env TEST_PASSWORD=password
```

### CI（GitHub Actions）

`.github/workflows/e2e-mobile.yml` — 觸發條件：push / PR 到 `main` 或 `master`，以及 `workflow_dispatch`。

| Job | Runner | 條件 |
|-----|--------|------|
| `setup` | ubuntu-latest | 無條件執行，輸出 `has_package` |
| `e2e-android` | ubuntu-latest | `has_package == 'true'` |
| `e2e-ios` | macos-latest | `has_package == 'true'` |

`setup` job 檢查根目錄是否有 `package.json`，讓骨架 repo 本身（無 `package.json`）可以安全地跑 CI。

**Android job：**
- Node 22，`yarn install --frozen-lockfile`
- EAS Build Android，profile `e2e`，產出 APK
- 啟用 KVM，Android Emulator（API Level 34，google_apis，x86_64）
- `adb install`，`maestro test`，測試結果以 JUnit XML 上傳（retention 30 天）

**iOS job：**
- EAS Build iOS，profile `e2e`，產出 Simulator `.app`（tar.gz）
- 優先選 iPhone 16，退而選 iPhone 15
- `xcrun simctl install`，`maestro test`，測試結果以 JUnit XML 上傳

**所需 GitHub Secrets / Variables：**

| 類型 | 名稱 | 說明 |
|------|------|------|
| Secret | `EXPO_TOKEN` | EAS 認證 token |
| Secret | `TEST_USERNAME` | E2E 測試帳號 |
| Secret | `TEST_PASSWORD` | E2E 測試密碼 |
| Variable | `ANDROID_APP_ID` | 傳入 Maestro `--env APP_ID` |
| Variable | `IOS_APP_ID` | 傳入 Maestro `--env APP_ID` |

---

## 安裝的套件

| 套件 | 說明 |
|------|------|
| `react-redux` | React Redux 綁定 |
| `redux` | Redux core |
| `redux-saga` | 副作用處理中介軟體 |
| `redux-persist` | 狀態持久化 |
| `react-native-paper` | UI 元件（5.x，MD2 主題） |
| `redux-devtools-expo-dev-plugin` | Redux 除錯工具（Expo DevTools） |
| `@react-native-async-storage/async-storage` | redux-persist 儲存引擎 |
| `expo-secure-store` | 安全 token 儲存 |
| `expo-haptics` | 觸覺回饋 |
| `expo-web-browser` | 外部瀏覽器 |
| `expo-image` | 高效圖片元件 |
| `expo-linking` | Deep link 支援 |
| `yup` | Schema 驗證 |
| `color` | 顏色處理 |
| `react-native-modal` | Modal 元件（New Architecture 相容） |
| `react-native-config` | 環境變數管理 |

---

## 已知問題

| 問題 | 說明 |
|------|------|
| E2E 流程未以 Maestro 執行過 | 各 `testID` 是否可被 Maestro 辨識尚未驗證 |
| `tsc --noEmit` 有型別錯誤 | 以 SDK 57 初始化時，`configureStore.ts` 與 `sagas/watcher.ts` 共 3 個錯誤；`tsconfig.json` 的 `baseUrl` 另有棄用錯誤 |

---

## 常見問題

**套件版本相容性警告**

```bash
npx expo install --fix
```

**Metro Bundler 快取問題**

```bash
npx expo start -c
```

**iOS 模擬器無法啟動**

```bash
xcode-select --install
```

---

## 相關資源

- [Expo 文件](https://docs.expo.dev/)
- [React Native Paper](https://oss.callstack.com/react-native-paper/)
- [EAS Build](https://docs.expo.dev/build/introduction/)
- [React Navigation](https://reactnavigation.org/docs/getting-started)
- [Redux](https://redux.js.org/introduction/getting-started)
- [Redux Saga](https://redux-saga.js.org/docs/introduction/GettingStarted)
- [redux-persist](https://github.com/rt2zz/redux-persist)
- [Maestro E2E](https://maestro.mobile.dev/)
- [expo-secure-store](https://docs.expo.dev/versions/latest/sdk/securestore/)
- [redux-devtools-expo-dev-plugin](https://github.com/expo/dev-plugins/tree/main/packages/redux-devtools)
