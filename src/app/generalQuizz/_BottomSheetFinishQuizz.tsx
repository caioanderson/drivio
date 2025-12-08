import { ThemeDataColors, useTheme } from "@/contexts/theme";
import { fontFamily } from "@/theme";
import BottomSheet, { BottomSheetView } from "@gorhom/bottom-sheet";
import { forwardRef } from "react";
import { StyleSheet, Text, TextStyle, TouchableOpacity, View } from "react-native";

type BottomSheetFinishQuizzProps = {
  onClose: () => void;
  onFinish: () => void;
  totalQuestions: number;
  answeredQuestionsCount: number;
}

const BottomSheetFinishQuizz = forwardRef<BottomSheet, BottomSheetFinishQuizzProps>(({ onClose, onFinish, totalQuestions, answeredQuestionsCount }, ref) => {
  const colors = useTheme()

  return (
    <View
      style={styles.container}>
      <BottomSheet
        snapPoints={[0.01, '35%']}
        ref={ref}
        enablePanDownToClose
        handleComponent={() =>
          <View style={styles.handle}>
            <View style={[styles.handleContent, { backgroundColor: colors.text }]} />
          </View>
        }
        onClose={onClose}
        index={2}
        backgroundStyle={{ backgroundColor: colors.section }}
      >
        <BottomSheetView style={styles.contentContainer}>
          <View style={styles.header}>
            <Text style={[styles.title, customTitleStyles(colors)]}>
              Finalizar Quizz ?
            </Text>
            <Text style={[styles.subtitle, customSubtileStyles(colors)]}>
              Você respondeu{' '}
              <Text style={styles.textHighlight}>
                {answeredQuestionsCount}
              </Text>{' '}
              de {totalQuestions} questões
            </Text>
          </View>
          <View style={styles.areaButtons}>
            <TouchableOpacity
              activeOpacity={.7}
              onPress={onClose}
              style={styles.containerContentButton}
            >
              <Text style={[styles.textCancelButton, customTextCancelButtonStyles(colors)]}>
                Cancelar
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={.7}
              onPress={onFinish}
              style={[styles.containerContentButton, { backgroundColor: colors.primary }]}
            >
              <Text style={styles.textFinishButton}>
                Finalizar
              </Text>
            </TouchableOpacity>
          </View>
        </BottomSheetView>
      </BottomSheet>
    </View >
  )
})

const styles = StyleSheet.create({
  handle: {
    height: 40,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  handleContent: {
    width: 30,
    height: 3,
    borderRadius: 2
  },
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  contentContainer: {
    paddingHorizontal: 20,
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 30
  },
  header: {
    alignItems: 'center',
    gap: 10
  },
  title: {
    fontFamily: fontFamily.MEDIUM,
    fontSize: 18,
  },
  subtitle: {
    fontFamily: fontFamily.REGULAR,
    fontSize: 16,
  },
  textHighlight: {
    fontFamily: fontFamily.BOLD,
    fontSize: 16,
  },
  areaButtons: {
    flexDirection: 'column',
    width: '100%',
    alignItems: 'center',
    gap: 10
  },
  containerContentButton: {
    paddingVertical: 14,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center'
  },
  textCancelButton: {
    fontFamily: fontFamily.BOLD,
    fontSize: 16,
  },
  textFinishButton: {
    fontFamily: fontFamily.BOLD,
    fontSize: 16,
    color: '#fafafa'
  }
})

const customTitleStyles = (color: ThemeDataColors) => {
  const customStyle: TextStyle = {
    color: color.text
  }

  return customStyle
}

const customSubtileStyles = (color: ThemeDataColors) => {
  const customStyle: TextStyle = {
    color: color.text
  }

  return customStyle
}

const customTextCancelButtonStyles = (color: ThemeDataColors) => {
  const customStyle: TextStyle = {
    color: color.text
  }

  return customStyle
}

export default BottomSheetFinishQuizz