'use client';

import React from 'react';

import { VideoContentSlideType } from '@/types/slide';

import { PresenterWrapper } from './PresenterWrapper';

interface VideoPresenterProps {
    slide: VideoContentSlideType;
}

export const VideoPresenter: React.FC<VideoPresenterProps> = ({ slide }) => {
    const getYouTubeEmbedUrl = (url: string) => {
        if (!url) return '';
        try {
            const urlObj = new URL(url);
            if (urlObj.hostname.includes('youtube.com')) {
                const videoId = urlObj.searchParams.get('v');

                return videoId ? `https://www.youtube.com/embed/${videoId}?autoplay=1` : '';
            }
            if (urlObj.hostname.includes('youtu.be')) {
                return `https://www.youtube.com/embed/${urlObj.pathname.slice(1)}?autoplay=1`;
            }
        } catch (error) {
            return '';
        }

        return url;
    };

    const videoEmbedUrl = getYouTubeEmbedUrl(slide.videoUrl || '');

    const Content = (
        <div className='flex h-full w-full flex-col items-center justify-center gap-8 p-12'>
            {slide.heading && (
                <h1
                    className='text-center text-5xl font-bold'
                    style={{ color: slide.heading.color || slide.textColor }}>
                    {slide.heading.content}
                </h1>
            )}
            {videoEmbedUrl ? (
                <div className='aspect-video w-full max-w-4xl'>
                    <iframe
                        className='h-full w-full rounded-lg'
                        src={videoEmbedUrl}
                        title='YouTube video player'
                        allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'
                        allowFullScreen></iframe>
                </div>
            ) : (
                <div className='border-border bg-muted text-muted-foreground flex h-64 w-full max-w-4xl items-center justify-center rounded-lg border-2 border-dashed'>
                    <p>Invalid or missing video URL.</p>
                </div>
            )}
        </div>
    );

    return <PresenterWrapper slide={slide}>{Content}</PresenterWrapper>;
};
