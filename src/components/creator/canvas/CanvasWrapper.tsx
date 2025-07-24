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
    const wrapperStyle: React.CSSProperties = {
        backgroundColor: slide.backgroundColor || '#ffffff',
        color: slide.textColor || '#000000'
    };

    if (slide.backgroundImageUrl) {
        wrapperStyle.backgroundImage = `url(${slide.backgroundImageUrl})`;
        wrapperStyle.backgroundSize = 'cover';
        wrapperStyle.backgroundPosition = 'center';
    }

    return (
        <div
            className='relative h-full w-full'
            style={wrapperStyle}
            onClick={() => setActiveSelection({ type: 'slide', id: slide.id, fieldKey: null })}>
            <SlideImageWrapper slide={slide}>{children}</SlideImageWrapper>
        </div>
    );
};

export { CanvasWrapper };
