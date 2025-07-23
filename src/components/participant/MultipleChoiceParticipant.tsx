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

    // We will implement this in the next phase
    const handleVote = (optionId: string) => {
        console.log(`Voting for ${optionId} in session ${sessionCode}`);
        // socket.emit('participant:vote', { sessionCode, slideId: slide.id, optionId });
        setVoted(optionId);
    };

    return (
        <div className='flex h-full w-full flex-col items-center justify-center bg-gray-800 p-8 text-white'>
            <h1 className='mb-8 text-center text-3xl font-bold'>{slide.question.content}</h1>

            {voted ? (
                <div className='text-center'>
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
                            className='h-24 text-xl shadow-lg'>
                            {option.text}
                        </Button>
                    ))}
                </div>
            )}
        </div>
    );
};
