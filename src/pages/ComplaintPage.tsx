import { ComplaintForm } from "@/components/ComplaintForm";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowLeft, MessageSquare, GraduationCap } from "lucide-react";

const ComplaintPage = () => {
  return (
    <div className="min-h-screen bg-[image:var(--gradient-background)] relative overflow-hidden">
      {/* Animated background elements - responsive sizes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -right-20 sm:-top-40 sm:-right-40 w-40 h-40 sm:w-80 sm:h-80 bg-primary/10 rounded-full animate-float"></div>
        <div className="absolute -bottom-20 -left-20 sm:-bottom-40 sm:-left-40 w-40 h-40 sm:w-80 sm:h-80 bg-secondary/10 rounded-full animate-float" style={{animationDelay: '1s'}}></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8 relative">
        {/* Header with back button */}
        <div className="text-center mb-8 sm:mb-12 animate-fade-in">
          <div className="flex justify-center mb-6 sm:mb-8">
            <div className="p-4 sm:p-6 bg-[image:var(--gradient-card)] backdrop-blur-sm rounded-full shadow-[var(--shadow-primary)] animate-glow">
              <MessageSquare className="h-10 w-10 sm:h-12 sm:w-12 text-primary" />
            </div>
          </div>
          
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-[image:var(--gradient-primary)] bg-clip-text text-transparent mb-4 leading-tight">
            Submit Your Complaint
          </h1>
          <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold text-foreground mb-2 leading-tight">
            Aditya Degree College Rajahmundry
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-muted-foreground mb-6 sm:mb-8 max-w-2xl mx-auto px-4 leading-relaxed">
            Your feedback helps us improve. All complaints are handled confidentially and with care.
          </p>
          
          <Link to="/" className="inline-block mb-6 sm:mb-8">
            <Button 
              variant="outline" 
              className="border-primary/20 hover:bg-primary/5 hover:border-primary/40 transition-all duration-300 min-h-[44px] touch-manipulation"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>

        {/* Complaint Form */}
        <div className="max-w-2xl mx-auto animate-scale-in px-4">
          <ComplaintForm />
        </div>
      </div>
    </div>
  );
};

export default ComplaintPage;