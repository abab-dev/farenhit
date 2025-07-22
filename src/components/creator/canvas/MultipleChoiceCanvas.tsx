'use client';

import React from 'react';

import { MultipleChoiceSlideType } from '@/types/slide';

import { OptionsBlock } from '../blocks/OptionsBlock';
import { TextLineBlock } from '../blocks/TextLineBlock';
import { SlideImageWrapper } from './SlideImageWrapper';

interface MultipleChoiceCanvasProps {
    slide: MultipleChoiceSlideType;
    updateSlide: (id: string, updates: Partial<MultipleChoiceSlideType>) => void;
    activeSelection: { type: string; id: string | null; fieldKey?: string | null };
    setActiveSelection: (selection: { type: string; id: string | null; fieldKey?: string | null }) => void;
}

const MultipleChoiceCanvas: React.FC<MultipleChoiceCanvasProps> = ({
    slide,
    updateSlide,
    activeSelection,
    setActiveSelection
}) => {
    const isQuestionSelected =
        activeSelection.type === 'text-line-block' &&
        activeSelection.id === slide.id &&
        activeSelection.fieldKey === 'question';
    const isOptionsBlockSelected = activeSelection.type === 'options-block' && activeSelection.id === slide.id;

    const Content = (
        <div className='flex h-full w-full flex-col items-center justify-start gap-4 p-6 pt-12'>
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
            <OptionsBlock
                slide={slide}
                isSelected={isOptionsBlockSelected}
                onSelect={() => setActiveSelection({ type: 'options-block', id: slide.id })}
            />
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

export { MultipleChoiceCanvas };
