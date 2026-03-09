/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useEditor } from './hooks/useEditor';
import { Preview } from './components/Editor/Preview';
import { Timeline } from './components/Editor/Timeline';
import { Toolbar } from './components/Editor/Toolbar';
import { 
  Settings, 
  Share2, 
  HelpCircle, 
  Maximize2,
  Volume2,
  Scissors,
  Layers,
  Clock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const { state, addClip, addAudio, addText, togglePlay, seek, setState, startRecording } = useEditor();
  const [activeTab, setActiveTab] = useState<'edit' | 'settings'>('edit');

  const handleExport = () => {
    alert('Exporting video... (In a real app, this would use MediaRecorder or FFmpeg.wasm)');
  };

  return (
    <div className="flex h-screen bg-[#0a0a0b] text-white font-sans overflow-hidden">
      {/* Sidebar Toolbar */}
      <Toolbar 
        onAddClip={addClip}
        onAddAudio={addAudio}
        onAddText={addText}
        onTogglePlay={togglePlay}
        onExport={handleExport}
        isPlaying={state.isPlaying}
        onStartRecording={startRecording}
      />

      {/* Main Editor Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-14 border-b border-white/10 flex items-center justify-between px-6 bg-[#151619]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-lg italic">M</div>
            <h1 className="text-lg font-semibold tracking-tight">MobCut</h1>
            <div className="h-4 w-px bg-white/10 mx-2" />
            <span className="text-xs text-white/40 font-mono">Untitled Project</span>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-white/5 rounded-full transition-colors">
              <Share2 className="w-4 h-4 text-white/60" />
            </button>
            <button className="p-2 hover:bg-white/5 rounded-full transition-colors">
              <Settings className="w-4 h-4 text-white/60" />
            </button>
            <div className="h-8 w-px bg-white/10 mx-1" />
            <button className="bg-white text-black px-4 py-1.5 rounded-full text-sm font-medium hover:bg-white/90 transition-colors">
              Save
            </button>
          </div>
        </header>

        {/* Workspace */}
        <main className="flex-1 flex overflow-hidden">
          {/* Left Panel: Assets/Tools */}
          <div className="w-72 border-r border-white/10 bg-[#151619] flex flex-col">
            <div className="p-4 border-b border-white/5">
              <div className="flex bg-white/5 p-1 rounded-lg">
                <button 
                  onClick={() => setActiveTab('edit')}
                  className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-all ${activeTab === 'edit' ? 'bg-white/10 text-white' : 'text-white/40 hover:text-white/60'}`}
                >
                  Assets
                </button>
                <button 
                  onClick={() => setActiveTab('settings')}
                  className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-all ${activeTab === 'settings' ? 'bg-white/10 text-white' : 'text-white/40 hover:text-white/60'}`}
                >
                  Properties
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              {activeTab === 'edit' ? (
                <div className="space-y-4">
                  <h3 className="text-[10px] uppercase tracking-widest text-white/30 font-bold">Media Library</h3>
                  {state.clips.length === 0 ? (
                    <div className="border-2 border-dashed border-white/5 rounded-xl p-8 text-center">
                      <p className="text-xs text-white/20">No media yet</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-2">
                      {state.clips.map(clip => (
                        <div key={clip.id} className="aspect-video bg-white/5 rounded-lg overflow-hidden border border-white/10 relative group">
                          {clip.type === 'video' ? (
                            <video src={clip.url} className="w-full h-full object-cover opacity-60" />
                          ) : (
                            <img src={clip.url} className="w-full h-full object-cover opacity-60" referrerPolicy="no-referrer" />
                          )}
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <button className="p-1.5 bg-white/10 rounded-full hover:bg-white/20">
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="space-y-3">
                    <label className="text-[10px] uppercase tracking-widest text-white/30 font-bold">Project Settings</label>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-white/70">Watermark</span>
                      <button 
                        onClick={() => setState(prev => ({ ...prev, showWatermark: !prev.showWatermark }))}
                        className={`w-8 h-4 rounded-full transition-colors relative ${state.showWatermark ? 'bg-indigo-600' : 'bg-white/10'}`}
                      >
                        <div className={`absolute top-0.5 w-3 h-3 bg-white rounded-full transition-all ${state.showWatermark ? 'left-4.5' : 'left-0.5'}`} />
                      </button>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <label className="text-[10px] uppercase tracking-widest text-white/30 font-bold">Canvas Size</label>
                    <select className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white/70 focus:outline-none focus:border-indigo-500">
                      <option>16:9 (YouTube)</option>
                      <option>9:16 (TikTok/Reels)</option>
                      <option>1:1 (Instagram)</option>
                    </select>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Preview Area */}
          <div className="flex-1 flex flex-col bg-[#0a0a0b] p-8">
            <div className="flex-1 flex items-center justify-center relative">
              <div className="w-full max-w-4xl">
                <Preview state={state} />
                
                {/* Quick Controls */}
                <div className="mt-6 flex items-center justify-center gap-8">
                  <button className="p-2 hover:bg-white/5 rounded-full transition-colors">
                    <SkipBack className="w-5 h-5 text-white/40" />
                  </button>
                  <button 
                    onClick={togglePlay}
                    className="w-14 h-14 bg-white text-black rounded-full flex items-center justify-center hover:scale-105 transition-transform active:scale-95 shadow-xl"
                  >
                    {state.isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-1" />}
                  </button>
                  <button className="p-2 hover:bg-white/5 rounded-full transition-colors">
                    <Maximize2 className="w-5 h-5 text-white/40" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Timeline Area */}
        <Timeline state={state} onSeek={seek} />
      </div>
    </div>
  );
}

function Plus({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M5 12h14"/><path d="M12 5v14"/></svg>
  );
}
