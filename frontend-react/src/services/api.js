export const API_BASE = "http://localhost:5001";

export async function calculateBMI(weight, height) {
  try {
    const response = await fetch(`${API_BASE}/api/bmi/calculate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ weight, height })
    });

    return await response.json();
  } catch (error) {
    console.error("API Error:", error);
    return null;
  }
}
