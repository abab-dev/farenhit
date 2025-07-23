'use client';

import React, { useMemo } from 'react';

import { cn } from '@/lib/utils';
import { MultipleChoiceSlideType } from '@/types/slide';

import { PresenterWrapper } from './PresenterWrapper';

interface MultipleChoicePresenterProps {
    slide: MultipleChoiceSlideType;
    liveResults?: Record<string, number>;
}

export const MultipleChoicePresenter: React.FC<MultipleChoicePresenterProps> = ({ slide, liveResults }) => {
    const responses = liveResults || slide.responses || {};

    const totalVotes = useMemo(() => {
        return Object.values(responses).reduce((sum, count) => sum + count, 0);
    }, [responses]);

    const Content = (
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

    return <PresenterWrapper slide={slide}>{Content}</PresenterWrapper>;
};
