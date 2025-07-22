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

export type MultipleChoiceVisualizationType = 'bars' | 'donut' | 'pie';

export interface MultipleChoiceSlideType extends BaseSlide {
    type: 'multiple-choice';
    question: string;
    options: { id: string; text: string; color?: string }[];
    correctAnswerIds: string[];
    selectMultipleOptions?: boolean;
    visualizationType: MultipleChoiceVisualizationType;
    showResponsesAsPercentage?: boolean;
    responses?: { [optionId: string]: number };
}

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
    type: 'image';
    caption?: string;
}

export interface VideoContentSlideType extends BaseSlide {
    type: 'video';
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

export const DEFAULT_OPTION_COLORS = ['#663399', '#22C55E', '#EF4444', '#3B82F6', '#F59E0B', '#EC4899'];
