// path: canvas/MultipleChoiceCanvas.tsx
'use client';

import React from 'react';

import { cn } from '@/lib/utils';
import { Input } from '@/registry/new-york-v4/ui/input';
import { MultipleChoiceSlideType } from '@/types/slide';

// path: canvas/MultipleChoiceCanvas.tsx

// path: canvas/MultipleChoiceCanvas.tsx

interface MultipleChoiceCanvasProps {
    slide: MultipleChoiceSlideType;
    updateSlide: (id: string, updates: Partial<MultipleChoiceSlideType>) => void;
}

const MultipleChoiceCanvas: React.FC<MultipleChoiceCanvasProps> = ({ slide, updateSlide }) => {
    const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        updateSlide(slide.id, { title: e.target.value });
    };

    const handleQuestionChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        updateSlide(slide.id, { question: e.target.value });
    };

    const totalVotes = React.useMemo(() => {
        if (!slide.responses) return 0;

        return Object.values(slide.responses).reduce((sum, count) => sum + count, 0);
    }, [slide.responses]);

    return (
        <div
            className='flex h-full w-full flex-col p-6'
            style={{
                backgroundColor: slide.backgroundColor || '#ffffff',
                color: slide.textColor || '#000000'
            }}>
            <Input
                className='mb-4 border-none bg-transparent text-center text-3xl font-bold focus-visible:ring-0'
                style={{ color: 'inherit' }}
                value={slide.title}
                onChange={handleTitleChange}
                placeholder='Enter slide title...'
            />
            <Input
                className='mb-8 border-none bg-transparent text-center text-xl focus-visible:ring-0'
                style={{ color: 'inherit' }}
                value={slide.question}
                onChange={handleQuestionChange}
                placeholder='Enter your question here...'
            />

            <div className='flex flex-grow items-end justify-center pb-12'>
                <div
                    className={cn(
                        'grid w-full max-w-xl gap-4',
                        slide.options.length === 2 && 'grid-cols-2',
                        slide.options.length === 3 && 'grid-cols-3',
                        slide.options.length > 3 && 'grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                    )}>
                    {slide.options.map((option) => {
                        const votes = slide.responses?.[option.id] || 0;
                        const percentage = totalVotes > 0 ? Math.round((votes / totalVotes) * 100) : 0;

                        return (
                            <div key={option.id} className='flex flex-col items-center'>
                                <div
                                    className='relative flex h-32 w-full items-end justify-center rounded-md'
                                    style={{ backgroundColor: `${option.color || '#ffffff'}40` }}>
                                    {slide.visualizationType === 'bars' ? (
                                        <div
                                            className='w-3/5 rounded-t-sm transition-all duration-500'
                                            style={{
                                                height: `${percentage}%`,
                                                backgroundColor: option.color || '#663399'
                                            }}></div>
                                    ) : (
                                        slide.showResponsesAsPercentage && (
                                            <span className='text-3xl font-bold' style={{ color: slide.textColor }}>
                                                {percentage}%
                                            </span>
                                        )
                                    )}
                                </div>
                                <div className='mt-2 w-full truncate text-center text-lg font-medium'>
                                    {option.text}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export { MultipleChoiceCanvas };
