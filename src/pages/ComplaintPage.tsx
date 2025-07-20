import { ComplaintForm } from "@/components/ComplaintForm";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowLeft, MessageSquare, GraduationCap } from "lucide-react";

const ComplaintPage = () => {
  return (
    <div className="min-h-screen bg-[image:var(--gradient-background)] relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary/10 rounded-full animate-float" style={{animationDelay: '1s'}}></div>
      </div>

      <div className="container mx-auto px-4 py-8 relative">
        {/* Header with back button */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="flex justify-center mb-8">
            <div className="p-6 bg-[image:var(--gradient-card)] backdrop-blur-sm rounded-full shadow-[var(--shadow-primary)] animate-glow">
              <MessageSquare className="h-12 w-12 text-primary" />
            </div>
          </div>
          
          <h1 className="text-4xl font-bold bg-[image:var(--gradient-primary)] bg-clip-text text-transparent mb-4">
            Submit Your Complaint
          </h1>
          <h2 className="text-2xl font-semibold text-foreground mb-2">
            Aditya Degree College Rajahmundry
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Your feedback helps us improve. All complaints are handled confidentially and with care.
          </p>
          
          <Link to="/">
            <Button 
              variant="outline" 
              className="mb-8 border-primary/20 hover:bg-primary/5 hover:border-primary/40 transition-all duration-300"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>

        {/* Complaint Form */}
        <div className="max-w-2xl mx-auto animate-scale-in">
          <ComplaintForm />
        </div>
      </div>
    </div>
  );
};

export default ComplaintPage;