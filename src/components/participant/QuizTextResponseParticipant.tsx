//
// src/components/participant/QuizTextResponseParticipant.tsx
// (NEW FILE)
//

'use client';

import React, { FormEvent, useEffect, useState } from 'react';

import { SlidePhase } from '@/app/present/page';
import { Button } from '@/registry/new-york-v4/ui/button';
import { Textarea } from '@/registry/new-york-v4/ui/textarea';
import { QuizTextResponseSlideType } from '@/types/slide';

import { Socket } from 'socket.io-client';

//
// src/components/participant/QuizTextResponseParticipant.tsx
// (NEW FILE)
//

interface QuizTextResponseParticipantProps {
    slide: QuizTextResponseSlideType;
    socket: Socket;
    sessionCode: string;
    phase: SlidePhase;
}

export const QuizTextResponseParticipant: React.FC<QuizTextResponseParticipantProps> = ({
    slide,
    socket,
    sessionCode,
    phase
}) => {
    const [submitted, setSubmitted] = useState(false);
    const [response, setResponse] = useState('');
    const [isTimeUp, setIsTimeUp] = useState(false);

    useEffect(() => {
        if (phase === 'INTERACTION') {
            const timer = setTimeout(() => {
                if (!submitted) {
                    setIsTimeUp(true);
                }
            }, slide.timerDuration * 1000);

            return () => clearTimeout(timer);
        }
    }, [phase, slide.timerDuration, submitted]);

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (!response.trim() || submitted || isTimeUp) return;
        socket.emit('participant:submit_text', { sessionCode, slideId: slide.id, response });
        setSubmitted(true);
    };

    const wrapperStyle: React.CSSProperties = {
        backgroundColor: slide.backgroundColor || '#1f2937', // bg-gray-800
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

        if (submitted) {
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
                    <h2 className='text-2xl font-semibold'>The quiz has ended.</h2>
                    <p className='mt-2 text-gray-300'>Look at the main screen for the results.</p>
                </div>
            );
        }

        if (phase === 'INTERACTION') {
            return (
                <div className='flex w-full max-w-md flex-col items-center'>
                    <h1
                        className='mb-8 text-center text-3xl font-bold'
                        style={{ color: slide.question.color || wrapperStyle.color }}>
                        {slide.question.content}
                    </h1>
                    <form onSubmit={handleSubmit} className='w-full'>
                        <Textarea
                            value={response}
                            onChange={(e) => setResponse(e.target.value)}
                            placeholder={slide.placeholder || 'Type your answer...'}
                            className='min-h-[120px] resize-none border-gray-600 bg-gray-700 text-base text-white placeholder-gray-400 focus:ring-purple-500'
                            autoFocus
                        />
                        <Button
                            type='submit'
                            className='mt-4 w-full bg-purple-600 hover:bg-purple-700'
                            disabled={!response.trim()}>
                            Submit
                        </Button>
                    </form>
                </div>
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
