'use client';

import React from 'react';

import { Input } from '@/registry/new-york-v4/ui/input';
import { MultipleChoiceSlideType } from '@/types/slide';

import { FloatingToolbar } from './FloatingToolbar';

interface QuestionBlockProps {
    slide: MultipleChoiceSlideType;
    updateSlide: (id: string, updates: Partial<MultipleChoiceSlideType>) => void;
    isSelected: boolean;
    onSelect: () => void;
}

const QuestionBlock: React.FC<QuestionBlockProps> = ({ slide, updateSlide, isSelected, onSelect }) => {
    return (
        <div
            className={`relative w-full p-4 text-center transition-all ${
                isSelected ? 'rounded-md ring-2 ring-purple-500' : 'ring-0 ring-transparent'
            }`}
            onClick={(e) => {
                e.stopPropagation();
                onSelect();
            }}>
            <Input
                className='mb-2 border-none bg-transparent text-center text-3xl font-bold focus-visible:ring-0'
                style={{ color: 'inherit' }}
                value={slide.question}
                onChange={(e) => updateSlide(slide.id, { question: e.target.value })}
                placeholder='Your Question Here...'
            />
            {isSelected && <FloatingToolbar />}
        </div>
    );
};

export { QuestionBlock };
