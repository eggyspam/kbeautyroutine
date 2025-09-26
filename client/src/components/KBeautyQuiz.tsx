import { useState } from "react";
import { Hero } from "./Hero";
import { QuizCard } from "./QuizCard";
import { KanbanBoard } from "./KanbanBoard";
import { ThemeToggle } from "./ThemeToggle";
import { quizQuestions, generateRoutine } from "../data/quizData";
import { KBeautyRoutine } from "@shared/schema";

type AppState = 'hero' | 'quiz' | 'results';

export function KBeautyQuiz() {
  const [currentState, setCurrentState] = useState<AppState>('hero');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [routine, setRoutine] = useState<KBeautyRoutine | null>(null);

  const handleStartQuiz = () => {
    setCurrentState('quiz');
    setCurrentQuestionIndex(0);
    setAnswers({});
    console.log('Quiz started');
  };

  const handleAnswerChange = (questionId: string, selectedAnswers: string[]) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: selectedAnswers
    }));
    console.log('Answer updated:', { questionId, selectedAnswers });
  };

  const handleNext = () => {
    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      console.log('Next question:', currentQuestionIndex + 1);
    } else {
      // Generate routine and show results
      const { skinProfile, steps } = generateRoutine(answers);
      const newRoutine: KBeautyRoutine = {
        id: `routine-${Date.now()}`,
        skinProfile,
        steps,
        createdAt: new Date()
      };
      setRoutine(newRoutine);
      setCurrentState('results');
      console.log('Quiz completed, routine generated:', newRoutine);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
      console.log('Previous question:', currentQuestionIndex - 1);
    }
  };

  const handleReset = () => {
    setCurrentState('hero');
    setCurrentQuestionIndex(0);
    setAnswers({});
    setRoutine(null);
    console.log('Quiz reset');
  };

  const currentQuestion = quizQuestions[currentQuestionIndex];
  const currentAnswers = answers[currentQuestion?.id] || [];
  const canProceed = currentAnswers.length > 0;

  if (currentState === 'hero') {
    return (
      <div className="relative">
        <div className="absolute top-4 right-4 z-20">
          <ThemeToggle />
        </div>
        <Hero onStartQuiz={handleStartQuiz} />
      </div>
    );
  }

  if (currentState === 'quiz') {
    return (
      <div className="relative min-h-screen bg-background">
        <div className="absolute top-4 right-4 z-20">
          <ThemeToggle />
        </div>
        <QuizCard
          question={currentQuestion}
          currentQuestion={currentQuestionIndex}
          totalQuestions={quizQuestions.length}
          selectedAnswers={currentAnswers}
          onAnswerChange={(answers) => handleAnswerChange(currentQuestion.id, answers)}
          onNext={handleNext}
          onPrevious={handlePrevious}
          isFirstQuestion={currentQuestionIndex === 0}
          isLastQuestion={currentQuestionIndex === quizQuestions.length - 1}
          canProceed={canProceed}
        />
      </div>
    );
  }

  if (currentState === 'results' && routine) {
    return (
      <div className="relative">
        <div className="absolute top-4 right-4 z-20">
          <ThemeToggle />
        </div>
        <KanbanBoard routine={routine} onReset={handleReset} />
      </div>
    );
  }

  return null;
}