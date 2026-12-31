//Components
import { Dispatch, RefObject, SetStateAction } from "react";
import YouTube, { YouTubePlayer } from "react-youtube";

interface PlayerSectionProps {
    videoId: string;
    playerRef: RefObject<YouTubePlayer | null>;
    setIsMuted: Dispatch<SetStateAction<boolean>>;
    setIsPlaying: Dispatch<SetStateAction<boolean>>;
}

export default function PlayerSection({ videoId, playerRef, setIsMuted, setIsPlaying }: PlayerSectionProps) {
    return(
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
                setIsMuted(event.target.isMuted());
            }}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnd={() => setIsPlaying(false)}
        />
    );
}