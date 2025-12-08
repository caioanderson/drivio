import { LinearGradient, LinearGradientProps } from "expo-linear-gradient";
import { ReactNode } from "react";
import { StyleSheet } from "react-native";

interface GradientCardProps extends LinearGradientProps{
  children: ReactNode;
}

export function GradientCard({ children, style, ...rest } : GradientCardProps) {
  return (
    <LinearGradient {...rest}
      style={[styles.card, style]}
      start={{ x: 0.2, y: 0.3 }}
      end={{ x: 0.6, y: 0.2 }}
    >
     { children }
    </LinearGradient>
  )
}

const styles = StyleSheet.create({
  container: {},
  card: {
    padding: 20,
    width: '100%',
    borderRadius: 20
  }
})