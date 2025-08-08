import React, { useState } from 'react';
import { Play, Download, Calendar, TrendingUp, BarChart3 } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useAI } from '../hooks/useAI';

const backtestResults = [
  { date: '2024-01', portfolio: 10000, benchmark: 10000, trades: 5 },
  { date: '2024-02', portfolio: 10500, benchmark: 10200, trades: 12 },
  { date: '2024-03', portfolio: 9800, benchmark: 9900, trades: 8 },
  { date: '2024-04', portfolio: 11200, benchmark: 10800, trades: 15 },
  { date: '2024-05', portfolio: 12800, benchmark: 11500, trades: 18 },
  { date: '2024-06', portfolio: 14200, benchmark: 12200, trades: 22 },
];

export const Backtesting: React.FC = () => {
  const [selectedStrategy, setSelectedStrategy] = useState('dca-bitcoin');
  const [dateRange, setDateRange] = useState('6m');
  const [isRunning, setIsRunning] = useState(false);
  const { analyzeBacktest, loading } = useAI();
  const [analysis, setAnalysis] = useState('');

  const runBacktest = async () => {
    setIsRunning(true);
    // Simulate backtest running
    setTimeout(() => {
      setIsRunning(false);
    }, 3000);
  };

  const generateAnalysis = async () => {
    try {
      const backtestData = {
        totalReturn: '42%',
        sharpeRatio: 1.8,
        maxDrawdown: '-8.5%',
        winRate: '78%',
        totalTrades: 80
      };
      
      const result = await analyzeBacktest(backtestData);
      setAnalysis(result);
    } catch (error) {
      console.error('Failed to generate analysis:', error);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-semibold text-text">Backtesting</h1>
          <p className="text-muted mt-1">Test your strategies against historical data</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="btn btn-secondary flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Export Results</span>
          </button>
          <button 
            onClick={runBacktest}
            disabled={isRunning}
            className="btn btn-primary flex items-center space-x-2"
          >
            <Play className="w-4 h-4" />
            <span>{isRunning ? 'Running...' : 'Run Backtest'}</span>
          </button>
        </div>
      </div>

      {/* Configuration */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card">
          <h3 className="text-lg font-semibold text-text mb-4">Strategy</h3>
          <select 
            value={selectedStrategy}
            onChange={(e) => setSelectedStrategy(e.target.value)}
            className="input w-full"
          >
            <option value="dca-bitcoin">DCA Bitcoin Bot</option>
            <option value="eth-momentum">ETH Momentum</option>
            <option value="altcoin-scalper">Altcoin Scalper</option>
          </select>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-text mb-4">Date Range</h3>
          <select 
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="input w-full"
          >
            <option value="1m">1 Month</option>
            <option value="3m">3 Months</option>
            <option value="6m">6 Months</option>
            <option value="1y">1 Year</option>
            <option value="2y">2 Years</option>
          </select>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-text mb-4">Initial Capital</h3>
          <input
            type="number"
            defaultValue="10000"
            className="input w-full"
            placeholder="Enter amount"
          />
        </div>
      </div>

      {/* Results Chart */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-text">Backtest Results</h3>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-primary rounded-full"></div>
              <span className="text-sm text-muted">Strategy</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-accent rounded-full"></div>
              <span className="text-sm text-muted">Benchmark</span>
            </div>
          </div>
        </div>
        
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={backtestResults}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis 
                dataKey="date" 
                stroke="#9CA3AF"
                fontSize={12}
              />
              <YAxis 
                stroke="#9CA3AF"
                fontSize={12}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1F2937',
                  border: '1px solid #374151',
                  borderRadius: '6px',
                  color: '#F9FAFB'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="portfolio" 
                stroke="hsl(230, 90%, 60%)" 
                strokeWidth={2}
                name="Strategy"
              />
              <Line 
                type="monotone" 
                dataKey="benchmark" 
                stroke="hsl(45, 95%, 60%)" 
                strokeWidth={2}
                name="Benchmark"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted text-sm">Total Return</p>
              <p className="text-2xl font-semibold text-green-500">+42.0%</p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-500" />
          </div>
          <p className="text-sm text-muted mt-1">vs 22% benchmark</p>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted text-sm">Sharpe Ratio</p>
              <p className="text-2xl font-semibold text-text">1.8</p>
            </div>
            <BarChart3 className="w-8 h-8 text-primary" />
          </div>
          <p className="text-sm text-muted mt-1">Excellent risk-adjusted return</p>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted text-sm">Max Drawdown</p>
              <p className="text-2xl font-semibold text-yellow-500">-8.5%</p>
            </div>
            <TrendingUp className="w-8 h-8 text-yellow-500 rotate-180" />
          </div>
          <p className="text-sm text-muted mt-1">Within acceptable limits</p>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted text-sm">Win Rate</p>
              <p className="text-2xl font-semibold text-text">78%</p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-500" />
          </div>
          <p className="text-sm text-muted mt-1">62/80 profitable trades</p>
        </div>
      </div>

      {/* AI Analysis */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-text">AI Performance Analysis</h3>
          <button
            onClick={generateAnalysis}
            disabled={loading}
            className="btn btn-secondary flex items-center space-x-2"
          >
            <BarChart3 className="w-4 h-4" />
            <span>{loading ? 'Analyzing...' : 'Generate Analysis'}</span>
          </button>
        </div>
        
        {analysis ? (
          <div className="bg-background p-4 rounded-md">
            <p className="text-text whitespace-pre-wrap">{analysis}</p>
          </div>
        ) : (
          <div className="bg-background p-4 rounded-md">
            <p className="text-muted">Click "Generate Analysis" to get AI-powered insights on your backtest results.</p>
          </div>
        )}
      </div>
    </div>
  );
};