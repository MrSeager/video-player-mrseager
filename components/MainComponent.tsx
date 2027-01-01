"use client";
//Components
import { useRef, useState, useEffect } from "react";
import { YouTubePlayer } from "react-youtube";
import PlayerSection from "./PlayerSection";
import BtnsOneSection from "./BtnsOneSection";
import ProgressBarSection from "./ProgressBarSection";
import BtnsTwoSection from "./BtnsTwoSection";

type VideoPlayerProps = {
    videoId: string;
};

export default function MainComponent({ videoId }: VideoPlayerProps) {
    const playerRef = useRef<YouTubePlayer | null>(null);
    const [isPlaying, setIsPlaying] = useState<boolean>(false);
    //Volume
    const [isMuted, setIsMuted] = useState<boolean>(false);
    const [volume, setVolume] = useState<number>(50);
    //Progress bar
    const [currentTime, setCurrentTime] = useState<number>(0);
    const [duration, setDuration] = useState<number>(0);

    const togglePlay = () => {
        const player = playerRef.current;

        if (!player) return;

        if (isPlaying) {
            player.pauseVideo();
        } else {
            player.playVideo();
        }
    };

    const skipForward = () => {
        const player = playerRef.current;
        if (!player) return;

        const currentTime = player.getCurrentTime();
        const duration = player.getDuration();

        player.seekTo(Math.min(currentTime + 10, duration), true);
    };

    const skipBackward = () => {
        const player = playerRef.current;
        if (!player) return;

        const currentTime = player.getCurrentTime();

        player.seekTo(Math.max(currentTime - 10, 0), true);
    };

    const stopVideo = () => {
        const player = playerRef.current;
        if (!player) return;

        player.stopVideo();
        setIsPlaying(false);
    };

    //Volume
    const toggleMute = () => {
        const player = playerRef.current;
        if (!player) return;

        if (player.isMuted()) {
            player.unMute();
            setIsMuted(false);
        } else {
            player.mute();
            setIsMuted(true);
        }
    };

    const changeVolume = (value: number) => {
        const player = playerRef.current;
        if (!player) return;

        player.setVolume(value);
        setVolume(value);
    };

    //Fullscreen
    const toggleFullscreen = () => {
        const container = document.getElementById("video-container");

        if (!document.fullscreenElement) {
            container?.requestFullscreen();
        } else {
            document.exitFullscreen();
        }
    };

    //Progress bar
    useEffect(() => {
        const interval = setInterval(() => {
            const player = playerRef.current;

            if (!player) return;

            setCurrentTime(player.getCurrentTime());
            setDuration(player.getDuration());
        }, 500);

        return () => clearInterval(interval);
    }, []);

    const seekVideo = (time: number) => {
        const player = playerRef.current;
        if (!player) return;

        player.seekTo(time, true);
        setCurrentTime(time);
    };

    const formatTime = (seconds: number) => {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = Math.floor(seconds % 60);

        return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
    };

    return(
        <main className="w-full px-70">
            <div id="video-container" className="mx-auto rounded-lg overflow-hidden w-full max-w-[120rem] shadow-xl dark:shadow-amber-500/50">
                <PlayerSection 
                    videoId={videoId}
                    playerRef={playerRef}
                    setIsMuted={setIsMuted}
                    setIsPlaying={setIsPlaying}
                />

                <div className="flex items-center justify-between gap-4 bg-gray-100 px-4 py-4 dark:bg-gray-800">
                    <BtnsOneSection 
                        skipBackward={skipBackward}
                        togglePlay={togglePlay}
                        isPlaying={isPlaying}
                        skipForward={skipForward}
                        stopVideo={stopVideo}
                    />

                    <ProgressBarSection 
                        duration={duration}
                        currentTime={currentTime}
                        seekVideo={seekVideo}
                        formatTime={formatTime}
                    />

                    <BtnsTwoSection 
                        toggleMute={toggleMute}
                        isMuted={isMuted}
                        volume={volume}
                        changeVolume={changeVolume}
                        toggleFullscreen={toggleFullscreen}
                    />
                </div>
            </div>
        </main>
    );
}