import { ThemeDataColors, useTheme } from "@/contexts/theme";
import { fontFamily } from "@/theme";
import { CheckCircleIcon, XCircleIcon } from "phosphor-react-native";
import { memo, useMemo } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
} from "react-native";

export type AlternativeType = {
  key: string;
  value: string;
};

interface AlternativeProps extends TouchableOpacityProps {
  selected?: boolean;
  data: AlternativeType;
  showResult: boolean;
  responseCorrect: string;
  userSelect?: string;
}

function AlternativeComponent({
  selected = false,
  showResult = false,
  data,
  responseCorrect,
  userSelect,
  ...rest
}: AlternativeProps) {
  const colors = useTheme();

  const userAnsweredCorrectly =
    showResult && selected && userSelect === responseCorrect;
  const alternativeCorrect =
    showResult && !selected && data.key === responseCorrect;
  const userAnsweredIncorrectly =
    showResult && selected && userSelect !== responseCorrect;

  const containerStyle = useMemo(() => {
    if (!showResult)
      return customContainerStyle(colors, selected).background;

    if (userAnsweredCorrectly)
      return custoContainerStyleWithResutCorrect(colors, true);

    if (userAnsweredIncorrectly)
      return custoContainerStyleWithResutIncorrect(colors, true);

    if (alternativeCorrect)
      return custoContainerStyleWithResutCorrect(colors, false);

    return customContainerStyle(colors, selected).background;
  }, [
    showResult,
    selected,
    userAnsweredCorrectly,
    userAnsweredIncorrectly,
    alternativeCorrect,
    colors,
  ]);

  const labelStyle = useMemo(() => {
    let baseStyle = customContainerStyle(colors, selected).label;

    if (showResult) {
      if (userAnsweredCorrectly || alternativeCorrect) {
        baseStyle = {
          ...baseStyle,
          color: colors.green,
          fontFamily: fontFamily.BOLD,
        };
      } else if (userAnsweredIncorrectly) {
        baseStyle = {
          ...baseStyle,
          color: colors.red,
          fontFamily: fontFamily.MEDIUM,
        };
      }
    }

    return [baseStyle, styles.label];
  }, [
    colors,
    selected,
    showResult,
    userAnsweredCorrectly,
    userAnsweredIncorrectly,
    alternativeCorrect,
  ]);

  return (
    <TouchableOpacity
      style={[styles.container, containerStyle]}
      activeOpacity={0.7}
      disabled={showResult}
      {...rest}
    >
      <Text style={labelStyle}>{data.value}</Text>

      {showResult && (
        <>
          {userAnsweredCorrectly && (
            <CheckCircleIcon size={20} color={colors.green} weight="bold" />
          )}

          {userAnsweredIncorrectly && (
            <XCircleIcon size={20} color={colors.red} weight="bold" />
          )}

          {!selected && alternativeCorrect && (
            <CheckCircleIcon size={20} color={colors.green} weight="bold" />
          )}
        </>
      )}
    </TouchableOpacity>
  );
}

export const Alternative = memo(AlternativeComponent);

const styles = StyleSheet.create({
  container: {
    width: "100%",
    borderWidth: 1,
    paddingVertical: 13,
    paddingHorizontal: 22,
    borderRadius: 8,
    justifyContent: "space-between",
    alignItems: "center",
    flexDirection: "row",
  },
  label: {
    fontSize: 14,
  },
});

const customContainerStyle = (color: ThemeDataColors, selected: boolean) => {
  return {
    background: {
      borderColor: selected ? color.primary : color.textLight,
      backgroundColor: selected ? color.background_select : "transparent",
    },
    label: {
      color: selected ? color.primary : color.textLight,
      fontFamily: selected ? fontFamily.BOLD : fontFamily.MEDIUM,
    },
  };
};

const custoContainerStyleWithResutCorrect = (
  color: ThemeDataColors,
  selected: boolean
) => ({
  borderColor: color.green,
  backgroundColor: selected ? color.green_100 : "transparent",
});

const custoContainerStyleWithResutIncorrect = (
  color: ThemeDataColors,
  selected: boolean
) => ({
  borderColor: color.red,
  backgroundColor: selected ? color.red_100 : "transparent",
});
