import { AlternativeType } from "@/components/Alternative";
import { CardQuizz, Quizz as QuizzData, QuizzType } from "@/components/CardQuizz";
import { ProgressBar } from "@/components/ProgressBar";
import { Timer } from "@/components/Timer";
import { ThemeDataColors, useTheme } from "@/contexts/theme";
import { fontFamily } from "@/theme";
import { questions } from "@/utils/questions";
import { Ionicons } from "@expo/vector-icons";
import BottomSheet from '@gorhom/bottom-sheet';
import { LinearGradient } from "expo-linear-gradient";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Dimensions, FlatList, StyleSheet, TextStyle, TouchableOpacity, View, ViewStyle, ViewToken } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import BottomSheetCloseQuizz from "./_BottomSheetCloseQuizz";
import BottomSheetFinishQuizz from "./_BottomSheetFinishQuizz";

const { width } = Dimensions.get("window")

export type ResultQuizz = 'approved' | 'rejected'

type QuizzWithUserAnswer = QuizzData & {
  userAnswer?: string;
  result?: ResultQuizz;
}

const TIMER = 40 // 40 minutos
const TIMER_PROGRESS = TIMER * 60 // 40 minutos em segundos

export default function GeneralQuizz() {

  const questionListRef = useRef<FlatList<QuizzData>>(null)
  const bottomSheetFinishedRef = useRef<BottomSheet>(null);
  const bottomSheetExitRef = useRef<BottomSheet>(null);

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
  const [finished, setFinished] = useState(false)
  const [closed, setClosed] = useState(false)
  const [pause, setPause] = useState(false)

  const [progressTimer, setTimerProgress] = useState(0)


  const onViewableItemsChanged = useRef(({ viewableItems }: { viewableItems: ViewToken[] }) => {
    if (viewableItems.length > 0 && viewableItems[0].index !== null) {
      setCurrentQuestionIndex(viewableItems[0].index)
    }
  }).current

  const viewabilityConfig = useRef({
    itemVisiblePercentThreshold: 50
  }).current

  function handleCloseQuizz() {
    setClosed(true)
  }

  function approvedCloseQuizz() {
    setClosed(false)
    router.back()
  }

  function rejectedCloseQuizz() {
    setClosed(false)
    bottomSheetExitRef.current?.close()
  }

  function handleFinishQuizz() {
    sendResultQuizz()
  }

  function sendResultQuizz() {
    bottomSheetFinishedRef.current?.close()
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


  function goToNextQuestion() {

    const nextIndex = currentQuestionIndex + 1

    if (nextIndex < questions.length) {
      questionListRef.current?.scrollToIndex({
        index: nextIndex,
        animated: true,
        viewOffset: 10
      })
      setCurrentQuestionIndex(nextIndex)
    } else {
      setFinished(true)
    }
  }

  function markAlternativeQuestion(select: AlternativeType, index: number) {
    setData(previous => (
      previous.map((item, _index) => index === _index
        ? {
          ...item,
          userAnswer: select.key,
          result: select.key === item.responseCorrect ? 'approved' : 'rejected'
        }
        : item
      )))
  }

  function goToPreviousQuestion() {
    const previousIndex = currentQuestionIndex - 1

    questionListRef.current?.scrollToIndex({
      index: previousIndex,
      animated: true,
      viewOffset: 10
    })

    setCurrentQuestionIndex(previousIndex)
  }

  useEffect(() => {
    if (progressTimer >= 1 && pause === false) {
      setPause(true)
      setTimerProgress(1) // garante que fica exatamente 1
      return;
    }

    const interval = setInterval(() => {
      setTimerProgress(prev => {
        const newValue = prev + (1 / TIMER_PROGRESS)
        return newValue >= 1 ? 1 : newValue
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [progressTimer, pause])

  useEffect(() => {
    if (finished) {
      bottomSheetFinishedRef.current?.expand()
    }
  }, [finished])

  useEffect(() => {
    if (closed) {
      bottomSheetExitRef.current?.expand()
    }
  }, [closed])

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
            <ProgressBar value={progressTimer} />
          </View>
          <Timer
            initialMinutes={TIMER}
            isPaused={pause}
            onFinish={() => setFinished(true)}
          />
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
          {
            currentQuestionIndex > 0 ?
              <TouchableOpacity
                style={styles.buttonNavigationCards}
                activeOpacity={.7}
                onPress={goToPreviousQuestion}
              >
                <LinearGradient
                  colors={['#637ACB', '#4587D8']}
                  start={{ x: 0.2, y: 0.3 }}
                  end={{ x: 0.6, y: 0.2 }}
                  style={styles.buttonNavigationCards}
                >
                  <Ionicons name="arrow-back" size={24} color="#fafafa" />
                </LinearGradient>
              </TouchableOpacity>
              : <View style={{ width: 70, height: 70 }} />
          }

          <TouchableOpacity
            style={styles.buttonNavigationCards}
            activeOpacity={.7}
            onPress={goToNextQuestion}
          >
            <LinearGradient
              colors={['#637ACB', '#4587D8']}
              start={{ x: 0.2, y: 0.3 }}
              end={{ x: 0.6, y: 0.2 }}
              style={styles.buttonNavigationCards}
            >
              <Ionicons name="arrow-forward" size={24} color="#fafafa" />
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>

      {
        finished && (
          <BottomSheetFinishQuizz
            ref={bottomSheetFinishedRef}
            onClose={() => setFinished(false)}
            onFinish={handleFinishQuizz}
            totalQuestions={data.length}
            answeredQuestionsCount={data.filter(item => item.result).length}
          />
        )
      }

      {
        closed && (
          <BottomSheetCloseQuizz
            ref={bottomSheetExitRef}
            onCancel={rejectedCloseQuizz}
            onConfirm={approvedCloseQuizz}
          />
        )
      }
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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

})

const customHeaderStyle = (paddingTop: number, colors: ThemeDataColors) => {
  const customStyle: ViewStyle = {
    paddingTop,
    backgroundColor: colors.background
  }

  return customStyle
}

const customPreviousQuestionStyle = (color: ThemeDataColors) => {
  const customStyle: TextStyle = {
    color: color.primary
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