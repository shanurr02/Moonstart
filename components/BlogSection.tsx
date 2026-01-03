
import React from 'react';
import { BLOGS } from '../constants';

interface BlogSectionProps {
  onNavigate?: (page: any) => void;
}

const BlogSection: React.FC<BlogSectionProps> = ({ onNavigate }) => {
  return (
    <section className="max-w-7xl mx-auto py-12 px-4">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-slate-900">Featured <span className="text-orange-600">Blogs</span></h2>
        <p className="text-slate-500 mt-2">Explore the latest trends and updates in the real estate world.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {BLOGS.map((blog, i) => (
          <div 
            key={i} 
            onClick={() => onNavigate && onNavigate('single-blog')}
            className="bg-blue-50/50 rounded-3xl overflow-hidden group hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 cursor-pointer"
          >
            <div className="h-44 p-2">
              <img src={blog.image} className="w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-500" alt={blog.title} />
            </div>
            <div className="p-6 pt-2">
              <h3 className="text-sm font-bold text-slate-900 mb-2">{blog.title}</h3>
              <p className="text-[11px] text-slate-500 leading-relaxed mb-4 line-clamp-3">{blog.text}</p>
              <button className="text-[11px] font-bold text-orange-600 uppercase tracking-widest hover:text-orange-700 relative after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-0.5 after:bg-orange-600 hover:after:w-full after:transition-all">Read More</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BlogSection;
