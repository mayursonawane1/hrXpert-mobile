import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Dimensions,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  DimensionValue,
} from "react-native";
import { Image } from "expo-image";
import { FontAwesome5 } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";
import { Colors } from "@/constants/theme";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSequence,
  withDelay,
  Easing,
  runOnJS,
} from "react-native-reanimated";
import { authService } from "@/services/auth.service";
import { useRouter } from "expo-router";

const { width, height } = Dimensions.get("window");

// Doodle icons configuration
const DOODLES = [
  { name: "users", top: "10%", left: "15%" },
  { name: "user-tie", top: "50%", left: "80%" },
  { name: "calendar-alt", top: "70%", left: "10%" },
  { name: "chart-line", top: "85%", left: "75%" },
  { name: "clipboard-list", top: "5%", left: "60%" },
  { name: "briefcase", top: "20%", left: "5%" },
  { name: "file-invoice", top: "90%", left: "5%" },
  { name: "id-badge", top: "40%", left: "25%" },
  { name: "id-card-alt", top: "60%", left: "85%" },
];

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);

  // Boot Animation State
  const [isBooting, setIsBooting] = useState(true);

  // Force Light Theme for Login Screen
  const theme = Colors["light"];
  const router = useRouter();

  // Animation Values
  const splashOpacity = useSharedValue(1);
  const splashScale = useSharedValue(0.8);
  const formOpacity = useSharedValue(0);

  // Doodle Animation (Legacy code adapted)
  const doodleAnim = useSharedValue(0);

  useEffect(() => {
    // Doodle float - endless loop
    doodleAnim.value = withSequence(
      withTiming(1, { duration: 3000 }),
      withTiming(0, { duration: 3000 }),
    );
  }, []);

  // Boot Sequence
  useEffect(() => {
    // 1. Scale Up Logo
    splashScale.value = withTiming(1, {
      duration: 800,
      easing: Easing.out(Easing.back(1.5)),
    });

    // 2. Wait then Fade Out Splash, Fade In Form
    setTimeout(() => {
      splashOpacity.value = withTiming(0, { duration: 500 }, (finished) => {
        if (finished) runOnJS(setIsBooting)(false);
      });
      formOpacity.value = withDelay(400, withTiming(1, { duration: 600 }));
    }, 2000);
  }, []);

  const handleLogin = async () => {
    // Basic Validation
    if (!email || !password) {
      Alert.alert("Error", "Please enter both email and password");
      return;
    }

    setLoading(true);
    const success = await authService.login(email, password);
    setLoading(false);

    if (success) {
      // Navigate to Dashboard
      router.replace("/dashboard");
    } else {
      Alert.alert("Login Failed", "Invalid email or password");
    }
  };

  const animatedSplashStyle = useAnimatedStyle(() => ({
    opacity: splashOpacity.value,
    transform: [{ scale: splashScale.value }],
  }));

  const animatedFormStyle = useAnimatedStyle(() => ({
    opacity: formOpacity.value,
    transform: [{ translateY: withTiming(formOpacity.value === 1 ? 0 : 20) }],
  }));

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: theme.background }]}
    >
      {/* Force Dark Status Bar (Black Text) for Light Background */}
      <StatusBar style="dark" />

      {/* Boot Animation Overlay */}
      {isBooting && (
        <View
          style={[
            StyleSheet.absoluteFill,
            styles.splashContainer,
            { backgroundColor: theme.background },
          ]}
        >
          <Animated.View
            style={[styles.splashLogoContainer, animatedSplashStyle]}
          >
            <Image
              source={require("@/assets/images/HrXpert-tight.png")}
              style={styles.splashLogo}
              contentFit="contain"
            />
          </Animated.View>
        </View>
      )}

      {/* Main Login Screen (Behind Splash) */}
      <View style={[styles.container, { backgroundColor: theme.background }]}>
        {/* Doodle Background */}
        <View style={styles.doodleContainer}>
          {DOODLES.map((doodle, index) => (
            <View
              key={index}
              style={[
                styles.doodleItem,
                {
                  top: doodle.top as DimensionValue,
                  left: doodle.left as DimensionValue,
                },
              ]}
            >
              <FontAwesome5
                name={doodle.name}
                size={32}
                color="rgba(0, 0, 0, 0.05)"
              />
            </View>
          ))}
        </View>

        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          style={styles.keyboardView}
        >
          <Animated.View
            style={[
              styles.loginCard,
              animatedFormStyle,
              {
                backgroundColor: "rgba(255, 255, 255, 0.95)",
                borderColor: "rgba(255, 255, 255, 0.2)",
              },
            ]}
          >
            {/* Logo and Header */}
            <View style={styles.header}>
              <View style={styles.logoContainer}>
                <Image
                  source={require("@/assets/images/HrXpert-tight.png")}
                  style={styles.logo}
                  contentFit="contain"
                />
              </View>
              <Text style={[styles.welcomeText, { color: theme.primary }]}>
                Welcome !
              </Text>
              <Text style={[styles.subtitle, { color: theme.textSecondary }]}>
                Sign in to continue to your account
              </Text>
            </View>

            {/* Login Form */}
            <View style={styles.form}>
              {/* Email */}
              <View style={styles.formField}>
                <Text style={[styles.label, { color: theme.textPrimary }]}>
                  <FontAwesome5
                    name="envelope"
                    size={14}
                    color={theme.textMuted}
                  />{" "}
                  Email Address
                </Text>
                <TextInput
                  style={[
                    styles.input,
                    {
                      backgroundColor: theme.inputBackground,
                      borderColor: theme.border,
                      color: theme.textPrimary,
                    },
                  ]}
                  placeholder="Enter your email"
                  placeholderTextColor={theme.textMuted}
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>

              {/* Password */}
              <View style={styles.formField}>
                <Text style={[styles.label, { color: theme.textPrimary }]}>
                  <FontAwesome5 name="key" size={14} color={theme.textMuted} />{" "}
                  Password
                </Text>
                <TextInput
                  style={[
                    styles.input,
                    {
                      backgroundColor: theme.inputBackground,
                      borderColor: theme.border,
                      color: theme.textPrimary,
                    },
                  ]}
                  placeholder="Enter your password"
                  placeholderTextColor={theme.textMuted}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                />
              </View>

              {/* Remember Me & Forgot Password */}
              <View style={styles.optionsRow}>
                <TouchableOpacity
                  style={styles.checkboxContainer}
                  onPress={() => setRememberMe(!rememberMe)}
                  activeOpacity={0.8}
                >
                  <View
                    style={[
                      styles.checkbox,
                      {
                        backgroundColor: theme.inputBackground,
                        borderColor: theme.border,
                      },
                      rememberMe && {
                        backgroundColor: theme.primary,
                        borderColor: theme.primary,
                      },
                    ]}
                  >
                    {rememberMe && (
                      <FontAwesome5 name="check" size={12} color="white" />
                    )}
                  </View>
                  <Text
                    style={[
                      styles.rememberLabel,
                      { color: theme.textSecondary },
                    ]}
                  >
                    Remember me
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity>
                  <Text
                    style={[styles.forgotPassword, { color: theme.primary }]}
                  >
                    Forgot password?
                  </Text>
                </TouchableOpacity>
              </View>

              {/* Login Button */}
              <TouchableOpacity
                style={[
                  styles.loginButton,
                  {
                    backgroundColor: theme.primary,
                    opacity: loading ? 0.7 : 1,
                  },
                ]}
                activeOpacity={0.8}
                onPress={handleLogin}
                disabled={loading}
              >
                <Text style={styles.loginButtonText}>
                  {loading ? "Logging in..." : "Login"}
                </Text>
              </TouchableOpacity>

              {/* Dev Mode Shortcut */}
              <TouchableOpacity
                style={[styles.devButton, { borderColor: theme.border }]}
                onPress={async () => {
                  setLoading(true);
                  await authService.loginDev();
                  setLoading(false);
                  router.replace("/dashboard");
                }}
              >
                <Text
                  style={[styles.devButtonText, { color: theme.textSecondary }]}
                >
                  Dev Mode (Bypass)
                </Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </KeyboardAvoidingView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },
  // Spash Styles
  splashContainer: {
    justifyContent: "center",
    alignItems: "center",
    zIndex: 10,
  },
  splashLogoContainer: {
    width: width * 0.9,
    height: 200,
    justifyContent: "center",
    alignItems: "center",
  },
  splashLogo: {
    width: "100%",
    height: "100%",
  },
  doodleContainer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 0,
    overflow: "hidden",
  },
  doodleItem: {
    position: "absolute",
  },
  keyboardView: {
    width: "100%",
    alignItems: "center",
    zIndex: 1,
    padding: 20,
  },
  loginCard: {
    width: "100%",
    maxWidth: 350,
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 5,
    borderWidth: 1,
  },
  header: {
    alignItems: "center",
    marginBottom: 20,
  },
  logoContainer: {
    marginBottom: 10,
    marginTop: 10,
    height: 100,
    alignItems: "center",
    justifyContent: "center",
  },
  logo: {
    width: 250,
    height: 100,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: "800",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    fontWeight: "500",
    textAlign: "center",
    opacity: 0.9,
  },
  form: {
    gap: 15,
  },
  formField: {
    marginBottom: 0,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 6,
  },
  input: {
    width: "100%",
    height: 48,
    borderWidth: 2,
    borderRadius: 12,
    paddingHorizontal: 15,
    fontSize: 16,
  },
  optionsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 5,
  },
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    marginRight: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  rememberLabel: {
    fontSize: 14,
    fontWeight: "500",
  },
  forgotPassword: {
    fontSize: 14,
    fontWeight: "500",
  },
  loginButton: {
    height: 48,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 4,
    marginTop: 10,
  },
  loginButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  devButton: {
    marginTop: 10,
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderStyle: "dashed",
    alignItems: "center",
  },
  devButtonText: {
    fontSize: 12,
    fontWeight: "600",
  },
});
