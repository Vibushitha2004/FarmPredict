import type { PredictionResponse } from "@shared/schema";

export function exportToCsv(data: any, prediction: PredictionResponse, filename: string = "fertilizeiq_prediction.csv"): void {
  const rows: string[][] = [
    ["FertilizeIQ Prediction Report"],
    ["Generated on", new Date().toLocaleString()],
    [],
    ["Input Data"],
    ["Soil Moisture (%)", data.soilMoisture.toString()],
    ["Nitrogen (kg/ha)", data.nitrogen.toString()],
    ["Phosphorus (kg/ha)", data.phosphorus.toString()],
    ["Potassium (kg/ha)", data.potassium.toString()],
    ["Crop Type", data.cropType],
    ["Acreage", data.acreage.toString()],
    ["Unit System", data.unitSystem],
  ];

  if (data.temperature !== undefined) {
    rows.push(["Temperature (°C)", data.temperature.toString()]);
  }
  if (data.rainfall !== undefined) {
    rows.push(["Rainfall (mm)", data.rainfall.toString()]);
  }

  rows.push([]);
  rows.push(["Prediction Results"]);

  if (prediction.fertilizer) {
    rows.push(["Fertilizer Recommendation"]);
    rows.push(["Per Acre", `${prediction.fertilizer.value} ${prediction.fertilizer.unit}`]);
    rows.push(["Total", `${prediction.fertilizer.totalValue} ${prediction.fertilizer.totalUnit}`]);
    rows.push(["Nitrogen (N)", `${prediction.fertilizer.nitrogenValue} ${prediction.fertilizer.unit}`]);
    rows.push(["Phosphorus (P)", `${prediction.fertilizer.phosphorusValue} ${prediction.fertilizer.unit}`]);
    rows.push(["Potassium (K)", `${prediction.fertilizer.potassiumValue} ${prediction.fertilizer.unit}`]);
    rows.push(["Severity", prediction.fertilizer.severity]);
    rows.push(["Recommendation", prediction.fertilizer.recommendation]);
    rows.push([]);
  }

  if (prediction.water) {
    rows.push(["Water Recommendation"]);
    rows.push(["Per Acre", `${prediction.water.value} ${prediction.water.unit}`]);
    rows.push(["Total", `${prediction.water.totalValue} ${prediction.water.totalUnit}`]);
    rows.push(["Severity", prediction.water.severity]);
    rows.push(["Recommendation", prediction.water.recommendation]);
    rows.push([]);
  }

  if (prediction.alerts.length > 0) {
    rows.push(["Alerts"]);
    prediction.alerts.forEach(alert => {
      rows.push([alert.type.toUpperCase(), alert.message]);
    });
  }

  const csvContent = rows.map(row => row.map(cell => `"${cell}"`).join(",")).join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  const url = URL.createObjectURL(blob);
  
  link.setAttribute("href", url);
  link.setAttribute("download", filename);
  link.style.visibility = "hidden";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function exportToPdf(data: any, prediction: PredictionResponse): void {
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("Please allow popups to export PDF");
    return;
  }

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>FertilizeIQ Prediction Report</title>
      <style>
        body { 
          font-family: Arial, sans-serif; 
          max-width: 800px; 
          margin: 40px auto; 
          padding: 20px;
          color: #333;
        }
        h1 { color: #16a34a; border-bottom: 3px solid #16a34a; padding-bottom: 10px; }
        h2 { color: #15803d; margin-top: 30px; border-bottom: 1px solid #ddd; padding-bottom: 5px; }
        h3 { color: #166534; margin-top: 20px; }
        .section { margin: 20px 0; }
        .grid { display: grid; grid-template-columns: 200px 1fr; gap: 10px; margin: 10px 0; }
        .grid-item { padding: 8px; }
        .label { font-weight: bold; background: #f5f5f5; }
        .value { background: #fafafa; }
        .alert { 
          padding: 12px; 
          margin: 10px 0; 
          border-radius: 4px; 
          border-left: 4px solid;
        }
        .alert.warning { background: #fef3c7; border-color: #f59e0b; }
        .alert.info { background: #dbeafe; border-color: #3b82f6; }
        .alert.danger { background: #fee2e2; border-color: #ef4444; }
        .severity { 
          display: inline-block; 
          padding: 4px 12px; 
          border-radius: 4px; 
          font-weight: bold;
        }
        .severity.low { background: #d1fae5; color: #065f46; }
        .severity.medium { background: #fed7aa; color: #9a3412; }
        .severity.high { background: #fecaca; color: #991b1b; }
        .timestamp { color: #666; font-size: 14px; margin-bottom: 20px; }
        @media print {
          body { margin: 0; }
        }
      </style>
    </head>
    <body>
      <h1>FertilizeIQ Prediction Report</h1>
      <div class="timestamp">Generated on ${new Date().toLocaleString()}</div>
      
      <div class="section">
        <h2>Input Data</h2>
        <div class="grid">
          <div class="grid-item label">Soil Moisture</div>
          <div class="grid-item value">${data.soilMoisture}%</div>
          
          <div class="grid-item label">Nitrogen (N)</div>
          <div class="grid-item value">${data.nitrogen} kg/ha</div>
          
          <div class="grid-item label">Phosphorus (P)</div>
          <div class="grid-item value">${data.phosphorus} kg/ha</div>
          
          <div class="grid-item label">Potassium (K)</div>
          <div class="grid-item value">${data.potassium} kg/ha</div>
          
          <div class="grid-item label">Crop Type</div>
          <div class="grid-item value">${data.cropType.charAt(0).toUpperCase() + data.cropType.slice(1)}</div>
          
          <div class="grid-item label">Acreage</div>
          <div class="grid-item value">${data.acreage} acres</div>
          
          <div class="grid-item label">Unit System</div>
          <div class="grid-item value">${data.unitSystem === "metric" ? "Metric" : "Imperial"}</div>
          
          ${data.temperature !== undefined ? `
            <div class="grid-item label">Temperature</div>
            <div class="grid-item value">${data.temperature}°C</div>
          ` : ""}
          
          ${data.rainfall !== undefined ? `
            <div class="grid-item label">Rainfall</div>
            <div class="grid-item value">${data.rainfall} mm</div>
          ` : ""}
        </div>
      </div>

      ${prediction.fertilizer ? `
        <div class="section">
          <h2>Fertilizer Recommendation</h2>
          <div class="grid">
            <div class="grid-item label">Per Acre</div>
            <div class="grid-item value">${prediction.fertilizer.value} ${prediction.fertilizer.unit}</div>
            
            <div class="grid-item label">Total Amount</div>
            <div class="grid-item value">${prediction.fertilizer.totalValue} ${prediction.fertilizer.totalUnit}</div>
            
            <div class="grid-item label">Nitrogen (N)</div>
            <div class="grid-item value">${prediction.fertilizer.nitrogenValue} ${prediction.fertilizer.unit}</div>
            
            <div class="grid-item label">Phosphorus (P)</div>
            <div class="grid-item value">${prediction.fertilizer.phosphorusValue} ${prediction.fertilizer.unit}</div>
            
            <div class="grid-item label">Potassium (K)</div>
            <div class="grid-item value">${prediction.fertilizer.potassiumValue} ${prediction.fertilizer.unit}</div>
            
            <div class="grid-item label">Severity</div>
            <div class="grid-item value">
              <span class="severity ${prediction.fertilizer.severity}">${prediction.fertilizer.severity.toUpperCase()}</span>
            </div>
          </div>
          <h3>Recommendation</h3>
          <p>${prediction.fertilizer.recommendation}</p>
        </div>
      ` : ""}

      ${prediction.water ? `
        <div class="section">
          <h2>Water Recommendation</h2>
          <div class="grid">
            <div class="grid-item label">Per Acre</div>
            <div class="grid-item value">${prediction.water.value} ${prediction.water.unit}</div>
            
            <div class="grid-item label">Total Amount</div>
            <div class="grid-item value">${prediction.water.totalValue} ${prediction.water.totalUnit}</div>
            
            <div class="grid-item label">Severity</div>
            <div class="grid-item value">
              <span class="severity ${prediction.water.severity}">${prediction.water.severity.toUpperCase()}</span>
            </div>
          </div>
          <h3>Recommendation</h3>
          <p>${prediction.water.recommendation}</p>
        </div>
      ` : ""}

      ${prediction.alerts.length > 0 ? `
        <div class="section">
          <h2>Alerts</h2>
          ${prediction.alerts.map(alert => `
            <div class="alert ${alert.type}">
              <strong>${alert.type.toUpperCase()}:</strong> ${alert.message}
            </div>
          `).join("")}
        </div>
      ` : ""}

      <div class="section">
        <p style="font-size: 12px; color: #666; margin-top: 40px; border-top: 1px solid #ddd; padding-top: 20px;">
          This report was generated by FertilizeIQ. Predictions are based on rule-based calculations and should be used as guidance. 
          Consult with agricultural experts for specific recommendations.
        </p>
      </div>
    </body>
    </html>
  `;

  printWindow.document.write(html);
  printWindow.document.close();
  
  setTimeout(() => {
    printWindow.print();
  }, 250);
}
