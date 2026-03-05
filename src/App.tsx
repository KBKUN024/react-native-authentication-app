// import { Assets as NavigationAssets } from "@react-navigation/elements";
// import { Asset } from "expo-asset";
// import { createURL } from "expo-linking";
// import { Navigation } from "./navigation";
import { DarkTheme, DefaultTheme } from "@react-navigation/native";
import * as SplashScreen from "expo-splash-screen";
import * as React from "react";
import { Text, useColorScheme, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import Navigation from "./screens";
import { useEffect } from "react";
import { AuthContextProvider } from "./contexts/AuthContext";
SplashScreen.preventAutoHideAsync();

export function App() {
  const colorScheme = useColorScheme();

  const theme = colorScheme === "dark" ? DarkTheme : DefaultTheme;
  useEffect(() => {
    const hideSplashScreen = async () => {
      await SplashScreen.hideAsync();
    };

    hideSplashScreen();
  }, []);
  return (
    <AuthContextProvider>
      <StatusBar style="auto" />
      <Navigation />
    </AuthContextProvider>
  );
}
