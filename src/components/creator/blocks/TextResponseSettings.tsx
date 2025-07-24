'use client';

import React from 'react';

import { Icon } from '@/components/creator/icon';
import { Button } from '@/registry/new-york-v4/ui/button';
import { Input } from '@/registry/new-york-v4/ui/input';
import { Label } from '@/registry/new-york-v4/ui/label';
import { Switch } from '@/registry/new-york-v4/ui/switch';
import { Textarea } from '@/registry/new-york-v4/ui/textarea';
import { TextResponseSlideType } from '@/types/slide';

interface TextResponseSettingsProps {
    slide: TextResponseSlideType;
    updateSlide: (id: string, updates: Partial<TextResponseSlideType>) => void;
    onClose: () => void;
}

const TextResponseSettings: React.FC<TextResponseSettingsProps> = ({ slide, updateSlide, onClose }) => {
    return (
        <div className='space-y-6'>
            <div className='flex items-center justify-between'>
                <h3 className='text-xl font-semibold text-gray-800'>Question Settings</h3>
                <Button variant='ghost' size='icon' onClick={onClose}>
                    <Icon name='X' size={16} />
                </Button>
            </div>
            <div className='space-y-2'>
                <Label htmlFor='question-content'>Your question</Label>
                <Textarea
                    id='question-content'
                    value={slide.question.content}
                    onChange={(e) =>
                        updateSlide(slide.id, {
                            question: { ...slide.question, content: e.target.value }
                        })
                    }
                    placeholder='Type your question here...'
                    className='min-h-[100px]'
                />
            </div>
            <div className='space-y-2'>
                <Label htmlFor='response-placeholder'>Placeholder for response field</Label>
                <Input
                    id='response-placeholder'
                    value={slide.placeholder || ''}
                    onChange={(e) => updateSlide(slide.id, { placeholder: e.target.value })}
                    placeholder='e.g., Type your answer here...'
                />
            </div>
            <div className='flex items-center justify-between border-t pt-4'>
                <Label htmlFor='isTimed'>Enable Timer</Label>
                <Switch
                    id='isTimed'
                    checked={slide.isTimed}
                    onCheckedChange={(checked) => updateSlide(slide.id, { isTimed: checked })}
                />
            </div>
            {slide.isTimed && (
                <div className='space-y-2'>
                    <Label htmlFor='timerDuration'>Timer Duration (seconds)</Label>
                    <Input
                        id='timerDuration'
                        type='number'
                        value={slide.timerDuration || 30}
                        onChange={(e) => updateSlide(slide.id, { timerDuration: parseInt(e.target.value, 10) })}
                    />
                </div>
            )}
        </div>
    );
};

export { TextResponseSettings };
