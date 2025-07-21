'use client';

import React, { useState } from 'react';

type ClassValue = string | boolean | undefined | null;
function cn(...inputs: ClassValue[]) {
    return inputs.filter(Boolean).join(' ');
}

type ContentSlideType = {
    type: 'content';
    title: string;
    content: {
        text?: string;
        imageUrl?: string;
    };
};

type MultipleChoiceSlideType = {
    type: 'multiple-choice';
    title: string;
    question: string;
    options: string[];
    correctAnswerIndex: number;
};

type TextResponseSlideType = {
    type: 'text-response';
    title: string;
    question: string;
    placeholder?: string;
};

type Slide = ContentSlideType | MultipleChoiceSlideType | TextResponseSlideType;

const mockSlides: Slide[] = [
    {
        type: 'content',
        title: 'Welcome to the Interactive Lesson!',
        content: {
            text: 'This is an example of a simple content slide. You can add text, images, or both to convey information.',
            imageUrl:
                'https://upload.wikimedia.org/wikipedia/commons/0/0c/Mars_-_August_30_2021_-_Flickr_-_Kevin_M._Gill.png'
        }
    },
    {
        type: 'multiple-choice',
        title: 'Quick Quiz: Capital Cities',
        question: 'What is the capital of France?',
        options: ['Berlin', 'Madrid', 'Paris', 'Rome'],
        correctAnswerIndex: 2
    },
    {
        type: 'content',
        title: 'Did You Know?',
        content: {
            text: 'The Eiffel Tower in Paris was originally built as the entrance arch to the 1889 World Fair.'
        }
    },
    {
        type: 'text-response',
        title: 'Your Thoughts?',
        question: 'What is one thing you find most fascinating about history?',
        placeholder: 'Share your thoughts here...'
    },
    {
        type: 'multiple-choice',
        title: 'Science Question',
        question: 'Which planet is known as the "Red Planet"?',
        options: ['Earth', 'Mars', 'Jupiter', 'Venus'],
        correctAnswerIndex: 1
    },
    {
        type: 'content',
        title: 'Lesson Almost Complete!',
        content: {
            text: 'You\'ve reached the end of this example lesson. Click "Finish Lesson" to complete.',
            imageUrl:
                'https://upload.wikimedia.org/wikipedia/commons/0/0c/Mars_-_August_30_2021_-_Flickr_-_Kevin_M._Gill.png'
        }
    }
];

interface SlideEngineProps {}

const SlideEngine: React.FC<SlideEngineProps> = () => {
    const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
    const [selectedOption, setSelectedOption] = useState<number | null>(null);
    const [textResponse, setTextResponse] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const [lessonCompleted, setLessonCompleted] = useState(false);

    const slides = mockSlides;

    if (slides.length === 0) {
        return (
            <div className='bg-background text-foreground flex h-screen w-full items-center justify-center text-2xl'>
                No slides available. Please add some slides to the `mockSlides` array.
            </div>
        );
    }

    const slide = slides[currentSlideIndex];
    const isLastSlide = currentSlideIndex === slides.length - 1;

    const goToNextSlide = () => {
        setSubmitted(false);
        setSelectedOption(null);
        setTextResponse('');

        if (isLastSlide) {
            setLessonCompleted(true);
        } else {
            setCurrentSlideIndex((prev) => prev + 1);
        }
    };

    const goToPrevSlide = () => {
        setSubmitted(false);
        setSelectedOption(null);
        setTextResponse('');
        setLessonCompleted(false);
        setCurrentSlideIndex((prev) => Math.max(prev - 1, 0));
    };

    const renderSlideContent = () => {
        switch (slide.type) {
            case 'content':
                return <ContentSlide slide={slide} />;
            case 'multiple-choice':
                return (
                    <MultipleChoiceSlide
                        slide={slide}
                        selectedOption={selectedOption}
                        setSelectedOption={setSelectedOption}
                        submitted={submitted}
                        setSubmitted={setSubmitted}
                        goToNextSlide={goToNextSlide}
                        isLastSlide={isLastSlide}
                    />
                );
            case 'text-response':
                return (
                    <TextResponseSlide
                        slide={slide}
                        textResponse={textResponse}
                        setTextResponse={setTextResponse}
                        submitted={submitted}
                        setSubmitted={setSubmitted}
                        goToNextSlide={goToNextSlide}
                        isLastSlide={isLastSlide}
                    />
                );
            default:
                return (
                    <div className='flex h-full items-center justify-center text-red-500'>
                        Unknown slide type encountered.
                    </div>
                );
        }
    };

    if (lessonCompleted) {
        return (
            <div className='flex h-screen w-full flex-col items-center justify-center bg-gradient-to-br from-green-100 to-green-300 p-8 text-center text-green-800'>
                <h1 className='mb-4 text-5xl font-bold'>Lesson Completed! 🎉</h1>
                <p className='text-2xl'>You've gone through all the slides. Great job!</p>
                <button
                    onClick={() => {
                        setCurrentSlideIndex(0);
                        setLessonCompleted(false);
                        setSubmitted(false);
                        setSelectedOption(null);
                        setTextResponse('');
                    }}
                    className='mt-8 rounded-md bg-green-700 px-8 py-4 text-xl font-semibold text-white shadow-lg transition-colors hover:bg-green-600'>
                    Start Over
                </button>
            </div>
        );
    }

    return (
        <div className='bg-background text-foreground flex h-screen w-full flex-col'>
            {/* Top Navigation Bar */}
            <div className='bg-card text-card-foreground flex items-center justify-between p-4 shadow-md'>
                <button
                    onClick={goToPrevSlide}
                    disabled={currentSlideIndex === 0}
                    className='bg-secondary text-secondary-foreground hover:bg-secondary/90 rounded-md px-4 py-2 transition-colors disabled:cursor-not-allowed disabled:opacity-50'>
                    ← Previous
                </button>
                <span className='text-lg font-medium'>
                    Slide {currentSlideIndex + 1} of {slides.length}
                </span>
                {/*
                    The "Next" / "Finish Lesson" button logic:
                    It's shown for content slides, or once an interactive slide has been submitted.
                    It should *not* be disabled on the last slide, as it's meant to trigger completion.
                */}
                {slide.type === 'content' || submitted ? (
                    <button
                        onClick={goToNextSlide}
                        className='bg-primary text-primary-foreground hover:bg-primary/90 rounded-md px-4 py-2 transition-colors'>
                        {isLastSlide ? 'Finish Lesson' : 'Next Slide →'}
                    </button>
                ) : (
                    <div className='w-[100px]' />
                )}
            </div>

            {/* Main content area for the current slide */}
            <div className='flex-grow overflow-auto'>{renderSlideContent()}</div>
        </div>
    );
};

const ContentSlide: React.FC<{ slide: ContentSlideType }> = ({ slide }) => (
    <div className='bg-card text-card-foreground flex h-full flex-col items-center justify-center p-8 text-center'>
        <h1 className='mb-8 text-4xl font-bold md:text-6xl'>{slide.title}</h1>
        {slide.content.text && (
            <p className='text-muted-foreground max-w-4xl text-xl leading-relaxed md:text-2xl'>{slide.content.text}</p>
        )}
        {slide.content.imageUrl && (
            <img src={slide.content.imageUrl} alt={slide.title} className='mt-8 max-w-xl rounded-xl shadow-lg' />
        )}
    </div>
);

const MultipleChoiceSlide: React.FC<{
    slide: MultipleChoiceSlideType;
    selectedOption: number | null;
    setSelectedOption: (index: number) => void;
    submitted: boolean;
    setSubmitted: (value: boolean) => void;
    goToNextSlide: () => void;
    isLastSlide: boolean;
}> = ({ slide, selectedOption, setSelectedOption, submitted, setSubmitted, goToNextSlide, isLastSlide }) => {
    const isCorrect = selectedOption === slide.correctAnswerIndex;

    return (
        <div className='bg-card text-card-foreground flex h-full flex-col items-center justify-center p-8'>
            <h1 className='mb-6 text-3xl font-bold md:text-5xl'>{slide.title}</h1>
            <p className='text-muted-foreground mb-8 text-lg md:text-xl'>{slide.question}</p>
            <div className='grid w-full max-w-2xl gap-4'>
                {slide.options.map((option, index) => (
                    <button
                        key={index}
                        onClick={() => setSelectedOption(index)}
                        disabled={submitted}
                        className={cn(
                            'focus:ring-primary rounded-lg border-2 p-6 text-left transition-all duration-300 focus:ring-2 focus:ring-offset-2 focus:outline-none',
                            selectedOption === index
                                ? 'bg-primary text-primary-foreground border-primary scale-105 shadow-md'
                                : 'bg-muted text-muted-foreground border-border hover:border-primary hover:scale-[1.02] hover:shadow-sm',

                            submitted &&
                                selectedOption === index &&
                                isCorrect &&
                                'border-green-500 bg-green-100 text-green-800',
                            submitted &&
                                selectedOption === index &&
                                !isCorrect &&
                                'border-red-500 bg-red-100 text-red-800',

                            submitted &&
                                selectedOption !== index &&
                                index === slide.correctAnswerIndex &&
                                'border-green-500 bg-green-50 text-green-700'
                        )}>
                        {option}
                    </button>
                ))}
            </div>
            {submitted ? (
                <div className='mt-6 text-center text-lg font-medium'>
                    {isCorrect ? (
                        <span className='text-green-500'>Correct! ✅</span>
                    ) : (
                        <span className='text-red-500'>
                            Incorrect ❌
                            <br />
                            The correct answer was:{' '}
                            <span className='font-bold'>{slide.options[slide.correctAnswerIndex]}</span>
                        </span>
                    )}
                </div>
            ) : (
                <button
                    onClick={() => setSubmitted(true)}
                    className='bg-primary text-primary-foreground hover:bg-primary/90 mt-8 rounded-md px-6 py-3 transition-colors disabled:cursor-not-allowed disabled:opacity-50'
                    disabled={selectedOption === null}>
                    Submit Answer
                </button>
            )}
            {submitted && (
                <button
                    onClick={goToNextSlide}
                    className='bg-secondary text-secondary-foreground hover:bg-secondary/90 mt-4 rounded-md px-6 py-3 transition-colors'>
                    {isLastSlide ? 'Finish Lesson' : 'Next Slide →'}
                </button>
            )}
        </div>
    );
};

const TextResponseSlide: React.FC<{
    slide: TextResponseSlideType;
    textResponse: string;
    setTextResponse: (text: string) => void;
    submitted: boolean;
    setSubmitted: (value: boolean) => void;
    goToNextSlide: () => void;
    isLastSlide: boolean;
}> = ({ slide, textResponse, setTextResponse, submitted, setSubmitted, goToNextSlide, isLastSlide }) => (
    <div className='bg-card text-card-foreground flex h-full flex-col items-center justify-center p-8'>
        <h1 className='mb-6 text-3xl font-bold md:text-5xl'>{slide.title}</h1>
        {/* Label for accessibility, connected via `htmlFor` */}
        <label htmlFor='textResponseInput' className='text-muted-foreground mb-4 text-lg md:text-xl'>
            {slide.question}
        </label>
        <textarea
            id='textResponseInput'
            className='border-input bg-input text-foreground focus:ring-primary h-40 w-full max-w-2xl resize-none rounded-lg border p-4 transition-colors focus:ring-2 focus:outline-none'
            value={textResponse}
            onChange={(e) => setTextResponse(e.target.value)}
            placeholder={slide.placeholder || 'Type your answer here...'}
            disabled={submitted}
        />
        {!submitted ? (
            <button
                onClick={() => setSubmitted(true)}
                className='bg-primary text-primary-foreground hover:bg-primary/90 mt-6 rounded-md px-6 py-3 transition-colors disabled:cursor-not-allowed disabled:opacity-50'
                disabled={textResponse.trim() === ''}>
                Submit Response
            </button>
        ) : (
            <>
                <div className='mt-6 font-medium text-green-500'>Response Submitted! ✅</div>
                <button
                    onClick={goToNextSlide}
                    className='bg-secondary text-secondary-foreground hover:bg-secondary/90 mt-4 rounded-md px-6 py-3 transition-colors'>
                    {isLastSlide ? 'Finish Lesson' : 'Next Slide →'}
                </button>
            </>
        )}
    </div>
);

export default SlideEngine;
