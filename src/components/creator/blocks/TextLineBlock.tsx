'use client';

import React from 'react';

import { cn } from '@/lib/utils';
import { Input } from '@/registry/new-york-v4/ui/input';
import { usePresentationActions } from '@/stores/presentationStore';
import { Slide, TextLineData } from '@/types/slide';

import { FloatingToolbar } from './FloatingToolbar';

interface TextLineBlockProps {
    slide: Slide;
    value: TextLineData;
    fieldKey: string;
    isSelected: boolean;
    onSelect: () => void;
    placeholder?: string;
    className?: string;
}

const TextLineBlock: React.FC<TextLineBlockProps> = ({
    slide,
    value,
    fieldKey,
    isSelected,
    onSelect,
    placeholder = 'Your text here...',
    className
}) => {
    const { updateSlide } = usePresentationActions();
    const updateValue = (newValue: TextLineData) => {
        updateSlide(slide.id, {
            [fieldKey]: newValue
        });
    };

    return (
        <div
            className={cn(
                'relative w-full transition-all',
                isSelected ? 'ring-primary rounded-md ring-2' : 'ring-0 ring-transparent'
            )}
            onClick={(e) => {
                e.stopPropagation();
                onSelect();
            }}>
            <Input
                className={cn(
                    'w-full border-none bg-transparent focus-visible:ring-0',
                    value.bold && 'font-bold',
                    value.italics && 'italic',
                    value.underline && 'underline',
                    className
                )}
                style={{
                    color: value.color || slide.textColor,
                    textAlign: value.textAlign || 'center'
                }}
                value={value.content}
                onChange={(e) =>
                    updateValue({
                        ...value,
                        content: e.target.value
                    })
                }
                placeholder={placeholder}
            />
            {isSelected && <FloatingToolbar value={value} onChange={updateValue} defaultColor={slide.textColor} />}
        </div>
    );
};

export { TextLineBlock };
