import React, { useState, useEffect } from 'react';
import InputPhase from './components/InputPhase';
import ProcessingPhase from './components/ProcessingPhase';
import ResultsDashboard from './components/ResultsDashboard';
import { generateProspectingPlan } from './services/openaiService';
import { AppStage, DashboardData, SearchContext } from './types';

export default function App() {
  const [stage, setStage] = useState<AppStage>(AppStage.INPUT);
  const [data, setData] = useState<DashboardData | null>(null);
  const [context, setContext] = useState<SearchContext | null>(null);

  const handleStart = async (searchContext: SearchContext) => {
    setContext(searchContext);
    setStage(AppStage.PROCESSING);

    try {
      // Minimum processing time to allow the UI to show the "hacker" animation (3.5s)
      const minTime = new Promise(resolve => setTimeout(resolve, 3500));

      const apiCall = generateProspectingPlan(searchContext);

      const [result] = await Promise.all([apiCall, minTime]);

      setData(result);
      setStage(AppStage.RESULTS);
    } catch (error) {
      console.error("Failed to generate plan:", error);
      alert("Erro ao conectar com a IA. Verifique sua API Key ou tente novamente.");
      setStage(AppStage.INPUT);
    }
  };

  const handleReset = () => {
    setContext(null);
    setData(null);
    setStage(AppStage.INPUT);
  };

  return (
    <div className="antialiased text-slate-100 bg-lex-900 min-h-screen font-sans">
      {stage === AppStage.INPUT && <InputPhase onStart={handleStart} />}
      {stage === AppStage.PROCESSING && <ProcessingPhase />}
      {stage === AppStage.RESULTS && data && context && (
        <ResultsDashboard
          data={data}
          painContext={context.pain}
          legalArea={context.area}
          onReset={handleReset}
        />
      )}
    </div>
  );
}
