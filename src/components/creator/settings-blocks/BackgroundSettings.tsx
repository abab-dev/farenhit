'use client';

import React from 'react';

import { Icon } from '@/components/creator/icon';
import { Button } from '@/registry/new-york-v4/ui/button';
import { Checkbox } from '@/registry/new-york-v4/ui/checkbox';
import { Input } from '@/registry/new-york-v4/ui/input';
import { Label } from '@/registry/new-york-v4/ui/label';
import { Switch } from '@/registry/new-york-v4/ui/switch';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/registry/new-york-v4/ui/tooltip';
import { Slide } from '@/types/slide';

interface BackgroundSettingsProps {
    slide: Slide;
    updateSlide: (id: string, updates: Partial<Slide>) => void;
}

const BackgroundSettings: React.FC<BackgroundSettingsProps> = ({ slide, updateSlide }) => {
    return (
        <div className='space-y-4 border-b pb-4'>
            <h4 className='text-lg font-medium text-gray-700'>Background</h4>
            <div className='flex items-center space-x-2'>
                <Label htmlFor='backgroundColor' className='w-24'>
                    Color
                </Label>
                <Input
                    id='backgroundColor'
                    type='color'
                    value={slide.backgroundColor || '#ffffff'}
                    onChange={(e) => updateSlide(slide.id, { backgroundColor: e.target.value })}
                    className='h-8 w-8 rounded-sm border p-0'
                />
            </div>
            <div className='space-y-2'>
                <Label htmlFor='backgroundImage' className='block'>
                    Background Image
                </Label>
                <div className='flex items-center gap-2'>
                    <Input
                        id='backgroundImage'
                        placeholder='Image URL'
                        value={slide.backgroundImageUrl || ''}
                        onChange={(e) => updateSlide(slide.id, { backgroundImageUrl: e.target.value })}
                    />
                    <Button variant='outline' size='sm'>
                        <Icon name='Plus' size={16} /> Add
                    </Button>
                </div>
                {slide.backgroundImageUrl && (
                    <img
                        src={slide.backgroundImageUrl}
                        alt='Background preview'
                        className='mt-2 h-24 w-full rounded-md object-cover'
                    />
                )}
                <Button variant='ghost' size='sm' className='text-red-500 hover:text-red-600'>
                    Reset to theme defaults
                </Button>
            </div>
        </div>
    );
};

export { BackgroundSettings };
