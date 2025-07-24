//
// src/components/creator/blocks/OptionsBlockSettings.tsx
//

'use client';

import React from 'react';

import { Icon } from '@/components/creator/icon';
import { cn } from '@/lib/utils';
import { Button } from '@/registry/new-york-v4/ui/button';
import { Checkbox } from '@/registry/new-york-v4/ui/checkbox';
import { Input } from '@/registry/new-york-v4/ui/input';
import { Label } from '@/registry/new-york-v4/ui/label';
import { Switch } from '@/registry/new-york-v4/ui/switch';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/registry/new-york-v4/ui/tooltip';
import { DEFAULT_OPTION_COLORS, MultipleChoiceSlideType, QuizMultipleChoiceSlideType } from '@/types/slide';

import { ChartColumnBig, ChartPie, FileChartPie, Info } from 'lucide-react';

//
// src/components/creator/blocks/OptionsBlockSettings.tsx
//

interface OptionsBlockSettingsProps {
    slide: MultipleChoiceSlideType | QuizMultipleChoiceSlideType;
    updateSlide: (id: string, updates: Partial<MultipleChoiceSlideType | QuizMultipleChoiceSlideType>) => void;
    onClose: () => void;
}

const OptionsBlockSettings: React.FC<OptionsBlockSettingsProps> = ({ slide, updateSlide, onClose }) => {
    const isQuiz = slide.type === 'quiz-multiple-choice';

    const handleOptionTextChange = (optionId: string, newText: string) => {
        const updatedOptions = slide.options.map((opt) => (opt.id === optionId ? { ...opt, text: newText } : opt));
        updateSlide(slide.id, { options: updatedOptions });
    };

    const handleOptionColorChange = (optionId: string, newColor: string) => {
        const updatedOptions = slide.options.map((opt) => (opt.id === optionId ? { ...opt, color: newColor } : opt));
        updateSlide(slide.id, { options: updatedOptions });
    };

    const handleAddOption = () => {
        const newOptionId = crypto.randomUUID();
        const newColor = DEFAULT_OPTION_COLORS[slide.options.length % DEFAULT_OPTION_COLORS.length];
        updateSlide(slide.id, {
            options: [
                ...slide.options,
                { id: newOptionId, text: `Option ${slide.options.length + 1}`, color: newColor }
            ]
        });
    };

    const handleRemoveOption = (optionId: string) => {
        const updatedOptions = slide.options.filter((opt) => opt.id !== optionId);
        updateSlide(slide.id, {
            options: updatedOptions,
            correctAnswerIds: slide.correctAnswerIds.filter((id) => id !== optionId)
        });
    };

    const handleCorrectAnswerToggle = (optionId: string, isChecked: boolean) => {
        let updatedCorrectAnswers = [...slide.correctAnswerIds];
        if (isChecked) {
            updatedCorrectAnswers.push(optionId);
        } else {
            updatedCorrectAnswers = updatedCorrectAnswers.filter((id) => id !== optionId);
        }
        updateSlide(slide.id, { correctAnswerIds: updatedCorrectAnswers });
    };

    const isCorrectAnswerEnabled = slide.correctAnswerIds !== undefined;

    return (
        <div className='space-y-6'>
            <div className='flex items-center justify-between'>
                <h4 className='text-lg font-medium text-gray-700'>{isQuiz ? 'Quiz Settings' : 'Options Settings'}</h4>
                <Button variant='ghost' size='icon' onClick={onClose}>
                    <Icon name='X' size={16} />
                </Button>
            </div>
            {!isQuiz && slide.type === 'multiple-choice' && (
                <>
                    <div className='space-y-2 border-b pb-4'>
                        <h4 className='text-md font-medium text-gray-700'>Visualization type</h4>
                        <div className='flex space-x-2'>
                            {['bars', 'donut', 'pie'].map((type) => (
                                <Button
                                    key={type}
                                    variant={slide.visualizationType === type ? 'default' : 'outline'}
                                    size='icon'
                                    onClick={() =>
                                        updateSlide(slide.id, {
                                            visualizationType: type as MultipleChoiceSlideType['visualizationType']
                                        })
                                    }>
                                    {type === 'bars' ? (
                                        <ChartColumnBig />
                                    ) : type === 'donut' ? (
                                        <FileChartPie />
                                    ) : (
                                        <ChartPie />
                                    )}
                                </Button>
                            ))}
                        </div>
                    </div>

                    <div className='flex items-center justify-between border-b pb-4'>
                        <Label htmlFor='showResponsesAsPercentage'>Show responses as percentage</Label>
                        <Switch
                            id='showResponsesAsPercentage'
                            checked={slide.showResponsesAsPercentage}
                            onCheckedChange={(checked) => updateSlide(slide.id, { showResponsesAsPercentage: checked })}
                        />
                    </div>
                </>
            )}

            <div className='space-y-4 border-b pb-4'>
                <h4 className='text-md font-medium text-gray-700'>Options</h4>
                <div className='space-y-3'>
                    {slide.options.map((option, index) => (
                        <div key={option.id} className='flex items-center space-x-2'>
                            {isCorrectAnswerEnabled && (
                                <Checkbox
                                    checked={slide.correctAnswerIds.includes(option.id)}
                                    onCheckedChange={(checked) =>
                                        handleCorrectAnswerToggle(option.id, Boolean(checked))
                                    }
                                    className='data-[state=checked]:border-purple-600 data-[state=checked]:bg-purple-600'
                                />
                            )}
                            <Input
                                type='color'
                                value={option.color || '#000000'}
                                onChange={(e) => handleOptionColorChange(option.id, e.target.value)}
                                className='h-8 w-8 rounded-sm border p-0'
                            />
                            <Input
                                value={option.text}
                                onChange={(e) => handleOptionTextChange(option.id, e.target.value)}
                                placeholder={`Option ${index + 1}`}
                                className='flex-grow'
                            />
                            <Button variant='ghost' size='icon' onClick={() => handleRemoveOption(option.id)}>
                                <Icon name='X' size={16} className='text-red-500' />
                            </Button>
                        </div>
                    ))}
                </div>
                <Button variant='ghost' className='flex w-full items-center gap-2' onClick={handleAddOption}>
                    <Icon name='Plus' size={16} /> Add option
                </Button>
            </div>

            <div className='flex items-center justify-between border-b pb-4'>
                <Label htmlFor='chooseCorrectAnswers' className='flex items-center gap-1'>
                    Choose correct answers
                </Label>
                <Switch
                    id='chooseCorrectAnswers'
                    checked={isCorrectAnswerEnabled}
                    onCheckedChange={(checked) => {
                        updateSlide(slide.id, { correctAnswerIds: checked ? slide.correctAnswerIds : [] });
                    }}
                    disabled={isQuiz}
                />
            </div>

            {!isQuiz && slide.type === 'multiple-choice' && (
                <>
                    <div className='flex items-center justify-between border-b pb-4'>
                        <Label htmlFor='selectMultipleOptions' className='flex items-center gap-1'>
                            Select multiple options
                        </Label>
                        <Switch
                            id='selectMultipleOptions'
                            checked={slide.selectMultipleOptions ?? false}
                            onCheckedChange={(checked) => updateSlide(slide.id, { selectMultipleOptions: checked })}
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
                </>
            )}

            {isQuiz && (
                <div className='space-y-2 border-t pt-4'>
                    <Label htmlFor='quizTimerDuration'>Seconds to Answer</Label>
                    <Input
                        id='quizTimerDuration'
                        type='number'
                        value={(slide as QuizMultipleChoiceSlideType).timerDuration}
                        onChange={(e) => updateSlide(slide.id, { timerDuration: parseInt(e.target.value, 10) || 30 })}
                    />
                </div>
            )}
        </div>
    );
};

export { OptionsBlockSettings };
