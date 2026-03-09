import { Type } from "@google/genai";

export interface VideoClip {
  id: string;
  file: File;
  url: string;
  duration: number;
  startTime: number;
  offset: number;
  volume: number;
  speed: number;
  type: 'video' | 'image';
  filter?: string;
  layer?: number;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
}

export interface AudioTrack {
  id: string;
  file?: File;
  url: string;
  duration: number;
  startTime: number;
  volume: number;
  type: 'music' | 'voiceover';
}

export interface TextLayer {
  id: string;
  text: string;
  startTime: number;
  duration: number;
  x: number;
  y: number;
  fontSize: number;
  color: string;
}

export interface ProjectState {
  clips: VideoClip[];
  audioTracks: AudioTrack[];
  textLayers: TextLayer[];
  currentTime: number;
  totalDuration: number;
  isPlaying: boolean;
  showWatermark: boolean;
  selectedClipId: string | null;
}
