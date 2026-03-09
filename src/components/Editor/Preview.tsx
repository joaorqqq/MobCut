import React, { useRef, useEffect } from 'react';
import { ProjectState } from '../types/editor';

interface PreviewProps {
  state: ProjectState;
}

export const Preview: React.FC<PreviewProps> = ({ state }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRefs = useRef<Map<string, HTMLVideoElement>>(new Map());

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = () => {
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Find active clips (supporting PiP)
      const activeClips = state.clips
        .filter(clip => state.currentTime >= clip.startTime && state.currentTime < clip.startTime + clip.duration)
        .sort((a, b) => (a.layer || 0) - (b.layer || 0));

      activeClips.forEach(clip => {
        let video = videoRefs.current.get(clip.id);
        if (!video) {
          video = document.createElement('video');
          video.src = clip.url;
          video.muted = true;
          videoRefs.current.set(clip.id, video);
        }

        const clipTime = (state.currentTime - clip.startTime) * clip.speed;
        if (Math.abs(video.currentTime - clipTime) > 0.1) {
          video.currentTime = clipTime;
        }

        ctx.save();
        if (clip.filter) ctx.filter = clip.filter;
        
        const x = clip.x !== undefined ? (clip.x / 100) * canvas.width : 0;
        const y = clip.y !== undefined ? (clip.y / 100) * canvas.height : 0;
        const w = clip.width !== undefined ? (clip.width / 100) * canvas.width : canvas.width;
        const h = clip.height !== undefined ? (clip.height / 100) * canvas.height : canvas.height;

        ctx.drawImage(video, x, y, w, h);
        ctx.restore();
      });

      // Draw text layers
      state.textLayers.forEach(text => {
        if (state.currentTime >= text.startTime && state.currentTime < text.startTime + text.duration) {
          ctx.font = `${text.fontSize}px Inter`;
          ctx.fillStyle = text.color;
          ctx.textAlign = 'center';
          ctx.fillText(text.text, (text.x / 100) * canvas.width, (text.y / 100) * canvas.height);
        }
      });

      // Watermark
      if (state.showWatermark) {
        ctx.font = '14px Inter';
        ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
        ctx.textAlign = 'right';
        ctx.fillText('MobCut', canvas.width - 20, canvas.height - 20);
      }
    };

    render();
  }, [state]);

  return (
    <div className="relative aspect-video bg-black rounded-lg overflow-hidden shadow-2xl border border-white/10">
      <canvas
        ref={canvasRef}
        width={1280}
        height={720}
        className="w-full h-full object-contain"
      />
    </div>
  );
};
