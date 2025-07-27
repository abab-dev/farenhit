'use client';

import React, { useEffect, useState } from 'react';

import { cn } from '@/lib/utils';
import { Button } from '@/registry/new-york-v4/ui/button';
import { TextContentSlideType } from '@/types/slide';
import { Color } from '@tiptap/extension-color';
import { TextAlign } from '@tiptap/extension-text-align';
import { TextStyle } from '@tiptap/extension-text-style';
import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';

import '../../../styles/tiptap.css';
import { TextEditorToolbar } from '../blocks/TextEditorToolbar';
import { Icon } from '../icon';
import { CanvasWrapper } from './CanvasWrapper';

// import './tiptap-styles.css';

interface TextContentCanvasProps {
    slide: TextContentSlideType;
    updateSlide: (id: string, updates: Partial<TextContentSlideType>) => void;
    activeSelection: { type: string; id: string | null; fieldKey?: string | null };
    setActiveSelection: (selection: { type: string; id: string | null; fieldKey?: string | null }) => void;
}

const TextContentCanvas: React.FC<TextContentCanvasProps> = ({
    slide,
    updateSlide,
    activeSelection,
    setActiveSelection
}) => {
    const isSelected = activeSelection.id === slide.id && activeSelection.type === 'slide';
    const [isEditing, setIsEditing] = useState(false);

    const editor = useEditor({
        immediatelyRender: false,
        extensions: [
            StarterKit,
            TextAlign.configure({
                types: ['heading', 'paragraph']
            }),
            TextStyle,
            Color
        ],
        content: slide.content,
        editable: isEditing,
        onUpdate: ({ editor }) => {
            updateSlide(slide.id, { content: editor.getJSON() });
        },
        editorProps: {
            attributes: {
                class: 'prose prose-lg lg:prose-xl focus:outline-none w-full h-full tiptap'
            }
        }
    });

    useEffect(() => {
        if (!isSelected) {
            setIsEditing(false);
        }
    }, [isSelected]);

    useEffect(() => {
        if (editor) {
            editor.setEditable(isEditing);
        }
    }, [isEditing, editor]);

    useEffect(() => {
        if (editor && !editor.isDestroyed && slide.content) {
            const isSame = JSON.stringify(editor.getJSON()) === JSON.stringify(slide.content);
            if (!isSame) {
                editor.commands.setContent(slide.content, false);
            }
        }
    }, [slide.content, editor]);

    const handleSelect = () => {
        setActiveSelection({ type: 'slide', id: slide.id, fieldKey: null });
    };

    const handleEnterEditMode = (e: React.MouseEvent) => {
        e.stopPropagation();
        setIsEditing(true);
    };

    return (
        <CanvasWrapper slide={slide} setActiveSelection={setActiveSelection}>
            <div className='relative flex h-full w-full flex-col' style={{ color: slide.textColor || '#000000' }}>
                {isSelected && (
                    <div className='absolute top-2 left-1/2 z-20 -translate-x-1/2'>
                        {isEditing ? (
                            <TextEditorToolbar editor={editor} />
                        ) : (
                            <Button onClick={handleEnterEditMode}>
                                <Icon name='PenSquare' className='mr-2' size={16} />
                                Edit Text
                            </Button>
                        )}
                    </div>
                )}

                <div
                    className={cn(
                        'flex-grow cursor-pointer overflow-y-auto p-8 pt-20',
                        isSelected && !isEditing && 'ring-primary ring-2 ring-inset'
                    )}
                    onClick={handleSelect}
                    onDoubleClick={(e) => {
                        if (!isEditing) {
                            handleEnterEditMode(e);
                        }
                    }}>
                    <EditorContent editor={editor} />
                </div>
            </div>
        </CanvasWrapper>
    );
};

export { TextContentCanvas };
