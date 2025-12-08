import { ThemeDataColors, useTheme } from "@/contexts/theme";
import { fontFamily } from "@/theme";
import { LinearGradient } from "expo-linear-gradient";
import { ReactNode } from "react";
import { ColorValue, StyleSheet, Text, TextStyle, TouchableOpacity, TouchableOpacityProps, View } from "react-native";

interface ButtonProps extends TouchableOpacityProps {
  title?: string,
  children?: ReactNode,
  backgroundColors?: [ColorValue, ColorValue, ...ColorValue[]]
  secondary?: boolean
}

const defaultColors = ['#637ACB', '#4587D8'] as any

export function Button({
  style,
  title,
  disabled = false,
  backgroundColors = defaultColors,
  secondary = false,
  children,
  ...rest }: ButtonProps) {
  const colors = useTheme()

  return (
    <TouchableOpacity
      style={[
        styles.container,
        style,
        {
          opacity: disabled ? .5 : 1
        }
      ]}
      activeOpacity={disabled ? 1 : .7}
      disabled={disabled}
      {...rest}
    >
      {
        secondary ? (
          <View style={[
            styles.container,
            style,
            { borderWidth: 1, borderColor: colors.primary, backgroundColor: 'transparent' }
          ]}
          >
            {
              title
                ? <Text style={[styles.label, customLabelStyle(colors)]}>
                  {title}
                </Text>
                : children
            }
          </View>
        ) : (
          <LinearGradient
            colors={backgroundColors}
            start={{ x: 0.2, y: 0.3 }}
            end={{ x: 0.6, y: 0.2 }}
            style={[styles.container, style]}
          >
            {
              title
                ? <Text style={[styles.label, customLabelStyle(colors)]}>
                  {title}
                </Text>
                : children
            }

          </LinearGradient>
        )
      }

    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    borderRadius: 10,
    alignItems: 'center',
    paddingVertical: 20
  },
  label: {
    fontFamily: fontFamily.MEDIUM,
    fontSize: 18,
  }
})

const customLabelStyle = (color: ThemeDataColors) => {
  const customStyle: TextStyle = {
    color: color.textLight
  }

  return customStyle
}