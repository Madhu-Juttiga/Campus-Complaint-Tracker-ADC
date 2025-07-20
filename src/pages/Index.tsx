import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Shield, GraduationCap, MessageSquare, Sparkles } from "lucide-react";

const Index = () => {

  return (
    <div className="min-h-screen bg-[image:var(--gradient-background)] relative overflow-hidden">
      {/* Animated background elements - responsive sizes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -right-20 sm:-top-40 sm:-right-40 w-40 h-40 sm:w-80 sm:h-80 bg-primary/10 rounded-full animate-float"></div>
        <div className="absolute -bottom-20 -left-20 sm:-bottom-40 sm:-left-40 w-40 h-40 sm:w-80 sm:h-80 bg-secondary/10 rounded-full animate-float" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 sm:w-96 sm:h-96 bg-accent/5 rounded-full animate-float" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8 relative">
        {/* Hero Section */}
        <div className="text-center mb-8 sm:mb-16 animate-fade-in">
          <div className="flex justify-center mb-6 sm:mb-8">
            <div className="p-4 sm:p-6 bg-[image:var(--gradient-card)] backdrop-blur-sm rounded-full shadow-[var(--shadow-primary)] animate-glow">
              <GraduationCap className="h-12 w-12 sm:h-16 sm:w-16 text-primary" />
            </div>
          </div>
          
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold bg-[image:var(--gradient-primary)] bg-clip-text text-transparent mb-4 sm:mb-6 animate-scale-in leading-tight">
            Welcome to
          </h1>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 sm:mb-6 animate-fade-in-delay leading-tight">
            Aditya Degree College
          </h2>
          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold text-muted-foreground mb-4 animate-fade-in-delay">
            Rajahmundry
          </h3>
          
          <div className="max-w-3xl mx-auto mb-8 sm:mb-12 animate-fade-in-delay px-4">
            <p className="text-base sm:text-lg lg:text-xl text-muted-foreground mb-4 sm:mb-6 leading-relaxed">
              Your voice matters! Help us create a better campus environment by sharing your concerns and suggestions.
            </p>
            <div className="flex items-center justify-center gap-2 text-xs sm:text-sm text-muted-foreground">
              <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 text-primary flex-shrink-0" />
              <span className="text-center">Anonymous • Secure • Confidential</span>
              <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 text-primary flex-shrink-0" />
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-8 sm:mb-12 animate-fade-in-delay px-4">
            <Link to="/complaint" className="w-full sm:w-auto">
              <Button 
                size="lg"
                className="w-full sm:w-auto bg-[image:var(--gradient-primary)] hover:shadow-[var(--shadow-primary)] transition-all duration-300 hover:scale-105 text-base sm:text-lg px-6 sm:px-8 py-3 sm:py-4 min-h-[48px] touch-manipulation"
              >
                <MessageSquare className="h-4 w-4 sm:h-5 sm:w-5 mr-2 flex-shrink-0" />
                Raise a Complaint
              </Button>
            </Link>
            
            <Link to="/admin" className="w-full sm:w-auto">
              <Button 
                variant="outline" 
                size="lg"
                className="w-full sm:w-auto border-primary/20 hover:bg-primary/5 hover:border-primary/40 transition-all duration-300 hover:scale-105 min-h-[48px] touch-manipulation"
              >
                <Shield className="h-4 w-4 sm:h-5 sm:w-5 mr-2 flex-shrink-0" />
                Admin Access
              </Button>
            </Link>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-5xl mx-auto animate-fade-in-delay px-4">
            <div className="p-4 sm:p-6 bg-[image:var(--gradient-card)] backdrop-blur-sm rounded-xl shadow-[var(--shadow-primary)] hover:shadow-[var(--shadow-secondary)] transition-all duration-300 hover:scale-105 touch-manipulation">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <Shield className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
              </div>
              <h4 className="font-semibold text-base sm:text-lg mb-2 text-center sm:text-left">Anonymous Reporting</h4>
              <p className="text-muted-foreground text-sm text-center sm:text-left leading-relaxed">Your identity is protected while your voice is heard</p>
            </div>
            
            <div className="p-4 sm:p-6 bg-[image:var(--gradient-card)] backdrop-blur-sm rounded-xl shadow-[var(--shadow-primary)] hover:shadow-[var(--shadow-secondary)] transition-all duration-300 hover:scale-105 touch-manipulation">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <MessageSquare className="h-5 w-5 sm:h-6 sm:w-6 text-secondary" />
              </div>
              <h4 className="font-semibold text-base sm:text-lg mb-2 text-center sm:text-left">Quick Response</h4>
              <p className="text-muted-foreground text-sm text-center sm:text-left leading-relaxed">Get fast acknowledgment and updates on your concerns</p>
            </div>
            
            <div className="p-4 sm:p-6 bg-[image:var(--gradient-card)] backdrop-blur-sm rounded-xl shadow-[var(--shadow-primary)] hover:shadow-[var(--shadow-secondary)] transition-all duration-300 hover:scale-105 touch-manipulation sm:col-span-2 lg:col-span-1">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                <GraduationCap className="h-5 w-5 sm:h-6 sm:w-6 text-accent" />
              </div>
              <h4 className="font-semibold text-base sm:text-lg mb-2 text-center sm:text-left">Campus Improvement</h4>
              <p className="text-muted-foreground text-sm text-center sm:text-left leading-relaxed">Help us build a better learning environment together</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;