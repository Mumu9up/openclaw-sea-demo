import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(req: NextRequest) {
  try {
    const { productName, productDescription, images } = await req.json();

    if (!productName || !productDescription) {
      return NextResponse.json(
        { error: "Product name and description are required" },
        { status: 400 }
      );
    }

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });

    // Build the prompt
    const prompt = `You are a professional marketing copywriter specializing in B2B trading companies. 

Given the following product information, create three pieces of content:

**Product Name:** ${productName}
**Product Description:** ${productDescription}

Please generate:

1. **SELLING_POINTS**: 5 compelling selling points (bullet points) that highlight the key benefits and competitive advantages. Each point should be concise (1-2 sentences) and persuasive.

2. **LINKEDIN_POST**: A professional LinkedIn post (150-200 words) that introduces this product to potential B2B buyers. Include relevant hashtags (3-5). The tone should be professional yet engaging.

3. **OUTREACH_EMAIL**: A cold outreach email template (200-250 words) for contacting potential buyers. Include: subject line, greeting, brief introduction, value proposition, soft call-to-action, and professional sign-off.

Format your response as a JSON object with these exact keys:
{
  "sellingPoints": ["point 1", "point 2", "point 3", "point 4", "point 5"],
  "linkedInPost": "the linkedin post content...",
  "outreachEmail": "the email content..."
}`;

    // Prepare content parts
    const parts: any[] = [{ text: prompt }];

    // Add images if provided
    if (images && images.length > 0) {
      for (const imageDataUrl of images.slice(0, 3)) {
        // Extract base64 data from data URL
        const base64Data = imageDataUrl.split(",")[1];
        const mimeType = imageDataUrl.match(/data:([^;]+)/)?.[1] || "image/jpeg";
        
        parts.push({
          inlineData: {
            data: base64Data,
            mimeType: mimeType,
          },
        });
      }
    }

    const result = await model.generateContent(parts);
    const response = await result.response;
    const text = response.text();

    // Extract JSON from the response
    let jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      // Try to find JSON in code blocks
      jsonMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/);
      if (jsonMatch) {
        jsonMatch = jsonMatch[1].match(/\{[\s\S]*\}/);
      }
    }

    if (!jsonMatch) {
      throw new Error("Could not parse JSON from response");
    }

    const parsedContent = JSON.parse(jsonMatch[0]);

    return NextResponse.json({
      sellingPoints: parsedContent.sellingPoints || [],
      linkedInPost: parsedContent.linkedInPost || parsedContent.linkedinPost || "",
      outreachEmail: parsedContent.outreachEmail || parsedContent.outreach_email || "",
    });
  } catch (error: any) {
    console.error("Generation error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to generate content" },
      { status: 500 }
    );
  }
}
