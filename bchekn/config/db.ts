
export const STORAGE_KEYS = {
  PROPERTIES: 'moonstar_properties_v2',
  SETTINGS: 'moonstar_settings'
};

export const getDB = <T>(key: string, defaultValue: T): T => {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : defaultValue;
};

export const saveDB = <T>(key: string, data: T): void => {
  localStorage.setItem(key, JSON.stringify(data));
};
