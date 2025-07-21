'use client';

import React from 'react';

import { cn } from '@/lib/utils';
import { MultipleChoiceSlideType } from '@/types/slide';

interface OptionsBlockProps {
    slide: MultipleChoiceSlideType;
    isSelected: boolean;
    onSelect: () => void;
}

const OptionsBlock: React.FC<OptionsBlockProps> = ({ slide, isSelected, onSelect }) => {
    const totalVotes = React.useMemo(() => {
        if (!slide.responses) return 0;

        return Object.values(slide.responses).reduce((sum, count) => sum + count, 0);
    }, [slide.responses]);

    return (
        <div
            className={`relative flex w-full flex-grow items-end justify-center rounded-md p-4 transition-all ${
                isSelected ? 'ring-2 ring-purple-500' : 'ring-0 ring-transparent'
            }`}
            onClick={(e) => {
                e.stopPropagation();
                onSelect();
            }}>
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
                                style={{ backgroundColor: `${option.color || '#E0E0E0'}40` }}>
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
                            <div className='mt-2 w-full truncate text-center text-lg font-medium'>{option.text}</div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export { OptionsBlock };
