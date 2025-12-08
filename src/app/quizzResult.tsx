import { Button } from "@/components/Button";
import { ThemeDataColors, useTheme } from "@/contexts/theme";
import { colors, fontFamily } from "@/theme";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams } from "expo-router";
import { BarbellIcon, CheersIcon } from 'phosphor-react-native';
import { StyleSheet, Text, TouchableOpacity, View, ViewStyle } from "react-native";
import { ResultQuizz } from "./generalQuizz";

type LocalSearchParamsType = {
  result: ResultQuizz;
  totalQuestions: string;
  media: string;
  totalCorrectQuestions: string;
}

export default function QuizzResult() {
  const {
    result,
    media,
    totalCorrectQuestions,
    totalQuestions
  } = useLocalSearchParams<LocalSearchParamsType>()

  const colors = useTheme()


  return (
    <View style={[styles.container, customContainerStyle(colors)]}>
      <View style={styles.card}>
        <LinearGradient
          colors={['#637ACB', '#4587D8']}
          start={{ x: 0.2, y: 0.3 }}
          end={{ x: 0.6, y: 0.2 }}
          style={styles.tag}
        >
          {
            result === 'rejected'
              ? <BarbellIcon size={40} color={colors.textLight} />
              : <CheersIcon size={40} color={colors.textLight} />
          }

        </LinearGradient>

        <View style={styles.wrapperTitle}>
          {
            result === 'rejected'
              ? <Text style={styles.message}>💪🏽 Continue tentando !</Text>
              : <Text style={styles.message}>👏🏽 Bom trabalho!</Text>
          }
          <Text style={styles.subMessage}>
            Você acertou {totalCorrectQuestions} de {totalQuestions} questões
          </Text>
        </View>

        <View style={styles.areaAnalitic}>
          <View style={styles.raw}>
            <Text style={styles.label}>Acertos</Text>
            <View style={[styles.highlight, { backgroundColor: colors.green_100 }]}>
              <Text style={[styles.label, { color: colors.green, fontFamily: fontFamily.BOLD }]}>
                {totalCorrectQuestions}/{totalQuestions}
              </Text>
            </View>
          </View>
          <View style={styles.raw}>
            <Text style={styles.label}>Precisão</Text>
            <View style={[styles.highlight, { backgroundColor: '#E8EDFF' }]}>
              <Text style={[styles.label, { color: '#627ACB' }]}>
                {media}%
              </Text>
            </View>
          </View>

          {
            result === 'rejected'
              ? <Text style={[styles.label, { fontSize: 12 }]}>
                Esse resultado resultaria em uma{' '}
                <Text style={{ fontFamily: fontFamily.BOLD }}>reprovação</Text>
                {' '}em sua graduação. Mas não desanime ✨
              </Text>
              : <Text style={[styles.label, { fontSize: 12 }]}>
                Esse resultado resultaria em uma{' '}
                <Text style={{ fontFamily: fontFamily.BOLD }}>aprovação</Text>
                {' '}em sua graduação. Você está indo muito bem! 🏆
              </Text>
          }
        </View>

        <View style={styles.areaButtons}>
          <Button title="Ver resultado" />
          <TouchableOpacity style={{ paddingVertical: 10 }}>
            <Text style={styles.previousButtonText}>
              Sair
            </Text>
          </TouchableOpacity>
        </View>

      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 30
  },
  card: {
    width: '100%',
    shadowColor: 'rgba(0,0,0,0.25)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 0,
    backgroundColor: colors.light.card_quiz,
    paddingHorizontal: 40,
    paddingVertical: 26,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 41
  },
  tag: {
    padding: 40,
    borderRadius: 999
  },
  wrapperTitle: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10
  },
  message: {
    fontFamily: fontFamily.MEDIUM,
    fontSize: 18,
    color: colors.light.text
  },
  subMessage: {
    fontFamily: fontFamily.MEDIUM,
    fontSize: 14,
    color: colors.light.gray
  },
  areaAnalitic: {
    width: '100%',
    backgroundColor: '#E2E8FF',
    paddingHorizontal: 20,
    paddingVertical: 25,
    borderRadius: 20,
    gap: 10
  },
  raw: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  highlight: {
    width: 50,
    paddingVertical: 4,
    alignItems: 'center',
    borderRadius: 25
  },
  label: {
    fontFamily: fontFamily.MEDIUM,
    fontSize: 14,
    color: colors.light.text,
    textAlign: 'center',
  },
  areaButtons: {
    width: '100%',
    gap: 5,
    alignItems: 'center'
  },
  previousButtonText: {
    fontFamily: fontFamily.MEDIUM,
    fontSize: 18,
    color: '#627ACB'
  }
})

const customContainerStyle = (color: ThemeDataColors) => {
  const customStyle: ViewStyle = {
    backgroundColor: color.section
  }

  return customStyle
}