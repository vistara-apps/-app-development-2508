import React from 'react';
import { Activity, AlertTriangle, DollarSign, TrendingUp, Pause, Play } from 'lucide-react';

const liveBots = [
  {
    id: 1,
    name: 'DCA Bitcoin Bot',
    status: 'active',
    pnl: '+$1,247',
    trades: 45,
    lastTrade: '2 hours ago',
    nextTrade: '22 hours',
  },
  {
    id: 2,
    name: 'ETH Momentum',
    status: 'active',
    pnl: '+$523',
    trades: 23,
    lastTrade: '45 minutes ago',
    nextTrade: '4.2 hours',
  },
  {
    id: 3,
    name: 'Altcoin Scalper',
    status: 'paused',
    pnl: '-$89',
    trades: 67,
    lastTrade: '1 day ago',
    nextTrade: 'Paused',
  },
];

const recentOrders = [
  { id: 1, bot: 'DCA Bitcoin Bot', type: 'BUY', amount: '0.002 BTC', price: '$45,230', status: 'filled', time: '2 hours ago' },
  { id: 2, bot: 'ETH Momentum', type: 'SELL', amount: '0.1 ETH', price: '$2,850', status: 'filled', time: '45 min ago' },
  { id: 3, bot: 'DCA Bitcoin Bot', type: 'BUY', amount: '0.0018 BTC', price: '$45,180', status: 'filled', time: '1 day ago' },
  { id: 4, bot: 'ETH Momentum', type: 'BUY', amount: '0.05 ETH', price: '$2,820', status: 'partial', time: '2 hours ago' },
];

export const LiveTrading: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-semibold text-text">Live Trading</h1>
          <p className="text-muted mt-1">Monitor your active trading bots in real-time</p>
        </div>
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2 px-3 py-2 bg-green-500/20 text-green-500 rounded-md">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-sm font-medium">Live Trading Active</span>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted text-sm">Total P&L Today</p>
              <p className="text-2xl font-semibold text-green-500">+$342</p>
            </div>
            <DollarSign className="w-8 h-8 text-green-500" />
          </div>
          <div className="flex items-center mt-2 text-sm">
            <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
            <span className="text-green-500">+2.4%</span>
            <span className="text-muted ml-1">from yesterday</span>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted text-sm">Active Orders</p>
              <p className="text-2xl font-semibold text-text">7</p>
            </div>
            <Activity className="w-8 h-8 text-primary" />
          </div>
          <div className="flex items-center mt-2 text-sm">
            <span className="text-blue-500">3 pending</span>
            <span className="text-muted ml-1">4 filled</span>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted text-sm">Trades Today</p>
              <p className="text-2xl font-semibold text-text">12</p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-500" />
          </div>
          <div className="flex items-center mt-2 text-sm">
            <span className="text-green-500">10 profitable</span>
            <span className="text-muted ml-1">2 losses</span>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted text-sm">Risk Status</p>
              <p className="text-2xl font-semibold text-green-500">Healthy</p>
            </div>
            <AlertTriangle className="w-8 h-8 text-green-500" />
          </div>
          <div className="flex items-center mt-2 text-sm">
            <span className="text-muted">2.1% of limit used</span>
          </div>
        </div>
      </div>

      {/* Active Bots */}
      <div className="card">
        <h3 className="text-lg font-semibold text-text mb-4">Active Trading Bots</h3>
        <div className="space-y-4">
          {liveBots.map((bot) => (
            <div key={bot.id} className="flex items-center justify-between p-4 bg-background rounded-md">
              <div className="flex items-center space-x-4">
                <div className={`w-3 h-3 rounded-full ${
                  bot.status === 'active' ? 'bg-green-500 animate-pulse' : 'bg-yellow-500'
                }`} />
                <div>
                  <h4 className="font-semibold text-text">{bot.name}</h4>
                  <p className="text-sm text-muted">
                    {bot.trades} trades • Last: {bot.lastTrade}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-6">
                <div className="text-right">
                  <p className={`font-semibold ${
                    bot.pnl.startsWith('+') ? 'text-green-500' : 'text-red-500'
                  }`}>
                    {bot.pnl}
                  </p>
                  <p className="text-sm text-muted">Next: {bot.nextTrade}</p>
                </div>
                
                <button className="p-2 hover:bg-surface rounded-md">
                  {bot.status === 'active' ? 
                    <Pause className="w-5 h-5 text-muted" /> : 
                    <Play className="w-5 h-5 text-muted" />
                  }
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Orders */}
      <div className="card">
        <h3 className="text-lg font-semibold text-text mb-4">Recent Orders</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-background">
                <th className="text-left py-3 px-4 text-muted text-sm font-medium">Bot</th>
                <th className="text-left py-3 px-4 text-muted text-sm font-medium">Type</th>
                <th className="text-left py-3 px-4 text-muted text-sm font-medium">Amount</th>
                <th className="text-left py-3 px-4 text-muted text-sm font-medium">Price</th>
                <th className="text-left py-3 px-4 text-muted text-sm font-medium">Status</th>
                <th className="text-left py-3 px-4 text-muted text-sm font-medium">Time</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id} className="border-b border-background/50 hover:bg-background/30">
                  <td className="py-3 px-4 text-text">{order.bot}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      order.type === 'BUY' 
                        ? 'bg-green-500/20 text-green-500' 
                        : 'bg-red-500/20 text-red-500'
                    }`}>
                      {order.type}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-text font-mono">{order.amount}</td>
                  <td className="py-3 px-4 text-text font-mono">{order.price}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      order.status === 'filled' 
                        ? 'bg-green-500/20 text-green-500' 
                        : 'bg-yellow-500/20 text-yellow-500'
                    }`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-muted">{order.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};