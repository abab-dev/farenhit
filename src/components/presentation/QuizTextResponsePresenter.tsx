'use client';

import React from 'react';

import { SlidePhase } from '@/app/present/page';
import { Button } from '@/registry/new-york-v4/ui/button';
import { QuizTextResponseSlideType } from '@/types/slide';

import { PresenterWrapper } from './PresenterWrapper';
import { MessageSquareQuote, Play, Timer } from 'lucide-react';

interface QuizTextResponsePresenterProps {
    slide: QuizTextResponseSlideType;
    liveResults: any;
    phase: SlidePhase;
    timeLeft: number | null;
    bufferTimeLeft: number | null;
    onStart: () => void;
}
export const QuizTextResponsePresenter: React.FC<QuizTextResponsePresenterProps> = ({
    slide,
    liveResults,
    phase,
    timeLeft,
    bufferTimeLeft,
    onStart
}) => {
    const responses = liveResults || [];
    const hasImage = !!slide.mainImageUrl;

    const InstructionsView = (
        <div className='flex h-full w-full flex-col items-center justify-center p-12 text-center'>
            <h1 className='text-4xl font-bold' style={{ color: slide.question.color || slide.textColor }}>
                {slide.question.content}
            </h1>
            <div className='flex-grow' />
            <Button onClick={onStart} size='lg' className='bg-primary text-primary-foreground hover:bg-primary/90'>
                <Play className='mr-2 h-6 w-6' />
                Start Quiz
            </Button>
        </div>
    );

    const ImageViewOnly = (
        <div className='relative h-full w-full'>
            {}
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
        <div className='flex h-full w-full flex-col items-center p-12 text-center'>
            <div className='flex w-full items-center justify-between'>
                <div style={{ width: 100 }} />
                <h1
                    className='text-center text-4xl font-bold'
                    style={{ color: slide.question.color || slide.textColor }}>
                    {slide.question.content}
                </h1>
                <div className='bg-secondary text-secondary-foreground flex items-center gap-2 rounded-full px-4 py-2 text-2xl font-bold'>
                    <Timer />
                    <span>{timeLeft}</span>
                </div>
            </div>
            <div className='mt-12 flex flex-grow flex-col items-center justify-center opacity-50'>
                <MessageSquareQuote size={64} />
                <p className='mt-4 text-2xl'>{responses.length} answers received</p>
            </div>
        </div>
    );

    const ResultsView = (
        <div className='flex h-full w-full flex-col items-center p-12 text-center'>
            <h1 className='mb-8 text-4xl font-bold' style={{ color: slide.question.color || slide.textColor }}>
                {slide.question.content}
            </h1>
            <div className='w-full flex-grow overflow-y-auto'>
                {Array.isArray(responses) && responses.length > 0 ? (
                    <div className='grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
                        {responses.map((response: string, index: number) => {
                            const isCorrect = slide.correctAnswers
                                .map((a) => a.toLowerCase().trim())
                                .includes(response.toLowerCase().trim());

                            return (
                                <div
                                    key={index}
                                    className={`flex items-center justify-center rounded-lg p-4 text-left text-lg ${
                                        isCorrect ? 'bg-primary/20' : 'bg-muted'
                                    }`}>
                                    {response}
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <div className='flex h-full flex-col items-center justify-center opacity-50'>
                        <MessageSquareQuote size={64} />
                        <p className='mt-4 text-2xl'>No responses were received.</p>
                    </div>
                )}
            </div>
        </div>
    );

    const renderContent = () => {
        if (phase === 'INSTRUCTIONS' && hasImage) {
            return ImageViewOnly;
        }

        switch (phase) {
            case 'INSTRUCTIONS':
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
