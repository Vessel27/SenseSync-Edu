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
      { name: "MYOPIA", sev: "mild", affected: "Cornea / Lens", cause: "Eyeball too long; light focuses in front of retina", symptoms: "Blurred distance vision, squinting, headaches", mechanism: "Parallel rays from distant objects converge before the retina, forming a blurred image on its surface", tags: ["Refractive", "Common", "Correctable"] },
      { name: "GLAUCOMA", sev: "severe", affected: "Optic Nerve", cause: "Elevated intraocular pressure compresses optic nerve fibers", symptoms: "Gradual peripheral vision loss, tunnel vision", mechanism: "Increased aqueous humor pressure restricts blood supply to the optic nerve, causing irreversible neurodegeneration", tags: ["Neuropathy", "Progressive", "Serious"] },
      { name: "CATARACTS", sev: "moderate", affected: "Lens", cause: "Protein clumping due to aging, UV exposure, or diabetes", symptoms: "Cloudy vision, glare sensitivity, faded colors", mechanism: "Oxidative stress causes lens proteins to aggregate, reducing transparency and scattering light", tags: ["Degenerative", "Age-related", "Treatable"] },
      { name: "COLOR BLINDNESS", sev: "mild", affected: "Cone Cells (Retina)", cause: "Genetic mutation in cone photopigment genes (X-linked)", symptoms: "Inability to distinguish red/green colors", mechanism: "Absence or altered spectral sensitivity of L/M/S cones reduces color discrimination", tags: ["Genetic", "Congenital", "Lifelong"] },
      { name: "MACULAR DEGENERATION", sev: "severe", affected: "Macula / Retina", cause: "Age-related degeneration with drusen deposits or abnormal vessel growth", symptoms: "Central vision loss, distorted lines, blind spot", mechanism: "Retinal pigment epithelium dysfunction causes photoreceptor death in the macula, eliminating high-acuity central vision", tags: ["Degenerative", "Age-related", "Progressive"] }
    ],
    // VISION-ONLY QUIZ (accurate + aligned with this dataset)
    quiz: [
      // ANATOMY (VISION)
      { q: "Which structure is the transparent, dome-shaped outer layer that performs ~70% of the eye’s refraction?", options: ["Retina", "Cornea", "Lens", "Iris"], correct: 1, explanation: "The CORNEA provides most of the eye’s focusing power (~70%) due to the strong air–tissue refractive interface." },
      { q: "Which structure changes shape (accommodation) to fine-tune focus for near vs. far objects?", options: ["Cornea", "Lens", "Optic nerve", "Vitreous humor"], correct: 1, explanation: "The LENS changes curvature via ciliary muscle action to adjust focus (accommodation)." },
      { q: "Which structure controls pupil diameter to regulate how much light enters the eye?", options: ["Iris", "Retina", "Cornea", "Fovea"], correct: 0, explanation: "The IRIS is the muscular ring that constricts/dilates the pupil to regulate light entry." },
      { q: "Which layer lines the back of the eye and contains rods and cones?", options: ["Choroid", "Retina", "Sclera", "Lens"], correct: 1, explanation: "The RETINA is the neural layer containing photoreceptors (rods and cones)." },
      { q: "Which photoreceptors are most responsible for color vision and fine detail?", options: ["Rods", "Cones", "Bipolar cells", "Ganglion cells"], correct: 1, explanation: "CONES mediate color vision and high-acuity detail; rods are optimized for dim light." },
      { q: "Where is the highest visual acuity region located?", options: ["Optic disc", "Fovea centralis", "Vitreous humor", "Peripheral retina"], correct: 1, explanation: "The FOVEA CENTRALIS (center of the macula) has the highest cone density and sharpest vision." },
      { q: "Which structure transmits visual signals to the brain and contains ~1.2 million axons?", options: ["Optic nerve", "Iris", "Cornea", "Lens"], correct: 0, explanation: "The OPTIC NERVE is formed by ganglion cell axons and carries signals toward the thalamus/visual cortex." },
      { q: "Which structure is the gel-like substance that fills most of the eye and helps maintain its shape?", options: ["Aqueous humor", "Vitreous humor", "Lens capsule", "Tear film"], correct: 1, explanation: "The VITREOUS HUMOR fills the posterior segment and helps maintain globe shape (and supports inner tissues)." },

      // PHYSIOLOGY (VISION)
      { q: "Which is the correct optical path of light through the eye (from outside to detection)?", options: ["Cornea → Pupil → Lens → Retina", "Pupil → Cornea → Lens → Retina", "Lens → Cornea → Pupil → Retina", "Retina → Lens → Pupil → Cornea"], correct: 0, explanation: "Light is refracted by the CORNEA, passes through the PUPIL, is fine-tuned by the LENS, and is detected by the RETINA." },
      { q: "What is phototransduction?", options: ["Bending of light by the cornea", "Conversion of light into electrical signals by rods and cones", "Constriction of the pupil in bright light", "Transmission of signals through the optic nerve"], correct: 1, explanation: "PHOTOTRANSDUCTION is the conversion of photons into electrical responses in rods and cones via photopigments." },
      { q: "Which photopigment is primarily associated with rods?", options: ["Hemoglobin", "Rhodopsin", "Melanin", "Keratin"], correct: 1, explanation: "RODS use RHODOPSIN to detect low-light stimuli." },
      { q: "Which brain region contains the primary visual cortex (V1)?", options: ["Occipital lobe", "Temporal lobe", "Parietal lobe", "Cerebellum"], correct: 0, explanation: "V1 (primary visual cortex) is located in the OCCIPITAL lobe." },
      { q: "The pupillary light reflex typically adjusts pupil size within what time window (per this dataset)?", options: ["0.2–0.5 seconds", "5–10 seconds", "13 milliseconds", "1–2 milliseconds"], correct: 0, explanation: "The IRIS can adjust pupil diameter in ~0.2–0.5 seconds in response to light changes." },

      // DISORDERS (VISION)
      { q: "What is the main optical problem in myopia (nearsightedness)?", options: ["Light focuses behind the retina", "Light focuses in front of the retina", "The lens becomes cloudy", "The optic nerve degenerates due to infection"], correct: 1, explanation: "In MYOPIA, the eye is typically too long (or refractive power too strong), so distant light focuses IN FRONT of the retina." },
      { q: "Which disorder involves elevated intraocular pressure that damages the optic nerve?", options: ["Cataracts", "Glaucoma", "Color blindness", "Macular degeneration"], correct: 1, explanation: "GLAUCOMA damages the optic nerve, commonly associated with increased intraocular pressure, causing progressive vision loss." },
      { q: "Which disorder is caused by protein clumping in the lens, reducing transparency?", options: ["Cataracts", "Myopia", "Glaucoma", "Parosmia"], correct: 0, explanation: "CATARACTS occur when lens proteins aggregate, scattering light and reducing clarity." },
      { q: "Red–green color blindness is most directly linked to which cells/structures?", options: ["Rod cells", "Cone photopigments", "Optic disc", "Cornea"], correct: 1, explanation: "COLOR BLINDNESS commonly involves altered or missing cone photopigments, reducing color discrimination." },
      { q: "Which disorder primarily damages the macula and causes central vision loss?", options: ["Macular degeneration", "Otitis media", "Tinnitus", "Astigmatism"], correct: 0, explanation: "MACULAR DEGENERATION affects the macula, leading to CENTRAL vision loss and distortion." }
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
      { name: "TINNITUS", sev: "moderate", affected: "Cochlea / Auditory Nerve", cause: "Noise exposure, hair cell damage, medications", symptoms: "Persistent ringing, buzzing, or hissing in absence of external sound", mechanism: "Degeneration of cochlear hair cells causes abnormal spontaneous neural activity, perceived as phantom sound", tags: ["Auditory", "Chronic", "Common"] },
      { name: "SENSORINEURAL HEARING LOSS", sev: "severe", affected: "Cochlear Hair Cells", cause: "Noise damage, aging (presbycusis), ototoxic drugs", symptoms: "Reduced sensitivity, high-frequency loss first, difficulty in noise", mechanism: "Irreversible destruction of outer hair cells at the cochlear base reduces tonotopic frequency resolution", tags: ["Degenerative", "Irreversible", "Progressive"] },
      { name: "OTITIS MEDIA", sev: "mild", affected: "Middle Ear / Tympanic Membrane", cause: "Bacterial/viral infection via Eustachian tube dysfunction", symptoms: "Ear pain, fever, muffled hearing, fluid buildup", mechanism: "Infection causes fluid accumulation in the middle ear, damping ossicular vibration and reducing sound transmission", tags: ["Infectious", "Pediatric", "Treatable"] },
      { name: "MÉNIÈRE'S DISEASE", sev: "moderate", affected: "Endolymph / Labyrinth", cause: "Abnormal endolymphatic fluid volume (hydrops)", symptoms: "Episodes of vertigo, fluctuating hearing loss, tinnitus, aural fullness", mechanism: "Endolymph overaccumulation distends the membranous labyrinth, disrupting both cochlear and vestibular function", tags: ["Vestibular", "Episodic", "Inner Ear"] }
    ],
    // EAR-ONLY QUIZ (auditory-focused; vestibular kept only where ear-specific)
    quiz: [
      // ANATOMY (AUDITORY)
      { q: "Which structure collects and funnels sound waves and amplifies ~2–5 kHz cues?", options: ["Cochlea", "Pinna (auricle)", "Ossicles", "Semicircular canals"], correct: 1, explanation: "The PINNA collects sound and shapes frequency content (notably ~2–5 kHz) for localization cues." },
      { q: "What is the primary role of the ear canal (EAC)?", options: ["Convert vibration into neural signals", "Direct sound to the tympanic membrane", "Generate endolymph", "Detect rotation"], correct: 1, explanation: "The EAR CANAL directs incoming sound toward the tympanic membrane (eardrum)." },
      { q: "Which structure converts sound pressure waves into mechanical vibration?", options: ["Tympanic membrane", "Oval window", "Cochlear nerve", "Basilar membrane"], correct: 0, explanation: "The TYMPANIC MEMBRANE vibrates in response to sound pressure, starting mechanical transmission." },
      { q: "What is the correct order of the ossicles?", options: ["Stapes → Incus → Malleus", "Malleus → Incus → Stapes", "Incus → Stapes → Malleus", "Malleus → Stapes → Incus"], correct: 1, explanation: "Vibrations pass from MALLEUS to INCUS to STAPES." },
      { q: "The ossicles primarily help hearing by:", options: ["Amplifying force transmission to the inner ear", "Producing earwax", "Generating action potentials directly", "Filtering odors"], correct: 0, explanation: "The OSSICLES provide mechanical impedance matching and ~22× force amplification." },
      { q: "Which inner ear structure contains the organ of Corti with ~15,500 hair cells?", options: ["Cochlea", "Pinna", "Eardrum", "Eustachian tube"], correct: 0, explanation: "The COCHLEA houses the organ of Corti where hair cells transduce vibration into neural signals." },

      // PHYSIOLOGY (AUDITORY)
      { q: "Which is the correct basic pathway for hearing transduction?", options: ["Pinna → Ear canal → Eardrum → Ossicles → Oval window → Cochlea → CN VIII", "Cochlea → Eardrum → Ossicles → Ear canal → Pinna → CN VIII", "Ossicles → Pinna → Cochlea → Eardrum → CN VIII", "Pinna → Cochlea → Ossicles → CN VIII → Eardrum"], correct: 0, explanation: "Sound is collected and mechanically transmitted to the cochlea, then encoded by CN VIII." },
      { q: "In the cochlea, different frequencies peak at different locations (tonotopy). Which statement is correct?", options: ["Base = low, apex = high", "Base = high, apex = low", "All frequencies peak at the same location", "Only the eardrum is tonotopic"], correct: 1, explanation: "The BASILAR MEMBRANE is tonotopic: BASE responds best to high frequencies; APEX to low frequencies." },
      { q: "Deflection of hair cell stereocilia most directly causes:", options: ["Phototransduction", "Mechanically gated ion channels to open", "Lens accommodation", "Mucus secretion"], correct: 1, explanation: "Stereocilia deflection opens MECHANICALLY-GATED channels, depolarizing hair cells." },
      { q: "Which nerve carries auditory information from the cochlea to the brainstem?", options: ["CN I", "CN II", "CN VIII", "CN X"], correct: 2, explanation: "CN VIII (vestibulocochlear) carries auditory (and vestibular) signals to the brainstem." },
      { q: "Which fluid fills the cochlear duct and bathes hair cell stereocilia?", options: ["Perilymph", "Endolymph", "Aqueous humor", "Vitreous humor"], correct: 1, explanation: "ENDOLYMPH surrounds the stereocilia and is essential for hair cell transduction." },

      // DISORDERS (EAR)
      { q: "Tinnitus is best described as:", options: ["Loss of smell", "Phantom sound perception without an external source", "Lens clouding", "Loss of color vision"], correct: 1, explanation: "TINNITUS often results from hair cell damage leading to abnormal spontaneous neural activity perceived as ringing/buzzing." },
      { q: "Sensorineural hearing loss most commonly results from:", options: ["Middle-ear fluid blocking vibration", "Damage to cochlear hair cells (often irreversible)", "A cracked tooth", "Retinal degeneration"], correct: 1, explanation: "SENSORINEURAL hearing loss involves cochlear hair cell damage and is often irreversible." },
      { q: "Otitis media reduces hearing primarily by:", options: ["Damaging the fovea", "Damping vibration through fluid in the middle ear", "Destroying olfactory receptors", "Blocking taste pores"], correct: 1, explanation: "OTITIS MEDIA causes middle-ear effusion that dampens eardrum/ossicle motion, reducing sound transmission." },
      { q: "Ménière’s disease is linked to abnormal volume/pressure of which inner-ear fluid system?", options: ["Endolymph", "Tears", "Pericardial fluid", "Cerebrospinal fluid"], correct: 0, explanation: "Ménière’s is associated with ENDOLYMPHATIC hydrops, disrupting cochlear and vestibular function." }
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
      { name: "ANOSMIA", sev: "moderate", affected: "Olfactory Epithelium / Nerve", cause: "COVID-19, head trauma (cribriform fracture), nasal polyps", symptoms: "Complete loss of smell; altered flavor perception", mechanism: "ORN destruction or sustentacular cell damage (COVID-19) prevents odor signal transduction", tags: ["Sensory Loss", "Viral", "Trauma-related"] },
      { name: "HYPOSMIA", sev: "mild", affected: "Olfactory Epithelium", cause: "Aging, zinc deficiency, chronic rhinosinusitis, early Parkinson's", symptoms: "Reduced smell sensitivity; inability to detect low-concentration odors", mechanism: "Progressive ORN loss without adequate replacement; neuroinflammation reduces receptor neuron density", tags: ["Sensory Loss", "Age-related", "Chronic"] },
      { name: "SINUSITIS", sev: "mild", affected: "Nasal Cavity / Sinuses", cause: "Bacterial/viral/fungal infection causing sinus mucosal inflammation", symptoms: "Nasal congestion, facial pain, reduced smell, thick discharge", mechanism: "Sinus ostia blockage traps mucus, mucosal edema limits airflow to olfactory region", tags: ["Inflammatory", "Infectious", "Common"] },
      { name: "PAROSMIA", sev: "moderate", affected: "Olfactory Nerve / Cortex", cause: "Post-viral (especially post-COVID), head injury", symptoms: "Distorted smells — pleasant odors perceived as foul", mechanism: "Incomplete ORN axon regeneration rewires glomerular connections incorrectly, causing mismapped odor signals", tags: ["Distortion", "Post-viral", "Neural"] }
    ],
    // OLFACTION-ONLY QUIZ
    quiz: [
      // ANATOMY (OLFACTION)
      { q: "Where are olfactory receptor neurons primarily located?", options: ["High in the nasal cavity within the olfactory epithelium", "On the tongue", "In the middle ear", "In the retina"], correct: 0, explanation: "Olfactory receptor neurons (ORNs) reside in the OLFACTORY EPITHELIUM high in the nasal cavity." },
      { q: "Before odorants can bind olfactory receptors, they must:", options: ["Freeze on contact", "Dissolve in the mucus layer", "Enter the bloodstream first", "Pass through the cochlea"], correct: 1, explanation: "Odorants must DISSOLVE in nasal MUCUS to contact receptor cilia effectively." },
      { q: "Each olfactory receptor neuron typically expresses:", options: ["All ~400 receptor types", "Only one receptor type", "No receptors (only support cells do)", "Only mechanoreceptors"], correct: 1, explanation: "Each ORN expresses only ONE receptor type, enabling combinatorial coding across many neurons." },
      { q: "Olfactory axons pass through which structure to reach the olfactory bulb?", options: ["Oval window", "Cribriform plate", "Optic disc", "Basilar membrane"], correct: 1, explanation: "ORN axons traverse the CRIBRIFORM PLATE to synapse in the olfactory bulb." },
      { q: "What is the primary role of the olfactory bulb’s glomeruli?", options: ["Compress/sort inputs from ORNs expressing the same receptor", "Refocus light onto the fovea", "Amplify sound via bones", "Secrete saliva"], correct: 0, explanation: "Glomeruli receive convergent input from ORNs expressing the same receptor, organizing odor information." },

      // PHYSIOLOGY (OLFACTION)
      { q: "Olfactory receptors on ORN cilia are primarily:", options: ["G-protein coupled receptors (GPCRs)", "Voltage-gated sodium channels", "Stretch receptors", "Photopigments"], correct: 0, explanation: "Olfactory receptors are GPCRs that trigger a second-messenger cascade." },
      { q: "In olfactory transduction, GPCR activation commonly leads to increased:", options: ["cAMP", "Hemoglobin", "Lens curvature", "Intraocular pressure"], correct: 0, explanation: "GPCR → adenylyl cyclase → increased cAMP → ion channels open → depolarization." },
      { q: "Why is smell strongly linked to memory and emotion?", options: ["It bypasses the thalamus and has direct limbic access", "It uses the optic nerve", "It is processed only in the spinal cord", "It depends entirely on taste buds"], correct: 0, explanation: "Olfaction projects directly to limbic regions (amygdala/hippocampus), supporting strong odor–memory associations." },
      { q: "Olfactory receptor neurons regenerate approximately every:", options: ["8–12 days", "30–60 days", "1–2 years", "They do not regenerate"], correct: 1, explanation: "ORNs regenerate roughly every 30–60 days from basal stem cells (per this dataset)." },
      { q: "The nasal turbinates primarily:", options: ["Warm, humidify, and filter air", "Convert vibration into neural signals", "Change pupil size", "Detect bitter taste"], correct: 0, explanation: "TURBINATES increase surface area and condition inspired air, helping direct odorants toward the olfactory region." },

      // DISORDERS (OLFACTION)
      { q: "Anosmia means:", options: ["Distorted smell", "Complete loss of smell", "Increased smell sensitivity", "Loss of hearing"], correct: 1, explanation: "ANOSMIA is complete loss of smell (often affecting perceived flavor as well)." },
      { q: "A fracture of the cribriform plate can cause anosmia primarily because it:", options: ["Clouds the lens", "Shears/disrupts olfactory axons", "Stops saliva production", "Hardens the ossicles"], correct: 1, explanation: "Cribriform plate injury can sever ORN axons traveling to the olfactory bulb, eliminating signal transmission." },
      { q: "Parosmia is best described as:", options: ["Smelling nothing at all", "Distorted odor perception (pleasant smells can seem foul)", "Hearing phantom ringing", "Loss of central vision"], correct: 1, explanation: "PAROSMIA often follows viral illness and may reflect miswired regeneration of ORN connections to glomeruli." }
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
      { name: "AGEUSIA", sev: "severe", affected: "Taste Buds / Gustatory Nerves", cause: "Viral infection, Bell's palsy (CN VII), zinc deficiency, radiation", symptoms: "Complete loss of taste; cannot distinguish any of the five primary tastes", mechanism: "Destruction or denervation of taste receptor cells eliminates transduction; nerve damage prevents brainstem signaling", tags: ["Sensory Loss", "Nerve Damage", "Treatable"] },
      { name: "DYSGEUSIA", sev: "moderate", affected: "Taste Receptor Cells", cause: "Medications (ACE inhibitors, chemo), COVID-19, pregnancy", symptoms: "Distorted taste — persistent metallic, bitter, or rotten taste without a cause", mechanism: "Altered receptor cell membrane composition changes transduction fidelity, producing phantom or distorted taste signals", tags: ["Distortion", "Medication", "Chronic"] },
      { name: "HYPOGEUSIA", sev: "mild", affected: "Taste Buds", cause: "Aging, zinc deficiency, xerostomia (dry mouth), smoking", symptoms: "Reduced taste sensitivity; need for stronger flavors", mechanism: "Taste bud number decreases from ~10,000 in youth to ~5,000 in elderly; reduced saliva flow limits tastant access", tags: ["Age-related", "Nutrition", "Common"] },
      { name: "BURNING MOUTH SYNDROME", sev: "moderate", affected: "Oral Mucosal Nerves", cause: "Idiopathic; associated with menopause, anxiety, nutritional deficiencies", symptoms: "Chronic burning on tongue/lips/palate; metallic taste; dry mouth sensation", mechanism: "Degeneration of small-fiber nociceptors and altered central pain processing generates spontaneous burning signals", tags: ["Neuropathic", "Chronic", "Complex"] }
    ],
    // GUSTATION-ONLY QUIZ
    quiz: [
      // ANATOMY (GUSTATION)
      { q: "Taste receptor cells are found primarily within:", options: ["Taste buds", "The cochlea", "The retina", "The olfactory bulb"], correct: 0, explanation: "Taste buds contain gustatory receptor cells that detect dissolved tastants." },
      { q: "A typical taste bud contains about how many gustatory receptor cells?", options: ["5–10", "50–100", "500–1,000", "10,000"], correct: 1, explanation: "Each taste bud typically contains ~50–100 gustatory receptor cells (GRCs)." },
      { q: "Which papillae type forms a V-row at the back of the tongue and contains many taste buds?", options: ["Fungiform", "Circumvallate (vallate)", "Filiform", "Ciliated"], correct: 1, explanation: "CIRCUMVALLATE papillae form a posterior V-row and contain many taste buds per papilla." },
      { q: "Which papillae do NOT contain taste buds (in humans, primarily mechanical)?", options: ["Filiform", "Fungiform", "Foliate", "Circumvallate"], correct: 0, explanation: "FILIFORM papillae are mainly mechanical and generally lack taste buds." },
      { q: "The taste pore is:", options: ["A nerve bundle to the brain", "The small opening where tastants contact microvilli", "A salivary gland duct", "A muscle attachment point"], correct: 1, explanation: "The TASTE PORE is the opening that allows dissolved tastants to reach receptor cell microvilli." },

      // PHYSIOLOGY (GUSTATION)
      { q: "What are the five basic taste modalities?", options: ["Sweet, Sour, Salty, Bitter, Umami", "Sweet, Spicy, Savory, Minty, Bitter", "Salty, Fatty, Fruity, Sour, Bitter", "Sweet, Sour, Hot, Cold, Umami"], correct: 0, explanation: "The classic five: SWEET, SOUR, SALTY, BITTER, and UMAMI." },
      { q: "Which modalities are primarily detected via GPCRs (per this dataset)?", options: ["Salty and sour", "Sweet, bitter, and umami", "All five tastes use only GPCRs", "Only bitter uses GPCRs"], correct: 1, explanation: "SWEET/BITTER/UMAMI are primarily GPCR-mediated; SALTY/SOUR are more ion-channel mediated." },
      { q: "Why must tastants dissolve in saliva first?", options: ["To increase sound transmission", "To enter taste pores and contact receptor microvilli", "To reach the olfactory bulb directly", "To be converted into photons"], correct: 1, explanation: "Taste requires chemicals to be in solution so they can enter taste pores and bind/affect receptors." },
      { q: "In this dataset’s pathway, taste receptor activation in Type II cells leads to release of:", options: ["ATP", "Dopamine", "Melanin", "Rhodopsin"], correct: 0, explanation: "Type II taste cells can release ATP to activate gustatory afferent fibers." },
      { q: "Taste signals relay first to which brainstem nucleus?", options: ["Nucleus of the solitary tract (NTS)", "Superior colliculus", "Lateral geniculate nucleus (LGN)", "Olfactory glomeruli"], correct: 0, explanation: "Taste afferents project to the NTS in the medulla." },
      { q: "Which cranial nerve carries taste from the anterior 2/3 of the tongue (per this dataset)?", options: ["CN VII (facial)", "CN II (optic)", "CN VIII (vestibulocochlear)", "CN XI (accessory)"], correct: 0, explanation: "CN VII (facial), via the chorda tympani, carries taste from the anterior 2/3." },
      { q: "Umami taste is most associated with detection of:", options: ["Hydrogen ions (acids)", "Sodium chloride", "Amino acids like glutamate", "Capsaicin"], correct: 2, explanation: "UMAMI is the savory taste linked to amino acids (e.g., glutamate)." },
      { q: "Why does loss of smell often reduce perceived 'flavor' even if taste buds still work?", options: ["Taste buds stop renewing", "Flavor integrates taste with retronasal olfaction", "The optic nerve is damaged", "It blocks the oval window"], correct: 1, explanation: "FLAVOR is a combined perception: taste + retronasal smell (and other inputs)." },

      // DISORDERS (GUSTATION)
      { q: "Ageusia means:", options: ["Distorted taste", "Complete loss of taste", "Reduced smell", "Phantom ringing"], correct: 1, explanation: "AGEUSIA is complete loss of taste (inability to detect the basic tastes)." },
      { q: "Dysgeusia is best described as:", options: ["Distorted taste (e.g., metallic/bitter without cause)", "Enhanced taste sensitivity", "Loss of hearing", "Central vision loss"], correct: 0, explanation: "DYSGEUSIA refers to distorted taste perception (often metallic/bitter) and can be medication- or illness-related." },
      { q: "Hyposgeusia commonly involves:", options: ["Reduced taste sensitivity", "Increased taste buds", "Improved color discrimination", "Enhanced hearing"], correct: 0, explanation: "HYPOGEUSIA is reduced taste sensitivity; aging and dry mouth can contribute." }
    ]
  }
};

// =================== STATE ===================
let currentOrgan = null;
let currentTab = 'anatomy';
let currentView = 'overview';
let quizScores = { eye: 0, ear: 0, nose: 0, tongue: 0 };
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
    const colors = { eye: '#00e5ff', ear: '#00ffcc', nose: '#a855f7', tongue: '#ffb300' };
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
    ctx.fillStyle = this.color + Math.floor(this.opacity * 60).toString(16).padStart(2, '0');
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
  ['glow-eye-l', 'glow-eye-r', 'glow-ear', 'glow-ear-r', 'glow-nose-l', 'glow-nose-r', 'glow-mouth'].forEach(id => {
    document.getElementById(id)?.setAttribute('opacity', '0');
  });
  ['ann-eye', 'ann-ear', 'ann-nose', 'ann-tongue'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.opacity = '0';
  });

  // Remove active class from organs
  document.querySelectorAll('.organ-clickable').forEach(el => el.classList.remove('active'));

  // Set glows and annotations
  const organMap = {
    eye: { glows: ['glow-eye-l', 'glow-eye-r'], ann: 'ann-eye', groups: ['left-eye-group', 'right-eye-group'] },
    ear: { glows: ['glow-ear', 'glow-ear-r'], ann: 'ann-ear' },
    nose: { glows: ['glow-nose-l', 'glow-nose-r'], ann: 'ann-nose', groups: ['nose-group'] },
    tongue: { glows: ['glow-mouth'], ann: 'ann-tongue', groups: ['mouth-group'] }
  };
  const om = organMap[organ];
  om.glows.forEach(id => document.getElementById(id)?.setAttribute('opacity', '0.7'));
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
  document.querySelectorAll('.panel-tab').forEach((t, i) => t.classList.toggle('active', i === 0));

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
  ripple.style.cssText = `left:${x - 15}px;top:${y - 15}px;width:30px;height:30px;`;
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
  const speeds = { eye: '~13ms', ear: '~3ms', nose: '~150ms', tongue: '~150ms' };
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
      <div class="step-num">${i + 1}</div>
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
      onmouseout="this.style.borderColor='var(--border)';this.style.color='var(--text-secondary)'">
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
        <div class="tag-list">${d.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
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
    { id: 'zp-cornea', label: 'CORNEA', desc: 'The transparent dome-shaped outer layer. Performs ~70% of the eye\'s total refraction due to its curved surface at the air-tissue interface.' },
    { id: 'zp-lens', label: 'LENS', desc: 'The flexible biconvex lens fine-tunes focus via accommodation. Ciliary muscles change its curvature to focus near or far objects.' },
    { id: 'zp-retina', label: 'RETINA', desc: 'A 10-layer neural tissue lining the back of the eye. The photoreceptor layer contains ~120M rods and 6–7M cones.' },
    { id: 'zp-fovea', label: 'FOVEA', desc: 'The central pit of the macula with the highest cone density. Responsible for sharp central vision and fine color detail.' },
    { id: 'zp-optic', label: 'OPTIC N.', desc: '~1.2 million ganglion cell axons form the optic nerve, transmitting visual data to the lateral geniculate nucleus of the thalamus.' }
  ],
  ear: [
    { id: 'ze-canal', label: 'EAR CANAL', desc: 'The ~2.5 cm tube leading to the tympanic membrane. Lined with ceruminous glands and fine hairs that filter particles.' },
    { id: 'ze-drum', label: 'EARDRUM', desc: 'The tympanic membrane vibrates at the frequency and amplitude of incoming sound waves, converting pressure to mechanical motion.' },
    { id: 'ze-ossicles', label: 'OSSICLES', desc: 'The three smallest bones in the human body. The malleus, incus, and stapes chain provides ~22× mechanical force amplification.' },
    { id: 'ze-cochlea', label: 'COCHLEA', desc: 'The snail-shaped transducer with 2.5 turns. Its tonotopic map maps frequency to location — base = high, apex = low frequencies.' },
    { id: 'ze-nerve', label: 'CN VIII', desc: 'The vestibulocochlear nerve carries both auditory signals (from cochlea) and balance signals (from semicircular canals) to the brainstem.' }
  ],
  nose: [
    { id: 'zn-epithelium', label: 'OLFACTORY EPITHELIUM', desc: 'Contains ~6–10 million olfactory receptor neurons (ORNs). Each ORN expresses only one of ~400 receptor types.' },
    { id: 'zn-turbinate', label: 'TURBINATES', desc: 'Three bony projections that warm, humidify, and filter inhaled air. Their scroll shape creates turbulent airflow over the epithelium.' },
    { id: 'zn-bulb', label: 'OLFACTORY BULB', desc: 'The first brain relay for olfactory signals. Glomeruli compress ~10M ORN inputs into ~2,000 processing units via convergence.' },
    { id: 'zn-tract', label: 'OLFACTORY TRACT', desc: 'Transmits processed olfactory signals to the piriform cortex and amygdala — providing direct limbic access without thalamic relay.' }
  ],
  tongue: [
    { id: 'zt-vallate', label: 'CIRCUMVALLATE', desc: '8–12 large papillae arranged in a V-row at the posterior tongue. Each contains hundreds of taste buds, predominantly sensitive to bitter.' },
    { id: 'zt-fungiform', label: 'FUNGIFORM', desc: '200–400 mushroom-shaped papillae scattered across the anterior tongue surface. Each contains 3–5 taste buds sensing all modalities.' },
    { id: 'zt-foliate', label: 'FOLIATE', desc: 'Leaf-like folds along the lateral tongue edges. Most prominent in children; contain taste buds sensitive to sour and salty.' },
    { id: 'zt-bitter', label: 'BITTER ZONE', desc: 'Circumvallate papillae at the posterior tongue are highly sensitive to bitter compounds — an evolutionary defense against toxins.' }
  ]
};

function populateZoom(data, organ) {
  const el = document.getElementById('tab-zoom');
  const embedMap = {
    nose: { title: 'SMELL', url: 'https://www.youtube.com/embed/6SMVc9LBdrc' },
    tongue: { title: 'TONGUE', url: 'https://www.youtube.com/embed/MrbeSwKVkFU' },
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

  // IMPORTANT: quizzes are now organ-specific ONLY (no cross-sense "general quiz" mixing)
  const quizItems = [...(data.quiz || [])];

  let html = `<div class="sec-header">KNOWLEDGE CHECK</div>
    <div class="quiz-score">Score: <span id="qscore-${organ}">${quizScores[organ] || 0}</span>/${quizItems.length}</div>
    <div class="quiz-container">`;

  quizItems.forEach((q, qi) => {
    html += `<div class="quiz-q">
      <div class="quiz-question">${qi + 1}. ${q.q}</div>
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
    const tabs = ['anatomy', 'physio', 'disorders', 'zoom', 'quiz'];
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
    ['ann-eye', 'ann-ear', 'ann-nose', 'ann-tongue'].forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      el.style.opacity = currentOrgan && id.includes(currentOrgan === 'tongue' ? 'tongue' : currentOrgan) ? '1' : '0';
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
    <text x="220" y="30" fill="${ORGAN_DATA[currentOrgan]?.color || '#00e5ff'}" font-family="Share Tech Mono" font-size="9" text-anchor="middle" letter-spacing="1" opacity="0.8">NEURAL SIGNAL PATH — ${currentOrgan.toUpperCase()}</text>
    <rect x="170" y="40" width="100" height="24" rx="3" fill="rgba(2,11,20,0.8)" stroke="#0e3a58" stroke-width="1"/>
    <text x="220" y="58" fill="var(--text-muted,#3a6a84)" font-family="Share Tech Mono" font-size="8" text-anchor="middle">BRAIN</text>
    ${paths[currentOrgan] || ''}`;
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
    <ellipse cx="185" cy="98" rx="140" ry="76" fill="#041525" stroke="#1a4a6e" stroke-width="1.5"/>
    <ellipse cx="185" cy="98" rx="122" ry="62" fill="#0a2540"/>
    <ellipse cx="185" cy="98" rx="104" ry="52" fill="#062030" stroke="#0a3050" stroke-width="1"/>
    <ellipse id="zp-retina" class="zoom-part" cx="185" cy="98" rx="96" ry="46" fill="#041828" stroke="#007a99" stroke-width="1.5" style="cursor:pointer"/>
    <ellipse cx="176" cy="98" rx="68" ry="36" fill="#030e1a"/>
    <ellipse id="zp-lens" class="zoom-part" cx="122" cy="98" rx="16" ry="26" fill="#0a3050" stroke="#00e5ff" stroke-width="1.8" style="cursor:pointer"/>
    <circle cx="122" cy="98" r="22" fill="none" stroke="#00e5ff" stroke-width="2" stroke-dasharray="3,2" opacity="0.6"/>
    <circle cx="122" cy="98" r="9" fill="#000"/>
    <path id="zp-cornea" class="zoom-part" d="M82 98 Q90 68 96 98 Q90 128 82 98 Z" fill="#0d3050" stroke="#00ffcc" stroke-width="2" style="cursor:pointer"/>
    <circle id="zp-fovea" class="zoom-part" cx="240" cy="98" r="7" fill="#ff475770" stroke="#ff4757" stroke-width="2" style="cursor:pointer"/>
    <rect id="zp-optic" class="zoom-part" x="276" y="88" width="24" height="20" rx="4" fill="#a855f780" stroke="#a855f7" stroke-width="1.5" style="cursor:pointer"/>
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
    <rect id="ze-canal" class="zoom-part" x="10" y="72" width="80" height="50" rx="5" fill="#041525" stroke="#1a4a6e" stroke-width="1.5" style="cursor:pointer"/>
    <text x="14" y="63" fill="#00ffcc" font-size="8" font-family="Share Tech Mono">EAR CANAL</text>
    <ellipse id="ze-drum" class="zoom-part" cx="94" cy="98" rx="7" ry="28" fill="#0a3050" stroke="#00e5ff" stroke-width="2" style="cursor:pointer"/>
    <text x="78" y="142" fill="#00e5ff" font-size="7" font-family="Share Tech Mono">DRUM</text>
    <rect x="101" y="72" width="60" height="52" rx="3" fill="#051a2e" stroke="#0e3a58" stroke-width="1"/>
    <g id="ze-ossicles" class="zoom-part" style="cursor:pointer">
      <line x1="101" y1="86" x2="122" y2="92" stroke="#ffb300" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="101" cy="86" r="4.5" fill="#ffb300" opacity="0.85"/>
      <line x1="122" y1="92" x2="140" y2="88" stroke="#ffb300" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="151" cy="88" rx="7" ry="10" fill="none" stroke="#ffb300" stroke-width="2.5"/>
    </g>
    <text x="100" y="140" fill="#ffb300" font-size="7" font-family="Share Tech Mono">OSSICLES</text>
    <ellipse cx="162" cy="88" rx="6" ry="12" fill="#0d2540" stroke="#00ffcc" stroke-width="1.5"/>
    <g id="ze-cochlea" class="zoom-part" transform="translate(208,98)" style="cursor:pointer">
      <path d="M0,0 Q8,-32 30,-32 Q58,-32 58,0 Q58,38 25,42 Q0,40 -5,20 Q-5,5 8,2 Q18,1 18,12 Q18,22 10,22" fill="none" stroke="#00ffcc" stroke-width="3"/>
      <circle cx="0" cy="0" r="5" fill="#00ffcc" opacity="0.5"/>
    </g>
    <text x="200" y="162" fill="#00ffcc" font-size="8" font-family="Share Tech Mono">COCHLEA</text>
    <g transform="translate(285,54)">
      <ellipse cx="14" cy="15" rx="14" ry="22" fill="none" stroke="#a855f7" stroke-width="1.8"/>
      <ellipse cx="22" cy="24" rx="14" ry="14" fill="none" stroke="#a855f7" stroke-width="1.2" opacity="0.6" transform="rotate(-30,22,24)"/>
    </g>
    <text x="272" y="114" fill="#a855f7" font-size="7" font-family="Share Tech Mono">SEMI-CIRCULAR</text>
    <path id="ze-nerve" class="zoom-part" d="M256 99 Q268 102 282 108 L320 115" fill="none" stroke="#ff4757" stroke-width="3" stroke-dasharray="5,3" style="cursor:pointer"/>
    <text x="292" y="135" fill="#ff4757" font-size="7" font-family="Share Tech Mono">CN VIII</text>
  </svg>`;
}

function drawNoseZoom() {
  return `<svg viewBox="0 0 378 200" xmlns="http://www.w3.org/2000/svg">
    <rect width="378" height="200" fill="#020b14"/>
    <path d="M28 22 L28 172 L168 172 L168 22 Z" fill="#041525" stroke="#1a4a6e" stroke-width="1.5"/>
    <path id="zn-turbinate" class="zoom-part" d="M28 60 Q85 48 140 60 Q118 72 28 75 Z" fill="#062030" stroke="#007a99" stroke-width="1" style="cursor:pointer"/>
    <path d="M28 90 Q88 78 144 90 Q122 102 28 105 Z" fill="#062030" stroke="#0a3050" stroke-width="1"/>
    <path d="M28 120 Q92 109 148 120 Q126 132 28 135 Z" fill="#062030" stroke="#0a3050" stroke-width="1"/>
    <text x="34" y="68" fill="#007a99" font-size="7" font-family="Share Tech Mono">SUPERIOR</text>
    <text x="34" y="98" fill="#007a99" font-size="7" font-family="Share Tech Mono">MIDDLE</text>
    <text x="34" y="128" fill="#007a99" font-size="7" font-family="Share Tech Mono">INFERIOR</text>
    <rect id="zn-epithelium" class="zoom-part" x="28" y="22" width="140" height="22" rx="2" fill="rgba(168,85,247,0.18)" stroke="#a855f7" stroke-width="1.5" style="cursor:pointer"/>
    <text x="34" y="37" fill="#a855f7" font-size="7" font-family="Share Tech Mono">OLFACTORY EPITHELIUM</text>
    <rect x="28" y="16" width="140" height="8" rx="1" fill="#062030" stroke="#00e5ff" stroke-width="1.5" stroke-dasharray="3,2"/>
    <text x="172" y="23" fill="#00e5ff" font-size="7" font-family="Share Tech Mono">CRIBRIFORM PLATE</text>
    <line x1="48" y1="22" x2="48" y2="16" stroke="#a855f7" stroke-width="1.2"/>
    <line x1="70" y1="22" x2="70" y2="16" stroke="#a855f7" stroke-width="1.2"/>
    <line x1="92" y1="22" x2="92" y2="16" stroke="#a855f7" stroke-width="1.2"/>
    <line x1="114" y1="22" x2="114" y2="16" stroke="#a855f7" stroke-width="1.2"/>
    <line x1="136" y1="22" x2="136" y2="16" stroke="#a855f7" stroke-width="1.2"/>
    <ellipse id="zn-bulb" class="zoom-part" cx="240" cy="26" rx="38" ry="22" fill="#062030" stroke="#00ffcc" stroke-width="1.5" style="cursor:pointer"/>
    <text x="220" y="20" fill="#00ffcc" font-size="8" font-family="Share Tech Mono">OLFACTORY</text>
    <text x="226" y="32" fill="#00ffcc" font-size="8" font-family="Share Tech Mono">BULB</text>
    <circle cx="210" cy="24" r="5" fill="rgba(0,255,204,0.3)" stroke="#00ffcc" stroke-width="1"/>
    <circle cx="224" cy="18" r="5" fill="rgba(0,255,204,0.3)" stroke="#00ffcc" stroke-width="1"/>
    <circle cx="240" cy="16" r="5" fill="rgba(0,255,204,0.3)" stroke="#00ffcc" stroke-width="1"/>
    <circle cx="256" cy="18" r="5" fill="rgba(0,255,204,0.3)" stroke="#00ffcc" stroke-width="1"/>
    <circle cx="270" cy="24" r="5" fill="rgba(0,255,204,0.3)" stroke="#00ffcc" stroke-width="1"/>
    <path id="zn-tract" class="zoom-part" d="M278 26 Q300 28 318 36 L348 46" fill="none" stroke="#ffb300" stroke-width="2.5" stroke-dasharray="5,3" style="cursor:pointer"/>
    <text x="294" y="62" fill="#ffb300" font-size="7" font-family="Share Tech Mono">→ BRAIN</text>
    <path d="M168 172 L168 155 L180 165 M168 155 L156 165" fill="none" stroke="#007a99" stroke-width="1.5"/>
    <text x="150" y="188" fill="#007a99" font-size="7" font-family="Share Tech Mono">AIRFLOW</text>
  </svg>`;
}

function drawTongueZoom() {
  return `<svg viewBox="0 0 378 200" xmlns="http://www.w3.org/2000/svg">
    <rect width="378" height="200" fill="#020b14"/>
    <path d="M38 180 Q38 58 188 34 Q338 58 338 180 Z" fill="#041525" stroke="#1a4a6e" stroke-width="1.5"/>
    <ellipse id="zt-bitter" class="zoom-part" cx="188" cy="56" rx="44" ry="20" fill="rgba(255,179,0,0.18)" stroke="#ffb300" stroke-width="1.2" stroke-dasharray="3,2" style="cursor:pointer"/>
    <text x="163" y="60" fill="#ffb300" font-size="8" font-family="Share Tech Mono">BITTER</text>
    <ellipse cx="108" cy="98" rx="32" ry="22" fill="rgba(168,85,247,0.15)" stroke="#a855f7" stroke-width="1" stroke-dasharray="3,2"/>
    <text x="84" y="102" fill="#a855f7" font-size="8" font-family="Share Tech Mono">SOUR</text>
    <ellipse cx="268" cy="98" rx="32" ry="22" fill="rgba(168,85,247,0.15)" stroke="#a855f7" stroke-width="1" stroke-dasharray="3,2"/>
    <text x="248" y="102" fill="#a855f7" font-size="8" font-family="Share Tech Mono">SOUR</text>
    <g id="zt-vallate" class="zoom-part" style="cursor:pointer">
      <circle cx="154" cy="64" r="7" fill="#062030" stroke="#ff4757" stroke-width="1.8"/>
      <circle cx="170" cy="57" r="7" fill="#062030" stroke="#ff4757" stroke-width="1.8"/>
      <circle cx="188" cy="54" r="7" fill="#062030" stroke="#ff4757" stroke-width="1.8"/>
      <circle cx="206" cy="57" r="7" fill="#062030" stroke="#ff4757" stroke-width="1.8"/>
      <circle cx="222" cy="64" r="7" fill="#062030" stroke="#ff4757" stroke-width="1.8"/>
    </g>
    <text x="148" y="22" fill="#ff4757" font-size="7" font-family="Share Tech Mono">CIRCUMVALLATE V-ROW</text>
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
    <g id="zt-foliate" class="zoom-part" style="cursor:pointer">
      <line x1="72" y1="128" x2="82" y2="118" stroke="#007a99" stroke-width="2"/>
      <line x1="72" y1="140" x2="82" y2="130" stroke="#007a99" stroke-width="2"/>
      <line x1="72" y1="152" x2="82" y2="142" stroke="#007a99" stroke-width="2"/>
      <line x1="304" y1="118" x2="294" y2="128" stroke="#007a99" stroke-width="2"/>
      <line x1="304" y1="130" x2="294" y2="140" stroke="#007a99" stroke-width="2"/>
      <line x1="304" y1="142" x2="294" y2="152" stroke="#007a99" stroke-width="2"/>
    </g>
    <text x="28" y="140" fill="#007a99" font-size="7" font-family="Share Tech Mono">FOLIATE</text>
    <line x1="188" y1="72" x2="188" y2="180" stroke="#0e3a58" stroke-width="2"/>
    <text x="158" y="125" fill="#00e5ff" font-size="7" font-family="Share Tech Mono">UMAMI/SWEET</text>
    <ellipse cx="188" cy="187" rx="18" ry="8" fill="#062030" stroke="#0e3a58" stroke-width="1"/>
    <text x="165" y="198" fill="#3a6a84" font-size="7" font-family="Share Tech Mono">EPIGLOTTIS</text>
  </svg>`;
}

// =================== UTILS ===================
function highlightStep(i) {
  document.querySelectorAll('.structure-item').forEach((el, idx) => el.classList.toggle('active', idx === i));
}
function escStr(s) {
  return String(s).replace(/'/g, "\\'").replace(/"/g, '&quot;');
}
function updateNeuralView() {
  if (currentView === 'neural') drawNeuralPath();
}

// =================== INIT ===================
window.addEventListener('load', () => {
  resizeCanvas();
  setTimeout(() => clickOrgan('eye', null), 500);
});
window.addEventListener('resize', resizeCanvas);