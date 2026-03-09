import { useState, useCallback, useEffect, useRef } from 'react';
import { ProjectState, VideoClip, AudioTrack, TextLayer } from '../types/editor';

export function useEditor() {
  const [state, setState] = useState<ProjectState>({
    clips: [],
    audioTracks: [],
    textLayers: [],
    currentTime: 0,
    totalDuration: 0,
    isPlaying: false,
    showWatermark: true,
    selectedClipId: null,
  });

  const timerRef = useRef<number | null>(null);

  const addClip = useCallback((file: File) => {
    const url = URL.createObjectURL(file);
    const video = document.createElement('video');
    video.src = url;
    video.onloadedmetadata = () => {
      const duration = video.duration;
      const newClip: VideoClip = {
        id: Math.random().toString(36).substr(2, 9),
        file,
        url,
        duration,
        startTime: state.totalDuration,
        offset: 0,
        volume: 1,
        speed: 1,
        type: file.type.startsWith('image') ? 'image' : 'video',
      };
      setState(prev => ({
        ...prev,
        clips: [...prev.clips, newClip],
        totalDuration: prev.totalDuration + duration,
      }));
    };
  }, [state.totalDuration]);

  const addAudio = useCallback((file: File, type: 'music' | 'voiceover' = 'music') => {
    const url = URL.createObjectURL(file);
    const audio = new Audio(url);
    audio.onloadedmetadata = () => {
      const newAudio: AudioTrack = {
        id: Math.random().toString(36).substr(2, 9),
        file,
        url,
        duration: audio.duration,
        startTime: state.currentTime,
        volume: 1,
        type,
      };
      setState(prev => ({
        ...prev,
        audioTracks: [...prev.audioTracks, newAudio],
      }));
    };
  }, [state.currentTime]);

  const addText = useCallback(() => {
    const newText: TextLayer = {
      id: Math.random().toString(36).substr(2, 9),
      text: 'New Text',
      startTime: state.currentTime,
      duration: 3,
      x: 50,
      y: 50,
      fontSize: 24,
      color: '#ffffff',
    };
    setState(prev => ({
      ...prev,
      textLayers: [...prev.textLayers, newText],
    }));
  }, [state.currentTime]);

  const togglePlay = useCallback(() => {
    setState(prev => ({ ...prev, isPlaying: !prev.isPlaying }));
  }, []);

  const seek = useCallback((time: number) => {
    setState(prev => ({ ...prev, currentTime: Math.max(0, Math.min(time, prev.totalDuration)) }));
  }, []);

  const startRecording = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      const chunks: Blob[] = [];

      mediaRecorder.ondataavailable = (e) => chunks.push(e.data);
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/webm' });
        const file = new File([blob], `voiceover-${Date.now()}.webm`, { type: 'audio/webm' });
        addAudio(file, 'voiceover');
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      return mediaRecorder;
    } catch (err) {
      console.error('Failed to start recording', err);
      return null;
    }
  }, [addAudio]);

  useEffect(() => {
    if (state.isPlaying) {
      const start = performance.now();
      const initialTime = state.currentTime;
      
      const tick = () => {
        const now = performance.now();
        const elapsed = (now - start) / 1000;
        const nextTime = initialTime + elapsed;
        
        if (nextTime >= state.totalDuration) {
          setState(prev => ({ ...prev, currentTime: prev.totalDuration, isPlaying: false }));
        } else {
          setState(prev => ({ ...prev, currentTime: nextTime }));
          timerRef.current = requestAnimationFrame(tick);
        }
      };
      
      timerRef.current = requestAnimationFrame(tick);
    } else if (timerRef.current) {
      cancelAnimationFrame(timerRef.current);
    }
    
    return () => {
      if (timerRef.current) cancelAnimationFrame(timerRef.current);
    };
  }, [state.isPlaying, state.totalDuration]);

  return {
    state,
    setState,
    addClip,
    addAudio,
    addText,
    togglePlay,
    seek,
  };
}
