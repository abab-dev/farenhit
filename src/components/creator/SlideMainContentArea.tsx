'use client';

import React from 'react';

import dynamic from 'next/dynamic';

import { Slide } from '@/types/slide';

import { ImageCanvas } from './canvas/ImageCanvas';
import { MultipleChoiceCanvas } from './canvas/MultipleChoiceCanvas';
import { TextResponseCanvas } from './canvas/TextResponseCanvas';
import { VideoCanvas } from './canvas/VideoCanvas';

const TextContentCanvas = dynamic(() => import('./canvas/TextContentCanvas').then((mod) => mod.TextContentCanvas), {
    ssr: false,
    loading: () => (
        <div className='flex h-full w-full items-center justify-center'>
            <p>Loading Editor...</p>
        </div>
    )
});

interface SlideMainContentAreaProps {
    slide: Slide;
    updateSlide: (id: string, updates: Partial<Slide>) => void;
    activeSelection: { type: string; id: string | null; fieldKey?: string | null };
    setActiveSelection: (selection: { type: string; id: string | null; fieldKey?: string | null }) => void;
}

const SlideMainContentArea: React.FC<SlideMainContentAreaProps> = ({
    slide,
    updateSlide,
    activeSelection,
    setActiveSelection
}) => {
    switch (slide.type) {
        case 'text-content':
            return (
                <TextContentCanvas
                    slide={slide}
                    updateSlide={updateSlide}
                    activeSelection={activeSelection}
                    setActiveSelection={setActiveSelection}
                />
            );
        case 'multiple-choice':
        case 'quiz-multiple-choice':
            return (
                <MultipleChoiceCanvas
                    slide={slide}
                    updateSlide={updateSlide}
                    activeSelection={activeSelection}
                    setActiveSelection={setActiveSelection}
                />
            );
        case 'text-response':
        case 'quiz-text-response':
            return (
                <TextResponseCanvas
                    slide={slide}
                    updateSlide={updateSlide}
                    activeSelection={activeSelection}
                    setActiveSelection={setActiveSelection}
                />
            );
        case 'image':
            return (
                <ImageCanvas
                    slide={slide}
                    updateSlide={updateSlide}
                    activeSelection={activeSelection}
                    setActiveSelection={setActiveSelection}
                />
            );
        case 'video':
            return (
                <VideoCanvas
                    slide={slide}
                    updateSlide={updateSlide}
                    activeSelection={activeSelection}
                    setActiveSelection={setActiveSelection}
                />
            );
        default:
            return (
                <div className='flex h-full w-full flex-col items-center justify-center p-8 text-center text-gray-500'>
                    <h2 className='mb-2 text-2xl font-bold'>Unsupported Slide Type</h2>
                    <p>Editor not implemented for {slide.type} yet.</p>
                </div>
            );
    }
};

export { SlideMainContentArea };
