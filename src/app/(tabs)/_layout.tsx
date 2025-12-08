import { ThemeDataColors, useTheme } from '@/contexts/theme';
import { fontFamily } from '@/theme';
import { Ionicons } from '@expo/vector-icons';
import { BottomTabNavigationOptions } from '@react-navigation/bottom-tabs';
import { Tabs } from "expo-router";
import { StyleSheet } from 'react-native';
import { EdgeInsets, useSafeAreaInsets } from 'react-native-safe-area-context';

export default function TabLayout() {

  const colors = useTheme()
  const insets = useSafeAreaInsets()

  return (
    <Tabs screenOptions={screenOptionsTabs(colors, insets)}>
      <Tabs.Screen
        name='index'
        options={{
          title: 'Inicio',
          tabBarIcon: ({ color, size }) => <Ionicons name='home' color={color} size={size} />
        }}
      />

      <Tabs.Screen
        name='practice'
        options={{
          title: 'Praticar',
          tabBarIcon: ({ color, size }) => <Ionicons name='game-controller' color={color} size={size} />
        }}
      />
    </Tabs>
  )
}

const styles = StyleSheet.create({
  tabBarContainer: {
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 0,
    minHeight: 100,
    width: '100%',
  },
  tabBarItemStyle: {
    paddingVertical: 10,
    gap: 10,
  },
  tabBarLabelStyle: {
    fontFamily: fontFamily.SEMI_BOLD,
    fontSize: 14,
    width: '100%',
    textAlign: 'center'
  }
})

const screenOptionsTabs = (colors: ThemeDataColors, insets: EdgeInsets) => {
  const options: BottomTabNavigationOptions = {
    headerShown: false,
    tabBarStyle: [
      styles.tabBarContainer,
      {
        backgroundColor: colors.background,
        paddingBottom: 10
      }],
    tabBarItemStyle: styles.tabBarItemStyle,
    tabBarActiveTintColor: colors.navigation.iconHighlight,
    tabBarInactiveTintColor: colors.navigation.iconDefault,
    tabBarLabelStyle: styles.tabBarLabelStyle
  }
  return options
}