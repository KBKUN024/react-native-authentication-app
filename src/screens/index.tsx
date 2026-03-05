import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { LoginScreen } from "./LoginScreen";
import { WelcomeScreen } from "./WelcomeScreen";
import { SignupScreen } from "./SignupScreen";
import { Colors } from "../constants/Colors";
import { NavigationContainer } from "@react-navigation/native";
import { LoadingOverlay } from "../components/ui/LoadingOverlay";
import { useAuth } from "../contexts/AuthContext";
const Stack = createNativeStackNavigator();

/**
 *
 * 这个组件是一个认证导航器，包含两个堆栈：一个用于未认证用户的堆栈（AuthStack），另一个用于已认证用户的堆栈（AuthenticatedStack）。根据用户的认证状态，应用程序将显示相应的堆栈。
 *
 * AuthStack 包含登录和注册屏幕，供未认证用户使用。当用户成功登录或注册后，他们将被导航到 AuthenticatedStack 中的欢迎屏幕。
 */
export function AuthStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: Colors.primary500 },
        headerTintColor: "white",
        contentStyle: { backgroundColor: Colors.primary100 },
      }}
    >
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Signup" component={SignupScreen} />
    </Stack.Navigator>
  );
}

/**
 *
 * 这个组件是一个认证后的导航堆栈，包含一个欢迎屏幕。当用户成功登录或注册后，他们将被导航到这个堆栈中的欢迎屏幕。
 *  */
export function AuthenticatedStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: Colors.primary500 },
        headerTintColor: "white",
        contentStyle: { backgroundColor: Colors.primary100 },
      }}
    >
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
    </Stack.Navigator>
  );
}

export default function Navigation() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <LoadingOverlay message="Loading..." />;
  }

  return (
    <NavigationContainer>
      {user ? <AuthenticatedStack /> : <AuthStack />}
    </NavigationContainer>
  );
}
