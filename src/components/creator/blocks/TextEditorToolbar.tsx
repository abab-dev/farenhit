'use client';

import React from 'react';

import { Icon } from '@/components/creator/icon';
import { Button } from '@/registry/new-york-v4/ui/button';
import { Input } from '@/registry/new-york-v4/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/registry/new-york-v4/ui/popover';
import { Toggle } from '@/registry/new-york-v4/ui/toggle';
import { Editor } from '@tiptap/react';

interface TextEditorToolbarProps {
    editor: Editor | null;
}

const TextEditorToolbar: React.FC<TextEditorToolbarProps> = ({ editor }) => {
    if (!editor) {
        return null;
    }

    const currentColor = editor.getAttributes('textStyle').color || '#000000';

    return (
        <div className='flex flex-wrap items-center gap-2 rounded-md border bg-white p-2 shadow-lg'>
            <Toggle
                size='sm'
                pressed={editor.isActive('bold')}
                onPressedChange={() => editor.chain().focus().toggleBold().run()}>
                <Icon name='Bold' size={16} />
            </Toggle>
            <Toggle
                size='sm'
                pressed={editor.isActive('italic')}
                onPressedChange={() => editor.chain().focus().toggleItalic().run()}>
                <Icon name='Italic' size={16} />
            </Toggle>
            <Toggle
                size='sm'
                pressed={editor.isActive('strike')}
                onPressedChange={() => editor.chain().focus().toggleStrike().run()}>
                <Icon name='Strikethrough' size={16} />
            </Toggle>

            <div className='h-6 w-px bg-gray-200' />

            <Toggle
                size='sm'
                pressed={editor.isActive({ textAlign: 'left' })}
                onPressedChange={() => editor.chain().focus().setTextAlign('left').run()}>
                <Icon name='AlignLeft' size={16} />
            </Toggle>
            <Toggle
                size='sm'
                pressed={editor.isActive({ textAlign: 'center' })}
                onPressedChange={() => editor.chain().focus().setTextAlign('center').run()}>
                <Icon name='AlignCenter' size={16} />
            </Toggle>
            <Toggle
                size='sm'
                pressed={editor.isActive({ textAlign: 'right' })}
                onPressedChange={() => editor.chain().focus().setTextAlign('right').run()}>
                <Icon name='AlignRight' size={16} />
            </Toggle>

            <div className='h-6 w-px bg-gray-200' />

            <div className='relative'>
                <Button
                    className='h-6 w-6 rounded-sm border shadow-inner'
                    style={{ backgroundColor: currentColor }}
                    onClick={() => document.getElementById('color-picker')?.click()}
                />
                <Input
                    id='color-picker'
                    type='color'
                    value={currentColor}
                    onChange={(e) => editor.chain().focus().setColor(e.target.value).run()}
                    className='absolute top-0 left-0 h-6 w-6 opacity-0'
                    style={{ pointerEvents: 'none' }}
                />
            </div>
        </div>
    );
};

export { TextEditorToolbar };
