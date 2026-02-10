
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import AudioPlayer from './components/AudioPlayer';
import AdminPanel from './components/AdminPanel';
import { Lesson, Category } from './types';
import { INITIAL_LESSONS, Icons } from './constants';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>([]);
  const [currentLesson, setCurrentLesson] = useState<Lesson | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isAdminVisible, setIsAdminVisible] = useState(false);
  const [showSecretModal, setShowSecretModal] = useState(false);
  const [secretInput, setSecretInput] = useState('');
  const [secretError, setSecretError] = useState(false);

  const SECRET_CODE = "2025";

  const categoryColors: { [key: string]: string } = {
    [Category.FIQH]: "text-emerald-500",
    [Category.HADITH]: "text-amber-500",
    [Category.AQEEDAH]: "text-blue-500",
    [Category.TAFSIR]: "text-purple-500",
    [Category.ADAB]: "text-rose-400",
    [Category.GENERAL]: "text-orange-400"
  };

  useEffect(() => {
    const savedLessons = localStorage.getItem('um_obeida_lessons');
    const savedProgress = localStorage.getItem('um_obeida_progress');
    const savedAdminStatus = localStorage.getItem('um_obeida_admin_active');

    if (savedLessons) {
      setLessons(JSON.parse(savedLessons));
    } else {
      setLessons(INITIAL_LESSONS);
      localStorage.setItem('um_obeida_lessons', JSON.stringify(INITIAL_LESSONS));
    }

    if (savedProgress) {
      setCompletedLessonIds(JSON.parse(savedProgress));
    }

    if (savedAdminStatus === 'true') {
      setIsAdminVisible(true);
    }
  }, []);

  const handleAddLesson = (lesson: Lesson) => {
    const updated = [lesson, ...lessons];
    setLessons(updated);
    localStorage.setItem('um_obeida_lessons', JSON.stringify(updated));
    setActiveTab('library');
  };

  const handleCompleteLesson = (id: string) => {
    if (!completedLessonIds.includes(id)) {
      const updated = [...completedLessonIds, id];
      setCompletedLessonIds(updated);
      localStorage.setItem('um_obeida_progress', JSON.stringify(updated));
    }
  };

  const handleSecretAccess = () => {
    if (isAdminVisible) {
      handleLogout();
      return;
    }
    setShowSecretModal(true);
    setSecretInput('');
    setSecretError(false);
  };

  const handleLogout = () => {
    setIsAdminVisible(false);
    localStorage.setItem('um_obeida_admin_active', 'false');
    setActiveTab('home');
  };

  const verifySecretCode = () => {
    if (secretInput === SECRET_CODE) {
      setIsAdminVisible(true);
      localStorage.setItem('um_obeida_admin_active', 'true');
      setShowSecretModal(false);
      setActiveTab('admin');
    } else {
      setSecretError(true);
      setTimeout(() => setSecretError(false), 2000);
    }
  };

  const filteredLessons = selectedCategory 
    ? lessons.filter(l => l.category === selectedCategory)
    : lessons;

  const completedLessonsList = lessons.filter(l => completedLessonIds.includes(l.id));

  const HomeView = () => (
    <div className="space-y-8 animate-in fade-in duration-700">
      <section>
        <div className="flex justify-between items-center mb-5">
          <h3 className="text-xl font-bold text-slate-800">الأقسام العلمية</h3>
          <button 
            onClick={() => { setSelectedCategory(null); setActiveTab('library'); }} 
            className="text-rose-600 text-sm font-bold bg-rose-50 px-3 py-1 rounded-full"
          >
            عرض الكل
          </button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {Object.values(Category).map((cat) => (
            <button 
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setActiveTab('library');
              }}
              className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-rose-50 flex flex-col items-center gap-3 hover:shadow-md hover:border-rose-200 transition-all active:scale-95 group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-rose-50 opacity-0 group-hover:opacity-10 transition-opacity"></div>
              <div className="relative z-10">
                <Icons.FlowerIcon color={categoryColors[cat] || "text-rose-400"} />
              </div>
              <span className="font-bold text-slate-700 text-sm z-10">{cat}</span>
            </button>
          ))}
        </div>
      </section>

      <section>
        <h3 className="text-xl font-bold text-slate-800 mb-5">آخر الدروس المضافة</h3>
        <div className="space-y-4">
          {lessons.slice(0, 3).map((lesson) => (
            <div 
              key={lesson.id} 
              onClick={() => setCurrentLesson(lesson)}
              className="bg-white p-5 rounded-[2rem] shadow-sm border border-rose-50 flex items-center gap-4 cursor-pointer hover:shadow-md transition-shadow active:scale-[0.98]"
            >
              <div className="bg-rose-600 text-white p-3 rounded-2xl shadow-lg shadow-rose-100">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" /></svg>
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-slate-800 text-sm leading-tight">{lesson.title}</h4>
                <div className="flex items-center gap-2 mt-1">
                   <div className={`w-2 h-2 rounded-full ${categoryColors[lesson.category] || 'bg-slate-300'}`}></div>
                   <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{lesson.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );

  return (
    <Layout 
      activeTab={activeTab} 
      setActiveTab={setActiveTab} 
      isAdminVisible={isAdminVisible}
      onSecretTrigger={handleSecretAccess}
    >
      {activeTab === 'home' && <HomeView />}
      {activeTab === 'library' && (
        <div className="space-y-6 animate-in fade-in duration-500">
          <div className="flex flex-col gap-2 mb-2">
            <h3 className="text-2xl font-bold text-slate-800">مكتبة الدروس</h3>
            <p className="text-xs text-slate-500 font-medium">الأرشيف الشامل لجميع الدروس العلمية.</p>
            {selectedCategory && (
              <div className="flex items-center justify-between bg-rose-50 p-3 rounded-2xl border border-rose-100 mt-2">
                <span className="text-rose-700 font-bold text-sm">عرض: {selectedCategory}</span>
                <button onClick={() => setSelectedCategory(null)} className="text-xs bg-white text-rose-600 px-3 py-1 rounded-lg font-bold shadow-sm">إلغاء التصفية</button>
              </div>
            )}
          </div>
          <div className="space-y-4">
            {filteredLessons.length > 0 ? filteredLessons.map((lesson) => (
              <div key={lesson.id} className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-rose-50 relative group hover:shadow-lg transition-all">
                <div className="flex justify-between items-start mb-3">
                  <span className={`text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-widest bg-opacity-10 ${categoryColors[lesson.category]?.replace('text-', 'bg-') || 'bg-slate-100'} ${categoryColors[lesson.category] || 'text-slate-600'}`}>{lesson.category}</span>
                  {completedLessonIds.includes(lesson.id) && <Icons.CheckCircle />}
                </div>
                <h4 className="font-bold text-slate-800 text-lg mb-2 leading-snug">{lesson.title}</h4>
                <p className="text-slate-500 text-xs leading-relaxed mb-5 line-clamp-2">{lesson.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 text-[10px] font-bold">{lesson.duration} • {lesson.dateAdded}</span>
                  <button onClick={() => setCurrentLesson(lesson)} className="bg-slate-900 text-white text-xs px-6 py-3 rounded-xl font-bold hover:bg-rose-600 transition-colors shadow-lg shadow-slate-100 active:scale-95">استماع الآن</button>
                </div>
              </div>
            )) : <div className="text-center py-20 bg-rose-50/30 rounded-[3rem] border-2 border-dashed border-rose-100"><p className="text-slate-400 font-bold">لا توجد دروس حالياً</p></div>}
          </div>
        </div>
      )}
      {activeTab === 'history' && (
        <div className="space-y-6 animate-in fade-in duration-500">
          <h3 className="text-2xl font-bold text-slate-800">سجل الاستماع</h3>
          <p className="text-sm text-slate-500 font-medium">الدروس التي أكملتها بفضل الله تعالى</p>
          <div className="space-y-4">
            {completedLessonsList.length > 0 ? completedLessonsList.map((lesson) => (
              <div key={lesson.id} className="bg-white p-5 rounded-[2rem] shadow-sm border border-rose-100 flex items-center gap-4">
                <div className="bg-green-50 text-green-600 p-3 rounded-2xl"><Icons.CheckCircle /></div>
                <div className="flex-1">
                  <h4 className="font-bold text-slate-800 text-sm">{lesson.title}</h4>
                  <p className="text-[10px] text-slate-400 font-bold mt-1">{lesson.category}</p>
                </div>
                <button onClick={() => setCurrentLesson(lesson)} className="p-2 text-rose-500 bg-rose-50 rounded-xl">
                   <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /></svg>
                </button>
              </div>
            )) : <div className="text-center py-20"><p className="text-slate-400 font-bold">لم تكتمل أي دروس بعد</p></div>}
          </div>
        </div>
      )}
      {activeTab === 'admin' && isAdminVisible && <AdminPanel onAddLesson={handleAddLesson} onLogout={handleLogout} />}
      
      {showSecretModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-sm rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="p-8 text-center">
              <div className="w-16 h-16 bg-rose-50 text-rose-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Icons.Add />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">منطقة الإدارة</h3>
              <p className="text-slate-500 text-sm mb-6 font-medium">هذا القسم مخصص للمعلمة أم عبيدة فقط. الرجاء إدخال الرمز السري:</p>
              
              <input 
                type="password"
                value={secretInput}
                onChange={(e) => setSecretInput(e.target.value)}
                autoFocus
                className={`w-full bg-slate-50 border-2 ${secretError ? 'border-rose-400 animate-shake' : 'border-slate-100'} rounded-2xl px-5 py-4 text-center text-xl tracking-[0.5em] outline-none focus:border-rose-300 transition-all font-bold`}
                placeholder="****"
              />
              
              {secretError && <p className="text-rose-500 text-xs mt-3 font-bold">الرمز السري غير صحيح!</p>}
              
              <div className="flex gap-3 mt-8">
                <button 
                  onClick={() => setShowSecretModal(false)}
                  className="flex-1 py-4 px-6 bg-slate-100 text-slate-600 font-bold rounded-2xl hover:bg-slate-200 transition-colors active:scale-95"
                >
                  إلغاء
                </button>
                <button 
                  onClick={verifySecretCode}
                  className="flex-1 py-4 px-6 bg-rose-600 text-white font-bold rounded-2xl shadow-lg shadow-rose-200 hover:bg-rose-700 transition-colors active:scale-95"
                >
                  دخول
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <AudioPlayer 
        lesson={currentLesson} 
        onClose={() => setCurrentLesson(null)} 
        onComplete={handleCompleteLesson}
        isCompleted={currentLesson ? completedLessonIds.includes(currentLesson.id) : false}
      />
    </div>
  );
};

export default App;
