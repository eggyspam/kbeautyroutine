import { useState } from 'react'
import { QuizCard } from '../QuizCard'
import { quizQuestions } from '../../data/quizData'

export default function QuizCardExample() {
  const [selectedAnswers, setSelectedAnswers] = useState<string[]>([])
  
  return (
    <QuizCard
      question={quizQuestions[0]}
      currentQuestion={0}
      totalQuestions={6}
      selectedAnswers={selectedAnswers}
      onAnswerChange={setSelectedAnswers}
      onNext={() => console.log('Next clicked')}
      onPrevious={() => console.log('Previous clicked')}
      isFirstQuestion={true}
      isLastQuestion={false}
      canProceed={selectedAnswers.length > 0}
    />
  )
}