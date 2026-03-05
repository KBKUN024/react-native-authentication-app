import { View, Text, StyleSheet } from "react-native";
import { Button } from "@react-navigation/elements";
// import { Button } from "../components/ui/Button";
import { signOut, getAuthToken } from "../utils/auth";
import { useEffect, useLayoutEffect } from "react";
import { NavigationProp } from "@react-navigation/native";
import { useAuth } from "../contexts/AuthContext";
import axios from "axios";
import { Colors } from "../constants/Colors";

export function WelcomeScreen({
  navigation,
}: {
  navigation: NavigationProp<any>;
}) {
  const { user } = useAuth();
  console.log("user:", user);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = await getAuthToken();
        const response = await axios.get(
          `https://react-native-auth-app-cf92f-default-rtdb.asia-southeast1.firebasedatabase.app/message.json?auth=${token}`,
        );
        console.log("API Response:", response.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Button
          variant="plain"
          color={Colors.error500}
          onPress={() => {
            signOut();
          }}
        >
          Sign Out
        </Button>
      ),
    });
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to the app!</Text>
      <Text style={styles.text}>You authenticated successfully!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
  },
  text: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 32,
  },
});
