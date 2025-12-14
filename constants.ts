import { IndianLanguage, PromptCategory } from "./types";
import { 
  PhotoIcon, 
  VideoCameraIcon, 
  GlobeAltIcon, 
  BriefcaseIcon, 
  HashtagIcon, 
  CodeBracketIcon 
} from "@heroicons/react/24/outline";

export const LANGUAGES = Object.values(IndianLanguage);

export const CATEGORIES = [
  { id: PromptCategory.IMAGE, label: 'Image Gen', icon: PhotoIcon, desc: 'Midjourney, DALL-E' },
  { id: PromptCategory.VIDEO, label: 'Video / Reel', icon: VideoCameraIcon, desc: 'Sora, Runway, Veo' },
  { id: PromptCategory.WEBSITE, label: 'Web / App', icon: GlobeAltIcon, desc: 'UI/UX Design Specs' },
  { id: PromptCategory.BUSINESS, label: 'Business', icon: BriefcaseIcon, desc: 'Emails, Strategy' },
  { id: PromptCategory.SOCIAL, label: 'Social Media', icon: HashtagIcon, desc: 'Viral Captions, Scripts' },
  { id: PromptCategory.CODING, label: 'Coding', icon: CodeBracketIcon, desc: 'Code Generation' },
];

export const SAMPLE_INPUTS = {
  [IndianLanguage.HINDI]: "एक भविष्यवादी उड़ने वाली कार जो मुंबई के ऊपर उड़ रही है, साइबरपंक शैली में",
  [IndianLanguage.MARATHI]: "गणपती बाप्पाची एक सुंदर मूर्ती, फुलांनी सजलेली, 4k रिझोल्यूशन",
  [IndianLanguage.TAMIL]: "சென்னை கடற்கரையில் சூரிய அஸ்தமனம், எண்ணெய் ஓவிய பாணி",
  [IndianLanguage.BENGALI]: "রবীন্দ্রনাথ ঠাকুর আধুনিক ল্যাপটপ ব্যবহার করছেন, ডিজিটাল আর্ট",
  [IndianLanguage.ENGLISH]: "A futuristic eco-friendly village in Kerala backwaters",
};