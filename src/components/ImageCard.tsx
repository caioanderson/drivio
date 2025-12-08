// import image from '@/assets/image-1.png';
import { useTheme } from '@/contexts/theme';
import { fontFamily } from '@/theme';
import { ImageBackground, ImageStyle } from "expo-image";
import { LinearGradient } from 'expo-linear-gradient';
import { ImageSourcePropType, StyleSheet, Text, TextStyle, TouchableOpacity, TouchableOpacityProps, View, ViewStyle } from 'react-native';

interface ImageCardProps extends TouchableOpacityProps{
  image: ImageSourcePropType;
  isRecommend: boolean;
  title: string;
  totalQuestions: number;
}

export function ImageCard({ 
  image, 
  isRecommend = false,
  title,
  totalQuestions,
  ...rest
}: ImageCardProps) {

  const colors = useTheme();

  return (
    <TouchableOpacity style={styles.container} activeOpacity={.7} {...rest}>
      <ImageBackground 
        source={image} 
        imageStyle={styles.image}
        style={[customImageContainerStyle(isRecommend), styles.imageContainer]}
        contentFit='cover'
      >
        <LinearGradient 
          colors={['rgba(217, 217, 217, 0.2)', 'rgb(0, 0, 0, 0.45)']} 
          start={{ x: 1, y: 1 }}
          end={{ x: 0.5, y: 0.5 }}
          style={styles.backdrop}
        >
          <View style={styles.wrapper}>
            <View style={styles.content}>
              {
                isRecommend &&
                 <View style={[customTagStyle(colors.green).container, styles.tag]}>
                  <Text style={[customTagStyle(colors.textLight).text, styles.tagText]}>
                    Recomendação
                  </Text>
                </View> 
              }
              <Text style={[styles.title, { color: colors.textLight }]}>{title}</Text>
              <Text style={[styles.subtitle, { color: colors.textLight }]}>
                {totalQuestions} questões
              </Text>
            </View>

            {
              isRecommend &&
              <View style={styles.containerTagInit}>
                <View style={[customTagStyle(colors.background).container, styles.tagInit]}>
                  <Text style={[customTagStyle(colors.text).text, styles.tagInitText]}>
                    Iniciar quiz
                  </Text>
                </View>
              </View>
            }
          </View>
        </LinearGradient>
      </ImageBackground>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  imageContainer: {
    width: '100%',
    justifyContent: 'center',
  },
  image: {
    borderRadius: 20,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    padding: 20,
    flex: 1,
  },
  wrapper: {
  },
  content: {
    marginTop: 30,
    gap: 5,
  },
  title: {
    fontFamily: fontFamily.BOLD,
    fontSize: 24,
  },
  subtitle: {
    fontFamily: fontFamily.BOLD,
    fontSize: 14,
  },
  tag: {
    marginTop: -10,
    paddingVertical: 4,
    paddingHorizontal: 10,
    alignSelf: 'flex-start',
    borderRadius: 999,
    alignItems: 'center',
  },
  tagText: {
    fontFamily: fontFamily.SEMI_BOLD,
    fontSize: 12,
  },
  containerTagInit: {
    width: '100%',
    flexDirection: 'row', 
    justifyContent: 'flex-end'
  },
  tagInit: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 999,
    alignSelf: 'flex-start',
    marginTop: 12,
  },
  tagInitText: {
    fontFamily: fontFamily.REGULAR,
    fontSize: 14,
  },
});

const customImageContainerStyle = (isRecommend: boolean) => {
  const customStyle: ImageStyle = {
    aspectRatio: isRecommend ? 16 / 9 : 16 / 7
  }

  return customStyle
}

const customTagStyle = (color: string) => {
  const container: ViewStyle = {
    backgroundColor: color,
  };

  const text: TextStyle = {
    color: color,
  };

  return {
    container,
    text,
  };
};
