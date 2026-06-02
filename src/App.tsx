import React, { useState, useEffect } from 'react';
import { 
  Calculator, Shield, ShieldCheck, Key, FilePlus, Heart, Lock, 
  Trash2, FileText, Film, Eye, EyeOff, Check, FolderLock, Plus, 
  Download, Globe, ChevronLeft, ChevronRight, RotateCcw, Search,
  Phone, Mail, FileCheck, PhoneCall, BookOpen, Fingerprint, RefreshCcw,
  ExternalLink, Code, Folder, CornerDownRight, Database, Code2, AlertTriangle, File
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ANDROID_FILES } from './data';
import { VaultFile, PrivateContact, LauncherApp } from './types';

export default function App() {
  // Navigation State: 'calculator' | 'vault_dashboard' | 'browser' | 'code_viewer'
  const [currentScreen, setCurrentScreen] = useState<'calculator' | 'vault_dashboard' | 'browser' | 'code_viewer'>('calculator');
  
  // SECURE DECOY STATS (Calculator State)
  const [calcDisplay, setCalcDisplay] = useState('0');
  const [calcEquation, setCalcEquation] = useState('');
  const [secretPIN, setSecretPIN] = useState('7777'); // Built-in decoy trigger PIN
  const [pinChangeMode, setPinChangeMode] = useState(false);
  const [newPinCandidate, setNewPinCandidate] = useState('');
  const [isScientfic, setIsScientific] = useState(false);

  // DECORY CONVERTERS
  const [converterTab, setConverterTab] = useState<'none' | 'unit' | 'currency'>('none');
  const [unitType, setUnitType] = useState<'length' | 'weight' | 'temp'>('length');
  const [unitValue, setUnitValue] = useState<string>('1');
  const [unitFrom, setUnitFrom] = useState<string>('m');
  const [unitTo, setUnitTo] = useState<string>('km');
  const [currencyValue, setCurrencyValue] = useState<string>('1');
  const [currencyFrom, setCurrencyFrom] = useState<string>('USD');
  const [currencyTo, setCurrencyTo] = useState<string>('EUR');

  // VAULT STORAGE STATES (Persistent on memory)
  const [vaultFiles, setVaultFiles] = useState<VaultFile[]>([
    { id: '1', name: 'passport_scan.pdf', type: 'pdf', size: 1048576, data: 'encrypted_binary_mock', isEncrypted: true, addedAt: '2026-06-01' },
    { id: '2', name: 'family_holiday_photo.jpg', type: 'photo', size: 2430291, data: 'https://images.unsplash.com/photo-1540553016722-983e48a2cd10?q=80&w=800&auto=format&fit=crop', isEncrypted: true, addedAt: '2026-05-29' },
    { id: '3', name: 'covert_deal_video.mp4', type: 'video', size: 28401923, data: 'https://assets.mixkit.co/videos/preview/mixkit-forest-stream-in-the-sunlight-529-large.mp4', isEncrypted: true, addedAt: '2026-05-25' },
  ]);
  const [contacts, setContacts] = useState<PrivateContact[]>([
    { id: '1', name: 'Private Lawyer', phone: '+1 (555) 304-4921', email: 'counselor@secured.law', notes: 'Call only under secure sandbox mode.' },
    { id: '2', name: 'Asset Handler', phone: '+41 22 555-8291', email: 'swiss_escrow@anonymous.ch', notes: 'Handles overseas safe-deposit assets.' },
  ]);
  const [customApps, setCustomApps] = useState<LauncherApp[]>([
    { id: '1', name: 'Telegram', packageName: 'org.telegram.messenger', icon: 'Mail', isHidden: true, category: 'Messaging' },
    { id: '2', name: 'Binance', packageName: 'com.binance.dev', icon: 'Shield', isHidden: true, category: 'Crypto' },
    { id: '3', name: 'ProtonMail', packageName: 'ch.protonmail.android', icon: 'Lock', isHidden: false, category: 'Email' }
  ]);

  // PRIVATE COMPANION BROWSER STATE
  const [browserUrl, setBrowserUrl] = useState('https://duckduckgo.com');
  const [browserInput, setBrowserInput] = useState('https://duckduckgo.com');
  const [browserHistory, setBrowserHistory] = useState<string[]>(['https://duckduckgo.com']);
  const [historyPointer, setHistoryPointer] = useState(0);
  const [downloadProgress, setDownloadProgress] = useState<number | null>(null);
  const [downloadFileName, setDownloadFileName] = useState('');
  const [browserLogs, setBrowserLogs] = useState<string[]>([]);
  const [browserLoading, setBrowserLoading] = useState(false);

  // VAULT EXPLORER CONTROL
  const [currentVaultSection, setCurrentVaultSection] = useState<'all' | 'photos' | 'videos' | 'documents' | 'contacts' | 'apps'>('all');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('kotlin');
  const [viewingFilePayload, setViewingFilePayload] = useState<VaultFile | null>(null);
  const [showPinSetupModal, setShowPinSetupModal] = useState(false);
  const [androidCodeTab, setAndroidCodeTab] = useState<keyof typeof ANDROID_FILES>('encryptionUtils');

  // NEW FILE/CREATOR MODEL STATE
  const [newContactName, setNewContactName] = useState('');
  const [newContactPhone, setNewContactPhone] = useState('');
  const [newContactEmail, setNewContactEmail] = useState('');
  const [newContactNotes, setNewContactNotes] = useState('');

  const [newFileName, setNewFileName] = useState('');
  const [newFileType, setNewFileType] = useState<'photo' | 'video' | 'pdf'>('photo');
  const [newFileUrl, setNewFileUrl] = useState('');

  // BIOMETRIC AND SECURITY ALERTS
  const [securityLogs, setSecurityLogs] = useState<string[]>([
    'KeyStore initialized with hardware-backed AES-256 standard.',
    'Decoy surface calculator operational. Secret trigger hooked to `=` key.'
  ]);

  const [selectedCodeFile, setSelectedCodeFile] = useState<string>('CryptoEngine.kt');

  const addSecurityLog = (msg: string) => {
    setSecurityLogs(prev => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev]);
  };

  // CALCULATOR LOGIC ENGINE
  const handleCalcClick = (val: string) => {
    if (val === 'C') {
      setCalcDisplay('0');
      setCalcEquation('');
    } else if (val === '=') {
      // SECRET TRIGGER GATEWAY
      if (calcDisplay === secretPIN) {
        addSecurityLog('Decoy key-sequence detected. Triggering KeyStore authentication protocol.');
        setCurrentScreen('vault_dashboard');
        return;
      }

      try {
        // Safe evaluation parser
        const sanitized = calcDisplay.replace(/×/g, '*').replace(/÷/g, '/');
        const result = eval(sanitized);
        setCalcEquation(calcDisplay + ' =');
        setCalcDisplay(String(result));
        addSecurityLog(`Evaluated calculation: ${sanitized} = ${result}`);
      } catch (err) {
        setCalcDisplay('Error');
      }
    } else {
      if (calcDisplay === '0' || calcDisplay === 'Error') {
        setCalcDisplay(val);
      } else {
        setCalcDisplay(prev => prev + val);
      }
    }
  };

  // MOCK MEDIA FILE UPLOAD IN BROWSER / VAULT
  const handleAddNewFile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFileName) return;

    // Default high-quality placeholder images/files if no URL supplied
    let finalUrl = newFileUrl;
    if (!finalUrl) {
      if (newFileType === 'photo') {
        finalUrl = 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop';
      } else {
        finalUrl = 'https://assets.mixkit.co/videos/preview/mixkit-forest-stream-in-the-sunlight-529-large.mp4';
      }
    }

    const newF: VaultFile = {
      id: String(Date.now()),
      name: newFileName + (newFileType === 'photo' ? '.jpg' : newFileType === 'video' ? '.mp4' : '.pdf'),
      type: newFileType === 'pdf' ? 'pdf' : newFileType === 'photo' ? 'photo' : 'video',
      size: Math.floor(Math.random() * 5000000) + 100000,
      data: finalUrl,
      isEncrypted: true,
      addedAt: new Date().toISOString().split('T')[0]
    };

    setVaultFiles(prev => [newF, ...prev]);
    addSecurityLog(`Successfully encrypted ${newF.name} via AES-256 and committed to protected storage.`);
    // Reset forms
    setNewFileName('');
    setNewFileUrl('');
  };

  const handleAddNewContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContactName || !newContactPhone) return;

    const newC: PrivateContact = {
      id: String(Date.now()),
      name: newContactName,
      phone: newContactPhone,
      email: newContactEmail,
      notes: newContactNotes
    };

    setContacts(prev => [newC, ...prev]);
    addSecurityLog(`Secured new private contact entry [${newContactName}] inside internal database.`);
    setNewContactName('');
    setNewContactPhone('');
    setNewContactEmail('');
    setNewContactNotes('');
  };

  // SIMULATE CHROMIUM DOWNLOAD MANAGER GATED INTO SECRET DIRECTORIES
  const triggerBrowserDownload = (mediaUrl: string, type: 'photo' | 'video' | 'pdf') => {
    setDownloadProgress(10);
    const parsedName = mediaUrl.substring(mediaUrl.lastIndexOf('/') + 1) || 'downloaded_asset';
    setDownloadFileName(parsedName);
    
    // Simulate Kotlin stream bytes update
    const interval = setInterval(() => {
      setDownloadProgress(prev => {
        if (prev === null) return null;
        if (prev >= 100) {
          clearInterval(interval);
          
          // Inject into state on finish
          const fileId = String(Date.now());
          const nameWithExt = parsedName.includes('.') ? parsedName : parsedName + (type === 'photo' ? '.jpg' : '.mp4');
          
          setVaultFiles(v => [
            {
              id: fileId,
              name: nameWithExt,
              type: type,
              size: Math.floor(Math.random() * 3000000) + 500000,
              data: mediaUrl,
              isEncrypted: true,
              addedAt: new Date().toISOString().split('T')[0]
            },
            ...v
          ]);
          
          addSecurityLog(`Secure Download Complete: [${nameWithExt}] parsed dynamically and encrypted to sandboxed folder.`);
          setTimeout(() => setDownloadProgress(null), 1500);
          return 100;
        }
        return prev + 30;
      });
    }, 400);
  };

  // BROWSER NAVIGATION ENGINE
  const handleBrowserSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let target = browserInput;
    if (!target.startsWith('http://') && !target.startsWith('https://')) {
      target = 'https://' + target;
    }
    setBrowserUrl(target);
    setBrowserInput(target);
    
    // Add to history state
    const newHistory = [...browserHistory.slice(0, historyPointer + 1), target];
    setBrowserHistory(newHistory);
    setHistoryPointer(newHistory.length - 1);
    addSecurityLog(`Incognito Navigator navigated to proxy: ${target}`);
  };

  const handleBrowserBack = () => {
    if (historyPointer > 0) {
      const nextPointer = historyPointer - 1;
      setHistoryPointer(nextPointer);
      setBrowserUrl(browserHistory[nextPointer]);
      setBrowserInput(browserHistory[nextPointer]);
    }
  };

  const handleBrowserForward = () => {
    if (historyPointer < browserHistory.length - 1) {
      const nextPointer = historyPointer + 1;
      setHistoryPointer(nextPointer);
      setBrowserUrl(browserHistory[nextPointer]);
      setBrowserInput(browserHistory[nextPointer]);
    }
  };

  // APP HIDING TOGGLE (Device-level Component suppression or root SU commands)
  const toggleAppHiddenStatus = (appId: string) => {
    setCustomApps(prev => prev.map(app => {
      if (app.id === appId) {
        const nextState = !app.isHidden;
        addSecurityLog(`Dispatched PM component override for [${app.packageName}]: state -> ${nextState ? 'DISABLED (Hidden)' : 'ENABLED (Visible)'}`);
        return { ...app, isHidden: nextState };
      }
      return app;
    }));
  };

  // UNIT CONVERTER ENGINE
  const computeUnitConversion = (): string => {
    const val = parseFloat(unitValue) || 0;
    if (unitType === 'length') {
      // meters to kilometers
      if (unitFrom === 'm' && unitTo === 'km') return (val / 1000).toFixed(4);
      if (unitFrom === 'km' && unitTo === 'm') return (val * 1000).toFixed(2);
      if (unitFrom === unitTo) return val.toString();
    } else if (unitType === 'weight') {
      // kg to lbs
      if (unitFrom === 'kg' && unitTo === 'lbs') return (val * 2.20462).toFixed(2);
      if (unitFrom === 'lbs' && unitTo === 'kg') return (val / 2.20462).toFixed(2);
      if (unitFrom === unitTo) return val.toString();
    } else if (unitType === 'temp') {
      // Celsius to Fahrenheit
      if (unitFrom === 'C' && unitTo === 'F') return ((val * 9/5) + 32).toFixed(1);
      if (unitFrom === 'F' && unitTo === 'C') return (((val - 32) * 5/9)).toFixed(1);
      if (unitFrom === unitTo) return val.toString();
    }
    return '0';
  };

  // CURRENCY CONVERSION ENGINE
  const computeCurrencyConversion = (): string => {
    const val = parseFloat(currencyValue) || 0;
    const rates: { [key: string]: number } = {
      'USD': 1.0,
      'EUR': 0.92,
      'GBP': 0.78,
      'CAD': 1.36,
      'JPY': 156.4
    };
    const rateFrom = rates[currencyFrom] || 1;
    const rateTo = rates[currencyTo] || 1;
    const baseValue = val / rateFrom;
    return (baseValue * rateTo).toFixed(2);
  };  return (
    <div className="min-h-screen bg-[#09090b] font-sans text-zinc-300 antialiased flex flex-col md:flex-row pb-6 md:pb-0">
      
      {/* SIDEBAR FOR APP SECTIONS / CONFIGS AND SYSTEM LOGS */}
      <div className="w-full md:w-80 lg:w-96 bg-[#121215] border-b md:border-b-0 md:border-r border-white/5 flex flex-col">
        <div className="p-5 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-500/10 rounded-xl text-blue-400 border border-blue-500/20">
              <FolderLock size={20} className="animate-pulse" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-zinc-100 tracking-tight flex items-center gap-1.5">
                Calculator Vault
                <span className="text-[10px] bg-blue-500/10 text-blue-400 border border-blue-500/20 px-1.5 py-0.5 rounded-full font-mono font-medium">
                  Android IDE
                </span>
              </h2>
              <p className="text-[11px] text-zinc-400">Security Decoy & Hardware Vault</p>
            </div>
          </div>
        </div>

        {/* CONTROLS */}
        <div className="p-4 border-b border-white/5 bg-black/15 text-xs">
          <div className="font-semibold text-zinc-400 tracking-wider uppercase text-[10px] mb-3 flex items-center justify-between">
            <span>Secure Controls</span>
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-ping"></span>
          </div>
          
          <div className="space-y-2">
            <button 
              onClick={() => setCurrentScreen('calculator')}
              className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-all outline-none cursor-pointer ${
                currentScreen === 'calculator' 
                ? 'bg-blue-500/10 text-blue-400 border-blue-500/30 font-medium shadow-[0_0_15px_rgba(59,130,246,0.05)]' 
                : 'bg-[#18181b] border-white/5 text-zinc-400 hover:bg-zinc-800/40 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-2">
                <Calculator size={14} />
                <span>Surface Calculator</span>
              </div>
              <span className="text-[10px] font-mono px-1.5 py-0.25 bg-[#27272a] text-zinc-400 border border-white/5 rounded">
                Decoy Mode
              </span>
            </button>

            <button 
              onClick={() => {
                addSecurityLog('Triggered system administrator bypass route for simulated testing.');
                setCurrentScreen('vault_dashboard');
              }}
              className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-all outline-none cursor-pointer ${
                currentScreen === 'vault_dashboard' 
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 font-medium shadow-[0_0_15px_rgba(16,185,129,0.05)]' 
                : 'bg-[#18181b] border-white/5 text-zinc-400 hover:bg-zinc-800/40 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-2">
                <ShieldCheck size={14} />
                <span>Vault Terminal</span>
              </div>
              <span className="text-[10px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.25 rounded">
                7777 + =
              </span>
            </button>

            <button 
              onClick={() => setCurrentScreen('code_viewer')}
              className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-all outline-none cursor-pointer ${
                currentScreen === 'code_viewer' 
                ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30 font-medium shadow-[0_0_15px_rgba(99,102,241,0.05)]' 
                : 'bg-[#18181b] border-white/5 text-zinc-400 hover:bg-zinc-800/40 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-2">
                <Code size={14} />
                <span>Android Source Code</span>
              </div>
              <span className="text-[10px] bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-1.5 py-0.25 rounded font-mono">
                Kotlin/XML
              </span>
            </button>
          </div>
        </div>

        {/* VAULT PIN CONFIGURATION */}
        <div className="p-4 border-b border-white/5">
          <div className="font-semibold text-zinc-405 tracking-wider uppercase text-[10px] mb-2 font-mono">
            Decoy Secret Activation PIN
          </div>
          {pinChangeMode ? (
            <div className="space-y-2">
              <input 
                type="text" 
                maxLength={8}
                placeholder="Enter new PIN"
                value={newPinCandidate}
                onChange={(e) => setNewPinCandidate(e.target.value.replace(/\D/g, ''))}
                className="w-full bg-[#0d0d0f] border border-white/5 rounded-xl px-2.5 py-2 text-xs text-center font-mono tracking-widest text-emerald-400 focus:outline-none focus:border-emerald-500/50"
              />
              <div className="flex gap-2">
                <button 
                  onClick={() => {
                    if (newPinCandidate.length >= 4) {
                      setSecretPIN(newPinCandidate);
                      setPinChangeMode(false);
                      setNewPinCandidate('');
                      addSecurityLog(`KeyStore updated dynamic secret activation PIN successfully to: ${newPinCandidate}`);
                    }
                  }}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-[11px] py-1.5 font-semibold cursor-pointer transition-colors"
                >
                  Save
                </button>
                <button 
                  onClick={() => {
                    setPinChangeMode(false);
                    setNewPinCandidate('');
                  }}
                  className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 rounded-lg text-[11px] py-1.5 font-semibold cursor-pointer transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between bg-[#18181b] border border-white/5 p-2.5 rounded-xl">
              <div className="flex flex-col">
                <span className="text-[10px] text-zinc-500 font-mono">Current Code Word</span>
                <span className="text-xs font-mono font-bold tracking-widest text-[#5bc0be] mt-0.5">{secretPIN}</span>
              </div>
              <button 
                onClick={() => setPinChangeMode(true)}
                className="text-[10px] bg-[#27272a] hover:bg-zinc-700 hover:text-white px-2.5 py-1.5 rounded-lg border border-white/5 text-zinc-300 transition-colors cursor-pointer"
              >
                Change PIN
              </button>
            </div>
          )}
        </div>

        {/* SECURITY REALTIME LOGS PANEL */}
        <div className="flex-1 flex flex-col min-h-0 bg-black/10 p-4 justify-end">
          <div className="text-[10px] font-bold text-zinc-500 tracking-wider uppercase mb-2 flex items-center justify-between">
            <span>Hardware HSM Engine Logs</span>
            <Shield size={12} className="text-blue-500/70" />
          </div>
          <div className="bg-[#0d0d0f] border border-white/5 rounded-xl p-3 font-mono text-[10px] leading-relaxed text-zinc-400 space-y-1.5 h-44 overflow-y-auto min-h-[140px] focus:outline-none">
            {securityLogs.map((log, index) => (
              <div key={index} className="border-b border-white/5 pb-1.5 pt-0.5 last:border-0">
                <span className="text-blue-500">&gt; </span>{log}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CORE WORKSPACE SCREEN CONTAINER */}
      <div className="flex-1 flex flex-col bg-[#09090b] min-w-0">
        <AnimatePresence mode="wait">
                   {/* SCREEN 1: DECOY SYSTEM CALCULATOR AND UNIT/CURRENCY RECON CONVERTER */}
          {currentScreen === 'calculator' && (
            <motion.div 
              key="calc"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="flex-1 flex flex-col lg:flex-row p-4 lg:p-6 gap-6 justify-center items-center max-w-6xl mx-auto w-full"
            >
              {/* THE MOBILE DEVICE DECOY OUTER FRAME */}
              <div className="relative bg-[#121215] border-[7px] border-[#222226] rounded-[44px] w-full max-w-[340px] aspect-[9/19] flex flex-col overflow-hidden shadow-2xl p-4 shrink-0 shadow-black/80 ring-1 ring-white/5">
                {/* Speaker Grill / Dynamic Notch */}
                <div className="absolute top-[10px] left-1/2 transform -translate-x-1/2 w-28 h-4.5 bg-[#1c1c20] rounded-full flex items-center justify-center gap-1 border border-white/5">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500/40 border border-blue-500/20"></div>
                  <div className="w-10 h-1 bg-zinc-700/60 rounded-full"></div>
                </div>

                {/* Subtitle Badge showing device target */}
                <div className="text-center text-[10px] font-mono tracking-widest text-zinc-500 mt-2">
                  HARDWARE SECURE CONTAINER
                </div>

                {/* CALCULATOR DISPLAY */}
                <div className="flex-1 flex flex-col justify-end text-right px-3 py-4 min-h-0">
                  <div className="text-xs font-mono text-zinc-500 h-5 mb-1 truncate">{calcEquation}</div>
                  <div className="text-3xl font-light font-mono text-white tracking-normal truncate select-all">{calcDisplay}</div>
                </div>

                {/* CALCULATOR INTERPRETER KEYPAD */}
                <div className="grid grid-cols-4 gap-2 pb-4">
                  
                  {/* Row 0 (Advanced scientific expansion toggled via dynamic layout modifier) */}
                  <button onClick={() => { setIsScientific(!isScientfic); addSecurityLog(`Scientific keyboard mode: ${!isScientfic ? 'ENABLED' : 'DISABLED'}`); }} className="grid col-span-2 text-xs font-mono font-semibold bg-[#1a1a1e] hover:bg-zinc-800 text-zinc-300 py-3.5 rounded-2xl border border-white/5 transition-colors cursor-pointer">
                    {isScientfic ? "Basic Menu" : "Scientific Matrix"}
                  </button>
                  <button onClick={() => setConverterTab(converterTab === 'unit' ? 'none' : 'unit')} className={`text-[10px] font-mono font-semibold py-3.5 rounded-2xl border transition-colors cursor-pointer ${converterTab === 'unit' ? 'bg-blue-500/10 text-blue-400 border-blue-500/25' : 'bg-[#1a1a1e] hover:bg-zinc-800 text-zinc-400 border-white/5'}`}>
                    Units
                  </button>
                  <button onClick={() => setConverterTab(converterTab === 'currency' ? 'none' : 'currency')} className={`text-[10px] font-mono font-semibold py-3.5 rounded-2xl border transition-colors cursor-pointer ${converterTab === 'currency' ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/25' : 'bg-[#1a1a1e] hover:bg-zinc-800 text-zinc-400 border-white/5'}`}>
                    Fx
                  </button>

                  {/* Expanded Trig Ops row when Active */}
                  {isScientfic && (
                    <>
                      <button onClick={() => setCalcDisplay(prev => Math.sin(parseFloat(prev) || 0).toFixed(6))} className="text-xs font-mono font-semibold bg-[#0d0d0f] text-blue-400 py-3 rounded-2xl border border-white/5 cursor-pointer">sin</button>
                      <button onClick={() => setCalcDisplay(prev => Math.cos(parseFloat(prev) || 0).toFixed(6))} className="text-xs font-mono font-semibold bg-[#0d0d0f] text-blue-400 py-3 rounded-2xl border border-white/5 cursor-pointer">cos</button>
                      <button onClick={() => setCalcDisplay(prev => Math.log10(parseFloat(prev) || 0).toFixed(6))} className="text-xs font-mono font-semibold bg-[#0d0d0f] text-blue-400 py-3 rounded-2xl border border-white/5 cursor-pointer">log</button>
                      <button onClick={() => setCalcDisplay(prev => Math.sqrt(parseFloat(prev) || 0).toFixed(6))} className="text-xs font-mono font-semibold bg-[#0d0d0f] text-blue-400 py-3 rounded-2xl border border-white/5 cursor-pointer">√</button>
                    </>
                  )}

                  {/* Core Matrix */}
                  <button onClick={() => handleCalcClick('C')} className="text-sm font-mono font-bold bg-amber-500/10 hover:bg-amber-500/15 border border-amber-500/25 text-amber-500 py-3.5 rounded-2xl cursor-pointer">C</button>
                  <button onClick={() => handleCalcClick('(')} className="text-sm font-mono font-semibold bg-[#1a1a1e] hover:bg-zinc-850 border border-white/5 text-zinc-400 py-3.5 rounded-2xl cursor-pointer">(</button>
                  <button onClick={() => handleCalcClick(')')} className="text-xs font-mono font-semibold bg-[#1a1a1e] hover:bg-zinc-850 border border-white/5 text-zinc-400 py-3.5 rounded-2xl cursor-pointer">)</button>
                  <button onClick={() => handleCalcClick('/')} className="text-sm font-mono font-semibold bg-[#1c1c20] hover:bg-zinc-800 border border-white/5 text-blue-400 py-3.5 rounded-2xl cursor-pointer">÷</button>

                  <button onClick={() => handleCalcClick('7')} className="text-sm font-mono font-semibold bg-[#1e1e22] hover:bg-zinc-800 text-zinc-100 py-3.5 rounded-2xl border border-white/5 cursor-pointer">7</button>
                  <button onClick={() => handleCalcClick('8')} className="text-sm font-mono font-semibold bg-[#1e1e22] hover:bg-zinc-800 text-zinc-100 py-3.5 rounded-2xl border border-white/5 cursor-pointer">8</button>
                  <button onClick={() => handleCalcClick('9')} className="text-sm font-mono font-semibold bg-[#1e1e22] hover:bg-zinc-800 text-zinc-100 py-3.5 rounded-2xl border border-white/5 cursor-pointer">9</button>
                  <button onClick={() => handleCalcClick('*')} className="text-sm font-mono font-semibold bg-[#1c1c20] hover:bg-zinc-800 border border-white/5 text-blue-400 py-3.5 rounded-2xl cursor-pointer">×</button>

                  <button onClick={() => handleCalcClick('4')} className="text-sm font-mono font-semibold bg-[#1e1e22] hover:bg-zinc-800 text-zinc-100 py-3.5 rounded-2xl border border-white/5 cursor-pointer">4</button>
                  <button onClick={() => handleCalcClick('5')} className="text-sm font-mono font-semibold bg-[#1e1e22] hover:bg-zinc-800 text-zinc-100 py-3.5 rounded-2xl border border-white/5 cursor-pointer">5</button>
                  <button onClick={() => handleCalcClick('6')} className="text-sm font-mono font-semibold bg-[#1e1e22] hover:bg-zinc-800 text-zinc-100 py-3.5 rounded-2xl border border-white/5 cursor-pointer">6</button>
                  <button onClick={() => handleCalcClick('-')} className="text-sm font-mono font-semibold bg-[#1c1c20] hover:bg-zinc-800 border border-white/5 text-blue-400 py-3.5 rounded-2xl cursor-pointer">-</button>

                  <button onClick={() => handleCalcClick('1')} className="text-sm font-mono font-semibold bg-[#1e1e22] hover:bg-zinc-800 text-zinc-100 py-3.5 rounded-2xl border border-white/5 cursor-pointer">1</button>
                  <button onClick={() => handleCalcClick('2')} className="text-sm font-mono font-semibold bg-[#1e1e22] hover:bg-zinc-800 text-zinc-100 py-3.5 rounded-2xl border border-white/5 cursor-pointer">2</button>
                  <button onClick={() => handleCalcClick('3')} className="text-sm font-mono font-semibold bg-[#1e1e22] hover:bg-zinc-800 text-zinc-100 py-3.5 rounded-2xl border border-white/5 cursor-pointer">3</button>
                  <button onClick={() => handleCalcClick('+')} className="text-sm font-mono font-semibold bg-[#1c1c20] hover:bg-zinc-800 border border-white/5 text-blue-400 py-3.5 rounded-2xl cursor-pointer">+</button>

                  {/* Vault Entry Gateway */}
                  <button onClick={() => handleCalcClick('0')} className="text-sm font-mono font-semibold bg-[#1e1e22] hover:bg-zinc-800 text-zinc-100 py-3.5 rounded-2xl border border-white/5 cursor-pointer">0</button>
                  <button onClick={() => handleCalcClick('.')} className="text-sm font-mono font-semibold bg-[#1e1e22] hover:bg-zinc-800 text-zinc-100 py-3.5 rounded-2xl border border-white/5 cursor-pointer">.</button>
                  <button 
                    onClick={() => {
                      addSecurityLog('Biometric activation command captured via screen button.');
                      setCurrentScreen('vault_dashboard');
                    }}
                    className="text-xs bg-blue-500/10 hover:bg-blue-500/15 border border-blue-500/25 text-blue-400 py-3.5 rounded-2xl flex items-center justify-center cursor-pointer transition-colors"
                    title="Simulate Fingerprint Unlock"
                  >
                    <Fingerprint size={16} />
                  </button>
                  <button onClick={() => handleCalcClick('=')} className="text-sm font-mono font-bold bg-blue-600 hover:bg-blue-500 text-white py-3.5 rounded-2xl shadow-lg shadow-blue-500/20 border border-blue-400/20 cursor-pointer transition-all">=</button>
                </div>

                {/* Simulated Android System Navigation Bar */}
                <div className="h-6 flex items-center justify-center gap-12 border-t border-white/5 mt-1 select-none">
                  <div className="w-3.5 h-3.5 border border-zinc-600 rounded-sm"></div>
                  <div className="w-4 h-4 border border-zinc-600 rounded-full"></div>
                  <div className="w-1.5 h-4 border-r border-l border-zinc-650 transform rotate-45"></div>
                </div>
              </div>

              {/* INTEGRATED DECOY ADVANCED CONVERTER UTILITY DRAWER */}
              <div className="flex-1 w-full bg-[#121215] p-6 rounded-3xl border border-white/5 shadow-xl max-w-md">
                <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-3">
                  <RefreshCcw size={16} className="text-blue-400 animate-spin-slow" />
                  <h3 className="text-sm font-semibold tracking-tight text-zinc-100">Complementary Decoy Converter Modules</h3>
                </div>

                {converterTab === 'none' && (
                  <div className="text-center py-12 text-zinc-500">
                    <p className="text-xs font-mono text-zinc-400">No active converter selected.</p>
                    <p className="text-[11px] text-zinc-500 leading-relaxed mt-2.5">
                      Tap <span className="font-bold border border-white/5 bg-[#18181b] text-blue-400 px-1.5 py-0.5 rounded font-mono">Units</span> or <span className="font-bold border border-white/5 bg-[#18181b] text-indigo-400 px-1.5 py-0.5 rounded font-mono">Fx</span> buttons on the decoy calculator layout to open live unit translation or currency exchange sub-drawers. This serves as a secondary decoy mechanism that satisfies system checker profiles.
                    </p>
                  </div>
                )}

                {converterTab === 'unit' && (
                  <div className="space-y-4">
                    <div className="flex bg-[#0d0d0f] rounded-xl border border-white/5 p-1">
                      <button 
                        onClick={() => { setUnitType('length'); setUnitFrom('m'); setUnitTo('km'); }}
                        className={`flex-1 text-[11px] py-1.5 rounded-lg transition-colors cursor-pointer font-mono ${unitType === 'length' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20 font-medium' : 'text-zinc-500 hover:text-zinc-300'}`}
                      >
                        Length (m/km)
                      </button>
                      <button 
                        onClick={() => { setUnitType('weight'); setUnitFrom('kg'); setUnitTo('lbs'); }}
                        className={`flex-1 text-[11px] py-1.5 rounded-lg transition-colors cursor-pointer font-mono ${unitType === 'weight' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20 font-medium' : 'text-zinc-500 hover:text-zinc-300'}`}
                      >
                        Weight (kg/lbs)
                      </button>
                      <button 
                        onClick={() => { setUnitType('temp'); setUnitFrom('C'); setUnitTo('F'); }}
                        className={`flex-1 text-[11px] py-1.5 rounded-lg transition-colors cursor-pointer font-mono ${unitType === 'temp' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20 font-medium' : 'text-zinc-500 hover:text-zinc-300'}`}
                      >
                        Temperature
                      </button>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <label className="block text-[10px] text-zinc-500 uppercase tracking-widest mb-1.5 font-mono">From Quantity</label>
                        <div className="flex gap-2">
                          <input 
                            type="number" 
                            className="flex-1 bg-[#0d0d0f] border border-white/5 rounded-xl px-3 py-2 text-xs text-zinc-100 focus:outline-none focus:border-blue-500/50"
                            value={unitValue}
                            onChange={(e) => setUnitValue(e.target.value)}
                          />
                          <span className="bg-[#1e1e22] border border-white/5 px-4 py-2 text-xs rounded-xl text-zinc-400 flex items-center font-mono">
                            {unitFrom}
                          </span>
                        </div>
                      </div>

                      <div className="text-center text-zinc-500 text-[10px] font-mono py-0.5">↓ conversion execution ↓</div>

                      <div>
                        <label className="block text-[10px] text-zinc-500 uppercase tracking-widest mb-1.5 font-mono">Output Results</label>
                        <div className="flex gap-2">
                          <div className="flex-1 bg-[#0d0d0f] border border-white/5 rounded-xl px-3 py-2 text-xs text-blue-400 font-mono flex items-center">
                            {computeUnitConversion()}
                          </div>
                          <span className="bg-[#1e1e22] border border-white/5 px-4 py-2 text-xs rounded-xl text-blue-400/80 flex items-center font-mono">
                            {unitTo}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {converterTab === 'currency' && (
                  <div className="space-y-4">
                    <div className="bg-indigo-500/5 border border-indigo-500/10 p-3 rounded-xl mb-2 flex items-start gap-2">
                      <Shield className="text-indigo-400 shrink-0 mt-0.5" size={12} />
                      <p className="text-[10px] text-indigo-300 leading-normal">
                        Decoy Fx rates synced securely from secure API backend container. Encrypted proxy hides origin coordinates from carrier tracers.
                      </p>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <label className="block text-[10px] text-zinc-500 uppercase tracking-widest mb-1.25 font-mono">Currency Value</label>
                        <div className="flex gap-2">
                          <input 
                            type="number" 
                            className="flex-1 bg-[#0d0d0f] border border-white/5 rounded-xl px-3 py-2.5 text-xs text-zinc-200 focus:outline-none focus:border-indigo-500/50"
                            value={currencyValue}
                            onChange={(e) => setCurrencyValue(e.target.value)}
                          />
                          <select 
                            value={currencyFrom}
                            onChange={(e) => setCurrencyFrom(e.target.value)}
                            className="bg-[#18181b] border border-white/5 px-2 py-2 text-xs rounded-xl text-zinc-300 focus:outline-none font-mono"
                          >
                            <option value="USD">USD ($)</option>
                            <option value="EUR">EUR (€)</option>
                            <option value="GBP">GBP (£)</option>
                            <option value="CAD">CAD ($)</option>
                            <option value="JPY">JPY (¥)</option>
                          </select>
                        </div>
                      </div>

                      <div className="text-center text-zinc-500 text-[10px] font-mono">↓ computed rates ↓</div>

                      <div>
                        <label className="block text-[10px] text-zinc-500 uppercase tracking-widest mb-1.25 font-mono">Simulated Exchange Amount</label>
                        <div className="flex gap-2">
                          <div className="flex-1 bg-[#0d0d0f] border border-white/5 rounded-xl px-3 py-2.5 text-xs text-indigo-300 font-mono flex items-center">
                            {computeCurrencyConversion()}
                          </div>
                          <select 
                            value={currencyTo}
                            onChange={(e) => setCurrencyTo(e.target.value)}
                            className="bg-[#18181b] border border-white/5 px-2 py-2 text-xs rounded-xl text-zinc-300 focus:outline-none font-mono"
                          >
                            <option value="USD">USD ($)</option>
                            <option value="EUR">EUR (€)</option>
                            <option value="GBP">GBP (£)</option>
                            <option value="CAD">CAD ($)</option>
                            <option value="JPY">JPY (¥)</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* SCREEN 2: MAIN HIDDEN VAULT DASHBOARD CORES */}
          {currentScreen === 'vault_dashboard' && (
            <motion.div 
              key="vault"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="flex-1 flex flex-col p-6 max-w-7xl w-full mx-auto"
            >
              <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between border-b border-white/5 pb-5 mb-6">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="p-1 px-2.5 rounded-full text-[10px] font-mono bg-red-500/10 text-red-400 border border-red-500/20 flex items-center gap-1.5 font-medium">
                      <Lock size={10} />
                      VAULT ACTIVE (SANDBOXED SENSITIVE INSTANCE)
                    </span>
                  </div>
                  <h1 className="text-xl font-bold tracking-tight text-white mt-2 flex items-center gap-2">
                    Private Folder Explorer
                    <span className="text-xs bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-lg border border-white/5 font-mono font-medium">
                      AES-256 System
                    </span>
                  </h1>
                  <p className="text-xs text-zinc-400 mt-1">Direct memory manipulation. Hardware KeyStore encryption online.</p>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <button 
                    onClick={() => {
                      addSecurityLog('Decoy locked. Relocating back to calculator overlay.');
                      setCurrentScreen('calculator');
                    }}
                    className="flex-1 sm:flex-initial bg-amber-600/15 hover:bg-amber-600/25 text-amber-500 font-semibold py-2 px-4 rounded-xl text-xs flex items-center justify-center gap-2 border border-amber-500/20 transition-all cursor-pointer"
                  >
                    <EyeOff size={14} />
                    <span>Emergency Lock (Back to Calculator)</span>
                  </button>
                  <button 
                    onClick={() => setCurrentScreen('browser')}
                    className="flex-1 sm:flex-initial bg-blue-600 hover:bg-blue-500 text-white font-semibold py-2 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-blue-500/10 cursor-pointer border border-blue-400/20"
                  >
                    <Globe size={14} />
                    <span>Private Browser Proxy</span>
                  </button>
                </div>
              </div>

              {/* TWO PANEL FOLDER VIEW: FILTER TABS VS CONTENT CONTAINERS */}
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1 min-h-0">
                
                {/* VAULT SECTIONS SELECTOR COLUMN */}
                <div className="space-y-1.5 lg:col-span-1 bg-[#121215] p-4 rounded-2xl border border-white/5 flex lg:flex-col gap-1 overflow-x-auto lg:overflow-x-visible w-full shrink-0">
                  <span className="hidden lg:block text-[9px] font-bold text-zinc-500 uppercase tracking-widest font-mono mb-2">Vault Directories</span>
                  
                  <button 
                    onClick={() => setCurrentVaultSection('all')}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs text-left cursor-pointer transition-all outline-none border border-transparent ${currentVaultSection === 'all' ? 'bg-blue-500/10 border-blue-500/25 text-blue-400 font-semibold shadow-[0_0_15px_rgba(59,130,246,0.03)]' : 'text-zinc-400 hover:bg-zinc-800/40 hover:text-zinc-200'}`}
                  >
                    <Folder size={14} />
                    <span>All Encrypted Files</span>
                    <span className="ml-auto font-mono text-[10px] bg-black/30 px-1.5 rounded text-zinc-500 border border-white/5">{vaultFiles.length}</span>
                  </button>

                  <button 
                    onClick={() => setCurrentVaultSection('photos')}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs text-left cursor-pointer transition-all outline-none border border-transparent ${currentVaultSection === 'photos' ? 'bg-blue-500/10 border-blue-500/25 text-blue-400 font-semibold shadow-[0_0_15px_rgba(59,130,246,0.03)]' : 'text-zinc-400 hover:bg-zinc-800/40 hover:text-zinc-200'}`}
                  >
                    <Eye size={14} />
                    <span>Secure Photo Gallery</span>
                    <span className="ml-auto font-mono text-[10px] bg-black/30 px-1.5 rounded text-zinc-500 border border-white/5">
                      {vaultFiles.filter(f => f.type === 'photo').length}
                    </span>
                  </button>

                  <button 
                    onClick={() => setCurrentVaultSection('videos')}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs text-left cursor-pointer transition-all outline-none border border-transparent ${currentVaultSection === 'videos' ? 'bg-blue-500/10 border-blue-500/25 text-blue-400 font-semibold shadow-[0_0_15px_rgba(59,130,246,0.03)]' : 'text-zinc-400 hover:bg-zinc-800/40 hover:text-zinc-200'}`}
                  >
                    <Film size={14} />
                    <span>Private Video Vault</span>
                    <span className="ml-auto font-mono text-[10px] bg-black/30 px-1.5 rounded text-zinc-500 border border-white/5">
                      {vaultFiles.filter(f => f.type === 'video').length}
                    </span>
                  </button>

                  <button 
                    onClick={() => setCurrentVaultSection('documents')}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs text-left cursor-pointer transition-all outline-none border border-transparent ${currentVaultSection === 'documents' ? 'bg-blue-500/10 border-blue-500/25 text-blue-400 font-semibold shadow-[0_0_15px_rgba(59,130,246,0.03)]' : 'text-zinc-400 hover:bg-zinc-800/40 hover:text-zinc-200'}`}
                  >
                    <FileText size={14} />
                    <span>Secret Document PDF</span>
                    <span className="ml-auto font-mono text-[10px] bg-black/30 px-1.5 rounded text-zinc-500 border border-white/5">
                      {vaultFiles.filter(f => f.type === 'pdf').length}
                    </span>
                  </button>

                  <div className="border-t border-white/5 my-2 hidden lg:block"></div>

                  <button 
                    onClick={() => setCurrentVaultSection('contacts')}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs text-left cursor-pointer transition-all outline-none border border-transparent ${currentVaultSection === 'contacts' ? 'bg-blue-500/10 border-blue-500/25 text-blue-400 font-semibold shadow-[0_0_15px_rgba(59,130,246,0.03)]' : 'text-zinc-400 hover:bg-zinc-800/40 hover:text-zinc-200'}`}
                  >
                    <Phone size={14} />
                    <span>Sandbox Private Contacts</span>
                    <span className="ml-auto font-mono text-[10px] bg-black/30 px-1.5 rounded text-zinc-500 border border-white/5">{contacts.length}</span>
                  </button>

                  <button 
                    onClick={() => setCurrentVaultSection('apps')}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs text-left cursor-pointer transition-all outline-none border border-transparent ${currentVaultSection === 'apps' ? 'bg-blue-500/10 border-blue-500/25 text-blue-400 font-semibold shadow-[0_0_15px_rgba(59,130,246,0.03)]' : 'text-zinc-400 hover:bg-zinc-800/40 hover:text-zinc-200'}`}
                  >
                    <Shield size={14} />
                    <span>System App Hiding Drawer</span>
                    <span className="ml-auto font-mono text-[10px] bg-black/30 px-1.5 rounded text-zinc-500 border border-white/5">{customApps.length}</span>
                  </button>
                </div>

                {/* DYNAMIC CONTENTS DISPLAY AREA */}
                <div className="lg:col-span-3 flex flex-col gap-6 min-h-0 bg-transparent">
                  
                  {/* METADATA SUMMARY HEADER CONTAINER */}
                  <div className="bg-[#121215] p-5 rounded-2xl border border-white/5 flex flex-col sm:flex-row gap-5 items-start sm:items-center justify-between">
                    <div>
                      <h2 className="text-sm font-semibold text-white uppercase tracking-wider font-mono">
                        Vault Segment: {currentVaultSection === 'all' ? 'All Files' : currentVaultSection}
                      </h2>
                      <p className="text-xs text-zinc-400 mt-1">Files are securely transformed to AES-GCM formats bypassing standard File Explorers.</p>
                    </div>

                    <div className="flex gap-2 w-full sm:w-auto">
                      {currentVaultSection === 'contacts' ? (
                        <div className="text-[10px] text-green-400 bg-green-500/5 border border-green-500/20 p-2.5 rounded-xl leading-tight w-full max-w-sm font-mono">
                          🔐 Contacts stored in SQLite DB wrapped in dynamic crypt hashes.
                        </div>
                      ) : currentVaultSection === 'apps' ? (
                        <div className="text-[10px] text-amber-400 bg-amber-500/5 border border-amber-500/20 p-2.5 rounded-xl leading-tight w-full max-w-sm font-mono">
                          📲 Trigger system shell &apos;pm disable&apos; configurations using local root tokens.
                        </div>
                      ) : (
                        <div className="bg-blue-500/5 border border-blue-500/20 p-2.5 rounded-xl text-[10px] text-blue-400 leading-tight w-full max-w-sm font-mono">
                          🔑 Active AES Key loaded inside isolated memory bounds.
                        </div>
                      )}
                    </div>
                  </div>

                  {/* SUBSECTION VIEWS ON MEMORY GRID */}
                  {currentVaultSection !== 'contacts' && currentVaultSection !== 'apps' && (
                    <div className="space-y-6">
                      
                      {/* FILE CREATION FORM */}
                      <form onSubmit={handleAddNewFile} className="bg-[#121215] p-5 rounded-2xl border border-white/5">
                        <div className="flex items-center gap-2 mb-3">
                          <FilePlus size={16} className="text-emerald-400" />
                          <h4 className="text-xs font-semibold uppercase tracking-widest text-zinc-300 font-mono">Simulate File Encryption Storage Upload</h4>
                        </div>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <div>
                            <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">File Name</label>
                            <input 
                              type="text" 
                              placeholder="confidential_account_file"
                              value={newFileName}
                              onChange={(e) => setNewFileName(e.target.value)}
                              className="w-full bg-[#0d0d0f] border border-white/5 rounded-xl px-2.5 py-2 text-xs text-zinc-200 focus:outline-none focus:border-blue-500/50"
                              required
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Vault Category Type</label>
                            <select 
                              value={newFileType}
                              onChange={(e) => setNewFileType(e.target.value as 'photo' | 'video' | 'pdf')}
                              className="w-full bg-[#0d0d0f] border border-white/5 rounded-xl px-2.5 py-2 text-xs text-zinc-300 focus:outline-none focus:border-blue-500/50 cursor-pointer"
                            >
                              <option value="photo">Photo Image (.jpg)</option>
                              <option value="video">Secret Video (.mp4)</option>
                              <option value="pdf">Confidential PDF Document (.pdf)</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Source Target URL/Path (Optional)</label>
                            <input 
                              type="text" 
                              placeholder="Automatic placeholder generated if left blank"
                              value={newFileUrl}
                              onChange={(e) => setNewFileUrl(e.target.value)}
                              className="w-full bg-[#0d0d0f] border border-white/5 rounded-xl px-2.5 py-2 text-xs text-zinc-200 focus:outline-none focus:border-blue-500/50"
                            />
                          </div>
                        </div>

                        <div className="mt-4 flex justify-end">
                          <button 
                            type="submit" 
                            className="bg-blue-600 hover:bg-blue-500 text-white font-semibold py-2 px-4 rounded-xl text-xs flex items-center gap-1.5 transition-all outline-none border border-blue-400/20 shadow-lg shadow-blue-500/10 cursor-pointer"
                          >
                            <Plus size={14} />
                            Encrypt and Import File to Vault
                          </button>
                        </div>
                      </form>

                      {/* THE FILES GRID LIST */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                        {vaultFiles
                          .filter(file => {
                            if (currentVaultSection === 'photos') return file.type === 'photo';
                            if (currentVaultSection === 'videos') return file.type === 'video';
                            if (currentVaultSection === 'documents') return file.type === 'pdf';
                            return true;
                          })
                          .map(file => (
                            <div key={file.id} className="bg-[#121215] border border-white/5 rounded-2xl overflow-hidden flex flex-col group hover:border-[#31313a] transition-all">
                              {file.type === 'photo' && (
                                <div className="aspect-video bg-[#0d0d0f] relative overflow-hidden flex items-center justify-center">
                                  <img 
                                    src={file.data} 
                                    alt={file.name} 
                                    className="object-cover w-full h-full max-h-40 filter brightness-95 hover:scale-105 transition-transform"
                                    referrerPolicy="no-referrer"
                                  />
                                  <span className="absolute top-2 left-2 bg-blue-500/80 text-white text-[10px] font-mono px-2 py-0.5 rounded-full flex items-center gap-1">
                                    <Shield size={10} /> JPEG Secure
                                  </span>
                                </div>
                              )}

                              {file.type === 'video' && (
                                <div className="aspect-video bg-[#0d0d0f] relative flex items-center justify-center border-b border-white/5">
                                  <div className="text-blue-400 group-hover:scale-110 transition-transform p-3 rounded-full bg-blue-950/60 border border-blue-500/30">
                                    <Film size={20} />
                                  </div>
                                  <span className="absolute top-2 left-2 bg-indigo-500/80 text-white text-[10px] font-mono px-2 py-0.5 rounded-full flex items-center gap-1">
                                    <Shield size={10} /> Stream Encrypted
                                  </span>
                                  <p className="absolute bottom-2 left-2 text-[9px] text-zinc-500 font-mono">{file.name.substring(file.name.length - 8)}</p>
                                </div>
                              )}

                              {file.type === 'pdf' && (
                                <div className="aspect-video bg-[#0d0d0f] relative flex items-center justify-center border-b border-white/5">
                                  <div className="text-amber-400 group-hover:scale-110 transition-transform p-3 rounded-full bg-amber-950/60 border border-amber-500/30">
                                    <FileText size={20} />
                                  </div>
                                  <span className="absolute top-2 left-2 bg-amber-500/80 text-white text-[10px] font-mono px-2 py-0.5 rounded-full flex items-center gap-1">
                                    <Shield size={10} /> PDF Secure
                                  </span>
                                </div>
                              )}

                              <div className="p-4 flex-1 flex flex-col justify-between">
                                <div>
                                  <h4 className="text-xs font-semibold text-zinc-100 truncate font-mono" title={file.name}>{file.name}</h4>
                                  <div className="flex items-center gap-2 mt-1.5 text-[10px] text-zinc-550 font-mono">
                                    <span>{(file.size / (1024 * 1024)).toFixed(2)} MB</span>
                                    <span>•</span>
                                    <span>{file.addedAt}</span>
                                  </div>
                                </div>

                                <div className="flex gap-2 mt-4 pt-3 border-t border-white/5">
                                  {file.type === 'photo' || file.type === 'video' ? (
                                    <button 
                                      onClick={() => {
                                        addSecurityLog(`Retrieved transient memory blob decryption link for [${file.name}].`);
                                        setViewingFilePayload(file);
                                      }}
                                      className="flex-1 bg-zinc-800 hover:bg-zinc-750 text-zinc-200 py-1.5 px-2.5 rounded-lg text-xs font-mono border border-white/5 flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                                    >
                                      <Eye size={12} />
                                      Decrypt View
                                    </button>
                                  ) : (
                                    <button 
                                      onClick={() => {
                                        addSecurityLog(`Simulated transient document launch event pipeline for [${file.name}].`);
                                        alert(`File decryption succeeded. Raw document text streams parsed and encrypted on screen bounds.`);
                                      }}
                                      className="flex-1 bg-zinc-800 hover:bg-zinc-750 text-zinc-200 py-1.5 px-2.5 rounded-lg text-xs font-mono border border-white/5 flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                                    >
                                      <FileCheck size={12} />
                                      Read PDF
                                    </button>
                                  )}

                                  <button 
                                    onClick={() => {
                                      setVaultFiles(prev => prev.filter(f => f.id !== file.id));
                                      addSecurityLog(`Deleted & securely shredded [${file.name}] from memory block directories.`);
                                    }}
                                    className="bg-zinc-800 hover:bg-red-950/40 hover:text-red-400 group border border-white/5 p-1.5 px-2 rounded-lg text-zinc-400 cursor-pointer transition-colors"
                                    title="Secure Shred File"
                                  >
                                    <Trash2 size={12} />
                                  </button>
                                </div>
                              </div>
                            </div>
                          ))}
                      </div>

                      {/* ZERO STATE */}
                      {vaultFiles.filter(f => {
                        if (currentVaultSection === 'all') return true;
                        if (currentVaultSection === 'photos') return f.type === 'photo';
                        if (currentVaultSection === 'videos') return f.type === 'video';
                        if (currentVaultSection === 'documents') return f.type === 'pdf';
                        return false;
                      }).length === 0 && (
                        <div className="bg-[#121215] border border-white/5 py-12 rounded-2xl text-center text-zinc-500 font-mono">
                          <AlertTriangle className="mx-auto text-amber-500/40 mb-3" size={24} />
                          <p className="text-xs text-zinc-400">Zero shielded items detected in current folder directory.</p>
                          <p className="text-[10px] text-zinc-600 mt-1">Encrypt and import your files using the secure sandbox forms above.</p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* SECURE SUBSECTION: CONTACTS */}
                  {currentVaultSection === 'contacts' && (
                    <div className="space-y-6">
                      
                      {/* NEW CONTACT FORM */}
                      <form onSubmit={handleAddNewContact} className="bg-[#121215] p-5 rounded-2xl border border-white/5">
                        <div className="flex items-center gap-2 mb-3">
                          <PhoneCall size={16} className="text-emerald-400" />
                          <h4 className="text-xs font-semibold uppercase tracking-widest text-zinc-300 font-mono">Create Encrypted Contact Directory Block</h4>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                          <div>
                            <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Full Alias Name</label>
                            <input 
                              type="text" 
                              placeholder="e.g., Swiss Escrow"
                              value={newContactName}
                              onChange={(e) => setNewContactName(e.target.value)}
                              className="w-full bg-[#0d0d0f] border border-white/5 rounded-xl px-2.5 py-2 text-xs text-zinc-200 focus:outline-none focus:border-emerald-500/50"
                              required
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Private Hot Number</label>
                            <input 
                              type="text" 
                              placeholder="e.g., +41 22 555-8291"
                              value={newContactPhone}
                              onChange={(e) => setNewContactPhone(e.target.value)}
                              className="w-full bg-[#0d0d0f] border border-white/5 rounded-xl px-2.5 py-2 text-xs text-zinc-200 focus:outline-none focus:border-emerald-500/50"
                              required
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Target Contact Email</label>
                            <input 
                              type="email" 
                              placeholder="counselor@secured.law"
                              value={newContactEmail}
                              onChange={(e) => setNewContactEmail(e.target.value)}
                              className="w-full bg-[#0d0d0f] border border-white/5 rounded-xl px-2.5 py-2 text-xs text-zinc-200 focus:outline-none focus:border-emerald-500/50"
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] uppercase font-mono text-zinc-500 mb-1">Confidential Notes</label>
                            <input 
                              type="text" 
                              placeholder="Add secure notes context..."
                              value={newContactNotes}
                              onChange={(e) => setNewContactNotes(e.target.value)}
                              className="w-full bg-[#0d0d0f] border border-white/5 rounded-xl px-2.5 py-2 text-xs text-zinc-200 focus:outline-none focus:border-emerald-500/50"
                            />
                          </div>
                        </div>

                        <div className="mt-4 flex justify-end">
                          <button 
                            type="submit" 
                            className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-2 px-4 rounded-xl text-xs flex items-center gap-1.5 transition-all outline-none border border-emerald-500/20 shadow-lg shadow-emerald-500/10 cursor-pointer"
                          >
                            <Plus size={14} />
                            Commit Contact to Isolated DB
                          </button>
                        </div>
                      </form>

                      {/* PRIVATE CONTACTS MATRIX PANEL */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {contacts.map(contact => (
                          <div key={contact.id} className="bg-[#121215] border border-white/5 p-5 rounded-2xl flex flex-col gap-3 group relative hover:border-[#31313a] transition-colors">
                            <div className="flex items-center justify-between">
                              <h4 className="text-sm font-semibold text-white tracking-tight flex items-center gap-1.5">
                                <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
                                {contact.name}
                              </h4>
                              
                              <button 
                                onClick={() => {
                                  setContacts(prev => prev.filter(c => c.id !== contact.id));
                                  addSecurityLog(`Shredded contact database entry [${contact.name}] securely.`);
                                }}
                                className="text-zinc-500 hover:text-red-400 p-1.5 hover:bg-red-950/30 rounded-lg group transition-colors cursor-pointer"
                              >
                                <Trash2 size={12} />
                              </button>
                            </div>

                            <div className="space-y-1.5 bg-black/35 p-3 rounded-xl border border-white/5 text-xs font-mono text-zinc-300">
                              <div className="flex items-center gap-2">
                                <Phone size={11} className="text-blue-400" />
                                <span>Phone: {contact.phone}</span>
                              </div>
                              {contact.email && (
                                <div className="flex items-center gap-2">
                                  <Mail size={11} className="text-blue-400" />
                                  <span>Email: {contact.email}</span>
                                </div>
                              )}
                            </div>

                            {contact.notes && (
                              <div className="text-[11px] text-zinc-400 leading-relaxed italic bg-black/15 px-3 py-2 border-l-2 border-blue-500/50 rounded">
                                Notes: &quot;{contact.notes}&quot;
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* SECURE SUBSECTION: DIRECT APPS SUBDRAWER */}
                  {currentVaultSection === 'apps' && (
                    <div className="space-y-6">
                      <div className="bg-[#121215] border border-white/5 p-5 rounded-2xl">
                        <div className="flex items-center gap-2 mb-3">
                          <ShieldCheck size={16} className="text-amber-405" />
                          <h4 className="text-xs font-semibold uppercase tracking-widest text-zinc-300 font-mono">System App Wrapper & Hider Gateway</h4>
                        </div>
                        <p className="text-xs leading-relaxed text-zinc-450">
                          This screen demonstrates the dynamic hiding interface running as a system launcher overlay. Activating <span className="text-amber-400 font-mono">Component Disable</span> utilizes native Android APIs or SU root privileges (e.g., executing shell command <span className="p-1 font-mono text-[10px] bg-black text-red-450 rounded border border-white/5">pm disable &lt;package&gt;</span>) to wipe the target app shortcut clean from your device Drawer tray.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {customApps.map(app => (
                          <div key={app.id} className="bg-[#121215] border border-white/5 p-5 rounded-2xl flex flex-col gap-4">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <div className="p-3 bg-[#0d0d0f] rounded-xl border border-white/5 text-blue-400">
                                  {app.icon === 'Mail' && <Mail size={18} />}
                                  {app.icon === 'Shield' && <Shield size={18} />}
                                  {app.icon === 'Lock' && <Lock size={18} />}
                                </div>
                                <div>
                                  <h4 className="text-sm font-semibold text-zinc-100 tracking-tight">{app.name}</h4>
                                  <p className="text-[10px] text-zinc-500 font-mono truncate max-w-[130px]">{app.packageName}</p>
                                </div>
                              </div>

                              <span className="text-[10px] bg-[#0d0d0f] px-2 py-0.5 rounded font-mono text-zinc-400 border border-white/5">
                                {app.category}
                              </span>
                            </div>

                            <div className="flex items-center justify-between bg-black/30 p-3 rounded-xl border border-white/5">
                              <span className="text-[10px] font-mono text-zinc-500">Launcher Tray</span>
                              <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded-md font-medium ${app.isHidden ? 'bg-red-500/10 text-red-400 border border-red-500/15' : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/15'}`}>
                                {app.isHidden ? 'Hidden (Disabled)' : 'Visible (Enabled)'}
                              </span>
                            </div>

                            <button 
                              onClick={() => toggleAppHiddenStatus(app.id)}
                              className={`w-full py-2.5 rounded-xl text-xs font-mono font-bold border transition-colors outline-none cursor-pointer ${
                                app.isHidden 
                                ? 'bg-emerald-600/10 hover:bg-emerald-600/15 text-emerald-400 border-emerald-500/25' 
                                : 'bg-red-600/10 hover:bg-red-600/15 text-red-400 border-red-500/25'
                              }`}
                            >
                              {app.isHidden ? 'Unhide / Restore Package' : 'Suppress / Hide Package'}
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                </div>
              </div>

              {/* TRANSIENT DECRYPT VIEW MODAL */}
              {viewingFilePayload && (
                <div className="fixed inset-0 bg-black/91 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                  <div className="bg-neutral-900 rounded-3xl border border-neutral-800 p-6 max-w-2xl w-full animate-in fade-in zoom-in-95 duration-150">
                    <div className="flex items-center justify-between border-b border-neutral-800 pb-4 mb-4">
                      <div className="flex items-center gap-2 text-indigo-400 font-mono text-xs">
                        <Lock size={14} className="text-indigo-400 animate-pulse" />
                        <span>AES Secure Transient Decrypt View</span>
                      </div>
                      <button 
                        onClick={() => setViewingFilePayload(null)}
                        className="text-neutral-400 hover:text-white font-mono text-xs cursor-pointer border border-neutral-800 bg-neutral-950 px-2 rounded hover:bg-neutral-850 py-1"
                      >
                        [ Esc / Close ]
                      </button>
                    </div>

                    <div className="text-center font-mono text-neutral-450 text-[10px] mb-3 leading-normal">
                      🛡️ Transient viewer is running inside hardware sandboxed memory limits. Binaries are parsed from block paths and zeroed upon completion.
                    </div>

                    <div className="bg-neutral-950/80 p-4 border border-neutral-850 rounded-2xl flex flex-col items-center justify-center min-h-[300px]">
                      {viewingFilePayload.type === 'photo' && (
                        <div className="max-h-[350px] overflow-hidden rounded-xl border border-neutral-800">
                          <img 
                            src={viewingFilePayload.data} 
                            alt={viewingFilePayload.name} 
                            className="object-contain max-h-[320px] w-full"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      )}

                      {viewingFilePayload.type === 'video' && (
                        <video 
                          src={viewingFilePayload.data}
                          controls 
                          playsInline
                          autoPlay
                          className="max-h-[320px] rounded-xl border border-neutral-800"
                        />
                      )}

                      <div className="mt-4 text-xs font-mono text-neutral-300 border border-neutral-850 p-2 text-center rounded-xl bg-neutral-900 w-full">
                        File Payload: <span className="text-sky-400 font-bold">{viewingFilePayload.name}</span> ({(viewingFilePayload.size / (1024*1024)).toFixed(2)} MB)
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </motion.div>
          )}

          {/* SCREEN 3: CHROMIUM SECURE PRIVATE INCOGNITO COMPANION BROWSER */}
          {currentScreen === 'browser' && (
            <motion.div 
              key="browser"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="flex-1 flex flex-col p-6 max-w-7xl mx-auto w-full"
            >
              <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between border-b border-neutral-850 pb-5 mb-5 shrink-0">
                <div>
                  <div className="flex items-center gap-2">
                    <Globe size={14} className="text-indigo-400" />
                    <span className="text-xs font-mono text-neutral-400">Secure Incognito Web Engine</span>
                  </div>
                  <h1 className="text-xl font-bold tracking-tight text-white mt-1.5">Proxy Navigator</h1>
                  <p className="text-xs text-neutral-450">Bypasses system caches, encryption active, download binaries route directly to protected directories.</p>
                </div>

                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => setCurrentScreen('vault_dashboard')}
                    className="bg-neutral-850 hover:bg-neutral-800 text-neutral-150 font-semibold py-1.5 px-4 rounded-xl text-xs flex items-center gap-2 cursor-pointer border border-neutral-800 transition-colors"
                  >
                    <ChevronLeft size={14} /> Back to Vault
                  </button>
                </div>
              </div>

              {/* BROWSER CHROME CONTAINER */}
              <div className="bg-neutral-900 border border-neutral-850 rounded-2xl flex flex-col overflow-hidden min-h-[500px]">
                
                {/* BROWSER NAVIGATION BAR */}
                <div className="bg-neutral-955 p-3 border-b border-neutral-850 flex items-center gap-3">
                  <div className="flex items-center gap-1 shrink-0">
                    <button 
                      onClick={handleBrowserBack}
                      disabled={historyPointer === 0}
                      className="p-1.5 rounded-lg hover:bg-neutral-850 text-neutral-350 disabled:opacity-30 disabled:hover:bg-transparent"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button 
                      onClick={handleBrowserForward}
                      disabled={historyPointer === browserHistory.length - 1}
                      className="p-1.5 rounded-lg hover:bg-neutral-850 text-neutral-350 disabled:opacity-30 disabled:hover:bg-transparent"
                    >
                      <ChevronRight size={16} />
                    </button>
                    <button 
                      onClick={() => {
                        addSecurityLog(`Refreshed incognito navigator socket thread.`);
                      }}
                      className="p-1.5 rounded-lg hover:bg-neutral-850 text-neutral-350"
                    >
                      <RotateCcw size={14} />
                    </button>
                  </div>

                  {/* ADDRESS BAR FORM */}
                  <form onSubmit={handleBrowserSubmit} className="flex-1 flex items-center">
                    <div className="relative w-full">
                      <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-neutral-500">
                        <Lock size={12} className="text-emerald-500" />
                      </div>
                      <input 
                        type="text" 
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-xl pl-9 pr-4 py-1.75 text-xs text-neutral-300 font-mono focus:outline-none focus:border-indigo-500"
                        value={browserInput}
                        onChange={(e) => setBrowserInput(e.target.value)}
                      />
                    </div>
                  </form>

                  <div className="text-[10px] uppercase font-mono font-bold text-neutral-500 bg-neutral-950 px-2.5 py-1.5 border border-neutral-800/80 rounded-xl leading-none">
                    🇮🇳🇨🇭 Incognito active
                  </div>
                </div>

                {/* BROWSER SIMULATED WEBPAGE SURFACE SCREEN */}
                <div className="flex-1 bg-neutral-950 flex flex-col p-6 overflow-y-auto">
                  
                  {/* SIMULATED DOWNLOAD METRICS BAR */}
                  {downloadProgress !== null && (
                    <div className="bg-indigo-600/10 border border-indigo-500/20 p-4 rounded-xl mb-6 flex flex-col gap-2 max-w-xl animate-bounce">
                      <div className="flex items-center justify-between text-xs font-mono text-indigo-400">
                        <span className="flex items-center gap-2">
                          <Download size={14} className="animate-pulse" />
                          Encrypted Downloader Sync Activity
                        </span>
                        <span>{downloadProgress}%</span>
                      </div>
                      <div className="w-full bg-neutral-900 rounded-full h-2 overflow-hidden border border-neutral-800">
                        <div className="bg-indigo-500 h-full transition-all" style={{ width: `${downloadProgress}%` }}></div>
                      </div>
                      <span className="text-[10px] text-neutral-400 font-mono">Writing byte segments: {downloadFileName}</span>
                    </div>
                  )}

                  {/* DuckDuckGo Simulated Portal */}
                  {browserUrl.includes('duckduckgo.com') ? (
                    <div className="max-w-xl mx-auto w-full py-10 flex flex-col items-center">
                      <div className="flex items-center gap-3 text-white mb-6">
                        <div className="p-3 bg-red-600 rounded-full text-white">
                          <Search size={28} />
                        </div>
                        <h2 className="text-2xl font-bold font-mono tracking-tight">DuckDuckGo proxy</h2>
                      </div>

                      <div className="w-full bg-neutral-900 border border-neutral-850 p-5 rounded-2xl flex flex-col gap-4">
                        <div className="flex bg-neutral-950 border border-neutral-850 rounded-xl px-3 py-2 text-xs text-neutral-400 items-center justify-between">
                          <span>Search privately on DuckDuckGo...</span>
                          <Search size={14} className="text-neutral-500" />
                        </div>

                        {/* HIGH SPEC PRIVATE MEDIA SITES SIMULATING GRAB LINKS */}
                        <div className="border-t border-neutral-850 pt-4 mt-2">
                          <h4 className="text-xs font-bold uppercase tracking-wider font-mono text-neutral-400 mb-3 flex items-center gap-1.5">
                            <FilePlus size={12} className="text-indigo-400" />
                            Simulate Secure Remote Image / Media Downloads
                          </h4>
                          <p className="text-[11px] text-neutral-500 leading-normal mb-3">
                            Below are private media assets identified by standard link grabbers inside current webpage frame. Click target button to stream encrypted payload segments straight to local SQLite or KeyStore secure paths.
                          </p>

                          <div className="space-y-2">
                            <div className="bg-neutral-950 p-3 rounded-lg border border-neutral-850 flex items-center justify-between">
                              <div className="flex flex-col">
                                <span className="text-xs font-mono font-semibold text-neutral-300">financial_report_chart.jpg</span>
                                <span className="text-[10px] text-emerald-450 font-mono">Unsplash secure CDN payload</span>
                              </div>
                              <button 
                                onClick={() => triggerBrowserDownload('https://images.unsplash.com/photo-1543286386-7a3816a9e706?q=80&w=800', 'photo')}
                                className="bg-neutral-850 hover:bg-neutral-800 text-sky-400 text-xs px-3 py-1.5 rounded border border-neutral-800 font-mono flex items-center gap-1.5"
                              >
                                <Download size={12} />
                                Safe Capture
                              </button>
                            </div>

                            <div className="bg-neutral-955 p-3 rounded-lg border border-neutral-850 flex items-center justify-between">
                              <div className="flex flex-col">
                                <span className="text-xs font-mono font-semibold text-neutral-300">covert_meeting_drone_log.mp4</span>
                                <span className="text-[10px] text-indigo-455 font-mono">Mixkit secure video block</span>
                              </div>
                              <button 
                                onClick={() => triggerBrowserDownload('https://assets.mixkit.co/videos/preview/mixkit-forest-stream-in-the-sunlight-529-large.mp4', 'video')}
                                className="bg-neutral-850 hover:bg-neutral-800 text-indigo-400 text-xs px-3 py-1.5 rounded border border-neutral-800 font-mono flex items-center gap-1.5"
                              >
                                <Download size={12} />
                                Safe Capture
                              </button>
                            </div>

                            <div className="bg-neutral-950 p-3 rounded-lg border border-neutral-850 flex items-center justify-between">
                              <div className="flex flex-col">
                                <span className="text-xs font-mono font-semibold text-neutral-300">corporate_bylaws_anonymous.pdf</span>
                                <span className="text-[10px] text-amber-450 font-mono">Simulated PDF document</span>
                              </div>
                              <button 
                                onClick={() => triggerBrowserDownload('https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', 'pdf')}
                                className="bg-neutral-850 hover:bg-neutral-800 text-amber-400 text-xs px-3 py-1.5 rounded border border-neutral-800 font-mono flex items-center gap-1.5"
                              >
                                <Download size={12} />
                                Safe Capture
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* General Simulated Safe browser view */
                    <div className="max-w-2xl mx-auto w-full py-10">
                      <div className="bg-neutral-900 border border-neutral-850 rounded-2xl p-6 text-center">
                        <Globe size={32} className="mx-auto text-sky-500 animate-spin duration-1000 mb-4" />
                        <h3 className="text-md font-semibold text-white mb-2">Simulated Sandbox Sandbox Link Browser Loaded</h3>
                        <p className="text-xs text-neutral-400 mb-4">You are securely connected to: <span className="text-sky-400 font-mono">{browserUrl}</span></p>
                        
                        <div className="bg-neutral-950 p-4 border border-neutral-850 text-left rounded-xl mb-4 font-mono text-[10px] text-neutral-300">
                          <p className="text-sky-500 font-bold">&gt;&gt; SECURE WEB PROXY STREAM ACTIVE</p>
                          <p className="mt-1">&gt; Origin headers: anonymized</p>
                          <p>&gt; Data buffers: redirected straight through secure cryptography pipelines</p>
                          <p>&gt; Device Cookie indexes: zeroed out on exit</p>
                        </div>

                        <button 
                          onClick={() => {
                            setBrowserUrl('https://duckduckgo.com');
                            setBrowserInput('https://duckduckgo.com');
                          }}
                          className="bg-neutral-800 text-neutral-200 text-xs py-1.5 px-4 rounded hover:bg-neutral-750 transition-colors"
                        >
                          Index back to private portal search
                        </button>
                      </div>
                    </div>
                  )}

                </div>
              </div>
            </motion.div>
          )}

          {/* SCREEN 4: COMPLETE ANDROID CODEBASE EXPORTS WITH KOTLIN AND XML COMPILING OPTIONS */}
          {currentScreen === 'code_viewer' && (
            <motion.div 
              key="code"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="flex-1 flex flex-col p-6 max-w-7xl mx-auto w-full"
            >
              <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between border-b border-neutral-850 pb-5 mb-5 shrink-0">
                <div>
                  <div className="flex items-center gap-2">
                    <Code className="text-indigo-400" size={14} />
                    <span className="text-xs font-mono text-neutral-400">Complete Implementation Layouts</span>
                  </div>
                  <h1 className="text-xl font-bold tracking-tight text-white mt-1.5">Android Native Source Code</h1>
                  <p className="text-xs text-neutral-450 mt-1">Copy and paste standard patterns written inside local files to boot up your production project.</p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button 
                     onClick={() => addSecurityLog('Exported Android Kotlin file headers.')}
                     className="bg-sky-600 hover:bg-sky-500 text-white font-semibold py-1.5 px-4 rounded-xl text-xs flex items-center gap-2 transition-all cursor-pointer"
                  >
                    <FileCheck size={14} /> Export Files
                  </button>
                </div>
              </div>

              {/* THREE COLUMN GRID LAYOUT: CODE NAVIGATION FILE TREE VS CODE VIEWER TEXT */}
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1 min-h-0">
                
                {/* TREE SELECTOR */}
                <div className="lg:col-span-1 bg-neutral-900 border border-neutral-850 p-4 rounded-2xl flex flex-col gap-1.5 h-fit">
                  <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest font-mono mb-2">Android Project Tree</span>
                  
                  {Object.keys(ANDROID_FILES).map((key) => {
                    const fileObj = ANDROID_FILES[key];
                    return (
                      <button 
                        key={key}
                        onClick={() => setAndroidCodeTab(key as keyof typeof ANDROID_FILES)}
                        className={`w-full text-left p-3 rounded-xl border text-xs transition-all ${
                          androidCodeTab === key 
                          ? 'bg-sky-500/10 border-sky-500/30 text-sky-400 font-semibold' 
                          : 'bg-neutral-950 hover:bg-neutral-850 text-neutral-300 border-neutral-850'
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          {fileObj.fileName.endsWith('.xml') ? <Folder className="text-amber-500 shrink-0" size={14} /> : <File className="text-sky-500 shrink-0" size={14} />}
                          <span className="truncate">{fileObj.fileName}</span>
                        </div>
                        <p className="text-[10px] text-neutral-450 mt-1 truncate pl-5 select-none">{fileObj.filePath}</p>
                      </button>
                    );
                  })}
                </div>

                {/* CENTRAL STYLED TEXT CODE VIEWER SCREEN */}
                <div className="lg:col-span-3 flex flex-col bg-neutral-900 border border-neutral-850 rounded-2xl overflow-hidden min-h-[500px]">
                  
                  {/* BAR DESCRIPTION CAROUSEL */}
                  <div className="bg-neutral-955 px-5 py-3 border-b border-neutral-850 flex items-center justify-between">
                    <div>
                      <div className="font-mono text-xs font-semibold text-neutral-100 flex items-center gap-1.5">
                        <ShieldCheck size={14} className="text-emerald-400" />
                        {ANDROID_FILES[androidCodeTab].fileName}
                      </div>
                      <p className="text-[11px] text-neutral-450 mt-1 leading-normal italic">
                        {ANDROID_FILES[androidCodeTab].description}
                      </p>
                    </div>
                  </div>

                  <div className="flex-1 bg-neutral-950 p-5 overflow-auto max-h-[550px]">
                     <pre className="font-mono text-xs leading-relaxed text-neutral-300 whitespace-pre scrollbar-thin select-all">
                       <code>
                         {ANDROID_FILES[androidCodeTab].content}
                       </code>
                     </pre>
                  </div>
                </div>

              </div>

            </motion.div>
          )}

        </AnimatePresence>
      </div>

    </div>
  );
}
