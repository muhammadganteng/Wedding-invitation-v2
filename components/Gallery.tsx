
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { supabase } from '../supabaseClient';
import { GalleryImage } from '../types';

const defaultImages = [
  "https://picsum.photos/seed/wedding1/800/1000",
  "https://picsum.photos/seed/wedding2/800/800",
  "https://picsum.photos/seed/wedding3/1000/800",
  "https://picsum.photos/seed/wedding4/800/1200",
  "https://picsum.photos/seed/wedding5/1200/800",
  "https://picsum.photos/seed/wedding6/800/1000",
];

const Gallery: React.FC = () => {
  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGallery = async () => {
      if (!supabase) {
        setImages(defaultImages);
        setLoading(false);
        return;
      }

      try {
        const { data, error } = await supabase
          .from('gallery')
          .select('url, label')
          .eq('category', 'story') 
          .order('id', { ascending: true });

        if (error) throw error;
        
        if (data && data.length > 0) {
          setImages(data.map(img => img.url));
        } else {
          setImages(defaultImages);
        }
      } catch (err) {
        console.error("Gagal mengambil galeri story:", err);
        setImages(defaultImages);
      } finally {
        setLoading(false);
      }
    };

    fetchGallery();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center p-20">
        <div className="w-12 h-12 border-4 border-[#98C1D9] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-6 p-4 max-w-6xl mx-auto">
      {images.map((src, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: index * 0.1 }}
          className={`relative group overflow-hidden ${index % 3 === 0 ? 'row-span-2' : ''}`}
        >
          {/* Organic frame applied to each gallery item */}
          <div className="w-full h-full watercolor-frame bg-white p-1">
            <img 
              src={src} 
              alt={`Our Love Story ${index + 1}`} 
              className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110 grayscale-[30%] group-hover:grayscale-0"
              loading="lazy"
            />
          </div>
          <div className="absolute inset-0 watercolor-frame bg-[#3D5A80]/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[1px] pointer-events-none">
            <span className="text-white font-serif italic text-xl tracking-widest px-4 border-b border-white/40 pb-2">Our Story</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default Gallery;
