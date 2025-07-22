'use client';

import React from 'react';

import { Slide } from '@/types/slide';

import { QuestionBlock } from '../blocks/QuestionBlock';
import { SlideImageWrapper } from './SlideImageWrapper';

interface ContentCanvasProps {
    slide: Slide & { contentType?: 'image' | 'video'; videoUrl?: string };
    updateSlide: (id: string, updates: Partial<Slide>) => void;
    activeSelection: { type: string; id: string | null };
    setActiveSelection: (selection: { type: string; id: string | null }) => void;
}

const ContentCanvas: React.FC<ContentCanvasProps> = ({ slide, updateSlide, activeSelection, setActiveSelection }) => {
    const isQuestionBlockSelected = activeSelection.type === 'question-block' && activeSelection.id === slide.id;
    const contentType = slide.contentType || 'image';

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

        return url; // Fallback for other video sources
    };

    const videoEmbedUrl = getYouTubeEmbedUrl(slide.videoUrl || '');

    const ImageContent = (
        <div className='flex h-full w-full flex-col items-center justify-start p-6 pt-12'>
            <QuestionBlock
                slide={slide}
                updateSlide={updateSlide}
                isSelected={isQuestionBlockSelected}
                onSelect={() => setActiveSelection({ type: 'question-block', id: slide.id })}
            />
        </div>
    );

    const VideoContent = (
        <div className='flex h-full w-full flex-col items-center justify-start p-6 pt-12'>
            <QuestionBlock
                slide={slide}
                updateSlide={updateSlide}
                isSelected={isQuestionBlockSelected}
                onSelect={() => setActiveSelection({ type: 'question-block', id: slide.id })}
            />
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
                <div className='mt-8 flex h-48 w-full max-w-2xl items-center justify-center rounded-lg border-2 border-dashed bg-gray-100 text-gray-400'>
                    <p>Enter a valid YouTube URL in settings</p>
                </div>
            )}
        </div>
    );

    return (
        <div
            className='h-full w-full'
            style={{
                backgroundColor: slide.backgroundColor || '#ffffff',
                color: slide.textColor || '#000000'
            }}
            onClick={() => setActiveSelection({ type: 'slide', id: slide.id })}>
            {contentType === 'image' ? (
                <SlideImageWrapper slide={slide}>{ImageContent}</SlideImageWrapper>
            ) : (
                VideoContent
            )}
        </div>
    );
};

export { ContentCanvas };
