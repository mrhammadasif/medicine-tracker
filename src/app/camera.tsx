import { CameraView, useCameraPermissions } from "expo-camera"
import { router } from "expo-router"
import { RotateCcw, SwitchCamera, X, Zap, ZapOff } from "lucide-react-native"
import { useRef, useState } from "react"
import { useTranslation } from "react-i18next"
import { Image, Pressable, Text, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

export default function CameraScreen() {
  const { t } = useTranslation();
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState<"front" | "back">("back");
  const [flash, setFlash] = useState<"on" | "off">("off");
  const [photo, setPhoto] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const cameraRef = useRef<CameraView>(null);

  // Permission not yet determined
  if (!permission) {
    return (
      <View className="flex-1 items-center justify-center bg-black">
        <Text className="text-white">{t("camera.requestingPermission")}</Text>
      </View>
    );
  }

  // Permission denied
  if (!permission.granted) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center bg-black px-6">
        <Text className="text-white text-lg text-center mb-4">
          {t("camera.permissionRequired")}
        </Text>
        <Pressable
          onPress={requestPermission}
          className="bg-white rounded-xl px-6 py-3"
        >
          <Text className="text-black font-semibold">{t("camera.grantPermission")}</Text>
        </Pressable>
        <Pressable onPress={() => router.back()} className="mt-4">
          <Text className="text-white/70">{t("camera.goBack")}</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  const takePicture = async () => {
    if (!cameraRef.current) return;
    try {
      const result = await cameraRef.current.takePictureAsync({
        quality: 0.7,
        base64: false,
      });
      if (result?.uri) {
        setPhoto(result.uri);
      }
    } catch (error) {
      console.error("Failed to take picture:", error);
    }
  };

  const handleConfirm = async () => {
    if (!photo) return;
    setIsProcessing(true);
    try {
      // TODO Phase 2: Process photo (resize/compress), get location, save to Supabase
      // For now just go back
      router.back();
    } catch (error) {
      console.error("Failed to process:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  // Show preview if photo taken
  if (photo) {
    return (
      <SafeAreaView className="flex-1 bg-black">
        <Image source={{ uri: photo }} className="flex-1" resizeMode="cover" />
        <View className="absolute bottom-12 left-0 right-0 flex-row items-center justify-center gap-8 px-6">
          <Pressable
            onPress={() => setPhoto(null)}
            className="bg-white/20 rounded-full p-4"
          >
            <RotateCcw size={28} color="white" />
          </Pressable>
          <Pressable
            onPress={handleConfirm}
            disabled={isProcessing}
            className="bg-white rounded-full px-8 py-4"
          >
            <Text className="text-black font-bold text-base">
              {isProcessing ? t("camera.saving") : t("camera.confirmButton")}
            </Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  // Camera view
  return (
    <SafeAreaView className="flex-1 bg-black">
      <CameraView
        ref={cameraRef}
        className="flex-1"
        facing={facing}
        flash={flash}
      >
        {/* Top controls */}
        <View className="flex-row items-center justify-between px-6 pt-4">
          <Pressable onPress={() => router.back()} className="p-2">
            <X size={28} color="white" />
          </Pressable>
          <Text className="text-white font-semibold text-base">
            {t("camera.title")}
          </Text>
          <Pressable
            onPress={() => setFlash(flash === "on" ? "off" : "on")}
            className="p-2"
          >
            {flash === "on" ? (
              <Zap size={24} color="yellow" />
            ) : (
              <ZapOff size={24} color="white" />
            )}
          </Pressable>
        </View>

        {/* Bottom controls */}
        <View className="absolute bottom-12 left-0 right-0 flex-row items-center justify-center gap-10">
          <Pressable
            onPress={() => setFacing(facing === "back" ? "front" : "back")}
            className="bg-white/20 rounded-full p-4"
          >
            <SwitchCamera size={24} color="white" />
          </Pressable>

          {/* Capture button */}
          <Pressable
            onPress={takePicture}
            className="w-20 h-20 rounded-full border-4 border-white items-center justify-center"
          >
            <View className="w-16 h-16 rounded-full bg-white active:bg-white/80" />
          </Pressable>

          {/* Spacer to balance layout */}
          <View className="w-14" />
        </View>
      </CameraView>
    </SafeAreaView>
  );
}
