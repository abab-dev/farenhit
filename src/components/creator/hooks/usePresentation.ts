'use client';

import { useCallback, useState } from 'react';

import {
    DEFAULT_OPTION_COLORS,
    MultipleChoiceSlideType,
    MultipleChoiceVisualizationType,
    NewSlideType,
    Slide,
    TextResponseSlideType
} from '@/types/slide';

export const usePresentation = () => {
    const [slides, setSlides] = useState<Slide[]>(() => {
        const initialSlideId = crypto.randomUUID();
        const option1Id = crypto.randomUUID();
        const option2Id = crypto.randomUUID();
        const option3Id = crypto.randomUUID();

        return [
            {
                id: initialSlideId,
                type: 'multiple-choice',
                title: 'President Question',
                question: 'Who is the current President of the USA?',
                additionalDetails: 'Results will be shown after the poll closes.',
                mainImageUrl: 'https://images.unsplash.com/photo-1603569282825-a76a44493e8c?w=400&q=80',
                imageLayout: 'left',
                options: [
                    { id: option1Id, text: 'Donald', color: DEFAULT_OPTION_COLORS[0] },
                    { id: option2Id, text: 'Doland', color: DEFAULT_OPTION_COLORS[1] },
                    { id: option3Id, text: 'Donald duck', color: DEFAULT_OPTION_COLORS[2] }
                ],
                correctAnswerIds: [option1Id],
                selectMultipleOptions: false,
                visualizationType: 'bars',
                showResponsesAsPercentage: true,
                speakerNotes: '',
                responses: {
                    [option1Id]: 10,
                    [option2Id]: 25,
                    [option3Id]: 5
                }
            } as MultipleChoiceSlideType,
            {
                id: crypto.randomUUID(),
                type: 'text-content',
                title: 'Another Slide Example',
                content: 'This is a simple text content slide for demonstration.'
            }
        ];
    });
    const [selectedSlideId, setSelectedSlideId] = useState<string | null>(slides[0]?.id || null);

    const getSelectedSlide = useCallback(() => {
        return slides.find((slide) => slide.id === selectedSlideId);
    }, [slides, selectedSlideId]);

    const addSlide = useCallback((type: NewSlideType) => {
        let newSlide: Slide;
        const newId = crypto.randomUUID();

        switch (type) {
            case 'multiple-choice':
                const optionId1 = crypto.randomUUID();
                const optionId2 = crypto.randomUUID();
                newSlide = {
                    id: newId,
                    type: 'multiple-choice',
                    title: 'Untitled Question',
                    question: 'Your Question Here',
                    additionalDetails: '',
                    options: [
                        { id: optionId1, text: 'Option A', color: DEFAULT_OPTION_COLORS[0] },
                        { id: optionId2, text: 'Option B', color: DEFAULT_OPTION_COLORS[1] }
                    ],
                    correctAnswerIds: [],
                    selectMultipleOptions: false,
                    visualizationType: 'bars',
                    showResponsesAsPercentage: false,
                    speakerNotes: '',
                    responses: {}
                } as MultipleChoiceSlideType;
                break;
            case 'text-content':
                newSlide = {
                    id: newId,
                    type: 'text-content',
                    title: 'New Content Slide',
                    content: 'Write your content here.'
                };
                break;
            case 'text-response':
                newSlide = {
                    id: newId,
                    type: 'text-response',
                    title: 'New Text Response Question',
                    question: 'Type your question here...',
                    placeholder: 'Type your answer...'
                } as TextResponseSlideType;
                break;
            default:
                throw new Error(`Unknown slide type: ${type}`);
        }

        setSlides((prevSlides) => [...prevSlides, newSlide]);
        setSelectedSlideId(newId);
    }, []);

    const updateSlide = useCallback((id: string, updates: Partial<Slide>) => {
        setSlides((prevSlides) => prevSlides.map((slide) => (slide.id === id ? { ...slide, ...updates } : slide)));
    }, []);

    const deleteSlide = useCallback(
        (id: string) => {
            setSlides((prevSlides) => {
                const updatedSlides = prevSlides.filter((slide) => slide.id !== id);
                if (selectedSlideId === id && updatedSlides.length > 0) {
                    setSelectedSlideId(updatedSlides[0].id);
                } else if (updatedSlides.length === 0) {
                    setSelectedSlideId(null);
                }

                return updatedSlides;
            });
        },
        [selectedSlideId]
    );

    const reorderSlides = useCallback((oldIndex: number, newIndex: number) => {
        setSlides((prevSlides) => {
            const newSlides = Array.from(prevSlides);
            const [movedSlide] = newSlides.splice(oldIndex, 1);
            newSlides.splice(newIndex, 0, movedSlide);

            return newSlides;
        });
    }, []);

    return {
        slides,
        selectedSlideId,
        setSelectedSlideId,
        getSelectedSlide,
        addSlide,
        updateSlide,
        deleteSlide,
        reorderSlides
    };
};
