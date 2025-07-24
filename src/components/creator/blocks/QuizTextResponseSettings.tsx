//
// src/components/creator/blocks/QuizTextResponseSettings.tsx
// (NEW FILE)
//

'use client';

import React from 'react';

import { Icon } from '@/components/creator/icon';
import { Button } from '@/registry/new-york-v4/ui/button';
import { Input } from '@/registry/new-york-v4/ui/input';
import { Label } from '@/registry/new-york-v4/ui/label';
import { Textarea } from '@/registry/new-york-v4/ui/textarea';
import { QuizTextResponseSlideType } from '@/types/slide';

//
// src/components/creator/blocks/QuizTextResponseSettings.tsx
// (NEW FILE)
//

//
// src/components/creator/blocks/QuizTextResponseSettings.tsx
// (NEW FILE)
//

interface QuizTextResponseSettingsProps {
    slide: QuizTextResponseSlideType;
    updateSlide: (id: string, updates: Partial<QuizTextResponseSlideType>) => void;
    onClose: () => void;
}

const QuizTextResponseSettings: React.FC<QuizTextResponseSettingsProps> = ({ slide, updateSlide, onClose }) => {
    const handleAddAnswer = () => {
        const updatedAnswers = [...slide.correctAnswers, 'New Answer'];
        updateSlide(slide.id, { correctAnswers: updatedAnswers });
    };

    const handleAnswerChange = (index: number, value: string) => {
        const updatedAnswers = [...slide.correctAnswers];
        updatedAnswers[index] = value;
        updateSlide(slide.id, { correctAnswers: updatedAnswers });
    };

    const handleRemoveAnswer = (index: number) => {
        if (slide.correctAnswers.length <= 1) return; // Must have at least one answer
        const updatedAnswers = slide.correctAnswers.filter((_, i) => i !== index);
        updateSlide(slide.id, { correctAnswers: updatedAnswers });
    };

    return (
        <div className='space-y-6'>
            <div className='flex items-center justify-between'>
                <h3 className='text-xl font-semibold text-gray-800'>Quiz Question Settings</h3>
                <Button variant='ghost' size='icon' onClick={onClose}>
                    <Icon name='X' size={16} />
                </Button>
            </div>

            <div className='space-y-2 border-t pt-4'>
                <Label>Correct Answer(s)</Label>
                <p className='text-xs text-gray-500'>Participant answers must be an exact match (case-insensitive).</p>
                <div className='space-y-2'>
                    {slide.correctAnswers.map((answer, index) => (
                        <div key={index} className='flex items-center gap-2'>
                            <Input
                                value={answer}
                                onChange={(e) => handleAnswerChange(index, e.target.value)}
                                placeholder='Type a correct answer'
                            />
                            <Button
                                variant='ghost'
                                size='icon'
                                onClick={() => handleRemoveAnswer(index)}
                                disabled={slide.correctAnswers.length <= 1}>
                                <Icon name='X' size={16} className='text-red-500' />
                            </Button>
                        </div>
                    ))}
                </div>
                <Button variant='outline' size='sm' onClick={handleAddAnswer}>
                    Add another answer
                </Button>
            </div>

            <div className='space-y-2 border-t pt-4'>
                <Label htmlFor='timerDuration'>Seconds to Answer</Label>
                <Input
                    id='timerDuration'
                    type='number'
                    value={slide.timerDuration}
                    onChange={(e) => updateSlide(slide.id, { timerDuration: parseInt(e.target.value, 10) || 30 })}
                />
            </div>
        </div>
    );
};

export { QuizTextResponseSettings };
