import React from 'react';
import { X, HelpCircle, Key, FileCode, CheckCircle, Smartphone } from 'lucide-react';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function HelpModal({ isOpen, onClose }: HelpModalProps) {
  if (!isOpen) return null;

  const cliOptions = [
    {
      arg: "-a, --apks <file/folder>",
      desc: "Source APK to sign. Can be a single APK or a directory containing multiple APKs. Mix of directories and files can be specified separated by spaces.",
      icon: <Smartphone className="w-5 h-5 text-indigo-400" />
    },
    {
      arg: "--allowResign",
      desc: "Directs the tool to overwrite existing signatures on already signed APKs, replacing them with your new certificate without throwing an error.",
      icon: <Key className="w-5 h-5 text-cyan-400" />
    },
    {
      arg: "--ks <keystore>",
      desc: "Path to your custom release Keystore (.jks, .keystore). If left blank, Uber APK Signer uses its embedded Android debug certificate.",
      icon: <FileCode className="w-5 h-5 text-emerald-400" />
    },
    {
      arg: "--ksAlias <alias>",
      desc: "The keystore key alias name. Set this parameter corresponding to the key alias within your custom keystore.",
      icon: <CheckCircle className="w-5 h-5 text-amber-400" />
    },
    {
      arg: "--ksPass & --ksKeyPass",
      desc: "Store and Key passwords required to decrypt the keystore keys. If not provided via arguments, the tool prompts dynamically.",
      icon: <Key className="w-5 h-5 text-violet-400" />
    },
    {
      arg: "--skipZipAlign",
      desc: "Skips aligning files at 4-byte boundaries. Zipalign is crucial for Android memory optimization, skip only if debugging.",
      icon: <X className="w-5 h-5 text-rose-400" />
    },
    {
      arg: "--onlyVerify (-y)",
      desc: "Skips active alignment and signing entirely. Simply inspects the APK and verifies the alignment and signatures match properly.",
      icon: <HelpCircle className="w-5 h-5 text-blue-400" />
    },
    {
      arg: "--verifySha256",
      desc: "Specifies a SHA-256 hash or hex string. Ensures compiled APK signatures match this hash value during the verification stage.",
      icon: <CheckCircle className="w-5 h-5 text-purple-400" />
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div 
        className="relative bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200"
        id="help-modal-container"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-800 bg-slate-950/50">
          <div className="flex items-center gap-3">
            <HelpCircle className="w-6 h-6 text-indigo-400" />
            <h3 className="text-xl font-bold text-slate-100 font-sans tracking-tight">
              Uber APK Signer CLI Manual
            </h3>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-slate-100 transition-colors"
            id="modal-close-btn"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 max-h-[60vh] overflow-y-auto space-y-4">
          <p className="text-sm text-slate-300">
            Uber APK Signer is a robust utility that simplifies zipaligning and signing Android application packages (APKs) with either standard debug certificates or production release keystores.
          </p>

          <div className="grid gap-3 pt-2">
            {cliOptions.map((opt, i) => (
              <div 
                key={i} 
                className="flex gap-4 p-4 rounded-xl border border-slate-800/60 bg-slate-900 hover:border-slate-700/60 transition-all"
                id={`help-option-${i}`}
              >
                <div className="mt-0.5">{opt.icon}</div>
                <div>
                  <h4 className="font-mono text-sm font-semibold text-indigo-300 select-all">
                    {opt.arg}
                  </h4>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    {opt.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-950/50 border-t border-slate-800 flex justify-end">
          <button 
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-sm font-medium text-white transition-all shadow-md active:scale-[0.98]"
            id="modal-understand-btn"
          >
            Got it, thanks!
          </button>
        </div>
      </div>
    </div>
  );
}
