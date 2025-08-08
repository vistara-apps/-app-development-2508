import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Plus, 
  Bot, 
  Play, 
  Pause, 
  Settings, 
  TrendingUp,
  TrendingDown,
  Activity
} from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const bots = [
  {
    id: 1,
    name: 'DCA Bitcoin Bot',
    strategy: 'Dollar Cost Averaging',
    status: 'active',
    pnl: '+12.5%',
    trades: 45,
    created: '2024-01-15',
    baseAsset: 'BTC',
    quoteAsset: 'USDT'
  },
  {
    id: 2,
    name: 'ETH Momentum',
    strategy: 'Momentum Trading',
    status: 'active',
    pnl: '+8.2%',
    trades: 23,
    created: '2024-02-03',
    baseAsset: 'ETH',
    quoteAsset: 'USDT'
  },
  {
    id: 3,
    name: 'Altcoin Scalper',
    strategy: 'Scalping',
    status: 'paused',
    pnl: '-2.1%',
    trades: 67,
    created: '2024-01-28',
    baseAsset: 'SOL',
    quoteAsset: 'USDT'
  }
];

export const Bots: React.FC = () => {
  const [showPaywall, setShowPaywall] = useState(false);
  const [paid, setPaid] = useState(false);
  const { createSession } = usePaymentContext();

  const handleCreateBot = async () => {
    if (!paid) {
      setShowPaywall(true);
      return;
    }
    // Proceed with bot creation
  };

  const handlePayment = async () => {
    try {
      await createSession("$29");
      setPaid(true);
      setShowPaywall(false);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-semibold text-text">Trading Bots</h1>
          <p className="text-muted mt-1">Manage your automated trading strategies</p>
        </div>
        <button 
          onClick={handleCreateBot}
          className="btn btn-primary flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Create Bot</span>
        </button>
      </div>

      {/* Paywall Modal */}
      {showPaywall && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="card max-w-md mx-4">
            <h3 className="text-xl font-semibold text-text mb-4">Upgrade to Pro</h3>
            <p className="text-muted mb-6">
              Create unlimited trading bots with advanced features and priority support.
            </p>
            <div className="space-y-4">
              <div className="bg-background p-4 rounded-md">
                <div className="text-2xl font-bold text-text">$29/month</div>
                <div className="text-muted">Pro Plan Features:</div>
                <ul className="text-sm text-muted mt-2 space-y-1">
                  <li>• Unlimited bots</li>
                  <li>• Advanced backtesting</li>
                  <li>• Real-time alerts</li>
                  <li>• Priority support</li>
                </ul>
              </div>
              <div className="flex space-x-3">
                <button 
                  onClick={handlePayment}
                  className="btn btn-primary flex-1"
                >
                  Pay with Crypto
                </button>
                <button 
                  onClick={() => setShowPaywall(false)}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bots Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {bots.map((bot) => (
          <div key={bot.id} className="card hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className={`w-3 h-3 rounded-full ${
                  bot.status === 'active' ? 'bg-green-500' : 'bg-yellow-500'
                }`} />
                <h3 className="font-semibold text-text">{bot.name}</h3>
              </div>
              <div className="flex items-center space-x-2">
                <button className="p-1 hover:bg-background rounded">
                  {bot.status === 'active' ? 
                    <Pause className="w-4 h-4 text-muted" /> : 
                    <Play className="w-4 h-4 text-muted" />
                  }
                </button>
                <Link 
                  to={`/bots/${bot.id}`}
                  className="p-1 hover:bg-background rounded"
                >
                  <Settings className="w-4 h-4 text-muted" />
                </Link>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-muted text-sm">Strategy</span>
                <span className="text-text text-sm">{bot.strategy}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-muted text-sm">Pair</span>
                <span className="text-text text-sm font-mono">
                  {bot.baseAsset}/{bot.quoteAsset}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-muted text-sm">P&L</span>
                <div className="flex items-center space-x-1">
                  {bot.pnl.startsWith('+') ? 
                    <TrendingUp className="w-4 h-4 text-green-500" /> :
                    <TrendingDown className="w-4 h-4 text-red-500" />
                  }
                  <span className={`text-sm font-medium ${
                    bot.pnl.startsWith('+') ? 'text-green-500' : 'text-red-500'
                  }`}>
                    {bot.pnl}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-muted text-sm">Trades</span>
                <div className="flex items-center space-x-1">
                  <Activity className="w-4 h-4 text-primary" />
                  <span className="text-text text-sm">{bot.trades}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-background">
                <div className="flex items-center justify-between">
                  <span className="text-muted text-xs">Created {bot.created}</span>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    bot.status === 'active' 
                      ? 'bg-green-500/20 text-green-500' 
                      : 'bg-yellow-500/20 text-yellow-500'
                  }`}>
                    {bot.status}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 flex space-x-2">
              <Link 
                to={`/bots/${bot.id}/strategy`}
                className="btn btn-secondary flex-1 text-sm"
              >
                Edit Strategy
              </Link>
              <Link 
                to={`/bots/${bot.id}`}
                className="btn btn-primary flex-1 text-sm"
              >
                View Details
              </Link>
            </div>
          </div>
        ))}

        {/* Create Bot Card */}
        <div 
          onClick={handleCreateBot}
          className="card border-2 border-dashed border-surface hover:border-primary cursor-pointer transition-colors flex items-center justify-center min-h-[300px]"
        >
          <div className="text-center">
            <Bot className="w-12 h-12 text-muted mx-auto mb-4" />
            <h3 className="font-semibold text-text mb-2">Create New Bot</h3>
            <p className="text-muted text-sm">
              Start building your next trading strategy
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};