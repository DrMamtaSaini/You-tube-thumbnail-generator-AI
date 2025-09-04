
import React from 'react';
import { DownloadIcon } from './Icons';

interface GeneratedThumbnailProps {
  imageUrl: string;
  videoTitle: string;
}

const GeneratedThumbnail: React.FC<GeneratedThumbnailProps> = ({ imageUrl, videoTitle }) => {
  const downloadFileName = `thumbnail-${videoTitle.toLowerCase().replace(/\s+/g, '-').slice(0, 50)}.png`;

  return (
    <div className="w-full flex flex-col items-center gap-6 animate-fade-in">
      <div className="w-full aspect-video rounded-lg overflow-hidden shadow-2xl shadow-blue-500/20">
        <img src={imageUrl} alt="Generated YouTube thumbnail" className="w-full h-full object-cover" />
      </div>
      <a
        href={imageUrl}
        download={downloadFileName}
        className="w-full sm:w-auto inline-flex justify-center items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition-all transform hover:scale-105"
      >
        <DownloadIcon />
        Download Thumbnail
      </a>
    </div>
  );
};

export default GeneratedThumbnail;
