'use client';

import React from 'react';

import { SlidePhase } from '@/app/present/page';
import { TextResponseSlideType } from '@/types/slide';

import { PresenterWrapper } from './PresenterWrapper';
import { MessageSquareQuote, Timer } from 'lucide-react';

interface TextResponsePresenterProps {
    slide: TextResponseSlideType;
    phase: SlidePhase;
    timeLeft: number | null;
    liveResults: any;
}

export const TextResponsePresenter: React.FC<TextResponsePresenterProps> = ({
    slide,
    phase,
    timeLeft,
    liveResults
}) => {
    const responses = liveResults || [];

    const InstructionsView = (
        <div className='flex h-full w-full flex-col items-center justify-center p-12 text-center'>
            <h1 className='text-4xl font-bold' style={{ color: slide.question.color || slide.textColor }}>
                {slide.question.content}
            </h1>
        </div>
    );

    const InteractionView = (
        <div className='flex h-full w-full flex-col items-center p-12 text-center'>
            <div className='flex w-full items-center justify-between'>
                <div style={{ width: timeLeft ? 100 : 0 }} />
                <h1
                    className='text-center text-4xl font-bold'
                    style={{ color: slide.question.color || slide.textColor }}>
                    {slide.question.content}
                </h1>
                {timeLeft !== null ? (
                    <div className='bg-secondary text-secondary-foreground flex items-center gap-2 rounded-full px-4 py-2 text-2xl font-bold'>
                        <Timer />
                        <span>{timeLeft}</span>
                    </div>
                ) : (
                    <div />
                )}
            </div>
            <div className='mt-12 flex flex-grow flex-col items-center justify-center opacity-50'>
                <MessageSquareQuote size={64} />
                <p className='mt-4 text-2xl'>
                    {responses.length} {responses.length === 1 ? 'response' : 'responses'} received
                </p>
            </div>
        </div>
    );

    const ResultsView = (
        <div className='flex h-full w-full flex-col items-center p-12 text-center'>
            <h1 className='mb-8 text-4xl font-bold' style={{ color: slide.question.color || slide.textColor }}>
                {slide.question.content}
            </h1>
            <div className='w-full flex-grow overflow-y-auto'>
                {Array.isArray(liveResults) && liveResults.length > 0 ? (
                    <div className='grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'>
                        {liveResults.map((response, index) => (
                            <div
                                key={index}
                                className='bg-muted text-muted-foreground flex items-center justify-center rounded-lg p-4 text-left text-lg'>
                                {response}
                            </div>
                        ))}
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
