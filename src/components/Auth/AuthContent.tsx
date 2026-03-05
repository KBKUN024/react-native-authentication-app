import { useState } from "react";
import { View, StyleSheet, Alert } from "react-native";
import { FlatButton } from "../ui/FlatButton";
import { AuthForm } from "./AuthForm";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
export function AuthContent({
  isLogin,
  onAuthenticate,
}: {
  isLogin: boolean;
  onAuthenticate: (credentials: { email: string; password: string }) => void;
}) {
  const navigation = useNavigation<NativeStackNavigationProp<any>>();
  const [credentialsInvalid, setCredentialsInvalid] = useState({
    email: false,
    password: false,
    confirmEmail: false,
    confirmPassword: false,
  });

  function switchAuthModeHandler() {
    if (isLogin) {
      navigation.replace("Signup"); // replace不会在导航历史中留下当前页面，这样用户就无法通过返回按钮回到登录页面
    } else {
      navigation.replace("Login"); // 同理
    }
    setCredentialsInvalid({
      email: false,
      password: false,
      confirmEmail: false,
      confirmPassword: false,
    });
  }

  function submitHandler(credentials: {
    email: string;
    confirmEmail: string;
    password: string;
    confirmPassword: string;
  }) {
    let { email, confirmEmail, password, confirmPassword } = credentials;

    email = email.trim();
    password = password.trim();

    const emailIsValid = email.includes("@");
    const passwordIsValid = password.length > 6;
    const emailsAreEqual = email === confirmEmail;
    const passwordsAreEqual = password === confirmPassword;

    if (
      !emailIsValid ||
      !passwordIsValid ||
      (!isLogin && (!emailsAreEqual || !passwordsAreEqual))
    ) {
      Alert.alert("Invalid input", "Please check your entered credentials.");
      setCredentialsInvalid({
        email: !emailIsValid,
        confirmEmail: !emailIsValid || !emailsAreEqual,
        password: !passwordIsValid,
        confirmPassword: !passwordIsValid || !passwordsAreEqual,
      });
      return;
    }

    onAuthenticate({ email, password });
  }

  return (
    <View style={styles.rootContainer}>
      <AuthForm
        isLogin={isLogin}
        onSubmit={submitHandler}
        credentialsInvalid={credentialsInvalid}
      />
      <View style={styles.buttons}>
        <FlatButton onPress={switchAuthModeHandler}>
          {isLogin ? "Create a new user" : "Log in instead"}
        </FlatButton>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  rootContainer: {
    flex: 1,
    alignItems: "center",
    padding: 32,
    width: "100%",
    marginTop: 64,
    marginHorizontal: 32,
  },
  buttons: {
    marginTop: 8,
  },
});
