'use client';

import React from 'react';

import { TextResponseSlideType } from '@/types/slide';

import { QuestionBlock } from '../blocks/QuestionBlock';
import { Icon } from '../icon';

interface TextResponseCanvasProps {
    slide: TextResponseSlideType;
    updateSlide: (id: string, updates: Partial<TextResponseSlideType>) => void;
    activeSelection: { type: string; id: string | null };
    setActiveSelection: (selection: { type: string; id: string | null }) => void;
}

const TextResponseCanvas: React.FC<TextResponseCanvasProps> = ({
    slide,
    updateSlide,
    activeSelection,
    setActiveSelection
}) => {
    const isQuestionBlockSelected = activeSelection.type === 'question-block' && activeSelection.id === slide.id;

    return (
        <div
            className='flex h-full w-full flex-col items-center justify-start p-6 pt-12'
            style={{
                backgroundColor: slide.backgroundColor || '#ffffff',
                color: slide.textColor || '#000000'
            }}
            onClick={() => setActiveSelection({ type: 'slide', id: slide.id })}>
            <QuestionBlock
                slide={slide}
                updateSlide={updateSlide}
                isSelected={isQuestionBlockSelected}
                onSelect={() => setActiveSelection({ type: 'question-block', id: slide.id })}
            />
            <div className='mt-8 flex flex-grow flex-col items-center justify-center text-gray-400'>
                <Icon name='MessageSquareQuote' size={48} />
                <p className='mt-4 text-lg'>Participant responses will appear here live</p>
            </div>
        </div>
    );
};

export { TextResponseCanvas };
