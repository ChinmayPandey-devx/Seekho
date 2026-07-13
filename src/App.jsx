import React, { useState, useMemo, useEffect } from 'react';
import { 
  ChevronRight, Lock, Unlock, PlayCircle, Star, Flame, 
  CheckCircle2, AlertCircle, RefreshCw, X, Shield, 
  Bell, Check, ToggleRight, ToggleLeft, Video, 
  ChevronLeft, Settings, User, Grip
} from 'lucide-react';

// --- MOCK DATA ---
const MOCK_COURSE = {
  title: "Instagram Growth in 30 Days",
  creator: "Aditi Sharma",
  rating: "4.8",
  students: "12k+",
  lessons: [
    { id: 1, title: "1. The Algorithm Demystified", duration: "12:45" },
    { id: 2, title: "2. Profile Optimization", duration: "08:20" },
    { id: 3, title: "3. Content Pillars", duration: "15:10" },
    { id: 4, title: "4. Reels Masterclass", duration: "22:05" }
  ]
};

// --- MAIN APP COMPONENT ---
export default function App() {
  const [activeTab, setActiveTab] = useState('billing');

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 font-sans text-gray-900">
      {/* Mobile Device Frame */}
      <div className="w-full max-w-[390px] h-[844px] bg-white rounded-[3rem] shadow-2xl overflow-hidden flex flex-col relative border-[8px] border-gray-900 relative">
        
        {/* Notch simulation */}
        <div className="absolute top-0 inset-x-0 h-6 flex justify-center z-50">
          <div className="w-32 h-6 bg-gray-900 rounded-b-3xl"></div>
        </div>

        {/* App Header & Navigation */}
        <div className="pt-12 pb-4 px-4 bg-white border-b border-gray-100 z-40">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-seekho-orange to-seekho-purple">
              Seekho
            </h1>
          </div>
          
          {/* Segmented Control */}
          <div className="flex bg-gray-100 p-1 rounded-xl">
            {['billing', 'sample', 'streaks'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
                  activeTab === tab 
                    ? 'bg-white text-gray-900 shadow-sm' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab === 'billing' ? 'Billing Trust' : tab === 'sample' ? 'Sample First' : 'Skill Streaks'}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto bg-gray-50 no-scrollbar relative">
          {activeTab === 'billing' && <BillingTab />}
          {activeTab === 'sample' && <SampleTab />}
          {activeTab === 'streaks' && <StreaksTab />}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// TAB 1: BILLING TRUST
// ==========================================
function BillingTab() {
  const [isAfter, setIsAfter] = useState(false);
  const [showManage, setShowManage] = useState(false);
  const [autoRenew, setAutoRenew] = useState(true);

  return (
    <div className="pb-20">
      {/* Toggle */}
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md p-4 border-b border-gray-100 flex items-center justify-between">
        <span className="text-sm font-bold text-gray-600">Current Flow</span>
        <button 
          onClick={() => { setIsAfter(!isAfter); setShowManage(false); setAutoRenew(true); }}
          className={`relative inline-flex h-7 w-14 items-center rounded-full transition-colors ${isAfter ? 'bg-seekho-emerald' : 'bg-gray-300'}`}
        >
          <span className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${isAfter ? 'translate-x-8' : 'translate-x-1'}`} />
        </button>
        <span className="text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-seekho-orange to-seekho-purple">Proposed</span>
      </div>

      <div className="p-4 space-y-6">
        {!isAfter ? (
          // BEFORE STATE
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-lg font-bold mb-4">The Surprise Charge</h2>
            
            {/* Context */}
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mb-6">
              <div className="flex items-center gap-3 text-sm font-medium text-gray-700 mb-2">
                <CheckCircle2 className="w-5 h-5 text-seekho-emerald" />
                ₹1 Trial Started (1 tap)
              </div>
              <div className="h-4 border-l-2 border-dashed border-gray-300 ml-2.5 my-1"></div>
              <div className="flex items-start gap-3 text-sm font-bold text-gray-900 bg-red-50 p-3 rounded-xl border border-red-100">
                <AlertCircle className="w-5 h-5 text-seekho-red mt-0.5 shrink-0" />
                <div>
                  "₹199 auto-debited for Seekho Subscription"
                  <div className="text-xs font-normal text-red-600 mt-1">No warning provided before charge.</div>
                </div>
              </div>
            </div>

            {/* Cancellation Path */}
            <h3 className="text-sm font-bold text-gray-500 mb-2 uppercase tracking-wider">Cancellation Path</h3>
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-gray-600">
                <div className="flex flex-col items-center gap-1">
                  <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5" />
                  </div>
                  <span>Profile</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
                <div className="flex flex-col items-center gap-1">
                  <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                    <Grip className="w-5 h-5" />
                  </div>
                  <span>More</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
                <div className="flex flex-col items-center gap-1">
                  <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                    <Settings className="w-5 h-5" />
                  </div>
                  <span>Settings</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
                <div className="flex flex-col items-center gap-1">
                  <div className="w-10 h-10 bg-red-50 text-seekho-red rounded-full flex items-center justify-center border border-red-100">
                    <X className="w-5 h-5" />
                  </div>
                  <span className="text-seekho-red font-bold">Cancel</span>
                </div>
              </div>
            </div>
            
            <div className="mt-6 bg-gray-900 text-white p-4 rounded-xl text-center font-medium text-sm">
              Setup: 1 tap. Cancel: 4 screens deep.
            </div>
          </div>
        ) : (
          // AFTER STATE
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <h2 className="text-lg font-bold mb-4">High-Trust Trial Flow</h2>

            {!showManage ? (
              // Warning Card
              <div className="bg-white p-5 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-gray-100 relative overflow-hidden group cursor-pointer" onClick={() => setShowManage(true)}>
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-seekho-orange to-seekho-purple"></div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center shrink-0">
                    <Bell className="w-5 h-5 text-seekho-orange" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">Your ₹1 trial ends in 2 days</h3>
                    <p className="text-sm text-gray-500 mt-1 mb-3">You'll be charged ₹199 on Oct 24 unless you cancel.</p>
                    <button className="bg-gray-900 text-white px-4 py-2 rounded-full text-xs font-bold hover:bg-gray-800 transition-colors">
                      Manage Trial
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              // Manage Screen (1 tap)
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-right-4">
                <div className="bg-gradient-to-r from-seekho-orange to-seekho-purple p-4 text-white flex items-center gap-3">
                  <button onClick={() => setShowManage(false)}><ChevronLeft className="w-5 h-5" /></button>
                  <h3 className="font-bold">Seekho Premium Trial</h3>
                </div>
                <div className="p-5">
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <div className="font-bold text-lg">₹199 / month</div>
                      <div className="text-sm text-gray-500">Starts Oct 24</div>
                    </div>
                    <div className="bg-emerald-100 text-seekho-emerald text-xs font-bold px-2 py-1 rounded-md">Active</div>
                  </div>
                  
                  <div className="border-t border-gray-100 pt-4 flex justify-between items-center">
                    <div>
                      <div className="font-bold text-gray-900">Auto-renew</div>
                      <div className="text-xs text-gray-500 mt-0.5">Cancel anytime before charge</div>
                    </div>
                    <button onClick={() => setAutoRenew(!autoRenew)}>
                      {autoRenew ? (
                        <ToggleRight className="w-10 h-10 text-seekho-emerald transition-colors" />
                      ) : (
                        <ToggleLeft className="w-10 h-10 text-gray-300 transition-colors" />
                      )}
                    </button>
                  </div>

                  {!autoRenew && (
                    <div className="mt-4 p-3 bg-red-50 rounded-xl text-sm text-seekho-red font-medium flex items-center gap-2 animate-in zoom-in-95">
                      <Shield className="w-4 h-4" /> Subscription will end on Oct 24. No charge.
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Comparison Strip */}
            <div className="mt-8 flex rounded-xl overflow-hidden shadow-sm border border-gray-200">
              <div className="flex-1 bg-gray-100 p-3 text-center border-r border-gray-200">
                <div className="text-[10px] uppercase font-bold text-gray-500 mb-1">Before</div>
                <div className="text-xs font-bold text-gray-800">1 tap in, 4 screens out</div>
              </div>
              <div className="flex-1 bg-gradient-to-r from-seekho-orange/10 to-seekho-purple/10 p-3 text-center">
                <div className="text-[10px] uppercase font-bold text-seekho-purple mb-1">After</div>
                <div className="text-xs font-bold text-gray-900">1 tap in, 1 tap out</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ==========================================
// TAB 2: SAMPLE FIRST
// ==========================================
function SampleTab() {
  const [isAfter, setIsAfter] = useState(false);
  const [playingVideo, setPlayingVideo] = useState(false);
  const [videoFinished, setVideoFinished] = useState(false);
  const [showPaywallModal, setShowPaywallModal] = useState(false);

  // Reset states on toggle
  useEffect(() => {
    setPlayingVideo(false);
    setVideoFinished(false);
    setShowPaywallModal(false);
  }, [isAfter]);

  return (
    <div className="pb-20 relative">
      {/* Toggle */}
      <div className="sticky top-0 z-20 bg-white/80 backdrop-blur-md p-4 border-b border-gray-100 flex items-center justify-between">
        <span className="text-sm font-bold text-gray-600">Blind Paywall</span>
        <button 
          onClick={() => setIsAfter(!isAfter)}
          className={`relative inline-flex h-7 w-14 items-center rounded-full transition-colors ${isAfter ? 'bg-seekho-emerald' : 'bg-gray-300'}`}
        >
          <span className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${isAfter ? 'translate-x-8' : 'translate-x-1'}`} />
        </button>
        <span className="text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-seekho-orange to-seekho-purple">Sample First</span>
      </div>

      <div className="animate-in fade-in duration-500">
        {/* Course Header - Always visible */}
        <div className="bg-white">
          <div className="w-full h-48 bg-gradient-to-br from-indigo-500 to-purple-600 relative flex items-center justify-center">
            <span className="text-white font-extrabold text-2xl tracking-tight opacity-50">THUMBNAIL</span>
            
            {/* Play overlay for "After" if not playing yet */}
            {isAfter && !playingVideo && !videoFinished && (
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                <div className="bg-white/20 backdrop-blur-sm p-4 rounded-full shadow-lg border border-white/30 text-white">
                   <PlayCircle className="w-10 h-10" />
                </div>
              </div>
            )}

            {/* Video Player Mock */}
            {isAfter && playingVideo && !videoFinished && (
              <div className="absolute inset-0 bg-black flex flex-col justify-between">
                <div className="p-3 text-white text-xs font-bold opacity-80 flex justify-between">
                  <span>Lesson 1: The Algorithm</span>
                  <span className="bg-white/20 px-2 py-0.5 rounded-full">Full lesson - free</span>
                </div>
                <div className="p-4">
                  <div className="w-full h-1 bg-white/30 rounded-full mb-3">
                    <div className="w-2/3 h-full bg-seekho-orange rounded-full"></div>
                  </div>
                  <div className="flex justify-between items-center">
                    <button className="text-white"><PlayCircle className="w-6 h-6" /></button>
                    <button 
                      onClick={() => setVideoFinished(true)}
                      className="bg-white text-black px-3 py-1.5 rounded-full text-xs font-bold"
                    >
                      Finish Lesson
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
          
          <div className="p-4 border-b border-gray-100">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 rounded-full bg-gray-200"></div>
              <span className="text-sm font-medium text-gray-600">{MOCK_COURSE.creator}</span>
            </div>
            <h1 className="text-xl font-bold text-gray-900 mb-2 leading-tight">{MOCK_COURSE.title}</h1>
            <div className="flex items-center gap-4 text-xs font-bold text-gray-500">
              <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" /> {MOCK_COURSE.rating}</span>
              <span>{MOCK_COURSE.students} students</span>
            </div>
          </div>
        </div>

        {/* Curriculum list */}
        <div className="p-4 bg-gray-50">
          <h3 className="font-bold text-gray-900 mb-4">Course Curriculum</h3>
          
          <div className="space-y-3 relative">
            {MOCK_COURSE.lessons.map((lesson, idx) => {
              const isFirst = idx === 0;
              const isUnlocked = isAfter && isFirst;
              
              return (
                <div 
                  key={lesson.id}
                  onClick={() => {
                    if (!isAfter) {
                      setShowPaywallModal(true);
                    } else if (isUnlocked && !videoFinished) {
                      setPlayingVideo(true);
                      window.scrollTo(0,0);
                    } else {
                      setShowPaywallModal(true);
                    }
                  }}
                  className={`bg-white p-3 rounded-2xl flex items-center justify-between border ${isUnlocked ? 'border-seekho-emerald/30 shadow-sm' : 'border-gray-100'} cursor-pointer`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${isUnlocked ? 'bg-emerald-100 text-seekho-emerald' : 'bg-gray-50 text-gray-400'}`}>
                      {isUnlocked ? <PlayCircle className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                    </div>
                    <div>
                      <div className={`text-sm font-bold ${isUnlocked ? 'text-gray-900' : 'text-gray-600'}`}>
                        {lesson.title}
                      </div>
                      <div className="text-xs text-gray-400 mt-0.5">{lesson.duration}</div>
                    </div>
                  </div>
                  
                  {isUnlocked && (
                    <div className="bg-seekho-emerald text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">
                      Free
                    </div>
                  )}
                </div>
              );
            })}

            {/* Before State Paywall Overlay (just to show it's locked down) */}
            {!isAfter && (
              <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-gray-50 via-gray-50/80 to-transparent flex items-end justify-center pb-4 pointer-events-none">
                <button className="bg-gradient-to-r from-seekho-orange to-seekho-purple text-white w-full max-w-[200px] py-3 rounded-xl font-bold shadow-lg pointer-events-auto flex justify-center items-center gap-2">
                  <Lock className="w-4 h-4" /> Unlock Course
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Paywall Modals */}
      {showPaywallModal && !isAfter && (
        <div className="absolute inset-0 z-50 bg-black/60 flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-3xl p-6 w-full shadow-2xl relative text-center">
            <button onClick={() => setShowPaywallModal(false)} className="absolute top-4 right-4 text-gray-400"><X className="w-5 h-5"/></button>
            <div className="w-16 h-16 bg-red-100 text-seekho-red rounded-full flex items-center justify-center mx-auto mb-4">
              <Lock className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-bold mb-2">Upgrade to Watch</h2>
            <p className="text-sm text-gray-500 mb-6">This course is part of Seekho Premium. Upgrade to access all content.</p>
            <button className="w-full bg-gray-900 text-white py-3 rounded-xl font-bold">Start Free Trial</button>
          </div>
        </div>
      )}

      {/* Soft Paywall (After state, after finishing video) */}
      {videoFinished && isAfter && (
         <div className="absolute inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white rounded-3xl p-6 w-full shadow-2xl relative border-4 border-white">
            <button onClick={() => setVideoFinished(false)} className="absolute top-4 right-4 text-gray-400"><X className="w-5 h-5"/></button>
            
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-seekho-emerald text-white px-4 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 shadow-md">
              <CheckCircle2 className="w-4 h-4" /> Lesson Complete!
            </div>

            <div className="mt-6 text-center">
              <h2 className="text-xl font-extrabold mb-2 text-gray-900">Liked Aditi's teaching style?</h2>
              <p className="text-sm text-gray-500 mb-6 font-medium">You just finished the fundamentals. Unlock the full 12-lesson course to master Instagram.</p>
              
              <div className="bg-gradient-to-r from-seekho-orange/10 to-seekho-purple/10 p-4 rounded-xl mb-6 text-left">
                <div className="text-xs font-bold text-seekho-purple mb-2 uppercase">Next up</div>
                <div className="text-sm font-bold text-gray-900 mb-1 flex items-center gap-2"><Lock className="w-3.5 h-3.5 text-gray-400"/> Profile Optimization</div>
                <div className="text-sm font-bold text-gray-900 flex items-center gap-2"><Lock className="w-3.5 h-3.5 text-gray-400"/> Content Pillars</div>
              </div>

              <button className="w-full bg-gradient-to-r from-seekho-orange to-seekho-purple text-white py-3.5 rounded-xl font-bold shadow-lg hover:shadow-xl transition-shadow flex justify-center items-center gap-2">
                <Unlock className="w-5 h-5" /> Unlock Full Course
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ==========================================
// TAB 3: SKILL STREAKS
// ==========================================
function StreaksTab() {
  const [isAfter, setIsAfter] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleSimulate = () => {
    if (progress < 5) setProgress(p => p + 1);
  };

  useEffect(() => {
    setProgress(0);
  }, [isAfter]);

  return (
    <div className="pb-20">
      {/* Toggle */}
      <div className="sticky top-0 z-10 bg-white/80 backdrop-blur-md p-4 border-b border-gray-100 flex items-center justify-between">
        <span className="text-sm font-bold text-gray-600">Daily Habit</span>
        <button 
          onClick={() => setIsAfter(!isAfter)}
          className={`relative inline-flex h-7 w-14 items-center rounded-full transition-colors ${isAfter ? 'bg-seekho-emerald' : 'bg-gray-300'}`}
        >
          <span className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${isAfter ? 'translate-x-8' : 'translate-x-1'}`} />
        </button>
        <span className="text-sm font-bold text-transparent bg-clip-text bg-gradient-to-r from-seekho-orange to-seekho-purple">Skill Streak</span>
      </div>

      <div className="p-4 space-y-6">
        {!isAfter ? (
          // BEFORE STATE
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 flex flex-col items-center">
            
            <div className="mt-10 mb-8 relative">
              <div className="w-40 h-40 rounded-full border-8 border-gray-100 flex items-center justify-center flex-col shadow-inner bg-white">
                <Flame className="w-12 h-12 text-orange-400 fill-orange-400 mb-1" />
                <span className="text-3xl font-black text-gray-900">14</span>
                <span className="text-xs font-bold text-gray-400 uppercase tracking-wide">Days</span>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 w-full text-center">
              <h3 className="font-bold text-gray-900 text-lg mb-2">You're on fire! 🔥</h3>
              <p className="text-sm text-gray-500 mb-4">Don't break your streak! Open the app today to keep it going.</p>
              <button className="bg-gray-900 text-white w-full py-3 rounded-xl font-bold">Watch anything</button>
            </div>

            <div className="mt-8 text-xs font-medium text-gray-400 text-center px-6">
              This generic streak tracks app opens, not actual learning or skill acquisition.
            </div>

          </div>
        ) : (
          // AFTER STATE
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            
            {/* Skill Streak Card */}
            <div className="bg-white p-5 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-100">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="text-[10px] font-extrabold uppercase text-seekho-purple tracking-wider mb-1">Current Focus</div>
                  <h3 className="font-extrabold text-gray-900 text-lg leading-tight">Instagram Growth<br/>Fundamentals</h3>
                </div>
                <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center">
                  <Flame className="w-5 h-5 text-seekho-purple fill-seekho-purple" />
                </div>
              </div>

              {/* Segmented Progress */}
              <div className="flex gap-1.5 mb-3">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="flex-1 h-2.5 rounded-full bg-gray-100 overflow-hidden">
                    <div className={`h-full bg-gradient-to-r from-seekho-orange to-seekho-purple transition-all duration-500 ${i < progress ? 'w-full' : 'w-0'}`}></div>
                  </div>
                ))}
              </div>
              
              <div className="text-xs font-bold text-gray-500">
                {progress === 5 ? (
                  <span className="text-seekho-emerald flex items-center gap-1"><Check className="w-3.5 h-3.5"/> Skill Completed!</span>
                ) : (
                  `${progress} of 5 videos completed`
                )}
              </div>

              {/* Tangible Output Preview */}
              <div className="mt-5 p-4 bg-gray-50 rounded-xl border border-gray-100 flex gap-3 items-center">
                <div className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center shrink-0 shadow-sm">
                  <span className="text-lg">🗓️</span>
                </div>
                <div>
                  <div className="text-[10px] font-bold text-gray-400 uppercase">What you'll get</div>
                  <div className="text-sm font-bold text-gray-800 leading-tight">A ready-to-use Instagram content calendar</div>
                </div>
              </div>
            </div>

            {/* Interactive Simulator */}
            <div className="mt-6 flex flex-col gap-3">
              <button 
                onClick={handleSimulate}
                disabled={progress >= 5}
                className="w-full bg-gray-900 text-white py-3.5 rounded-xl font-bold flex justify-center items-center gap-2 disabled:opacity-50 transition-all hover:bg-gray-800"
              >
                <Video className="w-4 h-4" />
                {progress >= 5 ? 'Streak Finished' : 'Simulate watching next video'}
              </button>

              {/* Nudge Simulation */}
              {progress === 4 && (
                <div className="animate-in slide-in-from-bottom-2 fade-in mt-2 p-4 bg-gradient-to-r from-seekho-orange/10 to-seekho-purple/10 border border-seekho-purple/20 rounded-xl flex gap-3 items-start">
                  <div className="w-6 h-6 rounded-full bg-seekho-purple text-white flex items-center justify-center shrink-0 mt-0.5">
                    <Bell className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="text-sm font-extrabold text-gray-900">Finish line in sight! 🏁</div>
                    <div className="text-xs text-gray-700 font-medium mt-1 leading-snug">
                      You're 1 video away from finishing your Instagram Growth Fundamentals streak. Let's get that content calendar!
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Strategic Callout */}
            <div className="mt-10 p-5 rounded-2xl bg-white border-2 border-transparent bg-clip-padding relative">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-seekho-orange to-seekho-purple -z-10 -m-[2px]"></div>
              <p className="text-center font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-seekho-orange to-seekho-purple text-lg leading-snug">
                "YouTube has an endless feed.<br/>Seekho has a finish line."
              </p>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}
