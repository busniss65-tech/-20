
import React from 'react';
import { Lesson, Category } from './types';

export const INITIAL_LESSONS: Lesson[] = [
  {
    id: "1",
    title: "مقدمة في أصول الفقه",
    description: "شرح مبسط لمبادئ علم أصول الفقه وأهميته لطالب العلم.",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    category: Category.FIQH,
    duration: "15:20",
    dateAdded: "2024-05-20"
  },
  {
    id: "2",
    title: "شرح الأربعين النووية - الحديث الأول",
    description: "الحديث الأول: إنما الأعمال بالنيات. دروس وعبر.",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    category: Category.HADITH,
    duration: "25:45",
    dateAdded: "2024-05-22"
  },
  {
    id: "3",
    title: "أسماء الله الحسنى ومعانيها",
    description: "سلسلة في شرح العقيدة والتعرف على الله جل جلاله.",
    audioUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    category: Category.AQEEDAH,
    duration: "18:10",
    dateAdded: "2024-05-25"
  }
];

export const Icons = {
  Home: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
  ),
  Library: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
    </svg>
  ),
  History: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  Add: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
    </svg>
  ),
  CheckCircle: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-rose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  // الأيقونات المتنوعة للأقسام
  CategoryIcons: {
    [Category.FIQH]: () => (
      <svg className="w-8 h-8 text-emerald-500" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12,2C15.31,2 18,4.69 18,8C18,11.31 15.31,14 12,14C8.69,14 6,11.31 6,8C6,4.69 8.69,2 12,2M12,16C15.31,16 20,17.34 20,20V22H4V20C4,17.34 8.69,16 12,16M12,4A4,4 0 0,0 8,8A4,4 0 0,0 12,12A4,4 0 0,0 16,8A4,4 0 0,0 12,4Z" />
      </svg>
    ),
    [Category.HADITH]: () => (
      <svg className="w-8 h-8 text-amber-500" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12,21.35L10.55,20.03C5.4,15.36 2,12.27 2,8.5C2,5.41 4.42,3 7.5,3C9.24,3 10.91,3.81 12,5.08C13.09,3.81 14.76,3 16.5,3C19.58,3 22,5.41 22,8.5C22,12.27 18.6,15.36 13.45,20.03L12,21.35Z" />
      </svg>
    ),
    [Category.AQEEDAH]: () => (
      <svg className="w-8 h-8 text-blue-500" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12,2L4.5,20.29L5.21,21L12,18L18.79,21L19.5,20.29L12,2Z" />
      </svg>
    ),
    [Category.TAFSIR]: () => (
      <svg className="w-8 h-8 text-purple-500" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12,6.5A5.5,5.5 0 0,1 17.5,12A5.5,5.5 0 0,1 12,17.5A5.5,5.5 0 0,1 6.5,12A5.5,5.5 0 0,1 12,6.5M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22A10,10 0 0,1 2,12A10,10 0 0,1 12,2Z" />
      </svg>
    ),
    [Category.ADAB]: () => (
      <svg className="w-8 h-8 text-rose-400" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12,21.35L10.55,20.03C5.4,15.36 2,12.27 2,8.5C2,5.41 4.42,3 7.5,3C9.24,3 10.91,3.81 12,5.08C13.09,3.81 14.76,3 16.5,3C19.58,3 22,5.41 22,8.5C22,12.27 18.6,15.36 13.45,20.03L12,21.35Z" />
      </svg>
    ),
    [Category.GENERAL]: () => (
      <svg className="w-8 h-8 text-orange-400" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
      </svg>
    )
  },
  // دالة لإنشاء وردة جميلة لكل قسم بدلاً من الأيقونات العادية
  FlowerIcon: ({ color }: { color: string }) => (
    <svg className={`w-10 h-10 ${color}`} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="3" fill="currentColor" fillOpacity="0.4" />
      <path d="M12 2C14 2 15.5 4 15.5 6C15.5 8 14 9 12 9C10 9 8.5 8 8.5 6C8.5 4 10 2 12 2Z" fill="currentColor" />
      <path d="M12 22C10 22 8.5 20 8.5 18C8.5 16 10 15 12 15C14 15 15.5 16 15.5 18C15.5 20 14 22 12 22Z" fill="currentColor" />
      <path d="M22 12C22 14 20 15.5 18 15.5C16 15.5 15 14 15 12C15 10 16 8.5 18 8.5C20 8.5 22 10 22 12Z" fill="currentColor" />
      <path d="M2 12C2 10 4 8.5 6 8.5C8 8.5 9 10 9 12C9 14 8 15.5 6 15.5C4 15.5 2 14 2 12Z" fill="currentColor" />
      <path d="M19.07 4.93C20.48 6.34 19.77 8.46 18.36 9.87C16.95 11.28 14.83 10.57 13.42 9.16C12.01 7.75 12.72 5.63 14.13 4.22C15.54 2.81 17.66 3.52 19.07 4.93Z" fill="currentColor" />
      <path d="M4.93 19.07C3.52 17.66 4.23 15.54 5.64 14.13C7.05 12.72 9.17 13.43 10.58 14.84C11.99 16.25 11.28 18.37 9.87 19.78C8.46 21.19 6.34 20.48 4.93 19.07Z" fill="currentColor" />
      <path d="M19.07 19.07C17.66 20.48 15.54 19.77 14.13 18.36C12.72 16.95 13.43 14.83 14.84 13.42C16.25 12.01 18.37 12.72 19.78 14.13C21.19 15.54 20.48 17.66 19.07 19.07Z" fill="currentColor" />
      <path d="M4.93 4.93C6.34 3.52 8.46 4.23 9.87 5.64C11.28 7.05 10.57 9.17 9.16 10.58C7.75 11.99 5.63 11.28 4.22 9.87C2.81 8.46 3.52 6.34 4.93 4.93Z" fill="currentColor" />
    </svg>
  )
};
