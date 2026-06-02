import React, { useState } from 'react';
import { Key, ShieldCheck, ShieldAlert, Sparkles, Copy, Check, Terminal, FileCode, RefreshCcw } from 'lucide-react';
import { KeystoreConfig } from '../types';

interface KeystoreSectionProps {
  keystore: KeystoreConfig;
  onUpdateKeystore: (updates: Partial<KeystoreConfig>) => void;
}

export default function KeystoreSection({ keystore, onUpdateKeystore }: KeystoreSectionProps) {
  const [activeTab, setActiveTab] = useState<'debug' | 'custom'>('debug');
  
  // Custom keystore keytool generator state
  const [genCN, setGenCN] = useState('Priyanshi Developer');
  const [genOU, setGenOU] = useState('Mobile Division');
  const [genO, setGenO] = useState('Uber APK Signer');
  const [genC, setGenC] = useState('IN');
  const [genAlias, setGenAlias] = useState('releasekey');
  const [genPass, setGenPass] = useState('android123');
  const [isCopied, setIsCopied] = useState(false);
  const [showGenerator, setShowGenerator] = useState(false);

  // Generate the actual keytool CLI command for the generator section
  const generatedKeytoolCommand = `keytool -genkeypair -v -keystore release.keystore -alias ${genAlias || 'mykey'} -keyalg RSA -keysize 2048 -validity 10000 -storepass ${genPass || 'password'} -keypass ${genPass || 'password'} -dname "CN=${genCN}, OU=${genOU}, O=${genO}, C=${genC}"`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedKeytoolCommand);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleTabChange = (tab: 'debug' | 'custom') => {
    setActiveTab(tab);
    if (tab === 'debug') {
      onUpdateKeystore({
        id: 'debug',
        name: 'debug.keystore',
        file: null,
        fileName: 'Embedded Debug Keystore',
        alias: 'androiddebugkey',
        password: 'android',
        keyPassword: 'android',
        isCustom: false
      });
    } else {
      onUpdateKeystore({
        id: 'custom',
        isCustom: true
      });
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onUpdateKeystore({
        file,
        fileName: file.name,
        name: file.name,
      });
    }
  };

  const triggerSimulatedGeneration = () => {
    onUpdateKeystore({
      id: 'custom-generated',
      name: 'release.keystore',
      fileName: 'release.keystore (UI Generated)',
      alias: genAlias,
      password: genPass,
      keyPassword: genPass,
      isCustom: true
    });
    setActiveTab('custom');
    setShowGenerator(false);
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200/90 p-6 shadow-xs space-y-6">
      {/* Title */}
      <div className="flex items-center justify-between border-b border-gray-150 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-600">
            <Key className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider font-sans">
              1. Keystore Configuration
            </h3>
            <p className="text-xs text-gray-400 mt-0.5">Manage release credentials & cryptographic validation keys</p>
          </div>
        </div>

        <button
          onClick={() => setShowGenerator(!showGenerator)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-emerald-150 hover:border-emerald-300 bg-emerald-50/20 text-emerald-600 hover:bg-emerald-50/50 font-semibold text-xs transition-all tracking-wide"
          id="toggle-keystore-gen-btn"
        >
          <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
          Key Creator Tool
        </button>
      </div>

      {/* Tabs */}
      <div className="grid grid-cols-2 gap-1.5 bg-gray-100/80 p-1.5 rounded-xl border border-gray-200/60">
        <button
          type="button"
          onClick={() => handleTabChange('debug')}
          className={`py-2 px-3 text-xs font-bold rounded-lg transition-all cursor-pointer ${
            activeTab === 'debug'
              ? 'bg-emerald-600 text-white shadow-xs'
              : 'text-gray-500 hover:text-gray-800 hover:bg-gray-250/20'
          }`}
          id="keystore-debug-tab"
        >
          Built-in Debug Key
        </button>
        <button
          type="button"
          onClick={() => handleTabChange('custom')}
          className={`py-2 px-3 text-xs font-bold rounded-lg transition-all cursor-pointer ${
            activeTab === 'custom'
              ? 'bg-emerald-600 text-white shadow-xs'
              : 'text-gray-500 hover:text-gray-800 hover:bg-gray-250/20'
          }`}
          id="keystore-custom-tab"
        >
          Custom Release Key
        </button>
      </div>

      {/* Embedded debug keystore summary info */}
      {activeTab === 'debug' && (
        <div className="p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/5 flex gap-4 animate-in fade-in duration-300">
          <ShieldCheck className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
          <div className="text-xs space-y-1">
            <h4 className="font-bold text-emerald-800">Embedded Debug Mode Active</h4>
            <p className="text-gray-600 leading-relaxed">
              Using the pre-compiled Android debug key. Convenient for offline emulator testing or local deployment.
            </p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 pt-2 font-mono text-[10px] text-gray-700">
              <div className="flex items-center gap-1">Store Pass: <span className="text-blue-600 font-semibold">android</span></div>
              <div className="flex items-center gap-1">Alias: <span className="text-blue-600 font-semibold">androiddebugkey</span></div>
              <div className="flex items-center gap-1">Validity: <span className="text-emerald-600 font-semibold">30 Years</span></div>
              <div className="flex items-center gap-1">Key Pass: <span className="text-blue-600 font-semibold">android</span></div>
            </div>
          </div>
        </div>
      )}

      {/* Custom Keystore Details */}
      {activeTab === 'custom' && (
        <div className="space-y-4 animate-in fade-in duration-300">
          {/* File Upload zone */}
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-2">
              Keystore File (.jks / --ks)
            </label>
            <div className="relative group flex items-center justify-center border border-dashed border-gray-300 hover:border-emerald-500 bg-gray-50/50 hover:bg-emerald-50/10 rounded-xl p-5 transition-all">
              <input
                type="file"
                accept=".jks,.keystore"
                onChange={handleFileUpload}
                className="absolute inset-0 opacity-0 cursor-pointer"
                id="keystore-file-picker"
              />
              <div className="text-center space-y-1 z-10 pointer-events-none">
                <FileCode className="w-6 h-6 text-gray-400 group-hover:text-emerald-500 mr-auto ml-auto transition-colors" />
                <p className="text-xs font-semibold text-gray-700">
                  {keystore.file ? keystore.fileName : "Drag & Drop or Click to Upload Keystore"}
                </p>
                <p className="text-[10px] text-gray-500">Supports JKS and keystore files</p>
              </div>
            </div>
          </div>

          {/* Credentials */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1.5">
                Key Alias (--ksAlias)
              </label>
              <input
                type="text"
                placeholder="e.g. MyKeyAlias"
                value={keystore.alias}
                onChange={(e) => onUpdateKeystore({ alias: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 bg-white text-gray-800 text-xs font-mono placeholder-gray-450 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
                id="keystore-alias-input"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1.5">
                Keystore Password (--ksPass)
              </label>
              <input
                type="password"
                placeholder="Keystore Passcode"
                value={keystore.password}
                onChange={(e) => onUpdateKeystore({ password: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 bg-white text-gray-800 text-xs font-mono placeholder-gray-450 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
                id="keystore-pass-input"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-[11px] font-bold text-gray-600 uppercase tracking-wider mb-1.5">
                Key Password (--ksKeyPass)
              </label>
              <input
                type="password"
                placeholder="Key Password (Optional, leave blank if same as Keystore)"
                value={keystore.keyPassword}
                onChange={(e) => onUpdateKeystore({ keyPassword: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 bg-white text-gray-800 text-xs font-mono placeholder-gray-450 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all"
                id="keystore-key-pass-input"
              />
              <p className="text-[10px] text-gray-400 mt-1">If empty, will fall back using standard terminal CLI prompt loops</p>
            </div>
          </div>
        </div>
      )}

      {/* Simulated Key Generator UI Drawer */}
      {showGenerator && (
        <div className="p-5 rounded-xl border border-emerald-100 bg-slate-50/60 space-y-4 animate-in slide-in-from-top-4 duration-300" id="key-generator-utility">
          <div className="flex items-center justify-between border-b border-gray-200/80 pb-2">
            <h4 className="text-xs font-bold text-emerald-700 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
              Keystore Generator Utility
            </h4>
            <button
              onClick={() => setShowGenerator(false)}
              className="text-xs font-bold text-gray-400 hover:text-gray-700 hover:underline cursor-pointer"
              id="close-key-generator-btn"
            >
              Close
            </button>
          </div>

          <p className="text-[11px] text-gray-650 leading-relaxed">
            Generate an industrial JDK <strong>keytool</strong> command below, or generate it mock/instantly for simulation:
          </p>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10px] font-bold text-gray-600 uppercase mb-1">Developer Name (CN)</label>
              <input
                type="text"
                value={genCN}
                onChange={(e) => setGenCN(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded bg-white border border-gray-200 text-[11px] text-gray-800 outline-none focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-gray-600 uppercase mb-1">Organization (O)</label>
              <input
                type="text"
                value={genO}
                onChange={(e) => setGenO(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded bg-white border border-gray-200 text-[11px] text-gray-800 outline-none focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-gray-600 uppercase mb-1">Key Alias</label>
              <input
                type="text"
                value={genAlias}
                onChange={(e) => setGenAlias(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded bg-white border border-gray-200 text-[11px] text-gray-800 outline-none focus:border-emerald-500"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-gray-600 uppercase mb-1">Password</label>
              <input
                type="text"
                value={genPass}
                onChange={(e) => setGenPass(e.target.value)}
                className="w-full px-2.5 py-1.5 rounded bg-white border border-gray-200 text-[11px] text-gray-800 outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          {/* Generated Command console */}
          <div className="p-3 bg-[#0F172A] border border-gray-800 rounded-lg">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[10px] font-bold text-slate-400 font-mono flex items-center gap-1">
                <Terminal className="w-3 h-3 text-cyan-400" />
                JDK KEYTOOL COMMAND
              </span>
              <button
                onClick={copyToClipboard}
                className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1 active:scale-95 cursor-pointer"
                id="copy-keytool-command"
              >
                {isCopied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                {isCopied ? "Copied" : "Copy"}
              </button>
            </div>
            <pre className="text-[10px] font-mono text-cyan-300 text-wrap leading-relaxed break-all select-all select-text">
              {generatedKeytoolCommand}
            </pre>
          </div>

          <button
            onClick={triggerSimulatedGeneration}
            className="w-full py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-750 text-white text-[11.5px] font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-xs"
            id="apply-generated-keystore"
          >
            <RefreshCcw className="w-3.5 h-3.5" />
            Apply generated keystore
          </button>
        </div>
      )}
    </div>
  );
}
