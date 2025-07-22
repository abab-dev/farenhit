'use client';

import React from 'react';

import { Button } from '@/registry/new-york-v4/ui/button';
import { Input } from '@/registry/new-york-v4/ui/input';
import { Label } from '@/registry/new-york-v4/ui/label';
import { Slide } from '@/types/slide';

import { ImageSettings } from '../settings-blocks/ImageSettings';

interface ContentSlideSettingsProps {
    slide: Slide & { contentType?: 'image' | 'video'; videoUrl?: string };
    updateSlide: (id: string, updates: Partial<Slide>) => void;
}

const ContentSlideSettings: React.FC<ContentSlideSettingsProps> = ({ slide, updateSlide }) => {
    const contentType = slide.contentType || 'image';

    return (
        <div className='space-y-4'>
            <div className='space-y-2 border-b pb-4'>
                <Label>Content Type</Label>
                <div className='flex space-x-2'>
                    {(['image', 'video'] as const).map((type) => (
                        <Button
                            key={type}
                            variant={contentType === type ? 'default' : 'outline'}
                            onClick={() => updateSlide(slide.id, { contentType: type })}
                            className='capitalize'>
                            {type}
                        </Button>
                    ))}
                </div>
            </div>

            {contentType === 'image' && <ImageSettings slide={slide} updateSlide={updateSlide} />}

            {contentType === 'video' && (
                <div className='space-y-2 border-b pb-4'>
                    <Label htmlFor='videoUrl'>Video URL</Label>
                    <Input
                        id='videoUrl'
                        placeholder='https://www.youtube.com/watch?v=...'
                        value={slide.videoUrl || ''}
                        onChange={(e) => updateSlide(slide.id, { videoUrl: e.target.value })}
                    />
                </div>
            )}
        </div>
    );
};

export { ContentSlideSettings };
