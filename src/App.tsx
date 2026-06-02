import React, { useState, useEffect } from 'react';
import { 
  Smartphone, ShieldAlert, Sparkles, Command, Save, ShieldCheck, 
  HelpCircle, RefreshCcw, ArrowRight, Download, Terminal, Settings, 
  ExternalLink, Code, Heart, Trash2, Key, Star, Globe, History, Check, Upload,
  Menu, X
} from 'lucide-react';
import { KeystoreConfig, ApkItem, SignerOptions } from './types';
import KeystoreSection from './components/KeystoreSection';
import ApkUploadSection from './components/ApkUploadSection';
import CliOptionsForm from './components/CliOptionsForm';
import TerminalLogs from './components/TerminalLogs';
import HelpModal from './components/HelpModal';

export default function App() {
  // Navigation View State
  const [activeView, setActiveView] = useState<'dashboard' | 'signer'>('dashboard');

  // Sidebar responsive mobile state
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Help Modal Trigger State
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  // Core Application Keystore state
  const [keystore, setKeystore] = useState<KeystoreConfig>({
    id: 'debug',
    name: 'debug.keystore',
    file: null,
    fileName: 'Embedded Debug Keystore',
    alias: 'androiddebugkey',
    password: 'android',
    keyPassword: 'android',
    isCustom: false
  });

  // Target APK files upload list
  const [apks, setApks] = useState<ApkItem[]>([]);

  // Signer options matching CLI variables required by the user
  const [options, setOptions] = useState<SignerOptions>({
    allowResign: true,
    debug: true,
    dryRun: false,
    overwrite: false,
    skipZipAlign: false,
    onlyVerify: false,
    verbose: true,
    verifySha256: '',
    zipAlignPath: '',
    lineagePath: '',
    outPath: '',
    useCustomJar: false,
    jarName: 'uber-apk-signer-1.3.0.jar'
  });

  // Terminal Logs console states
  const [logs, setLogs] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [outputApks, setOutputApks] = useState<Array<{ name: string; size: number }>>([]);
  
  // Previous logs list for session storage
  const [sessionLogs, setSessionLogs] = useState<any[]>([]);

  const handleUpdateKeystore = (updates: Partial<KeystoreConfig>) => {
    setKeystore(prev => ({ ...prev, ...updates } as KeystoreConfig));
  };

  const handleUpdateOptions = (updates: Partial<SignerOptions>) => {
    setOptions(prev => ({ ...prev, ...updates }));
  };

  const handleUploadApks = (files: FileList) => {
    const newItems: ApkItem[] = Array.from(files).map(file => ({
      id: Math.random().toString(36).substring(7),
      name: file.name,
      size: file.size,
      file,
      status: 'idle',
      progress: 0,
    }));
    setApks(prev => [...prev, ...newItems]);
    
    // Log target binary insertion
    setLogs(prev => [
      ...prev,
      `[INFO] Target binary attached: ${newItems.map(n => n.name).join(', ')}`
    ]);
  };

  const handleRemoveApk = (id: string) => {
    setApks(prev => prev.filter(item => item.id !== id));
  };

  const fetchSessionHistory = async () => {
    try {
      const res = await fetch('/api/logs');
      if (res.ok) {
        const data = await res.json();
        setSessionLogs(data);
      }
    } catch {
      // Fallback
    }
  };

  useEffect(() => {
    fetchSessionHistory();
  }, []);

  const handleSignAssets = async () => {
    if (apks.length === 0) {
      alert("Please upload or choose at least one APK application target first!");
      return;
    }

    setIsLoading(true);
    setLogs([]);
    setOutputApks([]);

    // Update state to processing with incremental progress simulation
    setApks(prev => prev.map(apk => ({ ...apk, status: 'processing', progress: 5 })));

    let currentProgress = 5;
    const progressInterval = setInterval(() => {
      currentProgress += 15;
      if (currentProgress >= 95) {
        clearInterval(progressInterval);
      } else {
        setApks(prev => prev.map(apk => ({ ...apk, progress: Math.min(currentProgress, 95) })));
      }
    }, 280);

    try {
      const res = await fetch('/api/sign', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          apks: apks.map(a => ({ name: a.name, size: a.size })),
          keystores: [keystore],
          options
        })
      });

      clearInterval(progressInterval);

      if (res.ok) {
        const data = await res.json();
        setLogs(data.steps);
        setOutputApks(data.signedApks);
        
        // Update all APKs to signed state
        setApks(prev => prev.map(apk => ({ ...apk, status: 'signed', progress: 100 })));
        fetchSessionHistory();
      } else {
        throw new Error("Server compiled action returned non-zero exit status code.");
      }
    } catch (err: any) {
      clearInterval(progressInterval);
      setLogs(prev => [
        ...prev,
        `[${new Date().toISOString()}] [ERROR] Exception caught: ${err.message}`,
        `[ERROR] Uber APK Signer JVM compilation aborted.`
      ]);
      setApks(prev => prev.map(apk => ({ ...apk, status: 'error', progress: 0 })));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-screen w-screen bg-[#F0F2F5] text-gray-700 flex overflow-hidden font-sans selection:bg-emerald-500/20">
      
      {/* Sidebar background overlay for mobile / tablet screens */}
      {isSidebarOpen && (
        <div 
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 md:hidden backdrop-blur-xs transition-opacity duration-300"
        />
      )}

      {/* Sidebar navigation */}
      <aside className={`fixed md:relative inset-y-0 left-0 z-50 w-[260px] bg-[#1A1D21] text-white flex flex-col p-6 flex-shrink-0 justify-between h-full border-r border-[#2D3139] transition-transform duration-300 md:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <div>
          {/* Brand header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 via-teal-500 to-cyan-500 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg border border-emerald-300/30">
                <ShieldCheck className="w-5.5 h-5.5 text-white" />
              </div>
              <div>
                <h1 className="text-base font-black leading-none text-white tracking-tight bg-gradient-to-r from-emerald-300 to-teal-400 bg-clip-text text-transparent">Uber Signer</h1>
                <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest mt-1">APK Signer Pro</p>
              </div>
            </div>

            {/* Mobile close button drawer header */}
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="p-1.5 rounded-lg hover:bg-white/10 md:hidden text-gray-400 hover:text-white cursor-pointer transition-colors"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Sidebar Navigation paths */}
          <nav className="space-y-1.5">
            <button 
              onClick={() => {
                setActiveView('dashboard');
                setIsSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-3 p-3 rounded-xl font-bold text-[12px] text-left cursor-pointer transition-all ${
                activeView === 'dashboard'
                  ? 'bg-gradient-to-r from-emerald-500/20 to-teal-500/10 border-l-4 border-emerald-500 text-emerald-400'
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <span className="text-base">🏠</span> Home Dashboard
            </button>

            <button 
              onClick={() => {
                setActiveView('signer');
                setIsSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-3 p-3 rounded-xl font-bold text-[12px] text-left cursor-pointer transition-all ${
                activeView === 'signer'
                  ? 'bg-gradient-to-r from-emerald-500/20 to-teal-500/10 border-l-4 border-emerald-500 text-emerald-400'
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <span className="text-base">🛠️</span> Signer Control Suite
            </button>
            
            <button 
              onClick={() => {
                setActiveView('signer');
                handleUpdateOptions({ onlyVerify: !options.onlyVerify });
                setIsSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-3 p-3 rounded-xl text-[12px] font-bold text-left cursor-pointer transition-colors ${
                options.onlyVerify && activeView === 'signer'
                  ? 'bg-emerald-500/20 text-emerald-405 border-l-4 border-emerald-500' 
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <span className="text-base">🛡️</span> {options.onlyVerify ? "Only Verify Mode: ON" : "Verify-Only Utility"}
            </button>

            <button 
              onClick={() => {
                setIsHelpOpen(true);
                setIsSidebarOpen(false);
              }}
              className="w-full flex items-center gap-3 hover:bg-white/5 p-3 rounded-xl text-gray-400 hover:text-white text-[12px] font-bold text-left cursor-pointer transition-all"
            >
              <span className="text-base">⚙️</span> CLI Parameters Manual
            </button>

            <a 
              href="https://github.com/patrickfav/uber-apk-signer" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full flex items-center gap-3 hover:bg-white/5 p-3 rounded-xl text-gray-400 hover:text-white text-[12px] font-bold text-left transition-all"
            >
              <span className="text-base">📜</span> GitHub Readme
            </a>
          </nav>
        </div>

        {/* Sidebar developer footer */}
        <div className="pt-6 border-t border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-emerald-400 via-teal-550 to-cyan-500 flex items-center justify-center text-white shadow">
              <Code className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-200">Priyanshi</p>
              <p className="text-[10px] text-gray-400 font-medium">Developer</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        
        {/* Top Header navbar */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 sm:px-8 flex-shrink-0 shadow-xs">
          <div className="flex items-center gap-3 text-xs sm:text-sm">
            {/* Hamburger Button for mobile/tablet screen widths */}
            <button
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-1.5 -ml-1 rounded-lg hover:bg-gray-100 md:hidden text-gray-500 hover:text-gray-900 cursor-pointer transition-colors"
              aria-label="Open Navigation menu"
            >
              <Menu className="w-5 h-5 text-gray-650" />
            </button>

            <span className="font-bold text-gray-800 text-sm sm:text-base bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              {activeView === 'dashboard' ? 'Overview Dashboard' : 'APK Signer Engine'}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsHelpOpen(true)}
              className="text-xs text-gray-550 hover:text-emerald-600 font-bold transition-colors cursor-pointer"
            >
              Help Manuals
            </button>
            <div className="w-px h-4 bg-gray-200"></div>
            <span className="text-[10px] font-black font-mono bg-emerald-50 text-emerald-700 border border-emerald-250 px-3 py-1 rounded-full uppercase tracking-wider">
              Ready to Sign
            </span>
          </div>
        </header>

        {/* Dynamic page render based on active view status */}
        {activeView === 'dashboard' ? (
          /* =========================================================
             1. REVOLUTIONARY & DETAILED HOME DASHBOARD
             ========================================================= */
          <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
            
            {/* Immersive Welcome Banner */}
            <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-gray-900 to-slate-950 rounded-3xl p-8 text-white shadow-xl border border-gray-800">
              
              {/* Absolutes decorative grid bubbles */}
              <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-3xl pointer-events-none" />

              <div className="relative z-10 max-w-4xl space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-emerald-300 text-[10px] font-bold uppercase tracking-widest leading-none">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                  Premium Graphic Signature Interface
                </div>
                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-emerald-200 via-teal-300 to-cyan-300 bg-clip-text text-transparent">
                  Automated v1, v2, v3 Android Cryptographic Alignment Suite
                </h2>
                <p className="text-xs sm:text-base text-gray-300 leading-relaxed max-w-3xl">
                  Welcome to Banana-H, the professional graphic frontend designed specifically for PatrickFav’s <code>uber-apk-signer</code> framework. Perfect for bulk Android app signing, zip-alignment debugging, and security credential verification in one integrated workspace.
                </p>

                {/* Hot Actions switcher button with emerald/cyan styling */}
                <div className="flex flex-wrap items-center gap-3 pt-3">
                  <button
                    onClick={() => setActiveView('signer')}
                    className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-600 to-cyan-600 text-white text-xs font-black uppercase tracking-wider shadow-lg hover:shadow-emerald-500/20 hover:scale-[1.02] active:scale-95 transition-all text-center flex items-center gap-2 cursor-pointer border border-emerald-300/40"
                  >
                    <span>🛠️</span> Open Signer Suite
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => setIsHelpOpen(true)}
                    className="px-5 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-white text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer border border-white/10"
                  >
                    <HelpCircle className="w-4 h-4 text-emerald-400" />
                    Read Manual Docs
                  </button>
                </div>
              </div>

            </div>

            {/* Core concepts explainers & Deployment Answers */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Custom jar explainer block */}
              <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-4 shadow-xs">
                <div className="inline-flex items-center justify-center p-3 rounded-xl bg-emerald-50 text-emerald-600">
                  <Settings className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-gray-800">What is Custom Signer JAR Executable?</h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  The core of this tool runs PatrickFav's signature <strong>uber-apk-signer-1.3.0.jar</strong> tool under the hood in a secure Java backend environment. 
                  If you want to use your own customized version (such as v1.4.0) or private signer libraries, go to Advanced Settings and enable 
                  <strong>"Use Custom uber-apk-signer.jar"</strong>, then enter the target filename. This guarantees your operations are compiled using the target build specs.
                </p>
                <div className="bg-emerald-50/50 border border-emerald-100 rounded-lg p-3 text-[11px] text-emerald-850">
                  ⚠️ <strong>Note:</strong> Before enabling this option, make sure your custom <code>.jar</code> file is present inside the backend server's active file workspace.
                </div>
              </div>

              {/* Deployment & Vercel explainers */}
              <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-4 shadow-xs">
                <div className="inline-flex items-center justify-center p-3 rounded-xl bg-teal-50 text-teal-600">
                  <Globe className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-gray-800">Deployment & Cloud Environments — Where and How to Run?</h3>
                <p className="text-xs text-gray-600 leading-relaxed">
                  This application is a <strong>Full-Stack (React Frontend + Express Backend)</strong> utility. Because modern web browsers cannot run a native Java Virtual Machine (JVM) or execution-level <code>zipalign</code> libraries locally, the backend companion service at <code>/api/sign</code> handles all heavy liftings.
                  If hosting this package on serverless platforms such as <strong>Vercel</strong>:
                </p>
                <ul className="text-xs text-gray-550 space-y-1 pl-4 list-disc">
                  <li>Serverless platforms operate on lightweight read-only sandboxes lacking pre-installed Java JRE or Android CLI binaries.</li>
                  <li>Therefore, compiling and signing suite operations perform best when hosted on stable containers like <strong>Google Cloud Run, VPS, or Heroku</strong> with JVM Docker layers active.</li>
                </ul>
              </div>

            </div>

            {/* Step-by-Step workflow map */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-5 shadow-xs">
              <h3 className="text-sm font-black uppercase tracking-wider text-gray-505 flex items-center gap-2">
                <Code className="w-4.5 h-4.5 text-emerald-500" />
                Execution Workflow: How the Signature Lifecycle Works
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
                
                <div className="p-5 bg-gradient-to-b from-gray-50 to-white rounded-xl border border-gray-150 space-y-3 shadow-xs hover:border-emerald-250 transition-all">
                  <div className="relative w-12 h-12 rounded-xl bg-emerald-50 text-emerald-650 flex items-center justify-center mx-auto shadow-xs border border-emerald-100">
                    <Upload className="w-5 h-5 text-emerald-600" />
                    <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-emerald-600 text-white rounded-full text-[10px] font-black flex items-center justify-center shadow">1</span>
                  </div>
                  <h4 className="text-xs font-bold text-gray-800">Attach Binaries</h4>
                  <p className="text-[11px] text-gray-500 leading-relaxed">Drag and drop unsigned Android APKs or click to browse and upload distribution binaries.</p>
                </div>

                <div className="p-5 bg-gradient-to-b from-gray-50 to-white rounded-xl border border-gray-150 space-y-3 shadow-xs hover:border-emerald-250 transition-all">
                  <div className="relative w-12 h-12 rounded-xl bg-emerald-50 text-emerald-650 flex items-center justify-center mx-auto shadow-xs border border-emerald-100">
                    <Key className="w-5 h-5 text-emerald-600" />
                    <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-emerald-600 text-white rounded-full text-[10px] font-black flex items-center justify-center shadow">2</span>
                  </div>
                  <h4 className="text-xs font-bold text-gray-800">Keystore Setup</h4>
                  <p className="text-[11px] text-gray-500 leading-relaxed">Utilize the embedded Android debug key certificate or parse customized production credentials.</p>
                </div>

                <div className="p-5 bg-gradient-to-b from-gray-50 to-white rounded-xl border border-gray-150 space-y-3 shadow-xs hover:border-emerald-250 transition-all">
                  <div className="relative w-12 h-12 rounded-xl bg-emerald-50 text-emerald-650 flex items-center justify-center mx-auto shadow-xs border border-emerald-100">
                    <Settings className="w-5 h-5 text-emerald-600" />
                    <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-emerald-600 text-white rounded-full text-[10px] font-black flex items-center justify-center shadow">3</span>
                  </div>
                  <h4 className="text-xs font-bold text-gray-800">CLI Customizations</h4>
                  <p className="text-[11px] text-gray-500 leading-relaxed">Toggle APK resigning, skip padding zip-alignments, select output paths, and toggle schema v2/v3 lineage.</p>
                </div>

                <div className="p-5 bg-gradient-to-b from-gray-50 to-white rounded-xl border border-gray-150 space-y-3 shadow-xs hover:border-emerald-250 transition-all">
                  <div className="relative w-12 h-12 rounded-xl bg-emerald-50 text-emerald-650 flex items-center justify-center mx-auto shadow-xs border border-emerald-100">
                    <Terminal className="w-5 h-5 text-emerald-600" />
                    <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-emerald-600 text-white rounded-full text-[10px] font-black flex items-center justify-center shadow">4</span>
                  </div>
                  <h4 className="text-xs font-bold text-gray-800">JVM Compilation</h4>
                  <p className="text-[11px] text-gray-500 leading-relaxed">Launch execution. The backend compiles logs, rendering active live terminal entries dynamically.</p>
                </div>

              </div>

              <div className="pt-2 text-center">
                <button
                  onClick={() => setActiveView('signer')}
                  className="px-8 py-3.5 rounded-xl bg-slate-900 hover:bg-emerald-600 hover:shadow-lg hover:shadow-emerald-600/10 text-white font-bold text-xs uppercase tracking-widest active:scale-95 transition-all text-center inline-flex items-center gap-2 cursor-pointer shadow-md"
                >
                  🚀 Launch Signer Tool Dashboard Now
                </button>
              </div>

            </div>

            {/* Page compact Footer inside scroll zone */}
            <footer className="pt-2 border-t border-gray-200/90 pb-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-gray-400 font-medium">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>Standard v1, v2, v3 Android signature validation cryptographically active.</span>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-gray-400 font-medium">
                <span>Created with passion by developer</span>
                <span className="text-emerald-600 font-bold flex items-center gap-1">
                  Priyanshi
                </span>
              </div>
            </footer>

          </div>
        ) : (
          /* =========================================================
             2. FULL APK SIGNER TOOL SUITE WORKSPACE
             ========================================================= */
          <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6 animate-in fade-in duration-300">
            
            {/* Context bar with quick view button back */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-black text-gray-850 tracking-tight">Cryptographic Production Signing Desk</h2>
                <p className="text-xs text-gray-500">Upload your distribution targets below, configure signatures and launch JVM processes.</p>
              </div>

              <button
                onClick={() => setActiveView('dashboard')}
                className="px-4 py-2 text-xs font-bold text-gray-650 hover:text-emerald-600 bg-white hover:bg-white/90 border border-gray-200 rounded-xl transition-all cursor-pointer flex items-center gap-1.5"
              >
                <span>🏠</span> Back to Overview
              </button>
            </div>

            {/* Tool configuration layout content grids */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* Form settings columns */}
              <div className="col-span-1 lg:col-span-7 space-y-6">
                <KeystoreSection 
                  keystore={keystore} 
                  onUpdateKeystore={handleUpdateKeystore} 
                />

                <ApkUploadSection 
                  apks={apks} 
                  onUploadApks={handleUploadApks} 
                  onRemoveApk={handleRemoveApk} 
                />

                <CliOptionsForm 
                  options={options} 
                  onUpdateOptions={handleUpdateOptions} 
                />
              </div>

              {/* Console logs columns */}
              <div className="col-span-1 lg:col-span-5 space-y-6">
                
                {/* Large execution trigger button with beautiful soft green theme colors */}
                <button
                  onClick={handleSignAssets}
                  disabled={isLoading}
                  className={`w-full py-4.5 rounded-2xl font-black text-xs sm:text-sm uppercase tracking-wider text-white transition-all shadow-lg active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2 ${
                    isLoading
                      ? 'bg-gray-100 border border-gray-200 text-gray-400 cursor-not-allowed shadow-none'
                      : 'bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 hover:from-emerald-600 hover:to-teal-600 hover:shadow-emerald-500/20 hover:scale-[1.01] border border-emerald-400/30'
                  }`}
                  id="primary-sign-btn-secondary"
                >
                  {isLoading ? <RefreshCcw className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-5 h-5" />}
                  {isLoading ? "Compiling APK Cryptography..." : "🚀 Compile & Sign APK Suite"}
                </button>

                <TerminalLogs 
                  logs={logs} 
                  isLoading={isLoading} 
                  onClear={() => setLogs([])}
                  outputApks={outputApks}
                />

                {/* Session logs list */}
                {sessionLogs.length > 0 && (
                  <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-4 shadow-xs">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 flex items-center gap-2">
                      <History className="w-4 h-4 text-emerald-500" />
                      Recent Session History ({sessionLogs.length})
                    </h4>

                    <div className="space-y-3 max-h-[160px] overflow-y-auto pr-1 select-none">
                      {sessionLogs.map((log, index) => (
                        <div 
                          key={log.id || index}
                          className="p-3 bg-gray-50 rounded-xl border border-gray-200/60 flex items-center justify-between text-xs hover:border-gray-250 transition-colors"
                        >
                          <div className="space-y-0.5">
                            <span className="font-mono text-emerald-600 font-extrabold">{log.id}</span>
                            <div className="text-[10px] text-gray-400 font-medium">
                              {new Date(log.timestamp).toLocaleTimeString()} • {log.steps.length} logs
                            </div>
                          </div>

                          <button
                            onClick={() => {
                              setLogs(log.steps);
                              // Feedback sound or scroll can happen
                            }}
                            className="px-2.5 py-1 hover:bg-emerald-500/10 rounded font-bold text-gray-500 hover:text-emerald-600 text-[10px] uppercase tracking-wide border border-gray-200 hover:border-emerald-200 active:scale-95 transition-all cursor-pointer"
                          >
                            Recall Log
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

            </div>

            {/* Page compact Footer inside scroll zone */}
            <footer className="pt-4 border-t border-gray-200/90 pb-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-gray-400 font-medium">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>Standard v1, v2, v3 Android signature validation and padding cryptographically active.</span>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-gray-400 font-medium font-sans">
                <span>Created with passion by developer</span>
                <span className="text-emerald-600 font-bold">
                  Priyanshi
                </span>
              </div>
            </footer>

          </div>
        )}

      </div>

      {/* Modal View manual */}
      <HelpModal 
        isOpen={isHelpOpen} 
        onClose={() => setIsHelpOpen(false)} 
      />

    </div>
  );
}
