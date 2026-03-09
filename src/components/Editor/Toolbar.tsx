import React from 'react';
import { 
  Video, 
  Music, 
  Type, 
  Mic, 
  Layers, 
  Scissors, 
  Plus, 
  Download,
  Play,
  Pause,
  SkipBack,
  Volume2,
  Zap,
  Type as TextIcon
} from 'lucide-react';
import { useDropzone } from 'react-dropzone';

interface ToolbarProps {
  onAddClip: (file: File) => void;
  onAddAudio: (file: File) => void;
  onAddText: () => void;
  onTogglePlay: () => void;
  onExport: () => void;
  isPlaying: boolean;
  onStartRecording: () => Promise<MediaRecorder | null>;
}

export const Toolbar: React.FC<ToolbarProps> = ({
  onAddClip,
  onAddAudio,
  onAddText,
  onTogglePlay,
  onExport,
  isPlaying,
  onStartRecording
}) => {
  const [isRecording, setIsRecording] = React.useState(false);
  const recorderRef = React.useRef<MediaRecorder | null>(null);

  const handleRecordClick = async () => {
    if (isRecording) {
      recorderRef.current?.stop();
      setIsRecording(false);
    } else {
      const recorder = await onStartRecording();
      if (recorder) {
        recorderRef.current = recorder;
        setIsRecording(true);
      }
    }
  };

  const { getRootProps, getInputProps } = useDropzone({
    accept: {
      'video/*': [],
      'image/*': []
    },
    onDrop: files => files.forEach(onAddClip)
  });

  return (
    <div className="flex flex-col w-full items-center gap-6">
      <div {...getRootProps()} className="cursor-pointer p-2 hover:bg-white/5 dark:hover:bg-black/5 rounded-lg transition-colors group relative">
        <input {...getInputProps()} />
        <Plus className="w-6 h-6 text-white/70 group-hover:text-white" />
        <span className="absolute left-full ml-2 px-2 py-1 bg-black text-[10px] text-white rounded opacity-0 group-hover:opacity-100 whitespace-nowrap z-50">Add Media</span>
      </div>

      <button 
        onClick={() => onAddText()}
        className="p-2 hover:bg-white/5 dark:hover:bg-black/5 rounded-lg transition-colors group relative"
      >
        <TextIcon className="w-6 h-6 text-white/70 dark:text-black/70 group-hover:text-white dark:group-hover:text-black" />
        <span className="absolute left-full ml-2 px-2 py-1 bg-black text-[10px] text-white rounded opacity-0 group-hover:opacity-100 whitespace-nowrap z-50">Add Text</span>
      </button>

      <button className="p-2 hover:bg-white/5 dark:hover:bg-black/5 rounded-lg transition-colors group relative">
        <Music className="w-6 h-6 text-white/70 dark:text-black/70 group-hover:text-white dark:group-hover:text-black" />
        <span className="absolute left-full ml-2 px-2 py-1 bg-black text-[10px] text-white rounded opacity-0 group-hover:opacity-100 whitespace-nowrap z-50">Add Music</span>
      </button>

      <button 
        onClick={handleRecordClick}
        className={`p-2 rounded-lg transition-colors group relative ${isRecording ? 'bg-red-500/20 text-red-500' : 'hover:bg-white/5 dark:hover:bg-black/5 text-white/70 dark:text-black/70'}`}
      >
        <Mic className={`w-6 h-6 ${isRecording ? 'animate-pulse' : 'group-hover:text-white dark:group-hover:text-black'}`} />
        <span className="absolute left-full ml-2 px-2 py-1 bg-black text-[10px] text-white rounded opacity-0 group-hover:opacity-100 whitespace-nowrap z-50">
          {isRecording ? 'Stop Recording' : 'Record Voice'}
        </span>
      </button>

      <button className="p-2 hover:bg-white/5 dark:hover:bg-black/5 rounded-lg transition-colors group relative">
        <Zap className="w-6 h-6 text-white/70 dark:text-black/70 group-hover:text-white dark:group-hover:text-black" />
        <span className="absolute left-full ml-2 px-2 py-1 bg-black text-[10px] text-white rounded opacity-0 group-hover:opacity-100 whitespace-nowrap z-50">Effects</span>
      </button>

      <div className="mt-auto flex flex-col gap-4 items-center">
        <button 
          onClick={onTogglePlay}
          className="w-10 h-10 bg-indigo-600 hover:bg-indigo-500 rounded-full flex items-center justify-center transition-all active:scale-95 shadow-lg shadow-indigo-500/20"
        >
          {isPlaying ? <Pause className="w-5 h-5 text-white fill-white" /> : <Play className="w-5 h-5 text-white fill-white ml-0.5" />}
        </button>

        <button 
          onClick={onExport}
          className="p-2 hover:bg-white/5 dark:hover:bg-black/5 rounded-lg transition-colors group relative"
        >
          <Download className="w-6 h-6 text-white/70 dark:text-black/70 group-hover:text-white dark:group-hover:text-black" />
          <span className="absolute left-full ml-2 px-2 py-1 bg-black text-[10px] text-white rounded opacity-0 group-hover:opacity-100 whitespace-nowrap z-50">Export</span>
        </button>
      </div>
    </div>
  );
};
