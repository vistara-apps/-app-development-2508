import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppShell } from './components/layout/AppShell';
import { Dashboard } from './pages/Dashboard';
import { Bots } from './pages/Bots';
import { BotDetail } from './pages/BotDetail';
import { StrategyBuilder } from './pages/StrategyBuilder';
import { Backtesting } from './pages/Backtesting';
import { LiveTrading } from './pages/LiveTrading';
import { Settings } from './pages/Settings';

function App() {
  return (
    <Router>
      <AppShell>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/bots" element={<Bots />} />
          <Route path="/bots/:id" element={<BotDetail />} />
          <Route path="/bots/:id/strategy" element={<StrategyBuilder />} />
          <Route path="/backtesting" element={<Backtesting />} />
          <Route path="/live-trading" element={<LiveTrading />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </AppShell>
    </Router>
  );
}

export default App;