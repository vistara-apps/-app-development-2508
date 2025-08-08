import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Play, Save, Wand2, TrendingUp } from 'lucide-react';
import { useAI } from '../hooks/useAI';

interface StrategyParam {
  name: string;
  value: string;
  type: 'text' | 'number' | 'select';
  options?: string[];
}

export const StrategyBuilder: React.FC = () => {
  const { id } = useParams();
  const { generateStrategy, loading } = useAI();
  const [aiPrompt, setAiPrompt] = useState('');
  const [generatedStrategy, setGeneratedStrategy] = useState('');
  
  const [strategyParams, setStrategyParams] = useState<StrategyParam[]>([
    { name: 'Investment Amount', value: '50', type: 'number' },
    { name: 'Frequency', value: 'daily', type: 'select', options: ['hourly', 'daily', 'weekly'] },
    { name: 'Asset Pair', value: 'BTC/USDT', type: 'select', options: ['BTC/USDT', 'ETH/USDT', 'SOL/USDT'] },
    { name: 'Stop Loss %', value: '5', type: 'number' },
    { name: 'Take Profit %', value: '0', type: 'number' },
  ]);

  const handleParamChange = (index: number, value: string) => {
    const updated = [...strategyParams];
    updated[index].value = value;
    setStrategyParams(updated);
  };

  const handleGenerateStrategy = async () => {
    if (!aiPrompt.trim()) return;
    
    try {
      const strategy = await generateStrategy(aiPrompt);
      setGeneratedStrategy(strategy);
    } catch (error) {
      console.error('Failed to generate strategy:', error);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link to={`/bots/${id}`} className="p-2 hover:bg-surface rounded-md">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-4xl font-semibold text-text">Strategy Builder</h1>
            <p className="text-muted mt-1">Configure your trading strategy parameters</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <button className="btn btn-secondary flex items-center space-x-2">
            <TrendingUp className="w-4 h-4" />
            <span>Backtest</span>
          </button>
          <button className="btn btn-primary flex items-center space-x-2">
            <Save className="w-4 h-4" />
            <span>Save Strategy</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Strategy Parameters */}
        <div className="card">
          <h3 className="text-lg font-semibold text-text mb-4">Strategy Parameters</h3>
          <div className="space-y-4">
            {strategyParams.map((param, index) => (
              <div key={param.name}>
                <label className="block text-sm font-medium text-text mb-1">
                  {param.name}
                </label>
                {param.type === 'select' ? (
                  <select
                    value={param.value}
                    onChange={(e) => handleParamChange(index, e.target.value)}
                    className="input w-full"
                  >
                    {param.options?.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    type={param.type}
                    value={param.value}
                    onChange={(e) => handleParamChange(index, e.target.value)}
                    className="input w-full"
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* AI Strategy Generator */}
        <div className="card">
          <h3 className="text-lg font-semibold text-text mb-4">AI Strategy Generator</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text mb-1">
                Describe your strategy
              </label>
              <textarea
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="e.g., Create a momentum trading strategy for Bitcoin that buys on RSI oversold conditions and sells on resistance levels..."
                className="input w-full h-24 resize-none"
              />
            </div>
            
            <button
              onClick={handleGenerateStrategy}
              disabled={loading || !aiPrompt.trim()}
              className="btn btn-primary w-full flex items-center justify-center space-x-2"
            >
              <Wand2 className="w-4 h-4" />
              <span>{loading ? 'Generating...' : 'Generate Strategy'}</span>
            </button>

            {generatedStrategy && (
              <div className="mt-4">
                <label className="block text-sm font-medium text-text mb-2">
                  Generated Strategy
                </label>
                <div className="bg-background p-4 rounded-md text-sm text-text whitespace-pre-wrap">
                  {generatedStrategy}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Strategy Rules */}
      <div className="card">
        <h3 className="text-lg font-semibold text-text mb-4">Trading Rules</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-text mb-3">Entry Conditions</h4>
            <div className="space-y-2">
              <div className="bg-background p-3 rounded-md">
                <p className="text-sm text-text">Time-based trigger: Every 24 hours</p>
              </div>
              <div className="bg-background p-3 rounded-md">
                <p className="text-sm text-text">Market condition: Any market state</p>
              </div>
              <div className="bg-background p-3 rounded-md">
                <p className="text-sm text-text">Amount: Fixed $50 USD</p>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="font-medium text-text mb-3">Exit Conditions</h4>
            <div className="space-y-2">
              <div className="bg-background p-3 rounded-md">
                <p className="text-sm text-text">Stop Loss: -5% portfolio drawdown</p>
              </div>
              <div className="bg-background p-3 rounded-md">
                <p className="text-sm text-text">Take Profit: None (HODL strategy)</p>
              </div>
              <div className="bg-background p-3 rounded-md">
                <p className="text-sm text-text">Emergency stop: Manual override only</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Risk Management */}
      <div className="card">
        <h3 className="text-lg font-semibold text-text mb-4">Risk Management</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-background p-4 rounded-md">
            <p className="text-sm text-muted mb-1">Max Daily Loss</p>
            <p className="text-lg font-semibold text-text">$100</p>
          </div>
          <div className="bg-background p-4 rounded-md">
            <p className="text-sm text-muted mb-1">Max Drawdown</p>
            <p className="text-lg font-semibold text-text">5%</p>
          </div>
          <div className="bg-background p-4 rounded-md">
            <p className="text-sm text-muted mb-1">Position Size</p>
            <p className="text-lg font-semibold text-text">Fixed $50</p>
          </div>
        </div>
      </div>
    </div>
  );
};