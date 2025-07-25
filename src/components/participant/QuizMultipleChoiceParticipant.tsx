'use client';

import React, { useEffect, useState } from 'react';

import { SlidePhase } from '@/app/present/page';
import { cn } from '@/lib/utils';
import { Button } from '@/registry/new-york-v4/ui/button';
import { QuizMultipleChoiceSlideType } from '@/types/slide';

import { Socket } from 'socket.io-client';

interface QuizMultipleChoiceParticipantProps {
    slide: QuizMultipleChoiceSlideType;
    socket: Socket;
    sessionCode: string;
    phase: SlidePhase;
}

export const QuizMultipleChoiceParticipant: React.FC<QuizMultipleChoiceParticipantProps> = ({
    slide,
    socket,
    sessionCode,
    phase
}) => {
    const [voted, setVoted] = useState<string | null>(null);
    const [isTimeUp, setIsTimeUp] = useState(false);

    useEffect(() => {
        if (phase === 'INTERACTION') {
            const timer = setTimeout(() => {
                if (!voted) {
                    setIsTimeUp(true);
                }
            }, slide.timerDuration * 1000);

            return () => clearTimeout(timer);
        }
    }, [phase, slide.timerDuration, voted]);

    const handleVote = (optionId: string) => {
        if (voted || isTimeUp) return;
        socket.emit('participant:vote', { sessionCode, slideId: slide.id, optionId });
        setVoted(optionId);
    };

    const style: React.CSSProperties = {};
    if (slide.backgroundColor) style.backgroundColor = slide.backgroundColor;
    if (slide.textColor) style.color = slide.textColor;
    if (slide.backgroundImageUrl) {
        style.backgroundImage = `url(${slide.backgroundImageUrl})`;
        style.backgroundSize = 'cover';
        style.backgroundPosition = 'center';
    }

    const renderContent = () => {
        if (isTimeUp) {
            return (
                <div className='text-center'>
                    <h2 className='text-destructive text-xl font-semibold md:text-2xl'>Time's up!</h2>
                    <p className='mt-2 text-gray-300'>Look at the main screen for the results.</p>
                </div>
            );
        }

        if (voted) {
            return (
                <div className='text-center'>
                    <h2 className='text-xl font-semibold text-green-400 md:text-2xl'>Your answer is locked in!</h2>
                    <p className='mt-2 text-gray-300'>Look at the main screen for the results.</p>
                </div>
            );
        }

        if (phase === 'RESULTS') {
            return (
                <div className='text-center'>
                    <h2 className='text-xl font-semibold md:text-2xl'>Voting has ended.</h2>
                    <p className='mt-2 text-gray-300'>Look at the main screen for the results.</p>
                </div>
            );
        }

        if (phase === 'INTERACTION') {
            return (
                <>
                    <h1
                        className='mb-8 text-2xl font-bold md:text-3xl'
                        style={{ color: slide.question.color || slide.textColor }}>
                        {slide.question.content}
                    </h1>
                    <div className='grid w-full max-w-md grid-cols-1 gap-4 md:grid-cols-2'>
                        {slide.options.map((option) => (
                            <Button
                                key={option.id}
                                onClick={() => handleVote(option.id)}
                                style={option.color ? { backgroundColor: option.color } : {}}
                                className={cn(
                                    'h-auto py-8 text-lg text-white shadow-lg transition-opacity hover:opacity-90 md:text-xl',
                                    !option.color && 'bg-primary hover:bg-primary/90'
                                )}>
                                {option.text}
                            </Button>
                        ))}
                    </div>
                </>
            );
        }

        return (
            <div className='text-center'>
                <h2 className='text-xl font-semibold md:text-2xl'>Get ready to answer...</h2>
                <p className='mt-2 text-gray-300'>The question will appear here shortly.</p>
                {slide.mainImageUrl && (
                    <p className='mt-4 text-sm text-gray-400'>Look at the main screen for the image.</p>
                )}
            </div>
        );
    };

    return (
        <div
            className={cn('relative flex h-full w-full flex-col items-center justify-center p-4 md:p-8', {
                'bg-gray-900 text-white': !slide.backgroundColor
            })}
            style={style}>
            <div className='absolute inset-0 bg-black/50' />
            <div className='relative z-10 flex w-full flex-col items-center justify-center text-center'>
                {renderContent()}
            </div>
        </div>
    );
};
