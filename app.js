// app.js - Full Decadal Temporal Mapping & Metrics Arrays Engine

const globalAgronomyDatabase = {
    "Maize": {
        contextName: "Maize (Corn)",
        globalVolume: "1.24 Billion",
        topCountry: "USA",
        history: [
            { label: "2024 Frame", value: 1240000000, percentage: 100 },
            { label: "2014 Frame", value: 1040000000, percentage: 83 },
            { label: "2004 Frame", value: 720000000, percentage: 58 },
            { label: "1994 Frame", value: 560000000, percentage: 45 },
            { label: "1990 Benchmark", value: 480000000, percentage: 38 }
        ],
        topProducers: [
            { name: "USA", yield: "390M MT", pct: 100, lat: 37.09, lng: -95.71 },
            { name: "China", yield: "280M MT", pct: 71, lat: 35.86, lng: 104.19 },
            { name: "Brazil", yield: "120M MT", pct: 30, lat: -14.23, lng: -51.92 },
            { name: "European Union", yield: "60M MT", pct: 15, lat: 50.45, lng: 22.76 },
            { name: "Argentina", yield: "55M MT", pct: 14, lat: -38.41, lng: -63.61 }
        ]
    },
    "Cocoa": {
        contextName: "Cocoa Beans",
        globalVolume: "5.8 Million",
        topCountry: "Côte d'Ivoire",
        history: [
            { label: "2024 Frame", value: 5800000, percentage: 100 },
            { label: "2014 Frame", value: 4800000, percentage: 82 },
            { label: "2004 Frame", value: 3900000, percentage: 67 },
            { label: "1994 Frame", value: 2700000, percentage: 46 },
            { label: "1990 Benchmark", value: 2500000, percentage: 43 }
        ],
        topProducers: [
            { name: "Côte d'Ivoire", yield: "2.2M MT", pct: 100, lat: 7.54, lng: -5.55 },
            { name: "Ghana", yield: "1.1M MT", pct: 50, lat: 7.94, lng: -1.02 },
            { name: "Indonesia", yield: "750k MT", pct: 34, lat: -0.78, lng: 113.92 },
            { name: "Ecuador", yield: "360k MT", pct: 16, lat: -1.83, lng: -78.18 },
            { name: "Nigeria", yield: "280k MT", pct: 12, lat: 9.08, lng: 8.67 }
        ]
    },
    "Pineapple": {
        contextName: "Pineapples",
        globalVolume: "29.4 Million",
        topCountry: "Costa Rica",
        history: [
            { label: "2024 Frame", value: 29400000, percentage: 100 },
            { label: "2014 Frame", value: 25400000, percentage: 86 },
            { label: "2004 Frame", value: 17200000, percentage: 58 },
            { label: "1994 Frame", value: 12100000, percentage: 41 },
            { label: "1990 Benchmark", value: 11200000, percentage: 38 }
        ],
        topProducers: [
            { name: "Costa Rica", yield: "3.2M MT", pct: 100, lat: 9.74, lng: -83.75 },
            { name: "Indonesia", yield: "2.9M MT", pct: 90, lat: -0.78, lng: 113.92 },
            { name: "Philippines", yield: "2.7M MT", pct: 84, lat: 12.87, lng: 121.77 },
            { name: "Brazil", yield: "2.3M MT", pct: 71, lat: -14.23, lng: -51.92 },
            { name: "China", yield: "2.1M MT", pct: 65, lat: 35.86, lng: 104.19 }
        ]
    },
    "Mango": {
        contextName: "Mangoes, Mangosteens & Guavas",
        globalVolume: "57.2 Million",
        topCountry: "India",
        history: [
            { label: "2024 Frame", value: 57200000, percentage: 100 },
            { label: "2014 Frame", value: 45100000, percentage: 78 },
            { label: "2004 Frame", value: 29800000, percentage: 52 },
            { label: "1994 Frame", value: 21300000, percentage: 37 },
            { label: "1990 Benchmark", value: 19500000, percentage: 34 }
        ],
        topProducers: [
            { name: "India", yield: "25.0M MT", pct: 100, lat: 20.59, lng: 78.96 },
            { name: "Indonesia", yield: "3.6M MT", pct: 14, lat: -0.78, lng: 113.92 },
            { name: "China", yield: "2.4M MT", pct: 9, lat: 35.86, lng: 104.19 },
            { name: "Mexico", yield: "2.2M MT", pct: 8, lat: 23.63, lng: -102.55 },
            { name: "Pakistan", yield: "1.8M MT", pct: 7, lat: 30.37, lng: 69.34 }
        ]
    },
    "Coconut": {
        contextName: "Coconuts",
        globalVolume: "62.4 Million",
        topCountry: "Indonesia",
        history: [
            { label: "2024 Frame", value: 62400000, percentage: 100 },
            { label: "2014 Frame", value: 59100000, percentage: 94 },
            { label: "2004 Frame", value: 53200000, percentage: 85 },
            { label: "1994 Frame", value: 41800000, percentage: 66 },
            { label: "1990 Benchmark", value: 38500000, percentage: 61 }
        ],
        topProducers: [
            { name: "Indonesia", yield: "17.1M MT", pct: 100, lat: -0.78, lng: 113.92 },
            { name: "Philippines", yield: "14.7M MT", pct: 85, lat: 12.87, lng: 121.77 },
            { name: "India", yield: "14.3M MT", pct: 83, lat: 20.59, lng: 78.96 },
            { name: "Sri Lanka", yield: "2.5M MT", pct: 14, lat: 7.87, lng: 80.77 },
            { name: "Brazil", yield: "2.4M MT", pct: 14, lat: -14.23, lng: -51.92 }
        ]
    }
};

// Selection Interactivity Wireframe Hooks
let activeCropSelection = "Maize";
const tabControls = document.querySelectorAll(".crop-tab");
const timeFrameSelect = document.getElementById("timeFrameSelect");
const rawCsvDownloadBtn = document.getElementById("rawCsvDownloadBtn");

// Elements targets
const cropTitleContext = document.getElementById("cropTitleContext");
const globalYieldValue = document.getElementById("globalYieldValue");
const topProducerValue = document.getElementById("topProducerValue");
const topProducersChart = document.getElementById("topProducersChart");
const historicalVectorsChart = document.getElementById("historicalVectorsChart");

// Initialize Map Engine
let workspaceMap = L.map('leafletMapWidget').setView([20, 0], 2);
let layerGroupMarkers = L.layerGroup().addTo(workspaceMap);

L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(workspaceMap);

function processTelemetryInterface() {
    const dataModel = globalAgronomyDatabase[activeCropSelection];
    
    // Update structural text indicators
    cropTitleContext.textContent = dataModel.contextName;
    globalYieldValue.textContent = dataModel.globalVolume;
    topProducerValue.textContent = dataModel.topCountry;

    // Reset visual dynamic components
    topProducersChart.innerHTML = "";
    historicalVectorsChart.innerHTML = "";
    layerGroupMarkers.clearLayers();

    // Render Top Producers Charts via layout loops
    dataModel.topProducers.forEach(p => {
        const component = `
            <div class="visualization-bar-row">
                <div class="bar-label-meta"><span>${p.name}</span><strong>${p.yield}</strong></div>
                <div class="bar-graphic-track"><div class="bar-graphic-fill" style="width: ${p.pct}%"></div></div>
            </div>`;
        topProducersChart.insertAdjacentHTML('beforeend', component);

        // Add geo pin markers cleanly
        L.marker([p.lat, p.lng]).addTo(layerGroupMarkers)
            .bindPopup(`<b>${p.name} Production Hub</b><br>${activeCropSelection} Annual Yield: ${p.yield}`);
    });

    // Render Vector Historical Charts inside layout blocks
    dataModel.history.forEach(h => {
        const component = `
            <div class="visualization-bar-row">
                <div class="bar-label-meta"><span>${h.label}</span><strong>${h.value.toLocaleString()} Tonnes</strong></div>
                <div class="bar-graphic-track"><div class="bar-graphic-fill" style="width: ${h.percentage}%; background-color:#16a34a;"></div></div>
            </div>`;
        historicalVectorsChart.insertAdjacentHTML('beforeend', component);
    });
}

// Client-Side CSV Pipeline compiler
function compileAndDownloadCSV() {
    let csvString = "data:text/csv;charset=utf-8,";
    csvString += "Data Set,Crop Reference,Geographic Focus,Attribute Vector,Value Matrix,Source registry\n";

    Object.keys(globalAgronomyDatabase).forEach(cropKey => {
        const model = globalAgronomyDatabase[cropKey];
        model.history.forEach(h => {
            csvString += `"Historical Timeline Matrix","${cropKey}","Global Aggregate","${h.label}","${h.value}","UN FAOSTAT Database Index Gateway"\n`;
        });
        model.topProducers.forEach(p => {
            csvString += `"Top Production Matrix","${cropKey}","${p.name}","Top Producer Yield Volume","${p.yield}","UN FAOSTAT Database Index Gateway"\n`;
        });
    });

    const downloadUri = encodeURI(csvString);
    const mockAnchor = document.createElement("a");
    mockAnchor.setAttribute("href", downloadUri);
    mockAnchor.setAttribute("download", "faostat_agrilens_global_1990_to_date_export.csv");
    document.body.appendChild(mockAnchor);
    mockAnchor.click();
    document.body.removeChild(mockAnchor);
}

// Action Event Observers
tabControls.forEach(btn => {
    btn.addEventListener("click", (e) => {
        tabControls.forEach(t => t.classList.remove("active"));
        e.target.classList.add("active");
        activeCropSelection = e.target.getAttribute("data-crop");
        processTelemetryInterface();
    });
});

timeFrameSelect.addEventListener("change", processTelemetryInterface);
rawCsvDownloadBtn.addEventListener("click", compileAndDownloadCSV);

// Initial Load Execute
processTelemetryInterface();