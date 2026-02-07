import React, { useState, useCallback } from 'react';
import { X, Upload, FileText, Loader2, CheckCircle2, BrainCircuit } from 'lucide-react';

const UploadModal = ({ isOpen, onClose }) => {
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [analysisComplete, setAnalysisComplete] = useState(false);

  // Simulate AI Processing
  const handleFileUpload = () => {
    setIsUploading(true);
    let currentProgress = 0;
    
    const interval = setInterval(() => {
      currentProgress += 10;
      setProgress(currentProgress);
      
      if (currentProgress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setIsUploading(false);
          setAnalysisComplete(true);
        }, 800);
      }
    }, 200);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        
        {/* Modal Header */}
        <div className="flex justify-between items-center p-6 border-b">
          <h3 className="text-xl font-bold text-slate-800">Scan New Receipt</h3>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X size={20} className="text-slate-500" />
          </button>
        </div>

        <div className="p-8">
          {!isUploading && !analysisComplete ? (
            <div 
              onClick={handleFileUpload}
              className="border-2 border-dashed border-slate-200 rounded-2xl p-10 flex flex-col items-center justify-center gap-4 hover:border-blue-400 hover:bg-blue-50/30 transition-all cursor-pointer group"
            >
              <div className="p-4 bg-blue-50 text-blue-600 rounded-full group-hover:scale-110 transition-transform">
                <Upload size={32} />
              </div>
              <div className="text-center">
                <p className="font-bold text-slate-700">Click or drag receipt here</p>
                <p className="text-sm text-slate-500 mt-1">Supports PDF, JPG, PNG (Max 10MB)</p>
              </div>
            </div>
          ) : isUploading ? (
            <div className="flex flex-col items-center py-10">
              <div className="relative flex items-center justify-center">
                <Loader2 size={64} className="text-blue-600 animate-spin" />
                <BrainCircuit className="absolute text-blue-400" size={24} />
              </div>
              <h4 className="mt-6 font-bold text-slate-800 text-lg">AI is analyzing receipt...</h4>
              <p className="text-slate-500 text-sm">Extracting merchant, tax, and line items</p>
              
              <div className="w-full bg-slate-100 h-2 rounded-full mt-8 overflow-hidden">
                <div 
                  className="h-full bg-blue-600 transition-all duration-300"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
          ) : (
            <div className="text-center py-6 animate-in slide-in-from-bottom-4">
              <div className="flex justify-center mb-4">
                <div className="bg-emerald-100 text-emerald-600 p-4 rounded-full">
                  <CheckCircle2 size={48} />
                </div>
              </div>
              <h4 className="font-bold text-slate-800 text-xl">Analysis Successful!</h4>
              <div className="mt-6 bg-slate-50 rounded-2xl p-4 text-left border border-slate-100">
                <div className="flex justify-between py-2 border-b border-slate-200/50">
                  <span className="text-sm text-slate-500">Merchant</span>
                  <span className="text-sm font-bold text-slate-800">Apple Store Rundle</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-200/50">
                  <span className="text-sm text-slate-500">Category</span>
                  <span className="text-sm font-bold text-blue-600 italic underline">Hardware (AI Suggested)</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-sm text-slate-500">Total Amount</span>
                  <span className="text-sm font-bold text-slate-800">$1,299.00</span>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="w-full mt-8 bg-slate-900 text-white font-bold py-3 rounded-xl hover:bg-slate-800 transition-all shadow-lg"
              >
                Confirm & Add to Ledger
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UploadModal;