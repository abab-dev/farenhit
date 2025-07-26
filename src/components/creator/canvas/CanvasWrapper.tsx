'use client';

import React from 'react';

import { cn } from '@/lib/utils';
import { Slide } from '@/types/slide';

import { SlideImageWrapper } from './SlideImageWrapper';

interface CanvasWrapperProps {
    slide: Slide;
    setActiveSelection: (selection: { type: string; id: string | null; fieldKey?: string | null }) => void;
    children: React.ReactNode;
}

const CanvasWrapper: React.FC<CanvasWrapperProps> = ({ slide, setActiveSelection, children }) => {
    const wrapperStyle: React.CSSProperties = {};

    if (slide.backgroundColor) {
        wrapperStyle.backgroundColor = slide.backgroundColor;
    }
    if (slide.textColor) {
        wrapperStyle.color = slide.textColor;
    }
    if (slide.backgroundImageUrl) {
        wrapperStyle.backgroundImage = `url(${slide.backgroundImageUrl})`;
        wrapperStyle.backgroundSize = 'cover';
        wrapperStyle.backgroundPosition = 'center';
    }

    return (
        <div
            className={cn(
                'relative h-full w-full',
                !slide.backgroundColor && 'bg-background',
                !slide.textColor && 'text-foreground'
            )}
            style={wrapperStyle}
            onClick={() => setActiveSelection({ type: 'slide', id: slide.id, fieldKey: null })}>
            <SlideImageWrapper slide={slide}>{children}</SlideImageWrapper>
        </div>
    );
};

export { CanvasWrapper };
