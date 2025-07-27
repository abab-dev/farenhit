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

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface PresentationState {
    slides: Slide[];
    selectedSlideId: string | null;
    actions: {
        setSelectedSlideId: (id: string | null) => void;
        getSelectedSlide: () => Slide | undefined;
        addSlide: (type: NewSlideType) => void;
        updateSlide: (id: string, updates: Partial<Slide>) => void;
        deleteSlide: (id: string) => void;
        reorderSlides: (oldIndex: number, newIndex: number) => void;
    };
}

const createInitialSlide = (): MultipleChoiceSlideType => {
    const initialSlideId = crypto.randomUUID();
    const option1Id = crypto.randomUUID();
    const option2Id = crypto.randomUUID();
    const option3Id = crypto.randomUUID();

    return {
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
        allowMultipleSelections: false,
        correctAnswerIds: [option1Id],
        visualizationType: 'bars',
        showResponsesAsPercentage: true,
        speakerNotes: ''
    };
};

const usePresentationStore = create<PresentationState>()(
    persist(
        (set, get) => ({
            slides: [],
            selectedSlideId: null,
            actions: {
                setSelectedSlideId: (id) => set({ selectedSlideId: id }),
                getSelectedSlide: () => {
                    const { slides, selectedSlideId } = get();

                    return slides.find((slide) => slide.id === selectedSlideId);
                },
                addSlide: (type) => {
                    const newId = crypto.randomUUID();
                    let newSlide: Slide;

                    switch (type) {
                        case 'multiple-choice':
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
                                allowMultipleSelections: false,
                                correctAnswerIds: undefined,
                                visualizationType: 'bars'
                            } as MultipleChoiceSlideType;
                            break;
                        case 'quiz-multiple-choice':
                            const quizOptionId1 = crypto.randomUUID();
                            const quizOptionId2 = crypto.randomUUID();
                            newSlide = {
                                id: newId,
                                type: 'quiz-multiple-choice',
                                title: 'Untitled Quiz',
                                question: { content: 'Your Quiz Question Here', bold: true, textAlign: 'center' },
                                options: [
                                    { id: quizOptionId1, text: 'Answer 1', color: DEFAULT_OPTION_COLORS[0] },
                                    { id: quizOptionId2, text: 'Answer 2', color: DEFAULT_OPTION_COLORS[1] }
                                ],
                                correctAnswerIds: [],
                                timerDuration: 30
                            } as QuizMultipleChoiceSlideType;
                            break;
                        case 'quiz-text-response':
                            newSlide = {
                                id: newId,
                                type: 'quiz-text-response',
                                title: 'Untitled Text Quiz',
                                question: { content: 'Your Text Quiz Question Here', bold: true, textAlign: 'center' },
                                correctAnswers: ['Correct Answer'],
                                placeholder: 'Type the correct answer...',
                                timerDuration: 30
                            } as QuizTextResponseSlideType;
                            break;
                        case 'image':
                            newSlide = {
                                id: newId,
                                type: 'image',
                                title: 'New Image Slide',
                                heading: { content: 'Your Heading Here', bold: true, textAlign: 'center' }
                            };
                            break;
                        case 'video':
                            newSlide = {
                                id: newId,
                                type: 'video',
                                title: 'New Video Slide',
                                videoUrl: '',
                                heading: { content: 'Your Heading Here', bold: true, textAlign: 'center' }
                            };
                            break;
                        case 'text-response':
                            newSlide = {
                                id: newId,
                                type: 'text-response',
                                title: 'New Text Response Question',
                                question: { content: 'Type your question here...', bold: true, textAlign: 'center' },
                                placeholder: 'Type your answer...'
                            } as TextResponseSlideType;
                            break;
                        case 'text-content':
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
                            } as TextContentSlideType;
                            break;
                        default:
                            throw new Error(`Unknown slide type: ${type}`);
                    }
                    set((state) => ({
                        slides: [...state.slides, newSlide],
                        selectedSlideId: newId
                    }));
                },
                updateSlide: (id, updates) =>
                    set((state) => ({
                        slides: state.slides.map((slide) => (slide.id === id ? { ...slide, ...updates } : slide))
                    })),
                deleteSlide: (id) =>
                    set((state) => ({
                        slides: state.slides.filter((slide) => slide.id !== id),
                        selectedSlideId:
                            state.selectedSlideId === id ? state.slides[0]?.id || null : state.selectedSlideId
                    })),
                reorderSlides: (oldIndex, newIndex) =>
                    set((state) => {
                        const newSlides = [...state.slides];
                        const [movedSlide] = newSlides.splice(oldIndex, 1);
                        newSlides.splice(newIndex, 0, movedSlide);

                        return { slides: newSlides };
                    })
            }
        }),
        {
            name: 'farenhit-presentation-data',
            storage: createJSONStorage(() => localStorage),
            merge: (persistedState, currentState) => {
                const state = persistedState as Partial<PresentationState>;
                if (!state.slides || state.slides.length === 0) {
                    const defaultSlide = createInitialSlide();

                    return {
                        ...currentState,
                        slides: [defaultSlide],
                        selectedSlideId: defaultSlide.id
                    };
                }

                return { ...currentState, ...(persistedState as object) };
            },
            partialize: (state) => ({
                slides: state.slides,
                selectedSlideId: state.selectedSlideId
            })
        }
    )
);

export const useSlides = () => usePresentationStore((state) => state.slides);
export const useSelectedSlideId = () => usePresentationStore((state) => state.selectedSlideId);
export const usePresentationActions = () => usePresentationStore((state) => state.actions);
