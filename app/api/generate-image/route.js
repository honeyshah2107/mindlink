import { NextResponse } from "next/server";
import { HfInference } from '@huggingface/inference';

const hf = new HfInference(process.env.HUGGINGFACE_API_KEY);

export async function POST(req) {
  try {
    const { prompt } = await req.json();

    if (!prompt) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }

    console.log("🎨 Generating image for:", prompt);


    try {
      const imageBlob = await hf.textToImage({
        inputs: prompt,
        model: "black-forest-labs/FLUX.1-schnell",
        parameters: {
          negative_prompt: "blurry, bad quality, distorted, ugly",
          num_inference_steps: 4,
          guidance_scale: 3.5,
        },
        provider: "fal-ai",
      });

      const buffer = Buffer.from(await imageBlob.arrayBuffer());
      const base64Image = `data:image/jpeg;base64,${buffer.toString('base64')}`;

      return NextResponse.json({
        success: true,
        imageUrl: base64Image,
      });

    } catch (firstError) {
      console.log("⚠️ First provider failed, trying fallback...");


      const imageBlob = await hf.textToImage({
        inputs: prompt,
        model: "black-forest-labs/FLUX.1-schnell",
        parameters: {
          negative_prompt: "blurry, bad quality",
          num_inference_steps: 4,
        },
        provider: "replicate",
      });

      const buffer = Buffer.from(await imageBlob.arrayBuffer());
      const base64Image = `data:image/jpeg;base64,${buffer.toString('base64')}`;

      return NextResponse.json({
        success: true,
        imageUrl: base64Image,
      });
    }

  } catch (error) {
    console.error("❌ Error generating image:", error);

    return NextResponse.json({
      error: "Image generation failed. Please try again in a few moments."
    }, { status: 500 });
  }
}