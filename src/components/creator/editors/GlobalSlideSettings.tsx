'use client';

import React from 'react';

import { Icon } from '@/components/creator/icon';
import { Button } from '@/registry/new-york-v4/ui/button';
import { Input } from '@/registry/new-york-v4/ui/input';
import { Label } from '@/registry/new-york-v4/ui/label';
import { MultipleChoiceSlideType, Slide, TextResponseSlideType } from '@/types/slide';

import { TextResponseSettings } from '../blocks/TextResponseSettings';
import { BackgroundSettings } from '../settings-blocks/BackgroundSettings';
import { ImageSettings } from '../settings-blocks/ImageSettings';
import { JoiningInstructionsSettings } from '../settings-blocks/JoiningInstructionsSettings';
import { TextColorSetting } from '../settings-blocks/TextColorSetting';
import { MultipleChoiceSettings } from './MultipleChoiceSettings';

interface GlobalSlideSettingsProps {
    slide: Slide;
    updateSlide: (id: string, updates: Partial<Slide>) => void;
    onClose: () => void;
}

const GlobalSlideSettings: React.FC<GlobalSlideSettingsProps> = ({ slide, updateSlide, onClose }) => {
    return (
        <div className='space-y-6'>
            <div className='flex items-center justify-between'>
                <h3 className='text-xl font-semibold text-gray-800'>Slide Settings</h3>
                <Button variant='ghost' size='icon' onClick={onClose}>
                    <Icon name='X' size={16} />
                </Button>
            </div>
            <div className='space-y-2 border-b pb-4'>
                <Label htmlFor='slide-name'>Slide Name (for list)</Label>
                <Input
                    id='slide-name'
                    value={slide.title}
                    onChange={(e) => updateSlide(slide.id, { title: e.target.value })}
                />
            </div>

            {/* {slide.type === 'multiple-choice' && ( */}
            {/*     <MultipleChoiceSettings slide={slide as MultipleChoiceSlideType} updateSlide={updateSlide} /> */}
            {/* )} */}
            {/* {slide.type === 'text-response' && ( */}
            {/*     <TextResponseSettings slide={slide as TextResponseSlideType} updateSlide={updateSlide} /> */}
            {/* )} */}

            <ImageSettings slide={slide} updateSlide={updateSlide} />
            <BackgroundSettings slide={slide} updateSlide={updateSlide} />
            <TextColorSetting slide={slide} updateSlide={updateSlide} />
            {['multiple-choice', 'text-response'].includes(slide.type) && (
                <JoiningInstructionsSettings slide={slide} updateSlide={updateSlide} />
            )}
        </div>
    );
};
export { GlobalSlideSettings };
