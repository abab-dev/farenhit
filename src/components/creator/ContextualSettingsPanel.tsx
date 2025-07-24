//
// src/components/creator/ContextualSettingsPanel.tsx
//

'use client';

import React from 'react';

import {
    MultipleChoiceSlideType,
    QuizMultipleChoiceSlideType,
    QuizTextResponseSlideType,
    Slide,
    TextResponseSlideType
} from '@/types/slide';

import { OptionsBlockSettings } from './blocks/OptionsBlockSettings';
import { QuizTextResponseSettings } from './blocks/QuizTextResponseSettings';
import { TextResponseSettings } from './blocks/TextResponseSettings';
import { GlobalSlideSettings } from './editors/GlobalSlideSettings';

//
// src/components/creator/ContextualSettingsPanel.tsx
//

interface ContextualSettingsPanelProps {
    slide: Slide;
    updateSlide: (id: string, updates: Partial<Slide>) => void;
    activeSelection: { type: string; id: string | null; fieldKey?: string | null };
    setActiveSelection: (selection: { type: string; id: string | null; fieldKey?: string | null }) => void;
}

const ContextualSettingsPanel: React.FC<ContextualSettingsPanelProps> = ({
    slide,
    updateSlide,
    activeSelection,
    setActiveSelection
}) => {
    if (!activeSelection.id || !slide) return null;

    const handleClose = () => setActiveSelection({ type: '', id: null, fieldKey: null });

    const renderSettings = () => {
        if (
            activeSelection.type === 'text-line-block' &&
            activeSelection.fieldKey === 'question' &&
            slide.type === 'quiz-text-response'
        ) {
            return (
                <QuizTextResponseSettings
                    slide={slide as QuizTextResponseSlideType}
                    updateSlide={updateSlide}
                    onClose={handleClose}
                />
            );
        }

        if (
            activeSelection.type === 'text-line-block' &&
            activeSelection.fieldKey === 'question' &&
            slide.type === 'text-response'
        ) {
            return (
                <TextResponseSettings
                    slide={slide as TextResponseSlideType}
                    updateSlide={updateSlide}
                    onClose={handleClose}
                />
            );
        }

        switch (activeSelection.type) {
            case 'options-block':
                if (slide.type === 'multiple-choice' || slide.type === 'quiz-multiple-choice') {
                    return (
                        <OptionsBlockSettings
                            slide={slide as MultipleChoiceSlideType | QuizMultipleChoiceSlideType}
                            updateSlide={updateSlide}
                            onClose={handleClose}
                        />
                    );
                }
                break;

            case 'slide':
            case 'text-line-block':
            default:
                return <GlobalSlideSettings slide={slide} updateSlide={updateSlide} onClose={handleClose} />;
        }

        return <GlobalSlideSettings slide={slide} updateSlide={updateSlide} onClose={handleClose} />;
    };

    return (
        <div className='fixed top-16 right-0 z-50 h-[calc(100vh-4rem)] w-80 overflow-y-auto border-l border-gray-200 bg-white p-4 shadow-xl'>
            {renderSettings()}
        </div>
    );
};

export { ContextualSettingsPanel };
