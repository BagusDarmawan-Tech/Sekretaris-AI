"use client";

import { useState, useRef, useEffect } from "react";
import { exportToDocx, exportToPdf } from "../utils/exportDoc";
import ReactMarkdown from "react-markdown";

type AppState = 'input' | 'generating' | 'preview';

export default function Home() {
  const [appState, setAppState] = useState<AppState>('input');
  
  // Form State
  const [namaPengirim, setNamaPengirim] = useState("");
  const [namaPenerima, setNamaPenerima] = useState("");
  const [details, setDetails] = useState("");
  
  // Voice State
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);

  // Result State
  const [generatedText, setGeneratedText] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    // Initialize Web Speech API
    if (typeof window !== "undefined" && ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window)) {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'id-ID';

      recognitionRef.current.onresult = (event: any) => {
        let interimTranscript = '';
        let finalTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }
        
        if (finalTranscript) {
          setDetails((prev) => prev + (prev ? " " : "") + finalTranscript);
        }
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error("Speech recognition error", event.error);
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  }, []);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      recognitionRef.current?.start();
      setIsListening(true);
    }
  };

  const generateLetter = async () => {
    if (!namaPengirim && !namaPenerima && !details) {
      setError("Mohon isi setidaknya satu kolom.");
      return;
    }
    setError("");
    setAppState('generating');

    const prompt = `Surat lamaran kerja dari ${namaPengirim || "pengirim"} untuk ${namaPenerima || "penerima"}. Detail: ${details}`;

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, details }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Terjadi kesalahan.");

      setGeneratedText(data.result);
      setAppState('preview');
    } catch (err: any) {
      setError(err.message);
      setAppState('input');
    }
  };

  if (appState === 'generating') {
    return (
      <div className="min-h-screen flex items-center justify-center font-body-md w-full">
        <div className="flex flex-col items-center justify-center max-w-md w-full px-6 py-12 text-center">
          <div className="mb-8 relative w-32 h-32 rounded-full border-2 border-primary-container p-1 shadow-[0_0_24px_rgba(124,58,237,0.15)] flex items-center justify-center bg-white overflow-hidden">
            <img alt="Sekira Avatar" className="w-full h-full object-cover rounded-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdSZpSa8SYJJr4eZVHDnwb_A6EiwSuOuG1_6PuH1vw177qjm8F5ZTWsXgS17PI574idJscT-rGC1UoCSIqFFwC9TWhbgD1X2eYfqDHAySm7R3kOM5S8dL-WKzCgjZvtSo7zXnEQV_bMR67bwQ_ZDfD9Ing3cD9Cglq-Si5r-tQTeT0JG0f1GrsJ203EoG2G05_deDDcvn1DKaR5hLHovAezYl8OgGAV4fpAoEEu5NzVhds4EA3-gY7bQSb83qoOGmIHaDx-dQNaWUY" />
            <div className="absolute inset-0 bg-gradient-to-tr from-primary-container/10 to-transparent rounded-full pointer-events-none"></div>
          </div>
          <h1 className="font-headline-xl text-headline-xl text-primary-container mb-2 tracking-tighter">SuratKerja.ai</h1>
          <p className="font-body-md text-body-md text-on-surface-variant mb-12">Your AI Secretary is working...</p>
          <div className="spinner mb-8"></div>
          <div className="h-16 flex items-center justify-center w-full px-4 rounded-lg bg-white border border-outline-variant shadow-sm">
            <p className="text-container font-body-lg text-body-lg text-on-surface italic text-center w-full min-h-[48px] flex items-center justify-center transition-opacity duration-300"></p>
          </div>
        </div>
      </div>
    );
  }

  if (appState === 'preview') {
    return (
      <main className="flex-grow flex flex-col items-center py-lg px-gutter max-w-container-max mx-auto w-full relative min-h-screen">
        <div className="w-full max-w-[800px] flex flex-col sm:flex-row justify-between items-center mb-md gap-4 mt-8">
          <button onClick={() => setAppState('input')} className="flex items-center gap-2 text-primary font-label-md text-label-md hover:text-secondary transition-colors">
            <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>arrow_back</span> Back to Dashboard
          </button>
          <div className="flex gap-3">
            <button onClick={() => exportToDocx(generatedText)} className="bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-surface-dim hover:text-primary transition-all duration-200 rounded-lg px-4 py-2 flex items-center gap-2 font-label-md text-label-md shadow-sm shadow-violet-500/5">
              <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>description</span>
              Download DOCX
            </button>
            <button onClick={() => exportToPdf(generatedText)} className="bg-primary text-on-primary hover:bg-secondary transition-all duration-200 rounded-lg px-4 py-2 flex items-center gap-2 font-label-md text-label-md shadow-sm shadow-violet-500/20 hover:shadow-violet-500/40">
              <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>picture_as_pdf</span>
              Download PDF
            </button>
          </div>
        </div>

        <div className="w-full max-w-[800px] mb-6 flex justify-end">
          <div className="bg-surface-container-lowest/80 backdrop-blur-md border border-outline-variant/50 rounded-xl p-4 shadow-sm shadow-secondary-container/10 flex items-start gap-4 max-w-sm">
            <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center shrink-0 overflow-hidden">
              <img alt="Sekira Avatar" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAK6T06SQ1TPcyfDxTjAINjRdhbMGPna65PsTy16bxOXCbOADd6KfDAtEbpTHlXkf2TzJdg99Pi6z1g7VOcdHQh_bNsa7rppV4eFtrFCnWc6niUFHzx6SHhqSfKuWozu_YYvEYO0nW6tiHUk5VMWv3Rg8YDnl259wsCQP2WwH6k0aMQiOvY7F6iBjZuvwtXgX59uPsWvMOpel_qG-Y3w0vL2o3UzG0Ya5KqX9iId9AuR9dx1T5cvl0PdHQHNNry3BRyEuhvYCIYH5rw" />
            </div>
            <div>
              <h4 className="font-label-md text-label-md text-primary mb-1">Sekira</h4>
              <p className="font-body-md text-body-md text-on-surface-variant text-sm leading-snug">
                Surat Anda sudah siap! Silakan diperiksa kembali ya. Anda dapat mengedit teks langsung pada dokumen di bawah.
              </p>
            </div>
          </div>
        </div>

        <div className="w-full max-w-[800px] bg-surface-container-lowest rounded-DEFAULT border border-outline-variant shadow-sm shadow-tertiary-fixed/50 p-[8%] font-serif-doc text-[15px] leading-relaxed text-on-surface mb-xl">
          <ReactMarkdown 
            className="prose prose-slate max-w-none prose-p:text-on-surface prose-headings:text-on-surface"
            components={{
              p: ({node, ...props}) => <p contentEditable className="p-1 border border-transparent hover:border-outline-variant transition-colors rounded outline-none focus:bg-surface-container-low" suppressContentEditableWarning {...props} />,
              hr: ({node, ...props}) => <hr className="border-t-2 border-black my-4 w-full" {...props} />
            }}
          >
            {generatedText}
          </ReactMarkdown>
        </div>
      </main>
    );
  }

  return (
    <>
      <header className="fixed top-0 w-full z-50 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 shadow-sm shadow-violet-500/5">
        <div className="flex justify-between items-center max-w-[1200px] mx-auto px-6 h-16">
          <div className="flex items-center gap-6">
            <span className="text-2xl font-extrabold text-violet-600 dark:text-violet-400 tracking-tighter">SuratKerja.ai</span>
          </div>
          <div className="flex items-center gap-4 text-violet-600 dark:text-violet-400">
            <button className="hover:bg-violet-50 dark:hover:bg-violet-900/20 transition-all duration-200 p-2 rounded-full scale-95 active:scale-100 transition-transform">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <button className="hover:bg-violet-50 dark:hover:bg-violet-900/20 transition-all duration-200 p-2 rounded-full scale-95 active:scale-100 transition-transform">
              <span className="material-symbols-outlined">account_circle</span>
            </button>
          </div>
        </div>
      </header>

      <div className="flex flex-1 pt-[80px] max-w-container-max mx-auto w-full px-gutter lg:grid lg:grid-cols-[256px_1fr_320px] lg:gap-8 min-h-screen">
        <aside className="hidden lg:flex flex-col h-[calc(100vh-80px)] border-r border-gray-100 dark:border-gray-800 py-6 sticky top-[80px]">
          <div className="px-6 mb-8 flex items-center gap-3">
            <img alt="Sekira Profile" className="w-10 h-10 rounded-full object-cover border border-surface-variant" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdAwsQWNqiZY-QK8k3pH64JUoaaA1gpKb2ngzRyY_7GOaytmRHSb0HyEAW99w_445GTmlVgoibG8YNnKSMrwElihwn1onOQZTe8UrR4dUn6jGqd1K3AEqWHTDLzBSYcH6M2vHtTk16aidznMZUcTnSoZuW5iuggqdwz-2fGQ_QjVpsZNberyCq91htUNTG7E52GGiNNyHwKNRVRQ5GJWu9AFcZVaqmBajMkXmt8dOo7VLgx3zLdIC-ZMw6XZpSEmBukqIxRG4pZJxu" />
            <div>
              <h3 className="font-bold text-violet-600 dark:text-violet-400 text-body-md">Sekira</h3>
              <p className="text-caption text-outline">Your AI Secretary</p>
            </div>
          </div>
          <nav className="flex-1">
            <a className="bg-violet-50 dark:bg-violet-900/20 text-violet-600 dark:text-violet-400 rounded-lg mx-2 my-1 px-4 py-3 flex items-center gap-3 font-manrope text-sm font-medium hover:translate-x-1 transition-transform duration-200 active:opacity-80" href="#">
              <span className="material-symbols-outlined">edit_note</span>
              Generator
            </a>
          </nav>
          <div className="mt-auto">
            <a className="text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-900 mx-2 my-1 px-4 py-3 rounded-lg flex items-center gap-3 transition-colors font-manrope text-sm font-medium hover:translate-x-1 transition-transform duration-200 active:opacity-80" href="#">
              <span className="material-symbols-outlined">logout</span>
              Log Out
            </a>
          </div>
        </aside>

        <main className="flex-1 py-8 lg:px-12 relative w-full max-w-[800px] mx-auto">
          <div className="mb-10 flex items-center justify-between relative">
            <div className="absolute left-0 top-1/2 w-full h-[1px] bg-surface-variant -z-10 transform -translate-y-[14px]"></div>
            <div className="absolute left-0 top-1/2 w-1/2 h-[2px] bg-primary -z-10 transform -translate-y-[14px]"></div>
            
            <div className="flex flex-col items-center gap-2 bg-background px-4">
              <div className="w-9 h-9 rounded-full bg-secondary text-white flex items-center justify-center font-bold text-lg">1</div>
              <span className="text-on-surface-variant font-medium text-body-md">Generate</span>
            </div>
            <div className="flex flex-col items-center gap-2 bg-background px-4">
              <div className="w-9 h-9 rounded-full border-2 border-secondary bg-white text-secondary flex items-center justify-center font-bold text-lg">2</div>
              <span className="text-secondary font-bold text-body-md">Review</span>
            </div>
            <div className="flex flex-col items-center gap-2 bg-background px-4">
              <div className="w-9 h-9 rounded-full border-2 border-surface-container-highest bg-white text-outline flex items-center justify-center font-bold text-lg">3</div>
              <span className="text-outline font-medium text-body-md">Finish</span>
            </div>
          </div>

          <div className="mb-8">
            <h1 className="font-headline-lg text-on-surface mb-2">Draft Your Surat Lamaran Kerja</h1>
            <p className="font-body-md text-on-surface-variant">Fill in the key details. Sekira will handle the professional formatting and tone.</p>
          </div>

          <div className="space-y-6 bg-surface-container-lowest p-8 rounded-xl border border-surface-variant soft-shadow">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="font-label-md text-on-surface uppercase tracking-wider block">Nama Pengirim</label>
                <input 
                  type="text" 
                  value={namaPengirim}
                  onChange={(e) => setNamaPengirim(e.target.value)}
                  className="w-full bg-transparent border-0 border-b border-surface-variant focus:border-primary-container focus:ring-0 px-0 py-2 font-body-md text-on-surface placeholder-outline-variant transition-colors" 
                  placeholder="Your full name" 
                />
              </div>
              <div className="space-y-2">
                <label className="font-label-md text-on-surface uppercase tracking-wider block">Nama/Jabatan Penerima</label>
                <input 
                  type="text" 
                  value={namaPenerima}
                  onChange={(e) => setNamaPenerima(e.target.value)}
                  className="w-full bg-transparent border-0 border-b border-surface-variant focus:border-primary-container focus:ring-0 px-0 py-2 font-body-md text-on-surface placeholder-outline-variant transition-colors" 
                  placeholder="e.g., HR Director, PT Maju Jaya" 
                />
              </div>
            </div>

            <div className="space-y-2 pt-4">
              <div className="flex justify-between items-end mb-2">
                <label className="font-label-md text-on-surface uppercase tracking-wider block">Poin-poin ide kasar</label>
                <span className="font-caption text-primary-container bg-surface-container-low px-2 py-1 rounded-full flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">auto_awesome</span> AI Enhanced
                </span>
              </div>
              <div className="relative">
                <textarea 
                  rows={6}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  className="w-full bg-surface-bright border border-surface-variant rounded-lg p-4 pr-16 font-body-md text-on-surface focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-all resize-none" 
                  placeholder="I graduated from ITB in 2022. I have 2 years experience as a frontend dev at Tokopedia. I want to apply for the Senior UI Engineer role. I am proficient in React and Tailwind." 
                />
                <button 
                  onClick={toggleListening}
                  className={`absolute bottom-4 right-4 w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 group ${isListening ? 'bg-error text-on-error animate-pulse' : 'bg-primary-container text-on-primary hover:bg-on-primary-fixed-variant hover:scale-105 glow-hover'}`}
                >
                  <span className="material-symbols-outlined text-[24px] group-active:scale-90 transition-transform">
                    {isListening ? 'mic_off' : 'mic'}
                  </span>
                </button>
              </div>
            </div>
            
            {error && <p className="text-error font-medium text-sm mt-2">{error}</p>}

            <div className="pt-6 flex justify-end">
              <button 
                onClick={generateLetter}
                className="bg-primary text-on-primary font-label-md px-8 py-3 rounded-lg hover:bg-on-primary-fixed-variant transition-colors shadow-md hover:shadow-lg flex items-center gap-2 group"
              >
                Generate Surat
                <span className="material-symbols-outlined text-[20px] group-hover:translate-x-1 transition-transform">auto_awesome</span>
              </button>
            </div>
          </div>
        </main>

        <aside className="hidden xl:block w-80 py-8 sticky top-[80px] h-fit">
          <div className="glass-panel bg-secondary-container/5 rounded-xl p-6 border border-secondary-container/20 soft-shadow">
            <div className="flex flex-col items-center text-center mb-6">
              <img alt="Sekira Profile" className="w-16 h-16 rounded-full border-2 border-white shadow-sm mb-3" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdAwsQWNqiZY-QK8k3pH64JUoaaA1gpKb2ngzRyY_7GOaytmRHSb0HyEAW99w_445GTmlVgoibG8YNnKSMrwElihwn1onOQZTe8UrR4dUn6jGqd1K3AEqWHTDLzBSYcH6M2vHtTk16aidznMZUcTnSoZuW5iuggqdwz-2fGQ_QjVpsZNberyCq91htUNTG7E52GGiNNyHwKNRVRQ5GJWu9AFcZVaqmBajMkXmt8dOo7VLgx3zLdIC-ZMw6XZpSEmBukqIxRG4pZJxu" />
              <h3 className="font-headline-md text-secondary text-lg">Tips dari Sekira</h3>
              <p className="text-caption text-on-surface-variant">Agar surat lamaranmu tampil lebih profesional dan menarik HRD.</p>
            </div>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <span className="material-symbols-outlined text-secondary text-[20px]">target</span>
                <p className="text-body-md text-sm">Sebutkan tujuan surat secara jelas.</p>
              </li>
              <li className="flex gap-3">
                <span className="material-symbols-outlined text-secondary text-[20px]">format_list_bulleted</span>
                <p className="text-body-md text-sm">Gunakan poin-poin untuk ide kasar.</p>
              </li>
              <li className="flex gap-3">
                <span className="material-symbols-outlined text-secondary text-[20px]">person_pin</span>
                <p className="text-body-md text-sm">Berikan detail nama dan jabatan.</p>
              </li>
            </ul>
            <div className="mt-6 pt-6 border-t border-secondary-container/10">
              <p className="text-caption text-secondary/70 italic">"Saya akan membantu merangkai kata-kata terbaik untukmu!"</p>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}

