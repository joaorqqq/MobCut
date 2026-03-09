import React from 'react';
import { ProjectState } from '../../types/editor';
import { motion } from 'motion/react';

interface TimelineProps {
  state: ProjectState;
  onSeek: (time: number) => void;
}

export const Timeline: React.FC<TimelineProps> = ({ state, onSeek }) => {
  const pixelsPerSecond = 50;
  const timelineWidth = Math.max(state.totalDuration * pixelsPerSecond, 800);

  const handleTimelineClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left + e.currentTarget.scrollLeft;
    onSeek(x / pixelsPerSecond);
  };

  return (
    <div className="bg-[#151619] border-t border-white/10 h-64 flex flex-col overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 border-b border-white/5 bg-[#1a1b1e]">
        <span className="text-xs font-mono text-white/50">
          {formatTime(state.currentTime)} / {formatTime(state.totalDuration)}
        </span>
      </div>

      <div 
        className="flex-1 overflow-x-auto overflow-y-hidden relative select-none"
        onClick={handleTimelineClick}
      >
        <div 
          className="relative h-full" 
          style={{ width: timelineWidth }}
        >
          {/* Time Ruler */}
          <div className="h-6 border-b border-white/5 flex items-end">
            {Array.from({ length: Math.ceil(state.totalDuration) + 10 }).map((_, i) => (
              <div 
                key={i} 
                className="absolute border-l border-white/10 h-2"
                style={{ left: i * pixelsPerSecond }}
              >
                {i % 5 === 0 && (
                  <span className="absolute top-[-16px] left-1 text-[10px] text-white/30">
                    {i}s
                  </span>
                )}
              </div>
            ))}
          </div>

          {/* Clips Track */}
          <div className="h-16 mt-4 relative bg-white/5 rounded-md mx-2">
            {state.clips.map(clip => (
              <motion.div
                key={clip.id}
                className="absolute h-full bg-indigo-500/40 border border-indigo-400/50 rounded-sm overflow-hidden"
                style={{
                  left: clip.startTime * pixelsPerSecond,
                  width: clip.duration * pixelsPerSecond
                }}
              >
                <div className="px-2 py-1 text-[10px] text-white truncate font-medium">
                  {clip.file.name}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Audio Track */}
          <div className="h-12 mt-2 relative bg-white/5 rounded-md mx-2">
            {state.audioTracks.map(track => (
              <div
                key={track.id}
                className="absolute h-full bg-emerald-500/40 border border-emerald-400/50 rounded-sm"
                style={{
                  left: track.startTime * pixelsPerSecond,
                  width: track.duration * pixelsPerSecond
                }}
              >
                <div className="px-2 py-1 text-[10px] text-white truncate">
                  {track.type === 'voiceover' ? 'Voice' : 'Music'}
                </div>
              </div>
            ))}
          </div>

          {/* Playhead */}
          <div 
            className="absolute top-0 bottom-0 w-px bg-red-500 z-10 pointer-events-none"
            style={{ left: state.currentTime * pixelsPerSecond }}
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-red-500 rotate-45" />
          </div>
        </div>
      </div>
    </div>
  );
};

function formatTime(seconds: number) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  const ms = Math.floor((seconds % 1) * 100);
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${ms.toString().padStart(2, '0')}`;
}
