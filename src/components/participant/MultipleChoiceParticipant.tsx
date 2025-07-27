'use client';

import React, { useState } from 'react';

import { SlidePhase } from '@/app/present/page';
import { cn } from '@/lib/utils';
import { Button } from '@/registry/new-york-v4/ui/button';
import { MultipleChoiceSlideType } from '@/types/slide';

import { Socket } from 'socket.io-client';

interface MultipleChoiceParticipantProps {
    slide: MultipleChoiceSlideType;
    socket: Socket;
    sessionCode: string;
    phase: SlidePhase;
}

export const MultipleChoiceParticipant: React.FC<MultipleChoiceParticipantProps> = ({
    slide,
    socket,
    sessionCode,
    phase
}) => {
    const [voted, setVoted] = useState(false);
    const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
    const allowMultipleSelections = slide.allowMultipleSelections;

    const handleVote = (optionId: string) => {
        if (allowMultipleSelections) return;
        socket.emit('participant:vote', { sessionCode, slideId: slide.id, optionIds: [optionId] });
        setVoted(true);
    };

    const toggleOption = (optionId: string) => {
        setSelectedOptions((prev) =>
            prev.includes(optionId) ? prev.filter((id) => id !== optionId) : [...prev, optionId]
        );
    };

    const submitMultipleVotes = () => {
        if (selectedOptions.length === 0) return;
        socket.emit('participant:vote', { sessionCode, slideId: slide.id, optionIds: selectedOptions });
        setVoted(true);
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
        if (voted || phase === 'RESULTS') {
            return (
                <div className='text-center'>
                    <h2 className='text-xl font-semibold text-green-400 md:text-2xl'>Thanks for voting!</h2>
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
                                onClick={() =>
                                    allowMultipleSelections ? toggleOption(option.id) : handleVote(option.id)
                                }
                                style={option.color ? { backgroundColor: option.color } : {}}
                                className={cn(
                                    'h-auto py-8 text-lg text-white shadow-lg transition-opacity hover:opacity-90 md:text-xl',
                                    !option.color && 'bg-primary hover:bg-primary/90',
                                    allowMultipleSelections &&
                                        selectedOptions.includes(option.id) &&
                                        'ring-4 ring-white ring-offset-2 ring-offset-black'
                                )}>
                                {option.text}
                            </Button>
                        ))}
                    </div>
                    {allowMultipleSelections && (
                        <Button
                            onClick={submitMultipleVotes}
                            disabled={selectedOptions.length === 0}
                            className='mt-6 w-full max-w-md py-3 text-lg font-bold'>
                            Submit
                        </Button>
                    )}
                </>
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
