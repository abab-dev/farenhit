'use client';

import React from 'react';

import { Icon } from '@/components/creator/icon';
import { Button } from '@/registry/new-york-v4/ui/button';
import { Checkbox } from '@/registry/new-york-v4/ui/checkbox';
import { Input } from '@/registry/new-york-v4/ui/input';
import { Label } from '@/registry/new-york-v4/ui/label';
import { Switch } from '@/registry/new-york-v4/ui/switch';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/registry/new-york-v4/ui/tooltip';
import { usePresentationActions } from '@/stores/presentationStore';
import { DEFAULT_OPTION_COLORS, MultipleChoiceSlideType, QuizMultipleChoiceSlideType } from '@/types/slide';

import { ChartColumnBig, ChartPie, FileChartPie, Info } from 'lucide-react';

interface OptionsBlockSettingsProps {
    slide: MultipleChoiceSlideType | QuizMultipleChoiceSlideType;
    onClose: () => void;
}

const OptionsBlockSettings: React.FC<OptionsBlockSettingsProps> = ({ slide, onClose }) => {
    const { updateSlide } = usePresentationActions();
    const isQuiz = slide.type === 'quiz-multiple-choice';
    const isMC = slide.type === 'multiple-choice';
    const showCorrectAnswerSettings = isMC && slide.correctAnswerIds !== undefined;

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
            correctAnswerIds: slide.correctAnswerIds?.filter((id) => id !== optionId)
        });
    };

    const handleCorrectAnswerToggle = (optionId: string, isChecked: boolean) => {
        if (!isChecked) {
            const updatedAnswers = slide.correctAnswerIds?.filter((id) => id !== optionId) || [];
            updateSlide(slide.id, { correctAnswerIds: updatedAnswers });

            return;
        }

        if (isQuiz) {
            updateSlide(slide.id, { correctAnswerIds: [optionId] });
        } else if (isMC) {
            if (slide.allowMultipleSelections) {
                const updatedAnswers = [...(slide.correctAnswerIds || []), optionId];
                updateSlide(slide.id, { correctAnswerIds: updatedAnswers });
            } else {
                updateSlide(slide.id, { correctAnswerIds: [optionId] });
            }
        }
    };

    const renderMcSettings = () => {
        if (!isMC) return null;

        return (
            <>
                <div className='space-y-2 border-b pb-4'>
                    <h4 className='text-md font-medium text-gray-700'>Result type</h4>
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
                    <Label htmlFor='allowMultipleSelections' className='flex items-center gap-1'>
                        Allow multiple selections
                    </Label>
                    <Switch
                        id='allowMultipleSelections'
                        checked={slide.allowMultipleSelections}
                        onCheckedChange={(checked) => updateSlide(slide.id, { allowMultipleSelections: checked })}
                    />
                </div>

                <div className='flex items-center justify-between border-b pb-4'>
                    <Label htmlFor='showCorrect' className='flex items-center gap-1'>
                        Show correct answer(s)
                    </Label>
                    <Switch
                        id='showCorrect'
                        checked={slide.correctAnswerIds !== undefined}
                        onCheckedChange={(checked) =>
                            updateSlide(slide.id, { correctAnswerIds: checked ? [] : undefined })
                        }
                    />
                </div>
            </>
        );
    };

    return (
        <div className='space-y-6'>
            <div className='flex items-center justify-between'>
                <h4 className='text-lg font-medium text-gray-700'>{isQuiz ? 'Quiz Settings' : 'Options Settings'}</h4>
                <Button variant='ghost' size='icon' onClick={onClose}>
                    <Icon name='X' size={16} />
                </Button>
            </div>
            {renderMcSettings()}

            <div className='space-y-4 border-b pb-4'>
                <h4 className='text-md font-medium text-gray-700'>Options</h4>
                <div className='space-y-3'>
                    {slide.options.map((option, index) => (
                        <div key={option.id} className='flex items-center space-x-2'>
                            {(isQuiz || showCorrectAnswerSettings) && (
                                <Checkbox
                                    checked={slide.correctAnswerIds?.includes(option.id)}
                                    onCheckedChange={(checked) =>
                                        handleCorrectAnswerToggle(option.id, Boolean(checked))
                                    }
                                    className='data-[state=checked]:border-primary data-[state=checked]:bg-primary'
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

            {isQuiz && (
                <div className='space-y-2 border-t pt-4'>
                    <Label htmlFor='quizTimerDuration'>Seconds to Answer</Label>
                    <Input
                        id='quizTimerDuration'
                        type='number'
                        value={slide.timerDuration || 30}
                        onChange={(e) => updateSlide(slide.id, { timerDuration: parseInt(e.target.value, 10) || 30 })}
                        className='bg-background border-border placeholder:text-muted-foreground'
                    />
                </div>
            )}
        </div>
    );
};

export { OptionsBlockSettings };
