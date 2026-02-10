
export interface Lesson {
  id: string;
  title: string;
  description: string;
  audioUrl: string;
  category: string;
  duration: string;
  dateAdded: string;
}

export interface UserProgress {
  completedLessons: string[]; // Array of lesson IDs
}

export enum Category {
  FIQH = "الفقه",
  HADITH = "الحديث",
  AQEEDAH = "العقيدة",
  TAFSIR = "التفسير",
  ADAB = "الآداب والأخلاق",
  GENERAL = "دروس عامة"
}
