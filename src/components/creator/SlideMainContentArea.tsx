'use client';

import React from 'react';

import { Slide } from '@/types/slide';

import { MultipleChoiceCanvas } from './canvas/MultipleChoiceCanvas';
import { TextResponseCanvas } from './canvas/TextResponseCanvas';

interface SlideMainContentAreaProps {
    slide: Slide;
    updateSlide: (id: string, updates: Partial<Slide>) => void;
    activeSelection: { type: string; id: string | null };
    setActiveSelection: (selection: { type: string; id: string | null }) => void;
}

const SlideMainContentArea: React.FC<SlideMainContentAreaProps> = ({
    slide,
    updateSlide,
    activeSelection,
    setActiveSelection
}) => {
    switch (slide.type) {
        case 'multiple-choice':
            return (
                <MultipleChoiceCanvas
                    slide={slide}
                    updateSlide={updateSlide}
                    activeSelection={activeSelection}
                    setActiveSelection={setActiveSelection}
                />
            );
        case 'text-response':
            return (
                <TextResponseCanvas
                    slide={slide}
                    updateSlide={updateSlide}
                    activeSelection={activeSelection}
                    setActiveSelection={setActiveSelection}
                />
            );
        case 'text-content':
            return (
                <div className='flex h-full w-full flex-col items-center justify-center p-8 text-center'>
                    <h2 className='mb-4 text-4xl font-bold'>{slide.title}</h2>
                    <p className='text-xl text-gray-600'>This is a content slide.</p>
                </div>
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
