import jsPDF from 'jspdf';
import { type ClimateSummary } from '../types/climate';
import { type SystemSettings } from '../hooks/useSettings';
import { type SolarCalculations } from '../hooks/useSolarCalculations';
import { type LocationData } from '../types/location';

export const generatePdfReport = (
  location: LocationData,
  climateData: ClimateSummary,
  settings: SystemSettings,
  calculations: SolarCalculations,
  aiSummary?: string
) => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;
  let yPos = 20;

  const addText = (text: string, size: number, isBold: boolean = false, align: 'left' | 'center' = 'left') => {
    doc.setFontSize(size);
    doc.setFont('helvetica', isBold ? 'bold' : 'normal');
    
    // Auto-wrap text if too long
    const lines = doc.splitTextToSize(text, pageWidth - margin * 2);
    
    if (yPos + (lines.length * size * 0.4) > 280) {
      doc.addPage();
      yPos = 20;
    }

    if (align === 'center') {
      doc.text(lines, pageWidth / 2, yPos, { align: 'center' });
    } else {
      doc.text(lines, margin, yPos);
    }
    
    yPos += (lines.length * size * 0.4) + 4;
  };

  const addSpacing = (space: number = 10) => {
    yPos += space;
  };

  // 1. Title Page
  addText('SolarSpace AI Feasibility Report', 24, true, 'center');
  addSpacing(5);
  addText(`Location: ${location.displayName}`, 12, false, 'center');
  addText(`Date: ${new Date().toLocaleDateString()}`, 12, false, 'center');
  addSpacing(20);

  // 2. Executive Summary
  addText('AI Executive Summary', 16, true);
  doc.setLineWidth(0.5);
  doc.line(margin, yPos - 3, pageWidth - margin, yPos - 3);
  addSpacing(5);
  
  if (aiSummary) {
    // Gemini may return paragraphs separated by double newlines
    const paragraphs = aiSummary.split('\n').filter(p => p.trim() !== '');
    paragraphs.forEach(p => {
      addText(p.trim(), 12);
      addSpacing(2);
    });
  } else {
    // Fallback if AI generation failed or is missing
    addText(`Based on your input and NASA meteorological data, SolarSpace AI recommends a ${calculations.systemSizeKw.toFixed(1)} kW solar installation for this location.`, 12);
    addText(`This system is estimated to generate ${Math.round(calculations.yearlyGeneration).toLocaleString()} kWh annually, providing an estimated $${Math.round(calculations.yearlySavings).toLocaleString()} in yearly savings.`, 12);
    addText(`The estimated payback period is ${calculations.paybackPeriodYears.toFixed(1)} years, avoiding ${Math.round(calculations.co2ReductionKg).toLocaleString()} kg of CO2 emissions per year.`, 12);
  }
  
  addSpacing();

  // 3. Location Overview
  addText('Location Overview', 16, true);
  doc.line(margin, yPos - 3, pageWidth - margin, yPos - 3);
  addSpacing(5);
  addText(`Coordinates: ${location.lat.toFixed(4)}° N, ${location.lon.toFixed(4)}° E`, 12);
  addText(`Solar Suitability Score: ${climateData.solarSuitabilityScore.toFixed(0)} / 100`, 12);
  addText(`Peak Sun Hours: ${climateData.peakSunHours.toFixed(2)} hours/day`, 12);
  addText(`Annual Average Irradiance: ${climateData.annualAverageIrradiance.toFixed(2)} kWh/m²/day`, 12);
  addSpacing();

  // 4. System Sizing
  addText('System Sizing', 16, true);
  doc.line(margin, yPos - 3, pageWidth - margin, yPos - 3);
  addSpacing(5);
  addText(`Assumed Monthly Bill: $${settings.monthlyBill}`, 12);
  addText(`Electricity Rate: $${settings.electricityRate}/kWh`, 12);
  addText(`System Efficiency: ${settings.systemEfficiency}%`, 12);
  addText(`Performance Ratio: ${settings.performanceRatio}%`, 12);
  addSpacing();

  // 5. Generation Forecast
  addText('Generation Forecast', 16, true);
  doc.line(margin, yPos - 3, pageWidth - margin, yPos - 3);
  addSpacing(5);
  Object.keys(calculations.monthlyGeneration).sort().forEach(month => {
    const val = calculations.monthlyGeneration[month];
    addText(`${month}: ${Math.round(val).toLocaleString()} kWh`, 12);
  });
  addSpacing();

  // 6. Financial Analysis
  addText('Financial Analysis', 16, true);
  doc.line(margin, yPos - 3, pageWidth - margin, yPos - 3);
  addSpacing(5);
  addText(`Estimated Installation Cost: $${(calculations.systemSizeKw * 3000).toLocaleString()}`, 12);
  addText(`Yearly Savings: $${Math.round(calculations.yearlySavings).toLocaleString()}`, 12);
  addText(`25-Year Lifetime Savings: $${(Math.round(calculations.yearlySavings) * 25).toLocaleString()}`, 12, true);
  addText(`Payback Timeline: ${calculations.paybackPeriodYears.toFixed(1)} years`, 12);
  addSpacing();

  // 7. Environmental Impact
  addText('Environmental Impact', 16, true);
  doc.line(margin, yPos - 3, pageWidth - margin, yPos - 3);
  addSpacing(5);
  addText(`Annual CO2 Avoided: ${Math.round(calculations.co2ReductionKg).toLocaleString()} kg`, 12);
  const trees = Math.round(calculations.co2ReductionKg / 21); // ~21kg CO2 per mature tree per year
  addText(`Equivalent to planting approximately ${trees} trees per year.`, 12);
  addSpacing();

  // 8. Component Recommendations
  addText('Component Recommendations', 16, true);
  doc.line(margin, yPos - 3, pageWidth - margin, yPos - 3);
  addSpacing(5);
  addText('- Solar Panels: Tier 1 Monocrystalline Silicon (High Efficiency)', 12);
  addText('- Inverter: String Inverter or Microinverters based on shading', 12);
  addText('- Mounting: Standard roof-flush mount or ground mount depending on space', 12);
  addSpacing();

  // 9. Next Steps
  addText('Next Steps', 16, true);
  doc.line(margin, yPos - 3, pageWidth - margin, yPos - 3);
  addSpacing(5);
  addText('1. Contact local certified solar installers for exact quotes.', 12);
  addText('2. Request a structural assessment of your roof.', 12);
  addText('3. Check local grid interconnection policies and permits.', 12);
  addText('4. Investigate federal and state solar tax incentives.', 12);

  // Save the PDF
  doc.save('SolarSpace_Feasibility_Report.pdf');
};
