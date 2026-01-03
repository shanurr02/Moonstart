
import React from 'react';

const VideoReview: React.FC = () => {
  return (
    <section className="bg-white py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h3 className="text-lg font-bold text-slate-900 mb-1">Video reviews</h3>
        <div className="w-12 h-1 bg-blue-600 rounded-full mb-8"></div>

        <div className="relative group rounded-3xl overflow-hidden shadow-2xl h-[300px] cursor-pointer">
          <img src="https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=1500&q=80" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="Video Review" />
          <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors"></div>
          
          {/* Shimmer overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none"></div>

          {/* Play Button */}
          <div className="absolute inset-0 m-auto w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform">
            <span className="text-slate-900 text-2xl ml-1">▶</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoReview;
