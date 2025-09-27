import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface ComplaintEmailRequest {
  fullName?: string | null;
  studentEmail?: string | null;
  department?: string | null;
  category: string;
  subject: string;
  description: string;
  incidentDate: string;
  imageUrls: string[];
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const {
      fullName,
      studentEmail,
      department,
      category,
      subject,
      description,
      incidentDate,
      imageUrls
    }: ComplaintEmailRequest = await req.json();

    // Log the complaint details for now (email functionality can be added later)
    console.log("New complaint received:", {
      fullName: fullName || 'Anonymous',
      studentEmail: studentEmail || 'Anonymous', 
      department: department || 'Anonymous',
      category,
      subject,
      description,
      incidentDate,
      imageUrls
    });

    // For now, just return success without sending email
    // Email functionality can be added when Resend is properly configured
    const mockResponse = {
      success: true,
      message: "Complaint logged successfully (email notification disabled)"
    };

    console.log("Email notification skipped - needs Resend configuration");

    return new Response(JSON.stringify(mockResponse), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        ...corsHeaders,
      },
    });
  } catch (error: any) {
    console.error("Error in send-complaint-email function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);