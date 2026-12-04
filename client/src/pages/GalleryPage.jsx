import React from 'react';
import Gallery from '../components/Gallery';

export const GalleryPage = ({ galleryItems, loading, onRetry }) => {
  return (
    <div className="pt-16 min-h-screen bg-[#050508] text-[#F8FAFC]">
      <Gallery items={galleryItems} loading={loading} onRetry={onRetry} />
    </div>
  );
};

export default GalleryPage;
