//Icons
import { IoMdPlay, IoMdPause, IoMdSquare, IoMdFastforward } from "react-icons/io";

interface BtnsOneSectionProps{
    skipBackward: () => void;
    togglePlay: () => void;
    isPlaying: boolean;
    skipForward: () => void;
    stopVideo: () => void;
}

export default function BtnsOneSection({ skipBackward, togglePlay, isPlaying, skipForward, stopVideo }: BtnsOneSectionProps) {
    return(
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
    );
}