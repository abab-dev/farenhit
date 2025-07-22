'use client';

import React from 'react';

import { MultipleChoiceSlideType } from '@/types/slide';

import { OptionsBlock } from '../blocks/OptionsBlock';
import { QuestionBlock } from '../blocks/QuestionBlock';
import { SlideImageWrapper } from './SlideImageWrapper';

interface MultipleChoiceCanvasProps {
    slide: MultipleChoiceSlideType;
    updateSlide: (id: string, updates: Partial<MultipleChoiceSlideType>) => void;
    activeSelection: { type: string; id: string | null };
    setActiveSelection: (selection: { type: string; id: string | null }) => void;
}

const MultipleChoiceCanvas: React.FC<MultipleChoiceCanvasProps> = ({
    slide,
    updateSlide,
    activeSelection,
    setActiveSelection
}) => {
    const isQuestionBlockSelected = activeSelection.type === 'question-block' && activeSelection.id === slide.id;
    const isOptionsBlockSelected = activeSelection.type === 'options-block' && activeSelection.id === slide.id;

    const Content = (
        <div className='flex h-full w-full flex-col items-center justify-start p-6 pt-12'>
            <QuestionBlock
                slide={slide}
                updateSlide={updateSlide}
                isSelected={isQuestionBlockSelected}
                onSelect={() => setActiveSelection({ type: 'question-block', id: slide.id })}
            />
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
            onClick={() => setActiveSelection({ type: 'slide', id: slide.id })}>
            <SlideImageWrapper slide={slide}>{Content}</SlideImageWrapper>
        </div>
    );
};

export { MultipleChoiceCanvas };
