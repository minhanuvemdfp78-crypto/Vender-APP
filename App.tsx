import React, { useState } from 'react';
import { Home } from './pages/Home';
import { ScenarioList } from './pages/ScenarioList';
import { ScenarioDetail } from './pages/ScenarioDetail';
import { SalesScenario, AppRoute } from './types';
import { HashRouter } from 'react-router-dom';

const AppContent: React.FC = () => {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(AppRoute.HOME);
  const [selectedStage, setSelectedStage] = useState<string | null>(null);
  const [selectedScenario, setSelectedScenario] = useState<SalesScenario | null>(null);

  const navigateToHome = () => {
    setCurrentRoute(AppRoute.HOME);
    setSelectedStage(null);
    setSelectedScenario(null);
  };

  const navigateToList = (stage: string) => {
    setSelectedStage(stage);
    setCurrentRoute(AppRoute.LIST);
  };

  const navigateToDetail = (scenario: SalesScenario) => {
    setSelectedScenario(scenario);
    setCurrentRoute(AppRoute.DETAIL);
  };

  // Router Switch
  switch (currentRoute) {
    case AppRoute.HOME:
      return <Home onNavigate={navigateToList} />;
    
    case AppRoute.LIST:
      return (
        <ScenarioList 
          selectedStageLetter={selectedStage || 'V'}
          onSelect={navigateToDetail} 
          onBack={navigateToHome} 
        />
      );
    
    case AppRoute.DETAIL:
      if (!selectedScenario) return <Home onNavigate={navigateToList} />;
      return (
        <ScenarioDetail 
          scenario={selectedScenario} 
          onBack={() => navigateToList(selectedStage || 'V')} 
        />
      );
      
    default:
      return <Home onNavigate={navigateToList} />;
  }
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <AppContent />
    </HashRouter>
  );
};

export default App;