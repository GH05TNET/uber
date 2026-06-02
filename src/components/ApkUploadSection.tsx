import React from 'react';
import { Smartphone, Trash2, ShieldCheck, AlertCircle, RefreshCcw } from 'lucide-react';
import { ApkItem } from '../types';

interface ApkUploadProps {
  apks: ApkItem[];
  onUploadApks: (files: FileList) => void;
  onRemoveApk: (id: string) => void;
}

export default function ApkUploadSection({ apks, onUploadApks, onRemoveApk }: ApkUploadProps) {
  
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onUploadApks(e.dataTransfer.files);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onUploadApks(e.target.files);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200/90 p-6 shadow-xs space-y-6">
      {/* Target heading */}
      <div className="flex items-center gap-3 border-b border-gray-150 pb-4">
        <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-600">
          <Smartphone className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider font-sans">
            2. Android Application Targets (APKs)
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">Can be a single APK or directory containing multiple apps</p>
        </div>
      </div>

      {/* Upload zone */}
      <div 
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        className="relative group flex flex-col items-center justify-center border border-dashed border-gray-300 hover:border-emerald-500 bg-gray-50/30 hover:bg-emerald-50/10 rounded-2xl p-8 transition-all min-h-[160px] text-center"
      >
        <input 
          type="file" 
          multiple
          accept=".apk"
          onChange={handleFileChange}
          className="absolute inset-0 opacity-0 cursor-pointer"
          id="apk-targets-picker"
        />

        <div className="space-y-3 pointer-events-none z-10 mr-auto ml-auto">
          <div className="w-12 h-12 rounded-full bg-white border border-gray-200 flex items-center justify-center mx-auto group-hover:scale-115 transition-transform shadow-xs">
            <Smartphone className="w-6 h-6 text-gray-400 group-hover:text-emerald-500 transition-colors" />
          </div>
          <div>
            <p className="text-sm font-bold text-gray-700">
              Drag & Drop Your Unsigned APKs Here
            </p>
            <p className="text-xs text-gray-400 mt-1">
              Supports multiple uploads or folder simulation (*.apk)
            </p>
          </div>
          <button
            type="button"
            className="px-4 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 border border-emerald-150 text-emerald-600 text-xs font-bold tracking-wide transition-all mx-auto cursor-pointer"
          >
            Browse APK Files
          </button>
        </div>
      </div>

      {/* APK list */}
      {apks.length > 0 && (
        <div className="space-y-3 pt-2 animate-in fade-in duration-305">
          <div className="flex justify-between items-center px-1">
            <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider">
              Selected Targets ({apks.length})
            </span>
            <span className="text-[10px] text-gray-400 font-medium">Auto zipaligns before signing</span>
          </div>

          <div className="divide-y divide-gray-100 max-h-[220px] overflow-y-auto pr-1">
            {apks.map((apk) => (
              <div 
                key={apk.id}
                className="py-3 flex items-center justify-between gap-4 group"
                id={`apk-item-${apk.id}`}
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="p-2 bg-gray-50 border border-gray-150 rounded-lg text-gray-400 group-hover:text-emerald-655 transition-colors flex-shrink-0">
                    <Smartphone className="w-4 h-4" />
                  </div>
                  <div className="truncate">
                    <p className="text-xs font-bold text-gray-700 truncate font-mono">
                      {apk.name}
                    </p>
                    <p className="text-[10px] text-gray-400 font-medium">
                      {(apk.size / 1024 / 1024).toFixed(3)} MB
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {apk.status === 'processing' && (
                    <div className="flex items-center gap-2">
                      <div className="w-32 h-1.5 bg-gray-100 rounded-full overflow-hidden border border-gray-200">
                        <div 
                          className="h-full bg-emerald-600 rounded-full transition-all duration-300"
                          style={{ width: `${apk.progress}%` }}
                        />
                      </div>
                      <span className="text-[10px] text-gray-500 font-mono font-bold">{apk.progress}%</span>
                    </div>
                  )}

                  {apk.status === 'signed' && (
                    <span className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/60 px-2.5 py-1 rounded-full">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Signed & Verified
                    </span>
                  )}

                  {apk.status === 'error' && (
                    <span className="flex items-center gap-1.5 text-[10px] font-bold text-rose-700 bg-rose-50 border border-rose-200/60 px-2.5 py-1 rounded-full">
                      <AlertCircle className="w-3.5 h-3.5 text-rose-600" /> Sign Failed
                    </span>
                  )}

                  <button
                    onClick={() => onRemoveApk(apk.id)}
                    className="p-1.5 hover:bg-rose-50 rounded-lg text-gray-400 hover:text-rose-600 transition-all cursor-pointer"
                    title="Remove APK target"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
