/* ============================================================
   MedCore — equipment-data.js
   Single source of truth for all equipment data
   ============================================================ */

const EQUIPMENT = [
  {
    id: 1,
    name: '3T MRI Scanner — MAGNETOM Lumina',
    brand: 'Siemens Healthineers',
    category: 'MRI',
    isNew: true,
    tags: ['Imaging', 'Neurology', 'Oncology', 'AI-Powered'],
    thumb: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=600&q=80',
    images: [
      { src: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=1000&q=80', caption: 'MAGNETOM Lumina — Front View' },
      { src: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1000&q=80', caption: 'AI Diagnostic Interface' },
      { src: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1000&q=80', caption: 'Control Room' },
      { src: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=1000&q=80', caption: 'Patient Access Bore' },
      { src: 'https://images.unsplash.com/photo-1551076805-e1869033e561?w=1000&q=80', caption: 'Installation Complete' },
    ],
    shortDesc: 'Ultra-high-field 3 Tesla MRI with AI-assisted diagnostics, whisper-quiet bore, and helium-free magnet design.',
    longDesc: `<p>The MAGNETOM Lumina represents the pinnacle of clinical MRI technology. Combining a 3 Tesla ultra-high field strength with Siemens' proprietary BioMatrix technology and our integrated AI-Rad Companion platform, this system delivers diagnostic confidence that was simply unachievable a generation ago.</p>
<h3>AI-Assisted Diagnostics</h3>
<p>At the heart of the Lumina is NeuraScan AI™, trained on over 2 million anonymised clinical scans. The system flags anomalies, prioritises urgent findings, and provides structured reporting support — all within seconds of scan completion. Radiologists report a 40% reduction in reading time without any compromise in diagnostic accuracy.</p>
<h3>Patient Comfort by Design</h3>
<p>The 70cm bore diameter and whisper-quiet Quiet Suite technology have transformed the patient experience. Noise levels are reduced by up to 97% compared to conventional systems, making examinations accessible to even the most anxious patients, including paediatric cases, without sedation.</p>
<h3>Zero-Helium Operation</h3>
<p>The Lumina's sealed magnet requires zero liquid helium refills throughout its entire operational lifetime — eliminating the single largest maintenance cost and supply-chain risk for radiology departments.</p>`,
    specs: [
      { key: 'Field Strength', val: '3.0 Tesla' },
      { key: 'Bore Diameter', val: '70 cm' },
      { key: 'Gradient Strength', val: '80 mT/m' },
      { key: 'Slew Rate', val: '200 T/m/s' },
      { key: 'Helium Fill', val: 'Zero-boil-off sealed' },
      { key: 'Max Patient Weight', val: '227 kg' },
    ],
    fullSpecs: [
      { group: 'Magnet', rows: [['Field Strength', '3.0 T'], ['Homogeneity (50cm DSV)', '< 0.5 ppm'], ['Fringe Field', '2.0m × 3.1m'], ['Helium Fill', 'Zero-boil-off, sealed']] },
      { group: 'Gradients', rows: [['Peak Amplitude', '80 mT/m'], ['Slew Rate', '200 T/m/s'], ['Rise Time', '0.4 ms']] },
      { group: 'Patient Handling', rows: [['Bore Diameter', '70 cm'], ['Patient Table Length', '200 cm'], ['Max Weight', '227 kg'], ['Table Speed', '100 cm/s']] },
      { group: 'Clinical', rows: [['Noise Reduction', 'Up to 97% (Quiet Suite)'], ['AI Integration', 'NeuraScan AI™'], ['Coil Elements', 'Up to 204 channels']] },
    ],
    documents: [
      { name: 'Product Brochure', size: '4.2 MB', type: 'PDF' },
      { name: 'Technical Specifications', size: '1.8 MB', type: 'PDF' },
      { name: 'Installation Requirements', size: '890 KB', type: 'PDF' },
      { name: 'Clinical Applications Guide', size: '6.1 MB', type: 'PDF' },
    ]
  },
  {
    id: 2,
    name: '128-Slice CT Scanner — SOMATOM Go.Top',
    brand: 'Siemens Healthineers',
    category: 'CT',
    isNew: false,
    tags: ['Imaging', 'Cardiology', 'Oncology', 'Emergency'],
    thumb: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=600&q=80',
    images: [
      { src: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1000&q=80', caption: 'CT Scanner — Main View' },
      { src: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1000&q=80', caption: 'Reconstruction Interface' },
      { src: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1000&q=80', caption: 'Operator Console' },
      { src: 'https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=1000&q=80', caption: 'Gantry Detail' },
    ],
    shortDesc: '128-slice CT with ultra-fast scanning, ADMIRE AI dose reduction, and dedicated cardiology and oncology protocols.',
    longDesc: `<p>The SOMATOM Go.Top brings together ultra-fast rotation speeds, advanced AI dose reduction, and an intuitive tablet-based workflow to deliver superior diagnostic performance for even the most challenging patient cases.</p>
<h3>AI-Powered Dose Reduction</h3>
<p>ADMIRE (Advanced Modelled Iterative Reconstruction) reduces patient radiation dose by up to 60% while maintaining or improving image quality. This is particularly significant for paediatric and oncology patients who require repeated scanning over time.</p>
<h3>Cardiac and Vascular Excellence</h3>
<p>With a rotation time of 0.25 seconds and high temporal resolution, the Go.Top delivers clear cardiac images even at elevated heart rates — eliminating the need for beta-blockers in the majority of coronary CT angiography cases.</p>`,
    specs: [
      { key: 'Slice Count', val: '128 slices' },
      { key: 'Rotation Time', val: '0.25 s' },
      { key: 'Detector Width', val: '38.4 mm' },
      { key: 'Spatial Resolution', val: '0.3 mm' },
      { key: 'Dose Reduction', val: 'Up to 60% (ADMIRE)' },
      { key: 'Gantry Aperture', val: '78 cm' },
    ],
    fullSpecs: [
      { group: 'Scanner', rows: [['Slice Count', '128'], ['Rotation Time', '0.25 s'], ['Gantry Aperture', '78 cm'], ['Detector Rows', '64']] },
      { group: 'Performance', rows: [['Spatial Resolution', '0.3 mm'], ['Temporal Resolution', '66 ms'], ['Pitch Range', '0.1 – 3.2']] },
      { group: 'Dose', rows: [['Dose Modulation', 'CARE Dose4D'], ['Reconstruction', 'ADMIRE (AI)'], ['Reduction vs FBP', 'Up to 60%']] },
    ],
    documents: [
      { name: 'Product Brochure', size: '3.8 MB', type: 'PDF' },
      { name: 'Clinical Applications', size: '5.2 MB', type: 'PDF' },
      { name: 'Technical Specifications', size: '1.4 MB', type: 'PDF' },
    ]
  },
  {
    id: 3,
    name: 'EPIQ Elite Ultrasound System',
    brand: 'Philips Healthcare',
    category: 'Ultrasound',
    isNew: false,
    tags: ['Imaging', 'Cardiology', 'OB/GYN', 'Vascular'],
    thumb: 'https://images.unsplash.com/photo-1583912267550-d974498f9edd?w=600&q=80',
    images: [
      { src: 'https://images.unsplash.com/photo-1583912267550-d974498f9edd?w=1000&q=80', caption: 'EPIQ Elite — Main System' },
      { src: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1000&q=80', caption: 'Cardiac Imaging Mode' },
      { src: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1000&q=80', caption: 'Advanced Visualisation' },
    ],
    shortDesc: 'Premium ultrasound platform with nSIGHT Imaging architecture, AI-guided cardiac analysis, and real-time 3D/4D.',
    longDesc: `<p>The EPIQ Elite is Philips' most advanced ultrasound system, incorporating nSIGHT Imaging architecture and a comprehensive suite of AI-powered analysis tools across cardiology, obstetrics, vascular, and general imaging applications.</p>
<h3>nSIGHT Imaging Architecture</h3>
<p>A completely reimagined signal processing pipeline delivers dramatically improved signal-to-noise ratios, enabling clear images even in the most acoustically challenging patients. Tissue harmonics are processed with unprecedented resolution across the full imaging depth.</p>
<h3>Cardiac AI Suite</h3>
<p>HeartModel A.I. provides fully automated cardiac quantification — left ventricular volumes, ejection fraction, and wall motion analysis — generated in seconds without manual tracing. Consistently reproducible measurements reduce inter-observer variability.</p>`,
    specs: [
      { key: 'Architecture', val: 'nSIGHT Imaging' },
      { key: 'Display', val: '23" 4K Touchscreen' },
      { key: 'Transducer Ports', val: '4 Active' },
      { key: 'Modes', val: 'B, M, CW, PW, Color, 3D/4D' },
      { key: 'AI Features', val: 'HeartModel, Auto OB' },
      { key: 'Connectivity', val: 'DICOM 3.0, HL7' },
    ],
    fullSpecs: [
      { group: 'System', rows: [['Architecture', 'nSIGHT'], ['Display', '23" 4K UHD'], ['Transducer Ports', '4 Active + 1 CW'], ['Weight', '108 kg']] },
      { group: 'Imaging', rows: [['Modes', 'B, M, CW, PW, CFM, PD, 3D/4D'], ['Frame Rate', 'Up to 500 fps'], ['Depth', '40 cm max']] },
      { group: 'Connectivity', rows: [['DICOM', '3.0 Full'], ['HL7', 'Yes'], ['Network', 'Gigabit Ethernet']] },
    ],
    documents: [
      { name: 'Product Overview', size: '4.6 MB', type: 'PDF' },
      { name: 'Transducer Catalogue', size: '2.1 MB', type: 'PDF' },
    ]
  },
  {
    id: 4,
    name: 'Puritan Bennett 980 Ventilator',
    brand: 'Medtronic',
    category: 'Critical Care',
    isNew: false,
    tags: ['ICU', 'Ventilation', 'Neonatal', 'Paediatric', 'Adult'],
    thumb: 'https://images.unsplash.com/photo-1551884170-09fb70a3a2ed?w=600&q=80',
    images: [
      { src: 'https://images.unsplash.com/photo-1551884170-09fb70a3a2ed?w=1000&q=80', caption: 'PB 980 — Full System View' },
      { src: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1000&q=80', caption: 'Ventilator Display Interface' },
      { src: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=1000&q=80', caption: 'ICU Installation' },
    ],
    shortDesc: 'Advanced ICU ventilator covering neonatal to adult patients, with PAV+ mode, integrated spirometry, and lung-protection protocols.',
    longDesc: `<p>The Puritan Bennett 980 is a high-acuity ventilator designed for the full spectrum of intensive care patients — from the most vulnerable premature neonates to the most complex adult respiratory failure cases.</p>
<h3>Proportional Assist Ventilation+</h3>
<p>PAV+ mode continuously measures patient effort and lung mechanics 300 times per second, delivering ventilation that automatically adapts to the patient's actual respiratory needs. Studies show PAV+ reduces patient-ventilator dyssynchrony by up to 80% compared to conventional pressure-support modes.</p>`,
    specs: [
      { key: 'Patient Range', val: 'Neonatal to Adult' },
      { key: 'Tidal Volume', val: '2 mL – 2,500 mL' },
      { key: 'Flow Rate', val: 'Up to 200 L/min' },
      { key: 'Modes', val: 'VC, PC, PAV+, NAVA, CPAP' },
      { key: 'Display', val: '15" Colour Touchscreen' },
      { key: 'Battery Backup', val: '4 hours internal' },
    ],
    fullSpecs: [
      { group: 'Ventilation', rows: [['Tidal Volume', '2–2500 mL'], ['Rate', '1–150 bpm'], ['PEEP', '0–45 cmH₂O'], ['FiO₂', '21–100%']] },
      { group: 'Monitoring', rows: [['Spirometry', 'Integrated real-time'], ['Waveforms', 'Flow, Pressure, Volume'], ['Alarms', '> 60 configurable']] },
    ],
    documents: [
      { name: 'Clinical Reference Manual', size: '8.4 MB', type: 'PDF' },
      { name: 'Quick Setup Guide', size: '1.2 MB', type: 'PDF' },
    ]
  },
  {
    id: 5,
    name: 'cobas 8000 Modular Analyzer',
    brand: 'Roche Diagnostics',
    category: 'Laboratory',
    isNew: false,
    tags: ['Chemistry', 'Immunoassay', 'Hematology', 'High-Throughput'],
    thumb: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?w=600&q=80',
    images: [
      { src: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?w=1000&q=80', caption: 'cobas 8000 — Full Line View' },
      { src: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1000&q=80', caption: 'Sample Processing Track' },
      { src: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=1000&q=80', caption: 'Operator Workstation' },
    ],
    shortDesc: 'High-throughput modular analyser handling up to 3,600 tests/hour across clinical chemistry, immunoassay, and special chemistry.',
    longDesc: `<p>The cobas 8000 is the backbone of high-volume hospital laboratories, combining exceptional throughput with Roche's industry-leading reagent stability and onboard QC intelligence to deliver results with the lowest total cost per test in its class.</p>
<h3>Modular Scalability</h3>
<p>Up to four analytical modules can be connected to a single pre-analytical track, allowing laboratories to build the exact configuration they need today and expand as volume grows — without replacing the core infrastructure.</p>`,
    specs: [
      { key: 'Throughput', val: 'Up to 3,600 tests/hr' },
      { key: 'Modules', val: 'Up to 4 analytical' },
      { key: 'Sample Volume', val: '1.5 – 2.0 µL' },
      { key: 'Onboard Capacity', val: '4,800 sample positions' },
      { key: 'STAT Turnaround', val: '< 10 minutes' },
      { key: 'Connectivity', val: 'LIS, LIMS, HL7' },
    ],
    fullSpecs: [
      { group: 'Performance', rows: [['Max Throughput', '3,600 tests/hr'], ['STAT Time', '< 10 min'], ['Sample Volume', '1.5 µL minimum']] },
      { group: 'Capacity', rows: [['Sample Positions', '4,800'], ['Reagent Positions', '200 onboard'], ['ISE', 'Up to 9 electrolytes']] },
    ],
    documents: [
      { name: 'System Overview', size: '3.2 MB', type: 'PDF' },
      { name: 'Reagent Catalogue', size: '5.8 MB', type: 'PDF' },
    ]
  },
  {
    id: 6,
    name: 'IntelliVue MX750 Patient Monitor',
    brand: 'Philips Healthcare',
    category: 'Monitoring',
    isNew: true,
    tags: ['ICU', 'Monitoring', 'Telemetry', 'Neonatal'],
    thumb: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&q=80',
    images: [
      { src: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1000&q=80', caption: 'IntelliVue MX750 — Main Display' },
      { src: 'https://images.unsplash.com/photo-1551884170-09fb70a3a2ed?w=1000&q=80', caption: 'ICU Deployment' },
      { src: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1000&q=80', caption: 'Central Station Integration' },
    ],
    shortDesc: 'Flagship ICU patient monitor with 15" HD display, Early Warning Score automation, and Philips IntelliVue network integration.',
    longDesc: `<p>The IntelliVue MX750 is Philips' most capable bedside patient monitor, combining comprehensive physiological parameter measurement with intelligent alarm management and seamless electronic health record integration.</p>
<h3>Intelligent Alarm Management</h3>
<p>The MX750's SmartAlarm Technology analyses the clinical context of each alarm before escalating to the bedside team, reducing nuisance alarms by up to 44%. Clinical staff report dramatically improved focus on genuine deterioration events.</p>`,
    specs: [
      { key: 'Display', val: '15" HD 1280×1024' },
      { key: 'Parameters', val: 'ECG, SpO₂, IBP, NIBP, Temp, EtCO₂' },
      { key: 'ECG Leads', val: '3/5/6/10/12' },
      { key: 'Arrhythmia Detection', val: '> 50 algorithms' },
      { key: 'Network', val: 'IntelliVue, DICOM, HL7' },
      { key: 'Battery', val: '2 hours internal' },
    ],
    fullSpecs: [
      { group: 'Display', rows: [['Screen', '15" HD LCD'], ['Resolution', '1280 × 1024'], ['Touchscreen', 'Yes, multi-touch']] },
      { group: 'Parameters', rows: [['ECG', '3/5/6/10/12 lead'], ['SpO₂', 'Masimo SET + Nellcor'], ['NIBP', 'Oscillometric + manual'], ['IBP', 'Up to 4 channels'], ['Temperature', '2 channels'], ['EtCO₂', 'Mainstream / Sidestream']] },
    ],
    documents: [
      { name: 'Product Overview', size: '2.8 MB', type: 'PDF' },
      { name: 'Alarm Management Guide', size: '1.6 MB', type: 'PDF' },
    ]
  },
  {
    id: 7,
    name: 'EVIS X1 Endoscopy System',
    brand: 'Olympus Medical',
    category: 'Surgical',
    isNew: true,
    tags: ['Endoscopy', 'GI', 'Surgical', 'Imaging'],
    thumb: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=600&q=80',
    images: [
      { src: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?w=1000&q=80', caption: 'EVIS X1 — Full System' },
      { src: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1000&q=80', caption: 'Endoscope Detail' },
      { src: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1000&q=80', caption: 'AI-Assisted Detection' },
    ],
    shortDesc: 'Next-generation endoscopy platform with 4K imaging, AI-assisted polyp detection, and advanced image enhancement technologies.',
    longDesc: `<p>EVIS X1 represents a generational leap in endoscopic imaging, combining 4K CMOS sensors, white light and NBI imaging, and real-time AI-assisted detection to dramatically improve early detection rates for gastrointestinal pathology.</p>
<h3>AI-Assisted Detection (CADe)</h3>
<p>The integrated computer-aided detection module analyses the live endoscopic image in real time, highlighting areas of potential polyp or lesion presence. Clinical studies show a 30% improvement in adenoma detection rates when using the AI assist feature.</p>`,
    specs: [
      { key: 'Resolution', val: '4K Ultra HD' },
      { key: 'Image Enhancement', val: 'NBI, BLI, LCI' },
      { key: 'AI Detection', val: 'CADe real-time' },
      { key: 'Processor', val: 'CV-1500' },
      { key: 'Light Source', val: 'LED LHXT-1' },
      { key: 'Scope Compatibility', val: 'Full EVIS X1 range' },
    ],
    fullSpecs: [
      { group: 'Imaging', rows: [['Resolution', '4K UHD CMOS'], ['Enhancement', 'NBI, BLI, LCI, TXI'], ['AI', 'CADe (real-time)']] },
      { group: 'System', rows: [['Processor', 'CV-1500'], ['Light Source', 'LED LHXT-1'], ['Display', '31.5" 4K monitor']] },
    ],
    documents: [
      { name: 'System Overview', size: '4.4 MB', type: 'PDF' },
      { name: 'Scope Catalogue', size: '6.2 MB', type: 'PDF' },
    ]
  },
  {
    id: 8,
    name: 'DC-80 Expert Ultrasound',
    brand: 'Mindray',
    category: 'Ultrasound',
    isNew: false,
    tags: ['Imaging', 'OB/GYN', 'Cardiology', 'Point-of-Care'],
    thumb: 'https://images.unsplash.com/photo-1583912267550-d974498f9edd?w=600&q=80',
    images: [
      { src: 'https://images.unsplash.com/photo-1583912267550-d974498f9edd?w=1000&q=80', caption: 'DC-80 Expert — Main View' },
      { src: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=1000&q=80', caption: 'Advanced Cardiac Imaging' },
    ],
    shortDesc: 'High-performance cart-based ultrasound with Zone Sonography Technology+, 5D analysis tools, and comprehensive cardiac package.',
    longDesc: `<p>The DC-80 Expert delivers premium ultrasound performance through Mindray's proprietary ZST+ architecture and a comprehensive suite of intelligent measurement tools across cardiology, obstetrics, and vascular specialties.</p>`,
    specs: [
      { key: 'Architecture', val: 'ZST+ (Zone Sonography)' },
      { key: 'Display', val: '21.5" Full HD Touch' },
      { key: 'Transducer Ports', val: '3 Active + 1 Pencil' },
      { key: 'OB Tools', val: '5D NT, 5D Heart, Auto-OB' },
      { key: 'Cardiac AI', val: 'Auto EF, LV Strain' },
      { key: 'Storage', val: '2TB internal SSD' },
    ],
    fullSpecs: [
      { group: 'System', rows: [['Architecture', 'ZST+'], ['Display', '21.5" FHD'], ['Storage', '2 TB SSD'], ['OS', 'Linux (embedded)']] },
      { group: 'Imaging', rows: [['Modes', 'B, M, Color, PW, CW, 3D/4D'], ['5D Tools', 'NT, Heart, Echo, VCI, Follicle']] },
    ],
    documents: [
      { name: 'Product Brochure', size: '3.1 MB', type: 'PDF' },
    ]
  },
];

/* helper — get by id */
function getEquipmentById(id) {
  return EQUIPMENT.find(e => e.id === +id) || null;
}

/* helper — get related (same category, different id) */
function getRelated(id, limit = 3) {
  const item = getEquipmentById(id);
  if (!item) return [];
  return EQUIPMENT.filter(e => e.category === item.category && e.id !== item.id).slice(0, limit);
}

/* categories list */
const EQUIP_CATEGORIES = ['All', ...new Set(EQUIPMENT.map(e => e.category))];
