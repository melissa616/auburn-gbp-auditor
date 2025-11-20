import React from 'react';
import { AuditResult, GroundingChunk } from '../types';

interface ResultsViewProps {
  result: AuditResult;
  onReset: () => void;
}

const MarkdownRenderer: React.FC<{ content: string }> = ({ content }) => {
  const lines = content.split('\n');
  
  return (
    <div className="space-y-3 text-gray-800 leading-relaxed">
      {lines.map((line, i) => {
        const trimmed = line.trim();
        
        // Headers
        if (trimmed.startsWith('## ')) {
          return (
            <h2 key={i} className="text-2xl font-bold text-tahoe-900 mt-8 mb-4 border-b-2 border-auburn-500 pb-2">
              {trimmed.replace('## ', '')}
            </h2>
          );
        }
        if (trimmed.startsWith('### ')) {
          return <h3 key={i} className="text-xl font-bold text-auburn-600 mt-6 mb-2">{trimmed.replace('### ', '')}</h3>;
        }

        // Bold List Items (e.g. "- **Status**: Value")
        if (trimmed.startsWith('- **')) {
             const parts = trimmed.split('**');
             // parts[0] is "- ", parts[1] is bold text, parts[2] is rest
             return (
                <div key={i} className="flex gap-3 ml-2">
                    <span className="text-auburn-500 font-bold text-lg leading-none">•</span>
                    <div>
                        <span className="font-bold text-tahoe-900">{parts[1]}</span>
                        {parts[2]}
                    </div>
                </div>
             )
        }

        // Regular List Items
        if (trimmed.startsWith('- ')) {
          return (
             <div key={i} className="flex gap-3 ml-2">
                <span className="text-auburn-500 font-bold text-lg leading-none">•</span>
                <span>{trimmed.replace('- ', '')}</span>
             </div>
          );
        }

        // Numbered/Step List Items (e.g. "Step 1:" or "1.")
        if (trimmed.startsWith('Step ') || /^\d+\./.test(trimmed)) {
             return (
                 <div key={i} className="bg-auburn-50 p-3 rounded-lg border border-auburn-100 ml-1 my-2">
                    <span className="font-bold text-tahoe-900">{trimmed}</span>
                 </div>
             )
        }

        // Empty Lines
        if (trimmed === '') {
          return <div key={i} className="h-1"></div>;
        }

        // Standard Paragraph
        return <p key={i}>{line}</p>;
      })}
    </div>
  );
};

const SourceCard: React.FC<{ source: GroundingChunk }> = ({ source }) => {
  if (source.web) {
    return (
      <a href={source.web.uri} target="_blank" rel="noreferrer" className="block p-3 bg-white border border-gray-200 rounded-lg hover:border-auburn-400 transition-colors text-sm">
        <div className="font-bold text-tahoe-900 truncate">{source.web.title}</div>
        <div className="text-gray-500 truncate text-xs">{source.web.uri}</div>
      </a>
    );
  }
  if (source.maps) {
    return (
      <a href={source.maps.uri} target="_blank" rel="noreferrer" className="block p-3 bg-white border border-gray-200 rounded-lg hover:border-auburn-400 transition-colors text-sm">
         <div className="flex items-center gap-2">
            <svg className="h-4 w-4 text-auburn-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" /></svg>
            <div className="font-bold text-tahoe-900 truncate">{source.maps.title}</div>
         </div>
        <div className="text-gray-500 truncate text-xs ml-6">{source.maps.uri}</div>
      </a>
    );
  }
  return null;
};

export const ResultsView: React.FC<ResultsViewProps> = ({ result, onReset }) => {
  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      
      <div className="flex justify-between items-center mb-6">
        <button 
            onClick={onReset}
            className="text-sm font-medium text-gray-500 hover:text-tahoe-900 flex items-center gap-1 transition-colors"
        >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Audit Another Business
        </button>
        <div className="bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-full">
            Live Data Analysis
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Report Column */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl shadow-xl p-8 border-t-4 border-tahoe-500">
            <h2 className="text-2xl font-bold text-tahoe-900 mb-2 flex items-center gap-2">
                <span className="text-3xl">📋</span> 
                Your Optimization Plan
            </h2>
            <p className="text-sm text-gray-500 mb-6">Generated specifically for Auburn & I-80 traffic.</p>
            <MarkdownRenderer content={result.rawMarkdown} />
          </div>
        </div>

        {/* Sidebar Sources & Info */}
        <div className="space-y-6">
            <div className="bg-auburn-50 rounded-xl p-6 border border-auburn-100">
                <h3 className="font-bold text-tahoe-900 mb-3 flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-auburn-600" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                    Why this matters?
                </h3>
                <p className="text-sm text-gray-700 leading-relaxed">
                    Auburn is the "Endurance Capital" and a major I-80 hub. Thousands of cars pass daily. A focused profile helps you catch travelers needing gas, food, and gifts.
                </p>
            </div>

            {result.sources.length > 0 && (
                <div className="bg-slate-100 rounded-xl p-6">
                    <h3 className="font-bold text-gray-700 mb-4 text-sm uppercase tracking-wider">Sources Found</h3>
                    <div className="space-y-3">
                        {result.sources.map((source, idx) => (
                            <SourceCard key={idx} source={source} />
                        ))}
                    </div>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};