'use client';

import React from 'react';

import { Input } from '@/registry/new-york-v4/ui/input';
import { Label } from '@/registry/new-york-v4/ui/label';
import { usePresentationActions } from '@/stores/presentationStore';
import { Slide } from '@/types/slide';

interface TextColorSettingProps {
    slide: Slide;
}

const TextColorSetting: React.FC<TextColorSettingProps> = ({ slide }) => {
    const { updateSlide } = usePresentationActions();

    return (
        <div className='space-y-4 border-b pb-4'>
            <h4 className='text-lg font-medium text-gray-700'>Text</h4>
            <div className='flex items-center space-x-2'>
                <Label htmlFor='textColor' className='w-24'>
                    Text color
                </Label>
                <Input
                    id='textColor'
                    type='color'
                    value={slide.textColor || '#000000'}
                    onChange={(e) => updateSlide(slide.id, { textColor: e.target.value })}
                    className='h-8 w-8 rounded-sm border p-0'
                />
            </div>
        </div>
    );
};

export { TextColorSetting };
