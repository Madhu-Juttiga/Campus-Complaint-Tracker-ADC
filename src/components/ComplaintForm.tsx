import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { format } from "date-fns";
import { CalendarIcon, Upload, X, FileImage } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const complaintCategories = [
  "Facilities",
  "Academics", 
  "Discipline",
  "Hostel",
  "Canteen",
  "Ragging",
  "Other"
] as const;

const complaintSchema = z.object({
  isAnonymous: z.boolean().default(false),
  fullName: z.string().optional(),
  studentEmail: z.string().optional(),
  department: z.string().optional(),
  category: z.enum(complaintCategories, {
    required_error: "Please select a category",
  }),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  description: z.string().min(20, "Description must be at least 20 characters"),
  incidentDate: z.date({
    required_error: "Please select a date",
  }),
}).refine((data) => {
  if (!data.isAnonymous) {
    return data.fullName && data.fullName.length >= 2 && 
           data.studentEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.studentEmail) &&
           data.department && data.department.length >= 2;
  }
  return true;
}, {
  message: "Name, email, and department are required for non-anonymous complaints",
  path: ["fullName"]
});

type ComplaintFormData = z.infer<typeof complaintSchema>;

export const ComplaintForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const { toast } = useToast();

  const form = useForm<ComplaintFormData>({
    resolver: zodResolver(complaintSchema),
    defaultValues: {
      isAnonymous: false,
      fullName: "",
      studentEmail: "",
      department: "",
      subject: "",
      description: "",
    },
  });

  const isAnonymous = form.watch("isAnonymous");

  const handleImageSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    
    if (files.length + selectedImages.length > 3) {
      toast({
        title: "Too many images",
        description: "You can upload a maximum of 3 images",
        variant: "destructive",
      });
      return;
    }

    const newImages = [...selectedImages, ...files];
    setSelectedImages(newImages);

    // Create previews
    const newPreviews = [...imagePreviews];
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        newPreviews.push(e.target?.result as string);
        setImagePreviews([...newPreviews]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    const newImages = selectedImages.filter((_, i) => i !== index);
    const newPreviews = imagePreviews.filter((_, i) => i !== index);
    setSelectedImages(newImages);
    setImagePreviews(newPreviews);
  };

  const uploadImages = async (): Promise<string[]> => {
    const uploadedUrls: string[] = [];

    for (const image of selectedImages) {
      const fileExt = image.name.split('.').pop();
      const fileName = `${Math.random()}.${fileExt}`;
      const filePath = `complaints/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('complaint-images')
        .upload(filePath, image);

      if (uploadError) {
        console.error('Error uploading image:', uploadError);
        throw new Error(`Failed to upload image: ${image.name}`);
      }

      const { data: { publicUrl } } = supabase.storage
        .from('complaint-images')
        .getPublicUrl(filePath);

      uploadedUrls.push(publicUrl);
    }

    return uploadedUrls;
  };

  const onSubmit = async (data: ComplaintFormData, event?: React.BaseSyntheticEvent) => {
    event?.preventDefault();
    setIsSubmitting(true);

    try {
      // Upload images first
      const imageUrls = selectedImages.length > 0 ? await uploadImages() : [];

      // Insert complaint into database
      const { error: insertError } = await supabase
        .from('complaints')
        .insert({
          full_name: data.isAnonymous ? null : data.fullName,
          student_email: data.isAnonymous ? null : data.studentEmail,
          department: data.isAnonymous ? null : data.department,
          category: data.category,
          subject: data.subject,
          description: data.description,
          incident_date: format(data.incidentDate, 'yyyy-MM-dd'),
          image_urls: imageUrls,
          is_anonymous: data.isAnonymous,
        });

      if (insertError) {
        throw new Error(insertError.message);
      }

      // Send email notification to principal
      try {
        const { error: emailError } = await supabase.functions.invoke('send-complaint-email', {
          body: {
            fullName: data.fullName,
            studentEmail: data.studentEmail,
            department: data.department,
            category: data.category,
            subject: data.subject,
            description: data.description,
            incidentDate: format(data.incidentDate, 'MMM dd, yyyy'),
            imageUrls: imageUrls,
          },
        });

        if (emailError) {
          console.error('Error sending email:', emailError);
          // Don't throw error for email failure - complaint is already saved
        }
      } catch (emailError) {
        console.error('Error sending email notification:', emailError);
        // Don't throw error for email failure - complaint is already saved
      }

      toast({
        title: "Complaint submitted successfully!",
        description: "Your complaint has been recorded and forwarded to the administration.",
      });

      // Reset form
      form.reset();
      setSelectedImages([]);
      setImagePreviews([]);

    } catch (error) {
      console.error('Error submitting complaint:', error);
      toast({
        title: "Submission failed",
        description: "There was an error submitting your complaint. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <CardTitle className="text-2xl text-center">Submit a Complaint</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit(onSubmit)(e);
        }} className="space-y-6">
          {/* Anonymous Option */}
          <div className="flex items-center space-x-2 p-4 border rounded-lg bg-gray-50">
            <Checkbox
              id="anonymous"
              checked={isAnonymous}
              onCheckedChange={(checked) => form.setValue("isAnonymous", checked as boolean)}
            />
            <Label htmlFor="anonymous" className="text-sm font-medium">
              Submit complaint anonymously
            </Label>
            <span className="text-xs text-gray-500 ml-2">
              (Your personal details won't be stored)
            </span>
          </div>

          {/* Personal Information */}
          {!isAnonymous && (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name *</Label>
                  <Input
                    id="fullName"
                    {...form.register("fullName")}
                    placeholder="Enter your full name"
                  />
                  {form.formState.errors.fullName && (
                    <p className="text-sm text-red-600">{form.formState.errors.fullName.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="studentEmail">Student Email *</Label>
                  <Input
                    id="studentEmail"
                    type="email"
                    {...form.register("studentEmail")}
                    placeholder="your.email@college.edu"
                  />
                  {form.formState.errors.studentEmail && (
                    <p className="text-sm text-red-600">{form.formState.errors.studentEmail.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="department">Department/Class *</Label>
                  <Input
                    id="department"
                    {...form.register("department")}
                    placeholder="e.g., Computer Science, Year 2"
                  />
                  {form.formState.errors.department && (
                    <p className="text-sm text-red-600">{form.formState.errors.department.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label>Category *</Label>
                  <Select onValueChange={(value) => form.setValue("category", value as typeof complaintCategories[number])}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select complaint category" />
                    </SelectTrigger>
                    <SelectContent className="z-50 bg-white">
                      {complaintCategories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {form.formState.errors.category && (
                    <p className="text-sm text-red-600">{form.formState.errors.category.message}</p>
                  )}
                </div>
              </div>
            </>
          )}

          {/* Category for anonymous complaints */}
          {isAnonymous && (
            <div className="space-y-2">
              <Label>Category *</Label>
              <Select onValueChange={(value) => form.setValue("category", value as typeof complaintCategories[number])}>
                <SelectTrigger>
                  <SelectValue placeholder="Select complaint category" />
                </SelectTrigger>
                <SelectContent className="z-50 bg-white">
                  {complaintCategories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {form.formState.errors.category && (
                <p className="text-sm text-red-600">{form.formState.errors.category.message}</p>
              )}
            </div>
          )}
          <div className="space-y-2">
            <Label htmlFor="subject">Complaint Subject *</Label>
            <Input
              id="subject"
              {...form.register("subject")}
              placeholder="Brief title of your complaint"
            />
            {form.formState.errors.subject && (
              <p className="text-sm text-red-600">{form.formState.errors.subject.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Detailed Description *</Label>
            <Textarea
              id="description"
              {...form.register("description")}
              placeholder="Provide detailed information about your complaint..."
              className="min-h-[120px]"
            />
            {form.formState.errors.description && (
              <p className="text-sm text-red-600">{form.formState.errors.description.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label>Date of Incident *</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full justify-start text-left font-normal",
                    !form.watch("incidentDate") && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {form.watch("incidentDate") ? (
                    format(form.watch("incidentDate"), "PPP")
                  ) : (
                    <span>Pick a date</span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0 z-50 bg-white" align="start">
                <Calendar
                  mode="single"
                  selected={form.watch("incidentDate")}
                  onSelect={(date) => form.setValue("incidentDate", date as Date)}
                  disabled={(date) => date > new Date() || date < new Date("1900-01-01")}
                  initialFocus
                  className="p-3 pointer-events-auto"
                />
              </PopoverContent>
            </Popover>
            {form.formState.errors.incidentDate && (
              <p className="text-sm text-red-600">{form.formState.errors.incidentDate.message}</p>
            )}
          </div>

          {/* Image Upload */}
          <div className="space-y-4">
            <Label>Upload Images (Optional - Max 3)</Label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
              <div className="text-center">
                <FileImage className="mx-auto h-12 w-12 text-gray-400" />
                <div className="mt-4">
                  <label htmlFor="image-upload" className="cursor-pointer">
                    <span className="mt-2 block text-sm font-medium text-gray-900">
                      Click to upload images
                    </span>
                    <span className="mt-1 block text-sm text-gray-500">
                      PNG, JPG up to 10MB each
                    </span>
                  </label>
                  <input
                    id="image-upload"
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleImageSelect}
                    className="hidden"
                  />
                </div>
              </div>
            </div>

            {/* Image Previews */}
            {imagePreviews.length > 0 && (
              <div className="grid grid-cols-3 gap-4">
                {imagePreviews.map((preview, index) => (
                  <div key={index} className="relative">
                    <img
                      src={preview}
                      alt={`Preview ${index + 1}`}
                      className="w-full h-24 object-cover rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-blue-600 hover:bg-blue-700"
          >
            {isSubmitting ? "Submitting..." : "Submit Complaint"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};