
import React, { useMemo, useState, useEffect, useRef } from 'react';
import { DayType, DayInfo, MonthData, Language } from './types';
import { TRANSLATIONS, SPECIAL_DAYS, COLOR_MAP, MONTH_THEMES } from './constants';
import { GoogleGenAI } from "@google/genai";

const STORAGE_KEY_OVERRIDES = 'calendar-2026-overrides';
const STORAGE_KEY_NOTES = 'calendar-2026-notes';
const STORAGE_KEY_LANG = 'calendar-2026-lang';
const STORAGE_KEY_LAYOUT = 'calendar-2026-layout';

const WaterBackground: React.FC = () => {
  const drops = useMemo(() => {
    return Array.from({ length: 12 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 20}s`,
      duration: `${15 + Math.random() * 10}s`,
      size: `${4 + Math.random() * 6}px`,
      opacity: 0.15 + Math.random() * 0.2
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {drops.map((drop) => (
        <div
          key={drop.id}
          className="water-drop"
          style={{
            left: drop.left,
            width: drop.size,
            height: drop.size,
            animationDelay: drop.delay,
            animationDuration: drop.duration,
            opacity: drop.opacity
          }}
        />
      ))}
    </div>
  );
};

const WeatherWidget: React.FC<{ lang: Language }> = ({ lang }) => {
  const [weather, setWeather] = useState<{ temp: string; condition: string; type: 'sun' | 'cloud' | 'rain' | 'snow' } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const response = await ai.models.generateContent({
          model: "gemini-3-flash-preview",
          contents: `Podaj aktualną temperaturę i krótką pogodę (jedno słowo) dla Sint-Katelijne-Waver, Belgia. Zwróć tylko JSON: {temp: string, condition: string, type: 'sun'|'cloud'|'rain'|'snow'}. Opis (condition) musi być przetłumaczony na język o kodzie: ${lang}.`,
          config: {
            tools: [{ googleSearch: {} }],
          },
        });
        
        const text = response.text || "";
        const jsonMatch = text.match(/\{.*\}/s);
        if (jsonMatch) {
          const data = JSON.parse(jsonMatch[0]);
          setWeather(data);
        }
      } catch (e) {
        console.error("Weather fetch error", e);
        setWeather({ temp: "12°C", condition: "...", type: 'cloud' });
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
    const interval = setInterval(fetchWeather, 1000 * 60 * 30);
    return () => clearInterval(interval);
  }, [lang]);

  if (loading) {
    return (
      <div className="flex items-center gap-3 px-4 py-2 bg-white/5 border border-white/10 rounded-2xl animate-pulse h-10">
        <div className="w-5 h-5 bg-white/10 rounded-full" />
        <div className="h-3 w-8 bg-white/10 rounded" />
      </div>
    );
  }

  const getWeatherIcon = () => {
    switch (weather?.type) {
      case 'sun':
        return (
          <div className="relative animate-sun-glow">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fbbf24" strokeWidth="2" className="animate-slow-spin">
              <circle cx="12" cy="12" r="5" />
              <line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" />
              <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
              <line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" />
              <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
            </svg>
          </div>
        );
      case 'rain':
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" strokeWidth="2">
            <path d="M16 13a4 4 0 0 1-8 0" />
            <path d="M8 19l2-2M12 21l2-2M16 19l2-2" className="animate-bounce" />
            <path d="M20 17.58A5 5 0 0 0 18 8h-1.26A8 8 0 1 0 4 16.25" />
          </svg>
        );
      default:
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" className="animate-cloud-drift">
            <path d="M17.5 19c2.5 0 4.5-2 4.5-4.5 0-2.3-1.7-4.1-3.9-4.5.3-.8.4-1.6.4-2.5 0-3.9-3.1-7-7-7-3.2 0-5.9 2.1-6.7 5C2.1 6.1 0 8.3 0 11c0 2.8 2.2 5 5 5h12.5" />
          </svg>
        );
    }
  };

  return (
    <a 
      href="https://www.meteo.be/nl/mechelen" 
      target="_blank" 
      rel="noopener noreferrer"
      className="flex items-center gap-3 px-4 py-2 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 hover:border-[#00a67d]/40 transition-all group shrink-0 h-10"
    >
      <div className="flex items-center justify-center">
        {getWeatherIcon()}
      </div>
      <div className="flex flex-col -space-y-1">
        <span className="text-xs font-black text-white">{weather?.temp}</span>
        <span className="text-[8px] font-bold text-slate-500 uppercase tracking-wider group-hover:text-[#00a67d] transition-colors whitespace-nowrap">
          {weather?.condition}
        </span>
      </div>
    </a>
  );
};

const Logo: React.FC = () => (
  <div className="flex items-center gap-3">
    <svg width="45" height="60" viewBox="0 0 100 140" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#005443]">
      <path d="M50 5C52 5 54 8 54 12C54 18 51 22 50 22C49 22 46 18 46 12C46 8 48 5 50 5Z" fill="currentColor"/>
      <path d="M50 25C54 25 58 35 60 55C62 75 62 100 55 130C54 135 46 135 45 130C38 100 38 75 40 55C42 35 46 25 50 25Z" fill="currentColor"/>
      <path d="M50 22L50 135" stroke="white" strokeWidth="1" strokeOpacity="0.2"/>
      <circle cx="50" cy="95" r="8" fill="currentColor" stroke="white" strokeWidth="2"/>
    </svg>
    <div className="flex flex-col -space-y-1">
      <span className="text-[#005443] text-lg font-medium lowercase leading-none">boringen</span>
      <span className="text-[#005443] text-4xl font-black lowercase leading-none">verheyden</span>
      <span className="text-[#005443] text-sm font-bold lowercase self-end">bvba</span>
    </div>
  </div>
);

const SocialLinks: React.FC = () => (
  <div className="flex items-center gap-2 shrink-0 h-10">
    {[
      { name: 'Facebook', icon: 'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z', url: '#' },
      { name: 'Instagram', icon: 'M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z M17.5 6.5h.01', url: '#', extra: 'M2 9a7 7 0 0 1 7-7h6a7 7 0 0 1 7 7v6a7 7 0 0 1-7 7H9a7 7 0 0 1-7-7V9z' },
      { name: 'LinkedIn', icon: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z M2 9h4v12H2z', url: '#' },
      { name: 'YouTube', icon: 'M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.42a2.78 2.78 0 0 0-1.94 2C1 8.14 1 12 1 12s0 3.86.46 5.58a2.78 2.78 0 0 0 1.94 2c1.72.42 8.6.42 8.6.42s6.88 0 8.6-.42a2.78 2.78 0 0 0 1.94-2C23 15.86 23 12 23 12s0-3.86-.46-5.58z M9.75 15.02V8.98L15.5 12l-5.75 3.02z', url: 'https://www.youtube.com/@visionRBE/featured' },
      { name: 'X', icon: 'M4 4l11.733 16h4.267l-11.733 -16z M4 20l6.768 -9.232 M13.232 8.232l6.768 -8.232', url: '#' }
    ].map((social) => (
      <a
        key={social.name}
        href={social.url}
        target="_blank"
        rel="noopener noreferrer"
        className="w-8 h-8 flex items-center justify-center rounded-full bg-white/[0.03] border border-white/10 text-slate-400 transition-all duration-300 hover:text-[#00a67d] hover:border-[#00a67d]/40 hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(0,166,125,0.3)] group"
        aria-label={social.name}
      >
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-transform group-hover:scale-110"
        >
          {social.extra && <path d={social.extra} />}
          <path d={social.icon} />
        </svg>
      </a>
    ))}
  </div>
);

type ViewLayout = 'grid' | 'panoramic';

const AppMenu: React.FC<{ 
  lang: Language; 
  setLang: (l: Language) => void; 
  layout: ViewLayout; 
  setLayout: (l: ViewLayout) => void; 
  t: any 
}> = ({ lang, setLang, layout, setLayout, t }) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const layouts = [
    { id: 'grid', label: 'Grid (4x3)', icon: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z' },
    { id: 'panoramic', label: 'Panoramic (2x6)', icon: 'M3 3h18v7H3zM3 14h18v7H3z' }
  ];

  return (
    <div className="relative" ref={menuRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`h-10 px-4 flex items-center gap-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border ${isOpen ? 'bg-[#00a67d] border-[#00a67d] text-white shadow-glow-green' : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10'}`}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
        {t.actions.menu}
      </button>

      {isOpen && (
        <div className="absolute top-12 right-0 w-64 bg-[#0a0c12]/95 backdrop-blur-2xl border border-white/10 rounded-2xl p-4 shadow-2xl z-[100] animate-in slide-in-from-top-2 duration-200">
          <div className="space-y-5">
            {/* Kontener: Języki */}
            <div className="bg-white/5 border border-white/5 rounded-xl p-3">
              <h4 className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-3 px-1">{t.actions.lang}</h4>
              <div className="grid grid-cols-2 gap-1.5">
                {Object.values(Language).map((l) => (
                  <button 
                    key={l}
                    onClick={() => { setLang(l); setIsOpen(false); }}
                    className={`py-2 px-3 rounded-lg text-[10px] font-bold uppercase transition-all ${lang === l ? 'bg-[#00a67d] text-white' : 'text-slate-400 hover:bg-white/10'}`}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>

            {/* Kontener: Układ */}
            <div className="bg-white/5 border border-white/5 rounded-xl p-3">
              <h4 className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-3 px-1">Układ Strony</h4>
              <div className="space-y-1.5">
                {layouts.map((l) => (
                  <button 
                    key={l.id}
                    onClick={() => { setLayout(l.id as ViewLayout); setIsOpen(false); }}
                    className={`w-full flex items-center gap-3 py-2 px-3 rounded-lg text-[10px] font-bold uppercase transition-all ${layout === l.id ? 'bg-[#00a67d] text-white' : 'text-slate-400 hover:bg-white/10'}`}
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0">
                      <path d={l.icon} />
                    </svg>
                    {l.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const MonthCard: React.FC<{ 
  month: MonthData; 
  monthIdx: number;
  notes: Record<string, string>;
  highlightNotes: boolean;
  lang: Language;
  layout: ViewLayout;
  onDayClick: (m: number, d: number) => void;
  onFullScreen?: (idx: number) => void;
  isFullScreen?: boolean;
}> = ({ month, monthIdx, notes, highlightNotes, lang, layout, onDayClick, onFullScreen, isFullScreen = false }) => {
  const t = TRANSLATIONS[lang];
  const theme = MONTH_THEMES[monthIdx];
  
  const today = new Date();
  const isThisYear = today.getFullYear() === 2026;
  const thisMonth = today.getMonth();
  const thisDay = today.getDate();

  return (
    <div 
      style={{ animationDelay: isFullScreen ? '0s' : `${monthIdx * 0.4}s` }}
      className={`relative flex flex-col h-full rounded-3xl overflow-hidden border ${theme.border} bg-gradient-to-br ${theme.bg} shadow-2xl transition-all duration-300 ${!isFullScreen ? 'hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)] group/card animate-card-float pause-on-hover' : 'scale-100'} z-10`}
    >
      <div className="p-6 pb-2 flex justify-between items-start">
        <div>
          <h2 className={`font-black uppercase tracking-widest ${theme.accent} drop-shadow-sm ${isFullScreen ? 'text-5xl mb-2' : layout === 'panoramic' ? 'text-3xl' : 'text-2xl'}`}>
            {month.name}
          </h2>
          <div className={`${isFullScreen ? 'w-24 h-2' : 'w-12 h-1'} bg-white/20 mt-1 rounded-full transition-all group-hover/card:w-20 group-hover/card:bg-white/40`}></div>
        </div>
        <div className="flex items-center gap-4">
          {!isFullScreen && onFullScreen && (
            <button 
              onClick={(e) => { e.stopPropagation(); onFullScreen(monthIdx); }}
              className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-slate-500 hover:text-white transition-all border border-white/5 opacity-0 group-hover/card:opacity-100"
              title="Full Screen"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
              </svg>
            </button>
          )}
          <span className={`${isFullScreen ? 'text-6xl' : 'text-4xl'} text-white/10 font-black select-none`}>{(monthIdx + 1).toString().padStart(2, '0')}</span>
        </div>
      </div>

      <div className={`grid grid-cols-7 text-center py-2 ${isFullScreen ? 'text-base mb-4' : 'text-[10px]'} font-bold text-white/30 uppercase tracking-widest`}>
        {t.daysShort.map((day: string) => (
          <div key={day}>{day}</div>
        ))}
      </div>

      <div className={`grid grid-cols-7 gap-1.5 p-4 pt-0 flex-grow ${!isFullScreen && layout === 'panoramic' ? 'max-h-[220px]' : ''}`}>
        {month.weeks.map((week, wIdx) => (
          <React.Fragment key={wIdx}>
            {week.map((dayInfo, dIdx) => {
              if (!dayInfo) return <div key={`empty-${wIdx}-${dIdx}`} className={`${isFullScreen ? 'h-24' : 'h-10'} opacity-0`} />;
              
              const config = COLOR_MAP[dayInfo.type];
              const note = notes[`${dayInfo.month}-${dayInfo.day}`];
              const isNoteHighlighted = highlightNotes && note;
              const isToday = isThisYear && dayInfo.month === thisMonth && dayInfo.day === thisDay;

              return (
                <div 
                  key={dayInfo.day} 
                  onClick={() => onDayClick(dayInfo.month, dayInfo.day)} 
                  className={`${isFullScreen ? 'h-24 rounded-2xl' : 'h-11 rounded-xl'} flex flex-col items-center justify-center cursor-pointer transition-all relative border ${config.border} ${config.bg} ${config.text} hover:scale-110 hover:z-20 group/day 
                    ${isNoteHighlighted ? 'ring-2 ring-yellow-400' : ''} 
                    ${isToday ? 'ring-2 ring-[#00a67d] border-[#00a67d] !text-white shadow-[0_0_15px_rgba(0,166,125,0.5)] z-30 animate-[pulse_2s_infinite]' : ''}`}
                >
                  <span className={`${isFullScreen ? 'text-2xl' : 'text-xs'} font-bold ${isToday ? 'scale-110' : ''}`}>{dayInfo.day}</span>
                  {isToday && <div className={`${isFullScreen ? 'w-2 h-2' : 'w-1 h-1'} bg-white rounded-full mt-0.5`} />}
                  
                  {note && (
                    <div className={`${isFullScreen ? 'top-2 right-2 w-4 h-4' : 'top-1 right-1 w-2 h-2'} absolute rounded-full bg-yellow-400 border border-black/20 shadow-[0_0_8px_rgba(250,204,21,0.6)]`} />
                  )}
                  {note && (
                    <div className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-2 ${isFullScreen ? 'w-64 p-4 text-sm' : 'w-32 p-2 text-[10px]'} hidden group-hover/day:block z-[100] bg-slate-900 rounded-lg border border-white/10 shadow-2xl pointer-events-none text-white line-clamp-2`}>
                      {note}
                    </div>
                  )}
                </div>
              );
            })}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

const LiveClock: React.FC<{ lang: Language }> = ({ lang }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const timeString = time.toLocaleTimeString(lang === Language.PL ? 'pl-PL' : 'en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  return (
    <div className="flex flex-col items-end justify-center">
      <div className="text-3xl font-mono font-black tracking-tighter text-[#00a67d] drop-shadow-[0_0_10px_rgba(0,166,125,0.4)]">
        {timeString}
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>(() => (localStorage.getItem(STORAGE_KEY_LANG) as Language) || Language.PL);
  const [layout, setLayout] = useState<ViewLayout>(() => (localStorage.getItem(STORAGE_KEY_LAYOUT) as ViewLayout) || 'grid');
  
  const t = TRANSLATIONS[lang] || TRANSLATIONS[Language.PL];
  const [filters, setFilters] = useState({ holidays: true, restDays: true, construction: true, notes: true });
  const [overrides, setOverrides] = useState<Record<string, DayType>>(() => JSON.parse(localStorage.getItem(STORAGE_KEY_OVERRIDES) || '{}'));
  const [notes, setNotes] = useState<Record<string, string>>(() => JSON.parse(localStorage.getItem(STORAGE_KEY_NOTES) || '{}'));
  const [selectedDay, setSelectedDay] = useState<{m: number, d: number} | null>(null);
  const [fullScreenMonth, setFullScreenMonth] = useState<number | null>(null);
  const [currentNote, setCurrentNote] = useState("");

  const COMPANY_SITE = "https://www.boringenverheyden.be/";
  const COMPANY_MAPS = "https://www.google.com/maps/search/?api=1&query=Mechelbaan+5,+2861+Sint-Katelijne-Waver";

  useEffect(() => { localStorage.setItem(STORAGE_KEY_OVERRIDES, JSON.stringify(overrides)); }, [overrides]);
  useEffect(() => { localStorage.setItem(STORAGE_KEY_NOTES, JSON.stringify(notes)); }, [notes]);
  useEffect(() => { localStorage.setItem(STORAGE_KEY_LANG, lang); }, [lang]);
  useEffect(() => { localStorage.setItem(STORAGE_KEY_LAYOUT, layout); }, [layout]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setFullScreenMonth(null);
        setSelectedDay(null);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  useEffect(() => {
    if (selectedDay) {
      setCurrentNote(notes[`${selectedDay.m}-${selectedDay.d}`] || "");
    }
  }, [selectedDay, notes]);

  const handleSaveDay = () => {
    if (!selectedDay) return;
    const key = `${selectedDay.m}-${selectedDay.d}`;
    if (currentNote.trim()) {
      setNotes(p => ({...p, [key]: currentNote}));
    } else {
      setNotes(p => {
        const next = {...p};
        delete next[key];
        return next;
      });
    }
    setSelectedDay(null);
  };

  const calendarData = useMemo(() => {
    const months: MonthData[] = [];
    const year = 2026;
    for (let m = 0; m < 12; m++) {
      const daysInMonth = new Date(year, m + 1, 0).getDate();
      const firstDay = new Date(year, m, 1).getDay();
      const startOffset = (firstDay === 0) ? 6 : firstDay - 1;
      const days: DayInfo[] = [];
      for (let d = 1; d <= daysInMonth; d++) {
        const date = new Date(year, m, d);
        const dayOfWeek = date.getDay();
        const overrideKey = `${m}-${d}`;
        let finalType: DayType = (dayOfWeek === 6) ? DayType.WEEKEND_SAT : (dayOfWeek === 0) ? DayType.WEEKEND_SUN : DayType.NORMAL;
        
        if (overrides[overrideKey]) finalType = overrides[overrideKey];
        else {
          const special = SPECIAL_DAYS[m]?.[d];
          if (special) {
            const isH = special === DayType.HOLIDAY_RED || special === DayType.REPLACEMENT_YELLOW;
            const isR = special === DayType.REST_DAY_BLUE;
            const isC = special === DayType.CONSTRUCTION_PURPLE;
            if ((isH && filters.holidays) || (isR && filters.restDays) || (isC && filters.construction)) finalType = special;
          }
        }
        days.push({ day: d, type: finalType, month: m });
      }
      const weeks: (DayInfo | null)[][] = [];
      let currentWeek: (DayInfo | null)[] = new Array(startOffset).fill(null);
      days.forEach(d => {
        currentWeek.push(d);
        if (currentWeek.length === 7) { weeks.push(currentWeek); currentWeek = []; }
      });
      if (currentWeek.length > 0) {
        while (currentWeek.length < 7) currentWeek.push(null);
        weeks.push(currentWeek);
      }
      months.push({ name: t.months[m], days, weeks });
    }
    return months;
  }, [filters, overrides, lang, t]);

  return (
    <div className="min-h-screen bg-[#0a0c12] text-slate-200 p-4 md:p-10 font-['Inter'] relative">
      <WaterBackground />
      
      {/* NAGŁÓWEK DASHBOARDU */}
      <header className="max-w-[1600px] mx-auto mb-10 border-b border-white/5 pb-10 relative z-[100]">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-8">
            <a href={COMPANY_SITE} target="_blank" rel="noopener noreferrer" className="p-4 bg-white/[0.03] rounded-3xl border border-white/5 shadow-2xl transition-transform hover:scale-105 active:scale-95">
              <Logo />
            </a>
            <div className="h-20 w-[1px] bg-white/10 hidden lg:block" />
            <div>
              <div className="flex items-center gap-6">
                <div>
                  <div className="flex items-center gap-3">
                    <h1 className="text-3xl md:text-4xl font-black tracking-tighter uppercase italic leading-none text-white">
                      VERHEYDEN <span className="text-[#00a67d]">2026</span>
                    </h1>
                    <span className="text-[10px] bg-[#005443] text-white px-2 py-0.5 rounded font-black uppercase tracking-wider shadow-glow-green animate-pulse">Operational</span>
                  </div>
                  <a href={COMPANY_MAPS} target="_blank" rel="noopener noreferrer" className="block text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em] mt-3 italic hover:text-[#00a67d] transition-colors">
                    Mechelbaan 5, 2861 Sint-Katelijne-Waver
                  </a>
                </div>
                <div className="hidden sm:block w-[1px] h-10 bg-white/10" />
                <LiveClock lang={lang} />
              </div>
              <div className="mt-3 flex flex-wrap gap-5 text-[9px] text-slate-500 font-bold uppercase tracking-widest">
                <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#00a67d]" /> Specialized Drilling</span>
                <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#00a67d]" /> Water Management</span>
                <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#00a67d]" /> Foundation Works</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-end gap-6">
            <div className="flex items-center gap-4">
              <WeatherWidget lang={lang} />
              <SocialLinks />
              <AppMenu lang={lang} setLang={setLang} layout={layout} setLayout={setLayout} t={t} />
            </div>
            
            <div className="flex flex-wrap justify-end gap-3 items-center">
              <button onClick={() => setFilters(f => ({...f, holidays: !f.holidays}))} className={`px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all border ${filters.holidays ? 'bg-rose-500/20 border-rose-500 text-rose-500 shadow-[0_0_15px_rgba(244,63,94,0.2)]' : 'bg-slate-800 border-slate-700 text-slate-500 opacity-60'}`}>{t.filters.holidays}</button>
              <button onClick={() => setFilters(f => ({...f, restDays: !f.restDays}))} className={`px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all border ${filters.restDays ? 'bg-sky-500/20 border-sky-500 text-sky-500 shadow-[0_0_15px_rgba(14,165,233,0.2)]' : 'bg-slate-800 border-slate-700 text-slate-500 opacity-60'}`}>{t.filters.rest}</button>
              <button onClick={() => setFilters(f => ({...f, construction: !f.construction}))} className={`px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all border ${filters.construction ? 'bg-violet-500/20 border-violet-500 text-violet-500 shadow-[0_0_15px_rgba(139,92,246,0.2)]' : 'bg-slate-800 border-slate-700 text-slate-500 opacity-60'}`}>{t.filters.const}</button>
              <button onClick={() => setFilters(f => ({...f, notes: !f.notes}))} className={`px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all border ${filters.notes ? 'bg-yellow-500/20 border-yellow-500 text-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.2)]' : 'bg-slate-800 border-slate-700 text-slate-500 opacity-60'}`}>{t.filters.notes}</button>
            </div>
          </div>
        </div>
      </header>

      {/* SIATKA KALENDARZA */}
      <main className={`max-w-[1600px] mx-auto grid gap-6 md:gap-8 relative z-10 transition-all duration-500 
        ${layout === 'grid' 
          ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
          : 'grid-cols-1 lg:grid-cols-2'}`}>
        {calendarData.map((month, idx) => (
          <MonthCard key={idx} month={month} monthIdx={idx} notes={notes} highlightNotes={filters.notes} lang={lang} layout={layout} onDayClick={(m, d) => setSelectedDay({m, d})} onFullScreen={(idx) => setFullScreenMonth(idx)} />
        ))}
      </main>

      {/* MODAL PEŁNEGO EKRANU MIESIĄCA */}
      {fullScreenMonth !== null && (
        <div className="fixed inset-0 z-[250] flex items-center justify-center p-4 md:p-10 bg-black/90 backdrop-blur-3xl animate-in fade-in zoom-in duration-300">
          <div className="w-full max-w-6xl h-full max-h-[90vh] relative">
            <button 
              onClick={() => setFullScreenMonth(null)} 
              className="absolute -top-12 right-0 p-3 text-slate-400 hover:text-white transition-colors group flex items-center gap-2"
            >
              <span className="text-[10px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">Close [ESC]</span>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
            <MonthCard 
              month={calendarData[fullScreenMonth]} 
              monthIdx={fullScreenMonth} 
              notes={notes} 
              highlightNotes={filters.notes} 
              lang={lang} 
              layout="panoramic" 
              isFullScreen={true}
              onDayClick={(m, d) => setSelectedDay({m, d})} 
            />
          </div>
        </div>
      )}

      {/* LEGENDA / STOPKA DANYCH */}
      <footer className="max-w-[1600px] mx-auto mt-20 p-8 md:p-12 bg-[#005443]/5 rounded-[3rem] border border-[#005443]/10 backdrop-blur-md relative z-10">
        <div className="flex items-center gap-4 mb-10">
          <div className="h-8 w-1 bg-[#00a67d] rounded-full" />
          <h3 className="text-2xl font-black uppercase tracking-tighter italic text-white">{t.legend.title}</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Object.entries(t.legend.types).map(([key, info]: [string, any]) => {
            const colors = key === 'holiday' ? 'bg-rose-500' : key === 'rest' ? 'bg-sky-500' : key === 'construction' ? 'bg-violet-500' : 'bg-slate-700';
            const shadow = key === 'holiday' ? 'shadow-[0_0_15px_rgba(244,63,94,0.4)]' : key === 'rest' ? 'shadow-[0_0_15px_rgba(14,165,233,0.4)]' : key === 'construction' ? 'shadow-[0_0_15px_rgba(139,92,246,0.4)]' : '';
            
            const animation = key === 'holiday' ? 'animate-pulse-slow' : 
                              key === 'rest' ? 'animate-float' : 
                              key === 'construction' ? 'animate-vibrate' : 'animate-slow-spin';

            return (
              <div key={key} className="group relative p-6 bg-white/[0.02] border border-white/[0.05] rounded-3xl transition-all duration-500 hover:bg-white/[0.06] hover:border-[#00a67d]/40 min-h-[140px] flex flex-col cursor-help">
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-10 h-10 rounded-xl ${colors} ${shadow} flex items-center justify-center shrink-0 ${animation}`}>
                    <div className="w-4 h-4 rounded-full bg-white/20" />
                  </div>
                  <p className="font-black text-xs uppercase tracking-wider text-slate-200">{info.title}</p>
                </div>
                <p className="text-[10px] text-slate-500 leading-relaxed font-bold uppercase tracking-tight group-hover:opacity-0 transition-opacity duration-300">
                  {lang === Language.PL ? 'Najeźnij, aby zobaczyć definicję' : 'Hover to see definition'}
                </p>
                <div className="absolute inset-x-6 bottom-6 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                  <p className="text-[10px] text-slate-200 leading-relaxed font-medium">
                    {info.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-bold text-slate-600 uppercase tracking-widest">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <p>© 2026 BORINGEN VERHEYDEN BVBA</p>
            <div className="hidden md:block w-1.5 h-1.5 bg-slate-800 rounded-full" />
            <a href={COMPANY_SITE} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-[#00a67d] transition-colors lowercase">boringenverheyden.be</a>
            <div className="hidden md:block w-1.5 h-1.5 bg-slate-800 rounded-full" />
            <a href={COMPANY_MAPS} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-[#00a67d] transition-colors">Mechelbaan 5, 2861 Sint-Katelijne-Waver</a>
          </div>
          <div className="flex gap-6">
            <a href="https://www.boringenverheyden.be/expertises" target="_blank" rel="noopener noreferrer" className="hover:text-[#00a67d] cursor-pointer transition-colors">Site Safety Protocols</a>
            <a href="https://www.boringenverheyden.be/realisaties" target="_blank" rel="noopener noreferrer" className="hover:text-[#00a67d] cursor-pointer transition-colors">Drilling Logs</a>
            <a href="https://www.boringenverheyden.be/contact" target="_blank" rel="noopener noreferrer" className="hover:text-[#00a67d] cursor-pointer transition-colors">Verheyden Terminal</a>
          </div>
        </div>
      </footer>

      {/* MODAL EDYCJI DNIA I NOTATEK */}
      {selectedDay && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-4 bg-black/95 backdrop-blur-2xl transition-opacity animate-in fade-in duration-300">
          <div className="bg-[#0f1117] border border-white/10 rounded-[3rem] p-8 md:p-12 w-full max-w-xl shadow-[0_0_100px_rgba(0,0,0,0.9)] overflow-hidden relative border-[#005443]/20">
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#00a67d]/10 blur-[120px] -mr-40 -mt-40 rounded-full pointer-events-none" />
            <div className="flex justify-between items-start mb-10">
              <div>
                <h2 className="text-4xl font-black uppercase tracking-tighter italic leading-none text-white">{selectedDay.d} {t.months[selectedDay.m]}</h2>
                <div className="flex items-center gap-3 mt-3">
                   <div className="h-1.5 w-10 bg-[#00a67d] rounded-full" />
                   <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest">{t.modal.config}</p>
                </div>
              </div>
              <button onClick={() => setSelectedDay(null)} className="p-3 hover:bg-white/5 rounded-full transition-colors group">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-slate-500 group-hover:text-white"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </button>
            </div>
            <div className="space-y-10">
              <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-5">{t.modal.status}</label>
                <div className="grid grid-cols-2 gap-4">
                  {[DayType.NORMAL, DayType.HOLIDAY_RED, DayType.REST_DAY_BLUE, DayType.CONSTRUCTION_PURPLE].map(type => (
                    <button 
                      key={type}
                      onClick={() => {
                        const key = `${selectedDay.m}-${selectedDay.d}`;
                        setOverrides(p => ({...p, [key]: type}));
                      }}
                      className={`p-5 rounded-[1.5rem] text-[11px] font-black uppercase tracking-widest border transition-all duration-300 ${overrides[`${selectedDay.m}-${selectedDay.d}`] === type || (!overrides[`${selectedDay.m}-${selectedDay.d}`] && type === DayType.NORMAL) ? 'bg-[#005443] border-[#00a67d] text-white shadow-[0_0_25px_rgba(0,166,125,0.3)] scale-[1.02]' : 'bg-slate-800/40 border-white/5 text-slate-500 hover:border-white/20 hover:bg-slate-800/60'}`}
                    >
                      {t.modal.dayTypes[type.toLowerCase().split('_')[0]] || type}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-5">{t.modal.desc}</label>
                <textarea 
                  value={currentNote}
                  onChange={(e) => setCurrentNote(e.target.value)}
                  placeholder={t.modal.placeholder}
                  className="w-full bg-slate-800/30 border border-white/5 rounded-[1.5rem] p-6 text-base font-medium text-slate-200 focus:outline-none focus:ring-2 focus:ring-[#00a67d]/50 focus:border-[#00a67d] transition-all min-h-[160px] resize-none"
                />
              </div>
              <div className="flex gap-5 pt-4">
                <button onClick={() => setSelectedDay(null)} className="flex-1 py-5 text-[11px] font-black uppercase tracking-[0.3em] text-slate-500 hover:text-white transition-colors">
                  {t.modal.cancel}
                </button>
                <button onClick={handleSaveDay} className="flex-[2] py-5 bg-[#00a67d] text-white rounded-[1.5rem] text-[11px] font-black uppercase tracking-[0.3em] shadow-[0_10px_30px_rgba(0,166,125,0.4)] hover:bg-[#00c292] hover:-translate-y-1 transition-all active:scale-95">
                  {t.modal.update}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
