'use client';

import React from 'react';

import { ImageContentSlideType } from '@/types/slide';

import { PresenterWrapper } from './PresenterWrapper';

interface ImagePresenterProps {
    slide: ImageContentSlideType;
}

export const ImagePresenter: React.FC<ImagePresenterProps> = ({ slide }) => {
    const Content = (
        <div className='flex h-full w-full flex-col items-center justify-center p-12'>
            {slide.heading && (
                <h1 className='text-5xl font-bold' style={{ color: slide.heading.color || slide.textColor }}>
                    {slide.heading.content}
                </h1>
            )}
        </div>
    );

    return <PresenterWrapper slide={slide}>{Content}</PresenterWrapper>;
};
