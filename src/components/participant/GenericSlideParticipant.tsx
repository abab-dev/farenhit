'use client';

import React from 'react';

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

    const wrapperStyle: React.CSSProperties = {
        backgroundColor: slide.backgroundColor || '#111827'
    };

    if (slide.backgroundImageUrl) {
        wrapperStyle.backgroundImage = `url(${slide.backgroundImageUrl})`;
        wrapperStyle.backgroundSize = 'cover';
        wrapperStyle.backgroundPosition = 'center';
    }

    return (
        <div className='relative flex h-full w-full flex-col items-center justify-center p-8' style={wrapperStyle}>
            <div className='absolute inset-0 bg-black/50' />
            <div className='relative z-10 text-center text-white'>
                <h1 className='text-center text-3xl font-bold'>{title}</h1>
                <p className='mt-8 text-lg text-gray-400'>Look at the main screen for the presentation.</p>
            </div>
        </div>
    );
};
