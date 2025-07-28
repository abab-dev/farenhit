'use client';

import React from 'react';

import { SlidePhase } from '@/app/present/page';
import { Button } from '@/registry/new-york-v4/ui/button';

import { ArrowLeft, ArrowRight, Expand, Play, Shrink, XCircle } from 'lucide-react';

interface PresenterControlsProps {
    currentIndex: number;
    totalSlides: number;
    onPrev: () => void;
    onNext: () => void;
    isFullscreen: boolean;
    onToggleFullscreen: () => void;
    currentPhase: SlidePhase;
    isInteractive: boolean;
    isQuiz: boolean;
    isStoppable: boolean;
    onStartInteraction: () => void;
    onStartQuiz: () => void;
    onCloseInteraction: () => void;
}

export const PresenterControls: React.FC<PresenterControlsProps> = ({
    currentIndex,
    totalSlides,
    onPrev,
    onNext,
    isFullscreen,
    onToggleFullscreen,
    currentPhase,
    isInteractive,
    isQuiz,
    isStoppable,
    onStartInteraction,
    onStartQuiz,
    onCloseInteraction
}) => {
    const renderActionButtons = () => {
        if (!isInteractive) return null;

        if (currentPhase === 'INSTRUCTIONS') {
            const action = isQuiz ? onStartQuiz : onStartInteraction;
            const text = isQuiz ? 'Start Quiz' : 'Start Question';

            return (
                <Button
                    onClick={action}
                    className='border-primary/30 bg-primary/10 text-primary hover:bg-primary/20 -ml-18 h-8 rounded-full border px-3 text-xs transition'>
                    <Play className='mr-1 h-3 w-3' /> {text}
                </Button>
            );
        }

        if (currentPhase === 'INTERACTION' && isStoppable) {
            return (
                <Button
                    onClick={onCloseInteraction}
                    className='border-destructive/30 bg-destructive/10 text-destructive hover:bg-destructive/20 -ml-18 h-8 rounded-full border px-3 text-xs transition'>
                    <XCircle className='mr-1 h-3 w-3' /> Stop
                </Button>
            );
        }

        return null;
    };

    return (
        <div className='pointer-events-none absolute right-4 bottom-4 left-4 z-50 flex items-center justify-between gap-2'>
            <div className='pointer-events-auto flex items-center gap-2'>
                <Button
                    variant='ghost'
                    size='icon'
                    onClick={onPrev}
                    disabled={currentIndex === 0}
                    className='text-muted-foreground hover:text-foreground disabled:text-muted-foreground h-8 w-8 hover:bg-transparent disabled:opacity-50'>
                    <ArrowLeft size={14} />
                </Button>
                <span className='text-foreground text-xs'>
                    {currentIndex + 1} / {totalSlides}
                </span>
                <Button
                    variant='ghost'
                    size='icon'
                    onClick={onNext}
                    disabled={currentIndex === totalSlides - 1}
                    className='text-muted-foreground hover:text-foreground disabled:text-muted-foreground h-8 w-8 hover:bg-transparent disabled:opacity-50'>
                    <ArrowRight size={14} />
                </Button>
            </div>

            <div className='pointer-events-auto'>{renderActionButtons()}</div>

            <div className='pointer-events-auto'>
                <Button
                    variant='ghost'
                    size='icon'
                    onClick={onToggleFullscreen}
                    className='text-muted-foreground hover:text-foreground h-8 w-8 hover:bg-transparent'>
                    {isFullscreen ? <Shrink size={14} /> : <Expand size={14} />}
                </Button>
            </div>
        </div>
    );
};
