'use client';

import React from 'react';

import { Slide } from '@/types/slide';

interface GenericSlideParticipantProps {
    slide: Slide;
}

export const GenericSlideParticipant: React.FC<GenericSlideParticipantProps> = ({ slide }) => {
    let title = 'Waiting for question...';

    // Different slide types have their main text in different properties
    if (slide.type === 'multiple-choice' || slide.type === 'text-response') {
        title = slide.question.content;
    } else if (slide.type === 'image' || slide.type === 'video') {
        title = slide.heading?.content || 'Content Slide';
    } else if (slide.type === 'text-content') {
        // For tiptap, we can't easily render it here without the editor.
        // So we'll just show the slide title. A proper implementation would
        // render the Tiptap content read-only.
        title = slide.title || 'Content Slide';
    }

    return (
        <div className='flex h-full w-full flex-col items-center justify-center bg-gray-900 p-8 text-white'>
            <h1 className='text-center text-3xl font-bold'>{title}</h1>
            <p className='mt-8 text-lg text-gray-400'>Look at the main screen for the presentation.</p>
        </div>
    );
};
