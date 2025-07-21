'use client';

import React from 'react';

import { MultipleChoiceSlideType, Slide } from '@/types/slide';

import { OptionsBlockSettings } from './blocks/OptionsBlockSettings';
import { QuestionBlockSettings } from './blocks/QuestionBlockSettings';
import { GlobalSlideSettings } from './editors/GlobalSlideSettings';

interface ContextualSettingsPanelProps {
    slide: Slide;
    updateSlide: (id: string, updates: Partial<Slide>) => void;
    activeSelection: { type: string; id: string | null };
    setActiveSelection: (selection: { type: string; id: string | null }) => void;
}

const ContextualSettingsPanel: React.FC<ContextualSettingsPanelProps> = ({
    slide,
    updateSlide,
    activeSelection,
    setActiveSelection
}) => {
    if (!activeSelection.id || !slide) return null;

    const handleClose = () => setActiveSelection({ type: '', id: null });

    const renderSettings = () => {
        switch (activeSelection.type) {
            case 'question-block':
                if (slide.type === 'multiple-choice' || slide.type === 'text-response') {
                    return <QuestionBlockSettings slide={slide} updateSlide={updateSlide} onClose={handleClose} />;
                }

                return null;
            case 'options-block':
                return (
                    <OptionsBlockSettings
                        slide={slide as MultipleChoiceSlideType}
                        updateSlide={updateSlide}
                        onClose={handleClose}
                    />
                );
            case 'slide':
            default:
                return <GlobalSlideSettings slide={slide} updateSlide={updateSlide} onClose={handleClose} />;
        }
    };

    return (
        <div className='fixed top-16 right-0 z-50 h-[calc(100vh-4rem)] w-80 overflow-y-auto border-l border-gray-200 bg-white p-4 shadow-xl'>
            {renderSettings()}
        </div>
    );
};

export { ContextualSettingsPanel };
