//

'use client';

import React from 'react';

import { Icon } from '@/components/creator/icon';
import { cn } from '@/lib/utils';
import { Button } from '@/registry/new-york-v4/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from '@/registry/new-york-v4/ui/dropdown-menu';
import { NewSlideType, Slide } from '@/types/slide';

import { CheckSquare, FileText, HelpCircle, Image as ImageIcon, Video as VideoIcon } from 'lucide-react';

//

interface SlideListPanelProps {
    slides: Slide[];
    selectedSlideId: string | null;
    onSelectSlide: (id: string) => void;
    onAddSlide: (type: NewSlideType) => void;
    onDeleteSlide: (id: string) => void;
    onReorderSlides: (oldIndex: number, newIndex: number) => void;
}

const SlideListPanel: React.FC<SlideListPanelProps> = ({
    slides,
    selectedSlideId,
    onSelectSlide,
    onAddSlide,
    onDeleteSlide,
    onReorderSlides
}) => {
    const dragItem = React.useRef<number | null>(null);
    const dragOverItem = React.useRef<number | null>(null);

    const handleDragStart = (e: React.DragEvent, index: number) => {
        dragItem.current = index;
    };

    const handleDragEnter = (e: React.DragEvent, index: number) => {
        dragOverItem.current = index;
    };

    const handleDrop = () => {
        if (dragItem.current !== null && dragOverItem.current !== null) {
            onReorderSlides(dragItem.current, dragOverItem.current);
        }
        dragItem.current = null;
        dragOverItem.current = null;
    };

    const handleDragEnd = () => {
        dragItem.current = null;
        dragOverItem.current = null;
    };

    return (
        <div className='flex h-screen flex-col'>
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button className='mb-4 flex w-full items-center gap-2'>
                        <Icon name='Plus' size={16} /> New slide
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className='w-56'>
                    <DropdownMenuItem onClick={() => onAddSlide('multiple-choice')}>
                        <CheckSquare size={16} className='mr-2' />
                        Multiple Choice
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onAddSlide('text-response')}>
                        <Icon name='CaseSensitive' size={16} className='mr-2' />
                        Open Ended
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => onAddSlide('quiz-multiple-choice')}>
                        <HelpCircle size={16} className='mr-2' />
                        Quiz (Multiple Choice)
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onAddSlide('quiz-text-response')}>
                        <Icon name='FileQuestion' size={16} className='mr-2' />
                        Quiz (Text Answer)
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => onAddSlide('text-content')}>
                        <FileText size={16} className='mr-2' />
                        Content
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onAddSlide('image')}>
                        <ImageIcon size={16} className='mr-2' />
                        Image
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onAddSlide('video')}>
                        <VideoIcon size={16} className='mr-2' />
                        Video
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>

            <div className='h-[80vh] space-y-2 overflow-y-auto'>
                {slides.map((slide, index) => (
                    <div
                        key={slide.id}
                        draggable
                        onDragStart={(e) => handleDragStart(e, index)}
                        onDragEnter={(e) => handleDragEnter(e, index)}
                        onDragEnd={handleDragEnd}
                        onDrop={handleDrop}
                        onDragOver={(e) => e.preventDefault()}
                        className={cn(
                            'group flex w-full cursor-pointer items-center gap-2 rounded-md border p-2 transition-colors',
                            selectedSlideId === slide.id
                                ? 'border-purple-500 bg-purple-100'
                                : 'border-gray-200 bg-white hover:bg-gray-100'
                        )}
                        onClick={() => onSelectSlide(slide.id)}>
                        <span className='font-medium text-gray-500'>{index + 1}</span>

                        <div className='min-w-0 flex-1 truncate text-sm'>{slide.title || `Untitled ${slide.type}`}</div>

                        <Button
                            variant='ghost'
                            size='sm'
                            className='h-auto flex-shrink-0 p-1 opacity-0 transition-opacity group-hover:opacity-100 focus:opacity-100'
                            onClick={(e) => {
                                e.stopPropagation();
                                onDeleteSlide(slide.id);
                            }}>
                            <Icon name='Trash2' size={16} className='text-red-500' />
                        </Button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export { SlideListPanel };
