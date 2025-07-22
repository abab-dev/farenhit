'use client';

import React from 'react';

import { Slide } from '@/types/slide';

interface SlideImageWrapperProps {
    slide: Slide & { mainImageUrl?: string; imageLayout?: 'left' | 'right' | 'behind' };
    children: React.ReactNode;
}

const SlideImageWrapper: React.FC<SlideImageWrapperProps> = ({ slide, children }) => {
    const hasImage = !!slide.mainImageUrl;
    const imageLayout = slide.imageLayout || 'behind';
    const isSideLayout = hasImage && (imageLayout === 'left' || imageLayout === 'right');

    return (
        <div className='relative h-full w-full'>
            {hasImage && imageLayout === 'behind' && (
                <div className='absolute inset-0 z-0'>
                    <img src={slide.mainImageUrl} alt='' className='h-full w-full object-cover opacity-20' />
                </div>
            )}

            <div className={`relative z-10 flex h-full w-full ${isSideLayout ? 'flex-row' : ''}`}>
                {isSideLayout && imageLayout === 'left' && (
                    <div className='flex w-2/5 flex-shrink-0 items-center justify-center p-4'>
                        <img
                            src={slide.mainImageUrl}
                            alt=''
                            className='max-h-full max-w-full rounded-md object-contain'
                        />
                    </div>
                )}

                <div className={`${isSideLayout ? 'w-3/5' : 'w-full'} h-full`}>{children}</div>

                {isSideLayout && imageLayout === 'right' && (
                    <div className='flex w-2/5 flex-shrink-0 items-center justify-center p-4'>
                        <img
                            src={slide.mainImageUrl}
                            alt=''
                            className='max-h-full max-w-full rounded-md object-contain'
                        />
                    </div>
                )}
            </div>
        </div>
    );
};

export { SlideImageWrapper };
