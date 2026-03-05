import { View, StyleSheet } from "react-native";
import { AuthContent } from "../components/Auth/AuthContent";
import { useState } from "react";
import { LoadingOverlay } from "../components/ui/LoadingOverlay";
import { ErrorOverlay } from "../components/ui/ErrorOverlay";
import { signIn } from "../utils/auth";

export function LoginScreen() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
    console.log('Login');
  async function loginHandler(credentials: {
    email: string;
    password: string;
  }) {
    setIsLoading(true);
    try {
      await signIn(credentials.email, credentials.password);
    } catch (error) {
      console.log("error======> ", error);
      setError(
        error instanceof Error ? error.message : "An unknown error occurred.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  if (error) {
    return <ErrorOverlay message={error} onConfirm={() => setError(null)} />;
  }

  if (isLoading) {
    return <LoadingOverlay message="Logging in..." />;
  }

  return (
    <View style={styles.container}>
      <AuthContent isLogin={true} onAuthenticate={loginHandler} />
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
