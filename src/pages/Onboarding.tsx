import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Shield, TrendingDown, Trophy, ChevronRight } from "lucide-react";

const slides = [
  {
    icon: Shield,
    title: "Your glucose. Your control.",
    description: "Privacy-first CGM tracking powered by Midnight blockchain. Your data stays yours—always encrypted, always sovereign.",
  },
  {
    icon: TrendingDown,
    title: "Stay in your blue streak.",
    description: "Connect your Dexcom or Libre CGM and watch your glucose in real-time. Get calm, helpful insights—never harsh alerts.",
  },
  {
    icon: Trophy,
    title: "Earn $GLUCO rewards.",
    description: "Stable glucose = real rewards. Every day in range mints $GLUCO tokens you can redeem with partners.",
  },
];

export default function Onboarding() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      navigate("/dashboard");
    }
  };

  const CurrentIcon = slides[currentSlide].icon;

  return (
    <div className="min-h-screen flex flex-col items-center justify-between p-6 animate-fade-in">
      <div className="w-full max-w-md flex-1 flex flex-col items-center justify-center space-y-8">
        {/* Logo */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-primary tracking-tight">
            Gluc<span className="relative inline-block">
              o
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 24 24" fill="none">
                <path d="M4 12 Q 8 8, 12 12 T 20 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none" />
              </svg>
            </span>very
          </h1>
          <p className="text-sm text-muted-foreground text-center mt-2">Your blue streak starts here</p>
        </div>

        {/* Icon */}
        <div className="relative">
          <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full animate-pulse-glow"></div>
          <div className="relative glass-card rounded-3xl p-8">
            <CurrentIcon className="w-20 h-20 text-primary" strokeWidth={1.5} />
          </div>
        </div>

        {/* Content */}
        <div className="text-center space-y-4 animate-fade-in">
          <h2 className="text-3xl font-semibold text-foreground">
            {slides[currentSlide].title}
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed max-w-sm">
            {slides[currentSlide].description}
          </p>
        </div>

        {/* Dots */}
        <div className="flex gap-2">
          {slides.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentSlide ? "w-8 bg-primary" : "w-2 bg-muted"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Button */}
      <Button
        onClick={handleNext}
        size="lg"
        className="w-full max-w-md group"
      >
        {currentSlide < slides.length - 1 ? "Continue" : "Get Started"}
        <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </Button>
    </div>
  );
}
