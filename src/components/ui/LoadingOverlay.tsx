import { View, ActivityIndicator, Text } from "react-native";
import { Colors } from "../../constants/Colors";

export function LoadingOverlay({ message }: { message?: string }) {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 24,
        backgroundColor: Colors.primary700,
      }}
    >
      <ActivityIndicator size="large" color={Colors.primary200} />
      <Text style={{ color: Colors.primary200, marginTop: 16 }}>{message}</Text>
    </View>
  );
}
