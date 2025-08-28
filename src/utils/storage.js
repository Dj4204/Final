import AsyncStorage from '@react-native-async-storage/async-storage';

export const saveDraft = async (key, data) => {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error("Error saving draft:", error);
  }
};

export const loadDraft = async (key) => {
  try {
    const value = await AsyncStorage.getItem(key);
    return value ? JSON.parse(value) : null;
  } catch (error) {
    console.error("Error loading draft:", error);
    return null;
  }
};

export const clearDraft = async (key) => {
  try {
    await AsyncStorage.removeItem(key);
  } catch (error) {
    console.error("Error clearing draft:", error);
  }
};
