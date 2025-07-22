// types/slide.ts

interface BaseSlide {
    id: string;
    type: string;
    title: string;
    speakerNotes?: string;
    backgroundColor?: string;
    backgroundImageUrl?: string;
    textColor?: string;
    showInstructionsBar?: boolean;
    showQrCode?: boolean;
    mainImageUrl?: string;
    mainImageAltText?: string;
    additionalDetails?: string;
    imageLayout?: string;
}

export type MultipleChoiceVisualizationType = 'bars' | 'donut' | 'pie'; // Assuming these from icons

export interface MultipleChoiceSlideType extends BaseSlide {
    type: 'multiple-choice';
    question: string;
    options: { id: string; text: string; color?: string }[];
    correctAnswerIds: string[];
    selectMultipleOptions?: boolean;
    visualizationType: MultipleChoiceVisualizationType;
    showResponsesAsPercentage?: boolean;
    responses?: { [optionId: string]: number }; // ADD THIS LINE
}

// Placeholder for other slide types for future expansion
export interface TextContentSlideType extends BaseSlide {
    type: 'text-content';
    content: string;
}

export interface TextResponseSlideType extends BaseSlide {
    type: 'text-response';
    question: string;
    placeholder?: string;
}

export interface ImageContentSlideType extends BaseSlide {
    type: 'image-content';
    caption?: string;
}

export interface VideoContentSlideType extends BaseSlide {
    type: 'video-content';
    videoUrl: string;
    videoLabel?: string;
    textBelowVideo?: string;
}

export interface InstructionsContentSlideType extends BaseSlide {
    type: 'instructions-content';
    instructionsContent: string;
}

export type Slide =
    | MultipleChoiceSlideType
    | TextContentSlideType
    | TextResponseSlideType
    | ImageContentSlideType
    | VideoContentSlideType
    | InstructionsContentSlideType;

export type NewSlideType = Slide['type'];

// Mocks for colors and default settings
export const DEFAULT_OPTION_COLORS = [
    '#663399', // purple
    '#22C55E', // green
    '#EF4444', // red
    '#3B82F6', // blue
    '#F59E0B', // yellow
    '#EC4899' // pink
];
