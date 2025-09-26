import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Draggable } from "@hello-pangea/dnd";
import { GripVertical, Clock, Sun, Moon, Calendar } from "lucide-react";
import { RoutineStep as RoutineStepType } from "@shared/schema";

interface RoutineStepProps {
  step: RoutineStepType;
  index: number;
  isDragging?: boolean;
}

export function RoutineStep({ step, index, isDragging }: RoutineStepProps) {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'morning': return <Sun className="h-4 w-4" />;
      case 'evening': return <Moon className="h-4 w-4" />;
      case 'weekly': return <Calendar className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'morning': return 'bg-accent text-accent-foreground';
      case 'evening': return 'bg-primary text-primary-foreground';
      case 'weekly': return 'bg-muted text-muted-foreground';
      default: return 'bg-secondary text-secondary-foreground';
    }
  };

  return (
    <Draggable draggableId={step.id} index={index}>
      {(provided, snapshot) => (
        <Card
          ref={provided.innerRef}
          {...provided.draggableProps}
          className={`transition-all duration-200 ${
            snapshot.isDragging ? 'shadow-lg scale-105 rotate-1' : 'hover-elevate'
          }`}
          data-testid={`card-step-${step.id}`}
        >
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Badge 
                    className={`${getCategoryColor(step.category)} flex items-center gap-1`}
                    data-testid={`badge-category-${step.category}`}
                  >
                    {getCategoryIcon(step.category)}
                    {step.category}
                  </Badge>
                  <span className="text-sm text-muted-foreground">Step {step.order}</span>
                </div>
                <CardTitle className="text-lg leading-tight" data-testid={`text-step-name-${step.id}`}>
                  {step.name}
                </CardTitle>
              </div>
              <div
                {...provided.dragHandleProps}
                className="p-1 rounded hover-elevate cursor-grab active:cursor-grabbing"
                data-testid={`handle-drag-${step.id}`}
              >
                <GripVertical className="h-5 w-5 text-muted-foreground" />
              </div>
            </div>
          </CardHeader>
          
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground leading-relaxed">
              {step.description}
            </p>
            
            {step.products.length > 0 && (
              <div className="space-y-3">
                <h4 className="font-medium text-sm">Recommended Products:</h4>
                {step.products.slice(0, 2).map((product) => (
                  <div key={product.id} className="p-3 bg-muted rounded-lg">
                    <div className="flex justify-between items-start gap-2 mb-1">
                      <h5 className="font-medium text-sm" data-testid={`text-product-${product.id}`}>
                        {product.name}
                      </h5>
                      {product.price && (
                        <span className="text-sm text-muted-foreground">{product.price}</span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground mb-2">{product.brand}</p>
                    <p className="text-xs text-muted-foreground">{product.why}</p>
                  </div>
                ))}
                {step.products.length > 2 && (
                  <Button variant="ghost" size="sm" className="w-full">
                    View {step.products.length - 2} more products
                  </Button>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </Draggable>
  );
}