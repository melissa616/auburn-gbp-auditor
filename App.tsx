import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { AuditForm } from './components/AuditForm';
import { ResultsView } from './components/ResultsView';
import { generateBusinessAudit } from './services/geminiService';
import { AppState, AuditResult, BusinessQuery } from './types';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(AppState.IDLE);
  const [result, setResult] = useState<AuditResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleAuditSubmit = useCallback(async (query: BusinessQuery) => {
    setState(AppState.ANALYZING);
    setErrorMsg(null);
    
    try {
      const auditData = await generateBusinessAudit(query);
      setResult(auditData);
      setState(AppState.RESULTS);
    } catch (error: any) {
      console.error(error);
      setState(AppState.ERROR);
      setErrorMsg(error.message || "Failed to generate audit. Please try again.");
    }
  }, []);

  const handleReset = () => {
    setState(AppState.IDLE);
    setResult(null);
    setErrorMsg(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      <Header />

      <main className="container mx-auto px-4 pt-10">
        
        {state === AppState.IDLE && (
          <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-8 animate-fade-in-up">
             <div className="text-center max-w-2xl">
                <h2 className="text-4xl md:text-5xl font-extrabold text-tahoe-900 mb-4">
                    Is Your Auburn Business <span className="text-auburn-500">Holiday Ready?</span>
                </h2>
                <p className="text-lg text-gray-600">
                    Don't let I-80 traffic drive past you. Get a free, AI-powered Google Business Profile audit in seconds.
                </p>
             </div>
             <AuditForm onSubmit={handleAuditSubmit} isLoading={false} />
             
             {/* Decorative Features */}
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 text-center w-full max-w-4xl">
                <div className="p-4">
                    <div className="text-3xl mb-2">📍</div>
                    <h3 className="font-bold text-gray-800">Local Precision</h3>
                    <p className="text-sm text-gray-500">Analyzes map ranking specifically for Auburn & I-80 corridor.</p>
                </div>
                <div className="p-4">
                    <div className="text-3xl mb-2">❄️</div>
                    <h3 className="font-bold text-gray-800">Tahoe Traffic</h3>
                    <p className="text-sm text-gray-500">Strategies to attract skiers and holiday travelers.</p>
                </div>
                <div className="p-4">
                    <div className="text-3xl mb-2">✅</div>
                    <h3 className="font-bold text-gray-800">Simple Steps</h3>
                    <p className="text-sm text-gray-500">Clear checklists for business owners, not just techies.</p>
                </div>
             </div>
          </div>
        )}

        {state === AppState.ANALYZING && (
           <div className="flex flex-col items-center justify-center min-h-[50vh]">
              <div className="bg-white p-8 rounded-2xl shadow-lg max-w-md w-full text-center">
                 <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-auburn-500 mx-auto mb-6"></div>
                 <h3 className="text-xl font-bold text-gray-800 mb-2">Auditing Business Profile...</h3>
                 <p className="text-gray-500 text-sm animate-pulse">Searching Google Maps for presence...</p>
                 <p className="text-gray-500 text-sm animate-pulse delay-75 mt-1">Checking holiday hours & photos...</p>
                 <p className="text-gray-500 text-sm animate-pulse delay-150 mt-1">Analyzing reviews for keywords...</p>
              </div>
           </div>
        )}

        {state === AppState.RESULTS && result && (
          <ResultsView result={result} onReset={handleReset} />
        )}

        {state === AppState.ERROR && (
          <div className="flex flex-col items-center justify-center min-h-[40vh]">
            <div className="bg-red-50 border border-red-200 text-red-800 px-6 py-8 rounded-xl max-w-lg w-full text-center shadow-sm">
               <div className="text-4xl mb-4">😕</div>
               <h3 className="text-xl font-bold mb-2">Audit Failed</h3>
               <p className="mb-6">{errorMsg}</p>
               <button 
                 onClick={handleReset}
                 className="bg-white border border-red-300 text-red-700 font-bold py-2 px-6 rounded-lg hover:bg-red-50 transition-colors"
               >
                 Try Again
               </button>
            </div>
          </div>
        )}

      </main>
    </div>
  );
};

export default App;
