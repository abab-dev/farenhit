'use client';

import React, { useCallback, useEffect, useState } from 'react';

import { useRouter } from 'next/navigation';

import { ImagePresenter } from '@/components/presentation/ImagePresenter';
import { MultipleChoicePresenter } from '@/components/presentation/MultipleChoicePresenter';
import { TextContentPresenter } from '@/components/presentation/TextContentPresenter';
import { TextResponsePresenter } from '@/components/presentation/TextResponsePresenter';
import { VideoPresenter } from '@/components/presentation/VideoPresenter';
import { Button } from '@/registry/new-york-v4/ui/button';
import { Slide } from '@/types/slide';

import { ArrowLeft, ArrowRight, Expand, Shrink } from 'lucide-react';

const LOCAL_STORAGE_KEY = 'farenhit-presentation-data';

const PresentationPage = () => {
    const [slides, setSlides] = useState<Slide[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const router = useRouter();

    // --- Data Loading and Initialization ---
    useEffect(() => {
        try {
            const savedData = localStorage.getItem(LOCAL_STORAGE_KEY);
            if (savedData) {
                const parsedSlides = JSON.parse(savedData);
                if (Array.isArray(parsedSlides) && parsedSlides.length > 0) {
                    setSlides(parsedSlides);
                } else {
                    // No slides, redirect or show message
                    router.push('/'); // Redirect to editor if no slides
                }
            }
        } catch (error) {
            console.error('Failed to load presentation', error);
            router.push('/');
        }
    }, [router]);

    // --- Navigation Logic ---
    const goToNextSlide = useCallback(() => {
        setCurrentIndex((prev) => Math.min(prev + 1, slides.length - 1));
    }, [slides.length]);

    const goToPrevSlide = useCallback(() => {
        setCurrentIndex((prev) => Math.max(prev - 1, 0));
    }, []);

    // --- Keyboard Navigation ---
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'ArrowRight') {
                goToNextSlide();
            } else if (event.key === 'ArrowLeft') {
                goToPrevSlide();
            } else if (event.key === 'Escape') {
                router.push('/');
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [goToNextSlide, goToPrevSlide, router]);

    // --- Fullscreen Handling ---
    const toggleFullscreen = () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
            setIsFullscreen(true);
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
                setIsFullscreen(false);
            }
        }
    };

    useEffect(() => {
        const onFullscreenChange = () => {
            setIsFullscreen(!!document.fullscreenElement);
        };
        document.addEventListener('fullscreenchange', onFullscreenChange);
        return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
    }, []);

    // --- Rendering Logic ---
    const currentSlide = slides[currentIndex];
    if (!currentSlide) {
        return (
            <div className='flex h-screen w-screen items-center justify-center bg-gray-900 text-white'>
                Loading Presentation...
            </div>
        );
    }

    const renderSlide = (slide: Slide) => {
        switch (slide.type) {
            case 'multiple-choice':
                return <MultipleChoicePresenter slide={slide} />;
            case 'text-response':
                return <TextResponsePresenter slide={slide} />;
            case 'image':
                return <ImagePresenter slide={slide} />;
            case 'video':
                return <VideoPresenter slide={slide} />;
            case 'text-content':
                return <TextContentPresenter slide={slide} />;
            default:
                return <div>Unsupported slide type</div>;
        }
    };

    return (
        <div className='relative flex h-screen w-screen flex-col items-center justify-center overflow-hidden bg-gray-800'>
            {/* Main Slide Content */}
            <div className='relative h-full w-full'>{renderSlide(currentSlide)}</div>

            {/* Navigation Controls */}
            <div className='absolute right-4 bottom-4 left-4 z-50 flex items-center justify-between'>
                <div className='flex items-center gap-2 rounded-md bg-black/30 p-2'>
                    <Button
                        variant='ghost'
                        size='icon'
                        onClick={goToPrevSlide}
                        disabled={currentIndex === 0}
                        className='text-white hover:bg-white/20 hover:text-white disabled:text-gray-500'>
                        <ArrowLeft size={20} />
                    </Button>
                    <span className='text-sm font-medium text-white'>
                        {currentIndex + 1} / {slides.length}
                    </span>
                    <Button
                        variant='ghost'
                        size='icon'
                        onClick={goToNextSlide}
                        disabled={currentIndex === slides.length - 1}
                        className='text-white hover:bg-white/20 hover:text-white disabled:text-gray-500'>
                        <ArrowRight size={20} />
                    </Button>
                </div>
                <div className='rounded-md bg-black/30 p-2'>
                    <Button
                        variant='ghost'
                        size='icon'
                        onClick={toggleFullscreen}
                        className='text-white hover:bg-white/20 hover:text-white'>
                        {isFullscreen ? <Shrink size={20} /> : <Expand size={20} />}
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default PresentationPage;
