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
    const handleClose = () => {
        setActiveSelection({ type: 'slide', id: slide.id });
    };

    if (!slide) {
        return <div className='text-center text-sm text-gray-500'>No slide selected.</div>;
    }

    switch (activeSelection.type) {
        case 'question-block':
            return (
                <QuestionBlockSettings
                    slide={slide as MultipleChoiceSlideType}
                    updateSlide={updateSlide}
                    onClose={handleClose}
                />
            );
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

export { ContextualSettingsPanel };
