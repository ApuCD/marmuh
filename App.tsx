import React, { useState, useEffect, useCallback } from 'react';
import { Page } from './types';
import { COMIC_PAGES } from './constants';
import { generateComicImage } from './services/geminiService';
import { Spinner } from './components/Spinner';
import { ArrowIcon } from './components/ArrowIcon';

const App: React.FC = () => {
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [images, setImages] = useState<Record<number, string>>({});
  const [isGenerating, setIsGenerating] = useState(true);
  const [generationMessage, setGenerationMessage] = useState('ПОДКЛЮЧЕНИЕ К НЕЙРОСЕТИ...');
  const [error, setError] = useState<string | null>(null);

  const totalPages = COMIC_PAGES.length;
  const currentPage: Page = COMIC_PAGES[currentPageIndex];

  const generateAllImages = useCallback(async () => {
    setError(null);
    setIsGenerating(true);
    const newImages: Record<number, string> = {};

    try {
      for (let i = 0; i < totalPages; i++) {
        const page = COMIC_PAGES[i];
        setGenerationMessage(`ГЕНЕРАЦИЯ СТРАНИЦЫ ${i + 1} ИЗ ${totalPages}...`);
        
        const imageUrl = await generateComicImage(page.imagePrompt);
        newImages[i] = imageUrl;
        
        // A small delay between requests to be respectful of API rate limits
        await new Promise(resolve => setTimeout(resolve, 1000));
      }
      setImages(newImages);
    } catch (err) {
      console.error('Failed to generate comic images:', err);
      setError('Не удалось создать комикс. Возможно, вы превысили лимит запросов к API. Пожалуйста, подождите минуту и попробуйте обновить страницу.');
    } finally {
      setIsGenerating(false);
    }
  }, [totalPages]);

  useEffect(() => {
    generateAllImages();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const goToNextPage = () => {
    if (currentPageIndex < totalPages - 1) {
      setCurrentPageIndex(currentPageIndex + 1);
    }
  };

  const goToPrevPage = () => {
    if (currentPageIndex > 0) {
      setCurrentPageIndex(currentPageIndex - 1);
    }
  };

  if (isGenerating) {
    return (
      <div className="min-h-screen bg-stone-900 flex flex-col items-center justify-center">
        <Spinner message={generationMessage} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-stone-900 flex flex-col items-center justify-center text-center text-red-500 p-4">
        <h1 className="comic-title text-4xl text-red-600 mb-4">Ошибка</h1>
        <p className="text-xl text-stone-300">{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-900 text-stone-200 flex flex-col items-center justify-center p-4 selection:bg-red-800 selection:text-white">
      <div className="w-full max-w-4xl mx-auto flex flex-col items-center">
        <header className="w-full text-center mb-4">
          <h1 className="comic-title text-4xl md:text-6xl font-bold uppercase tracking-wider text-red-600 drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)]">
            Трагедия о Мармухе
          </h1>
          <p className="text-stone-400">Ведро мух и хранители</p>
        </header>

        <main className="w-full aspect-[3/4] max-w-lg bg-stone-800 border-4 border-stone-700 shadow-2xl shadow-black rounded-lg flex flex-col overflow-hidden relative">
          <div className="flex-grow bg-black flex items-center justify-center">
            {images[currentPageIndex] ? (
              <img
                src={images[currentPageIndex]}
                alt={`Illustration for page ${currentPageIndex + 1}`}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="text-center text-stone-500 p-4">
                <p>Изображение для этой страницы не найдено.</p>
              </div>
            )}
          </div>
          <div className="p-4 bg-stone-900/80 border-t-4 border-stone-700 backdrop-blur-sm">
            <p className="text-lg leading-relaxed text-stone-100">{currentPage.text}</p>
          </div>
        </main>

        <footer className="w-full max-w-lg mt-4 flex justify-between items-center">
          <button
            onClick={goToPrevPage}
            disabled={currentPageIndex === 0}
            className="px-6 py-2 bg-stone-700 text-stone-200 rounded-md hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
          >
            <ArrowIcon className="h-5 w-5 rotate-180" />
            Назад
          </button>
          <div className="text-lg font-bold text-stone-400">
            {currentPageIndex + 1} / {totalPages}
          </div>
          <button
            onClick={goToNextPage}
            disabled={currentPageIndex === totalPages - 1}
            className="px-6 py-2 bg-stone-700 text-stone-200 rounded-md hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
          >
            Вперед
            <ArrowIcon className="h-5 w-5" />
          </button>
        </footer>
      </div>
    </div>
  );
};

export default App;