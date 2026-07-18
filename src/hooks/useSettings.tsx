import React, { createContext, useContext, useState, type ReactNode } from 'react';

export interface SystemSettings {
  monthlyBill: number;
  electricityRate: number;
  systemEfficiency: number;
  performanceRatio: number;
}

const defaultSettings: SystemSettings = {
  monthlyBill: 150,
  electricityRate: 0.15,
  systemEfficiency: 15, // Using percentage 15 instead of 0.15 for easier UI, we'll divide by 100 in calc
  performanceRatio: 75, // Using percentage 75 instead of 0.75
};

interface SettingsContextType {
  settings: SystemSettings;
  setSettings: (settings: SystemSettings) => void;
  resetSettings: () => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<SystemSettings>(defaultSettings);

  const resetSettings = () => setSettings(defaultSettings);

  return (
    <SettingsContext.Provider value={{ settings, setSettings, resetSettings }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettingsState = (): SettingsContextType => {
  const context = useContext(SettingsContext);
  if (context === undefined) {
    throw new Error('useSettingsState must be used within a SettingsProvider');
  }
  return context;
};
