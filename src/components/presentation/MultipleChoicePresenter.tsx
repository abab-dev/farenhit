'use client';

import React, { useMemo } from 'react';

import { SlidePhase } from '@/app/present/page';
import { cn } from '@/lib/utils';
import { Button } from '@/registry/new-york-v4/ui/button';
import { MultipleChoiceSlideType } from '@/types/slide';

import { PresenterWrapper } from './PresenterWrapper';
import { Play, Timer, XCircle } from 'lucide-react';

interface MultipleChoicePresenterProps {
    slide: MultipleChoiceSlideType;
    liveResults?: Record<string, number>;
    phase: SlidePhase;
    timeLeft: number | null;
    onStart: () => void;
    onStop: () => void;
}

export const MultipleChoicePresenter: React.FC<MultipleChoicePresenterProps> = ({
    slide,
    liveResults,
    phase,
    timeLeft,
    onStart,
    onStop
}) => {
    const responses = liveResults || slide.responses || {};

    const totalVotes = useMemo(() => {
        return Object.values(responses).reduce((sum, count) => sum + count, 0);
    }, [responses]);

    const InstructionsView = (
        <div className='flex h-full w-full flex-col items-center justify-center p-12'>
            <h1 className='text-center text-4xl font-bold' style={{ color: slide.question.color || slide.textColor }}>
                {slide.question.content}
            </h1>
            <div className='flex-grow' />
            <Button onClick={onStart} size='lg' className='bg-green-600 hover:bg-green-700'>
                <Play className='mr-2 h-6 w-6' />
                Start Quiz
            </Button>
        </div>
    );

    const InteractionView = (
        <div className='flex h-full w-full flex-col items-center justify-start gap-8 p-12'>
            <div className='flex w-full items-center justify-between'>
                <Button onClick={onStop} variant='destructive' size='sm'>
                    <XCircle className='mr-2 h-4 w-4' />
                    Stop
                </Button>
                <h1
                    className='text-center text-4xl font-bold'
                    style={{ color: slide.question.color || slide.textColor }}>
                    {slide.question.content}
                </h1>
                {timeLeft !== null ? (
                    <div className='flex items-center gap-2 rounded-full bg-black/20 px-4 py-2 text-2xl font-bold'>
                        <Timer />
                        <span>{timeLeft}</span>
                    </div>
                ) : (
                    <div style={{ width: 100 }} />
                )}
            </div>

            <div className='flex w-full flex-grow items-center justify-center'>
                <div
                    className={cn(
                        'grid w-full max-w-4xl gap-6',
                        slide.options.length <= 3 && `grid-cols-${slide.options.length}`,
                        slide.options.length > 3 && 'grid-cols-2 lg:grid-cols-3'
                    )}>
                    {slide.options.map((option) => {
                        const votes = responses[option.id] || 0;
                        const percentage = totalVotes > 0 ? Math.round((votes / totalVotes) * 100) : 0;

                        return (
                            <div key={option.id} className='flex flex-col items-center'>
                                <div className='mb-2 text-xl font-semibold'>{votes}</div>
                                <div
                                    className='relative flex h-48 w-full items-end justify-center rounded-lg'
                                    style={{ backgroundColor: `${option.color || '#E0E0E0'}40` }}>
                                    {slide.visualizationType === 'bars' && (
                                        <div
                                            className='w-4/5 rounded-t-md transition-all duration-500'
                                            style={{
                                                height: `${percentage}%`,
                                                backgroundColor: option.color || '#663399'
                                            }}
                                        />
                                    )}
                                </div>
                                <div className='mt-3 w-full truncate text-center text-2xl font-medium'>
                                    {option.text}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );

    const ResultsView = (
        <div className='flex h-full w-full flex-col items-center justify-start gap-8 p-12'>
            <h1 className='text-center text-4xl font-bold' style={{ color: slide.question.color || slide.textColor }}>
                {slide.question.content}
            </h1>
            <div className='flex w-full flex-grow items-center justify-center'>
                <div
                    className={cn(
                        'grid w-full max-w-4xl gap-6',
                        slide.options.length <= 3 && `grid-cols-${slide.options.length}`,
                        slide.options.length > 3 && 'grid-cols-2 lg:grid-cols-3'
                    )}>
                    {slide.options.map((option) => {
                        const votes = responses[option.id] || 0;
                        const percentage = totalVotes > 0 ? Math.round((votes / totalVotes) * 100) : 0;
                        const isCorrect = slide.correctAnswerIds?.includes(option.id);

                        return (
                            <div
                                key={option.id}
                                className={cn(
                                    'flex flex-col items-center rounded-lg p-4',
                                    isCorrect && 'bg-green-500/30'
                                )}>
                                <div className='mb-2 text-xl font-semibold'>{votes}</div>
                                <div
                                    className='relative flex h-48 w-full items-end justify-center rounded-lg'
                                    style={{ backgroundColor: `${option.color || '#E0E0E0'}40` }}>
                                    {slide.visualizationType === 'bars' && (
                                        <div
                                            className='w-4/5 rounded-t-md transition-all duration-500'
                                            style={{
                                                height: `${percentage}%`,
                                                backgroundColor: option.color || '#663399'
                                            }}
                                        />
                                    )}
                                    {(slide.visualizationType === 'donut' || slide.visualizationType === 'pie') &&
                                        slide.showResponsesAsPercentage && (
                                            <span className='text-5xl font-bold' style={{ color: slide.textColor }}>
                                                {percentage}%
                                            </span>
                                        )}
                                </div>
                                <div className='mt-3 w-full truncate text-center text-2xl font-medium'>
                                    {option.text}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );

    const renderContent = () => {
        switch (phase) {
            case 'INSTRUCTIONS':
                return InstructionsView;
            case 'INTERACTION':
                return InteractionView;
            case 'RESULTS':
                return ResultsView;
            default:
                return null;
        }
    };

    return <PresenterWrapper slide={slide}>{renderContent()}</PresenterWrapper>;
};
