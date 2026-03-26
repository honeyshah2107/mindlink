import { NextResponse } from "next/server";
import RunwayML from '@runwayml/sdk';

const client = new RunwayML({
    apiKey: process.env.RUNWAY_API_SECRET,
});

export async function POST(req) {
    try {
        const { prompt } = await req.json();

        if (!prompt) {
            return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
        }

        console.log("🎬 Generating video with RunwayML for:", prompt);


        const task = await client.textToVideo.create({
            model: "gen4.5",
            promptText: prompt,
            ratio: "1280:720",
            duration: 5,
        });

        console.log("✅ Task submitted:", task.id);


        let videoUrl = null;
        let attempts = 0;
        const maxAttempts = 60;

        while (!videoUrl && attempts < maxAttempts) {
            await new Promise(resolve => setTimeout(resolve, 3000));

            const status = await client.tasks.retrieve(task.id);

            if (status.status === "SUCCEEDED") {
                videoUrl = status.output?.video_url;
                break;
            } else if (status.status === "FAILED") {
                throw new Error("Video generation failed");
            }

            attempts++;
        }

        if (!videoUrl) {
            throw new Error("Generation timed out");
        }


        const videoResponse = await fetch(videoUrl);
        const videoBlob = await videoResponse.blob();
        const buffer = Buffer.from(await videoBlob.arrayBuffer());
        const base64Video = `data:video/mp4;base64,${buffer.toString('base64')}`;

        return NextResponse.json({
            success: true,
            videoUrl: base64Video,
        });

    } catch (error) {
        console.error("❌ Error:", error);
        return NextResponse.json({
            error: error.message || "Failed to generate video"
        }, { status: 500 });
    }
}