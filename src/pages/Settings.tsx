import React, { useState } from 'react';
import { Save, Shield, Bell, CreditCard, User } from 'lucide-react';

export const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'billing', label: 'Billing', icon: CreditCard },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-semibold text-text">Settings</h1>
        <p className="text-muted mt-1">Manage your account and trading preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <nav className="space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md transition-colors text-left ${
                    activeTab === tab.id
                      ? 'bg-primary text-white'
                      : 'text-muted hover:bg-surface hover:text-text'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          {activeTab === 'profile' && (
            <div className="card">
              <h3 className="text-lg font-semibold text-text mb-4">Profile Information</h3>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-text mb-1">
                      First Name
                    </label>
                    <input type="text" defaultValue="John" className="input w-full" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text mb-1">
                      Last Name
                    </label>
                    <input type="text" defaultValue="Doe" className="input w-full" />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text mb-1">
                    Email Address
                  </label>
                  <input type="email" defaultValue="john@example.com" className="input w-full" />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text mb-1">
                    Timezone
                  </label>
                  <select className="input w-full">
                    <option>UTC-5 (Eastern Time)</option>
                    <option>UTC-8 (Pacific Time)</option>
                    <option>UTC+0 (Greenwich Mean Time)</option>
                  </select>
                </div>
                
                <button className="btn btn-primary flex items-center space-x-2">
                  <Save className="w-4 h-4" />
                  <span>Save Changes</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-6">
              <div className="card">
                <h3 className="text-lg font-semibold text-text mb-4">Password</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-text mb-1">
                      Current Password
                    </label>
                    <input type="password" className="input w-full" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text mb-1">
                      New Password
                    </label>
                    <input type="password" className="input w-full" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text mb-1">
                      Confirm New Password
                    </label>
                    <input type="password" className="input w-full" />
                  </div>
                  <button className="btn btn-primary">Update Password</button>
                </div>
              </div>

              <div className="card">
                <h3 className="text-lg font-semibold text-text mb-4">Two-Factor Authentication</h3>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-text">Secure your account with 2FA</p>
                    <p className="text-sm text-muted">Add an extra layer of security to your account</p>
                  </div>
                  <button className="btn btn-secondary">Enable 2FA</button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="card">
              <h3 className="text-lg font-semibold text-text mb-4">Notification Preferences</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-text">Trade Notifications</p>
                    <p className="text-sm text-muted">Get notified when your bots execute trades</p>
                  </div>
                  <input type="checkbox" defaultChecked className="toggle" />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-text">Risk Alerts</p>
                    <p className="text-sm text-muted">Receive alerts when risk limits are approached</p>
                  </div>
                  <input type="checkbox" defaultChecked className="toggle" />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-text">Performance Reports</p>
                    <p className="text-sm text-muted">Weekly performance summaries</p>
                  </div>
                  <input type="checkbox" className="toggle" />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-text">System Updates</p>
                    <p className="text-sm text-muted">Platform updates and maintenance notices</p>
                  </div>
                  <input type="checkbox" defaultChecked className="toggle" />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'billing' && (
            <div className="space-y-6">
              <div className="card">
                <h3 className="text-lg font-semibold text-text mb-4">Current Plan</h3>
                <div className="bg-background p-4 rounded-md">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-lg font-semibold text-text">Pro Plan</span>
                    <span className="text-accent font-bold">$29/month</span>
                  </div>
                  <p className="text-muted text-sm mb-4">
                    Next billing date: January 15, 2024
                  </p>
                  <div className="flex space-x-3">
                    <button className="btn btn-secondary">Change Plan</button>
                    <button className="btn btn-primary">Upgrade</button>
                  </div>
                </div>
              </div>

              <div className="card">
                <h3 className="text-lg font-semibold text-text mb-4">Payment Method</h3>
                <div className="bg-background p-4 rounded-md">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-text">Connected Wallet</p>
                      <p className="text-sm text-muted font-mono">0x1234...5678</p>
                    </div>
                    <button className="btn btn-secondary">Change</button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};