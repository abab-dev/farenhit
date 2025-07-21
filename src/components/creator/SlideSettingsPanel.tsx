// Modify this file: SlideSettingsPanel.tsx

'use client';

import React from 'react';

import { ScrollArea } from '@/registry/new-york-v4/ui/scroll-area';
import { Slide } from '@/types/slide';

import { QuestionBlockSettings } from './blocks/QuestionBlockSettings';
import { MultipleChoiceSettings } from './editors/MultipleChoiceSettings';
import { BackgroundSettings } from './settings-blocks/BackgroundSettings';
import { JoiningInstructionsSettings } from './settings-blocks/JoiningInstructionsSettings';
import { TextColorSetting } from './settings-blocks/TextColorSetting';

// Modify this file: SlideSettingsPanel.tsx

// Modify this file: SlideSettingsPanel.tsx

// Modify this file: SlideSettingsPanel.tsx

// Modify this file: SlideSettingsPanel.tsx

// Modify this file: SlideSettingsPanel.tsx

interface SlideSettingsPanelProps {
    slide: Slide;
    updateSlide: (id: string, updates: Partial<Slide>) => void;
}

const SlideSettingsPanel: React.FC<SlideSettingsPanelProps> = ({ slide, updateSlide }) => {
    return (
        <ScrollArea className='h-full pr-4'>
            <div className='space-y-6'>
                <h3 className='mb-4 text-xl font-semibold text-gray-800'>Slide Settings</h3>

                {slide.type === 'multiple-choice' && (
                    <>
                        <div className='border-b pb-4'>
                            <QuestionBlockSettings slide={slide} updateSlide={updateSlide} />
                        </div>
                        <MultipleChoiceSettings slide={slide} updateSlide={updateSlide} />
                    </>
                )}

                <BackgroundSettings slide={slide} updateSlide={updateSlide} />
                <TextColorSetting slide={slide} updateSlide={updateSlide} />
                {['multiple-choice', 'text-response'].includes(slide.type) && (
                    <JoiningInstructionsSettings slide={slide} updateSlide={updateSlide} />
                )}

                <div>
                    <h4 className='mb-2 text-lg font-medium text-gray-700'>Advanced</h4>
                    <p className='text-sm text-gray-500'>More settings will appear here later.</p>
                </div>
            </div>
        </ScrollArea>
    );
};

export { SlideSettingsPanel };
