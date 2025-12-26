type Theme = 'dark' | 'light' | 'system';

export type ThemeProviderProps = {
  children: ReactNode;
  defaultTheme?: Theme;
  storageKey?: string;
};

type ThemeProviderState = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
};

export const val = {
  theme,
  setTheme: (theme: Theme) => {
    localStorage.setItem(storageKey, theme);
    setTheme(theme);
  },
};
