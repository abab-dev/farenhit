import React from 'react';

import { cn } from '@/lib/utils';
import { Slide } from '@/types/slide';

interface PresenterWrapperProps {
    slide: Slide;
    children: React.ReactNode;
}

export const PresenterWrapper: React.FC<PresenterWrapperProps> = ({ slide, children }) => {
    const hasImage = !!slide.mainImageUrl;
    const imageLayout = slide.imageLayout || 'behind';
    const isSideLayout = hasImage && (imageLayout === 'left' || imageLayout === 'right');

    const style: React.CSSProperties = {};
    if (slide.backgroundColor) style.backgroundColor = slide.backgroundColor;
    if (slide.textColor) style.color = slide.textColor;
    if (slide.backgroundImageUrl) {
        style.backgroundImage = `url(${slide.backgroundImageUrl})`;
        style.backgroundSize = 'cover';
        style.backgroundPosition = 'center';
    }

    return (
        <div
            className={cn(
                'relative h-full w-full',
                !slide.backgroundColor && 'bg-background',
                !slide.textColor && 'text-foreground'
            )}
            style={style}>
            {hasImage && imageLayout === 'behind' && (
                <div className='absolute inset-0 z-0'>
                    <img src={slide.mainImageUrl} alt='' className='h-full w-full object-cover opacity-20' />
                </div>
            )}
            <div className={`relative z-10 flex h-full w-full ${isSideLayout ? 'flex-row' : ''}`}>
                {isSideLayout && imageLayout === 'left' && (
                    <div className='flex w-2/5 flex-shrink-0 items-center justify-center p-8'>
                        <img
                            src={slide.mainImageUrl}
                            alt=''
                            className='max-h-full max-w-full rounded-md object-contain'
                        />
                    </div>
                )}
                <div className={`${isSideLayout ? 'w-3/5' : 'w-full'} h-full`}>{children}</div>
                {isSideLayout && imageLayout === 'right' && (
                    <div className='flex w-2/5 flex-shrink-0 items-center justify-center p-8'>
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
