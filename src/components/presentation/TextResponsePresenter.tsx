'use client';

import React from 'react';

import { TextResponseSlideType } from '@/types/slide';

import { PresenterWrapper } from './PresenterWrapper';
import { MessageSquareQuote } from 'lucide-react';

interface TextResponsePresenterProps {
    slide: TextResponseSlideType;
}

export const TextResponsePresenter: React.FC<TextResponsePresenterProps> = ({ slide }) => {
    const Content = (
        <div className='flex h-full w-full flex-col items-center justify-center p-12 text-center'>
            <h1 className='text-4xl font-bold' style={{ color: slide.question.color || slide.textColor }}>
                {slide.question.content}
            </h1>
            <div className='mt-12 flex flex-grow flex-col items-center justify-center opacity-50'>
                <MessageSquareQuote size={64} />
                <p className='mt-4 text-2xl'>Participant responses will appear here live</p>
            </div>
        </div>
    );

    return <PresenterWrapper slide={slide}>{Content}</PresenterWrapper>;
};
