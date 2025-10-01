import { useState } from "react";
import Header from "@/components/Header";
import FadeInSection from "@/components/FadeInSection";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const Test = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const totalSteps = 5; // Placeholder for future questions

  const handleNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <>
      <Header visible={true} />
      <main className="min-h-screen flex flex-col items-center justify-center px-4 pt-20">
        <FadeInSection>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-foreground mb-16">
            Test
          </h1>
        </FadeInSection>

        <FadeInSection delay={200} className="w-full max-w-2xl">
          {/* Progress Indicators */}
          <div className="flex items-center justify-center gap-3 mb-12">
            {Array.from({ length: totalSteps }).map((_, index) => (
              <div
                key={index}
                className={`h-2 rounded-full transition-all duration-500 ${
                  index === currentStep
                    ? "w-12 bg-primary"
                    : index < currentStep
                    ? "w-8 bg-primary/60"
                    : "w-8 bg-muted"
                }`}
              />
            ))}
          </div>

          {/* Question Placeholder */}
          <div className="bg-card border border-border rounded-lg p-8 mb-8 min-h-[300px] flex items-center justify-center">
            <p className="text-2xl text-center text-muted-foreground">
              Question {currentStep + 1} placeholder
            </p>
          </div>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between gap-4">
            <Button
              variant="outline"
              size="lg"
              onClick={handleBack}
              disabled={currentStep === 0}
              className="gap-2"
            >
              <ChevronLeft size={20} />
              Back
            </Button>

            <span className="text-sm text-muted-foreground">
              {currentStep + 1} / {totalSteps}
            </span>

            <Button
              size="lg"
              onClick={handleNext}
              disabled={currentStep === totalSteps - 1}
              className="gap-2"
            >
              Next
              <ChevronRight size={20} />
            </Button>
          </div>
        </FadeInSection>
      </main>
    </>
  );
};

export default Test;
