import { KanbanBoard } from '../KanbanBoard'
import { generateRoutine } from '../../data/quizData'

export default function KanbanBoardExample() {
  const mockAnswers = {
    "skin-type": ["combination"],
    "main-concerns": ["acne", "dullness"],
    "current-routine": ["basic"],
    "time-commitment": ["moderate"],
    "budget": ["moderate"],
    "climate": ["temperate"]
  }
  
  const { skinProfile, steps } = generateRoutine(mockAnswers)
  
  const mockRoutine = {
    id: "example-routine",
    skinProfile,
    steps,
    createdAt: new Date()
  }
  
  return (
    <KanbanBoard 
      routine={mockRoutine} 
      onReset={() => console.log('Reset clicked')} 
    />
  )
}