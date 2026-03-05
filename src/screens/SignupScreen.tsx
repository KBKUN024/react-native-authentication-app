import { View, Text, StyleSheet, Alert } from "react-native";
import { AuthContent } from "../components/Auth/AuthContent";
import { createUser } from "../utils/auth";
import { useEffect, useState } from "react";
import { LoadingOverlay } from "../components/ui/LoadingOverlay";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
export function SignupScreen() {
  const [isLoading, setIsLoading] = useState(false);
  const navigation = useNavigation<NativeStackNavigationProp<any>>();
  async function signupHandler(credentials: {
    email: string;
    password: string;
  }) {
    setIsLoading(true);
    try {
      await createUser(credentials.email, credentials.password);
      //   navigation.replace("Login"); 这里执行不到，因为createUser成功后会触发AuthContext中的onAuthStateChanged回调，进而导航到AuthenticatedStack中的WelcomeScreen，所以不需要在这里手动导航到LoginScreen了。
    } catch (error) {
      Alert.alert("Authentication failed", "Could not create user.");
    } finally {
      setIsLoading(false);
    }
  }

  if (isLoading) {
    return <LoadingOverlay message="Creating user..." />;
  }

  return (
    <View style={styles.container}>
      <AuthContent isLogin={false} onAuthenticate={signupHandler} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
