"use client";
//Components
import { useRef, useState, useEffect } from "react";
import { YouTubePlayer } from "react-youtube";
import PlayerSection from "./PlayerSection";
import BtnsOneSection from "./BtnsOneSection";
//Icons
import { IoMdPlay, IoMdPause, IoMdSquare, IoMdVolumeHigh, IoMdVolumeOff, IoMdFastforward, IoMdVolumeMute, IoMdVolumeLow } from "react-icons/io";
import { CgArrowsExpandLeft } from "react-icons/cg";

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

                    <div className="w-full flex items-center gap-3 px-4">
                        <input
                            type="range"
                            min="0"
                            max={duration || 0}
                            step="0.1"
                            value={currentTime}
                            aria-label="Video progress"
                            onChange={(e) => seekVideo(Number(e.target.value))}
                            style={{
                                background: `linear-gradient(
                                    to right,
                                    #f59e0b ${duration ? (currentTime / duration) * 100 : 0}%,
                                    #f9fafb ${duration ? (currentTime / duration) * 100 : 0}%
                                )`
                            }}
                            className="
                                w-full h-2
                                appearance-none
                                rounded-full
                                cursor-pointer
                                overflow-hidden

                                [&::-webkit-slider-thumb]:appearance-none
                                [&::-webkit-slider-thumb]:w-2
                                [&::-webkit-slider-thumb]:h-2
                                [&::-webkit-slider-thumb]:rounded-r-full
                                [&::-webkit-slider-thumb]:bg-amber-500

                                [&::-moz-range-thumb]:w-2
                                [&::-moz-range-thumb]:h-2
                                [&::-moz-range-thumb]:rounded-full
                                [&::-moz-range-thumb]:bg-amber-500
                                [&::-moz-range-thumb]:border-0
                            "
                        />
                        <h1 className="text-sm text-gray-300 flex text-nowrap">
                            {formatTime(currentTime)} / {formatTime(duration)}
                        </h1>

                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            onClick={toggleMute}
                            className="cursor-pointer gap-0 duration-300 hover:drop-shadow-[0px_0px_5px_#fe9a00] hover:text-amber-500"
                        >
                            {isMuted ? (
                                <IoMdVolumeOff size={25} />
                            ) : (
                                volume === 0 ?
                                    <IoMdVolumeMute size={25} /> 
                                : volume <= 50 ?
                                    <IoMdVolumeLow size={25} /> 
                                :
                                    <IoMdVolumeHigh size={25} />
                            )}
                        </button>
                        <input
                            type="range"
                            min="0"
                            max="100"
                            value={volume}
                            aria-label="Volume"
                            onChange={(e) => changeVolume(Number(e.target.value))}
                            style={{
                                background: `linear-gradient(to right, #f59e0b ${volume}%, #f9fafb ${volume}%)`
                            }}
                            className="
                                w-28 h-1
                                appearance-none
                                rounded-full
                                cursor-pointer

                                [&::-webkit-slider-thumb]:appearance-none
                                [&::-webkit-slider-thumb]:w-1
                                [&::-webkit-slider-thumb]:h-1
                                [&::-webkit-slider-thumb]:rounded-full
                                [&::-webkit-slider-thumb]:bg-amber-500

                                [&::-moz-range-thumb]:w-2
                                [&::-moz-range-thumb]:h-2
                                [&::-moz-range-thumb]:rounded-full
                                [&::-moz-range-thumb]:bg-amber-500
                                [&::-moz-range-thumb]:border-0
                            "
                        />
                        <button
                            type="button"
                            onClick={toggleFullscreen}
                            className="cursor-pointer gap-0 duration-300 hover:drop-shadow-[0px_0px_5px_#fe9a00] hover:text-amber-500"
                        >
                            <CgArrowsExpandLeft size={25} />
                        </button>
                    </div>
                </div>
            </div>
        </main>
    );
}