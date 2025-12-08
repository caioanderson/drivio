import { AlternativeType } from "@/components/Alternative";
import { Button } from "@/components/Button";
import { CardQuizz, Quizz as QuizzData, QuizzType } from "@/components/CardQuizz";
import { ProgressBar } from "@/components/ProgressBar";
import { ThemeDataColors, useTheme } from "@/contexts/theme";
import { fontFamily } from "@/theme";
import { questions } from "@/utils/questions";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Dimensions, FlatList, StyleSheet, Text, TextStyle, TouchableOpacity, View, ViewStyle, ViewToken } from "react-native";
import Animated, { SlideInDown, SlideOutDown } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const { width } = Dimensions.get("window")

export type ResultQuizz = 'approved' | 'rejected'

type QuizzWithUserAnswer = QuizzData & {
  userAnswer?: string;
  result?: ResultQuizz;
}

export default function Quizz() {

  const questionListRef = useRef<FlatList<QuizzData>>(null)

  const { quizzType, totalQuestions } = useLocalSearchParams<{
    quizzType: QuizzType,
    totalQuestions: string
  }>()

  const insets = useSafeAreaInsets()
  const paddingTop = insets.top + 30
  const paddingBottom = insets.bottom + 20
  const colors = useTheme()

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)

  const [data, setData] = useState<QuizzWithUserAnswer[]>(questions)
  const [loading, setLoading] = useState(false)
  const [showViewResult, setShowViewResult] = useState(false)
  const [viewedQuestionIds, setViewedQuestionIds] = useState<string[]>([]);

  const onViewableItemsChanged = useRef(({ viewableItems }: { viewableItems: ViewToken[] }) => {
    if (viewableItems.length > 0 && viewableItems[0].index !== null) {
      setCurrentQuestionIndex(viewableItems[0].index)
    }

  }).current

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 50
  }).current

  function handleCloseQuizz() {
    router.back()
  }

  function sendResultQuizz() {
    const totalQuestions = data.length
    const totalCorrectQuestions = data.filter(question => question.result === 'approved').length
    const media = totalCorrectQuestions * 100 / Number(totalQuestions)
    let result: ResultQuizz
    if (media >= 70) {
      result = 'approved'
    } else {
      result = 'rejected'
    }
    router.navigate({
      pathname: '/quizzResult',
      params: {
        result,
        totalQuestions: String(totalQuestions),
        media: String(media),
        totalCorrectQuestions: String(totalCorrectQuestions)
      }
    })
  }

  function answerQuestion(question: QuizzWithUserAnswer) {
    if (currentQuestionIndex === data.length - 1) {
      sendResultQuizz()
      return
    }

    if (question.result) {
      goToNextQuestion()
      return
    }

    const { userAnswer, responseCorrect } = question
    if (userAnswer === responseCorrect) {
      setData(previous => (
        previous.map((item, _index) => _index === currentQuestionIndex
          ? {
            ...item,
            result: 'approved',
          }
          : item
        )
      ))
    } else {
      setData(previous => (
        previous.map((item, _index) => _index === currentQuestionIndex
          ? {
            ...item,
            result: 'rejected'
          }
          : item
        )
      ))
    }

    setShowViewResult(true)
  }


  function goToNextQuestion() {

    setViewedQuestionIds((prevIds) => {
      if (prevIds.includes(String(currentQuestionIndex))) {
        return prevIds
      }
      return [...prevIds, String(currentQuestionIndex)]
    })
    setShowViewResult(false)
    const nextIndex = currentQuestionIndex + 1

    if (nextIndex < questions.length) {
      questionListRef.current?.scrollToIndex({
        index: nextIndex,
        animated: true,
        viewOffset: 10
      })
      setCurrentQuestionIndex(nextIndex)
    }


  }

  function markAlternativeQuestion(select: AlternativeType, index: number) {
    setData(previous => (
      previous.map((item, _index) => index === _index
        ? {
          ...item,
          userAnswer: select.key,
        }
        : item
      )))
  }

  useEffect(() => {
    if (data[currentQuestionIndex].result) {
      setShowViewResult(false)
    }
  }, [currentQuestionIndex])

  return (
    <View style={[styles.container, { backgroundColor: colors.section }]}>
      <View
        style={[styles.header, customHeaderStyle(paddingTop, colors)]}>
        <View style={styles.navigation}>
          <TouchableOpacity
            onPress={handleCloseQuizz}
            activeOpacity={.7}>
            <Ionicons name='close' size={34} color={colors.text} />
          </TouchableOpacity>
          <View style={{ flex: 1 }}>
            <ProgressBar value={(currentQuestionIndex + 1) / questions.length} />
          </View>
        </View>
      </View>
      <View style={[styles.section, customSectionHeader(colors)]}>
        <FlatList
          ref={questionListRef}
          data={data}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={{ paddingHorizontal: 10 }}
          renderItem={({ item, index }) =>
            <View style={[{ width: width - 40 }, styles.cardQuizzContainer]}>
              <CardQuizz
                data={item}
                numberQuestion={index + 1}
                resultSelected={(select) => markAlternativeQuestion(select, index)}
                quizzType={quizzType}
                showResult={item.result ? true : false}
                totalQuestions={Number(totalQuestions)}
              />
            </View>
          }
          horizontal
          pagingEnabled
          snapToAlignment="center"
          decelerationRate="fast"
          showsHorizontalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={{ width: 20 }} />
          }
          onViewableItemsChanged={onViewableItemsChanged}
          viewabilityConfig={viewabilityConfig}
        />

        <View style={[styles.containerButton, { paddingBottom }]}>
          <Button
            title="Continue"
            onPress={() => answerQuestion(data[currentQuestionIndex])}
            disabled={
              data[currentQuestionIndex].userAnswer === undefined
            }
            style={{
              borderRadius: 999
            }}
            secondary={data[currentQuestionIndex].result !== undefined}
          />
        </View>

        {
          showViewResult && !viewedQuestionIds.includes(String(currentQuestionIndex)) &&
          <Animated.View
            entering={SlideInDown}
            exiting={SlideOutDown}
            style={[
              styles.sectionResult,
              { paddingBottom },
              customSectionResult(colors, data[currentQuestionIndex].result)
            ]}
          >
            <Text style={styles.labelResult}>
              {
                data[currentQuestionIndex].result === 'approved'
                  ? 'Correto! 🍾'
                  : 'Incorreto! 🥲'
              }
            </Text>

            <View style={{ width: '100%' }}>
              <Button
                backgroundColors={
                  data[currentQuestionIndex].result === 'approved'
                    ? [colors.green, colors.green]
                    : [colors.red, colors.red]
                }
                title="Continuar"
                onPress={goToNextQuestion}
                style={{ borderRadius: 999 }}
              />
            </View>
          </Animated.View>
        }
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative'
  },
  header: {
    padding: 25,
    width: '100%',
  },
  navigation: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  previousButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15
  },
  previousQuestion: {
    fontFamily: fontFamily.MEDIUM,
    fontSize: 16
  },
  cardQuizzContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 10,
    marginVertical: 10
  },
  section: {
    flex: 1,
    alignItems: 'center',
  },
  containerButton: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 30
  },
  timer: {
    marginTop: 3,
    fontFamily: fontFamily.BOLD,
    fontSize: 20
  },
  buttonNavigationCards: {
    borderRadius: 20,
    width: 70,
    height: 70,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gradientContainer: {
    width: '100%',
    borderRadius: 10,
    alignItems: 'center',
    paddingVertical: 20
  },
  sectionResult: {
    width: '100%',
    height: '30%',
    paddingHorizontal: 10,
    paddingTop: 30,
    position: 'absolute',
    bottom: 0,
    left: 0,
    justifyContent: 'flex-end',
    gap: 15
  },
  labelResult: {
    fontFamily: fontFamily.SEMI_BOLD,
    fontSize: 20,
    paddingHorizontal: 30,
    color: '#252422'
  }
})

const customHeaderStyle = (paddingTop: number, colors: ThemeDataColors) => {
  const customStyle: ViewStyle = {
    paddingTop,
    backgroundColor: colors.background
  }

  return customStyle
}

const customSectionHeader = (colors: ThemeDataColors) => {
  const customStyle: ViewStyle = {
    backgroundColor: colors.section,
  }

  return customStyle
}

const customTimerStyle = (colors: ThemeDataColors) => {
  const customStyle: TextStyle = {
    color: colors.text
  }
  return customStyle
}

const customSectionResult = (colors: ThemeDataColors, result: string | undefined) => {
  const customStyle: ViewStyle = {
    backgroundColor: result && result === 'approved' ? colors.green_100 : colors.red_100,
  }

  return customStyle
}