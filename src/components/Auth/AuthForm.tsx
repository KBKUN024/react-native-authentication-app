import { useState } from "react";
import { View, StyleSheet, Alert } from "react-native";
import { Input } from "./Input";
import { Button } from "../ui/Button";
import { FlatButton } from "../ui/FlatButton";
import { Colors } from "../../constants/Colors";
export function AuthForm({
  isLogin,
  onSubmit,
  credentialsInvalid,
}: {
  isLogin: boolean;
  onSubmit: (credentials: {
    email: string;
    confirmEmail: string;
    password: string;
    confirmPassword: string;
  }) => void;
  credentialsInvalid: {
    email: boolean;
    password: boolean;
    confirmEmail: boolean;
    confirmPassword: boolean;
  };
}) {
  const [enteredEmail, setEnteredEmail] = useState("");
  const [enteredConfirmEmail, setEnteredConfirmEmail] = useState("");
  const [enteredPassword, setEnteredPassword] = useState("");
  const [enteredConfirmPassword, setEnteredConfirmPassword] = useState("");

  function updateInputValueHandler(inputType: string, enteredValue: string) {
    switch (inputType) {
      case "email":
        setEnteredEmail(enteredValue);
        break;
      case "confirmEmail":
        setEnteredConfirmEmail(enteredValue);
        break;
      case "password":
        setEnteredPassword(enteredValue);
        break;
      case "confirmPassword":
        setEnteredConfirmPassword(enteredValue);
        break;
    }
  }

  function submitHandler() {
    onSubmit({
      email: enteredEmail,
      confirmEmail: enteredConfirmEmail,
      password: enteredPassword,
      confirmPassword: enteredConfirmPassword,
    });
  }

  return (
    <View style={styles.form}>
      <View style={styles.inputs}>
        <Input
          label="Email Address"
          onUpdateValue={(value) => updateInputValueHandler("email", value)}
          value={enteredEmail}
          keyboardType="email-address"
          isInvalid={credentialsInvalid.email}
        />
        {!isLogin && (
          <Input
            label="Confirm Email Address"
            onUpdateValue={(value) =>
              updateInputValueHandler("confirmEmail", value)
            }
            value={enteredConfirmEmail}
            keyboardType="email-address"
            isInvalid={credentialsInvalid.confirmEmail}
          />
        )}
        <Input
          label="Password"
          onUpdateValue={(value) =>
            updateInputValueHandler("password", value)
          }
          value={enteredPassword}
          secure
          isInvalid={credentialsInvalid.password}
        />
        {!isLogin && (
          <Input
            label="Confirm Password"
            onUpdateValue={(value) =>
              updateInputValueHandler("confirmPassword", value)
            }
            value={enteredConfirmPassword}
            secure
            isInvalid={credentialsInvalid.confirmPassword}
          />
        )}
      </View>
      <View style={styles.buttons}>
        <Button onPress={submitHandler}>
          {isLogin ? "Log In" : "Sign Up"}
        </Button>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    width: "100%",
    backgroundColor: Colors.primary50,
    padding: 16,
    borderRadius: 8,
    elevation: 2,
  },
  inputs: {
    marginBottom: 12,
  },
  buttons: {},
});
