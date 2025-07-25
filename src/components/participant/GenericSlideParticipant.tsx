'use client';

import React from 'react';

import { cn } from '@/lib/utils';
import { Slide } from '@/types/slide';

interface GenericSlideParticipantProps {
    slide: Slide;
}

export const GenericSlideParticipant: React.FC<GenericSlideParticipantProps> = ({ slide }) => {
    let title = 'Waiting for question...';

    if (slide.type === 'multiple-choice' || slide.type === 'text-response') {
        title = slide.question.content;
    } else if (slide.type === 'image' || slide.type === 'video') {
        title = slide.heading?.content || 'Content Slide';
    } else if (slide.type === 'text-content') {
        title = slide.title || 'Content Slide';
    }

    const style: React.CSSProperties = {};
    if (slide.backgroundColor) {
        style.backgroundColor = slide.backgroundColor;
    }
    if (slide.backgroundImageUrl) {
        style.backgroundImage = `url(${slide.backgroundImageUrl})`;
        style.backgroundSize = 'cover';
        style.backgroundPosition = 'center';
    }

    return (
        <div
            className={cn('relative flex h-full w-full flex-col items-center justify-center p-4 text-white md:p-8', {
                'bg-gray-900': !slide.backgroundColor
            })}
            style={style}>
            <div className='absolute inset-0 bg-black/50' />
            <div className='relative z-10 text-center'>
                <h1 className='text-center text-2xl font-bold md:text-3xl'>{title}</h1>
                <p className='mt-6 text-base text-gray-300 md:mt-8 md:text-lg'>
                    Look at the main screen for the presentation.
                </p>
            </div>
        </div>
    );
};
