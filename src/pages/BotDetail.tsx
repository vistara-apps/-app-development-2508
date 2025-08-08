import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Play, 
  Pause, 
  Settings, 
  TrendingUp,
  Activity,
  AlertTriangle,
  DollarSign
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const performanceData = [
  { date: '2024-01', value: 1000, trades: 5 },
  { date: '2024-02', value: 1080, trades: 12 },
  { date: '2024-03', value: 1050, trades: 8 },
  { date: '2024-04', value: 1150, trades: 15 },
  { date: '2024-05', value: 1200, trades: 18 },
  { date: '2024-06', value: 1125, trades: 10 },
];

const recentTrades = [
  { id: 1, side: 'buy', amount: '0.1 BTC', price: '$45,230', time: '2 hours ago', pnl: '+$125' },
  { id: 2, side: 'sell', amount: '0.05 BTC', price: '$45,180', time: '4 hours ago', pnl: '+$67' },
  { id: 3, side: 'buy', amount: '0.15 BTC', price: '$44,950', time: '1 day ago', pnl: '+$340' },
];

export const BotDetail: React.FC = () => {
  const { id } = useParams();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link to="/bots" className="p-2 hover:bg-surface rounded-md">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-4xl font-semibold text-text">DCA Bitcoin Bot</h1>
            <p className="text-muted mt-1">Dollar Cost Averaging • BTC/USDT</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <button className="btn btn-secondary flex items-center space-x-2">
            <Pause className="w-4 h-4" />
            <span>Pause Bot</span>
          </button>
          <Link to={`/bots/${id}/strategy`} className="btn btn-primary flex items-center space-x-2">
            <Settings className="w-4 h-4" />
            <span>Edit Strategy</span>
          </Link>
        </div>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted text-sm">Current Value</p>
              <p className="text-2xl font-semibold text-text">$1,125</p>
            </div>
            <DollarSign className="w-8 h-8 text-accent" />
          </div>
          <div className="flex items-center mt-2 text-sm">
            <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
            <span className="text-green-500">+12.5%</span>
            <span className="text-muted ml-1">total return</span>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted text-sm">Total Trades</p>
              <p className="text-2xl font-semibold text-text">68</p>
            </div>
            <Activity className="w-8 h-8 text-primary" />
          </div>
          <div className="flex items-center mt-2 text-sm">
            <span className="text-green-500">85% win rate</span>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted text-sm">Avg Trade Size</p>
              <p className="text-2xl font-semibold text-text">$45</p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-500" />
          </div>
          <div className="flex items-center mt-2 text-sm">
            <span className="text-muted">Last: $50</span>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted text-sm">Max Drawdown</p>
              <p className="text-2xl font-semibold text-text">-2.1%</p>
            </div>
            <AlertTriangle className="w-8 h-8 text-yellow-500" />
          </div>
          <div className="flex items-center mt-2 text-sm">
            <span className="text-muted">Limit: -5%</span>
          </div>
        </div>
      </div>

      {/* Performance Chart */}
      <div className="card">
        <h3 className="text-lg font-semibold text-text mb-4">Performance Over Time</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={performanceData}>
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
                dataKey="value" 
                stroke="hsl(230, 90%, 60%)" 
                strokeWidth={2}
                dot={{ fill: "hsl(230, 90%, 60%)", strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Trades */}
        <div className="card">
          <h3 className="text-lg font-semibold text-text mb-4">Recent Trades</h3>
          <div className="space-y-3">
            {recentTrades.map((trade) => (
              <div key={trade.id} className="flex items-center justify-between p-3 bg-background rounded-md">
                <div className="flex items-center space-x-3">
                  <div className={`px-2 py-1 rounded text-xs font-medium ${
                    trade.side === 'buy' 
                      ? 'bg-green-500/20 text-green-500' 
                      : 'bg-red-500/20 text-red-500'
                  }`}>
                    {trade.side.toUpperCase()}
                  </div>
                  <div>
                    <p className="font-medium text-text">{trade.amount}</p>
                    <p className="text-sm text-muted">{trade.time}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-text">{trade.price}</p>
                  <p className="text-sm text-green-500">{trade.pnl}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Strategy Settings */}
        <div className="card">
          <h3 className="text-lg font-semibold text-text mb-4">Strategy Configuration</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text mb-1">Investment Amount</label>
              <div className="bg-background p-3 rounded-md">
                <span className="text-text font-mono">$50 / day</span>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text mb-1">Frequency</label>
              <div className="bg-background p-3 rounded-md">
                <span className="text-text">Every 24 hours</span>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text mb-1">Stop Loss</label>
              <div className="bg-background p-3 rounded-md">
                <span className="text-text">-5% max drawdown</span>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-text mb-1">Take Profit</label>
              <div className="bg-background p-3 rounded-md">
                <span className="text-text">None (DCA Strategy)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};