'use client';

import React from 'react';

import { VideoContentSlideType } from '@/types/slide';

import { TextLineBlock } from '../blocks/TextLineBlock';
import { CanvasWrapper } from './CanvasWrapper';

interface VideoCanvasProps {
    slide: VideoContentSlideType;
    updateSlide: (id: string, updates: Partial<VideoContentSlideType>) => void;
    activeSelection: { type: string; id: string | null; fieldKey?: string | null };
    setActiveSelection: (selection: { type: string; id: string | null; fieldKey?: string | null }) => void;
}

const VideoCanvas: React.FC<VideoCanvasProps> = ({ slide, updateSlide, activeSelection, setActiveSelection }) => {
    const isHeadingSelected =
        activeSelection.type === 'text-line-block' &&
        activeSelection.id === slide.id &&
        activeSelection.fieldKey === 'heading';

    const getYouTubeEmbedUrl = (url: string) => {
        if (!url) return '';
        try {
            const urlObj = new URL(url);
            if (urlObj.hostname.includes('youtube.com')) {
                const videoId = urlObj.searchParams.get('v');

                return videoId ? `https://www.youtube.com/embed/${videoId}` : '';
            }
            if (urlObj.hostname.includes('youtu.be')) {
                return `https://www.youtube.com/embed/${urlObj.pathname.slice(1)}`;
            }
        } catch (error) {
            console.error('Invalid URL for video embedding:', error);

            return '';
        }

        return url;
    };

    const videoEmbedUrl = getYouTubeEmbedUrl(slide.videoUrl || '');

    return (
        <CanvasWrapper slide={slide} setActiveSelection={setActiveSelection}>
            <div className='flex h-full w-full flex-col items-center justify-start p-6 pt-12'>
                {slide.heading && (
                    <TextLineBlock
                        slide={slide}
                        value={slide.heading}
                        fieldKey='heading'
                        updateSlide={updateSlide}
                        isSelected={isHeadingSelected}
                        onSelect={() =>
                            setActiveSelection({ type: 'text-line-block', id: slide.id, fieldKey: 'heading' })
                        }
                        placeholder='Your Heading...'
                        className='!text-4xl font-bold'
                    />
                )}
                {videoEmbedUrl ? (
                    <div className='mt-8 aspect-video w-full max-w-2xl'>
                        <iframe
                            className='h-full w-full rounded-lg'
                            src={videoEmbedUrl}
                            title='YouTube video player'
                            allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
                            allowFullScreen></iframe>
                    </div>
                ) : (
                    <div className='text-muted-foreground bg-muted border-border mt-8 flex h-48 w-full max-w-2xl items-center justify-center rounded-lg border-2 border-dashed'>
                        <p>Enter a valid YouTube URL in settings</p>
                    </div>
                )}
            </div>
        </CanvasWrapper>
    );
};

export { VideoCanvas };
