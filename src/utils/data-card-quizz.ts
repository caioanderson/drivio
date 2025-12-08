import generalImage from '@/assets/image-1.png'
import legislationImage from '@/assets/image-2.png'
import sinalizationImage from '@/assets/image-3.png'
import defenseImage from '@/assets/image-4.png'
import mecanicalImage from '@/assets/image-5.png'
import cidadanyImage from '@/assets/image-6.png'

export const dataCardQuizz = [
  {
    image: generalImage,
    isRecommend: true,
    type: 'general',
    title: 'Quizz simulado geral',
    totalQuestions: 40,
  },
  {
    image: legislationImage,
    isRecommend: false,
    type: 'legislation',
    title: 'Legislação',
    totalQuestions: 40,
  },
  {
    image: sinalizationImage,
    isRecommend: false,
    title: 'Sinalização',
    type: 'sinalization',
    totalQuestions: 40,
  },
  {
    image: defenseImage,
    isRecommend: false,
    title: 'Direção Defensiva',
    type: 'defensive driving',
    totalQuestions: 40,
  },
  {
    image: mecanicalImage,
    isRecommend: false,
    title: 'Mecânica Básica',
    type: 'mecanical',
    totalQuestions: 40,
  },
  {
    image: cidadanyImage,
    isRecommend: false,
    title: 'Cidadania e Meio Ambiente',
    type: 'citizenship',
    totalQuestions: 40,
  },

]