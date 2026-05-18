// =================== DATA ===================
const ORGAN_DATA = {
  eye: {
    name: "THE EYE",
    subtitle: "VISUAL SENSORY ORGAN // OPTIC SYSTEM",
    icon: "👁",
    color: "#00e5ff",
    metrics: [
      { val: "~120M", lbl: "PHOTORECEPTORS" },
      { val: "10M+", lbl: "COLORS" },
      { val: "13ms", lbl: "RESPONSE" }
    ],
    anatomy: [
      { name: "CORNEA", desc: "The transparent, dome-shaped outer layer. Refracts ~70% of incoming light — the eye's primary focusing structure with a refractive index of 1.376.", tip: "Performs ~70% of total refraction" },
      { name: "LENS", desc: "A flexible, biconvex transparent structure behind the iris. Ciliary muscles change its shape (accommodation) to focus near and far objects.", tip: "Changes shape to fine-tune focus" },
      { name: "RETINA", desc: "A light-sensitive neural layer lining the back of the eye with ~120M rod cells (dim light) and ~6–7M cone cells (color + detail). The fovea provides maximum acuity.", tip: "Contains 120M+ photoreceptors" },
      { name: "IRIS & PUPIL", desc: "The iris is the colored muscular ring controlling pupil diameter via dilator and sphincter muscles, regulating light entering the eye.", tip: "Adjusts size in 0.2–0.5 seconds" },
      { name: "OPTIC NERVE", desc: "A bundle of ~1.2 million nerve fibers transmitting visual signals from the retina to the visual cortex (V1) in the occipital lobe.", tip: "~1.2 million fibers, 120 m/s" },
      { name: "VITREOUS HUMOR", desc: "Clear gel-like substance filling the posterior chamber. Maintains eye shape and provides nutrient support.", tip: "Fills 80% of the eye's volume" }
    ],
    physio: [
      { title: "LIGHT ENTRY", text: "Light enters through the <strong>cornea and pupil</strong>. The pupillary light reflex adjusts the iris within 0.2–0.5 seconds.", speed: "Instant" },
      { title: "REFRACTION", text: "The cornea and lens <strong>bend light rays</strong>, converging them precisely onto the fovea centralis at the center of the macula.", speed: "Instant" },
      { title: "PHOTOTRANSDUCTION", text: "<strong>Rods and cones</strong> convert light into electrical signals via photopigments — rhodopsin in rods, photopsins in cones.", speed: "~1–2ms" },
      { title: "SIGNAL RELAY", text: "Bipolar and ganglion cells relay signals through the <strong>optic nerve</strong> to the lateral geniculate nucleus of the thalamus.", speed: "~120 m/s" },
      { title: "VISUAL PROCESSING", text: "The <strong>primary visual cortex (V1)</strong> in the occipital lobe processes edges, motion, depth, and color into conscious perception.", speed: "~13ms total" }
    ],
    disorders: [
      { name: "MYOPIA", sev: "mild", affected: "Cornea / Lens", cause: "Eyeball too long; light focuses in front of retina", symptoms: "Blurred distance vision, squinting, headaches", mechanism: "Parallel rays from distant objects converge before the retina, forming a blurred image on its surface", tags: ["Refractive","Common","Correctable"] },
      { name: "GLAUCOMA", sev: "severe", affected: "Optic Nerve", cause: "Elevated intraocular pressure compresses optic nerve fibers", symptoms: "Gradual peripheral vision loss, tunnel vision", mechanism: "Increased aqueous humor pressure restricts blood supply to the optic nerve, causing irreversible neurodegeneration", tags: ["Neuropathy","Progressive","Serious"] },
      { name: "CATARACTS", sev: "moderate", affected: "Lens", cause: "Protein clumping due to aging, UV exposure, or diabetes", symptoms: "Cloudy vision, glare sensitivity, faded colors", mechanism: "Oxidative stress causes lens proteins to aggregate, reducing transparency and scattering light", tags: ["Degenerative","Age-related","Treatable"] },
      { name: "COLOR BLINDNESS", sev: "mild", affected: "Cone Cells (Retina)", cause: "Genetic mutation in cone photopigment genes (X-linked)", symptoms: "Inability to distinguish red/green colors", mechanism: "Absence or altered spectral sensitivity of L/M/S cones reduces color discrimination", tags: ["Genetic","Congenital","Lifelong"] },
      { name: "MACULAR DEGENERATION", sev: "severe", affected: "Macula / Retina", cause: "Age-related degeneration with drusen deposits or abnormal vessel growth", symptoms: "Central vision loss, distorted lines, blind spot", mechanism: "Retinal pigment epithelium dysfunction causes photoreceptor death in the macula, eliminating high-acuity central vision", tags: ["Degenerative","Age-related","Progressive"] }
    ],
    quiz: [
      { q: "Which structure performs ~70% of the eye's total light refraction?", options: ["Lens","Cornea","Retina","Pupil"], correct: 1, explanation: "The CORNEA, with its curved surface at the air-tissue interface, performs ~65–75% of total refractive power." },
      { q: "Rod photoreceptors contain which light-sensitive pigment?", options: ["Photopsin","Rhodopsin","Melanopsin","Lutein"], correct: 1, explanation: "RHODOPSIN in rod cells is highly sensitive to light but not color-specific. It bleaches in bright light and regenerates in darkness." },
      { q: "Glaucoma causes irreversible damage primarily to which structure?", options: ["Cornea","Lens","Optic Nerve","Iris"], correct: 2, explanation: "The OPTIC NERVE fibers are compressed and destroyed by elevated intraocular pressure, causing permanent vision loss." }
    ]
  },
  ear: {
    name: "THE EAR",
    subtitle: "AUDITORY & VESTIBULAR ORGAN // COCHLEAR SYSTEM",
    icon: "👂",
    color: "#00ffcc",
    metrics: [
      { val: "20–20k", lbl: "Hz RANGE" },
      { val: "~15,500", lbl: "HAIR CELLS" },
      { val: "0 dB", lbl: "THRESHOLD" }
    ],
    anatomy: [
      { name: "PINNA (AURICLE)", desc: "The visible cartilage structure that collects and funnels sound waves. Provides directional and elevation cues, amplifying 2–5 kHz frequencies.", tip: "Amplifies 2–5 kHz by ~10 dB" },
      { name: "EAR CANAL (EAC)", desc: "The ~2.5 cm tube leading to the tympanic membrane. Lined with ceruminous glands producing earwax for protection.", tip: "~2.5 cm long, amplifies 2–4 kHz" },
      { name: "TYMPANIC MEMBRANE", desc: "The eardrum — a thin, cone-shaped membrane vibrating in response to sound pressure waves, converting them to mechanical energy.", tip: "Moves less than 0.01 mm at 60 dB" },
      { name: "OSSICLES", desc: "Three tiny bones: Malleus → Incus → Stapes. Amplify and transmit vibrations from the tympanic membrane to the inner ear (~22× force amplification).", tip: "World's smallest bones; ~22× gain" },
      { name: "COCHLEA", desc: "A fluid-filled spiral structure containing the organ of Corti with ~15,500 hair cells (IHC and OHC) that transduce mechanical vibration into neural signals.", tip: "2.5 spiral turns; tonotopic map" },
      { name: "SEMICIRCULAR CANALS", desc: "Three orthogonal fluid-filled loops detecting rotational head movements. Essential for balance and spatial orientation.", tip: "3 orthogonal planes of rotation" }
    ],
    physio: [
      { title: "SOUND COLLECTION", text: "The <strong>pinna</strong> collects pressure waves and channels them into the ear canal toward the tympanic membrane.", speed: "343 m/s" },
      { title: "MECHANICAL VIBRATION", text: "Sound waves vibrate the <strong>tympanic membrane</strong>, transmitting motion to the ossicular chain (malleus → incus → stapes).", speed: "Mechanical" },
      { title: "FLUID DISPLACEMENT", text: "The stapes footplate pushes on the <strong>oval window</strong>, generating pressure waves in cochlear fluid (perilymph and endolymph).", speed: "~2ms delay" },
      { title: "HAIR CELL ACTIVATION", text: "<strong>Inner hair cells</strong> detect basilar membrane displacement; stereocilia deflection opens mechanically-gated ion channels.", speed: "~0.1ms" },
      { title: "NEURAL ENCODING", text: "Depolarization fires action potentials in <strong>auditory nerve (CN VIII)</strong> → brainstem cochlear nuclei → auditory cortex (A1).", speed: "~80 m/s" }
    ],
    disorders: [
      { name: "TINNITUS", sev: "moderate", affected: "Cochlea / Auditory Nerve", cause: "Noise exposure, hair cell damage, medications", symptoms: "Persistent ringing, buzzing, or hissing in absence of external sound", mechanism: "Degeneration of cochlear hair cells causes abnormal spontaneous neural activity, perceived as phantom sound", tags: ["Auditory","Chronic","Common"] },
      { name: "SENSORINEURAL HEARING LOSS", sev: "severe", affected: "Cochlear Hair Cells", cause: "Noise damage, aging (presbycusis), ototoxic drugs", symptoms: "Reduced sensitivity, high-frequency loss first, difficulty in noise", mechanism: "Irreversible destruction of outer hair cells at the cochlear base reduces tonotopic frequency resolution", tags: ["Degenerative","Irreversible","Progressive"] },
      { name: "OTITIS MEDIA", sev: "mild", affected: "Middle Ear / Tympanic Membrane", cause: "Bacterial/viral infection via Eustachian tube dysfunction", symptoms: "Ear pain, fever, muffled hearing, fluid buildup", mechanism: "Infection causes fluid accumulation in the middle ear, damping ossicular vibration and reducing sound transmission", tags: ["Infectious","Pediatric","Treatable"] },
      { name: "MÉNIÈRE'S DISEASE", sev: "moderate", affected: "Endolymph / Labyrinth", cause: "Abnormal endolymphatic fluid volume (hydrops)", symptoms: "Episodes of vertigo, fluctuating hearing loss, tinnitus, aural fullness", mechanism: "Endolymph overaccumulation distends the membranous labyrinth, disrupting both cochlear and vestibular function", tags: ["Vestibular","Episodic","Inner Ear"] }
    ],
    quiz: [
      { q: "What is the correct order of ossicles transmitting vibration?", options: ["Incus → Malleus → Stapes","Malleus → Incus → Stapes","Stapes → Incus → Malleus","Malleus → Stapes → Incus"], correct: 1, explanation: "Sound travels: Tympanic Membrane → MALLEUS → INCUS → STAPES → Oval Window. This chain provides ~22× mechanical amplification." },
      { q: "The base of the cochlea (near oval window) responds to which frequencies?", options: ["Low frequencies (<500 Hz)","Mid frequencies (1–2 kHz)","High frequencies (>4 kHz)","All frequencies equally"], correct: 2, explanation: "The BASE has a stiff, narrow basilar membrane that responds to HIGH frequencies. The apex responds to low frequencies (tonotopy)." }
    ]
  },
  nose: {
    name: "THE NOSE",
    subtitle: "OLFACTORY SENSORY ORGAN // CHEMORECEPTION",
    icon: "👃",
    color: "#a855f7",
    metrics: [
      { val: "~400", lbl: "RECEPTOR TYPES" },
      { val: "~10M", lbl: "ORN CELLS" },
      { val: "1 TRILLION", lbl: "ODORS DETECTABLE" }
    ],
    anatomy: [
      { name: "OLFACTORY EPITHELIUM", desc: "A specialized ~5 cm² patch high in the nasal cavity containing olfactory receptor neurons (ORNs), supporting (sustentacular) cells, and basal stem cells.", tip: "~5 cm² — replaces every 60 days" },
      { name: "OLFACTORY RECEPTOR NEURONS", desc: "Bipolar neurons with cilia extending into the nasal mucus. Each ORN expresses only ONE of ~400 functional receptor types, enabling combinatorial odor coding.", tip: "Each cell expresses only 1 receptor" },
      { name: "OLFACTORY BULB", desc: "The brain structure receiving direct ORN input via CN I. Glomeruli within the bulb sort and compress odor signals — ~10M ORNs → ~2,000 glomeruli.", tip: "Only 2,000 glomeruli for 10M cells" },
      { name: "NASAL TURBINATES", desc: "Three bony projections (superior, middle, inferior conchae) that warm, humidify, and filter inhaled air. The superior turbinate is adjacent to the olfactory epithelium.", tip: "Increase mucosal surface ~3-fold" },
      { name: "CRIBRIFORM PLATE", desc: "The perforated ethmoid bone through which olfactory nerve axons pass from the nasal epithelium to the olfactory bulb above the skull base.", tip: "Fracture causes anosmia" },
      { name: "MUCUS LAYER", desc: "A watery secretion covering olfactory cilia. Odorant molecules must dissolve in this layer before binding to receptor proteins — essential step in olfaction.", tip: "Odorants must dissolve here first" }
    ],
    physio: [
      { title: "ODORANT INHALATION", text: "Airborne odorant molecules are <strong>inhaled</strong> and reach the olfactory epithelium, dissolving into the overlying mucus layer.", speed: "Each breath" },
      { title: "RECEPTOR BINDING", text: "Dissolved odorants bind to specific <strong>G-protein coupled receptors (GPCRs)</strong> on olfactory receptor neuron cilia.", speed: "~10–100ms" },
      { title: "SIGNAL TRANSDUCTION", text: "GPCR activation → adenylyl cyclase → cAMP increase → <strong>ion channel opening</strong> → Ca²⁺ influx → ORN depolarization.", speed: "~5ms" },
      { title: "GLOMERULAR PROCESSING", text: "Axons from ORNs expressing the same receptor converge on the same <strong>glomerulus</strong> in the olfactory bulb — spatial odor coding.", speed: "~100ms" },
      { title: "CORTICAL PROCESSING", text: "Signals travel to the <strong>piriform cortex</strong> and limbic system (amygdala, hippocampus) — the only sense with direct limbic access, explaining odor-memory links.", speed: "~150ms total" }
    ],
    disorders: [
      { name: "ANOSMIA", sev: "moderate", affected: "Olfactory Epithelium / Nerve", cause: "COVID-19, head trauma (cribriform fracture), nasal polyps", symptoms: "Complete loss of smell; altered flavor perception", mechanism: "ORN destruction or sustentacular cell damage (COVID-19) prevents odor signal transduction", tags: ["Sensory Loss","Viral","Trauma-related"] },
      { name: "HYPOSMIA", sev: "mild", affected: "Olfactory Epithelium", cause: "Aging, zinc deficiency, chronic rhinosinusitis, early Parkinson's", symptoms: "Reduced smell sensitivity; inability to detect low-concentration odors", mechanism: "Progressive ORN loss without adequate replacement; neuroinflammation reduces receptor neuron density", tags: ["Sensory Loss","Age-related","Chronic"] },
      { name: "SINUSITIS", sev: "mild", affected: "Nasal Cavity / Sinuses", cause: "Bacterial/viral/fungal infection causing sinus mucosal inflammation", symptoms: "Nasal congestion, facial pain, reduced smell, thick discharge", mechanism: "Sinus ostia blockage traps mucus, mucosal edema limits airflow to olfactory region", tags: ["Inflammatory","Infectious","Common"] },
      { name: "PAROSMIA", sev: "moderate", affected: "Olfactory Nerve / Cortex", cause: "Post-viral (especially post-COVID), head injury", symptoms: "Distorted smells — pleasant odors perceived as foul", mechanism: "Incomplete ORN axon regeneration rewires glomerular connections incorrectly, causing mismapped odor signals", tags: ["Distortion","Post-viral","Neural"] }
    ],
    quiz: [
      { q: "Olfaction uniquely has direct access to which brain region without thalamic relay?", options: ["Thalamus","Prefrontal Cortex","Limbic System","Cerebellum"], correct: 2, explanation: "The LIMBIC SYSTEM (amygdala + hippocampus) receives direct olfactory input — explaining why smells trigger powerful emotional memories." },
      { q: "What must happen to odorant molecules before they activate olfactory receptors?", options: ["Heat to body temperature","Dissolve in the nasal mucus","Pass through the cribriform plate","Bind to turbinate mucosa first"], correct: 1, explanation: "Odorant molecules must DISSOLVE in the mucus layer overlying the olfactory epithelium before reaching receptor proteins on cilia." }
    ]
  },
  tongue: {
    name: "THE TONGUE",
    subtitle: "GUSTATORY SENSORY ORGAN // TASTE SYSTEM",
    icon: "👅",
    color: "#ffb300",
    metrics: [
      { val: "~10,000", lbl: "TASTE BUDS" },
      { val: "5", lbl: "PRIMARY TASTES" },
      { val: "10 DAYS", lbl: "RENEWAL RATE" }
    ],
    anatomy: [
      { name: "TASTE BUDS", desc: "Barrel-shaped sensory organs (~10,000 total) found in papillae. Each taste bud contains 50–100 gustatory receptor cells (GRCs) and renews every 8–12 days.", tip: "~10,000 buds, renew every 10 days" },
      { name: "PAPILLAE", desc: "Tongue surface projections: Fungiform (200–400, anterior, all tastes), Circumvallate/Vallate (8–12, posterior V-row, bitter-sensitive), Foliate (lateral edges).", tip: "4 types; circumvallate are largest" },
      { name: "GUSTATORY RECEPTOR CELLS", desc: "Specialized epithelial cells with microvilli at the taste pore. Respond to dissolved tastants and generate receptor potentials that activate afferent neurons.", tip: "Type I, II, and III cells differ in role" },
      { name: "TASTE PORE", desc: "The small opening at the apex of each taste bud through which dissolved tastants contact gustatory receptor cell microvilli.", tip: "~1–2 µm diameter opening" },
      { name: "CRANIAL NERVES", desc: "CN VII (Facial – anterior 2/3 via chorda tympani), CN IX (Glossopharyngeal – posterior 1/3), CN X (Vagus – pharynx/epiglottis) carry taste signals.", tip: "3 nerves cover the entire tongue" },
      { name: "GUSTATORY CORTEX", desc: "Primary taste cortex in the insula and frontal operculum processes taste quality and intensity. Integrates olfactory input for full 'flavor' perception.", tip: "Flavor = taste + retronasal smell" }
    ],
    physio: [
      { title: "DISSOLUTION IN SALIVA", text: "Tastant molecules must first <strong>dissolve in saliva</strong> to enter taste pores and contact receptor cell microvilli.", speed: "Seconds" },
      { title: "RECEPTOR ACTIVATION", text: "<strong>Salt/sour</strong>: direct ion channel modulation. <strong>Sweet/bitter/umami</strong>: G-protein coupled receptors (T1R, T2R families).", speed: "~1–5ms" },
      { title: "ATP RELEASE", text: "Receptor potential generation → <strong>ATP release</strong> from Type II taste cells → activation of gustatory afferent nerve fibers via P2X receptors.", speed: "~5–10ms" },
      { title: "BRAINSTEM RELAY", text: "Taste signals travel via CN VII, IX, X to the <strong>nucleus of the solitary tract (NTS)</strong> in the medulla, then the thalamus (VPMpc nucleus).", speed: "~80 m/s" },
      { title: "FLAVOR INTEGRATION", text: "The <strong>gustatory cortex + orbitofrontal cortex</strong> integrate taste with retronasal olfactory signals to create the full perception of flavor.", speed: "~150ms total" }
    ],
    disorders: [
      { name: "AGEUSIA", sev: "severe", affected: "Taste Buds / Gustatory Nerves", cause: "Viral infection, Bell's palsy (CN VII), zinc deficiency, radiation", symptoms: "Complete loss of taste; cannot distinguish any of the five primary tastes", mechanism: "Destruction or denervation of taste receptor cells eliminates transduction; nerve damage prevents brainstem signaling", tags: ["Sensory Loss","Nerve Damage","Treatable"] },
      { name: "DYSGEUSIA", sev: "moderate", affected: "Taste Receptor Cells", cause: "Medications (ACE inhibitors, chemo), COVID-19, pregnancy", symptoms: "Distorted taste — persistent metallic, bitter, or rotten taste without a cause", mechanism: "Altered receptor cell membrane composition changes transduction fidelity, producing phantom or distorted taste signals", tags: ["Distortion","Medication","Chronic"] },
      { name: "HYPOGEUSIA", sev: "mild", affected: "Taste Buds", cause: "Aging, zinc deficiency, xerostomia (dry mouth), smoking", symptoms: "Reduced taste sensitivity; need for stronger flavors", mechanism: "Taste bud number decreases from ~10,000 in youth to ~5,000 in elderly; reduced saliva flow limits tastant access", tags: ["Age-related","Nutrition","Common"] },
      { name: "BURNING MOUTH SYNDROME", sev: "moderate", affected: "Oral Mucosal Nerves", cause: "Idiopathic; associated with menopause, anxiety, nutritional deficiencies", symptoms: "Chronic burning on tongue/lips/palate; metallic taste; dry mouth sensation", mechanism: "Degeneration of small-fiber nociceptors and altered central pain processing generates spontaneous burning signals", tags: ["Neuropathic","Chronic","Complex"] }
    ],
    quiz: [
      { q: "Which cranial nerve carries taste from the anterior two-thirds of the tongue?", options: ["Glossopharyngeal (CN IX)","Vagus (CN X)","Trigeminal (CN V)","Facial (CN VII)"], correct: 3, explanation: "CN VII (FACIAL nerve) carries taste from the anterior 2/3 of the tongue via its chorda tympani branch. CN IX handles the posterior 1/3." },
      { q: "What are the five recognized primary taste modalities?", options: ["Sweet, sour, salty, spicy, bitter","Sweet, sour, salty, bitter, umami","Sweet, salty, savory, fruity, bitter","Acid, base, sweet, bitter, metallic"], correct: 1, explanation: "The five primary tastes are SWEET, SOUR, SALTY, BITTER, and UMAMI. Spicy/heat is a pain sensation via TRPV1 receptors, not taste." }
    ]
  }
};

const GENERAL_QUIZ = [
  { q: "Which cranial nerve carries both auditory and vestibular signals?", options: ["CN V","CN VII","CN VIII","CN IX"], correct: 2, explanation: "CN VIII (vestibulocochlear nerve) carries both sound and balance information from the inner ear to the brainstem." },
  { q: "What frequency range does normal human hearing cover?", options: ["0–10 kHz","20–20,000 Hz","100–1,000 Hz","50–5,000 Hz"], correct: 1, explanation: "Normal human hearing spans roughly 20 to 20,000 Hertz, with highest sensitivity between 2–5 kHz." },
  { q: "Which part of the eye is responsible for the sharpest central vision?", options: ["Retina","Iris","Cornea","Optic nerve"], correct: 2, explanation: "The FOVEA is the central pit of the retina with the highest cone density and greatest visual acuity." },
  { q: "Which structure amplifies sound vibrations in the middle ear?", options: ["Tympanic membrane","Ossicles","Cochlea","Eustachian tube"], correct: 1, explanation: "The OSSICLES (malleus, incus, stapes) amplify and transmit vibrations from the eardrum to the inner ear." },
  { q: "What must odorants do before binding to olfactory receptors?", options: ["Evaporate","Dissolve in mucus","Reach the pharynx","Enter the trachea"], correct: 1, explanation: "Odorant molecules must DISSOLVE in the nasal mucus layer before contacting olfactory receptor cilia." },
  { q: "Which papillae are arranged in a V-row at the back of the tongue?", options: ["Fungiform","Filiform","Foliate","Circumvallate"], correct: 3, explanation: "CIRCUMVALLATE papillae form a V-shaped row at the posterior tongue and contain many taste buds." },
  { q: "Which fluid fills the cochlear duct and bathes hair cell stereocilia?", options: ["Perilymph","Endolymph","Aqueous humor","Vitreous humor"], correct: 1, explanation: "ENDOLYMPH fills the cochlear duct and surrounds the stereocilia of hair cells." },
  { q: "Which reflex reduces pupillary diameter in bright light?", options: ["Accommodation reflex","Blink reflex","Pupillary light reflex","Corneal reflex"], correct: 2, explanation: "The PUPILLARY LIGHT REFLEX constricts the pupil in response to bright illumination." },
  { q: "What is the primary role of the nasal turbinates?", options: ["Transmit sound","Warm and humidify air","Detect flavors","Control pupil size"], correct: 1, explanation: "Nasal turbinates warm, humidify, and filter inspired air as it passes through the nasal cavity." },
  { q: "Which eye structure contains photoreceptors?", options: ["Lens","Iris","Retina","Optic nerve"], correct: 2, explanation: "The RETINA is the light-sensitive neural layer that contains rods and cones." },
  { q: "Which taste modality is mediated by umami receptors?", options: ["Sweet","Sour","Salty","Savory"], correct: 3, explanation: "UMAMI is the savory taste modality detected by specific receptors for amino acids like glutamate." },
  { q: "What is the main function of the tympanic membrane?", options: ["Filter air","Protect the cochlea","Convert pressure waves to vibration","Produce earwax"], correct: 2, explanation: "The tympanic membrane converts sound pressure waves into mechanical vibrations for the ossicles." },
  { q: "Which sense has the most direct access to limbic brain regions?", options: ["Vision","Hearing","Olfaction","Taste"], correct: 2, explanation: "OLFACTION projects directly to limbic structures like the amygdala and hippocampus, bypassing the thalamus." }
];

// =================== STATE ===================
let currentOrgan = null;
let currentTab = 'anatomy';
let currentView = 'overview';
let quizScores = { eye:0, ear:0, nose:0, tongue:0 };
let particles = [];
let animFrame;
let signalStep = -1;
let signalTimer = null;

// =================== PARTICLE SYSTEM ===================
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
  const area = document.querySelector('.diagram-area');
  canvas.width = area.offsetWidth;
  canvas.height = area.offsetHeight;
}

class Particle {
  constructor(organ) {
    this.organ = organ;
    this.reset();
    this.life = Math.random();
  }
  reset() {
    const colors = { eye:'#00e5ff', ear:'#00ffcc', nose:'#a855f7', tongue:'#ffb300' };
    this.color = colors[this.organ] || '#00e5ff';
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2 + 0.5;
    this.vx = (Math.random() - 0.5) * 0.4;
    this.vy = (Math.random() - 0.5) * 0.4;
    this.life = 0;
    this.maxLife = Math.random() * 200 + 100;
    this.opacity = 0;
  }
  update() {
    this.life++;
    this.x += this.vx;
    this.y += this.vy;
    const progress = this.life / this.maxLife;
    this.opacity = progress < 0.2 ? progress / 0.2 : progress > 0.8 ? (1 - progress) / 0.2 : 1;
    if (this.life >= this.maxLife) this.reset();
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color + Math.floor(this.opacity * 60).toString(16).padStart(2,'0');
    ctx.fill();
  }
}

function initParticles(organ) {
  particles = [];
  for (let i = 0; i < 40; i++) particles.push(new Particle(organ));
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  animFrame = requestAnimationFrame(animateParticles);
}

// =================== MAIN FUNCTIONS ===================
function selectSense(sense) {
  document.querySelectorAll('.sense-tab').forEach(t => t.classList.remove('active'));
  document.querySelector(`[data-sense="${sense}"]`).classList.add('active');
  clickOrgan(sense, null);
}

function clickOrgan(organ, event) {
  if (event) createRipple(event);
  currentOrgan = organ;
  const data = ORGAN_DATA[organ];

  document.getElementById('active-label').textContent = data.name + ' — ' + organ.toUpperCase();
  document.getElementById('click-hint').style.opacity = '0';

  // Update header stats
  document.getElementById('hdr-structs').textContent = data.anatomy.length;
  document.getElementById('hdr-disorders').textContent = data.disorders.length;

  // Clear glows
  ['glow-eye-l','glow-eye-r','glow-ear','glow-ear-r','glow-nose-l','glow-nose-r','glow-mouth'].forEach(id => {
    document.getElementById(id)?.setAttribute('opacity','0');
  });
  ['ann-eye','ann-ear','ann-nose','ann-tongue'].forEach(id => {
    document.getElementById(id).style.opacity = '0';
  });

  // Remove active class from organs
  document.querySelectorAll('.organ-clickable').forEach(el => el.classList.remove('active'));

  // Set glows and annotations
  const organMap = {
    eye: { glows: ['glow-eye-l','glow-eye-r'], ann: 'ann-eye', groups: ['left-eye-group','right-eye-group'] },
    ear: { glows: ['glow-ear','glow-ear-r'], ann: 'ann-ear' },
    nose: { glows: ['glow-nose-l','glow-nose-r'], ann: 'ann-nose', groups: ['nose-group'] },
    tongue: { glows: ['glow-mouth'], ann: 'ann-tongue', groups: ['mouth-group'] }
  };
  const om = organMap[organ];
  om.glows.forEach(id => document.getElementById(id)?.setAttribute('opacity','0.7'));
  document.getElementById(om.ann).style.opacity = '1';
  om.groups?.forEach(id => document.getElementById(id)?.classList.add('active'));

  // Handle sense tabs
  document.querySelectorAll('.sense-tab').forEach(t => t.classList.remove('active'));
  document.querySelector(`[data-sense="${organ}"]`).classList.add('active');

  // Panel header
  document.getElementById('panelIcon').textContent = data.icon;
  document.getElementById('panelName').textContent = data.name;
  document.getElementById('panelName').style.color = data.color;
  document.getElementById('panelName').style.textShadow = `0 0 20px ${data.color}55`;
  document.getElementById('panelSubtitle').textContent = data.subtitle;

  // Live metrics
  const lm = document.getElementById('liveMetrics');
  lm.style.display = 'flex';
  document.getElementById('m1v').textContent = data.metrics[0].val;
  document.getElementById('m1l').textContent = data.metrics[0].lbl;
  document.getElementById('m2v').textContent = data.metrics[1].val;
  document.getElementById('m2l').textContent = data.metrics[1].lbl;
  document.getElementById('m3v').textContent = data.metrics[2].val;
  document.getElementById('m3l').textContent = data.metrics[2].lbl;
  document.getElementById('m1v').style.color = data.color;
  document.getElementById('m2v').style.color = data.color;
  document.getElementById('m3v').style.color = data.color;

  // Show tabs
  document.getElementById('emptyState').style.display = 'none';
  document.getElementById('panelTabs').style.display = 'flex';
  document.querySelectorAll('.tab-panel').forEach(p => p.style.display = 'none');

  // Reset to anatomy tab
  currentTab = 'anatomy';
  document.querySelectorAll('.panel-tab').forEach((t,i) => t.classList.toggle('active', i === 0));

  // Populate all tabs
  populateAnatomy(data, organ);
  populatePhysio(data, organ);
  populateDisorders(data);
  populateZoom(data, organ);
  populateQuiz(data, organ);

  document.getElementById('tab-anatomy').style.display = 'block';

  // Footer
  document.getElementById('footer-status').textContent = `● ${data.name} — ACTIVE`;
  document.getElementById('footer-status').style.color = data.color;

  // Particles
  cancelAnimationFrame(animFrame);
  initParticles(organ);
  resizeCanvas();
  animateParticles();

  // Neural path
  updateNeuralView();
}

function createRipple(event) {
  const svg = document.getElementById('headSVG');
  const rect = svg.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  const ripple = document.createElement('div');
  ripple.className = 'ripple';
  ripple.style.cssText = `left:${x-15}px;top:${y-15}px;width:30px;height:30px;`;
  document.getElementById('headContainer').appendChild(ripple);
  setTimeout(() => ripple.remove(), 600);
}

// =================== ANATOMY TAB ===================
function populateAnatomy(data, organ) {
  const el = document.getElementById('tab-anatomy');
  let html = `<div class="sec-header">KEY STRUCTURES</div>
    <div style="margin-bottom:8px;font-family:'Share Tech Mono',monospace;font-size:0.6rem;color:var(--text-muted)">
      <span class="pulse-dot"></span>Hover a structure for quick facts
    </div>
    <div class="structure-list">`;
  data.anatomy.forEach((s, i) => {
    html += `<div class="structure-item" 
      onclick="highlightStep(${i})"
      onmouseenter="showTooltip(event,'${s.name}','${escStr(s.tip)}')"
      onmouseleave="hideTooltip()">
      <div class="structure-name">${s.name}</div>
      <div class="structure-desc">${s.desc}</div>
    </div>`;
  });
  html += `</div>`;
  el.innerHTML = html;
}

// =================== PHYSIO TAB ===================
function populatePhysio(data, organ) {
  const el = document.getElementById('tab-physio');
  const speeds = { eye:'~13ms', ear:'~3ms', nose:'~150ms', tongue:'~150ms' };
  let html = `<div class="signal-runner">
    <span class="signal-label">SIGNAL FLOW</span>
    <div class="signal-track"><div class="signal-dot"></div></div>
    <span class="signal-speed">${speeds[organ]}</span>
  </div>
  <div class="sec-header">PHYSIOLOGICAL PROCESS</div>
  <div style="font-family:'Share Tech Mono',monospace;font-size:0.58rem;color:var(--text-muted);margin-bottom:12px">
    Click a step to highlight it in sequence
  </div>
  <div class="physio-flow">`;
  data.physio.forEach((s, i) => {
    html += `<div class="physio-step" id="pstep-${i}" onclick="pulseStep(${i})">
      <div class="step-num">${i+1}</div>
      <div class="step-content">
        <div class="step-title">${s.title}</div>
        <div class="step-text">${s.text}</div>
      </div>
    </div>`;
  });
  html += `</div>
  <div style="margin-top:14px">
    <button onclick="playSignalSequence()" style="width:100%;background:rgba(0,229,255,0.08);border:1px solid var(--border);border-radius:4px;padding:9px;font-family:'Share Tech Mono',monospace;font-size:0.62rem;color:var(--text-secondary);cursor:pointer;letter-spacing:1px;transition:all 0.2s"
      onmouseover="this.style.borderColor='var(--cyan)';this.style.color='var(--cyan)'"
      onmouseout="this.style.borderColor='var(--border)';this.style.color='var(--text-secondary)'>
      ▶ ANIMATE SIGNAL SEQUENCE
    </button>
  </div>`;
  el.innerHTML = html;
}

function pulseStep(i) {
  document.querySelectorAll('.physio-step').forEach(s => s.classList.remove('highlighted'));
  document.getElementById(`pstep-${i}`)?.classList.add('highlighted');
  setTimeout(() => document.getElementById(`pstep-${i}`)?.classList.remove('highlighted'), 1500);
}

function playSignalSequence() {
  if (signalTimer) { clearInterval(signalTimer); signalTimer = null; }
  let i = 0;
  const steps = document.querySelectorAll('.physio-step');
  const total = steps.length;
  function next() {
    steps.forEach(s => s.classList.remove('highlighted'));
    if (i < total) {
      document.getElementById(`pstep-${i}`)?.classList.add('highlighted');
      document.getElementById(`pstep-${i}`)?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      i++;
    } else {
      clearInterval(signalTimer);
      signalTimer = null;
    }
  }
  next();
  signalTimer = setInterval(next, 1200);
}

// =================== DISORDERS TAB ===================
function populateDisorders(data) {
  const el = document.getElementById('tab-disorders');
  let html = `<div class="sec-header">DISORDERS & PATHOLOGIES</div>
    <div style="font-size:0.72rem;color:var(--text-muted);margin-bottom:10px;font-family:'Share Tech Mono',monospace;display:flex;gap:16px">
      <span><span class="disorder-severity sev-mild" style="display:inline-block;width:7px;height:7px;border-radius:50%;margin-right:4px"></span>MILD</span>
      <span><span class="disorder-severity sev-moderate" style="display:inline-block;width:7px;height:7px;border-radius:50%;margin-right:4px"></span>MODERATE</span>
      <span><span class="disorder-severity sev-severe" style="display:inline-block;width:7px;height:7px;border-radius:50%;margin-right:4px"></span>SEVERE</span>
    </div>
    <div class="disorder-list">`;
  data.disorders.forEach((d, i) => {
    const sc = d.sev === 'mild' ? 'sev-mild' : d.sev === 'moderate' ? 'sev-moderate' : 'sev-severe';
    html += `<div class="disorder-card" id="dis-${i}" onclick="toggleDisorder(${i})">
      <div class="disorder-header">
        <div class="disorder-severity ${sc}"></div>
        <div class="disorder-name">${d.name}</div>
        <div class="disorder-arrow">▶</div>
      </div>
      <div class="disorder-body">
        <div class="disorder-section"><div class="disorder-section-title">STRUCTURE AFFECTED</div><div class="disorder-section-content">${d.affected}</div></div>
        <div class="disorder-section"><div class="disorder-section-title">CAUSE</div><div class="disorder-section-content">${d.cause}</div></div>
        <div class="disorder-section"><div class="disorder-section-title">SYMPTOMS</div><div class="disorder-section-content">${d.symptoms}</div></div>
        <div class="disorder-section"><div class="disorder-section-title">MECHANISM</div><div class="disorder-section-content">${d.mechanism}</div></div>
        <div class="tag-list">${d.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div>
      </div>
    </div>`;
  });
  html += `</div>`;
  el.innerHTML = html;
}

function toggleDisorder(i) {
  const card = document.getElementById(`dis-${i}`);
  const was = card.classList.contains('expanded');
  document.querySelectorAll('.disorder-card').forEach(c => c.classList.remove('expanded'));
  if (!was) card.classList.add('expanded');
}

// =================== ZOOM TAB ===================
const ZOOM_PARTS = {
  eye: [
    { id:'zp-cornea', label:'CORNEA', desc:'The transparent dome-shaped outer layer. Performs ~70% of the eye\'s total refraction due to its curved surface at the air-tissue interface.' },
    { id:'zp-lens', label:'LENS', desc:'The flexible biconvex lens fine-tunes focus via accommodation. Ciliary muscles change its curvature to focus near or far objects.' },
    { id:'zp-retina', label:'RETINA', desc:'A 10-layer neural tissue lining the back of the eye. The photoreceptor layer contains ~120M rods and 6–7M cones.' },
    { id:'zp-fovea', label:'FOVEA', desc:'The central pit of the macula with the highest cone density. Responsible for sharp central vision and fine color detail.' },
    { id:'zp-optic', label:'OPTIC N.', desc:'~1.2 million ganglion cell axons form the optic nerve, transmitting visual data to the lateral geniculate nucleus of the thalamus.' }
  ],
  ear: [
    { id:'ze-canal', label:'EAR CANAL', desc:'The ~2.5 cm tube leading to the tympanic membrane. Lined with ceruminous glands and fine hairs that filter particles.' },
    { id:'ze-drum', label:'EARDRUM', desc:'The tympanic membrane vibrates at the frequency and amplitude of incoming sound waves, converting pressure to mechanical motion.' },
    { id:'ze-ossicles', label:'OSSICLES', desc:'The three smallest bones in the human body. The malleus, incus, and stapes chain provides ~22× mechanical force amplification.' },
    { id:'ze-cochlea', label:'COCHLEA', desc:'The snail-shaped transducer with 2.5 turns. Its tonotopic map maps frequency to location — base = high, apex = low frequencies.' },
    { id:'ze-nerve', label:'CN VIII', desc:'The vestibulocochlear nerve carries both auditory signals (from cochlea) and balance signals (from semicircular canals) to the brainstem.' }
  ],
  nose: [
    { id:'zn-epithelium', label:'OLFACTORY EPITHELIUM', desc:'Contains ~6–10 million olfactory receptor neurons (ORNs). Each ORN expresses only one of ~400 receptor types.' },
    { id:'zn-turbinate', label:'TURBINATES', desc:'Three bony projections that warm, humidify, and filter inhaled air. Their scroll shape creates turbulent airflow over the epithelium.' },
    { id:'zn-bulb', label:'OLFACTORY BULB', desc:'The first brain relay for olfactory signals. Glomeruli compress ~10M ORN inputs into ~2,000 processing units via convergence.' },
    { id:'zn-tract', label:'OLFACTORY TRACT', desc:'Transmits processed olfactory signals to the piriform cortex and amygdala — providing direct limbic access without thalamic relay.' }
  ],
  tongue: [
    { id:'zt-vallate', label:'CIRCUMVALLATE', desc:'8–12 large papillae arranged in a V-row at the posterior tongue. Each contains hundreds of taste buds, predominantly sensitive to bitter.' },
    { id:'zt-fungiform', label:'FUNGIFORM', desc:'200–400 mushroom-shaped papillae scattered across the anterior tongue surface. Each contains 3–5 taste buds sensing all modalities.' },
    { id:'zt-foliate', label:'FOLIATE', desc:'Leaf-like folds along the lateral tongue edges. Most prominent in children; contain taste buds sensitive to sour and salty.' },
    { id:'zt-bitter', label:'BITTER ZONE', desc:'Circumvallate papillae at the posterior tongue are highly sensitive to bitter compounds — an evolutionary defense against toxins.' }
  ]
};

function populateZoom(data, organ) {
  const el = document.getElementById('tab-zoom');
  const embedMap = {
    nose: { title: 'SMELL', url: 'https://www.youtube.com/embed/6SMVc9LBdrc' },
    tongue: { title: 'TONGUE', url: 'https://www.youtube.com/embed/6SMVc9LBdrc' },
    ear: { title: 'HEARING', url: 'https://www.youtube.com/embed/w5gBBZWVZ6U' },
    eye: { title: 'EYES', url: 'https://www.youtube.com/embed/PlqXaG5Kwmc' }
  };

  const embed = embedMap[organ] || { title: 'SENSE VIDEO', url: 'https://www.youtube.com/embed/PlqXaG5Kwmc' };
  let html = `<div class="zoom-view">
    <div class="zoom-view-header">
      <div class="zoom-view-title">◉ ZOOM IN</div>
      <div class="zoom-hint">Video for ${embed.title}</div>
    </div>
  </div>
  <div style="background:rgba(2,11,20,0.8);border:1px solid rgba(255,255,255,0.08);border-radius:12px;overflow:hidden;max-width:760px;margin:auto;">
    <div style="padding:10px 12px;font-family:'Share Tech Mono',monospace;font-size:0.75rem;color:var(--text-muted);letter-spacing:0.6px;text-transform:uppercase;">${embed.title}</div>
    <div style="position:relative;padding-top:56.25%;background:#08151f;">
      <iframe src="${embed.url}" title="${embed.title} video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;"></iframe>
    </div>
  </div>`;

  el.innerHTML = html;
}

function selectZoomPart(partId, desc) {
  document.querySelectorAll('[id^="zpbtn-"]').forEach(b => {
    b.classList.remove('zp-active');
    b.style.borderColor = 'var(--border)';
    b.style.color = 'var(--text-muted)';
    b.style.background = 'rgba(0,229,255,0.06)';
  });
  const btn = document.getElementById(`zpbtn-${partId}`);
  if (btn) {
    btn.classList.add('zp-active');
    btn.style.borderColor = 'var(--cyan)';
    btn.style.color = 'var(--cyan)';
    btn.style.background = 'rgba(0,229,255,0.15)';
  }

  document.querySelectorAll('.zoom-part').forEach(p => p.classList.remove('selected'));
  const svgPart = document.getElementById(partId);
  if (svgPart) svgPart.classList.add('selected');

  document.getElementById('zoom-tooltip').textContent = desc;
}

// =================== QUIZ TAB ===================
function populateQuiz(data, organ) {
  const el = document.getElementById('tab-quiz');
  const quizItems = [...data.quiz, ...GENERAL_QUIZ].slice(0, 15);
  let html = `<div class="sec-header">KNOWLEDGE CHECK</div>
    <div class="quiz-score">Score: <span id="qscore-${organ}">${quizScores[organ]}</span>/${quizItems.length}</div>
    <div class="quiz-container">`;
  quizItems.forEach((q, qi) => {
    html += `<div class="quiz-q">
      <div class="quiz-question">${qi+1}. ${q.q}</div>
      <div class="quiz-options">
        ${q.options.map((opt, oi) =>
          `<div class="quiz-opt" onclick="answerQuiz('${organ}',${qi},${oi},${q.correct},'${escStr(q.explanation)}')" id="qopt-${qi}-${oi}">${opt}</div>`
        ).join('')}
      </div>
      <div class="quiz-feedback" id="qfb-${qi}"></div>
    </div>`;
  });
  html += `</div>`;
  el.innerHTML = html;
}

function answerQuiz(organ, qi, oi, correct, explanation) {
  document.querySelectorAll(`[id^="qopt-${qi}-"]`).forEach(o => o.style.pointerEvents = 'none');
  document.getElementById(`qopt-${qi}-${oi}`).classList.add(oi === correct ? 'correct' : 'wrong');
  document.getElementById(`qopt-${qi}-${correct}`).classList.add('correct');
  const fb = document.getElementById(`qfb-${qi}`);
  fb.classList.add('show', oi === correct ? 'correct' : 'wrong');
  fb.textContent = (oi === correct ? '✓ CORRECT — ' : '✗ INCORRECT — ') + explanation;
  if (oi === correct) {
    quizScores[organ] = (quizScores[organ] || 0) + 1;
    const sc = document.getElementById(`qscore-${organ}`);
    if (sc) { sc.textContent = quizScores[organ]; sc.style.animation = 'none'; setTimeout(() => sc.style.animation = '', 10); }
  }
}

// =================== TAB SWITCHING ===================
function switchTab(tab) {
  currentTab = tab;
  document.querySelectorAll('.panel-tab').forEach((t, i) => {
    const tabs = ['anatomy','physio','disorders','zoom','quiz'];
    t.classList.toggle('active', tabs[i] === tab);
  });
  document.querySelectorAll('.tab-panel').forEach(p => p.style.display = 'none');
  document.getElementById(`tab-${tab}`).style.display = 'block';
  if (tab === 'physio') {
    setTimeout(playSignalSequence, 300);
  }
}

// =================== VIEW MODES ===================
function setView(mode) {
  currentView = mode;
  document.querySelectorAll('.zoom-btn').forEach(b => b.classList.remove('active'));
  if (event && event.target) event.target.classList.add('active');

  const neuralOverlay = document.getElementById('neural-overlay');

  if (mode === 'neural') {
    neuralOverlay.classList.add('visible');
    drawNeuralPath();
  } else {
    neuralOverlay.classList.remove('visible');
    neuralOverlay.innerHTML = '';
  }

  if (mode === 'anatomy') {
    ['ann-eye','ann-ear','ann-nose','ann-tongue'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.style.opacity = currentOrgan && id.includes(currentOrgan === 'tongue' ? 'tongue' : currentOrgan) ? '1' : '0';
    });
  }
}

function drawNeuralPath() {
  if (!currentOrgan) return;
  const overlay = document.getElementById('neural-overlay');
  const paths = {
    eye: `<path d="M220 187 C250 170 285 145 330 130" fill="none" stroke="#00e5ff" stroke-width="2" stroke-dasharray="8,4" opacity="0.7" class="signal-path"/>
      <circle cx="220" cy="187" r="5" fill="#00e5ff" opacity="0.8">
        <animate attributeName="cx" values="220;250;285;330" dur="2s" repeatCount="indefinite"/>
        <animate attributeName="cy" values="187;170;145;130" dur="2s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0;1;0" dur="2s" repeatCount="indefinite"/>
      </circle>
      <text x="335" y="120" fill="#00e5ff" font-family="Share Tech Mono" font-size="9" opacity="0.7">→ OCCIPITAL</text>`,
    ear: `<path d="M374 220 C350 190 340 160 330 130" fill="none" stroke="#00ffcc" stroke-width="2" stroke-dasharray="8,4" opacity="0.7" class="signal-path"/>
      <circle cx="374" cy="220" r="5" fill="#00ffcc" opacity="0.8">
        <animate attributeName="cx" values="374;350;340;330" dur="2.2s" repeatCount="indefinite"/>
        <animate attributeName="cy" values="220;190;160;130" dur="2.2s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0;1;0" dur="2.2s" repeatCount="indefinite"/>
      </circle>
      <text x="320" y="125" fill="#00ffcc" font-family="Share Tech Mono" font-size="9" opacity="0.7">→ TEMPORAL</text>`,
    nose: `<path d="M220 245 C220 280 240 320 280 350 S325 365 340 360" fill="none" stroke="#a855f7" stroke-width="2" stroke-dasharray="8,4" opacity="0.7" class="signal-path"/>
      <circle cx="220" cy="245" r="5" fill="#a855f7" opacity="0.8">
        <animate attributeName="cx" values="220;240;280;325;340" dur="2s" repeatCount="indefinite"/>
        <animate attributeName="cy" values="245;280;320;365;360" dur="2s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0;1;0" dur="2s" repeatCount="indefinite"/>
      </circle>
      <text x="340" y="370" fill="#a855f7" font-family="Share Tech Mono" font-size="9" opacity="0.7">→ LIMBIC</text>`,
    tongue: `<path d="M220 320 C220 280 235 245 260 215 C285 185 310 165 330 150" fill="none" stroke="#ffb300" stroke-width="2" stroke-dasharray="8,4" opacity="0.7" class="signal-path"/>
      <circle cx="220" cy="320" r="5" fill="#ffb300" opacity="0.8">
        <animate attributeName="cx" values="220;235;260;285;310;330" dur="1.8s" repeatCount="indefinite"/>
        <animate attributeName="cy" values="320;280;245;215;185;150" dur="1.8s" repeatCount="indefinite"/>
        <animate attributeName="opacity" values="0;1;0" dur="1.8s" repeatCount="indefinite"/>
      </circle>
      <text x="330" y="150" fill="#ffb300" font-family="Share Tech Mono" font-size="9" opacity="0.7">→ INSULA</text>`
  };
  overlay.innerHTML = `
    <text x="220" y="30" fill="${ORGAN_DATA[currentOrgan]?.color||'#00e5ff'}" font-family="Share Tech Mono" font-size="9" text-anchor="middle" letter-spacing="1" opacity="0.8">NEURAL SIGNAL PATH — ${currentOrgan.toUpperCase()}</text>
    <rect x="170" y="40" width="100" height="24" rx="3" fill="rgba(2,11,20,0.8)" stroke="#0e3a58" stroke-width="1"/>
    <text x="220" y="58" fill="var(--text-muted,#3a6a84)" font-family="Share Tech Mono" font-size="8" text-anchor="middle">BRAIN</text>
    ${paths[currentOrgan]||''}`;
}

// =================== TOOLTIP ===================
function showTooltip(event, name, desc) {
  const tp = document.getElementById('tooltip-popup');
  tp.innerHTML = `<strong>${name}</strong>${desc}`;
  tp.style.left = (event.clientX + 12) + 'px';
  tp.style.top = (event.clientY - 10) + 'px';
  tp.classList.add('visible');
}
function hideTooltip() {
  document.getElementById('tooltip-popup').classList.remove('visible');
}

// =================== ZOOM SVGs ===================
function drawEyeZoom() {
  return `<svg viewBox="0 0 378 200" xmlns="http://www.w3.org/2000/svg">
    <rect width="378" height="200" fill="#020b14"/>
    <!-- Outer shape -->
    <ellipse cx="185" cy="98" rx="140" ry="76" fill="#041525" stroke="#1a4a6e" stroke-width="1.5"/>
    <!-- Sclera -->
    <ellipse cx="185" cy="98" rx="122" ry="62" fill="#0a2540"/>
    <!-- Choroid -->
    <ellipse cx="185" cy="98" rx="104" ry="52" fill="#062030" stroke="#0a3050" stroke-width="1"/>
    <!-- Retina -->
    <ellipse id="zp-retina" class="zoom-part" cx="185" cy="98" rx="96" ry="46" fill="#041828" stroke="#007a99" stroke-width="1.5" style="cursor:pointer"/>
    <!-- Vitreous -->
    <ellipse cx="176" cy="98" rx="68" ry="36" fill="#030e1a"/>
    <!-- Lens -->
    <ellipse id="zp-lens" class="zoom-part" cx="122" cy="98" rx="16" ry="26" fill="#0a3050" stroke="#00e5ff" stroke-width="1.8" style="cursor:pointer"/>
    <!-- Iris ring -->
    <circle cx="122" cy="98" r="22" fill="none" stroke="#00e5ff" stroke-width="2" stroke-dasharray="3,2" opacity="0.6"/>
    <!-- Pupil -->
    <circle cx="122" cy="98" r="9" fill="#000"/>
    <!-- Cornea -->
    <path id="zp-cornea" class="zoom-part" d="M82 98 Q90 68 96 98 Q90 128 82 98 Z" fill="#0d3050" stroke="#00ffcc" stroke-width="2" style="cursor:pointer"/>
    <!-- Fovea -->
    <circle id="zp-fovea" class="zoom-part" cx="240" cy="98" r="7" fill="#ff475770" stroke="#ff4757" stroke-width="2" style="cursor:pointer"/>
    <!-- Optic nerve -->
    <rect id="zp-optic" class="zoom-part" x="276" y="88" width="24" height="20" rx="4" fill="#a855f780" stroke="#a855f7" stroke-width="1.5" style="cursor:pointer"/>
    <!-- Labels -->
    <text x="94" y="25" fill="#00ffcc" font-size="9" font-family="Share Tech Mono">CORNEA</text>
    <line x1="89" y1="28" x2="89" y2="65" stroke="#00ffcc" stroke-width="0.8" stroke-dasharray="3,2"/>
    <text x="104" y="148" fill="#00e5ff" font-size="9" font-family="Share Tech Mono">LENS</text>
    <line x1="120" y1="145" x2="120" y2="124" stroke="#00e5ff" stroke-width="0.8" stroke-dasharray="3,2"/>
    <text x="215" y="148" fill="#ff4757" font-size="9" font-family="Share Tech Mono">FOVEA</text>
    <line x1="237" y1="145" x2="239" y2="106" stroke="#ff4757" stroke-width="0.8" stroke-dasharray="3,2"/>
    <text x="272" y="78" fill="#a855f7" font-size="9" font-family="Share Tech Mono">OPTIC N.</text>
    <text x="162" y="22" fill="#007a99" font-size="9" font-family="Share Tech Mono">RETINA</text>
    <line x1="185" y1="25" x2="185" y2="52" stroke="#007a99" stroke-width="0.8" stroke-dasharray="3,2"/>
  </svg>`;
}

function drawEarZoom() {
  return `<svg viewBox="0 0 378 200" xmlns="http://www.w3.org/2000/svg">
    <rect width="378" height="200" fill="#020b14"/>
    <!-- Canal -->
    <rect id="ze-canal" class="zoom-part" x="10" y="72" width="80" height="50" rx="5" fill="#041525" stroke="#1a4a6e" stroke-width="1.5" style="cursor:pointer"/>
    <text x="14" y="63" fill="#00ffcc" font-size="8" font-family="Share Tech Mono">EAR CANAL</text>
    <!-- Eardrum -->
    <ellipse id="ze-drum" class="zoom-part" cx="94" cy="98" rx="7" ry="28" fill="#0a3050" stroke="#00e5ff" stroke-width="2" style="cursor:pointer"/>
    <text x="78" y="142" fill="#00e5ff" font-size="7" font-family="Share Tech Mono">DRUM</text>
    <!-- Middle ear -->
    <rect x="101" y="72" width="60" height="52" rx="3" fill="#051a2e" stroke="#0e3a58" stroke-width="1"/>
    <!-- Ossicles -->
    <g id="ze-ossicles" class="zoom-part" style="cursor:pointer">
      <line x1="101" y1="86" x2="122" y2="92" stroke="#ffb300" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="101" cy="86" r="4.5" fill="#ffb300" opacity="0.85"/>
      <line x1="122" y1="92" x2="140" y2="88" stroke="#ffb300" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="151" cy="88" rx="7" ry="10" fill="none" stroke="#ffb300" stroke-width="2.5"/>
    </g>
    <text x="100" y="140" fill="#ffb300" font-size="7" font-family="Share Tech Mono">OSSICLES</text>
    <!-- Oval window -->
    <ellipse cx="162" cy="88" rx="6" ry="12" fill="#0d2540" stroke="#00ffcc" stroke-width="1.5"/>
    <!-- Cochlea -->
    <g id="ze-cochlea" class="zoom-part" transform="translate(208,98)" style="cursor:pointer">
      <path d="M0,0 Q8,-32 30,-32 Q58,-32 58,0 Q58,38 25,42 Q0,40 -5,20 Q-5,5 8,2 Q18,1 18,12 Q18,22 10,22" fill="none" stroke="#00ffcc" stroke-width="3"/>
      <circle cx="0" cy="0" r="5" fill="#00ffcc" opacity="0.5"/>
    </g>
    <text x="200" y="162" fill="#00ffcc" font-size="8" font-family="Share Tech Mono">COCHLEA</text>
    <!-- Semi-circ canals -->
    <g transform="translate(285,54)">
      <ellipse cx="14" cy="15" rx="14" ry="22" fill="none" stroke="#a855f7" stroke-width="1.8"/>
      <ellipse cx="22" cy="24" rx="14" ry="14" fill="none" stroke="#a855f7" stroke-width="1.2" opacity="0.6" transform="rotate(-30,22,24)"/>
    </g>
    <text x="272" y="114" fill="#a855f7" font-size="7" font-family="Share Tech Mono">SEMI-CIRCULAR</text>
    <!-- Auditory nerve -->
    <path id="ze-nerve" class="zoom-part" d="M256 99 Q268 102 282 108 L320 115" fill="none" stroke="#ff4757" stroke-width="3" stroke-dasharray="5,3" style="cursor:pointer"/>
    <text x="292" y="135" fill="#ff4757" font-size="7" font-family="Share Tech Mono">CN VIII</text>
  </svg>`;
}

function drawNoseZoom() {
  return `<svg viewBox="0 0 378 200" xmlns="http://www.w3.org/2000/svg">
    <rect width="378" height="200" fill="#020b14"/>
    <!-- Nasal cavity -->
    <path d="M28 22 L28 172 L168 172 L168 22 Z" fill="#041525" stroke="#1a4a6e" stroke-width="1.5"/>
    <!-- Turbinates -->
    <path id="zn-turbinate" class="zoom-part" d="M28 60 Q85 48 140 60 Q118 72 28 75 Z" fill="#062030" stroke="#007a99" stroke-width="1" style="cursor:pointer"/>
    <path d="M28 90 Q88 78 144 90 Q122 102 28 105 Z" fill="#062030" stroke="#0a3050" stroke-width="1"/>
    <path d="M28 120 Q92 109 148 120 Q126 132 28 135 Z" fill="#062030" stroke="#0a3050" stroke-width="1"/>
    <text x="34" y="68" fill="#007a99" font-size="7" font-family="Share Tech Mono">SUPERIOR</text>
    <text x="34" y="98" fill="#007a99" font-size="7" font-family="Share Tech Mono">MIDDLE</text>
    <text x="34" y="128" fill="#007a99" font-size="7" font-family="Share Tech Mono">INFERIOR</text>
    <!-- Olfactory epithelium -->
    <rect id="zn-epithelium" class="zoom-part" x="28" y="22" width="140" height="22" rx="2" fill="rgba(168,85,247,0.18)" stroke="#a855f7" stroke-width="1.5" style="cursor:pointer"/>
    <text x="34" y="37" fill="#a855f7" font-size="7" font-family="Share Tech Mono">OLFACTORY EPITHELIUM</text>
    <!-- Cribriform -->
    <rect x="28" y="16" width="140" height="8" rx="1" fill="#062030" stroke="#00e5ff" stroke-width="1.5" stroke-dasharray="3,2"/>
    <text x="172" y="23" fill="#00e5ff" font-size="7" font-family="Share Tech Mono">CRIBRIFORM PLATE</text>
    <!-- ORN lines -->
    <line x1="48" y1="22" x2="48" y2="16" stroke="#a855f7" stroke-width="1.2"/>
    <line x1="70" y1="22" x2="70" y2="16" stroke="#a855f7" stroke-width="1.2"/>
    <line x1="92" y1="22" x2="92" y2="16" stroke="#a855f7" stroke-width="1.2"/>
    <line x1="114" y1="22" x2="114" y2="16" stroke="#a855f7" stroke-width="1.2"/>
    <line x1="136" y1="22" x2="136" y2="16" stroke="#a855f7" stroke-width="1.2"/>
    <!-- Olfactory bulb -->
    <ellipse id="zn-bulb" class="zoom-part" cx="240" cy="26" rx="38" ry="22" fill="#062030" stroke="#00ffcc" stroke-width="1.5" style="cursor:pointer"/>
    <text x="220" y="20" fill="#00ffcc" font-size="8" font-family="Share Tech Mono">OLFACTORY</text>
    <text x="226" y="32" fill="#00ffcc" font-size="8" font-family="Share Tech Mono">BULB</text>
    <!-- Glomeruli dots -->
    <circle cx="210" cy="24" r="5" fill="rgba(0,255,204,0.3)" stroke="#00ffcc" stroke-width="1"/>
    <circle cx="224" cy="18" r="5" fill="rgba(0,255,204,0.3)" stroke="#00ffcc" stroke-width="1"/>
    <circle cx="240" cy="16" r="5" fill="rgba(0,255,204,0.3)" stroke="#00ffcc" stroke-width="1"/>
    <circle cx="256" cy="18" r="5" fill="rgba(0,255,204,0.3)" stroke="#00ffcc" stroke-width="1"/>
    <circle cx="270" cy="24" r="5" fill="rgba(0,255,204,0.3)" stroke="#00ffcc" stroke-width="1"/>
    <!-- Olfactory tract -->
    <path id="zn-tract" class="zoom-part" d="M278 26 Q300 28 318 36 L348 46" fill="none" stroke="#ffb300" stroke-width="2.5" stroke-dasharray="5,3" style="cursor:pointer"/>
    <text x="294" y="62" fill="#ffb300" font-size="7" font-family="Share Tech Mono">→ BRAIN</text>
    <!-- Airflow -->
    <path d="M168 172 L168 155 L180 165 M168 155 L156 165" fill="none" stroke="#007a99" stroke-width="1.5"/>
    <text x="150" y="188" fill="#007a99" font-size="7" font-family="Share Tech Mono">AIRFLOW</text>
  </svg>`;
}

function drawTongueZoom() {
  return `<svg viewBox="0 0 378 200" xmlns="http://www.w3.org/2000/svg">
    <rect width="378" height="200" fill="#020b14"/>
    <!-- Tongue shape -->
    <path d="M38 180 Q38 58 188 34 Q338 58 338 180 Z" fill="#041525" stroke="#1a4a6e" stroke-width="1.5"/>
    <!-- Taste regions -->
    <ellipse id="zt-bitter" class="zoom-part" cx="188" cy="56" rx="44" ry="20" fill="rgba(255,179,0,0.18)" stroke="#ffb300" stroke-width="1.2" stroke-dasharray="3,2" style="cursor:pointer"/>
    <text x="163" y="60" fill="#ffb300" font-size="8" font-family="Share Tech Mono">BITTER</text>
    <ellipse cx="108" cy="98" rx="32" ry="22" fill="rgba(168,85,247,0.15)" stroke="#a855f7" stroke-width="1" stroke-dasharray="3,2"/>
    <text x="84" y="102" fill="#a855f7" font-size="8" font-family="Share Tech Mono">SOUR</text>
    <ellipse cx="268" cy="98" rx="32" ry="22" fill="rgba(168,85,247,0.15)" stroke="#a855f7" stroke-width="1" stroke-dasharray="3,2"/>
    <text x="248" y="102" fill="#a855f7" font-size="8" font-family="Share Tech Mono">SOUR</text>
    <!-- Circumvallate papillae -->
    <g id="zt-vallate" class="zoom-part" style="cursor:pointer">
      <circle cx="154" cy="64" r="7" fill="#062030" stroke="#ff4757" stroke-width="1.8"/>
      <circle cx="170" cy="57" r="7" fill="#062030" stroke="#ff4757" stroke-width="1.8"/>
      <circle cx="188" cy="54" r="7" fill="#062030" stroke="#ff4757" stroke-width="1.8"/>
      <circle cx="206" cy="57" r="7" fill="#062030" stroke="#ff4757" stroke-width="1.8"/>
      <circle cx="222" cy="64" r="7" fill="#062030" stroke="#ff4757" stroke-width="1.8"/>
    </g>
    <text x="148" y="22" fill="#ff4757" font-size="7" font-family="Share Tech Mono">CIRCUMVALLATE V-ROW</text>
    <!-- Fungiform papillae -->
    <g id="zt-fungiform" class="zoom-part" style="cursor:pointer">
      <circle cx="96" cy="110" r="4" fill="#00ffcc" opacity="0.75"/>
      <circle cx="118" cy="98" r="4" fill="#00ffcc" opacity="0.75"/>
      <circle cx="138" cy="88" r="4" fill="#00ffcc" opacity="0.75"/>
      <circle cx="160" cy="82" r="4" fill="#00ffcc" opacity="0.75"/>
      <circle cx="188" cy="79" r="4" fill="#00ffcc" opacity="0.75"/>
      <circle cx="216" cy="82" r="4" fill="#00ffcc" opacity="0.75"/>
      <circle cx="238" cy="88" r="4" fill="#00ffcc" opacity="0.75"/>
      <circle cx="258" cy="98" r="4" fill="#00ffcc" opacity="0.75"/>
      <circle cx="280" cy="110" r="4" fill="#00ffcc" opacity="0.75"/>
    </g>
    <text x="152" y="172" fill="#00ffcc" font-size="7" font-family="Share Tech Mono">FUNGIFORM</text>
    <!-- Foliate -->
    <g id="zt-foliate" class="zoom-part" style="cursor:pointer">
      <line x1="72" y1="128" x2="82" y2="118" stroke="#007a99" stroke-width="2"/>
      <line x1="72" y1="140" x2="82" y2="130" stroke="#007a99" stroke-width="2"/>
      <line x1="72" y1="152" x2="82" y2="142" stroke="#007a99" stroke-width="2"/>
      <line x1="304" y1="118" x2="294" y2="128" stroke="#007a99" stroke-width="2"/>
      <line x1="304" y1="130" x2="294" y2="140" stroke="#007a99" stroke-width="2"/>
      <line x1="304" y1="142" x2="294" y2="152" stroke="#007a99" stroke-width="2"/>
    </g>
    <text x="28" y="140" fill="#007a99" font-size="7" font-family="Share Tech Mono">FOLIATE</text>
    <!-- Median sulcus -->
    <line x1="188" y1="72" x2="188" y2="180" stroke="#0e3a58" stroke-width="2"/>
    <!-- Umami / sweet lower -->
    <text x="158" y="125" fill="#00e5ff" font-size="7" font-family="Share Tech Mono">UMAMI/SWEET</text>
    <!-- Epiglottis hint -->
    <ellipse cx="188" cy="187" rx="18" ry="8" fill="#062030" stroke="#0e3a58" stroke-width="1"/>
    <text x="165" y="198" fill="#3a6a84" font-size="7" font-family="Share Tech Mono">EPIGLOTTIS</text>
  </svg>`;
}

// =================== UTILS ===================
function highlightStep(i) {
  document.querySelectorAll('.structure-item').forEach((el,idx) => el.classList.toggle('active', idx===i));
}
function escStr(s) { return String(s).replace(/'/g,"\\'").replace(/"/g,'&quot;'); }
function updateNeuralView() {
  if (currentView === 'neural') drawNeuralPath();
}

// =================== INIT ===================
window.addEventListener('load', () => {
  resizeCanvas();
  setTimeout(() => clickOrgan('eye', null), 500);
});
window.addEventListener('resize', resizeCanvas);
