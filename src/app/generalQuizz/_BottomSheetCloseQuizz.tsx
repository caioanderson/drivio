import { ThemeDataColors, useTheme } from "@/contexts/theme";
import { fontFamily } from "@/theme";
import BottomSheet, { BottomSheetView } from "@gorhom/bottom-sheet";
import { forwardRef } from "react";
import { StyleSheet, Text, TextStyle, TouchableOpacity, View } from "react-native";

type BottomSheetFinishQuizzProps = {
  onCancel: () => void;
  onConfirm: () => void;
}

const BottomSheetCloseQuizz = forwardRef<BottomSheet, BottomSheetFinishQuizzProps>(({ onCancel, onConfirm }, ref) => {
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
        onClose={onCancel}
        index={2}
        backgroundStyle={{ backgroundColor: colors.section }}
      >
        <BottomSheetView style={styles.contentContainer}>
          <View style={styles.header}>
            <Text style={[styles.title, customTitleStyles(colors)]}>
              Deseja realmente sair do quizz ?
            </Text>
          </View>
          <View style={styles.areaButtons}>
            <TouchableOpacity
              activeOpacity={.7}
              onPress={onCancel}
              style={styles.containerContentButton}
            >
              <Text style={[styles.textCancelButton, customTextCancelButtonStyles(colors)]}>
                Não
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={.7}
              onPress={onConfirm}
              style={[styles.containerContentButton, { backgroundColor: colors.primary }]}
            >
              <Text style={styles.textFinishButton}>
                Sim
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
    alignSelf: 'center'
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
    textDecorationLine: 'underline'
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

export default BottomSheetCloseQuizz