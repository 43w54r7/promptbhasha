export enum IndianLanguage {
  AUTO = 'Auto Detect',
  HINDI = 'Hindi',
  ENGLISH = 'English',
  BHOJPURI = 'Bhojpuri',
  MAITHILI = 'Maithili',
  MARATHI = 'Marathi',
  BENGALI = 'Bengali',
  TAMIL = 'Tamil',
  TELUGU = 'Telugu',
  KANNADA = 'Kannada',
  MALAYALAM = 'Malayalam',
  PUNJABI = 'Punjabi',
  GUJARATI = 'Gujarati',
}

export enum PromptCategory {
  IMAGE = 'Image Generation',
  VIDEO = 'Video / Reel',
  WEBSITE = 'Website / App UI',
  BUSINESS = 'Business / Marketing',
  SOCIAL = 'YouTube / Instagram',
  CODING = 'Coding / Logic',
}

export interface GenerationState {
  isLoading: boolean;
  result: string | null;
  error: string | null;
}

export interface PromptRequest {
  rawText: string;
  language: IndianLanguage;
  category: PromptCategory;
}