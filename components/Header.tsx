
import React from 'react';

const Header: React.FC = () => (
  <header className="text-center w-full max-w-3xl">
    <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-purple-400 to-blue-500 text-transparent bg-clip-text">
      AI YouTube Thumbnail Generator
    </h1>
    <p className="mt-4 text-lg text-gray-400">
      Create stunning, click-worthy thumbnails in seconds. Just provide a title, upload a headshot, and let AI do the magic.
    </p>
  </header>
);

export default Header;
