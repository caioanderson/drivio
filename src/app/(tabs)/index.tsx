import { useTheme } from "@/contexts/theme";
import { fontFamily } from "@/theme";
import { router } from 'expo-router';
import { FireIcon, SketchLogoIcon } from "phosphor-react-native";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function HomeScreen() {
  const colors = useTheme()
  const insets = useSafeAreaInsets()
  const paddingTop = insets.top + 24

  function navigateToPractice() {
    router.navigate('/practice')
  }

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container, { paddingTop, backgroundColor: colors.background }
      ]}
    >
      <View style={[styles.header]}>
        <View style={[styles.headerWrapper]}>
          <Text style={[styles.logo, { color: colors.text }]}>
            Drivio
          </Text>
          <View style={styles.headerWrapperCount}>
            <View style={styles.headerWrapperCountItem}>
              <FireIcon color={colors.orange} size={28} weight="fill" />
              <Text style={[styles.headerWrapperCountItemText, { color: colors.text }]}>
                1
              </Text>
            </View>
            <View style={styles.headerWrapperCountItem}>
              <SketchLogoIcon color={colors.red} size={28} weight="fill" />
              <Text style={[styles.headerWrapperCountItemText, { color: colors.text }]}>
                100
              </Text>
            </View>
          </View>
        </View>

        <Text style={[styles.subtitle, { color: colors.text }]}>
          Ajudando a conseguir sua CNH
        </Text>
        {/* 

        <ProgressCard
          title="Seu progresso atual"
          style={styles.containerCardProgress}
          itemLeft={{ title: 'Lições concluidas', value: '24/51' }}
          itemRight={{ title: 'Quizzes realizados', value: '12' }}
        />
         */}
      </View>

      <View style={[styles.main, { backgroundColor: colors.section }]}>
        {/*  
        <View style={styles.wrapperMain}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Acesso rápido
          </Text>
          <View style={styles.containerCards}>
            <QuickAccessCard
              backgroundColors={['#006FF9', '#2659E3']}
              icon='book'
              title="Fazer lição"
              subtitle="Comece sua jornada aqui"
              onPress={() => console.log('Go to Licao')}
            />
            <QuickAccessCard
              backgroundColors={['#EE5689', '#E35059']}
              icon='game-controller'
              title="Iniciar Quizz"
              subtitle="Teste seus conhecimentos"
              onPress={navigateToPractice}
            />
          </View>
        </View>
        */}
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  header: {
    gap: 5,
    paddingHorizontal: 12
  },
  headerWrapperCount: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15
  },
  headerWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12
  },
  headerWrapperCountItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10
  },
  headerWrapperCountItemText: {
    fontSize: 20,
    fontFamily: fontFamily.BOLD,
    marginTop: 5
  },
  logo: {
    paddingHorizontal: 8,
    fontFamily: fontFamily.LOGO,
    fontSize: 28
  },
  subtitle: {
    paddingHorizontal: 8,
    fontFamily: fontFamily.REGULAR,
    fontSize: 16
  },
  containerCardProgress: {
    marginTop: 34
  },
  container: {
    flex: 1,
  },
  wrapperMain: {
    paddingHorizontal: 15,
    paddingTop: 22,
    gap: 16
  },
  main: {
    marginTop: 10,
    flex: 1,
  },
  containerCards: {
    gap: 10
  },
  sectionTitle: {
    fontFamily: fontFamily.SEMI_BOLD,
    fontSize: 18,
  }
})