import React from 'react';
import { ShieldCheck, Award, ThumbsUp } from 'lucide-react';

const TrustBadges = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 items-center justify-center opacity-80 grayscale hover:grayscale-0 transition-all duration-500">
      <div className="flex flex-col items-center text-center p-4 border border-slate-200 rounded-lg hover:border-ite-gold hover:shadow-sm bg-white">
        <ShieldCheck className="w-10 h-10 text-ite-blue mb-2" />
        <span className="font-bold text-ite-blue text-sm">ARC Licensed</span>
        <span className="text-[10px] text-slate-500">USA & Int'l</span>
      </div>
      <div className="flex flex-col items-center text-center p-4 border border-slate-200 rounded-lg hover:border-ite-gold hover:shadow-sm bg-white">
        <Award className="w-10 h-10 text-ite-blue mb-2" />
        <span className="font-bold text-ite-blue text-sm">ASTA Member</span>
        <span className="text-[10px] text-slate-500">Trusted Society</span>
      </div>
      <div className="flex flex-col items-center text-center p-4 border border-slate-200 rounded-lg hover:border-ite-gold hover:shadow-sm bg-white">
        <ThumbsUp className="w-10 h-10 text-ite-blue mb-2" />
        <span className="font-bold text-ite-blue text-sm">BBB A+ Rating</span>
        <span className="text-[10px] text-slate-500">NY Chapter</span>
      </div>
      <div className="flex flex-col items-center text-center p-4 border border-slate-200 rounded-lg hover:border-ite-gold hover:shadow-sm bg-white">
        <span className="text-2xl font-bold text-ite-gold mb-1">30+</span>
        <span className="font-bold text-ite-blue text-sm">Years Experience</span>
        <span className="text-[10px] text-slate-500">Est. 1992</span>
      </div>
    </div>
  );
};

export default TrustBadges;
