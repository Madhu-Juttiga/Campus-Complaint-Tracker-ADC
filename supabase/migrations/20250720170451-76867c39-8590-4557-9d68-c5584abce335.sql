-- Create enum for complaint categories
CREATE TYPE public.complaint_category AS ENUM ('Facilities', 'Academics', 'Discipline', 'Hostel', 'Canteen', 'Ragging', 'Other');

-- Create complaints table
CREATE TABLE public.complaints (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    full_name TEXT NOT NULL,
    student_email TEXT NOT NULL,
    department TEXT NOT NULL,
    category complaint_category NOT NULL,
    subject TEXT NOT NULL,
    description TEXT NOT NULL,
    incident_date DATE NOT NULL,
    image_urls TEXT[],
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.complaints ENABLE ROW LEVEL SECURITY;

-- Create policy to allow anyone to insert complaints (anonymous submissions)
CREATE POLICY "Anyone can submit complaints" 
ON public.complaints 
FOR INSERT 
WITH CHECK (true);

-- Create policy to allow anyone to view complaints (for admin dashboard)
CREATE POLICY "Anyone can view complaints" 
ON public.complaints 
FOR SELECT 
USING (true);

-- Create storage bucket for complaint images
INSERT INTO storage.buckets (id, name, public) VALUES ('complaint-images', 'complaint-images', true);

-- Create storage policies for complaint images
CREATE POLICY "Anyone can upload complaint images" 
ON storage.objects 
FOR INSERT 
WITH CHECK (bucket_id = 'complaint-images');

CREATE POLICY "Anyone can view complaint images" 
ON storage.objects 
FOR SELECT 
USING (bucket_id = 'complaint-images');

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_complaints_updated_at
    BEFORE UPDATE ON public.complaints
    FOR EACH ROW
    EXECUTE FUNCTION public.update_updated_at_column();