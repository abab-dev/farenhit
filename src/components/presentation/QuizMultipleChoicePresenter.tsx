'use client';

import React, { useMemo } from 'react';

import { SlidePhase } from '@/app/present/page';
import { cn } from '@/lib/utils';
import { Button } from '@/registry/new-york-v4/ui/button';
import { QuizMultipleChoiceSlideType } from '@/types/slide';

import { PresenterWrapper } from './PresenterWrapper';
import { Play, Timer } from 'lucide-react';

interface QuizMultipleChoicePresenterProps {
    slide: QuizMultipleChoiceSlideType;
    liveResults?: Record<string, number>;
    phase: SlidePhase;
    timeLeft: number | null;
    bufferTimeLeft: number | null;
    onStart: () => void;
}
export const QuizMultipleChoicePresenter: React.FC<QuizMultipleChoicePresenterProps> = ({
    slide,
    liveResults,
    phase,
    timeLeft,
    bufferTimeLeft,
    onStart
}) => {
    const responses = liveResults || slide.responses || {};
    const totalVotes = useMemo(() => Object.values(responses).reduce((sum, count) => sum + count, 0), [responses]);
    const hasImage = !!slide.mainImageUrl;
    // View for when there is NO image on the slide initially
    const InstructionsView = (
        <div className='flex h-full w-full flex-col items-center justify-center p-12 text-center'>
            <h1 className='text-4xl font-bold' style={{ color: slide.question.color || slide.textColor }}>
                {slide.question.content}
            </h1>
            <div className='flex-grow' />
            <Button onClick={onStart} size='lg' className='bg-green-600 hover:bg-green-700'>
                <Play className='mr-2 h-6 w-6' />
                Start Quiz
            </Button>
        </div>
    );

    // View for when there IS an image. The PresenterWrapper will show the image.
    const ImageViewOnly = (
        <div className='relative h-full w-full'>
            {/* This div is intentionally empty. The image is rendered by the parent wrapper. */}
            <div className='absolute right-5 bottom-5 z-20 rounded-md bg-black/50 p-2 text-sm text-white'>
                Press Enter to start quiz
            </div>
        </div>
    );

    const GetReadyView = (
        <div className='flex h-full w-full flex-col items-center justify-center p-12 text-center'>
            <h1 className='mb-8 text-4xl font-bold' style={{ color: slide.question.color || slide.textColor }}>
                {slide.question.content}
            </h1>
            <div className='text-9xl font-bold'>{bufferTimeLeft}</div>
            <h2 className='mt-8 text-4xl font-semibold'>Get Ready!</h2>
        </div>
    );

    const InteractionView = (
        <div className='flex h-full w-full flex-col items-center justify-start gap-8 p-12'>
            <div className='flex w-full items-center justify-between'>
                <div style={{ width: 100 }} /> {/* Spacer */}
                <h1
                    className='text-center text-4xl font-bold'
                    style={{ color: slide.question.color || slide.textColor }}>
                    {slide.question.content}
                </h1>
                <div className='flex items-center gap-2 rounded-full bg-black/20 px-4 py-2 text-2xl font-bold'>
                    <Timer />
                    <span>{timeLeft}</span>
                </div>
            </div>

            <div className='flex w-full flex-grow items-center justify-center'>
                <p className='text-2xl opacity-50'>{totalVotes} answers</p>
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
                        slide.options.length <= 3 ? `grid-cols-${slide.options.length}` : 'grid-cols-2 lg:grid-cols-3'
                    )}>
                    {slide.options.map((option) => {
                        const votes = responses[option.id] || 0;
                        const percentage = totalVotes > 0 ? Math.round((votes / totalVotes) * 100) : 0;
                        const isCorrect = slide.correctAnswerIds.includes(option.id);

                        return (
                            <div
                                key={option.id}
                                className={cn(
                                    'flex flex-col items-center rounded-lg p-4 transition-all',
                                    isCorrect ? 'bg-green-500/30 ring-2 ring-green-400' : 'opacity-50'
                                )}>
                                <div className='mb-2 text-xl font-semibold'>
                                    {votes} ({percentage}%)
                                </div>
                                <div
                                    className='relative flex h-48 w-full items-end justify-center rounded-lg'
                                    style={{ backgroundColor: `${option.color || '#E0E0E0'}40` }}>
                                    <div
                                        className='w-4/5 rounded-t-md transition-all duration-500'
                                        style={{
                                            height: `${percentage}%`,
                                            backgroundColor: option.color || '#663399'
                                        }}
                                    />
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
        // This is the core logic change. If it's the instruction phase AND there's an image,
        // show only the image view. Otherwise, proceed with the normal phase logic.
        if (phase === 'INSTRUCTIONS' && hasImage) {
            return ImageViewOnly;
        }

        switch (phase) {
            case 'INSTRUCTIONS': // This case now only runs if there is NO image
                return InstructionsView;
            case 'GET_READY':
                return GetReadyView;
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
