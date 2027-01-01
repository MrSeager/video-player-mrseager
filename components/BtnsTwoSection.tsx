//Icons
import { IoMdVolumeHigh, IoMdVolumeOff, IoMdVolumeMute, IoMdVolumeLow } from "react-icons/io";
import { CgArrowsExpandLeft } from "react-icons/cg";

interface BtnsTwoSectionProps {
    toggleMute: () => void;
    isMuted: boolean;
    volume: number;
    changeVolume: (value: number) => void;
    toggleFullscreen: () => void;
}

export default function BtnsTwoSection({ toggleMute, isMuted, volume, changeVolume, toggleFullscreen }: BtnsTwoSectionProps) {
    return(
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
    );
}