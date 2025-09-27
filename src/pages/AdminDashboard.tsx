import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LogOut, Calendar, Mail, User, Building, AlertTriangle, Eye, Home, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";

interface Complaint {
  id: string;
  full_name: string | null;
  student_email: string | null;
  department: string | null;
  category: string;
  subject: string;
  description: string;
  incident_date: string;
  image_urls: string[];
  created_at: string;
  is_anonymous: boolean;
}

const AdminDashboard = () => {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [filteredComplaints, setFilteredComplaints] = useState<Complaint[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [isLoading, setIsLoading] = useState(true);
  const [selectedComplaint, setSelectedComplaint] = useState<Complaint | null>(null);
  const navigate = useNavigate();
  const { toast } = useToast();

  const categories = ["Facilities", "Academics", "Discipline", "Hostel", "Canteen", "Ragging", "Other"];

  useEffect(() => {
    // Check if logged in
    const isLoggedIn = localStorage.getItem("adminLoggedIn");
    if (isLoggedIn !== "true") {
      navigate("/admin");
      return;
    }

    fetchComplaints();
  }, [navigate]);

  useEffect(() => {
    // Filter complaints based on selected category
    if (selectedCategory === "all") {
      setFilteredComplaints(complaints);
    } else {
      setFilteredComplaints(complaints.filter(complaint => complaint.category === selectedCategory));
    }
  }, [complaints, selectedCategory]);

  const fetchComplaints = async () => {
    try {
      const { data, error } = await supabase
        .from('complaints')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        throw new Error(error.message);
      }

      setComplaints(data || []);
    } catch (error) {
      console.error('Error fetching complaints:', error);
      toast({
        title: "Error",
        description: "Failed to fetch complaints",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("adminLoggedIn");
    localStorage.removeItem("adminId");
    toast({
      title: "Logged out",
      description: "You have been logged out successfully",
    });
    navigate("/admin");
  };

  const deleteComplaint = async (complaintId: string) => {
    if (!window.confirm("Are you sure you want to delete this complaint? This action cannot be undone.")) {
      return;
    }

    try {
      const { error } = await supabase
        .from('complaints')
        .delete()
        .eq('id', complaintId);

      if (error) {
        throw new Error(error.message);
      }

      setComplaints(complaints.filter(c => c.id !== complaintId));
      if (selectedComplaint?.id === complaintId) {
        setSelectedComplaint(null);
      }

      toast({
        title: "Complaint deleted",
        description: "The complaint has been successfully deleted.",
      });
    } catch (error) {
      console.error('Error deleting complaint:', error);
      toast({
        title: "Error",
        description: "Failed to delete complaint. Please try again.",
        variant: "destructive",
      });
    }
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'Facilities': 'bg-blue-100 text-blue-800',
      'Academics': 'bg-green-100 text-green-800',
      'Discipline': 'bg-red-100 text-red-800',
      'Hostel': 'bg-purple-100 text-purple-800',
      'Canteen': 'bg-yellow-100 text-yellow-800',
      'Ragging': 'bg-orange-100 text-orange-800',
      'Other': 'bg-gray-100 text-gray-800',
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading complaints...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Aditya Degree College Rajahmundry</h1>
              <p className="text-gray-600">Admin Dashboard - Complaint Management</p>
            </div>
            <div className="flex items-center gap-3">
              <Link to="/">
                <Button variant="outline" className="flex items-center gap-2">
                  <Home className="h-4 w-4" />
                  Home
                </Button>
              </Link>
              <Button onClick={handleLogout} variant="outline" className="flex items-center gap-2">
                <LogOut className="h-4 w-4" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="flex items-center p-6">
              <AlertTriangle className="h-8 w-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-2xl font-bold">{complaints.length}</p>
                <p className="text-gray-600">Total Complaints</p>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="flex items-center p-6">
              <Calendar className="h-8 w-8 text-green-600" />
              <div className="ml-4">
                <p className="text-2xl font-bold">
                  {complaints.filter(c => 
                    new Date(c.created_at).toDateString() === new Date().toDateString()
                  ).length}
                </p>
                <p className="text-gray-600">Today</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center p-6">
              <Building className="h-8 w-8 text-purple-600" />
              <div className="ml-4">
                <p className="text-2xl font-bold">
                  {new Set(complaints.filter(c => c.department).map(c => c.department)).size}
                </p>
                <p className="text-gray-600">Departments</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center p-6">
              <User className="h-8 w-8 text-orange-600" />
              <div className="ml-4">
                <p className="text-2xl font-bold">
                  {new Set(complaints.filter(c => c.student_email).map(c => c.student_email)).size}
                </p>
                <p className="text-gray-600">Registered Students</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex items-center gap-4 flex-wrap">
              <label className="text-sm font-medium text-foreground">Filter by Category:</label>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent className="bg-background border shadow-md z-50">
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <span className="text-sm text-gray-500">
                Showing {filteredComplaints.length} complaints
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Complaints List */}
        <div className="space-y-4">
          {filteredComplaints.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <AlertTriangle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No complaints found</p>
              </CardContent>
            </Card>
          ) : (
            filteredComplaints.map((complaint) => (
              <Card key={complaint.id} className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start gap-4">
                    <div className="min-w-0 flex-1">
                      <CardTitle className="text-lg line-clamp-2">{complaint.subject}</CardTitle>
                      <div className="flex items-center gap-2 mt-2 flex-wrap">
                        <Badge className={getCategoryColor(complaint.category)}>
                          {complaint.category}
                        </Badge>
                        {complaint.is_anonymous && (
                          <Badge variant="secondary" className="bg-gray-100 text-gray-700">
                            Anonymous
                          </Badge>
                        )}
                        <span className="text-sm text-muted-foreground">
                          {format(new Date(complaint.created_at), 'MMM dd, yyyy')}
                        </span>
                      </div>
                    </div>
                     <div className="flex gap-2 flex-shrink-0">
                       <Button
                         variant="outline"
                         size="sm"
                         onClick={() => setSelectedComplaint(complaint)}
                         className="whitespace-nowrap"
                       >
                         <Eye className="h-4 w-4 mr-1" />
                         View
                       </Button>
                       <Button
                         variant="outline"
                         size="sm"
                         onClick={() => deleteComplaint(complaint.id)}
                         className="text-red-600 hover:text-red-700 hover:bg-red-50 whitespace-nowrap"
                       >
                         <Trash2 className="h-4 w-4 mr-1" />
                         Delete
                       </Button>
                     </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4 text-gray-400" />
                      <span className="text-sm">
                        {complaint.is_anonymous ? 'Anonymous' : complaint.full_name}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-gray-400" />
                      <span className="text-sm">
                        {complaint.is_anonymous ? 'Anonymous' : complaint.student_email}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Building className="h-4 w-4 text-gray-400" />
                      <span className="text-sm">
                        {complaint.is_anonymous ? 'Anonymous' : complaint.department}
                      </span>
                    </div>
                  </div>
                  <p className="text-gray-700 line-clamp-2">{complaint.description}</p>
                  {complaint.image_urls.length > 0 && (
                    <div className="flex items-center gap-2 mt-3">
                      <span className="text-sm text-gray-500">
                        📷 {complaint.image_urls.length} image(s) attached
                      </span>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>

      {/* Complaint Detail Modal */}
      {selectedComplaint && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-[100] animate-fade-in">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-background shadow-lg animate-scale-in">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle>{selectedComplaint.subject}</CardTitle>
                  <Badge className={`${getCategoryColor(selectedComplaint.category)} mt-2`}>
                    {selectedComplaint.category}
                  </Badge>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedComplaint(null)}
                >
                  ✕
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <strong>Student:</strong> {selectedComplaint.is_anonymous ? 'Anonymous' : selectedComplaint.full_name}
                </div>
                <div>
                  <strong>Email:</strong> {selectedComplaint.is_anonymous ? 'Anonymous' : selectedComplaint.student_email}
                </div>
                <div>
                  <strong>Department:</strong> {selectedComplaint.is_anonymous ? 'Anonymous' : selectedComplaint.department}
                </div>
                <div>
                  <strong>Incident Date:</strong> {format(new Date(selectedComplaint.incident_date), 'MMM dd, yyyy')}
                </div>
              </div>
              
              <div>
                <strong>Description:</strong>
                <p className="mt-2 text-gray-700">{selectedComplaint.description}</p>
              </div>

              {selectedComplaint.image_urls.length > 0 && (
                <div>
                  <strong>Attached Images:</strong>
                  <div className="grid grid-cols-2 gap-4 mt-2">
                    {selectedComplaint.image_urls.map((url, index) => (
                      <img
                        key={index}
                        src={url}
                        alt={`Evidence ${index + 1}`}
                        className="w-full h-32 object-cover rounded border cursor-pointer"
                        onClick={() => window.open(url, '_blank')}
                      />
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;