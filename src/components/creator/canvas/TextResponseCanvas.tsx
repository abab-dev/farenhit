'use client';

import React from 'react';

import { TextResponseSlideType } from '@/types/slide';

import { TextLineBlock } from '../blocks/TextLineBlock';
import { Icon } from '../icon';
import { SlideImageWrapper } from './SlideImageWrapper';

interface TextResponseCanvasProps {
    slide: TextResponseSlideType;
    updateSlide: (id: string, updates: Partial<TextResponseSlideType>) => void;
    activeSelection: { type: string; id: string | null; fieldKey?: string | null };
    setActiveSelection: (selection: { type: string; id: string | null; fieldKey?: string | null }) => void;
}

const TextResponseCanvas: React.FC<TextResponseCanvasProps> = ({
    slide,
    updateSlide,
    activeSelection,
    setActiveSelection
}) => {
    const isQuestionSelected =
        activeSelection.type === 'text-line-block' &&
        activeSelection.id === slide.id &&
        activeSelection.fieldKey === 'question';

    const Content = (
        <div className='flex h-full w-full flex-col items-center justify-start p-6 pt-12'>
            {/* Conditional render: Only show if slide.question exists */}
            {slide.question && (
                <TextLineBlock
                    slide={slide}
                    value={slide.question}
                    fieldKey='question'
                    updateSlide={updateSlide}
                    isSelected={isQuestionSelected}
                    onSelect={() => setActiveSelection({ type: 'text-line-block', id: slide.id, fieldKey: 'question' })}
                    placeholder='Your Question...'
                    className='!text-2xl'
                />
            )}
            <div className='mt-8 flex flex-grow flex-col items-center justify-center text-gray-400'>
                <Icon name='MessageSquareQuote' size={48} />
                <p className='mt-4 text-lg'>Participant responses will appear here live</p>
            </div>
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

export { TextResponseCanvas };
