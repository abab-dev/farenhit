'use client';

import React from 'react';

import { ImageContentSlideType } from '@/types/slide';

import { TextLineBlock } from '../blocks/TextLineBlock';
import { SlideImageWrapper } from './SlideImageWrapper';

interface ImageCanvasProps {
    slide: ImageContentSlideType;
    updateSlide: (id: string, updates: Partial<ImageContentSlideType>) => void;
    activeSelection: { type: string; id: string | null; fieldKey?: string | null };
    setActiveSelection: (selection: { type: string; id: string | null; fieldKey?: string | null }) => void;
}

const ImageCanvas: React.FC<ImageCanvasProps> = ({ slide, updateSlide, activeSelection, setActiveSelection }) => {
    const isHeadingSelected =
        activeSelection.type === 'text-line-block' &&
        activeSelection.id === slide.id &&
        activeSelection.fieldKey === 'heading';

    const Content = (
        <div className='flex h-full w-full flex-col items-center justify-start p-6 pt-12'>
            {/* Conditional render: Only show if slide.heading exists */}
            {slide.heading && (
                <TextLineBlock
                    slide={slide}
                    value={slide.heading}
                    fieldKey='heading'
                    updateSlide={updateSlide}
                    isSelected={isHeadingSelected}
                    onSelect={() => setActiveSelection({ type: 'text-line-block', id: slide.id, fieldKey: 'heading' })}
                    placeholder='Your Heading...'
                    className='!text-2xl'
                />
            )}
        </div>
    );

    return (
        <div
            className='h-full w-full'
            style={{
                backgroundColor: slide.backgroundColor || '#ffffff',
                color: slide.textColor || '#000000'
            }}
            onClick={() => setActiveSelection({ type: 'slide', id: slide.id, fieldKey: null })}>
            <SlideImageWrapper slide={slide}>{Content}</SlideImageWrapper>
        </div>
    );
};

export { ImageCanvas };
