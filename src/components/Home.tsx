import React from 'react';
import { Play, Plus, Video, Scissors, Music, Zap } from 'lucide-react';
import { motion } from 'motion/react';

interface HomeProps {
  onStartEditing: () => void;
}

export const Home: React.FC<HomeProps> = ({ onStartEditing }) => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 bg-gradient-to-b from-[#0a0a0b] to-[#151619] text-white">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-2xl"
      >
        <div className="w-20 h-20 bg-indigo-600 rounded-2xl flex items-center justify-center font-bold text-4xl italic mx-auto mb-8 shadow-2xl shadow-indigo-500/20">M</div>
        <h1 className="text-5xl font-bold tracking-tight mb-4">MobCut</h1>
        <p className="text-xl text-white/60 mb-12">
          The powerful, web-based video editor for creators. 
          Edit, trim, and enhance your videos with ease.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
            <Video className="w-8 h-8 text-indigo-400 mb-4 mx-auto" />
            <h3 className="font-semibold mb-2">Pro Editing</h3>
            <p className="text-sm text-white/40">Multi-track timeline and PiP support.</p>
          </div>
          <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
            <Music className="w-8 h-8 text-emerald-400 mb-4 mx-auto" />
            <h3 className="font-semibold mb-2">Audio Control</h3>
            <p className="text-sm text-white/40">Add music and record voiceovers.</p>
          </div>
          <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
            <Zap className="w-8 h-8 text-amber-400 mb-4 mx-auto" />
            <h3 className="font-semibold mb-2">Fast Export</h3>
            <p className="text-sm text-white/40">High-quality rendering in your browser.</p>
          </div>
        </div>

        <button 
          onClick={onStartEditing}
          className="bg-white text-black px-8 py-4 rounded-full text-lg font-bold hover:bg-white/90 transition-all transform hover:scale-105 active:scale-95 flex items-center gap-3 mx-auto shadow-xl shadow-white/10"
        >
          <Plus className="w-6 h-6" />
          Start New Project
        </button>
      </motion.div>
    </div>
  );
};
