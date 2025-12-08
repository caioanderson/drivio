import { colors, fontFamily } from "@/theme";
import { LinearGradientProps } from "expo-linear-gradient";
import { StyleSheet, Text, View } from "react-native";
import { GradientCard } from "./GradientCard";
import { ProgressBar } from "./ProgressBar";

type Item = {
  title: string,
  value: string
}

interface ProgressCardProps
  extends Omit<Partial<LinearGradientProps>, "colors"> {
    title: string,
    percentage?: string,
    itemLeft: Item,
    itemRight: Item,
}

export function ProgressCard({ style, title, percentage, itemLeft, itemRight }: ProgressCardProps) {
  return(
    <GradientCard
      colors={['#637ACB', '#4587D8']}
      style={style}>
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={[styles.title]}>{title}</Text>
            <Text style={[styles.title]}>{percentage}</Text>
          </View>
          <View>
            <ProgressBar value={0.1}/>
          </View>
          <View style={styles.wrapperItems}>
            <View style={styles.item}>
              <Text style={styles.itemTitle}>{itemLeft.title}</Text>
              <Text style={styles.itemValue}>{itemLeft.value}</Text>
            </View>
             <View style={styles.item}>
              <Text style={styles.itemTitle}>{itemRight.title}</Text>
              <Text style={styles.itemValue}>{itemRight.value}</Text>
            </View>
          </View>
        </View>
    </GradientCard>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: 18,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  title: {
    color: colors.light.textLight,
    fontFamily: fontFamily.MEDIUM,
    fontSize: 16
  },
  wrapperItems: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  item: {
    gap: 5,
  },
  itemTitle: {
    fontSize: 14,
    fontFamily: fontFamily.REGULAR,
    color: colors.light.textLight
  },
  itemValue: {
    fontSize: 14,
    fontFamily: fontFamily.REGULAR,
    color: colors.light.textLight
  }
})