'use client';

import React, { FormEvent, useState } from 'react';

import { SlidePhase } from '@/app/present/page';
import { cn } from '@/lib/utils';
import { Button } from '@/registry/new-york-v4/ui/button';
import { Textarea } from '@/registry/new-york-v4/ui/textarea';
import { TextResponseSlideType } from '@/types/slide';

import { Socket } from 'socket.io-client';

interface TextResponseParticipantProps {
    slide: TextResponseSlideType;
    socket: Socket;
    sessionCode: string;
    phase: SlidePhase;
}

export const TextResponseParticipant: React.FC<TextResponseParticipantProps> = ({
    slide,
    socket,
    sessionCode,
    phase
}) => {
    const [submitted, setSubmitted] = useState(false);
    const [response, setResponse] = useState('');

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (!response.trim() || submitted) return;
        socket.emit('participant:submit_text', { sessionCode, slideId: slide.id, response });
        setSubmitted(true);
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
        if (submitted || phase === 'RESULTS') {
            return (
                <div className='text-center'>
                    <h2 className='text-xl font-semibold text-green-400 md:text-2xl'>Thanks for your response!</h2>
                    <p className='mt-2 text-gray-300'>Look at the main screen for the presentation.</p>
                </div>
            );
        }

        if (phase === 'INTERACTION') {
            return (
                <div className='flex w-full max-w-md flex-col items-center'>
                    <h1
                        className='mb-8 text-center text-2xl font-bold md:text-3xl'
                        style={{ color: slide.question.color || slide.textColor }}>
                        {slide.question.content}
                    </h1>
                    <form onSubmit={handleSubmit} className='w-full'>
                        <Textarea
                            value={response}
                            onChange={(e) => setResponse(e.target.value)}
                            placeholder={slide.placeholder || 'Type your answer...'}
                            className='focus-visible:ring-primary min-h-[120px] resize-none border-gray-700 bg-gray-800 text-base text-white placeholder:text-gray-500'
                            autoFocus
                        />
                        <Button
                            type='submit'
                            className='bg-primary text-primary-foreground hover:bg-primary/90 mt-4 w-full py-3 text-base font-bold'
                            disabled={!response.trim()}>
                            Submit
                        </Button>
                    </form>
                </div>
            );
        }

        // phase === 'INSTRUCTIONS'
        return (
            <div className='text-center'>
                <h2 className='text-xl font-semibold md:text-2xl'>Get ready to answer...</h2>
                <p className='mt-2 text-gray-300'>The question will appear here shortly.</p>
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
