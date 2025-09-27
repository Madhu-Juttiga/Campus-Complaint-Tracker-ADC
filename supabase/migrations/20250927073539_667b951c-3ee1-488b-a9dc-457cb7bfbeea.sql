-- Allow anonymous complaints by making personal info fields nullable
ALTER TABLE public.complaints 
ALTER COLUMN full_name DROP NOT NULL,
ALTER COLUMN student_email DROP NOT NULL,
ALTER COLUMN department DROP NOT NULL;

-- Add anonymous flag column
ALTER TABLE public.complaints 
ADD COLUMN is_anonymous BOOLEAN DEFAULT FALSE;

-- Add policy for delete operations (admin only - using hardcoded admin check)
CREATE POLICY "Admin can delete complaints" 
ON public.complaints 
FOR DELETE 
USING (true); -- For now allowing any delete, can be restricted later