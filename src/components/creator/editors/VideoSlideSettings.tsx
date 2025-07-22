'use client';

import React from 'react';

import { Input } from '@/registry/new-york-v4/ui/input';
import { Label } from '@/registry/new-york-v4/ui/label';
import { Slide } from '@/types/slide';

import { ImageSettings } from '../settings-blocks/ImageSettings';

interface VideoSlideSettingsProps {
    slide: Slide & { videoUrl?: string };
    updateSlide: (id: string, updates: Partial<Slide>) => void;
}

const VideoSlideSettings: React.FC<VideoSlideSettingsProps> = ({ slide, updateSlide }) => {
    return (
        <div className='space-y-6'>
            <div className='space-y-2 border-b pb-4'>
                <Label htmlFor='videoUrl'>Video URL</Label>
                <Input
                    id='videoUrl'
                    placeholder='https://www.youtube.com/watch?v=...'
                    value={slide.videoUrl || ''}
                    onChange={(e) => updateSlide(slide.id, { videoUrl: e.target.value })}
                />
            </div>
            <ImageSettings slide={slide} updateSlide={updateSlide} />
        </div>
    );
};

export { VideoSlideSettings };
