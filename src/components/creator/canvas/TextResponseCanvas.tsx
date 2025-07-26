'use client';

import React from 'react';

import { TextResponseSlideType } from '@/types/slide';

import { TextLineBlock } from '../blocks/TextLineBlock';
import { Icon } from '../icon';
import { CanvasWrapper } from './CanvasWrapper';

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

    return (
        <CanvasWrapper slide={slide} setActiveSelection={setActiveSelection}>
            <div className='flex h-full w-full flex-col items-center justify-start p-6 pt-12'>
                {slide.question && (
                    <TextLineBlock
                        slide={slide}
                        value={slide.question}
                        fieldKey='question'
                        updateSlide={updateSlide}
                        isSelected={isQuestionSelected}
                        onSelect={() =>
                            setActiveSelection({ type: 'text-line-block', id: slide.id, fieldKey: 'question' })
                        }
                        placeholder='Your Question...'
                        className='!text-4xl font-bold'
                    />
                )}
                <div className='text-muted-foreground mt-8 flex flex-grow flex-col items-center justify-center'>
                    <Icon name='MessageSquareQuote' size={48} />
                    <p className='mt-4 text-lg'>Participant responses will appear here live</p>
                </div>
            </div>
        </CanvasWrapper>
    );
};

export { TextResponseCanvas };
