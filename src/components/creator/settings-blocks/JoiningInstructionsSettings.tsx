// components/creator/settings-blocks/JoiningInstructionsSettings.tsx
'use client';

import React from 'react';

import { Icon } from '@/components/creator/icon';
import { Button } from '@/registry/new-york-v4/ui/button';
import { Checkbox } from '@/registry/new-york-v4/ui/checkbox';
import { Input } from '@/registry/new-york-v4/ui/input';
import { Label } from '@/registry/new-york-v4/ui/label';
import { Switch } from '@/registry/new-york-v4/ui/switch';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/registry/new-york-v4/ui/tooltip';
import { Slide } from '@/types/slide';

// components/creator/settings-blocks/JoiningInstructionsSettings.tsx

// components/creator/settings-blocks/JoiningInstructionsSettings.tsx

// components/creator/settings-blocks/JoiningInstructionsSettings.tsx

interface JoiningInstructionsSettingsProps {
    slide: Slide;
    updateSlide: (id: string, updates: Partial<Slide>) => void;
}

const JoiningInstructionsSettings: React.FC<JoiningInstructionsSettingsProps> = ({ slide, updateSlide }) => {
    return (
        <div className='space-y-4 border-b pb-4'>
            <h4 className='text-lg font-medium text-gray-700'>Joining Instructions</h4>
            <div className='flex items-center justify-between'>
                <Label htmlFor='showInstructionsBar' className='flex items-center gap-1'>
                    Show instructions bar
                    <TooltipProvider>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Icon name='HelpCircle' size={16} className='text-gray-400' />
                            </TooltipTrigger>
                            <TooltipContent>
                                <p>Toggle visibility of the "Join at menti.com" bar.</p>
                            </TooltipContent>
                        </Tooltip>
                    </TooltipProvider>
                </Label>
                <Switch
                    id='showInstructionsBar'
                    checked={slide.showInstructionsBar ?? true}
                    onCheckedChange={(checked) => updateSlide(slide.id, { showInstructionsBar: checked })}
                />
            </div>
            <div className='flex items-center justify-between'>
                <Label htmlFor='showQrCode' className='flex items-center gap-1'>
                    Show QR code
                    <TooltipProvider>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Icon name='HelpCircle' size={16} className='text-gray-400' />
                            </TooltipTrigger>
                            <TooltipContent>
                                <p>Allow participants to join by scanning a QR code.</p>
                            </TooltipContent>
                        </Tooltip>
                    </TooltipProvider>
                </Label>
                <Switch
                    id='showQrCode'
                    checked={slide.showQrCode ?? false}
                    onCheckedChange={(checked) => updateSlide(slide.id, { showQrCode: checked })}
                />
            </div>
        </div>
    );
};

export { JoiningInstructionsSettings };
