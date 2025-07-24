//
// src/components/participant/QuizMultipleChoiceParticipant.tsx
// (NEW FILE)
//

'use client';

import React, { useEffect, useState } from 'react';

import { SlidePhase } from '@/app/present/page';
import { Button } from '@/registry/new-york-v4/ui/button';
import { QuizMultipleChoiceSlideType } from '@/types/slide';

import { Socket } from 'socket.io-client';

//
// src/components/participant/QuizMultipleChoiceParticipant.tsx
// (NEW FILE)
//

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

    const wrapperStyle: React.CSSProperties = {
        backgroundColor: slide.backgroundColor || '#1f2937',
        color: slide.textColor || '#ffffff'
    };

    if (slide.backgroundImageUrl) {
        wrapperStyle.backgroundImage = `url(${slide.backgroundImageUrl})`;
        wrapperStyle.backgroundSize = 'cover';
        wrapperStyle.backgroundPosition = 'center';
    }

    const renderContent = () => {
        if (isTimeUp) {
            return (
                <div className='text-center'>
                    <h2 className='text-2xl font-semibold text-red-400'>Time's up!</h2>
                    <p className='mt-2 text-gray-300'>Look at the main screen for the results.</p>
                </div>
            );
        }

        if (voted) {
            return (
                <div className='text-center'>
                    <h2 className='text-2xl font-semibold text-green-400'>Your answer is locked in!</h2>
                    <p className='mt-2 text-gray-300'>Look at the main screen for the results.</p>
                </div>
            );
        }

        if (phase === 'RESULTS') {
            return (
                <div className='text-center'>
                    <h2 className='text-2xl font-semibold'>Voting has ended.</h2>
                    <p className='mt-2 text-gray-300'>Look at the main screen for the results.</p>
                </div>
            );
        }

        if (phase === 'INTERACTION') {
            return (
                <>
                    <h1
                        className='mb-8 text-3xl font-bold'
                        style={{ color: slide.question.color || wrapperStyle.color }}>
                        {slide.question.content}
                    </h1>
                    <div className='grid w-full max-w-md grid-cols-1 gap-4 md:grid-cols-2'>
                        {slide.options.map((option) => (
                            <Button
                                key={option.id}
                                onClick={() => handleVote(option.id)}
                                style={{ backgroundColor: option.color || '#663399' }}
                                className='h-24 text-xl text-white shadow-lg'>
                                {option.text}
                            </Button>
                        ))}
                    </div>
                </>
            );
        }

        // phase === 'INSTRUCTIONS' or 'GET_READY'
        return (
            <div className='text-center'>
                <h2 className='text-2xl font-semibold'>Get ready to answer...</h2>
                <p className='mt-2 text-gray-300'>The question will appear here shortly.</p>
                {slide.mainImageUrl && (
                    <p className='mt-4 text-sm text-gray-400'>Look at the main screen for the image.</p>
                )}
            </div>
        );
    };

    return (
        <div className='relative flex h-full w-full flex-col items-center justify-center p-8' style={wrapperStyle}>
            <div className='absolute inset-0 bg-black/50' />
            <div className='relative z-10 flex w-full flex-col items-center justify-center text-center'>
                {renderContent()}
            </div>
        </div>
    );
};
