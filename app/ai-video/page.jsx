"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Download, Video, ArrowRight } from "lucide-react";
import { toast } from "sonner";

export default function VideoGeneratorPage() {
    const [prompt, setPrompt] = useState("");
    const [videoUrl, setVideoUrl] = useState(null);
    const [loading, setLoading] = useState(false);
    const [downloading, setDownloading] = useState(false);

    const generateVideo = async () => {
        if (!prompt.trim()) {
            toast.error("Please enter a prompt");
            return;
        }

        setLoading(true);
        setVideoUrl(null);

        try {
            const response = await fetch("/api/generate-video", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ prompt }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Failed to generate video");
            }

            setVideoUrl(data.videoUrl);
            toast.success("Video ready!");
        } catch (err) {
            toast.error(err.message);
        } finally {
            setLoading(false);
        }
    };

    const downloadVideo = async () => {
        if (!videoUrl) return;

        try {
            setDownloading(true);
            const link = document.createElement('a');
            link.href = videoUrl;
            link.download = `motion-${Date.now()}.mp4`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            toast.success("Downloaded");
        } catch (err) {
            toast.error("Download failed");
        } finally {
            setDownloading(false);
        }
    };

    return (
        <div className="min-h-screen pt-20 bg-gradient-to-br from-[#1a0b2e] via-[#2d1b4a] to-[#3d2b5a]">
            <div className="max-w-7xl mx-auto px-6 py-12">

                {/* Header */}
                <div className="text-center mb-16">
                    <div className="inline-block px-4 py-1 rounded-full bg-pink-500/10 border border-pink-500/20 mb-6">
                        <span className="text-pink-400 text-sm font-mono">MOTION STUDIO</span>
                    </div>
                    <h1 className="text-6xl font-bold bg-gradient-to-r from-pink-400 via-purple-400 to-rose-400 bg-clip-text text-transparent mb-4">
                        Motion Forge
                    </h1>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        From text to motion — AI-powered video generation
                    </p>
                </div>

                {/* Main Grid - 2 Columns */}
                <div className="grid lg:grid-cols-2 gap-8">

                    {/* Left Column - Controls */}
                    <div className="space-y-6">
                        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-pink-500/30 transition-all">
                            <label className="block text-sm font-mono text-pink-400 mb-3">
                                // PROMPT INPUT
                            </label>
                            <Textarea
                                value={prompt}
                                onChange={(e) => setPrompt(e.target.value)}
                                placeholder="Describe your video... e.g., 'a cinematic drone shot flying over misty mountains at sunrise'"
                                className="min-h-[180px] bg-black/40 border-white/10 text-white placeholder:text-gray-500 focus:border-pink-500 focus:ring-1 focus:ring-pink-500 rounded-xl resize-none font-light"
                                disabled={loading}
                            />

                            <div className="mt-4 flex justify-between items-center">
                                <div className="text-xs text-gray-500 font-mono">
                                    {prompt.length}/500 characters
                                </div>
                                <Button
                                    onClick={generateVideo}
                                    disabled={loading || !prompt.trim()}
                                    className="group bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white px-8 py-5 rounded-xl font-medium transition-all duration-300 hover:scale-105"
                                >
                                    {loading ? (
                                        <>
                                            <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                                            Generating...
                                        </>
                                    ) : (
                                        <>
                                            <Video className="h-5 w-5 mr-2" />
                                            Generate
                                            <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                        </>
                                    )}
                                </Button>
                            </div>
                        </div>

                        {/* Info Cards */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
                                <div className="text-2xl mb-2">🎬</div>
                                <div className="text-xs text-gray-400 font-mono">RUNWAYML</div>
                                <div className="text-sm text-gray-300">Gen-4.5 model</div>
                            </div>
                            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4">
                                <div className="text-2xl mb-2">⏱️</div>
                                <div className="text-xs text-gray-400 font-mono">GENERATION</div>
                                <div className="text-sm text-gray-300">45-90 seconds</div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Preview Area */}
                    <div className="relative">
                        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden min-h-[500px] flex items-center justify-center">
                            {loading ? (
                                <div className="text-center p-8">
                                    <div className="relative w-20 h-20 mx-auto mb-4">
                                        <div className="absolute inset-0 border-4 border-pink-500/20 rounded-full"></div>
                                        <div className="absolute inset-0 border-4 border-pink-500 border-t-transparent rounded-full animate-spin"></div>
                                    </div>
                                    <p className="text-gray-400 font-mono">AI is creating...</p>
                                    <p className="text-xs text-gray-500 mt-2">This may take a moment</p>
                                </div>
                            ) : videoUrl ? (
                                <div className="w-full">
                                    <video
                                        src={videoUrl}
                                        controls
                                        className="w-full object-cover"
                                    />
                                    <div className="p-4 border-t border-white/10 flex justify-between items-center">
                                        <div className="text-xs text-gray-400 font-mono truncate max-w-[200px]">
                                            {prompt.substring(0, 40)}...
                                        </div>
                                        <Button
                                            onClick={downloadVideo}
                                            variant="outline"
                                            disabled={downloading}
                                            className="border-white/20 text-gray-300 hover:bg-white/10 hover:text-white"
                                        >
                                            {downloading ? (
                                                <Loader2 className="h-4 w-4 animate-spin" />
                                            ) : (
                                                <Download className="h-4 w-4 mr-2" />
                                            )}
                                            Save
                                        </Button>
                                    </div>
                                </div>
                            ) : (
                                <div className="text-center p-12">
                                    <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-r from-pink-500/20 to-purple-500/20 flex items-center justify-center">
                                        <Video className="h-10 w-10 text-pink-400" />
                                    </div>
                                    <p className="text-gray-400 font-mono">Ready for motion</p>
                                    <p className="text-xs text-gray-500 mt-2">Enter a prompt and generate</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-12 text-center">
                    <p className="text-xs text-gray-500 font-mono">
                        Powered by RunwayML Gen-4.5 • AI Video Synthesis
                    </p>
                </div>
            </div>
        </div>
    );
}