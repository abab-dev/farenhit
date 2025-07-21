'use client';

import React from 'react';

import { Icon } from '@/components/creator/icon';
import { Button } from '@/registry/new-york-v4/ui/button';
import { Input } from '@/registry/new-york-v4/ui/input';
import { Label } from '@/registry/new-york-v4/ui/label';
import { Textarea } from '@/registry/new-york-v4/ui/textarea';
import { MultipleChoiceSlideType, TextResponseSlideType } from '@/types/slide';

interface QuestionBlockSettingsProps {
    slide: MultipleChoiceSlideType | TextResponseSlideType;
    updateSlide: (id: string, updates: Partial<MultipleChoiceSlideType | TextResponseSlideType>) => void;
    onClose: () => void;
}

const QuestionBlockSettings: React.FC<QuestionBlockSettingsProps> = ({ slide, updateSlide, onClose }) => {
    return (
        <div className='space-y-4'>
            <div className='flex items-center justify-between'>
                <h4 className='text-lg font-medium text-gray-700'>Question Settings</h4>
                <Button variant='ghost' size='icon' onClick={onClose}>
                    <Icon name='X' size={16} />
                </Button>
            </div>
            <div className='space-y-2'>
                <Label htmlFor='question-label'>Label</Label>
                <Input
                    id='question-label'
                    value={slide.title}
                    onChange={(e) => updateSlide(slide.id, { title: e.target.value })}
                    placeholder='Enter label here...'
                />
            </div>
            <div className='space-y-2'>
                <Label htmlFor='question-details'>Additional details</Label>
                <Textarea
                    id='question-details'
                    value={slide.additionalDetails || ''}
                    onChange={(e) => updateSlide(slide.id, { additionalDetails: e.target.value })}
                    placeholder='Who will win the worldcup'
                />
            </div>
        </div>
    );
};

export { QuestionBlockSettings };
