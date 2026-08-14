import React from 'react';
import { Instagram, Heart, MessageCircle, ExternalLink } from 'lucide-react';
import { INSTAGRAM_POSTS, REVIEWS } from '../data/instagram';

export const InstagramFeed: React.FC = () => {
  return (
    <section id="instagram" className="py-12 bg-[#FAF7F2] border-b border-[#EADFCF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Instagram Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold text-[#C2542C] tracking-widest uppercase mb-1">
              <Instagram className="w-4 h-4" /> Instagram Community
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1C1917]">
              @amai_experience
            </h2>
            <p className="text-xs text-[#5C5246] mt-1">
              Tag us in your food photos for a chance to be featured & receive a free Boba Tea voucher!
            </p>
          </div>

          <a
            href="https://www.instagram.com/amai_experience?igsh=NzR6dGVrM3ZrNDVu&utm_source=qr"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-xs shadow-md hover:opacity-90 transition-opacity cursor-pointer shrink-0"
          >
            <Instagram className="w-4 h-4" />
            <span>Follow @amai_experience</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Instagram Posts Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {INSTAGRAM_POSTS.map((post) => (
            <a
              key={post.id}
              href="https://www.instagram.com/amai_experience?igsh=NzR6dGVrM3ZrNDVu&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-3xl overflow-hidden border border-[#EADFCF] shadow-xs hover:shadow-xl transition-all duration-300 group flex flex-col justify-between"
            >
              <div className="relative h-64 overflow-hidden bg-[#1C1917]">
                <img
                  src={post.imageUrl}
                  alt="Amai Experience Instagram Photo"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 text-white font-bold text-sm">
                  <span className="flex items-center gap-1">
                    <Heart className="w-5 h-5 fill-white" /> {post.likes}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle className="w-5 h-5 fill-white" /> {post.comments}
                  </span>
                </div>
              </div>

              <div className="p-4 space-y-2">
                <span className="text-[10px] font-bold text-[#C2542C] tracking-wider uppercase block">
                  {post.tag} • {post.date}
                </span>
                <p className="text-xs text-[#5C5246] line-clamp-3 leading-relaxed">
                  {post.caption}
                </p>
              </div>
            </a>
          ))}
        </div>

        {/* Customer Reviews Spotlight */}
        <div className="pt-8 border-t border-[#EADFCF] space-y-6">
          <div className="text-center max-w-xl mx-auto">
            <h3 className="font-serif text-2xl font-bold text-[#1C1917]">What Our Guests Say</h3>
            <p className="text-xs text-[#786C5E] mt-1">Real reviews from Google Maps & Swiggy Dineout guests</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {REVIEWS.map((rev) => (
              <div key={rev.id} className="p-6 rounded-3xl bg-white border border-[#EADFCF] shadow-xs space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={rev.avatar}
                      alt={rev.author}
                      className="w-10 h-10 rounded-full object-cover border border-[#EADFCF]"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="font-serif font-bold text-sm text-[#1C1917]">{rev.author}</h4>
                      <p className="text-[10px] text-[#786C5E]">{rev.source} • {rev.date}</p>
                    </div>
                  </div>
                  <div className="flex text-amber-400">
                    {'★'.repeat(rev.rating)}
                  </div>
                </div>

                <p className="text-xs text-[#5C5246] leading-relaxed italic">
                  "{rev.comment}"
                </p>

                {rev.dishRecommended && (
                  <div className="pt-2 border-t border-[#F5EFE6] text-[11px] font-semibold text-[#C2542C]">
                    Recommended: {rev.dishRecommended}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
