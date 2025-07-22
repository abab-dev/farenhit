'use client';

import React from 'react';

import { Slide } from '@/types/slide';

import { SlideImageWrapper } from './SlideImageWrapper';

interface CanvasWrapperProps {
    slide: Slide;
    setActiveSelection: (selection: { type: string; id: string | null; fieldKey?: string | null }) => void;
    children: React.ReactNode;
}

const CanvasWrapper: React.FC<CanvasWrapperProps> = ({ slide, setActiveSelection, children }) => {
    return (
        <div
            className='h-full w-full'
            style={{
                backgroundColor: slide.backgroundColor || '#ffffff',
                color: slide.textColor || '#000000'
            }}
            onClick={() => setActiveSelection({ type: 'slide', id: slide.id, fieldKey: null })}>
            <SlideImageWrapper slide={slide}>{children}</SlideImageWrapper>
        </div>
    );
};

export { CanvasWrapper };
