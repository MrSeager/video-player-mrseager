"use client";
//Components
import { useRef, useState } from "react";
import YouTube, { YouTubePlayer } from "react-youtube";
//Icons
import { IoMdPlay, IoMdPause, IoMdSquare, IoMdVolumeHigh, IoMdVolumeOff, IoMdFastforward, IoMdResize } from "react-icons/io";

type VideoPlayerProps = {
    videoId: string;
};

export default function MainComponent({ videoId }: VideoPlayerProps) {
    const playerRef = useRef<YouTubePlayer | null>(null);
    const [isPlaying, setIsPlaying] = useState<boolean>(false);
    const [isMuted, setIsMuted] = useState<boolean>(false);
    const [volume, setVolume] = useState<number>(50);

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

    const toggleMute = () => {
        const player = playerRef.current;
        if (!player) return;

        if (player.isMuted()) {
            player.unMute();
        } else {
            player.mute();
        }

        setIsMuted(player.isMuted());
    };

    const changeVolume = (value: number) => {
        const player = playerRef.current;
        if (!player) return;

        player.setVolume(value);
        setVolume(value);
    };

    const toggleFullscreen = () => {
        const container = document.getElementById("video-container");

        if (!document.fullscreenElement) {
            container?.requestFullscreen();
        } else {
            document.exitFullscreen();
        }
    };

    return(
        <main className="w-full px-70">
            <div id="video-container" className="mx-auto rounded-lg overflow-hidden w-full max-w-[120rem] shadow-xl dark:shadow-amber-500/50">
                <YouTube
                    videoId={videoId}
                    className="w-full aspect-16/9"
                    iframeClassName="w-full h-full"
                    opts={{
                        width: "100%",
                        height: "100%",
                        playerVars: {
                            controls: 0,
                            rel: 0,
                            fs: 0,
                        },
                    }}
                    onReady={(event) => {
                        playerRef.current = event.target;
                    }}
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    onEnd={() => setIsPlaying(false)}
                />

                <div className="flex items-center justify-between gap-4 bg-gray-100 px-4 py-5 dark:bg-gray-800">
                    <div className="flex items-center gap-3">
                        <button 
                            onClick={skipBackward} 
                            title="Back 10 seconds"
                            className="cursor-pointer gap-0 duration-300 hover:drop-shadow-[0px_0px_5px_#fe9a00] hover:text-amber-500"
                        >
                            <IoMdFastforward size={25} className="rotate-180 -mx-1.5 duration-300" />
                        </button>
                        
                        <button
                            type="button"
                            onClick={togglePlay}
                            title={isPlaying ? 'Pause' : 'Play'}
                            className="cursor-pointer duration-300 aspect-1/1 p-1 hover:drop-shadow-[0px_0px_5px_#fe9a00] hover:text-amber-500"
                        >
                            {isPlaying ? 
                                <IoMdPause size={25} className="duration-300" /> : 
                                <IoMdPlay size={25} className="duration-300" />
                            }
                        </button>
                        
                        <button 
                            onClick={skipForward} 
                            title="Forward 10 seconds"
                            className="cursor-pointer gap-0 duration-300 hover:drop-shadow-[0px_0px_5px_#fe9a00] hover:text-amber-500"
                        >
                            <IoMdFastforward size={25} className="-mx-1.5 duration-300" />
                        </button>

                        <button 
                            onClick={stopVideo} 
                            title="Stop"
                            className="cursor-pointer gap-0 duration-300 hover:drop-shadow-[0px_0px_5px_#fe9a00] hover:text-amber-500"
                        >
                            <IoMdSquare size={25} className="duration-300" />
                        </button>
                    </div>
                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            onClick={toggleMute}
                            className="cursor-pointer gap-0 duration-300 hover:drop-shadow-[0px_0px_5px_#fe9a00] hover:text-amber-500"
                        >
                            {isMuted && volume > 0 ? (
                                <IoMdVolumeHigh size={25} />
                            ) : (
                                <IoMdVolumeOff size={25} />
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
                            <IoMdResize size={25} />
                        </button>
                    </div>
                </div>
            </div>
        </main>
    );
}