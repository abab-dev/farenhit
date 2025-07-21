// components/creator/settings-blocks/TextColorSetting.tsx
'use client';

import React from 'react';

import { Button } from '@/registry/new-york-v4/ui/button';
import { Checkbox } from '@/registry/new-york-v4/ui/checkbox';
import { Input } from '@/registry/new-york-v4/ui/input';
import { Label } from '@/registry/new-york-v4/ui/label';
import { Switch } from '@/registry/new-york-v4/ui/switch';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/registry/new-york-v4/ui/tooltip';
import { Slide } from '@/types/slide';

// components/creator/settings-blocks/TextColorSetting.tsx

interface TextColorSettingProps {
    slide: Slide;
    updateSlide: (id: string, updates: Partial<Slide>) => void;
}

const TextColorSetting: React.FC<TextColorSettingProps> = ({ slide, updateSlide }) => {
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
