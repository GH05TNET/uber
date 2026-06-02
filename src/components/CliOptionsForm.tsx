import React, { useState } from 'react';
import { ToggleLeft, ToggleRight, Settings, Sliders, ChevronDown, ChevronUp, AlertCircle, FileText, Info } from 'lucide-react';
import { SignerOptions } from '../types';

interface CliOptionsFormProps {
  options: SignerOptions;
  onUpdateOptions: (updates: Partial<SignerOptions>) => void;
}

export default function CliOptionsForm({ options, onUpdateOptions }: CliOptionsFormProps) {
  const [showAdvanced, setShowAdvanced] = useState(false);

  const toggleOption = (key: keyof SignerOptions) => {
    onUpdateOptions({ [key]: !options[key] });
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200/90 p-6 shadow-xs space-y-6">
      {/* Heading */}
      <div className="flex items-center gap-3 border-b border-gray-150 pb-4">
        <div className="p-2.5 rounded-xl bg-blue-50 border border-blue-100 text-blue-600 font-bold">
          <Settings className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider font-sans">
            3. CLI Processing Options
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">Customize Uber APK Signer schema targets & build parameters</p>
        </div>
      </div>

      {/* Grid of basic flags */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* allowResign */}
        <div 
          onClick={() => toggleOption('allowResign')}
          className={`p-4 rounded-xl border flex items-start gap-3 cursor-pointer transition-all ${
            options.allowResign 
              ? 'border-blue-500 bg-blue-50/20' 
              : 'border-gray-200 bg-gray-50/50 hover:border-gray-300'
          }`}
          id="option-allow-resign"
        >
          <div className="mt-0.5">
            {options.allowResign ? (
              <ToggleRight className="w-6 h-6 text-blue-600 flex-shrink-0" />
            ) : (
              <ToggleLeft className="w-6 h-6 text-gray-450 flex-shrink-0" />
            )}
          </div>
          <div>
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-xs font-bold text-gray-700">Allow Resign</span>
              <span className="font-mono text-[9px] text-blue-600 font-bold bg-blue-50 px-1 py-0.5 rounded">--allowResign</span>
            </div>
            <p className="text-[10px] text-gray-550 mt-1 leading-normal">
              Suppress errors and sign already-signed APKs by replacing current signatures.
            </p>
          </div>
        </div>

        {/* skipZipAlign */}
        <div 
          onClick={() => toggleOption('skipZipAlign')}
          className={`p-4 rounded-xl border flex items-start gap-3 cursor-pointer transition-all ${
            options.skipZipAlign 
              ? 'border-blue-500 bg-blue-50/20' 
              : 'border-gray-200 bg-gray-50/50 hover:border-gray-300'
          }`}
          id="option-skip-zipalign"
        >
          <div className="mt-0.5">
            {options.skipZipAlign ? (
              <ToggleRight className="w-6 h-6 text-blue-600 flex-shrink-0" />
            ) : (
              <ToggleLeft className="w-6 h-6 text-gray-450 flex-shrink-0" />
            )}
          </div>
          <div>
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-xs font-bold text-gray-700">Skip ZipAlign</span>
              <span className="font-mono text-[9px] text-blue-600 font-bold bg-blue-50 px-1 py-0.5 rounded">--skipZipAlign</span>
            </div>
            <p className="text-[10px] text-gray-550 mt-1 leading-normal">
              Disable alignment phase. Useful for rapid prototype testing without release optimization constraints.
            </p>
          </div>
        </div>

        {/* dryRun */}
        <div 
          onClick={() => toggleOption('dryRun')}
          className={`p-4 rounded-xl border flex items-start gap-3 cursor-pointer transition-all ${
            options.dryRun 
              ? 'border-blue-500 bg-blue-50/20' 
              : 'border-gray-200 bg-gray-50/50 hover:border-gray-300'
          }`}
          id="option-dry-run"
        >
          <div className="mt-0.5">
            {options.dryRun ? (
              <ToggleRight className="w-6 h-6 text-blue-600 flex-shrink-0" />
            ) : (
              <ToggleLeft className="w-6 h-6 text-gray-450 flex-shrink-0" />
            )}
          </div>
          <div>
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-xs font-bold text-gray-700">Dry Run</span>
              <span className="font-mono text-[9px] text-blue-600 font-bold bg-blue-50 px-1 py-0.5 rounded">--dryRun</span>
            </div>
            <p className="text-[10px] text-gray-550 mt-1 leading-normal">
              Inspect application targets and verify zip alignment without generating output executable files.
            </p>
          </div>
        </div>

        {/* onlyVerify */}
        <div 
          onClick={() => toggleOption('onlyVerify')}
          className={`p-4 rounded-xl border flex items-start gap-3 cursor-pointer transition-all ${
            options.onlyVerify 
              ? 'border-blue-500 bg-blue-50/20' 
              : 'border-gray-200 bg-gray-50/50 hover:border-gray-300'
          }`}
          id="option-only-verify"
        >
          <div className="mt-0.5">
            {options.onlyVerify ? (
              <ToggleRight className="w-6 h-6 text-blue-600 flex-shrink-0" />
            ) : (
              <ToggleLeft className="w-6 h-6 text-gray-450 flex-shrink-0" />
            )}
          </div>
          <div>
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-xs font-bold text-gray-700">Only Verify</span>
              <span className="font-mono text-[9px] text-blue-600 font-bold bg-blue-50 px-1 py-0.5 rounded">--onlyVerify</span>
            </div>
            <p className="text-[10px] text-gray-550 mt-1 leading-normal">
              Skip signing completely. Run direct verification schema suite on specified APK targets.
            </p>
          </div>
        </div>

      </div>

      {/* Advanced Collapsible Section */}
      <div className="pt-2">
        <button
          type="button"
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="flex items-center justify-between w-full p-4 rounded-xl border border-gray-200 bg-gray-50/80 text-gray-700 hover:text-gray-900 transition-colors cursor-pointer"
          id="toggle-advanced-cli-btn"
        >
          <div className="flex items-center gap-2 text-xs font-bold tracking-wider uppercase">
            <Sliders className="w-4 h-4 text-blue-600" />
            Advanced Parameters & Output Paths
          </div>
          {showAdvanced ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {showAdvanced && (
          <div className="p-5 border-x border-b border-gray-200 rounded-b-xl bg-white space-y-4 animate-in slide-in-from-top-2 duration-200">
            
            {/* Custom JAR Toggle */}
            <div className="pb-3 border-b border-gray-100 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div 
                onClick={() => toggleOption('useCustomJar')}
                className="flex items-center gap-3 cursor-pointer"
                id="toggle-custom-jar"
              >
                {options.useCustomJar ? (
                  <ToggleRight className="w-6 h-6 text-blue-600" />
                ) : (
                  <ToggleLeft className="w-6 h-6 text-gray-400" />
                )}
                <div>
                  <span className="text-xs font-bold text-gray-700">Use Custom Signer JAR Executable</span>
                  <p className="text-[9px] text-gray-450">Provide custom executable build</p>
                </div>
              </div>

              {options.useCustomJar && (
                <input
                  type="text"
                  placeholder="e.g. uber-apk-signer-1.3.0.jar"
                  value={options.jarName}
                  onChange={(e) => onUpdateOptions({ jarName: e.target.value })}
                  className="px-3 py-1.5 rounded border border-gray-205 bg-white text-[11px] font-mono text-gray-800 outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              )}
            </div>

            {/* Custom Inputs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
              
              {/* Output Directory */}
              <div>
                <label className="block text-[10px] font-bold text-gray-650 uppercase tracking-wider mb-1">
                  Custom Output Folder (--out)
                </label>
                <input
                  type="text"
                  placeholder="e.g. /dist/signed-apks"
                  value={options.outPath}
                  onChange={(e) => onUpdateOptions({ outPath: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-lg border border-gray-205 bg-white text-gray-850 text-xs font-mono placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                />
              </div>

              {/* SHA256 matches */}
              <div>
                <label className="block text-[10px] font-bold text-gray-655 uppercase tracking-wider mb-1">
                  Cert SHA-256 Hex Hash Match Log
                </label>
                <input
                  type="text"
                  placeholder="e.g. 5D:2E:CB:A1..."
                  value={options.verifySha256}
                  onChange={(e) => onUpdateOptions({ verifySha256: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-lg border border-gray-205 bg-white text-gray-855 text-xs font-mono placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                />
              </div>

              {/* Overwrite */}
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={options.overwrite}
                  onChange={(e) => onUpdateOptions({ overwrite: e.target.checked })}
                  className="w-4 h-4 rounded border-gray-300 bg-white text-blue-600 focus:ring-blue-500 cursor-pointer"
                  id="checkbox-overwrite"
                />
                <div>
                  <span className="text-xs font-bold text-gray-700">Overwrite In-place (--overwrite)</span>
                  <p className="text-[10px] text-gray-400">Mutates input files directly, bypassing output file suffixes</p>
                </div>
              </div>

              {/* Debug statement logs */}
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={options.debug}
                  onChange={(e) => onUpdateOptions({ debug: e.target.checked })}
                  className="w-4 h-4 rounded border-gray-300 bg-white text-blue-600 focus:ring-blue-500 cursor-pointer"
                  id="checkbox-debug"
                />
                <div>
                  <span className="text-xs font-bold text-gray-700">Print Debug Info (--debug)</span>
                  <p className="text-[10px] text-gray-400">Includes advanced output class loading alignments</p>
                </div>
              </div>

              {/* Lineage file */}
              <div className="md:col-span-2">
                <label className="block text-[10px] font-bold text-gray-650 uppercase tracking-wider mb-1 flex items-center gap-1">
                  Signatures Lineage Path (-l, --lineage)
                </label>
                <input
                  type="text"
                  placeholder="e.g. /certs/lineage.v3.history"
                  value={options.lineagePath}
                  onChange={(e) => onUpdateOptions({ lineagePath: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-lg border border-gray-205 bg-white text-gray-850 text-xs font-mono placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                />
              </div>

              {/* ZipAlign Path */}
              <div className="md:col-span-2">
                <label className="block text-[10px] font-bold text-gray-655 uppercase tracking-wider mb-1">
                  Custom ZipAlign Executable path
                </label>
                <input
                  type="text"
                  placeholder="e.g. /android-sdk/build-tools/30.0.3/zipalign"
                  value={options.zipAlignPath}
                  onChange={(e) => onUpdateOptions({ zipAlignPath: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-lg border border-gray-205 bg-white text-gray-855 text-xs font-mono placeholder-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none"
                />
              </div>

            </div>
          </div>
        )}
      </div>
    </div>
  );
}
