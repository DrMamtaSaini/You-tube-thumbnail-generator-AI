
import React from 'react';
import Header from './components/Header';
import ThumbnailGenerator from './components/ThumbnailGenerator';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <Header />
      <main className="w-full max-w-7xl mt-8">
        <ThumbnailGenerator />
      </main>
      <footer className="w-full max-w-7xl mt-12 text-center text-gray-500 text-sm">
        <p>Powered by Gemini API</p>
      </footer>
    </div>
  );
};

export default App;
