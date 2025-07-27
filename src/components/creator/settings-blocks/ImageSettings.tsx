// src/components/creator/settings-blocks/ImageSettings.tsx
'use client';

import React from 'react';

import { Button } from '@/registry/new-york-v4/ui/button';
import { Input } from '@/registry/new-york-v4/ui/input';
import { Label } from '@/registry/new-york-v4/ui/label';
import { usePresentationActions } from '@/stores/presentationStore';
import { Slide } from '@/types/slide';

// src/components/creator/settings-blocks/ImageSettings.tsx

interface ImageSettingsProps {
    slide: Slide & { mainImageUrl?: string; imageLayout?: 'left' | 'right' | 'behind' };
}

const ImageSettings: React.FC<ImageSettingsProps> = ({ slide }) => {
    const { updateSlide } = usePresentationActions();
    const layouts: ('left' | 'right' | 'behind')[] = ['left', 'right', 'behind'];

    return (
        <div className='space-y-4 border-b pb-4'>
            <h4 className='text-lg font-medium text-gray-700'>Image</h4>
            <div className='space-y-2'>
                <Label htmlFor='mainImageUrl'>Image URL</Label>
                <Input
                    id='mainImageUrl'
                    placeholder='https://example.com/image.png'
                    value={slide.mainImageUrl || ''}
                    onChange={(e) => updateSlide(slide.id, { mainImageUrl: e.target.value })}
                />
            </div>
            {slide.mainImageUrl && (
                <div className='space-y-2'>
                    <Label>Image Layout</Label>
                    <div className='flex space-x-2'>
                        {layouts.map((layout) => (
                            <Button
                                key={layout}
                                variant={(slide.imageLayout || 'behind') === layout ? 'default' : 'outline'}
                                onClick={() => updateSlide(slide.id, { imageLayout: layout })}
                                className='capitalize'>
                                {layout}
                            </Button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export { ImageSettings };
