'use client';

import React from 'react';

import { Input } from '@/registry/new-york-v4/ui/input';
import { Label } from '@/registry/new-york-v4/ui/label';
import { TextResponseSlideType } from '@/types/slide';

interface TextResponseSettingsProps {
    slide: TextResponseSlideType;
    updateSlide: (id: string, updates: Partial<TextResponseSlideType>) => void;
}

const TextResponseSettings: React.FC<TextResponseSettingsProps> = ({ slide, updateSlide }) => {
    return (
        <div className='space-y-4 border-b pb-4'>
            <h4 className='text-lg font-medium text-gray-700'>Response Settings</h4>
            <div className='space-y-2'>
                <Label htmlFor='response-placeholder'>Placeholder for response field</Label>
                <Input
                    id='response-placeholder'
                    value={slide.placeholder}
                    onChange={(e) => updateSlide(slide.id, { placeholder: e.target.value })}
                    placeholder='e.g., Type your answer here...'
                />
            </div>
        </div>
    );
};

export { TextResponseSettings };
