'use client';

import React from 'react';

import { ImageContentSlideType } from '@/types/slide';

import { TextLineBlock } from '../blocks/TextLineBlock';
import { CanvasWrapper } from './CanvasWrapper';

interface ImageCanvasProps {
    slide: ImageContentSlideType;
    activeSelection: { type: string; id: string | null; fieldKey?: string | null };
    setActiveSelection: (selection: { type: string; id: string | null; fieldKey?: string | null }) => void;
}

const ImageCanvas: React.FC<ImageCanvasProps> = ({ slide, activeSelection, setActiveSelection }) => {
    const isHeadingSelected =
        activeSelection.type === 'text-line-block' &&
        activeSelection.id === slide.id &&
        activeSelection.fieldKey === 'heading';

    return (
        <CanvasWrapper slide={slide} setActiveSelection={setActiveSelection}>
            <div className='flex h-full w-full flex-col items-center justify-start p-6 pt-12'>
                {slide.heading && (
                    <TextLineBlock
                        slide={slide}
                        value={slide.heading}
                        fieldKey='heading'
                        isSelected={isHeadingSelected}
                        onSelect={() =>
                            setActiveSelection({ type: 'text-line-block', id: slide.id, fieldKey: 'heading' })
                        }
                        placeholder='Your Heading...'
                        //className='!text-4xl font-bold'
                    />
                )}
            </div>
        </CanvasWrapper>
    );
};

export { ImageCanvas };
