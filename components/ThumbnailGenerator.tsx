import React, { useState, useCallback } from 'react';
import { generateThumbnail } from '../services/geminiService';
import Spinner from './Spinner';
import GeneratedThumbnail from './GeneratedThumbnail';
import { UploadIcon, PhotoIcon, XCircleIcon } from './Icons';

const ThumbnailGenerator: React.FC = () => {
  const [videoTitle, setVideoTitle] = useState<string>('');
  const [headshotFile, setHeadshotFile] = useState<File | null>(null);
  const [headshotPreview, setHeadshotPreview] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 4 * 1024 * 1024) { // 4MB limit
        setError('File size must be less than 4MB.');
        return;
      }
      setHeadshotFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setHeadshotPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      setError(null);
    }
  };

  const removeImage = () => {
    setHeadshotFile(null);
    setHeadshotPreview(null);
  };

  const handleSubmit = useCallback(async () => {
    if (!videoTitle || !headshotFile || !headshotPreview) {
      setError('Please provide both a video title and a headshot.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const base64Data = headshotPreview.split(',')[1];
      const mimeType = headshotFile.type;
      
      const resultBase64 = await generateThumbnail(videoTitle, base64Data, mimeType);
      
      if (resultBase64) {
        setGeneratedImage(`data:image/png;base64,${resultBase64}`);
      } else {
        throw new Error('The AI model did not return an image. Please try a different prompt or image.');
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'An unexpected error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [videoTitle, headshotFile, headshotPreview]);

  const isFormValid = videoTitle.trim() !== '' && headshotFile !== null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
      {/* Input Section */}
      <div className="bg-gray-800/50 p-6 sm:p-8 rounded-2xl border border-gray-700 shadow-lg">
        <div className="space-y-6">
          <div>
            <label htmlFor="video-title" className="block text-sm font-medium text-gray-300 mb-2">
              1. Enter Your Video Title
            </label>
            <input
              type="text"
              id="video-title"
              value={videoTitle}
              onChange={(e) => setVideoTitle(e.target.value)}
              placeholder="e.g., My Trip to Japan in 4K"
              className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              2. Upload Your Headshot
            </label>
            {!headshotPreview ? (
              <label htmlFor="file-upload" className="relative cursor-pointer flex justify-center w-full px-6 pt-5 pb-6 border-2 border-gray-600 border-dashed rounded-lg hover:border-blue-500 transition-colors">
                <div className="space-y-1 text-center">
                  <UploadIcon />
                  <div className="flex text-sm text-gray-400">
                    <p className="pl-1">Upload a file or drag and drop</p>
                  </div>
                  <p className="text-xs text-gray-500">PNG, JPG, WEBP up to 4MB</p>
                </div>
                <input id="file-upload" name="file-upload" type="file" className="sr-only" accept="image/png, image/jpeg, image/webp" onChange={handleFileChange} />
              </label>
            ) : (
              <div className="relative group">
                <img src={headshotPreview} alt="Headshot preview" className="w-full h-auto rounded-lg object-cover" />
                <button onClick={removeImage} className="absolute top-2 right-2 p-1 bg-black/50 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <XCircleIcon />
                </button>
              </div>
            )}
          </div>
          <button
            onClick={handleSubmit}
            disabled={!isFormValid || isLoading}
            className="w-full flex justify-center items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-500 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-all transform hover:scale-105 disabled:scale-100"
          >
            {isLoading ? 'Generating...' : '✨ Generate Thumbnail'}
          </button>
          {error && <p className="text-red-400 text-center text-sm">{error}</p>}
        </div>
      </div>

      {/* Output Section */}
      <div className="bg-gray-800/50 p-6 sm:p-8 rounded-2xl border border-gray-700 shadow-lg flex items-center justify-center">
        {isLoading ? (
          <Spinner />
        ) : generatedImage ? (
          <GeneratedThumbnail imageUrl={generatedImage} videoTitle={videoTitle} />
        ) : (
          <div className="w-full aspect-video bg-gray-900/50 rounded-lg flex flex-col items-center justify-center text-center text-gray-500 border-2 border-dashed border-gray-700">
            <PhotoIcon />
            <p className="mt-2 font-semibold">Your 16:9 thumbnail</p>
            <p className="text-sm">will appear here</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ThumbnailGenerator;