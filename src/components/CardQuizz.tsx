import { ThemeDataColors, useTheme } from "@/contexts/theme"
import { colors, fontFamily } from "@/theme"
import { Image } from "expo-image"
import { useEffect, useState } from "react"
import { StyleSheet, Text, TextStyle, View, ViewStyle } from "react-native"
import { Alternative, AlternativeType } from "./Alternative"

export type QuizzType = 'general' | 'especific'

export type Quizz = {
  id: string;
  question: string;
  alternatives: AlternativeType[];
  image?: any;
  responseCorrect: string;
  result?: string;
}

interface CardQuizzProps {
  data: Quizz;
  numberQuestion: number;
  resultSelected: (result: AlternativeType) => void;
  quizzType: QuizzType;
  showResult?: boolean;
  totalQuestions: number
}

export function CardQuizz({ data, numberQuestion, resultSelected, quizzType, showResult = false, totalQuestions }: CardQuizzProps) {

  const [alternativeSelected, setAlternativeSelected] = useState<AlternativeType>()

  const colors = useTheme()

  useEffect(() => {
    if (alternativeSelected) {
      resultSelected(alternativeSelected)
    }
  }, [alternativeSelected])

  return (
    <View style={[styles.container, customContainerStyle(colors)]}>
      <View style={styles.wrapperQuestion}>
        <Text style={[styles.countText, customCountTextStyle(colors)]}>
          Questão{' '}
          <Text style={{ fontFamily: fontFamily.BOLD }}>{numberQuestion}</Text>
          {' '}de {totalQuestions}
        </Text>
        <Text style={[styles.question, customCountTextStyle(colors)]}>
          {data.question}
        </Text>
        {
          data.image &&
          <View style={styles.contentImage}>
            <View style={styles.cardImage}>
              <Image source={data.image} style={{ width: 100, height: 100 }} />
            </View>
          </View>
        }
      </View>

      <View style={styles.wrapperAlternatives}>
        {
          data.alternatives.length > 0
          && data.alternatives.map((alternative, index) => (
            <Alternative
              key={index}
              data={alternative}
              onPress={() => setAlternativeSelected(alternative)}
              selected={alternativeSelected?.key === alternative.key}
              showResult={showResult}
              userSelect={alternativeSelected?.key}
              responseCorrect={data.responseCorrect}
            />
          ))
        }
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    padding: 33,
    width: '100%',
    borderRadius: 20,
    elevation: 1,
    shadowColor: 'rgba(0,0,0,0.25)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 0,
    gap: 28
  },
  wrapperQuestion: {
    gap: 18,
  },
  contentImage: {
    alignItems: 'center',
  },
  cardImage: {
    backgroundColor: colors.light.background,
    justifyContent: 'center',
    padding: 12,
    borderRadius: 5,
    elevation: 1,
    shadowColor: '#373737',
    shadowOffset: { width: 3, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 0.5,
  },
  countText: {
    fontFamily: fontFamily.MEDIUM,
    fontSize: 12,
    opacity: 0.7,
  },
  question: {
    fontFamily: fontFamily.MEDIUM,
    fontSize: 14
  },
  wrapperAlternatives: {
    gap: 10,
  }
})

const customContainerStyle = (color: ThemeDataColors) => {
  const customStyle: ViewStyle = {
    backgroundColor: color.card_quiz
  }

  return customStyle
}

const customCountTextStyle = (color: ThemeDataColors) => {
  const customStyle: TextStyle = {
    color: color.text
  }

  return customStyle
}