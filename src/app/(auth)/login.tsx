import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTranslation } from "react-i18next";
import { useAuthStore } from "@/stores/auth-store";

export default function LoginScreen() {
  const { t } = useTranslation();
  const [isSignUp, setIsSignUp] = useState(false);
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { signInWithPhone, signUp } = useAuthStore();

  const handleSubmit = async () => {
    if (!phone.trim() || !password.trim()) return;
    setIsSubmitting(true);
    try {
      if (isSignUp) {
        await signUp(phone, password);
      } else {
        await signInWithPhone(phone, password);
      }
    } catch (error) {
      console.error("Auth error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        <ScrollView
          contentContainerClassName="flex-1 justify-center px-6"
          keyboardShouldPersistTaps="handled"
        >
          {/* Header */}
          <View className="mb-10">
            <Text className="text-4xl font-bold text-foreground text-center">
              💊
            </Text>
            <Text className="text-2xl font-bold text-foreground text-center mt-4">
              {isSignUp ? t("auth.createAccount") : t("auth.welcomeBack")}
            </Text>
            <Text className="text-muted-foreground text-center mt-2">
              {isSignUp
                ? t("auth.signUpSubtitle")
                : t("auth.signInSubtitle")}
            </Text>
          </View>

          {/* Form */}
          <View className="gap-4">
            <View>
              <Text className="text-sm font-medium text-foreground mb-2">
                {t("auth.phoneNumber")}
              </Text>
              <TextInput
                className="h-12 rounded-xl border border-input bg-background px-4 text-foreground"
                placeholder={t("auth.phonePlaceholder")}
                placeholderTextColor="hsl(var(--muted-foreground))"
                keyboardType="phone-pad"
                value={phone}
                onChangeText={setPhone}
                autoCapitalize="none"
              />
            </View>

            <View>
              <Text className="text-sm font-medium text-foreground mb-2">
                {t("auth.password")}
              </Text>
              <TextInput
                className="h-12 rounded-xl border border-input bg-background px-4 text-foreground"
                placeholder={t("auth.passwordPlaceholder")}
                placeholderTextColor="hsl(var(--muted-foreground))"
                secureTextEntry
                value={password}
                onChangeText={setPassword}
              />
            </View>

            <Pressable
              onPress={handleSubmit}
              disabled={isSubmitting}
              className="h-12 rounded-xl bg-primary items-center justify-center mt-2 active:opacity-80"
            >
              <Text className="text-primary-foreground font-semibold text-base">
                {isSubmitting
                  ? t("auth.pleaseWait")
                  : isSignUp
                    ? t("auth.signUp")
                    : t("auth.signIn")}
              </Text>
            </Pressable>
          </View>

          {/* Toggle sign in / sign up */}
          <Pressable onPress={() => setIsSignUp(!isSignUp)} className="mt-6">
            <Text className="text-center text-muted-foreground">
              {isSignUp
                ? t("auth.switchToSignIn")
                : t("auth.switchToSignUp")}
              <Text className="text-primary font-semibold">
                {isSignUp ? t("auth.signIn") : t("auth.signUp")}
              </Text>
            </Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
