'use client';

import React from 'react';

import { Icon } from '@/components/creator/icon';
import { Button } from '@/registry/new-york-v4/ui/button';
import { Input } from '@/registry/new-york-v4/ui/input';
import { Label } from '@/registry/new-york-v4/ui/label';
import { TextLineData } from '@/types/slide';

interface FloatingToolbarProps {
    value: TextLineData;
    onChange: (newValue: TextLineData) => void;
    defaultColor?: string;
}

const FloatingToolbar: React.FC<FloatingToolbarProps> = ({ value, onChange, defaultColor }) => {
    const toggle = (key: keyof Pick<TextLineData, 'bold' | 'italics' | 'underline'>) => {
        onChange({
            ...value,
            [key]: !value[key]
        });
    };

    const handleColorChange = (color: string) => {
        onChange({
            ...value,
            color
        });
    };

    return (
        <div className='absolute -bottom-14 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1 rounded-md border bg-white p-1 shadow-lg'>
            <Button variant={value.bold ? 'secondary' : 'ghost'} size='icon' onClick={() => toggle('bold')}>
                <Icon name='Bold' size={16} />
            </Button>
            <Button variant={value.italics ? 'secondary' : 'ghost'} size='icon' onClick={() => toggle('italics')}>
                <Icon name='Italic' size={16} />
            </Button>
            <Button variant={value.underline ? 'secondary' : 'ghost'} size='icon' onClick={() => toggle('underline')}>
                <Icon name='Underline' size={16} />
            </Button>
            <Label className='relative h-8 w-8 cursor-pointer rounded-md border'>
                <Input
                    type='color'
                    value={value.color || defaultColor || '#000000'}
                    onChange={(e) => handleColorChange(e.target.value)}
                    className='absolute inset-0 h-full w-full cursor-pointer opacity-0'
                />
                <div
                    className='h-full w-full rounded-md'
                    style={{ backgroundColor: value.color || defaultColor || '#000000' }}
                />
            </Label>
        </div>
    );
};

export { FloatingToolbar };
