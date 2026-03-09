/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useEditor } from './hooks/useEditor';
import { Preview } from './components/Editor/Preview';
import { Timeline } from './components/Editor/Timeline';
import { Toolbar } from './components/Editor/Toolbar';
import { Home } from './components/Home';
import { Settings as SettingsPage } from './components/Settings';
import { 
  Settings, 
  Share2, 
  Home as HomeIcon,
  Video as VideoIcon,
  Maximize2,
  Plus
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type View = 'home' | 'editor' | 'settings';

export default function App() {
  const { state, addClip, addAudio, addText, togglePlay, seek, setState, startRecording } = useEditor();
  const [currentView, setCurrentView] = useState<View>('home');
  const [activeTab, setActiveTab] = useState<'edit' | 'settings'>('edit');
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.classList.add('light');
      document.body.classList.add('light');
    } else {
      document.documentElement.classList.remove('light');
      document.body.classList.remove('light');
    }
  }, [theme]);

  const handleExport = () => {
    alert('Exporting video... (In a real app, this would use MediaRecorder or FFmpeg.wasm)');
  };

  const renderContent = () => {
    switch (currentView) {
      case 'home':
        return <Home onStartEditing={() => setCurrentView('editor')} />;
      case 'settings':
        return <SettingsPage theme={theme} setTheme={setTheme} />;
      case 'editor':
        return (
          <div className="flex-1 flex flex-col min-w-0">
            {/* Workspace */}
            <main className="flex-1 flex overflow-hidden">
              {/* Left Panel: Assets/Tools */}
              <div className="w-72 border-r border-white/10 dark:border-black/10 bg-[#151619] dark:bg-white flex flex-col">
                <div className="p-4 border-b border-white/5 dark:border-black/5">
                  <div className="flex bg-white/5 dark:bg-black/5 p-1 rounded-lg">
                    <button 
                      onClick={() => setActiveTab('edit')}
                      className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-all ${activeTab === 'edit' ? 'bg-white/10 dark:bg-black/10 text-white dark:text-black' : 'text-white/40 dark:text-black/40 hover:text-white/60'}`}
                    >
                      Assets
                    </button>
                    <button 
                      onClick={() => setActiveTab('settings')}
                      className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-all ${activeTab === 'settings' ? 'bg-white/10 dark:bg-black/10 text-white dark:text-black' : 'text-white/40 dark:text-black/40 hover:text-white/60'}`}
                    >
                      Properties
                    </button>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto p-4">
                  {activeTab === 'edit' ? (
                    <div className="space-y-4">
                      <h3 className="text-[10px] uppercase tracking-widest text-white/30 dark:text-black/30 font-bold">Media Library</h3>
                      {state.clips.length === 0 ? (
                        <div className="border-2 border-dashed border-white/5 dark:border-black/5 rounded-xl p-8 text-center">
                          <p className="text-xs text-white/20 dark:text-black/20">No media yet</p>
                        </div>
                      ) : (
                        <div className="grid grid-cols-2 gap-2">
                          {state.clips.map(clip => (
                            <div key={clip.id} className="aspect-video bg-white/5 dark:bg-black/5 rounded-lg overflow-hidden border border-white/10 dark:border-black/10 relative group">
                              {clip.type === 'video' ? (
                                <video src={clip.url} className="w-full h-full object-cover opacity-60" />
                              ) : (
                                <img src={clip.url} className="w-full h-full object-cover opacity-60" referrerPolicy="no-referrer" />
                              )}
                              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <button 
                                  onClick={() => addClip(clip.file)}
                                  className="p-1.5 bg-white/10 rounded-full hover:bg-white/20"
                                >
                                  <PlusIcon className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {state.selectedClipId ? (
                        <>
                          <div className="space-y-3">
                            <label className="text-[10px] uppercase tracking-widest text-white/30 dark:text-black/30 font-bold">Clip Properties</label>
                            <div className="space-y-4">
                              <div className="space-y-1">
                                <div className="flex justify-between text-[10px] text-white/50 dark:text-black/50">
                                  <span>Volume</span>
                                  <span>{Math.round((state.clips.find(c => c.id === state.selectedClipId)?.volume || 1) * 100)}%</span>
                                </div>
                                <input 
                                  type="range" min="0" max="2" step="0.1" 
                                  value={state.clips.find(c => c.id === state.selectedClipId)?.volume || 1}
                                  onChange={(e) => {
                                    const val = parseFloat(e.target.value);
                                    setState(prev => ({
                                      ...prev,
                                      clips: prev.clips.map(c => c.id === state.selectedClipId ? { ...c, volume: val } : c)
                                    }));
                                  }}
                                  className="w-full accent-indigo-500"
                                />
                              </div>

                              <div className="space-y-1">
                                <div className="flex justify-between text-[10px] text-white/50 dark:text-black/50">
                                  <span>Speed</span>
                                  <span>{state.clips.find(c => c.id === state.selectedClipId)?.speed || 1}x</span>
                                </div>
                                <input 
                                  type="range" min="0.25" max="4" step="0.25" 
                                  value={state.clips.find(c => c.id === state.selectedClipId)?.speed || 1}
                                  onChange={(e) => {
                                    const val = parseFloat(e.target.value);
                                    setState(prev => ({
                                      ...prev,
                                      clips: prev.clips.map(c => c.id === state.selectedClipId ? { ...c, speed: val } : c)
                                    }));
                                  }}
                                  className="w-full accent-indigo-500"
                                />
                              </div>

                              <div className="space-y-1">
                                <label className="text-[10px] text-white/50 dark:text-black/50">Filter</label>
                                <select 
                                  value={state.clips.find(c => c.id === state.selectedClipId)?.filter || 'none'}
                                  onChange={(e) => {
                                    const val = e.target.value;
                                    setState(prev => ({
                                      ...prev,
                                      clips: prev.clips.map(c => c.id === state.selectedClipId ? { ...c, filter: val === 'none' ? undefined : val } : c)
                                    }));
                                  }}
                                  className="w-full bg-white/5 dark:bg-black/5 border border-white/10 dark:border-black/10 rounded-lg px-2 py-1.5 text-xs"
                                >
                                  <option value="none">None</option>
                                  <option value="grayscale(100%)">Grayscale</option>
                                  <option value="sepia(100%)">Sepia</option>
                                  <option value="invert(100%)">Invert</option>
                                  <option value="blur(5px)">Blur</option>
                                  <option value="brightness(150%)">Bright</option>
                                </select>
                              </div>
                            </div>
                          </div>
                          <div className="h-px bg-white/5 dark:bg-black/5" />
                        </>
                      ) : null}

                      <div className="space-y-3">
                        <label className="text-[10px] uppercase tracking-widest text-white/30 dark:text-black/30 font-bold">Project Settings</label>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-white/70 dark:text-black/70">Watermark</span>
                          <button 
                            onClick={() => setState(prev => ({ ...prev, showWatermark: !prev.showWatermark }))}
                            className={`w-8 h-4 rounded-full transition-colors relative ${state.showWatermark ? 'bg-indigo-600' : 'bg-white/10 dark:bg-black/10'}`}
                          >
                            <div className={`absolute top-0.5 w-3 h-3 bg-white rounded-full transition-all ${state.showWatermark ? 'left-4.5' : 'left-0.5'}`} />
                          </button>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <label className="text-[10px] uppercase tracking-widest text-white/30 dark:text-black/30 font-bold">Canvas Size</label>
                        <select className="w-full bg-white/5 dark:bg-black/5 border border-white/10 dark:border-black/10 rounded-lg px-3 py-2 text-xs text-white/70 dark:text-black/70 focus:outline-none focus:border-indigo-500">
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
              <div className="flex-1 flex flex-col bg-[#0a0a0b] dark:bg-white/5 p-8">
                <div className="flex-1 flex items-center justify-center relative">
                  <div className="w-full max-w-4xl">
                    <Preview state={state} />
                    
                    {/* Quick Controls */}
                    <div className="mt-6 flex items-center justify-center gap-8">
                      <button className="p-2 hover:bg-white/5 dark:hover:bg-black/5 rounded-full transition-colors">
                        <SkipBackIcon className="w-5 h-5 text-white/40 dark:text-black/40" />
                      </button>
                      <button 
                        onClick={togglePlay}
                        className="w-14 h-14 bg-white dark:bg-black text-black dark:text-white rounded-full flex items-center justify-center hover:scale-105 transition-transform active:scale-95 shadow-xl"
                      >
                        {state.isPlaying ? <PauseIcon className="w-6 h-6 fill-current" /> : <PlayIcon className="w-6 h-6 fill-current ml-1" />}
                      </button>
                      <button className="p-2 hover:bg-white/5 dark:hover:bg-black/5 rounded-full transition-colors">
                        <Maximize2 className="w-5 h-5 text-white/40 dark:text-black/40" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </main>

            {/* Timeline Area */}
            <Timeline 
              state={state} 
              onSeek={seek} 
              onSelectClip={(id) => {
                setState(prev => ({ ...prev, selectedClipId: id }));
                if (id) setActiveTab('settings');
              }}
            />
          </div>
        );
    }
  };

  return (
    <div className={`flex h-screen bg-[#0a0a0b] dark:bg-white text-white dark:text-black font-sans overflow-hidden transition-colors duration-300`}>
      {/* Sidebar Toolbar */}
      <div className="flex flex-col w-16 bg-[#1a1b1e] dark:bg-black/5 border-r border-white/10 dark:border-black/10 py-4 items-center gap-6">
        <button 
          onClick={() => setCurrentView('home')}
          className={`p-2 rounded-lg transition-colors group relative ${currentView === 'home' ? 'bg-indigo-600 text-white' : 'hover:bg-white/5 dark:hover:bg-black/5 text-white/70 dark:text-black/70'}`}
        >
          <HomeIcon className="w-6 h-6" />
          <span className="absolute left-full ml-2 px-2 py-1 bg-black text-[10px] text-white rounded opacity-0 group-hover:opacity-100 whitespace-nowrap z-50">Home</span>
        </button>

        <button 
          onClick={() => setCurrentView('editor')}
          className={`p-2 rounded-lg transition-colors group relative ${currentView === 'editor' ? 'bg-indigo-600 text-white' : 'hover:bg-white/5 dark:hover:bg-black/5 text-white/70 dark:text-black/70'}`}
        >
          <VideoIcon className="w-6 h-6" />
          <span className="absolute left-full ml-2 px-2 py-1 bg-black text-[10px] text-white rounded opacity-0 group-hover:opacity-100 whitespace-nowrap z-50">Editor</span>
        </button>

        <button 
          onClick={() => setCurrentView('settings')}
          className={`p-2 rounded-lg transition-colors group relative ${currentView === 'settings' ? 'bg-indigo-600 text-white' : 'hover:bg-white/5 dark:hover:bg-black/5 text-white/70 dark:text-black/70'}`}
        >
          <Settings className="w-6 h-6" />
          <span className="absolute left-full ml-2 px-2 py-1 bg-black text-[10px] text-white rounded opacity-0 group-hover:opacity-100 whitespace-nowrap z-50">Settings</span>
        </button>

        {currentView === 'editor' && (
          <div className="mt-4 pt-4 border-t border-white/10 dark:border-black/10 flex flex-col items-center gap-6">
            <Toolbar 
              onAddClip={addClip}
              onAddAudio={addAudio}
              onAddText={addText}
              onTogglePlay={togglePlay}
              onExport={handleExport}
              isPlaying={state.isPlaying}
              onStartRecording={startRecording}
            />
          </div>
        )}
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-14 border-b border-white/10 dark:border-black/10 flex items-center justify-between px-6 bg-[#151619] dark:bg-white">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-lg italic text-white">M</div>
            <h1 className="text-lg font-semibold tracking-tight dark:text-black">MobCut</h1>
            <div className="h-4 w-px bg-white/10 dark:bg-black/10 mx-2" />
            <span className="text-xs text-white/40 dark:text-black/40 font-mono">
              {currentView.charAt(0).toUpperCase() + currentView.slice(1)}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-white/5 dark:hover:bg-black/5 rounded-full transition-colors">
              <Share2 className="w-4 h-4 text-white/60 dark:text-black/60" />
            </button>
            <div className="h-8 w-px bg-white/10 dark:bg-black/10 mx-1" />
            <button className="bg-white dark:bg-black text-black dark:text-white px-4 py-1.5 rounded-full text-sm font-medium hover:bg-white/90 dark:hover:bg-black/90 transition-colors">
              Save
            </button>
          </div>
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
            className="flex-1 flex flex-col overflow-hidden"
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function PlusIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M5 12h14"/><path d="M12 5v14"/></svg>
  );
}

function SkipBackIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M19 20 9 12l10-8v16Z"/><line x1="5" x2="5" y1="19" y2="5"/></svg>
  );
}

function PlayIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><polygon points="6 3 20 12 6 21 6 3"/></svg>
  );
}

function PauseIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="4" height="16" x="6" y="4" rx="1"/><rect width="4" height="16" x="14" y="4" rx="1"/></svg>
  );
}

function Plus({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M5 12h14"/><path d="M12 5v14"/></svg>
  );
}
