'use client';

import React from 'react';

import { MultipleChoiceSlideType, Slide } from '@/types/slide';

import { OptionsBlockSettings } from './blocks/OptionsBlockSettings';
import { GlobalSlideSettings } from './editors/GlobalSlideSettings';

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
        switch (activeSelection.type) {
            // We no longer have a specific settings panel for the question block,
            // as styling is handled by the floating toolbar.
            // You could add a 'text-line-block' case here if you needed
            // settings like text alignment, etc.
            case 'options-block':
                return (
                    <OptionsBlockSettings
                        slide={slide as MultipleChoiceSlideType}
                        updateSlide={updateSlide}
                        onClose={handleClose}
                    />
                );
            case 'slide':
            case 'text-line-block': // Selecting a text block also shows global settings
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
