import { useTheme } from '@/contexts/theme';
import { fontFamily } from '@/theme';
import { Ionicons } from "@expo/vector-icons";
import { ComponentProps } from 'react';
import { ColorValue, StyleSheet, Text, TouchableOpacity, TouchableOpacityProps, View } from "react-native";
import { GradientCard } from "./GradientCard";

interface QuickAccessCardProps extends TouchableOpacityProps{
  backgroundColors: readonly [ColorValue, ColorValue, ...ColorValue[]],
  icon: ComponentProps<typeof Ionicons>['name'],
  title: string,
  subtitle: string
}

export function QuickAccessCard({ 
  backgroundColors, 
  icon, 
  subtitle, 
  title ,
  ...rest
} : QuickAccessCardProps) {

  const colors = useTheme()

  return (
    <TouchableOpacity {...rest} activeOpacity={.7}>
      <GradientCard colors={backgroundColors}>
        <View style={styles.container}>
          <Ionicons name={icon} color={colors.iconLight} size={45}/>

          <View style={styles.wrapper}>
            <View style={styles.containerTitle}>
              <Text style={[styles.title, { color: colors.textLight }]}>
                {title}
              </Text>
              <Text style={[styles.subtitle, { color: colors.textLight }]}>
                {subtitle}
              </Text>
            </View>
            <Ionicons name="arrow-forward" color={colors.iconLight} size={32}/>
          </View>
        </View>
      </GradientCard>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: 24
  },
  wrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  containerTitle: {
    gap: 5
  },
  title: {
    fontFamily: fontFamily.BOLD,
    fontSize: 18
  },
  subtitle: {
    fontFamily: fontFamily.REGULAR,
    fontSize: 14
  }
})