import { Button } from "@/components/ui/button";
import { Sparkles, Heart, Zap } from "lucide-react";
import heroImage from "@assets/generated_images/K-beauty_spa_skincare_setup_f61604c6.png";

interface HeroProps {
  onStartQuiz: () => void;
}

export function Hero({ onStartQuiz }: HeroProps) {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Dark Wash */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/60" />
      </div>
      
      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <div className="flex items-center justify-center gap-2 mb-6">
          <Sparkles className="h-8 w-8 text-primary" />
          <h1 className="text-5xl md:text-7xl font-serif font-bold">
            K-Beauty Quiz
          </h1>
        </div>
        
        <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl mx-auto leading-relaxed">
          Discover your perfect 10-step Korean skincare routine tailored to your unique skin needs and lifestyle
        </p>
        
        <div className="flex flex-wrap gap-4 justify-center items-center mb-10">
          <div className="flex items-center gap-2 text-white/80">
            <Heart className="h-5 w-5 text-primary" />
            <span>Personalized for you</span>
          </div>
          <div className="flex items-center gap-2 text-white/80">
            <Zap className="h-5 w-5 text-primary" />
            <span>Expert recommendations</span>
          </div>
          <div className="flex items-center gap-2 text-white/80">
            <Sparkles className="h-5 w-5 text-primary" />
            <span>K-beauty focused</span>
          </div>
        </div>
        
        <Button 
          size="lg" 
          onClick={onStartQuiz}
          data-testid="button-start-quiz"
          className="text-lg px-8 py-6 h-auto bg-primary hover:bg-primary/90 text-primary-foreground border border-primary-border"
        >
          Start Your Beauty Journey
        </Button>
        
        <p className="mt-6 text-sm text-white/70">
          Takes 3-5 minutes • Get instant results
        </p>
      </div>
    </div>
  );
}