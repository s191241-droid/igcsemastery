// =============================================
//  IGCSE Mastery — app.js
//  Edit this file to add subjects, topics, questions
// =============================================

// ---- DATA ----
const SUBJECTS = [
  { code: "0620", name: "Chemistry", level: "IGCSE", papers: ["Paper 1", "Paper 2", "Paper 4", "Paper 6"] },
  { code: "0610", name: "Biology",   level: "IGCSE", papers: ["Paper 1", "Paper 2", "Paper 4", "Paper 6"] },
  { code: "0625", name: "Physics",   level: "IGCSE", papers: ["Paper 1", "Paper 2", "Paper 4", "Paper 6"] },
  { code: "0580", name: "Mathematics", level: "IGCSE", papers: ["Paper 1", "Paper 2", "Paper 3", "Paper 4"] },
  { code: "0470", name: "History",   level: "IGCSE", papers: ["Paper 1", "Paper 2", "Paper 4"] },
  { code: "0460", name: "Geography", level: "IGCSE", papers: ["Paper 1", "Paper 2", "Paper 4"] },
  { code: "0500", name: "English Language", level: "IGCSE", papers: ["Paper 1", "Paper 2"] },
  { code: "0455", name: "Economics", level: "IGCSE", papers: ["Paper 1", "Paper 2"] },
];

const TOPICS = {
  "0620": [
    "States of Matter", "Atomic Structure", "Chemical Bonding", "Chemical Formulae",
    "Chemical Equations", "Stoichiometry and Moles", "Acids, Bases and Salts",
    "Electricity and Chemistry", "Chemical Energetics", "Rate of Reaction",
    "Reversible Reactions", "Redox", "The Periodic Table", "Group Properties",
    "Metals and Metal Extraction", "Air and Water", "Organic Chemistry – Fuels",
    "Organic Chemistry – Homologous Series", "Organic Chemistry – Reactions",
    "Sulfur", "Nitrogen and Fertilisers", "Synthetic Polymers",
  ],
  "0610": [
    "Cell Structure", "Cell Organisation", "Movement in and out of Cells",
    "Biological Molecules", "Enzymes", "Plant Nutrition (Photosynthesis)",
    "Animal Nutrition", "Transport in Plants", "Transport in Animals",
    "Disease and Immunity", "Gas Exchange", "Respiration",
    "Excretion", "Coordination and Response", "Homeostasis",
    "Reproduction in Plants", "Reproduction in Animals", "Inheritance",
    "Variation and Selection", "Organisms and their Environment",
    "Human Influences on Ecosystems", "Biotechnology",
  ],
  "0625": [
    "Motion", "Forces", "Turning Effect of Forces", "Momentum",
    "Energy, Work and Power", "Pressure", "Kinetic Particle Model",
    "Thermal Properties of Matter", "Thermal Energy Transfer",
    "Properties of Waves", "Light", "Electromagnetic Spectrum",
    "Sound", "Magnetism", "Electrostatics", "Electric Circuits",
    "Electromagnetic Effects", "Atomic Physics", "Nuclear Physics",
  ],
  "0580": [
    "Number", "Algebra and Formulae", "Functions", "Coordinate Geometry",
    "Geometry", "Mensuration", "Trigonometry", "Transformations",
    "Vectors", "Probability", "Statistics", "Matrices",
    "Sequences", "Inequalities", "Graphs of Functions",
  ],
  "0470": [
    "Versailles and Its Aftermath", "Rise of Hitler", "World War Two",
    "Cold War Origins", "Korea and Vietnam", "End of Cold War",
    "League of Nations", "United Nations", "Medicine Through Time",
    "American West", "Germany 1919–1945", "Russia and USSR",
  ],
  "0460": [
    "Coasts", "Rivers and Flooding", "Earthquakes and Volcanoes",
    "Weather and Climate", "Population", "Migration",
    "Settlement", "Agriculture", "Industry",
    "Tourism", "Energy", "Water", "Environmental Hazards",
  ],
  "0500": [
    "Reading Comprehension", "Summary Writing", "Directed Writing",
    "Descriptive Writing", "Narrative Writing", "Argumentative Writing",
    "Analysing Language", "Comparing Texts",
  ],
  "0455": [
    "Basic Economic Problem", "Allocation of Resources", "Microeconomics",
    "Macroeconomic Aims", "Government Policy", "International Trade",
    "Globalisation", "Developing Economies",
  ],
};

// Sample questions — replace with your real database
// Format: { id, year, paper, topic, code, text, markScheme[] }
const QUESTIONS = {
  "0620": [
    { id:1, year:2024, paper:"Paper 2", topic:"Atomic Structure", code:"0620/Feb/Mar/24/21 Q3",
      text:"(a) State the relative charge and relative mass of a proton.\n(b) Define the term 'isotopes'.\n(c) The element neon has two main isotopes: ²⁰Ne and ²²Ne. Calculate the relative atomic mass of neon given that 90% of atoms are ²⁰Ne and 10% are ²²Ne.",
      markScheme:["(a) Charge: +1, Mass: 1","(b) Atoms of the same element with the same number of protons but different numbers of neutrons","(c) (90×20 + 10×22)/100 = 20.2"]
    },
    { id:2, year:2024, paper:"Paper 4", topic:"Rate of Reaction", code:"0620/May/Jun/24/42 Q2",
      text:"Describe an experiment to investigate how concentration of hydrochloric acid affects the rate of reaction with marble chips. Include how you would measure the rate, control variables, and how results should be presented.",
      markScheme:["Measure volume of CO₂ gas produced using a gas syringe or inverted measuring cylinder","Same mass and size of marble chips each time","Same temperature; same volume of acid","Plot volume of CO₂ vs time; steeper gradient = faster rate","Repeat each concentration for reliability"]
    },
    { id:3, year:2023, paper:"Paper 2", topic:"Chemical Bonding", code:"0620/Oct/Nov/23/22 Q5",
      text:"(a) Draw a dot-and-cross diagram for a molecule of ammonia (NH₃). Show outer electrons only.\n(b) Predict the bond angle in NH₃ and explain why it differs from a regular tetrahedral angle.",
      markScheme:["(a) N with 3 bonding pairs and 1 lone pair, each H with shared pair","(b) Bond angle ≈107°","Lone pair takes up more space than bonding pairs","Greater repulsion from lone pair pushes bonding pairs closer together"]
    },
    { id:4, year:2023, paper:"Paper 4", topic:"Organic Chemistry – Reactions", code:"0620/May/Jun/23/41 Q4",
      text:"Ethanol can be converted to ethanoic acid. (a) Name the reagent and conditions required. (b) Write a balanced equation for the reaction. (c) Describe a simple chemical test to distinguish ethanol from ethanoic acid.",
      markScheme:["(a) Acidified potassium manganate(VII) / potassium dichromate(VI); heat under reflux","(b) CH₃CH₂OH + 2[O] → CH₃COOH + H₂O","(c) Add sodium carbonate — ethanoic acid fizzes/effervesces (CO₂ produced); ethanol does not react"]
    },
    { id:5, year:2022, paper:"Paper 2", topic:"Stoichiometry and Moles", code:"0620/Oct/Nov/22/21 Q6",
      text:"Calculate the mass of calcium carbonate (CaCO₃) needed to produce 3.6 dm³ of carbon dioxide at RTP when heated strongly. (Molar volume at RTP = 24 dm³/mol; Ar: Ca=40, C=12, O=16)",
      markScheme:["Moles of CO₂ = 3.6/24 = 0.15 mol","CaCO₃ → CaO + CO₂ (1:1 ratio)","Moles of CaCO₃ = 0.15 mol","Mass = 0.15 × 100 = 15 g"]
    },
  ],
  "0610": [
    { id:1, year:2024, paper:"Paper 2", topic:"Cell Structure", code:"0610/May/Jun/24/21 Q1",
      text:"(a) State three differences between a plant cell and an animal cell.\n(b) Explain the role of mitochondria in a cell.",
      markScheme:["(a) Plant cell has: cell wall / chloroplasts / large central vacuole — any 3","(b) Site of aerobic respiration / produces ATP / releases energy from glucose for cell activities"]
    },
    { id:2, year:2024, paper:"Paper 4", topic:"Enzymes", code:"0610/Oct/Nov/24/42 Q3",
      text:"Describe how the structure of an enzyme relates to its function. Explain what happens when an enzyme is denatured, including which bonds are affected.",
      markScheme:["Enzyme has an active site with specific complementary shape to substrate","Substrate binds to form enzyme-substrate complex","Denaturation: permanent change in 3D shape / active site changes shape","Hydrogen bonds (and other bonds) holding tertiary structure are broken","Substrate can no longer fit — enzyme non-functional"]
    },
    { id:3, year:2023, paper:"Paper 2", topic:"Gas Exchange", code:"0610/May/Jun/23/22 Q4",
      text:"Describe the features of the alveoli that make them well-suited for gas exchange.",
      markScheme:["Large surface area — millions of alveoli","Thin walls — one cell thick / short diffusion distance","Good blood supply — capillary network maintains concentration gradient","Moist lining — gases dissolve for diffusion","Ventilation maintains concentration gradient"]
    },
  ],
  "0625": [
    { id:1, year:2024, paper:"Paper 2", topic:"Electric Circuits", code:"0625/May/Jun/24/22 Q7",
      text:"A resistor of resistance 12 Ω is connected in parallel with a resistor of resistance 6 Ω. This combination is connected to a 6V battery. Calculate: (a) the combined resistance, (b) the total current from the battery, (c) the current through the 12 Ω resistor.",
      markScheme:["(a) 1/R = 1/12 + 1/6 = 1/4, R = 4 Ω","(b) I = V/R = 6/4 = 1.5 A","(c) I = V/R = 6/12 = 0.5 A"]
    },
    { id:2, year:2023, paper:"Paper 4", topic:"Waves", code:"0625/Oct/Nov/23/41 Q2",
      text:"(a) State what is meant by the term 'frequency' of a wave.\n(b) A wave travels at 340 m/s with a wavelength of 0.85 m. Calculate its frequency.\n(c) State one difference between transverse and longitudinal waves.",
      markScheme:["(a) Number of complete oscillations per second / number of waves passing a point per second","(b) f = v/λ = 340/0.85 = 400 Hz","(c) Transverse: oscillations perpendicular to direction of travel; Longitudinal: oscillations parallel to direction of travel"]
    },
  ],
  "0580": [
    { id:1, year:2024, paper:"Paper 4", topic:"Trigonometry", code:"0580/May/Jun/24/42 Q5",
      text:"A triangle has sides of length 7 cm, 10 cm, and an included angle of 58°. Calculate: (a) the length of the third side using the cosine rule, (b) the area of the triangle.",
      markScheme:["(a) c² = 7² + 10² − 2(7)(10)cos58° = 49 + 100 − 74.2 = 74.8, c = 8.65 cm","(b) Area = ½ × 7 × 10 × sin58° = 29.7 cm²"]
    },
    { id:2, year:2023, paper:"Paper 2", topic:"Algebra and Formulae", code:"0580/Oct/Nov/23/22 Q3",
      text:"Solve the equation: 3x² − 5x − 2 = 0. Give your answers correct to 2 decimal places.",
      markScheme:["Using quadratic formula: x = (5 ± √(25+24))/6 = (5 ± 7)/6","x = 2 or x = −0.33","Both answers required for full marks"]
    },
  ],
};

// ---- STATE ----
let selectedSubject = null;
let selectedTopics  = new Set();
let activePapers    = new Set();

// ---- INIT ----
window.addEventListener("DOMContentLoaded", () => {
  buildSubjectGrid();
  buildYearSelectors();
});

function buildSubjectGrid() {
  const grid = document.getElementById("subject-grid");
  SUBJECTS.forEach(s => {
    const btn = document.createElement("button");
    btn.className = "subject-btn";
    btn.dataset.code = s.code;
    btn.innerHTML = `
      <div class="subj-code">${s.code}</div>
      <div class="subj-name">${s.name}</div>
      <div class="subj-level">${s.level}</div>
    `;
    btn.onclick = () => selectSubject(s.code, btn);
    grid.appendChild(btn);
  });
}

function buildYearSelectors() {
  const from = document.getElementById("year-from");
  const to   = document.getElementById("year-to");
  for (let y = 2010; y <= 2025; y++) {
    from.add(new Option(y, y));
    to.add(new Option(y, y));
  }
  from.value = 2020;
  to.value   = 2025;
}

function selectSubject(code, btn) {
  selectedSubject = code;
  selectedTopics.clear();
  activePapers.clear();

  document.querySelectorAll(".subject-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");

  showFilters(code);
  showTopics(code);
  document.getElementById("step-generate").style.display = "none";
  document.getElementById("preview-panel").style.display = "none";
}

function showFilters(code) {
  const subj = SUBJECTS.find(s => s.code === code);
  const checks = document.getElementById("paper-checks");
  checks.innerHTML = "";
  subj.papers.forEach(p => {
    const pill = document.createElement("button");
    pill.className = "check-pill active";
    pill.textContent = p;
    activePapers.add(p);
    pill.onclick = () => {
      if (activePapers.has(p)) { activePapers.delete(p); pill.classList.remove("active"); }
      else { activePapers.add(p); pill.classList.add("active"); }
      updateGeneratePanel();
    };
    checks.appendChild(pill);
  });
  show("step-filters");
}

function showTopics(code) {
  const grid = document.getElementById("topic-grid");
  grid.innerHTML = "";
  (TOPICS[code] || []).forEach(t => {
    const chip = document.createElement("button");
    chip.className = "topic-chip";
    chip.innerHTML = `<span class="tick"></span>${t}`;
    chip.onclick = () => {
      if (selectedTopics.has(t)) { selectedTopics.delete(t); chip.classList.remove("selected"); }
      else { selectedTopics.add(t); chip.classList.add("selected"); }
      updateGeneratePanel();
    };
    grid.appendChild(chip);
  });
  show("step-topics");
}

function selectAllTopics() {
  if (!selectedSubject) return;
  selectedTopics = new Set(TOPICS[selectedSubject] || []);
  document.querySelectorAll(".topic-chip").forEach(c => c.classList.add("selected"));
  updateGeneratePanel();
}

function clearTopics() {
  selectedTopics.clear();
  document.querySelectorAll(".topic-chip").forEach(c => c.classList.remove("selected"));
  updateGeneratePanel();
}

function updateGeneratePanel() {
  const panel = document.getElementById("step-generate");
  if (selectedTopics.size === 0) { panel.style.display = "none"; return; }

  const subj    = SUBJECTS.find(s => s.code === selectedSubject);
  const fromY   = +document.getElementById("year-from").value;
  const toY     = +document.getElementById("year-to").value;
  const qCount  = getFilteredQuestions().length;

  document.getElementById("gen-summary").innerHTML =
    `<strong>${subj.name} (${selectedSubject})</strong><br>
     Topics: ${[...selectedTopics].join(", ")}<br>
     Papers: ${[...activePapers].join(", ")} &nbsp;|&nbsp; Years: ${fromY}–${toY}<br>
     <strong>${qCount} question${qCount !== 1 ? "s" : ""} found</strong>`;

  show("step-generate");
}

function getFilteredQuestions() {
  if (!selectedSubject) return [];
  const fromY = +document.getElementById("year-from").value;
  const toY   = +document.getElementById("year-to").value;
  return (QUESTIONS[selectedSubject] || []).filter(q =>
    selectedTopics.has(q.topic) &&
    activePapers.has(q.paper) &&
    q.year >= fromY &&
    q.year <= toY
  );
}

// ---- PREVIEW ----
function previewQuestions() {
  const qs = getFilteredQuestions();
  const panel = document.getElementById("preview-panel");
  const list  = document.getElementById("preview-list");

  document.getElementById("preview-title").textContent = "Questions Preview";
  document.getElementById("preview-count").textContent = `${qs.length} questions`;
  list.innerHTML = "";

  if (qs.length === 0) {
    list.innerHTML = `<p style="color:var(--muted);font-size:.9rem;padding:1rem 0">No questions match your filter. Try selecting more topics or a wider year range.</p>`;
  } else {
    qs.forEach((q, i) => {
      const card = document.createElement("div");
      card.className = "q-card";
      card.innerHTML = `
        <div class="q-header" onclick="toggleQ('qb${i}','qt${i}')">
          <div class="q-num">${i+1}</div>
          <div class="q-info">
            <div class="q-tags">
              <span class="qtag qtag-year">${q.year}</span>
              <span class="qtag qtag-paper">${q.paper}</span>
              <span class="qtag qtag-topic">${q.topic}</span>
              <span class="qtag qtag-marks">${q.code}</span>
            </div>
            <div class="q-text" style="white-space:pre-line">${q.text}</div>
          </div>
          <div class="q-toggle" id="qt${i}">▾</div>
        </div>
        <div class="q-body" id="qb${i}">
          <div class="ms-label">Mark scheme</div>
          <ul class="ms-list">${q.markScheme.map(m => `<li>${m}</li>`).join("")}</ul>
        </div>`;
      list.appendChild(card);
    });
  }

  panel.style.display = "block";
  panel.scrollIntoView({ behavior: "smooth", block: "start" });
}

function toggleQ(bodyId, arrowId) {
  const body  = document.getElementById(bodyId);
  const arrow = document.getElementById(arrowId);
  const open  = body.classList.toggle("open");
  arrow.classList.toggle("open", open);
}

// ---- PDF GENERATION ----
async function generatePDF() {
  const qs = getFilteredQuestions();
  if (qs.length === 0) {
    alert("No questions match your selection. Try selecting more topics or adjusting the year range.");
    return;
  }

  const btn = document.getElementById("gen-btn");
  const bar = document.getElementById("progress-bar");
  const fill = document.getElementById("progress-fill");
  const lbl  = document.getElementById("progress-label");

  btn.disabled = true;
  btn.textContent = "Building PDF…";
  bar.style.display = "block";

  setProgress(fill, lbl, 10, "Creating document…");
  await sleep(200);

  const { PDFDocument, rgb, StandardFonts } = PDFLib;
  const pdfDoc = await PDFDocument.create();
  const font   = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontB  = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  const subj    = SUBJECTS.find(s => s.code === selectedSubject);
  const fromY   = document.getElementById("year-from").value;
  const toY     = document.getElementById("year-to").value;

  // Cover page
  const cover = pdfDoc.addPage([595, 842]);
  const cW = 595, cH = 842;

  cover.drawRectangle({ x:0, y:0, width:cW, height:cH, color: rgb(0.31, 0.27, 0.90) });
  cover.drawRectangle({ x:0, y:0, width:cW, height:160, color: rgb(0.05, 0.05, 0.07) });

  cover.drawText("IGCSE Mastery", { x:50, y:cH-80, size:28, font:fontB, color:rgb(1,1,1) });
  cover.drawText("Topical Past Papers", { x:50, y:cH-115, size:14, font, color:rgb(0.8,0.8,1) });

  cover.drawText(`${subj.name} (${selectedSubject})`, { x:50, y:cH-200, size:22, font:fontB, color:rgb(1,1,1) });
  cover.drawText(`Topics: ${[...selectedTopics].slice(0,4).join(", ")}${selectedTopics.size>4?" + more":""}`,
    { x:50, y:cH-235, size:11, font, color:rgb(0.85,0.85,1), maxWidth:490 });
  cover.drawText(`Papers: ${[...activePapers].join(", ")}   |   Years: ${fromY}–${toY}`,
    { x:50, y:cH-260, size:11, font, color:rgb(0.85,0.85,1) });
  cover.drawText(`Total questions: ${qs.length}`,
    { x:50, y:cH-290, size:11, font, color:rgb(0.85,0.85,1) });

  cover.drawText("igcsemastery.vercel.app", { x:50, y:50, size:11, font, color:rgb(0.6,0.6,0.8) });
  cover.drawText("Free for all students", { x:50, y:32, size:9, font, color:rgb(0.5,0.5,0.7) });

  setProgress(fill, lbl, 30, "Adding questions…");
  await sleep(200);

  // Question pages
  for (let i = 0; i < qs.length; i++) {
    const q = qs[i];
    const page = pdfDoc.addPage([595, 842]);
    const W = 595, M = 50;
    let y = 790;

    // header bar
    page.drawRectangle({ x:0, y:810, width:W, height:32, color:rgb(0.31,0.27,0.90) });
    page.drawText(`${subj.name} (${selectedSubject}) — ${[...selectedTopics].join(", ")}`,
      { x:M, y:820, size:9, font, color:rgb(1,1,1) });
    page.drawText(`igcsemastery.vercel.app`, { x:W-160, y:820, size:9, font, color:rgb(0.8,0.8,1) });

    // question number
    page.drawRectangle({ x:M, y:y-22, width:32, height:22, color:rgb(0.31,0.27,0.90) });
    page.drawText(`${i+1}`, { x:M+10, y:y-16, size:11, font:fontB, color:rgb(1,1,1) });

    // reference
    page.drawText(q.code, { x:M+42, y:y-16, size:9, font, color:rgb(0.5,0.5,0.5) });

    // topic badge
    page.drawRectangle({ x:W-M-120, y:y-22, width:120, height:20, color:rgb(0.94,0.99,0.97) });
    page.drawText(q.topic.substring(0,20), { x:W-M-116, y:y-16, size:8, font, color:rgb(0.05,0.6,0.43) });

    y -= 40;

    // question text — wrap lines
    const lines = wrapText(q.text, 68);
    for (const line of lines) {
      if (y < 80) break;
      page.drawText(line, { x:M, y, size:11, font, color:rgb(0.06,0.07,0.09) });
      y -= 16;
    }

    y -= 16;
    page.drawLine({ start:{x:M,y}, end:{x:W-M,y}, thickness:0.5, color:rgb(0.8,0.8,0.8) });
    y -= 14;

    // mark scheme
    page.drawText("Mark Scheme", { x:M, y, size:9, font:fontB, color:rgb(0.4,0.4,0.4) });
    y -= 14;
    for (const mark of q.markScheme) {
      if (y < 60) break;
      const mLines = wrapText("✓ " + mark, 66);
      for (const ml of mLines) {
        page.drawText(ml, { x:M+8, y, size:10, font, color:rgb(0.05,0.6,0.43) });
        y -= 14;
      }
      y -= 2;
    }

    setProgress(fill, lbl, 30 + Math.round((i+1)/qs.length * 60), `Adding question ${i+1} of ${qs.length}…`);
    if (i % 5 === 0) await sleep(30);
  }

  setProgress(fill, lbl, 95, "Saving PDF…");
  await sleep(200);

  const bytes = await pdfDoc.save();
  const blob  = new Blob([bytes], { type: "application/pdf" });
  const url   = URL.createObjectURL(blob);
  const a     = document.createElement("a");
  a.href = url;
  a.download = `IGCSE-${subj.name}-Topical-${fromY}-${toY}.pdf`;
  a.click();
  URL.revokeObjectURL(url);

  setProgress(fill, lbl, 100, "Done! PDF downloaded.");
  await sleep(1500);

  btn.disabled = false;
  btn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12l7 7 7-7"/></svg> Download PDF`;
  bar.style.display = "none";
}

// ---- HELPERS ----
function wrapText(text, maxChars) {
  const lines = [];
  const paragraphs = text.split("\n");
  for (const para of paragraphs) {
    const words = para.split(" ");
    let line = "";
    for (const w of words) {
      if ((line + " " + w).trim().length > maxChars) {
        if (line) lines.push(line.trim());
        line = w;
      } else {
        line = (line + " " + w).trim();
      }
    }
    if (line) lines.push(line.trim());
  }
  return lines;
}

function setProgress(fill, lbl, pct, msg) {
  fill.style.width = pct + "%";
  lbl.textContent  = msg;
}

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

function show(id) {
  const el = document.getElementById(id);
  el.style.display = "block";
  setTimeout(() => el.scrollIntoView({ behavior:"smooth", block:"nearest" }), 50);
}
