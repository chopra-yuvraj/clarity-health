// ═══════════════════════════════════════════════════════
// clArIty — Audio Capture Widget
// Microphone recording with capture/stop/discard states
// ═══════════════════════════════════════════════════════

import React, { useState, useRef } from 'react';
import { Mic, Square } from 'lucide-react';

interface AudioCaptureProps {
  onAudioRecorded: (base64Audio: string) => void;
  onClear: () => void;
}

const AudioCapture: React.FC<AudioCaptureProps> = ({ onAudioRecorded, onClear }) => {
  const [isCapturing, setIsCapturing] = useState(false);
  const [hasCapturedAudio, setHasCapturedAudio] = useState(false);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const beginCapture = async () => {
    try {
      const audioStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(audioStream);
      recorderRef.current = recorder;
      audioChunksRef.current = [];

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        const fileReader = new FileReader();
        fileReader.readAsDataURL(audioBlob);
        fileReader.onloadend = () => {
          const base64Full = fileReader.result as string;
          const base64Content = base64Full.split(',')[1];
          onAudioRecorded(base64Content);
          setHasCapturedAudio(true);
        };
        // Release microphone hardware
        audioStream.getTracks().forEach(track => track.stop());
      };

      recorder.start();
      setIsCapturing(true);
    } catch (err) {
      console.error("Microphone access error:", err);
      alert("Could not access microphone. Please check permissions.");
    }
  };

  const endCapture = () => {
    if (recorderRef.current && isCapturing) {
      recorderRef.current.stop();
      setIsCapturing(false);
    }
  };

  const discardRecording = () => {
    setHasCapturedAudio(false);
    onClear();
  };

  return (
    <div className="flex items-center gap-2">
      {!isCapturing && !hasCapturedAudio && (
        <button
          onClick={beginCapture}
          className="flex items-center gap-2 px-4 py-2 glass-button rounded-full text-sm font-medium"
        >
          <Mic size={18} />
          Voice Note
        </button>
      )}

      {isCapturing && (
        <button
          onClick={endCapture}
          className="flex items-center gap-2 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30 rounded-full transition-colors text-sm font-medium animate-pulse"
        >
          <Square size={18} fill="currentColor" />
          Stop Recording
        </button>
      )}

      {hasCapturedAudio && (
        <div className="flex items-center gap-2 bg-emerald-500/10 px-4 py-2 rounded-full border border-emerald-500/20">
          <span className="text-emerald-400 text-sm font-medium flex items-center gap-1.5">
            <Mic size={14} /> Voice Attached
          </span>
          <button 
            onClick={discardRecording}
            className="text-slate-500 hover:text-red-400 ml-1 transition-colors"
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
};

export default AudioCapture;
