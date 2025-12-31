import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { contactFormSchema } from "@/lib/validations";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate the request body
    const result = contactFormSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: "Invalid form data", details: result.error.flatten() },
        { status: 400 }
      );
    }

    const data = result.data;

    // Check honeypot field (spam protection)
    if (data.website && data.website.length > 0) {
      // Silently reject spam submissions
      return NextResponse.json({ success: true });
    }

    // Format the email content
    const emailContent = `
New Contact Form Submission
============================

Contact Information:
- Name: ${data.fullName}
- Email: ${data.email}
- Phone: ${data.phone}
- Preferred Contact: ${data.preferredContactMethod}
- Preferred Language: ${data.preferredLanguage === "es" ? "Spanish" : "English"}
- Best Time to Contact: ${data.bestTimeToContact || "Not specified"}

Property Information:
- Property Type: ${data.propertyType}
- Address: ${data.propertyAddress || "Not provided"}
- Square Footage: ${data.squareFootage || "Not specified"}
- Number of Stories: ${data.stories || "Not specified"}

Project Details:
- Project Type(s): ${data.projectTypes.join(", ")}
- Siding Materials: ${data.sidingMaterials?.join(", ") || "Not specified"}
- Current Condition: ${data.currentCondition || "Not specified"}
- Timeline: ${data.timeline}
- Budget Range: ${data.budgetRange || "Not specified"}

Additional Information:
- How They Heard About Us: ${data.howDidYouHear || "Not specified"}

Project Description:
${data.projectDescription || "No additional details provided"}

============================
Sent from Gerardo's Construction LLC website
    `.trim();

    // Send email via Resend
    const { error } = await resend.emails.send({
      from: "Gerardo's Construction <onboarding@resend.dev>",
      to: process.env.CONTACT_EMAIL || "clarkkitchen22@gmail.com",
      subject: `New Quote Request from ${data.fullName}`,
      text: emailContent,
      replyTo: data.email,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "Failed to send email" },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
