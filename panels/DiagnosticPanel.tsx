// ═══════════════════════════════════════════════════════
// clArIty — Diagnostic Panel
// Renders full analysis results in dark glassmorphism cards
// ═══════════════════════════════════════════════════════

import React from 'react';
import { DiagnosticReport, SeverityTier } from '../core/definitions';
import { SEVERITY_BADGE_CLASSES } from '../core/config';
import GlassCard from '../widgets/GlassCard';
import { 
  AlertTriangle, 
  Activity, 
  Stethoscope, 
  FileText, 
  ClipboardList, 
  Clock,
  Pill,
  Book,
  BarChart2,
  Phone,
  Siren,
  Microscope,
  HelpCircle,
  Download,
  Printer,
  TrendingUp,
  FlaskConical
} from 'lucide-react';

interface DiagnosticPanelProps {
  report: DiagnosticReport;
  isAccessibilityMode?: boolean;
  onFollowUpSelect?: (question: string) => void;
}

// Score-to-color lookup via threshold table
const METRIC_COLOR_THRESHOLDS = [
  { max: 40, color: 'bg-emerald-500' },
  { max: 70, color: 'bg-amber-500' },
  { max: Infinity, color: 'bg-red-500' }
];

const computeMetricColor = (score: number): string =>
  METRIC_COLOR_THRESHOLDS.find(t => score < t.max)?.color ?? 'bg-red-500';

// Compiles the diagnostic report into a downloadable text format
const compileTextReport = (report: DiagnosticReport): string => {
  const sections = [
    `clArIty — AI HEALTH INTELLIGENCE REPORT`,
    `Date: ${new Date().toLocaleString()}`,
    `${'─'.repeat(48)}`,
    ``,
    `SEVERITY: ${report.riskLevel}`,
    `URGENCY: ${report.urgency}`,
    ``,
    `SUMMARY`,
    report.summary,
    ``,
    `POSSIBLE CONDITIONS`,
    ...report.possibleConditions.map(c => `  • ${c}`),
    ``,
    `RECOMMENDATIONS`,
    ...report.recommendations.map(r => `  • ${r}`),
  ];

  if (report.labAnalysis) {
    sections.push(``, `LAB REPORT ANALYSIS`, report.labAnalysis);
  }

  if (report.medications?.length > 0) {
    sections.push(
      ``, 
      `MEDICATIONS`, 
      ...report.medications.map(m => `  • ${m.name}: ${m.purpose}`)
    );
  }

  sections.push(
    ``,
    `${'─'.repeat(48)}`,
    `CLINICAL SUMMARY (SBAR)`,
    report.doctorSummary,
    `${'─'.repeat(48)}`,
    ``,
    `DISCLAIMER`,
    report.disclaimer
  );

  return sections.join('\n');
};

const DiagnosticPanel: React.FC<DiagnosticPanelProps> = ({ 
  report, 
  isAccessibilityMode = false, 
  onFollowUpSelect 
}) => {
  const severityClass = SEVERITY_BADGE_CLASSES[report.riskLevel] || 'bg-slate-500/20 text-slate-300';
  const isCriticalSeverity = report.riskLevel === SeverityTier.CRITICAL;

  const downloadReport = () => {
    const content = compileTextReport(report);
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `clArIty_Report_${new Date().toISOString().slice(0, 10)}.txt`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      
      {/* ═══ CRITICAL EMERGENCY OVERLAY ═══ */}
      {isCriticalSeverity && (
        <div className="relative overflow-hidden rounded-2xl border-2 border-red-500/60 p-6 sm:p-8 shadow-2xl shadow-red-500/10">
          <div className="absolute inset-0 bg-gradient-to-br from-red-900/40 to-red-950/60 backdrop-blur-xl" />
          <div className="relative z-10">
            <div className="flex items-center gap-4 text-red-400 mb-6">
              <Siren className="w-12 h-12 animate-bounce" />
              <div>
                <h2 className="text-3xl font-extrabold uppercase tracking-wider text-red-300">Emergency Alert</h2>
                <p className="text-red-400/80 font-bold text-lg">Potential Medical Emergency Detected</p>
              </div>
            </div>
            <div className="glass-card border-l-4 border-l-red-500 p-6 mb-6">
              <h3 className="font-bold text-xl mb-4 text-white">Immediate Actions Required:</h3>
              <ul className="space-y-3">
                {report.emergencyInstructions && report.emergencyInstructions.length > 0 ? (
                  report.emergencyInstructions.map((instruction, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-xl font-medium text-slate-200">
                       <span className="flex items-center justify-center w-8 h-8 rounded-full bg-red-500/20 text-red-400 font-bold shrink-0">
                         {idx + 1}
                       </span>
                       {instruction}
                    </li>
                  ))
                ) : (
                  <li className="text-lg text-slate-300">Please seek professional medical help immediately.</li>
                )}
              </ul>
            </div>
            <button className="w-full bg-red-600 hover:bg-red-500 text-white font-bold text-2xl py-4 rounded-xl shadow-lg shadow-red-500/20 flex items-center justify-center gap-3 transition-all active:scale-[0.98]">
              <Phone className="w-8 h-8" />
              Call Emergency Services (Simulation)
            </button>
          </div>
        </div>
      )}

      {/* ═══ SEVERITY & URGENCY BANNER ═══ */}
      <div className={`rounded-xl border ${severityClass} p-5 flex flex-col sm:flex-row items-center justify-between gap-4 backdrop-blur-sm`}>
         <div className="flex items-center gap-4">
            <AlertTriangle className={`w-8 h-8 ${isAccessibilityMode ? 'w-10 h-10' : ''}`} />
            <div>
              <h2 className={`font-extrabold uppercase tracking-wide ${isAccessibilityMode ? 'text-2xl' : 'text-xl'}`}>
                Severity: {report.riskLevel}
              </h2>
              <p className={`opacity-70 ${isAccessibilityMode ? 'text-lg' : 'text-sm'}`}>Triage Assessment</p>
            </div>
         </div>
         <div className="flex items-center gap-3 bg-white/5 px-5 py-3 rounded-xl border border-white/10">
            <Clock className={`w-6 h-6 ${isAccessibilityMode ? 'w-8 h-8' : ''}`} />
            <div className="text-right">
               <p className="text-[10px] font-bold uppercase opacity-50 tracking-widest">Urgency</p>
               <p className={`font-bold ${isAccessibilityMode ? 'text-xl' : 'text-lg'}`}>{report.urgency}</p>
            </div>
         </div>
      </div>

      {/* ═══ BENTO GRID LAYOUT ═══ */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

        {/* Summary */}
        <GlassCard title="Summary" icon={<Activity size={18} />} accentColor="cyan" className="md:col-span-2 lg:col-span-2" isAccessibilityMode={isAccessibilityMode}>
          <p className="text-slate-300 leading-relaxed whitespace-pre-wrap">{report.summary}</p>
        </GlassCard>

        {/* Health Metrics Dashboard */}
        {report.riskScores && report.riskScores.length > 0 && (
          <GlassCard title="Health Metrics" icon={<BarChart2 size={18} />} accentColor="violet" isAccessibilityMode={isAccessibilityMode}>
            <div className="space-y-4">
              {report.riskScores.map((metric, idx) => (
                <div key={idx}>
                  <div className="flex justify-between mb-1.5">
                    <span className="font-medium text-slate-400">{metric.category}</span>
                    <span className={`font-bold ${metric.score > 70 ? 'text-red-400' : 'text-slate-300'}`}>
                      {metric.status}
                    </span>
                  </div>
                  <div className={`w-full bg-white/5 rounded-full overflow-hidden ${isAccessibilityMode ? 'h-3' : 'h-1.5'}`}>
                    <div 
                      className={`h-full rounded-full transition-all duration-700 ${computeMetricColor(metric.score)}`} 
                      style={{ width: `${metric.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        )}

        {/* Lab Interpretation & Trends */}
        {(report.labAnalysis || (report.labPredictions && report.labPredictions.length > 0)) && (
          <GlassCard title="Lab Interpretation & Trends" icon={<Microscope size={18} />} accentColor="blue" className="md:col-span-2 lg:col-span-3" isAccessibilityMode={isAccessibilityMode}>
            {report.labAnalysis && (
              <div className="bg-blue-500/5 p-4 rounded-lg border border-blue-500/10 text-slate-300 leading-relaxed mb-4">
                <h4 className="font-bold text-xs mb-2 text-blue-400 uppercase tracking-wider">Analysis</h4>
                {report.labAnalysis}
              </div>
            )}
            
            {report.labPredictions && report.labPredictions.length > 0 && (
              <div className="mt-4">
                <h4 className="flex items-center gap-2 font-bold text-xs mb-2 text-violet-400 uppercase tracking-wider">
                  <TrendingUp size={14} /> Predicted Trends
                </h4>
                <ul className="space-y-1.5 text-slate-400">
                  {report.labPredictions.map((prediction, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-violet-500 mt-0.5">•</span> {prediction}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {report.suggestedFollowUpTests && report.suggestedFollowUpTests.length > 0 && (
              <div className="mt-4 pt-4 border-t border-white/5">
                <h4 className="flex items-center gap-2 font-bold text-xs mb-3 text-indigo-400 uppercase tracking-wider">
                  <FlaskConical size={14} /> Recommended Follow-up Tests
                </h4>
                <div className="flex flex-wrap gap-2">
                  {report.suggestedFollowUpTests.map((test, i) => (
                    <span key={i} className="px-3 py-1 bg-indigo-500/10 text-indigo-300 rounded-full text-xs font-medium border border-indigo-500/20">
                      {test}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </GlassCard>
        )}

        {/* Possible Conditions */}
        <GlassCard title="Possible Conditions" icon={<Stethoscope size={18} />} accentColor="indigo" isAccessibilityMode={isAccessibilityMode}>
          <ul className="space-y-2.5">
            {report.possibleConditions.map((condition, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-slate-300 font-medium">
                <span className="block w-1.5 h-1.5 mt-2 rounded-full bg-indigo-400 shrink-0" />
                {condition}
              </li>
            ))}
          </ul>
        </GlassCard>

        {/* Medication Info */}
        {(report.medications?.length > 0 || report.interactions?.length > 0) && (
          <GlassCard title="Medication Info" icon={<Pill size={18} />} accentColor="purple" className="lg:col-span-2" isAccessibilityMode={isAccessibilityMode}>
            {report.interactions.length > 0 && (
              <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-300 text-sm">
                <strong className="block mb-1 flex items-center gap-2"><AlertTriangle size={14}/> Interaction Warnings:</strong>
                <ul className="list-disc pl-5 space-y-1">
                  {report.interactions.map((warning, i) => <li key={i}>{warning}</li>)}
                </ul>
              </div>
            )}
            <div className="space-y-3">
              {report.medications.map((drug, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-purple-500/5 border border-purple-500/10">
                  <div className="flex justify-between items-start mb-1">
                    <p className="font-bold text-purple-300">{drug.name}</p>
                    <span className="text-[10px] bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded-full">{drug.purpose}</span>
                  </div>
                  {drug.rationale && (
                    <p className="text-xs text-slate-500 mt-1">
                      <span className="font-semibold text-slate-400">Why prescribed:</span> {drug.rationale}
                    </p>
                  )}
                  {drug.alternatives && (
                    <p className="text-xs text-slate-600 mt-1 italic">
                      Alternatives: {drug.alternatives}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </GlassCard>
        )}

        {/* Next Steps */}
        <GlassCard title="Next Steps" icon={<ClipboardList size={18} />} accentColor="emerald" className="md:col-span-2" isAccessibilityMode={isAccessibilityMode}>
          <ul className="space-y-3">
            {report.recommendations.map((step, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-slate-300">
                <div className="flex items-center justify-center w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold shrink-0 mt-0.5">
                  {idx + 1}
                </div>
                {step}
              </li>
            ))}
          </ul>
        </GlassCard>

        {/* Follow-up Questions */}
        {report.followUpQuestions && report.followUpQuestions.length > 0 && (
          <GlassCard title="Follow-up Questions" icon={<HelpCircle size={18} />} accentColor="orange" isAccessibilityMode={isAccessibilityMode}>
            <p className="text-[11px] text-slate-600 mb-3 uppercase tracking-wider">Tap to ask:</p>
            <div className="flex flex-col gap-2">
              {report.followUpQuestions.map((question, idx) => (
                <button 
                  key={idx}
                  onClick={() => onFollowUpSelect && onFollowUpSelect(question)}
                  className="text-left text-sm p-3 bg-orange-500/5 hover:bg-orange-500/10 text-orange-300/80 rounded-lg border border-orange-500/10 hover:border-orange-500/20 transition-all"
                >
                  {question}
                </button>
              ))}
            </div>
          </GlassCard>
        )}

        {/* Clinical Summary */}
        <GlassCard title="Clinical Summary" icon={<FileText size={18} />} accentColor="blue" className="md:col-span-2 lg:col-span-3" isAccessibilityMode={isAccessibilityMode}>
          <div className="flex justify-between items-center mb-4">
            <p className="text-slate-600 text-xs">Technical SBAR format for clinical handover.</p>
            <div className="flex gap-2">
              <button 
                onClick={() => window.print()}
                className="flex items-center gap-1.5 px-3 py-1.5 glass-button rounded-lg text-xs font-bold"
              >
                <Printer size={14} /> Print
              </button>
              <button 
                onClick={downloadReport}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-lg text-xs font-bold transition-colors"
              >
                <Download size={14} /> Export
              </button>
            </div>
          </div>
          <div className="bg-white/[0.02] border border-white/5 p-4 rounded-lg font-mono text-xs md:text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">
            {report.doctorSummary}
          </div>
        </GlassCard>

      </div>

      {/* ═══ GLOSSARY ═══ */}
      {report.glossary && report.glossary.length > 0 && (
        <div className="glass-card p-6 mt-6">
          <div className="flex items-center gap-2 mb-4 text-blue-400">
            <Book className="w-5 h-5" />
            <h3 className="font-bold text-sm">Medical Terms Explained</h3>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {report.glossary.map((entry, idx) => (
              <div key={idx} className="text-sm">
                <span className="font-bold text-slate-300">{entry.term}:</span>{' '}
                <span className="text-slate-500">{entry.definition}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ═══ DISCLAIMER ═══ */}
      <div className="text-xs text-slate-600 text-center px-4 pt-4">
        <p className="font-semibold mb-1 text-slate-500">DISCLAIMER</p>
        <p>{report.disclaimer}</p>
      </div>
    </div>
  );
};

export default DiagnosticPanel;
