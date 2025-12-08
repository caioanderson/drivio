import { ThemeDataColors, useTheme } from '@/contexts/theme';
import { fontFamily } from '@/theme';
import { useEffect, useState } from 'react';
import { StyleSheet, TextStyle, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

const TIMER_DEFAULT_MINUTES = 40;

interface TimerProps {
  initialMinutes?: number;
  onFinish?: () => void;
  isPaused: boolean; 
  resetTrigger?: number; 
}

export function Timer ({ 
  initialMinutes = TIMER_DEFAULT_MINUTES, 
  onFinish,
  isPaused,
  resetTrigger = 0,
}: TimerProps){

  const colors = useTheme();

  const initialSeconds = initialMinutes * 60;
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds); 

  const blinkingOpacity = useSharedValue(1); 

  useEffect(() => {
    let interval: number | null = null; 

    if (!isPaused && secondsLeft > 0) {
    interval = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
  }

   return () => {
    if (interval) clearInterval(interval);
  };

  }, [isPaused])

  useEffect(() => {
  if (secondsLeft <= 0) {
    onFinish?.();
  }
}, [secondsLeft]);

  useEffect(() => {
    setSecondsLeft(initialSeconds);
  }, [resetTrigger, initialSeconds]); 

  useEffect(() => {
    if (isPaused && secondsLeft > 0) {
      blinkingOpacity.value = withRepeat(
        withTiming(0.3, { duration: 500 }),
        -1,
        true
      );
    } else {
      blinkingOpacity.value = withTiming(1, { duration: 150 });
    }
  }, [isPaused, secondsLeft]);

  const animatedBlinkStyle = useAnimatedStyle(() => {
    return {
      opacity: blinkingOpacity.value,
    };
  });

  const formatTime = () => {
    const currentSeconds = Math.max(0, secondsLeft); 
    const minutes = Math.floor(currentSeconds / 60);
    const seconds = currentSeconds % 60;

    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  };

  return (
    <View style={styles.container}>
      <Animated.Text style={[styles.timer, customTimerStyle(colors), animatedBlinkStyle]}>
        {formatTime()}
      </Animated.Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    width: 60
  },
  timer: {
    marginTop: 3,
    fontFamily: fontFamily.BOLD,
    fontSize: 20
  }
})


const customTimerStyle = (colors: ThemeDataColors) => {
  const customStyle: TextStyle = {
    color: colors.text
  }
  return customStyle
}