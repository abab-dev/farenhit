'use client';

import React from 'react';

import { Slide } from '@/types/slide';

import { ImageSettings } from '../settings-blocks/ImageSettings';

interface ImageSlideSettingsProps {
    slide: Slide;
    updateSlide: (id: string, updates: Partial<Slide>) => void;
}

const ImageSlideSettings: React.FC<ImageSlideSettingsProps> = ({ slide, updateSlide }) => {
    return (
        <div className='space-y-4'>
            <ImageSettings slide={slide} updateSlide={updateSlide} />
        </div>
    );
};

export { ImageSlideSettings };
