import axios from 'axios';
import { type LocationData } from '../types/location';
import { type SolarCalculations } from '../hooks/useSolarCalculations';

// Initialize the API with the key from Vite environment variables
const apiKey = import.meta.env.VITE_GROQ_API_KEY;

export const generateAiSummary = async (
  location: LocationData,
  calculations: SolarCalculations
): Promise<string> => {
  if (!apiKey) {
    throw new Error('Groq API key is missing. Please check your .env file.');
  }

  const prompt = `
    You are an expert Solar Consultant writing an executive summary for a "SolarSpace AI Feasibility Report".
    Write a persuasive, professional, and easy-to-understand 2-3 paragraph summary for a homeowner.
    
    Here is the data for their specific location and system:
    - Location: ${location.displayName}
    - Recommended System Size: ${calculations.systemSizeKw.toFixed(1)} kW
    - Estimated Yearly Generation: ${Math.round(calculations.yearlyGeneration).toLocaleString()} kWh
    - Financial Savings (Yearly): $${Math.round(calculations.yearlySavings).toLocaleString()}
    - 25-Year Lifetime Savings: $${(Math.round(calculations.yearlySavings) * 25).toLocaleString()}
    - Payback Period: ${calculations.paybackPeriodYears.toFixed(1)} years
    - Annual CO2 Avoided: ${Math.round(calculations.co2ReductionKg).toLocaleString()} kg

    Guidelines:
    - Do not include greetings (e.g. "Dear Homeowner") or sign-offs.
    - Focus on why this is a good investment based on the payback period and lifetime savings.
    - Mention the environmental impact.
    - Keep it concise, engaging, and highly professional.
    - Output plain text (no markdown, bolding, or headers, just paragraphs separated by newlines) so it looks good in a PDF.
  `;

  try {
    const result = await axios.post(
      'https://api.groq.com/openai/v1/chat/completions',
      {
        model: 'llama-3.3-70b-versatile',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.7
      },
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        }
      }
    );
    
    return result.data.choices[0].message.content;
  } catch (error: any) {
    console.error('Error generating AI summary:', error);
    const message = error.response?.data?.error?.message || error.message || 'Unknown error occurred';
    throw new Error(`Groq API Error: ${message}`);
  }
};
