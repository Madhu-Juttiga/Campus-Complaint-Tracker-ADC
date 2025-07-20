import { useState } from "react";
import { ComplaintForm } from "@/components/ComplaintForm";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Shield, GraduationCap, MessageSquare, Sparkles } from "lucide-react";

const Index = () => {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="min-h-screen bg-[image:var(--gradient-background)] relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary/10 rounded-full animate-float" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/5 rounded-full animate-float" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="container mx-auto px-4 py-8 relative">
        {/* Hero Section */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="flex justify-center mb-8">
            <div className="p-6 bg-[image:var(--gradient-card)] backdrop-blur-sm rounded-full shadow-[var(--shadow-primary)] animate-glow">
              <GraduationCap className="h-16 w-16 text-primary" />
            </div>
          </div>
          
          <h1 className="text-6xl font-bold bg-[image:var(--gradient-primary)] bg-clip-text text-transparent mb-6 animate-scale-in">
            Welcome to
          </h1>
          <h2 className="text-5xl font-bold text-foreground mb-6 animate-fade-in-delay">
            Aditya Degree College
          </h2>
          <h3 className="text-3xl font-semibold text-muted-foreground mb-4 animate-fade-in-delay">
            Rajahmundry
          </h3>
          
          <div className="max-w-3xl mx-auto mb-12 animate-fade-in-delay">
            <p className="text-xl text-muted-foreground mb-6">
              Your voice matters! Help us create a better campus environment by sharing your concerns and suggestions.
            </p>
            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <Sparkles className="h-4 w-4 text-primary" />
              <span>Anonymous • Secure • Confidential</span>
              <Sparkles className="h-4 w-4 text-primary" />
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8 animate-fade-in-delay">
            <Button 
              onClick={() => setShowForm(true)}
              size="lg"
              className="bg-[image:var(--gradient-primary)] hover:shadow-[var(--shadow-primary)] transition-all duration-300 hover:scale-105 text-lg px-8 py-4"
            >
              <MessageSquare className="h-5 w-5 mr-2" />
              Raise a Complaint
            </Button>
            
            <Link to="/admin">
              <Button 
                variant="outline" 
                size="lg"
                className="border-primary/20 hover:bg-primary/5 hover:border-primary/40 transition-all duration-300 hover:scale-105"
              >
                <Shield className="h-5 w-5 mr-2" />
                Admin Access
              </Button>
            </Link>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto animate-fade-in-delay">
            <div className="p-6 bg-[image:var(--gradient-card)] backdrop-blur-sm rounded-xl shadow-[var(--shadow-primary)] hover:shadow-[var(--shadow-secondary)] transition-all duration-300 hover:scale-105">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <h4 className="font-semibold text-lg mb-2">Anonymous Reporting</h4>
              <p className="text-muted-foreground text-sm">Your identity is protected while your voice is heard</p>
            </div>
            
            <div className="p-6 bg-[image:var(--gradient-card)] backdrop-blur-sm rounded-xl shadow-[var(--shadow-primary)] hover:shadow-[var(--shadow-secondary)] transition-all duration-300 hover:scale-105">
              <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageSquare className="h-6 w-6 text-secondary" />
              </div>
              <h4 className="font-semibold text-lg mb-2">Quick Response</h4>
              <p className="text-muted-foreground text-sm">Get fast acknowledgment and updates on your concerns</p>
            </div>
            
            <div className="p-6 bg-[image:var(--gradient-card)] backdrop-blur-sm rounded-xl shadow-[var(--shadow-primary)] hover:shadow-[var(--shadow-secondary)] transition-all duration-300 hover:scale-105">
              <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <GraduationCap className="h-6 w-6 text-accent" />
              </div>
              <h4 className="font-semibold text-lg mb-2">Campus Improvement</h4>
              <p className="text-muted-foreground text-sm">Help us build a better learning environment together</p>
            </div>
          </div>
        </div>

        {/* Complaint Form */}
        {showForm && (
          <div className="max-w-2xl mx-auto animate-scale-in">
            <div className="mb-6 text-center">
              <Button 
                variant="ghost" 
                onClick={() => setShowForm(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                ← Back to Home
              </Button>
            </div>
            <ComplaintForm />
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;