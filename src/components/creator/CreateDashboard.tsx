'use client';

import React, { useCallback, useState } from 'react';

import { useRouter } from 'next/navigation';

import { Icon } from '@/components/creator/icon';
import { Button } from '@/registry/new-york-v4/ui/button';
import { Input } from '@/registry/new-york-v4/ui/input';
import { usePresentationActions, useSelectedSlideId, useSlides } from '@/stores/presentationStore';

import { ContextualSettingsPanel } from './ContextualSettingsPanel';
import { SlideListPanel } from './SlideListPanel';
import { SlideMainContentArea } from './SlideMainContentArea';

const CreatorDashboard: React.FC = () => {
    const slides = useSlides();
    const selectedSlideId = useSelectedSlideId();
    const { getSelectedSlide, updateSlide } = usePresentationActions();

    const selectedSlide = getSelectedSlide();
    const [activeSelection, setActiveSelection] = useState({ type: 'slide', id: selectedSlideId, fieldKey: null });

    React.useEffect(() => {
        setActiveSelection({ type: 'slide', id: selectedSlideId, fieldKey: null });
    }, [selectedSlideId]);

    const router = useRouter();

    const handleExportPresentation = useCallback(() => {
        if (slides.length === 0) {
            alert('There are no slides to save.');

            return;
        }
        const jsonString = JSON.stringify(slides, null, 2);
        const blob = new Blob([jsonString], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'presentation.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }, [slides]);

    const handlePresent = () => {
        if (slides.length === 0) {
            alert('There are no slides to present.');

            return;
        }
        router.push('/present');
    };

    return (
        <div className='relative flex h-screen w-full flex-col bg-gray-50 text-gray-800'>
            <div className='flex h-16 w-full items-center justify-between border-b border-gray-200 bg-white px-4'>
                <div className='flex items-center space-x-4'>
                    <div className='text-lg font-semibold'>Farenhit</div>
                </div>
                <div className='flex items-center gap-4'>
                    <Button variant='outline' onClick={handleExportPresentation} className='flex items-center gap-2'>
                        <Icon name='Download' size={16} /> Export
                    </Button>
                    <Button onClick={handlePresent} className='bg-primary hover:bg-sidebar-primary'>
                        <Icon name='Play' size={16} className='mr-2' /> Present
                    </Button>
                </div>
            </div>
            <div className='flex flex-grow overflow-hidden'>
                <div className='flex w-60 flex-col border-r border-gray-200 bg-white p-4'>
                    <SlideListPanel />
                </div>
                <div className='flex flex-grow flex-col items-center overflow-y-auto bg-gray-100 p-8'>
                    {selectedSlide ? (
                        <div className='w-full max-w-4xl'>
                            <div className='border-primary relative flex h-[calc(100vh-200px)] w-full flex-col items-center justify-center rounded-lg border bg-white shadow-lg'>
                                <SlideMainContentArea
                                    slide={selectedSlide}
                                    activeSelection={activeSelection}
                                    setActiveSelection={setActiveSelection}
                                />
                            </div>
                            <div className='mt-4 rounded-md border border-gray-300 bg-gray-100 p-2'>
                                <Input
                                    placeholder='Speaker notes'
                                    value={selectedSlide.speakerNotes || ''}
                                    onChange={(e) => updateSlide(selectedSlide.id, { speakerNotes: e.target.value })}
                                    className='border-none focus-visible:ring-0'
                                />
                            </div>
                        </div>
                    ) : (
                        <div className='text-xl text-gray-500'>Select a slide or create a new one.</div>
                    )}
                </div>
            </div>
            {activeSelection.id && selectedSlide && (
                <ContextualSettingsPanel activeSelection={activeSelection} setActiveSelection={setActiveSelection} />
            )}
        </div>
    );
};
export default CreatorDashboard;
