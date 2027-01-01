interface ProgressBarSectionProps{
    duration: number;
    currentTime: number;
    seekVideo: (time: number) => void;
    formatTime: (seconds: number) => string;
}

export default function ProgressBarSection({ duration, currentTime, seekVideo, formatTime }: ProgressBarSectionProps) {
    return(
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
    );
}