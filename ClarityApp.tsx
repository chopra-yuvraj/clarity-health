// ═══════════════════════════════════════════════════════
// clArIty — Main Application Shell
// Dark glassmorphism health intelligence platform
// ═══════════════════════════════════════════════════════

import React, { useState, useRef } from 'react';
import { runDiagnosticScan } from './engine/intelligenceEngine';
import { DiagnosticReport, AttachedMedia, ArchiveEntry, FamilyMember } from './core/definitions';
import DiagnosticPanel from './panels/DiagnosticPanel';
import AudioCapture from './widgets/AudioCapture';
import InsightsPanel from './panels/InsightsPanel';
import ArchivePanel from './panels/ArchivePanel';
import ClarityLogo from './widgets/ClarityLogo';
import { 
  Upload, 
  X, 
  Send,
  FileText,
  Stethoscope,
  BookOpen,
  History as HistoryIcon,
  Glasses,
  Users,
  ChevronDown,
  Sparkles
} from 'lucide-react';

// ── Family Member Presets ──
const FAMILY_MEMBERS: FamilyMember[] = [
  { id: 'p1', name: 'Me', role: 'Self', color: 'bg-cyan-500/20 text-cyan-300' },
  { id: 'p2', name: 'Mom', role: 'Parent', color: 'bg-rose-500/20 text-rose-300' },
  { id: 'p3', name: 'Dad', role: 'Parent', color: 'bg-blue-500/20 text-blue-300' },
  { id: 'p4', name: 'Child', role: 'Child', color: 'bg-amber-500/20 text-amber-300' }
];

const ARCHIVE_KEY = 'clarity_health_log';

// ── Section Configuration ──
type SectionKey = 'scan' | 'insights' | 'archive';

const SECTION_CONFIG: { key: SectionKey; label: string; icon: React.ReactNode }[] = [
  { key: 'scan', label: 'Scan', icon: <Stethoscope size={16} /> },
  { key: 'archive', label: 'Archive', icon: <HistoryIcon size={16} /> },
  { key: 'insights', label: 'Insights', icon: <BookOpen size={16} /> },
];

const ClarityApp: React.FC = () => {
  const [activeSection, setActiveSection] = useState<SectionKey>('scan');
  const [isAccessibilityMode, setIsAccessibilityMode] = useState(false);
  const [activeMember, setActiveMember] = useState<FamilyMember>(FAMILY_MEMBERS[0]);
  const [showMemberMenu, setShowMemberMenu] = useState(false);

  // ── Scan State ──
  const [symptomText, setSymptomText] = useState('');
  const [attachedMedia, setAttachedMedia] = useState<AttachedMedia[]>([]);
  const [voiceData, setVoiceData] = useState<string | undefined>(undefined);
  const [isProcessing, setIsProcessing] = useState(false);
  const [diagnosticResult, setDiagnosticResult] = useState<DiagnosticReport | null>(null);
  const [scanError, setScanError] = useState<string | null>(null);

  const mediaInputRef = useRef<HTMLInputElement>(null);

  // ── Media Attachment Handler ──
  // Uses Promise.all instead of forEach for cleaner async file processing
  const processMediaAttachment = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = event.target.files;
    if (!selectedFiles) return;

    const fileProcessingTasks = [...selectedFiles].map((file: File) =>
      new Promise<AttachedMedia>((resolve) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          const fullDataUrl = reader.result as string;
          const rawBase64 = fullDataUrl.split(',')[1];
          resolve({
            mimeType: file.type,
            data: rawBase64,
            name: file.name,
            previewUrl: fullDataUrl
          });
        };
        reader.readAsDataURL(file);
      })
    );

    Promise.all(fileProcessingTasks).then(newMedia => {
      setAttachedMedia(prev => [...prev, ...newMedia]);
    });

    // Allow re-selecting the same file
    if (mediaInputRef.current) mediaInputRef.current.value = '';
  };

  // ── Remove single attachment ──
  const detachMedia = (targetIndex: number) => {
    setAttachedMedia(prev => prev.filter((_, idx) => idx !== targetIndex));
  };

  // ── Persist scan result to localStorage archive ──
  const persistToArchive = (report: DiagnosticReport) => {
    const newEntry: ArchiveEntry = {
      id: Date.now().toString(),
      profileId: activeMember.id,
      date: new Date().toISOString(),
      preview: report.summary.substring(0, 60) + "...",
      riskLevel: report.riskLevel,
      data: report
    };
    
    const existing = localStorage.getItem(ARCHIVE_KEY);
    const archive = existing ? JSON.parse(existing) : [];
    archive.push(newEntry);
    localStorage.setItem(ARCHIVE_KEY, JSON.stringify(archive));
  };

  // ── Execute Diagnostic Scan ──
  const executeScan = async () => {
    if (!symptomText && attachedMedia.length === 0 && !voiceData) {
      setScanError("Please provide symptoms, an image, or a voice note.");
      return;
    }

    setIsProcessing(true);
    setScanError(null);
    setDiagnosticResult(null);

    try {
      const report = await runDiagnosticScan(symptomText, attachedMedia, voiceData);
      setDiagnosticResult(report);
      persistToArchive(report);
    } catch (err: any) {
      console.error(err);
      setScanError(err.message || "Something went wrong during analysis. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  // ── Follow-up question handler ──
  const handleFollowUpSelect = (question: string) => {
    setDiagnosticResult(null);
    setSymptomText(question);
  };

  // ── Reset all scan state ──
  const resetScanState = () => {
    setDiagnosticResult(null);
    setSymptomText('');
    setAttachedMedia([]);
    setVoiceData(undefined);
    setScanError(null);
  };

  // ── Load a past scan from archive ──
  const loadArchiveEntry = (entry: ArchiveEntry) => {
    setDiagnosticResult(entry.data);
    setActiveSection('scan');
  };

  // ══════════════════════════════════════════════════
  // RENDER
  // ══════════════════════════════════════════════════

  return (
    <div className={`min-h-screen flex flex-col clarity-bg text-slate-200 font-sans transition-all ${isAccessibilityMode ? 'text-lg' : ''}`}>
      
      {/* ── Ambient Background Orbs ── */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-cyan-500/[0.03] rounded-full blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-violet-500/[0.04] rounded-full blur-[120px]" />
      </div>

      {/* ══════ HEADER ══════ */}
      <header className="sticky top-0 z-50 glass-header">
        <div className="max-w-5xl mx-auto px-4">
          <div className="h-16 flex items-center justify-between">

            {/* Brand */}
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => { setActiveSection('scan'); resetScanState(); }}>
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-violet-500 flex items-center justify-center shadow-lg shadow-cyan-500/20">
                <Sparkles size={16} className="text-white" />
              </div>
              <div className="hidden sm:block">
                <ClarityLogo size="sm" />
              </div>
            </div>

            {/* Section Tabs */}
            <div className="flex bg-white/[0.04] p-1 rounded-xl border border-white/[0.06] mx-2">
              {SECTION_CONFIG.map(section => (
                <button
                  key={section.key}
                  onClick={() => setActiveSection(section.key)}
                  className={`flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-lg font-medium transition-all whitespace-nowrap ${
                    activeSection === section.key 
                      ? 'bg-white/10 text-cyan-400 shadow-sm shadow-cyan-500/10' 
                      : 'text-slate-500 hover:text-slate-300'
                  } ${isAccessibilityMode ? 'text-base' : 'text-sm'}`}
                >
                  {section.icon}
                  <span className="hidden sm:inline">{section.label}</span>
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
               {/* Family Member Switcher */}
               <div className="relative">
                 <button 
                   onClick={() => setShowMemberMenu(!showMemberMenu)}
                   className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all border border-white/10 hover:border-white/20 ${activeMember.color} ${isAccessibilityMode ? 'text-base' : 'text-sm'}`}
                 >
                   <Users size={16} />
                   <span className="font-semibold">{activeMember.name}</span>
                   <ChevronDown size={14} />
                 </button>

                 {showMemberMenu && (
                   <div className="absolute right-0 top-full mt-2 w-48 glass-card rounded-xl overflow-hidden z-50 animate-fade-in">
                     <div className="p-2">
                       <p className="text-[10px] font-semibold text-slate-500 px-2 py-1 uppercase tracking-widest">Select Profile</p>
                       {FAMILY_MEMBERS.map(member => (
                         <button
                           key={member.id}
                           onClick={() => {
                             setActiveMember(member);
                             setShowMemberMenu(false);
                           }}
                           className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-between ${
                             activeMember.id === member.id ? 'bg-white/10 text-slate-200' : 'text-slate-500 hover:bg-white/5 hover:text-slate-300'
                           }`}
                         >
                           {member.name}
                           {activeMember.id === member.id && <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />}
                         </button>
                       ))}
                     </div>
                   </div>
                 )}
               </div>

               {/* Accessibility Mode Toggle */}
               <button
                 onClick={() => setIsAccessibilityMode(!isAccessibilityMode)}
                 className={`hidden sm:flex flex-col items-center justify-center p-2 rounded-lg transition-colors ${isAccessibilityMode ? 'bg-violet-500/20 text-violet-400' : 'text-slate-600 hover:bg-white/5 hover:text-slate-400'}`}
                 title="Toggle Accessibility Mode (Larger Text)"
               >
                 <Glasses size={20} />
               </button>
            </div>
          </div>
        </div>
      </header>

      {/* ══════ MAIN CONTENT ══════ */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 py-8 relative z-10">
        
        {activeSection === 'insights' && <InsightsPanel />}
        
        {activeSection === 'archive' && (
           <ArchivePanel 
             onEntrySelect={loadArchiveEntry} 
             activeMemberId={activeMember.id}
           />
        )}

        {activeSection === 'scan' && (
          <>
            {/* Welcome / Empty State */}
            {!diagnosticResult && !isProcessing && (
              <div className="text-center mb-10 space-y-3 animate-fade-in">
                <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium mb-2 border border-white/10 ${activeMember.color}`}>
                  <Users size={12} /> Analyzing for: {activeMember.name}
                </div>
                <h2 className={`font-extrabold bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent ${isAccessibilityMode ? 'text-4xl' : 'text-3xl md:text-4xl'}`}>
                  AI Health Intelligence
                </h2>
                <p className={`text-slate-500 max-w-lg mx-auto ${isAccessibilityMode ? 'text-xl' : 'text-lg'}`}>
                  Upload prescriptions, lab reports, or describe your symptoms. 
                  Get instant clarity on your health concerns.
                </p>
              </div>
            )}

            {/* ── Input Panel ── */}
            {!diagnosticResult && !isProcessing && (
              <div className="glass-card overflow-hidden animate-fade-in">
                <div className={`space-y-6 ${isAccessibilityMode ? 'p-8' : 'p-6'}`}>
                  
                  {/* Symptom Text Input */}
                  <div>
                    <label className={`block font-medium text-slate-400 mb-2 ${isAccessibilityMode ? 'text-lg' : 'text-sm'}`}>
                      Describe symptoms or ask a question
                    </label>
                    <div className="relative">
                      <textarea
                        value={symptomText}
                        onChange={(e) => setSymptomText(e.target.value)}
                        placeholder="e.g., I have a persistent headache and mild fever..."
                        className={`w-full p-4 rounded-xl glass-input text-slate-200 placeholder:text-slate-600 resize-none transition-all ${isAccessibilityMode ? 'h-40 text-lg' : 'h-32'}`}
                      />
                      <span className="absolute bottom-3 right-3 text-[10px] text-slate-600 tabular-nums">
                        {symptomText.length} chars
                      </span>
                    </div>
                  </div>

                  {/* Media Controls Row */}
                  <div className="flex flex-wrap items-center gap-4">
                    <input
                      type="file"
                      multiple
                      ref={mediaInputRef}
                      onChange={processMediaAttachment}
                      accept="image/*,application/pdf"
                      className="hidden"
                    />
                    <button
                      onClick={() => mediaInputRef.current?.click()}
                      className={`flex items-center gap-2 glass-button rounded-full font-medium ${isAccessibilityMode ? 'px-6 py-3 text-lg' : 'px-4 py-2 text-sm'}`}
                    >
                      <Upload size={isAccessibilityMode ? 24 : 18} />
                      Upload Reports/Images
                    </button>

                    <AudioCapture 
                      onAudioRecorded={setVoiceData} 
                      onClear={() => setVoiceData(undefined)}
                    />
                  </div>

                  {/* Attachment Previews */}
                  {attachedMedia.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 pt-2">
                      {attachedMedia.map((media, index) => (
                        <div key={index} className="relative group rounded-lg overflow-hidden border border-white/10 bg-white/[0.02] aspect-square flex flex-col items-center justify-center">
                          {media.mimeType.startsWith('image') ? (
                            <img src={media.previewUrl} alt="preview" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                          ) : (
                            <div className="text-slate-500 flex flex-col items-center p-2 text-center">
                              <FileText size={32} />
                              <span className="text-xs mt-2 break-all line-clamp-2">{media.name}</span>
                            </div>
                          )}
                          <button
                            onClick={() => detachMedia(index)}
                            className="absolute top-1 right-1 bg-black/60 hover:bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <X size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Scan Error */}
                  {scanError && (
                    <div className="p-4 bg-red-500/10 text-red-400 rounded-lg text-sm flex items-center gap-2 border border-red-500/20 animate-fade-in">
                      <X size={16} /> {scanError}
                    </div>
                  )}

                  {/* Execute Scan Button */}
                  <button
                    onClick={executeScan}
                    disabled={(!symptomText && attachedMedia.length === 0 && !voiceData)}
                    className={`w-full bg-gradient-to-r from-cyan-600 to-violet-600 hover:from-cyan-500 hover:to-violet-500 disabled:opacity-30 disabled:cursor-not-allowed text-white rounded-xl font-bold shadow-lg shadow-cyan-500/10 transition-all flex items-center justify-center gap-2 ${isAccessibilityMode ? 'py-6 text-2xl' : 'py-4 text-lg'}`}
                  >
                    Run Diagnostic Scan <Send size={isAccessibilityMode ? 28 : 20} />
                  </button>
                </div>
                
                <div className="bg-white/[0.02] px-6 py-4 border-t border-white/5 text-center text-xs text-slate-600">
                  Files are processed securely using Google Gemini. Not stored on any server.
                </div>
              </div>
            )}

            {/* ── Processing State ── */}
            {isProcessing && (
              <div className="flex flex-col items-center justify-center py-20 space-y-6 animate-fade-in">
                <div className="relative">
                  <div className="w-16 h-16 border-2 border-cyan-500/20 border-t-cyan-400 rounded-full animate-spin"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Sparkles className="text-cyan-400 animate-pulse" size={24} />
                  </div>
                </div>
                <div className="text-center space-y-2">
                  <h3 className={`font-semibold text-slate-200 ${isAccessibilityMode ? 'text-2xl' : 'text-xl'}`}>Analyzing health data...</h3>
                  <p className={`text-slate-500 ${isAccessibilityMode ? 'text-lg' : ''}`}>Processing symptoms, images, and clinical context</p>
                </div>
              </div>
            )}

            {/* ── Results ── */}
            {diagnosticResult && (
              <div className="space-y-6 animate-fade-in">
                <button 
                  onClick={resetScanState} 
                  className={`text-slate-500 hover:text-cyan-400 flex items-center gap-1 mb-4 transition-colors ${isAccessibilityMode ? 'text-lg' : 'text-sm'}`}
                >
                  ← New Scan
                </button>
                <DiagnosticPanel 
                  report={diagnosticResult} 
                  isAccessibilityMode={isAccessibilityMode} 
                  onFollowUpSelect={handleFollowUpSelect}
                />
              </div>
            )}
          </>
        )}
      </main>

      {/* ══════ FOOTER ══════ */}
      <footer className="py-6 text-center text-slate-600 text-sm border-t border-white/5 bg-white/[0.01] relative z-10">
        <p>&copy; {new Date().getFullYear()} clArIty. Powered by Google Gemini 3 Pro.</p>
        <p className="mt-1 text-xs text-slate-700">Not a substitute for professional medical advice.</p>
      </footer>

    </div>
  );
};

export default ClarityApp;
