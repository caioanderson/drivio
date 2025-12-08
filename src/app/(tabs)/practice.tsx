import { ImageCard } from '@/components/ImageCard';
import { ThemeDataColors, useTheme } from '@/contexts/theme';
import { fontFamily } from "@/theme";
import { dataCardQuizz } from '@/utils/data-card-quizz';
import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View, ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function PracticeScreen() {

  const colors = useTheme()

  const insets = useSafeAreaInsets()
  const paddingTop = insets.top + 24

  function navigateToQuizz(card: typeof dataCardQuizz[0]) {
    if (card.type === 'general') {
      router.navigate({
        pathname: '/generalQuizz',
        params: {
          quizzType: card.type,
          totalQuestions: String(card.totalQuestions)
        }
      })

      return
    }
    router.navigate({
      pathname: '/quizz',
      params: {
        quizzType: card.type,
        totalQuestions: String(card.totalQuestions)
      }
    })
  }

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
    >
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={[styleHeader(paddingTop, colors), styles.header]}>
          <Text style={[styles.title, { color: colors.text }]}>
            Pratique seus conhecimentos
          </Text>
          <Text style={[styles.subtitle, { color: colors.text }]}>
            Escolha um quizz e teste o que aprendeu até aqui
          </Text>
        </View>
      </View>

      <View style={[styleSection(colors), styles.section]}>
        {
          dataCardQuizz.map((card, index) => (
            <ImageCard
              key={index}
              image={card.image}
              isRecommend={card.isRecommend}
              totalQuestions={card.totalQuestions}
              title={card.title}
              onPress={() => navigateToQuizz(card)}
            />
          ))
        }
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 18,
    gap: 15,
    paddingBottom: 36
  },
  title: {
    fontFamily: fontFamily.SEMI_BOLD,
    fontSize: 26,
  },
  subtitle: {
    fontFamily: fontFamily.REGULAR,
    fontSize: 18
  },
  section: {
    flex: 1,
    paddingTop: 20,
    paddingBottom: 100,
    paddingHorizontal: 15,
    gap: 10,
  }
})

const styleHeader = (paddingTop: number, colors: ThemeDataColors) => {
  const customStyles: ViewStyle = {
    paddingTop,
    backgroundColor: colors.background,
  }
  return customStyles
}

const styleSection = (colors: ThemeDataColors) => {
  const customStyles: ViewStyle = {
    backgroundColor: colors.section
  }

  return customStyles
}