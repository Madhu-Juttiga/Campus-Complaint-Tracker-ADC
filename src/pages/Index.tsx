import { useState } from "react";
import { ComplaintForm } from "@/components/ComplaintForm";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Shield } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Aditya Degree College Rajahmundry
          </h1>
          <h2 className="text-2xl font-semibold text-gray-700 mb-4">
            Complaint Management System
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Submit your complaints anonymously and help us improve our campus environment
          </p>
          
          {/* Admin Access Button */}
          <div className="mt-6">
            <Link to="/admin">
              <Button variant="outline" className="flex items-center gap-2">
                <Shield className="h-4 w-4" />
                Admin Access
              </Button>
            </Link>
          </div>
        </div>

        {/* Complaint Form */}
        <div className="max-w-2xl mx-auto">
          <ComplaintForm />
        </div>
      </div>
    </div>
  );
};

export default Index;