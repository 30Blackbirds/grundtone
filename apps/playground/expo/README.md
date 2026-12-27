# Expo playground

Shows the `@grundtone/react-native` components and the icons on iOS, Android and web. Screens are in
`app/(tabs)`.

```bash
pnpm install
pnpm --filter @grundtone/react-native build
pnpm --filter @grundtone/expo-playground dev
```

## Versions

An Expo release works with one set of React and React Native versions. Raise them together:

```bash
npx expo install expo@latest --fix
```

Then give `packages/react-native` the same versions of `expo`, `react`, `react-dom`, `react-native`
and `react-native-svg`. A test fails when the versions do not match.
