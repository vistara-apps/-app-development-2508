import React from 'react';
import { Link } from 'react-router-dom';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Activity, 
  Bot,
  Plus,
  AlertTriangle
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const performanceData = [
  { date: '2024-01', value: 10000 },
  { date: '2024-02', value: 10500 },
  { date: '2024-03', value: 9800 },
  { date: '2024-04', value: 11200 },
  { date: '2024-05', value: 12800 },
  { date: '2024-06', value: 14200 },
];

const activeBots = [
  { id: 1, name: 'DCA Bitcoin Bot', status: 'active', pnl: '+12.5%', trades: 45 },
  { id: 2, name: 'ETH Momentum', status: 'active', pnl: '+8.2%', trades: 23 },
  { id: 3, name: 'Altcoin Scalper', status: 'paused', pnl: '-2.1%', trades: 67 },
];

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-semibold text-text">Dashboard</h1>
          <p className="text-muted mt-1">Monitor your trading bots and performance</p>
        </div>
        <Link to="/bots" className="btn btn-primary flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>Create Bot</span>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted text-sm">Total Portfolio</p>
              <p className="text-2xl font-semibold text-text">$14,247</p>
            </div>
            <DollarSign className="w-8 h-8 text-accent" />
          </div>
          <div className="flex items-center mt-2 text-sm">
            <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
            <span className="text-green-500">+12.8%</span>
            <span className="text-muted ml-1">this month</span>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted text-sm">Active Bots</p>
              <p className="text-2xl font-semibold text-text">3</p>
            </div>
            <Bot className="w-8 h-8 text-primary" />
          </div>
          <div className="flex items-center mt-2 text-sm">
            <Activity className="w-4 h-4 text-blue-500 mr-1" />
            <span className="text-blue-500">2 trading</span>
            <span className="text-muted ml-1">1 paused</span>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted text-sm">Total Trades</p>
              <p className="text-2xl font-semibold text-text">135</p>
            </div>
            <Activity className="w-8 h-8 text-green-500" />
          </div>
          <div className="flex items-center mt-2 text-sm">
            <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
            <span className="text-green-500">72% win rate</span>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted text-sm">Max Drawdown</p>
              <p className="text-2xl font-semibold text-text">-3.2%</p>
            </div>
            <AlertTriangle className="w-8 h-8 text-yellow-500" />
          </div>
          <div className="flex items-center mt-2 text-sm">
            <span className="text-muted">Within limits</span>
          </div>
        </div>
      </div>

      {/* Performance Chart */}
      <div className="card">
        <h3 className="text-lg font-semibold text-text mb-4">Portfolio Performance</h3>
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

      {/* Active Bots */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-text">Active Bots</h3>
          <Link to="/bots" className="text-primary hover:text-primary/80 text-sm">
            View all
          </Link>
        </div>
        <div className="space-y-3">
          {activeBots.map((bot) => (
            <div key={bot.id} className="flex items-center justify-between p-3 bg-background rounded-md">
              <div className="flex items-center space-x-3">
                <div className={`w-3 h-3 rounded-full ${
                  bot.status === 'active' ? 'bg-green-500' : 'bg-yellow-500'
                }`} />
                <div>
                  <p className="font-medium text-text">{bot.name}</p>
                  <p className="text-sm text-muted">{bot.trades} trades</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-medium ${
                  bot.pnl.startsWith('+') ? 'text-green-500' : 'text-red-500'
                }`}>
                  {bot.pnl}
                </p>
                <p className="text-sm text-muted capitalize">{bot.status}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};