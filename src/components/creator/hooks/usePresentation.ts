'use client';

import { useCallback, useEffect, useState } from 'react';

import {
    DEFAULT_OPTION_COLORS,
    MultipleChoiceSlideType,
    NewSlideType,
    QuizMultipleChoiceSlideType,
    QuizTextResponseSlideType,
    Slide,
    TextContentSlideType,
    TextResponseSlideType
} from '@/types/slide';

const LOCAL_STORAGE_KEY = 'farenhit-presentation-data';

export const usePresentation = () => {
    const [slides, setSlides] = useState<Slide[] | null>(null);
    const [selectedSlideId, setSelectedSlideId] = useState<string | null>(null);

    useEffect(() => {
        if (typeof window === 'undefined') return;

        try {
            const savedData = localStorage.getItem(LOCAL_STORAGE_KEY);
            if (savedData) {
                const parsedSlides: Slide[] = JSON.parse(savedData);
                if (Array.isArray(parsedSlides) && parsedSlides.length > 0) {
                    setSlides(parsedSlides);
                    setSelectedSlideId(parsedSlides[0].id);

                    return;
                }
            }
        } catch (error) {
            console.error('Failed to load or parse slides from localStorage', error);
        }

        const initialSlideId = crypto.randomUUID();
        const option1Id = crypto.randomUUID();
        const option2Id = crypto.randomUUID();
        const option3Id = crypto.randomUUID();

        const defaultSlide: MultipleChoiceSlideType = {
            id: initialSlideId,
            type: 'multiple-choice',
            title: 'President Question',
            question: {
                content: 'Who is the current President of the USA?',
                bold: true,
                textAlign: 'center'
            },
            additionalDetails: {
                content: 'Results will be shown after the poll closes.',
                textAlign: 'center'
            },
            options: [
                { id: option1Id, text: 'Donald', color: DEFAULT_OPTION_COLORS[0] },
                { id: option2Id, text: 'Doland', color: DEFAULT_OPTION_COLORS[1] },
                { id: option3Id, text: 'Donald duck', color: DEFAULT_OPTION_COLORS[2] }
            ],
            correctAnswerIds: [option1Id],
            allowMultipleSelections: false,
            visualizationType: 'bars',
            showResponsesAsPercentage: true,
            speakerNotes: ''
        };

        setSlides([defaultSlide]);
        setSelectedSlideId(initialSlideId);
    }, []);

    useEffect(() => {
        if (!slides) return;

        try {
            localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(slides));
        } catch (error) {
            console.error('Failed to save slides to localStorage', error);
        }
    }, [slides]);

    const getSelectedSlide = useCallback(() => {
        return slides?.find((slide) => slide.id === selectedSlideId);
    }, [slides, selectedSlideId]);

    const addSlide = useCallback((type: NewSlideType) => {
        const newId = crypto.randomUUID();
        let newSlide: Slide;

        switch (type) {
            case 'multiple-choice': {
                const optionId1 = crypto.randomUUID();
                const optionId2 = crypto.randomUUID();

                newSlide = {
                    id: newId,
                    type: 'multiple-choice',
                    title: 'Untitled Question',
                    question: { content: 'Your Question Here', bold: true, textAlign: 'center' },
                    options: [
                        { id: optionId1, text: 'Option A', color: DEFAULT_OPTION_COLORS[0] },
                        { id: optionId2, text: 'Option B', color: DEFAULT_OPTION_COLORS[1] }
                    ],
                    correctAnswerIds: [],
                    allowMultipleSelections: false,
                    visualizationType: 'bars',
                    showResponsesAsPercentage: true,
                    speakerNotes: '',
                    additionalDetails: {
                        content: '',
                        textAlign: 'center'
                    }
                } satisfies MultipleChoiceSlideType;
                break;
            }
            case 'quiz-multiple-choice': {
                const optionId1 = crypto.randomUUID();
                const optionId2 = crypto.randomUUID();

                newSlide = {
                    id: newId,
                    type: 'quiz-multiple-choice',
                    title: 'Untitled Quiz',
                    question: { content: 'Your Quiz Question Here', bold: true, textAlign: 'center' },
                    options: [
                        { id: optionId1, text: 'Answer 1', color: DEFAULT_OPTION_COLORS[0] },
                        { id: optionId2, text: 'Answer 2', color: DEFAULT_OPTION_COLORS[1] }
                    ],
                    correctAnswerIds: [],
                    timerDuration: 30
                } satisfies QuizMultipleChoiceSlideType;
                break;
            }
            case 'quiz-text-response': {
                newSlide = {
                    id: newId,
                    type: 'quiz-text-response',
                    title: 'Untitled Text Quiz',
                    question: { content: 'Your Text Quiz Question Here', bold: true, textAlign: 'center' },
                    correctAnswers: ['Correct Answer'],
                    placeholder: 'Type the correct answer...',
                    timerDuration: 30
                } satisfies QuizTextResponseSlideType;
                break;
            }
            case 'image': {
                newSlide = {
                    id: newId,
                    type: 'image',
                    title: 'New Image Slide',
                    heading: { content: 'Your Heading Here', bold: true, textAlign: 'center' }
                };
                break;
            }
            case 'video': {
                newSlide = {
                    id: newId,
                    type: 'video',
                    title: 'New Video Slide',
                    videoUrl: '',
                    heading: { content: 'Your Heading Here', bold: true, textAlign: 'center' }
                };
                break;
            }
            case 'text-response': {
                newSlide = {
                    id: newId,
                    type: 'text-response',
                    title: 'New Text Response Question',
                    question: { content: 'Type your question here...', bold: true, textAlign: 'center' },
                    placeholder: 'Type your answer...'
                } satisfies TextResponseSlideType;
                break;
            }
            case 'text-content': {
                newSlide = {
                    id: newId,
                    type: 'text-content',
                    title: 'New Text Slide',
                    content: {
                        type: 'doc',
                        content: [
                            {
                                type: 'heading',
                                attrs: { level: 1 },
                                content: [{ type: 'text', text: 'Your Heading Here' }]
                            },
                            {
                                type: 'paragraph',
                                content: [{ type: 'text', text: 'Your paragraph content goes here.' }]
                            }
                        ]
                    }
                } satisfies TextContentSlideType;
                break;
            }
            default:
                throw new Error(`Unknown slide type: ${type}`);
        }

        setSlides((prev) => (prev ? [...prev, newSlide] : [newSlide]));
        setSelectedSlideId(newId);
    }, []);

    const updateSlide = useCallback((id: string, updates: Partial<Slide>) => {
        setSlides((prevSlides) =>
            prevSlides ? prevSlides.map((slide) => (slide.id === id ? { ...slide, ...updates } : slide)) : []
        );
    }, []);

    const deleteSlide = useCallback((id: string) => {
        setSlides((prevSlides) => prevSlides?.filter((slide) => slide.id !== id) || []);
    }, []);

    const reorderSlides = useCallback((oldIndex: number, newIndex: number) => {
        setSlides((prevSlides) => {
            if (!prevSlides) return [];
            const newSlides = [...prevSlides];
            const [movedSlide] = newSlides.splice(oldIndex, 1);
            newSlides.splice(newIndex, 0, movedSlide);

            return newSlides;
        });
    }, []);

    return {
        slides: slides || [],
        selectedSlideId,
        setSelectedSlideId,
        getSelectedSlide,
        addSlide,
        updateSlide,
        deleteSlide,
        reorderSlides
    };
};
