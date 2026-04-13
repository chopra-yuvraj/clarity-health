// ═══════════════════════════════════════════════════════
// clArIty — Core Type Definitions
// Health Intelligence Platform — Data Contracts
// ═══════════════════════════════════════════════════════

export enum SeverityTier {
  LOW = 'Low',
  MODERATE = 'Moderate',
  HIGH = 'High',
  CRITICAL = 'Critical'
}

export interface FamilyMember {
  id: string;
  name: string;
  role: 'Self' | 'Parent' | 'Child' | 'Spouse' | 'Other';
  color: string;
}

export interface DrugProfile {
  name: string;
  purpose: string;
  sideEffects: string;
  warnings: string;
  rationale?: string;
  alternatives?: string;
}

export interface HealthMetric {
  category: string;
  score: number;
  status: 'Normal' | 'Elevated' | 'High' | 'Critical';
}

export interface GlossaryEntry {
  term: string;
  definition: string;
}

export interface DiagnosticReport {
  riskLevel: SeverityTier;
  urgency: string;
  summary: string;
  possibleConditions: string[];
  recommendations: string[];
  doctorSummary: string;
  disclaimer: string;
  // Pharmacology
  medications: DrugProfile[];
  interactions: string[];
  // Health Scoring
  riskScores: HealthMetric[];
  glossary: GlossaryEntry[];
  // Emergency Protocol
  emergencyInstructions?: string[];
  // Laboratory Insights
  labAnalysis?: string;
  labPredictions?: string[];
  suggestedFollowUpTests?: string[];
  followUpQuestions?: string[];
}

export interface AttachedMedia {
  mimeType: string;
  data: string;
  previewUrl?: string;
  name: string;
}

export interface MedicalInsight {
  name: string;
  overview: string;
  symptoms: string[];
  causes: string[];
  diagnosis: string;
  treatment: string[];
  prevention: string[];
}

export interface ArchiveEntry {
  id: string;
  profileId: string;
  date: string;
  preview: string;
  riskLevel: SeverityTier;
  data: DiagnosticReport;
}
