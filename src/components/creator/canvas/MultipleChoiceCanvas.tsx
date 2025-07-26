'use client';

import React from 'react';

import { MultipleChoiceSlideType } from '@/types/slide';

import { OptionsBlock } from '../blocks/OptionsBlock';
import { TextLineBlock } from '../blocks/TextLineBlock';
import { CanvasWrapper } from './CanvasWrapper';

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

    return (
        <CanvasWrapper slide={slide} setActiveSelection={setActiveSelection}>
            <div className='flex h-full w-full flex-col items-center justify-start gap-4 p-6 pt-12'>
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
                <OptionsBlock
                    slide={slide}
                    isSelected={isOptionsBlockSelected}
                    onSelect={() => setActiveSelection({ type: 'options-block', id: slide.id })}
                />
            </div>
        </CanvasWrapper>
    );
};

export { MultipleChoiceCanvas };
