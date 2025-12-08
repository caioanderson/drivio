import { colors } from "@/theme";
import { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";

interface ProgressBarProps {
  value: number
}

export function ProgressBar({ value = 0 }: ProgressBarProps) {

  const progressValue = useSharedValue(0)

  const animatedStyle = useAnimatedStyle(() => ({
    width: `${progressValue.value * 100}%`,
  }));

  useEffect(() => {
    progressValue.value = withTiming(value, { duration: 500 });
  }, [value])

  return (
    <View style={styles.backdrop}>
      <Animated.View style={[styles.progress, animatedStyle]}/>
    </View>
  )
}

const styles = StyleSheet.create({
  backdrop: {
    width: '100%',
    height: 16,
    backgroundColor: colors.light.blue,
    borderRadius: 999
  },
  progress: {
    height: '100%',
    backgroundColor: colors.light.blue_900,
    borderRadius: 999
  }
})