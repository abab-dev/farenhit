'use client';

import React, { useState } from 'react';

import { Button } from '@/registry/new-york-v4/ui/button';
import { MultipleChoiceSlideType } from '@/types/slide';

import { Socket } from 'socket.io-client';

interface MultipleChoiceParticipantProps {
    slide: MultipleChoiceSlideType;
    socket: Socket;
    sessionCode: string;
}

export const MultipleChoiceParticipant: React.FC<MultipleChoiceParticipantProps> = ({ slide, socket, sessionCode }) => {
    const [voted, setVoted] = useState<string | null>(null);

    const handleVote = (optionId: string) => {
        socket.emit('participant:vote', { sessionCode, slideId: slide.id, optionId });
        setVoted(optionId);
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

    return (
        <div className='relative flex h-full w-full flex-col items-center justify-center p-8' style={wrapperStyle}>
            <div className='absolute inset-0 bg-black/50' />
            <div className='relative z-10 flex w-full flex-col items-center justify-center text-center'>
                <h1 className='mb-8 text-3xl font-bold' style={{ color: slide.question.color || wrapperStyle.color }}>
                    {slide.question.content}
                </h1>
                {voted ? (
                    <div>
                        <h2 className='text-2xl font-semibold text-green-400'>Thanks for voting!</h2>
                        <p className='mt-2 text-gray-300'>Look at the main screen for the results.</p>
                    </div>
                ) : (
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
                )}
            </div>
        </div>
    );
};
