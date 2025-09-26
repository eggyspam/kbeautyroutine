import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { QuizQuestion } from "@shared/schema";

interface QuizCardProps {
  question: QuizQuestion;
  currentQuestion: number;
  totalQuestions: number;
  selectedAnswers: string[];
  onAnswerChange: (answers: string[]) => void;
  onNext: () => void;
  onPrevious: () => void;
  isFirstQuestion: boolean;
  isLastQuestion: boolean;
  canProceed: boolean;
}

export function QuizCard({
  question,
  currentQuestion,
  totalQuestions,
  selectedAnswers,
  onAnswerChange,
  onNext,
  onPrevious,
  isFirstQuestion,
  isLastQuestion,
  canProceed
}: QuizCardProps) {
  const progress = ((currentQuestion + 1) / totalQuestions) * 100;

  const handleSingleChoice = (value: string) => {
    onAnswerChange([value]);
  };

  const handleMultipleChoice = (value: string, checked: boolean) => {
    if (checked) {
      onAnswerChange([...selectedAnswers, value]);
    } else {
      onAnswerChange(selectedAnswers.filter(answer => answer !== value));
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="space-y-4">
          <div className="flex justify-between items-center text-sm text-muted-foreground">
            <span>Question {currentQuestion + 1} of {totalQuestions}</span>
            <span>{Math.round(progress)}% complete</span>
          </div>
          <Progress value={progress} className="h-2" data-testid="progress-quiz" />
          <h2 className="text-2xl font-serif font-semibold leading-relaxed" data-testid="text-question">
            {question.question}
          </h2>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {question.type === 'single' ? (
            <RadioGroup 
              value={selectedAnswers[0] || ''} 
              onValueChange={handleSingleChoice}
              className="space-y-3"
            >
              {question.options.map((option) => (
                <div key={option.value} className="flex items-center space-x-3 p-3 rounded-lg hover-elevate">
                  <RadioGroupItem 
                    value={option.value} 
                    id={option.value}
                    data-testid={`radio-${option.value}`}
                  />
                  <Label 
                    htmlFor={option.value} 
                    className="flex-1 cursor-pointer text-base leading-relaxed"
                  >
                    {option.label}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          ) : (
            <div className="space-y-3">
              {question.options.map((option) => (
                <div key={option.value} className="flex items-center space-x-3 p-3 rounded-lg hover-elevate">
                  <Checkbox
                    id={option.value}
                    checked={selectedAnswers.includes(option.value)}
                    onCheckedChange={(checked) => handleMultipleChoice(option.value, checked as boolean)}
                    data-testid={`checkbox-${option.value}`}
                  />
                  <Label 
                    htmlFor={option.value} 
                    className="flex-1 cursor-pointer text-base leading-relaxed"
                  >
                    {option.label}
                  </Label>
                </div>
              ))}
            </div>
          )}
        </CardContent>
        
        <CardFooter className="flex justify-between gap-4">
          <Button
            variant="outline"
            onClick={onPrevious}
            disabled={isFirstQuestion}
            data-testid="button-previous"
            className="flex items-center gap-2"
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </Button>
          
          <Button
            onClick={onNext}
            disabled={!canProceed}
            data-testid="button-next"
            className="flex items-center gap-2"
          >
            {isLastQuestion ? 'Get My Routine' : 'Next'}
            <ChevronRight className="h-4 w-4" />
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}