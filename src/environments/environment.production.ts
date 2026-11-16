interface RecycLensRuntimeConfig {
  apiUrl: string;
  reverb: {
    key: string;
    host: string;
    port: number;
    scheme: 'http' | 'https';
    authEndpoint: string;
  };
}

declare global {
  interface Window {
    __RECYCLENS_CONFIG__?: RecycLensRuntimeConfig;
  }
}

const runtimeConfig = typeof window === 'undefined' ? undefined : window.__RECYCLENS_CONFIG__;

export const environment = {
  production: true,
  apiUrl: runtimeConfig?.apiUrl ?? '',
  reverb: runtimeConfig?.reverb ?? {
    key: '',
    host: '',
    port: 443,
    scheme: 'https' as const,
    authEndpoint: '',
  },
};
