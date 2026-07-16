// config/env.ts
export const ENV = {
  baseURL: process.env.BASE_URL || 'https://www.demoblaze.com',
  defaultTimeout: Number(process.env.DEFAULT_TIMEOUT) || 30000,
  headless: process.env.HEADLESS !== 'false',
};