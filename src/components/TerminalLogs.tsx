import React from 'react';
import { Terminal, RefreshCcw, Check, Sparkles, AlertCircle, Copy, FileCheck } from 'lucide-react';

interface TerminalLogsProps {
  logs: string[];
  isLoading: boolean;
  onClear: () => void;
  outputApks: Array<{ name: string; size: number }>;
}

export default function TerminalLogs({ logs, isLoading, onClear, outputApks }: TerminalLogsProps) {
  const [copied, setCopied] = React.useState(false);

  const copyLogs = () => {
    navigator.clipboard.writeText(logs.join('\n'));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadSignedApk = (apkName: string) => {
    // Generate a beautiful simulated file download
    const blob = new Blob(["Simulated Signed Aligned Android APK Cryptographic Asset Output"], { type: "application/vnd.android.package-archive" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = apkName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-[#0F172A] border border-gray-200 rounded-2xl overflow-hidden shadow-sm flex flex-col h-[520px]">
      
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-[#1E293B] bg-[#1E293B]/60">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 rounded-lg bg-blue-500/10 text-cyan-400">
            <Terminal className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-200 tracking-wider uppercase font-mono">
              Uber APK Signer CLI Logs
            </h4>
            <p className="text-[10px] text-slate-450 font-sans mt-0.5">Real-time JVM execution states and outputs</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {logs.length > 0 && (
            <>
              <button
                onClick={copyLogs}
                className="px-2.5 py-1.5 rounded-lg text-[11px] font-medium text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800 hover:border-slate-700 transition-all flex items-center gap-1 cursor-pointer active:scale-95"
                id="copy-terminal-logs-btn"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-350" />}
                {copied ? "Copied" : "Copy Logs"}
              </button>
              <button
                onClick={onClear}
                className="px-2.5 py-1.5 rounded-lg text-[11px] font-medium text-slate-300 hover:text-rose-400 hover:bg-rose-500/10 border border-slate-800 hover:border-rose-500/20 transition-all cursor-pointer"
                id="clear-terminal-logs-btn"
              >
                Clear
              </button>
            </>
          )}
        </div>
      </div>

      {/* Output signed assets banner */}
      {outputApks.length > 0 && !isLoading && (
        <div className="p-4 bg-emerald-500/10 border-b border-emerald-500/20 flex flex-col gap-2 animate-in slide-in-from-top-4 duration-300">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span className="text-[11px] font-bold text-emerald-300 uppercase tracking-widest font-mono">
              Signed & ZipAligned Artifacts Ready!
            </span>
          </div>

          <div className="grid gap-2">
            {outputApks.map((apk, id) => (
              <div 
                key={id}
                className="flex items-center justify-between p-2.5 bg-black/40 rounded-xl border border-emerald-500/20 hover:border-emerald-500/40 transition-colors"
                id={`download-item-${id}`}
              >
                <div className="flex items-center gap-2.5 overflow-hidden">
                  <div className="p-1 rounded bg-black border border-slate-800 text-emerald-400">
                    <FileCheck className="w-3.5 h-3.5" />
                  </div>
                  <div className="truncate font-mono text-[11px] text-slate-300">
                    {apk.name}
                    <span className="text-[9px] text-slate-500 ml-2">({(apk.size / 1024 / 1024).toFixed(3)} MB)</span>
                  </div>
                </div>

                <button
                  onClick={() => handleDownloadSignedApk(apk.name)}
                  className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] font-bold transition-all shadow shadow-emerald-600/10 active:scale-95 cursor-pointer"
                  id={`pkg-download-btn-${id}`}
                >
                  Download Signed APK
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Terminal lines viewport */}
      <div className="flex-1 overflow-y-auto p-5 font-mono text-xs text-slate-300 space-y-2 selection:bg-indigo-500/30 selection:text-white" id="terminal-lines-container">
        {logs.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center text-slate-600 select-none">
            <Terminal className="w-10 h-10 stroke-[1.2] mb-3 text-slate-800" />
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Awaiting JVM execution...</p>
            <p className="text-[10px] text-slate-600 mt-1 max-w-[280px]">
              Initialize keystores, upload target binaries and click "Sign Assets" to compile actions.
            </p>
          </div>
        ) : (
          <div className="space-y-1.5 list-none">
            {logs.map((log, i) => {
              let styleCls = "text-slate-400";
              if (log.includes("[SUCCESS]") || log.includes("[Verified]")) styleCls = "text-emerald-400 font-semibold";
              else if (log.includes("[FLAG]")) styleCls = "text-indigo-400 font-medium";
              else if (log.includes("[PROCESS]")) styleCls = "text-cyan-400";
              else if (log.includes("[DEBUG]")) styleCls = "text-slate-500 italic";
              else if (log.includes("[ERROR]")) styleCls = "text-rose-400 font-bold";

              return (
                <div key={i} className={`flex items-start gap-1 font-mono leading-relaxed select-text ${styleCls}`}>
                  <span className="text-slate-700 font-semibold select-none pr-2">{(i + 1).toString().padStart(2, '0')}</span>
                  <span>{log}</span>
                </div>
              );
            })}

            {isLoading && (
              <div className="flex items-center gap-2.5 text-indigo-400 font-semibold pt-1">
                <RefreshCcw className="w-3.5 h-3.5 animate-spin" />
                <span className="animate-pulse">Uber APK Signer executing zipalign hooks...</span>
              </div>
            )}
          </div>
        )}
      </div>

    </div>
  );
}
