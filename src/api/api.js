
const API_URL = import.meta.env.VITE_API_URL;

export const getStudents = async () => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error('Data fetch karne mein error aaya!');
    }
    return await response.json();
  } catch (error) {
    console.error("API Error:", error);
    throw error; // Error ko component tak bhejne ke liye
  }
};