'use client';

import React from 'react';

import { cn } from '@/lib/utils';
// Add this import
import { Input } from '@/registry/new-york-v4/ui/input';
import { MultipleChoiceSlideType, TextResponseSlideType } from '@/types/slide';

import { FloatingToolbar } from './FloatingToolbar';

interface QuestionBlockProps {
    slide: MultipleChoiceSlideType | TextResponseSlideType;
    updateSlide: (id: string, updates: Partial<MultipleChoiceSlideType | TextResponseSlideType>) => void;
    isSelected: boolean;
    onSelect: () => void;
}

const QuestionBlock: React.FC<QuestionBlockProps> = ({ slide, updateSlide, isSelected, onSelect }) => {
    return (
        <div
            className={`relative w-full text-center transition-all ${
                isSelected ? 'rounded-md ring-2 ring-purple-500' : 'ring-0 ring-transparent'
            }`}
            onClick={(e) => {
                e.stopPropagation();
                onSelect();
            }}>
            <Input
                className={cn('w-full border-none bg-transparent text-start !text-2xl font-bold focus-visible:ring-0')}
                value={slide.question}
                onChange={(e) => updateSlide(slide.id, { question: e.target.value })}
                placeholder='Your Question Here...'
            />
            {isSelected && <FloatingToolbar />}
        </div>
    );
};

export { QuestionBlock };
