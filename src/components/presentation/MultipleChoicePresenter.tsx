'use client';

import React, { useMemo } from 'react';

import { SlidePhase } from '@/app/present/page';
import { cn } from '@/lib/utils';
import { MultipleChoiceSlideType } from '@/types/slide';

import { PresenterWrapper } from './PresenterWrapper';
import { Check } from 'lucide-react';

interface MultipleChoicePresenterProps {
    slide: MultipleChoiceSlideType;
    liveResults?: Record<string, number>;
    phase: SlidePhase;
}

export const MultipleChoicePresenter: React.FC<MultipleChoicePresenterProps> = ({ slide, liveResults, phase }) => {
    const responses = liveResults || slide.responses || {};

    const totalVotes = useMemo(() => {
        return Object.values(responses).reduce((sum, count) => sum + count, 0);
    }, [responses]);

    const InstructionsView = (
        <div className='flex h-full w-full flex-col items-center justify-center p-12'>
            <h1 className='text-center text-4xl font-bold' style={{ color: slide.question.color || slide.textColor }}>
                {slide.question.content}
            </h1>
        </div>
    );

    const InteractionView = (
        <div className='flex h-full w-full flex-col items-center justify-start gap-8 p-12'>
            <h1 className='text-center text-4xl font-bold' style={{ color: slide.question.color || slide.textColor }}>
                {slide.question.content}
            </h1>
            <div className='flex flex-grow items-center justify-center text-2xl opacity-50'>
                <p>
                    {totalVotes} {totalVotes === 1 ? 'vote' : 'votes'} received
                </p>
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
                        const isCorrect =
                            slide.correctAnswerIds !== undefined && slide.correctAnswerIds.includes(option.id);

                        return (
                            <div
                                key={option.id}
                                className={cn('flex flex-col items-center rounded-lg p-4 transition-all')}>
                                <div className='mb-2 flex items-center text-xl font-semibold'>
                                    {votes}
                                    {isCorrect && <Check className='ml-2 h-6 w-6 text-green-600' />}
                                </div>

                                <div
                                    className='relative flex h-48 w-full items-end justify-center rounded-lg'
                                    style={{ color: option.color }}>
                                    {slide.visualizationType === 'bars' && (
                                        <div
                                            className='w-4/5 rounded-t-md transition-all duration-500'
                                            style={{
                                                height: `${percentage}%`,
                                                backgroundColor: option.color || 'var(--primary)'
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

                                <div className='mt-3 flex w-full items-center justify-center gap-2 truncate text-center text-2xl font-medium'>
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
