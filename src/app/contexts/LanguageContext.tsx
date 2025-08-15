'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'ja';

interface Translations {
  [key: string]: {
    en: string;
    ja: string;
  };
}

const translations: Translations = {
  title: {
    en: 'AI Component Builder',
    ja: 'AIコンポーネントビルダー'
  },
  subtitle: {
    en: 'Generate beautiful React components with AI',
    ja: 'AIで美しいReactコンポーネントを生成'
  },
  description: {
    en: 'Create, customize, and export React components using natural language',
    ja: '自然言語でReactコンポーネントを作成、カスタマイズ、エクスポート'
  },
  prompt_placeholder: {
    en: 'Describe the component you want to create... (e.g., "Create a modern login form with email and password")',
    ja: '作成したいコンポーネントを説明してください...（例：「メールアドレスとパスワードを含むモダンなログインフォームを作成」）'
  },
  generate_button: {
    en: '✨ Generate Component',
    ja: '✨ コンポーネント生成'
  },
  generating: {
    en: '🔄 Generating...',
    ja: '🔄 生成中...'
  },
  preview_tab: {
    en: '👁️ Preview',
    ja: '👁️ プレビュー'
  },
  code_tab: {
    en: '💻 Code',
    ja: '💻 コード'
  },
  copy_code: {
    en: '📋 Copy Code',
    ja: '📋 コードをコピー'
  },
  language_toggle: {
    en: '🌐 Language',
    ja: '🌐 言語切替'
  },
  reset: {
    en: '🔄 Reset',
    ja: '🔄 リセット'
  },
  examples: {
    en: '💡 Examples',
    ja: '💡 サンプル'
  },
  example_1: {
    en: 'Modern pricing table with 3 tiers',
    ja: '3段階の料金表コンポーネント'
  },
  example_2: {
    en: 'Dark mode toggle switch component',
    ja: 'ダークモード切替スイッチ'
  },
  example_3: {
    en: 'Responsive navigation bar with dropdown',
    ja: 'ドロップダウン付きレスポンシブナビ'
  },
  success_generated: {
    en: '✅ Component generated successfully!',
    ja: '✅ コンポーネントの生成に成功しました！'
  },
  success_copied: {
    en: '📋 Code copied to clipboard!',
    ja: '📋 コードをクリップボードにコピーしました！'
  },
  error_generation: {
    en: '❌ Generation failed. Please try again.',
    ja: '❌ 生成に失敗しました。もう一度お試しください。'
  },
  error_network: {
    en: '🌐 Network error occurred',
    ja: '🌐 ネットワークエラーが発生しました'
  },
  footer_text: {
    en: 'Built with ❤️ using AI',
    ja: '❤️ AIで構築'
  }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
