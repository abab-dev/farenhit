'use client';

import React from 'react';

import '@/styles/tiptap.css';
import { TextContentSlideType } from '@/types/slide';
import { Color } from '@tiptap/extension-color';
import { TextStyle } from '@tiptap/extension-text-style';
import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';

import { PresenterWrapper } from './PresenterWrapper';

interface TextContentPresenterProps {
    slide: TextContentSlideType;
}

export const TextContentPresenter: React.FC<TextContentPresenterProps> = ({ slide }) => {
    const editor = useEditor({
        editable: false,
        content: slide.content,
        extensions: [StarterKit, TextStyle, Color],
        editorProps: {
            attributes: {
                class: 'tiptap text-left w-full max-w-4xl'
            }
        },
        immediatelyRender: false
    });

    const Content = (
        <div className='flex h-full w-full items-center justify-center p-12'>
            <EditorContent editor={editor} />
        </div>
    );

    return <PresenterWrapper slide={slide}>{Content}</PresenterWrapper>;
};
