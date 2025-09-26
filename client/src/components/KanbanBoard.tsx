import { useState } from "react";
import { DragDropContext, Droppable, DropResult } from "@hello-pangea/dnd";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { RotateCcw, Download, Share2 } from "lucide-react";
import { RoutineStep as RoutineStepType, KBeautyRoutine } from "@shared/schema";
import { RoutineStep } from "./RoutineStep";

interface KanbanBoardProps {
  routine: KBeautyRoutine;
  onReset?: () => void;
}

interface ColumnType {
  id: string;
  title: string;
  steps: RoutineStepType[];
}

export function KanbanBoard({ routine, onReset }: KanbanBoardProps) {
  const [columns, setColumns] = useState<ColumnType[]>(() => {
    const morningSteps = routine.steps.filter(step => step.category === 'morning');
    const eveningSteps = routine.steps.filter(step => step.category === 'evening');
    const weeklySteps = routine.steps.filter(step => step.category === 'weekly');
    
    return [
      { id: 'morning', title: 'Morning Routine', steps: morningSteps },
      { id: 'evening', title: 'Evening Routine', steps: eveningSteps },
      { id: 'weekly', title: 'Weekly Care', steps: weeklySteps }
    ];
  });

  const handleDragEnd = (result: DropResult) => {
    const { source, destination } = result;
    
    if (!destination) return;
    
    if (source.droppableId === destination.droppableId && source.index === destination.index) {
      return;
    }

    const newColumns = [...columns];
    const sourceColumn = newColumns.find(col => col.id === source.droppableId);
    const destColumn = newColumns.find(col => col.id === destination.droppableId);
    
    if (!sourceColumn || !destColumn) return;

    const [movedStep] = sourceColumn.steps.splice(source.index, 1);
    
    // Update step category when moving between columns
    if (source.droppableId !== destination.droppableId) {
      movedStep.category = destination.droppableId as 'morning' | 'evening' | 'weekly';
    }
    
    destColumn.steps.splice(destination.index, 0, movedStep);
    
    // Update order numbers
    destColumn.steps.forEach((step, index) => {
      step.order = index + 1;
    });
    
    setColumns(newColumns);
    console.log('Routine updated:', newColumns);
  };

  const getTotalSteps = () => {
    return columns.reduce((total, column) => total + column.steps.length, 0);
  };

  const handleExport = () => {
    console.log('Export routine triggered');
    // TODO: Implement actual export functionality
  };

  const handleShare = () => {
    console.log('Share routine triggered');
    // TODO: Implement actual share functionality
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-serif font-bold mb-4" data-testid="text-routine-title">
            Your Personalized K-Beauty Routine
          </h1>
          <div className="flex flex-wrap gap-4 justify-center items-center mb-6">
            <Badge variant="secondary" className="flex items-center gap-2">
              Skin Type: {routine.skinProfile.skinType}
            </Badge>
            <Badge variant="outline">
              {getTotalSteps()} steps total
            </Badge>
            <Badge variant="outline">
              {routine.skinProfile.concerns.length} concerns addressed
            </Badge>
          </div>
          
          <div className="flex gap-2 justify-center">
            <Button 
              variant="outline" 
              onClick={onReset}
              data-testid="button-retake-quiz"
              className="flex items-center gap-2"
            >
              <RotateCcw className="h-4 w-4" />
              Retake Quiz
            </Button>
            <Button 
              variant="outline" 
              onClick={handleExport}
              data-testid="button-export"
              className="flex items-center gap-2"
            >
              <Download className="h-4 w-4" />
              Export
            </Button>
            <Button 
              variant="outline" 
              onClick={handleShare}
              data-testid="button-share"
              className="flex items-center gap-2"
            >
              <Share2 className="h-4 w-4" />
              Share
            </Button>
          </div>
        </div>

        {/* Kanban Board */}
        <DragDropContext onDragEnd={handleDragEnd}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {columns.map((column) => (
              <div key={column.id} className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span data-testid={`text-column-${column.id}`}>{column.title}</span>
                      <Badge variant="secondary">{column.steps.length}</Badge>
                    </CardTitle>
                  </CardHeader>
                  
                  <CardContent>
                    <Droppable droppableId={column.id}>
                      {(provided, snapshot) => (
                        <div
                          {...provided.droppableProps}
                          ref={provided.innerRef}
                          className={`space-y-4 min-h-[200px] p-2 rounded-lg transition-colors ${
                            snapshot.isDraggingOver ? 'bg-muted/50' : ''
                          }`}
                          data-testid={`droppable-${column.id}`}
                        >
                          {column.steps.map((step, index) => (
                            <RoutineStep
                              key={step.id}
                              step={step}
                              index={index}
                            />
                          ))}
                          {provided.placeholder}
                          {column.steps.length === 0 && (
                            <div className="text-center py-8 text-muted-foreground">
                              <p>Drop steps here</p>
                            </div>
                          )}
                        </div>
                      )}
                    </Droppable>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </DragDropContext>

        {/* Tips */}
        <div className="mt-12 text-center">
          <Card className="max-w-2xl mx-auto">
            <CardContent className="p-6">
              <h3 className="font-semibold mb-3">💡 Pro Tips</h3>
              <ul className="text-sm text-muted-foreground space-y-2 text-left">
                <li>• Drag and drop steps between morning, evening, and weekly routines</li>
                <li>• Start with 3-5 steps if you're new to K-beauty</li>
                <li>• Always patch test new products on your inner arm first</li>
                <li>• Introduce new products one at a time, waiting 1-2 weeks between additions</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}