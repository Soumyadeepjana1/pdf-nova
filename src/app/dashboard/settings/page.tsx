"use client";

import { useState } from "react";
import { Settings, User, Lock, Bell, Palette, Trash2, Shield, Loader2, CheckCircle } from "lucide-react";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => { setIsSaving(false); setSaved(true); setTimeout(() => setSaved(false), 2000); }, 1000);
  };

  const tabs = [
    { id: "profile", label: "Profile", icon: User },
    { id: "security", label: "Security", icon: Lock },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "appearance", label: "Appearance", icon: Palette },
  ];

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-light mb-8 flex items-center gap-2">
        <Settings className="w-6 h-6 text-light-400" />
        Settings
      </h1>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-8">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
              activeTab === tab.id
                ? "gradient-bg text-white shadow-lg shadow-primary/20"
                : "glass text-light-400 hover:text-light hover:bg-white/[0.06]"
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      <div className="glass rounded-2xl p-8">
        {activeTab === "profile" && (
          <div className="space-y-6">
            <div className="flex items-center gap-4 pb-6 border-b border-white/[0.06]">
              <div className="w-16 h-16 rounded-full gradient-bg flex items-center justify-center text-xl font-bold text-white">JD</div>
              <div>
                <h3 className="font-semibold text-light">John Doe</h3>
                <p className="text-sm text-light-500">Student Plan • Member since Jan 2025</p>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-light-300 mb-1.5">Full Name</label>
                <input type="text" defaultValue="John Doe" className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-sm text-light focus:outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/20" />
              </div>
              <div>
                <label className="block text-sm font-medium text-light-300 mb-1.5">Email</label>
                <input type="email" defaultValue="john@university.edu" className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-sm text-light focus:outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/20" />
              </div>
              <div>
                <label className="block text-sm font-medium text-light-300 mb-1.5">University</label>
                <input type="text" defaultValue="Stanford University" className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-sm text-light focus:outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/20" />
              </div>
              <div>
                <label className="block text-sm font-medium text-light-300 mb-1.5">Phone</label>
                <input type="tel" defaultValue="+1 234 567 8900" className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-sm text-light focus:outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/20" />
              </div>
            </div>
          </div>
        )}

        {activeTab === "security" && (
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-light mb-4 flex items-center gap-2"><Lock className="w-4 h-4" /> Change Password</h3>
              <div className="space-y-4 max-w-md">
                <div>
                  <label className="block text-sm font-medium text-light-300 mb-1.5">Current Password</label>
                  <input type="password" className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-sm text-light focus:outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/20" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-light-300 mb-1.5">New Password</label>
                  <input type="password" className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-sm text-light focus:outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/20" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-light-300 mb-1.5">Confirm New Password</label>
                  <input type="password" className="w-full px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-sm text-light focus:outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/20" />
                </div>
              </div>
            </div>
            <div className="pt-6 border-t border-white/[0.06]">
              <h3 className="font-semibold text-light mb-3 flex items-center gap-2"><Shield className="w-4 h-4" /> Two-Factor Authentication</h3>
              <p className="text-sm text-light-500 mb-4">Add an extra layer of security to your account.</p>
              <button className="px-5 py-2.5 rounded-xl glass border border-white/10 text-sm font-medium text-light hover:bg-white/[0.06] transition-all">Enable 2FA</button>
            </div>
            <div className="pt-6 border-t border-white/[0.06]">
              <h3 className="font-semibold text-danger mb-2 flex items-center gap-2"><Trash2 className="w-4 h-4" /> Delete Account</h3>
              <p className="text-sm text-light-500 mb-4">Permanently delete your account and all data. This cannot be undone.</p>
              <button className="px-5 py-2.5 rounded-xl border border-danger/30 text-sm font-medium text-danger hover:bg-danger/10 transition-all">Delete Account</button>
            </div>
          </div>
        )}

        {activeTab === "notifications" && (
          <div className="space-y-4">
            {[
              { label: "Email notifications for file completions", defaultChecked: true },
              { label: "Weekly usage report", defaultChecked: true },
              { label: "Product updates and news", defaultChecked: false },
              { label: "Marketing emails and promotions", defaultChecked: false },
              { label: "Security alerts", defaultChecked: true },
            ].map((item, i) => (
              <label key={i} className="flex items-center justify-between p-4 rounded-xl hover:bg-white/[0.02] transition-all cursor-pointer">
                <span className="text-sm text-light-300">{item.label}</span>
                <div className="relative">
                  <input type="checkbox" defaultChecked={item.defaultChecked} className="sr-only peer" />
                  <div className="w-10 h-5 rounded-full bg-white/[0.08] peer-checked:gradient-bg transition-all" />
                  <div className="absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white/50 peer-checked:bg-white peer-checked:translate-x-5 transition-all" />
                </div>
              </label>
            ))}
          </div>
        )}

        {activeTab === "appearance" && (
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-light mb-4">Theme</h3>
              <div className="flex gap-3">
                {["Dark", "Light", "System"].map((theme) => (
                  <button
                    key={theme}
                    className={`px-5 py-3 rounded-xl text-sm font-medium transition-all ${
                      theme === "Dark" ? "gradient-bg text-white shadow-lg shadow-primary/20" : "glass text-light-400 hover:text-light"
                    }`}
                  >
                    {theme}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Save Button */}
        <div className="flex items-center gap-3 mt-8 pt-6 border-t border-white/[0.06]">
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="px-6 py-2.5 rounded-xl gradient-bg text-white text-sm font-semibold btn-glow flex items-center gap-2 disabled:opacity-50"
          >
            {isSaving ? <><Loader2 className="w-4 h-4 animate-spin" /> Saving...</> : saved ? <><CheckCircle className="w-4 h-4" /> Saved!</> : "Save Changes"}
          </button>
          <button className="px-6 py-2.5 rounded-xl glass border border-white/10 text-sm font-medium text-light-400 hover:text-light hover:bg-white/[0.06] transition-all">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
