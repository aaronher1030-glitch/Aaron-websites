import type { Lesson, Subject, Topic } from "../types";

export const subject: Subject = {
  id: "gensci",
  name: "General Science",
  short: "Gen Science",
  grade: "Grade 11-12",
  blurb: "Earth, life, and matter — the big picture in one place.",
  sigil: "GS",
};

export const topics: Topic[] = [
  {
    id: "gs-earth",
    subjectId: "gensci",
    title: "Earth's Structure and Plate Tectonics",
    grade: 11,
    summary:
      "Look inside the planet and see how moving plates build mountains, trigger earthquakes, and feed volcanoes.",
  },
  {
    id: "gs-rocks",
    subjectId: "gensci",
    title: "Minerals, Rocks, and Earth Processes",
    grade: 11,
    summary:
      "Identify minerals, sort rocks into their three families, and follow the slow recycling of Earth's surface.",
  },
  {
    id: "gs-atmosphere",
    subjectId: "gensci",
    title: "Atmosphere, Weather, and Climate",
    grade: 11,
    summary:
      "Climb through the layers of air, unpack the greenhouse effect, and learn how typhoons form and move.",
  },
  {
    id: "gs-space",
    subjectId: "gensci",
    title: "Earth in the Solar System",
    grade: 11,
    summary:
      "Place Earth among the planets, then explain seasons, tides, moon phases, and eclipses with gravity and geometry.",
  },
  {
    id: "gs-cells",
    subjectId: "gensci",
    title: "Cells and Life Processes",
    grade: 11,
    summary:
      "Meet the basic unit of life, tour its organelles, and connect cell division, photosynthesis, and respiration.",
  },
  {
    id: "gs-genetics",
    subjectId: "gensci",
    title: "Heredity and Genetics",
    grade: 12,
    summary:
      "Follow instructions from DNA to traits, then use Punnett squares to predict what offspring will inherit.",
  },
  {
    id: "gs-evolution",
    subjectId: "gensci",
    title: "Evolution and Biodiversity",
    grade: 12,
    summary:
      "See how natural selection reshapes populations over time and how new species and rich ecosystems arise.",
  },
  {
    id: "gs-ecosystems",
    subjectId: "gensci",
    title: "Ecosystems and the Environment",
    grade: 12,
    summary:
      "Trace energy and matter through living communities and weigh the effects of human activity on them.",
  },
  {
    id: "gs-matter",
    subjectId: "gensci",
    title: "Matter, Atoms, and Chemical Reactions",
    grade: 12,
    summary:
      "Zoom in on particles and atoms, then explain bonding, balanced equations, and the main reaction types.",
  },
  {
    id: "gs-motion",
    subjectId: "gensci",
    title: "Motion, Forces, and Energy",
    grade: 12,
    summary:
      "Describe how things move, apply Newton's laws, and connect work, energy, electricity, and magnetism.",
  },
];

export const lessons: Lesson[] = [
  {
    id: "l-gs-earth-1",
    subjectId: "gensci",
    topicId: "gs-earth",
    title: "Inside the Earth: Layers and What They Do",
    minutes: 15,
    objectives: [
      "Describe the crust, mantle, outer core, and inner core by composition and state.",
      "Explain how temperature and pressure change with depth.",
      "Connect the liquid outer core to Earth's magnetic field.",
    ],
    keyPoints: [
      "The crust is a thin, rocky skin: about 5-10 km thick under the oceans and 30-70 km under continents.",
      "The mantle is hot rock that is mostly solid but creeps very slowly over millions of years.",
      "The outer core is liquid iron and nickel; its swirling motion generates Earth's magnetic field.",
      "The inner core is solid iron and nickel because enormous pressure keeps it from melting despite the heat.",
      "The lithosphere is the crust plus the cool top of the mantle, and it is broken into tectonic plates.",
      "The asthenosphere is the soft, partly melted layer just below, and plates slide slowly on top of it.",
    ],
    terms: [
      { term: "crust", def: "The thin, outermost rocky layer of Earth on which we live." },
      { term: "mantle", def: "The thick layer of hot rock between the crust and the core." },
      { term: "asthenosphere", def: "The soft, slowly flowing layer of the upper mantle that plates move over." },
    ],
    example: {
      prompt: "No drill has ever reached Earth's core. How do scientists know it has layers, and that the outer core is liquid?",
      steps: [
        "They study earthquake waves, which travel through Earth at speeds that depend on the material.",
        "P waves (push-pull) pass through solids and liquids, but S waves (side-to-side) cannot pass through liquids.",
        "Seismometers on the opposite side of Earth record a shadow zone where S waves never arrive, showing a liquid layer deep inside.",
        "They also compare Earth's overall density and meteorite composition to build a layered model.",
      ],
      answer:
        "The S-wave shadow zone proves there is a liquid layer, which we call the outer core, and density studies show it is iron and nickel.",
    },
    mistake:
      "Thinking the mantle is an ocean of liquid magma. It is mostly solid rock that flows only a few centimeters per year.",
  },
  {
    id: "l-gs-earth-2",
    subjectId: "gensci",
    topicId: "gs-earth",
    title: "Plates on the Move: Boundaries, Quakes, and Volcanoes",
    minutes: 18,
    objectives: [
      "Compare divergent, convergent, and transform plate boundaries.",
      "Explain why earthquakes and volcanoes cluster where they do.",
      "Relate trenches, ridges, and mountain belts to specific boundary types.",
    ],
    keyPoints: [
      "At a divergent boundary plates move apart, magma rises, and new crust forms, as at mid-ocean ridges.",
      "At an ocean-continent convergent boundary, the denser oceanic plate subducts, making a trench and a volcanic arc.",
      "When two continental plates collide, neither sinks easily, so the crust folds and thickens into mountain belts.",
      "At a transform boundary plates slide past each other, producing shallow but powerful earthquakes and no volcanoes.",
      "The Pacific Ring of Fire is a belt of trenches, volcanoes, and quakes around the Pacific plate.",
      "Earthquakes begin at a focus underground; the point on the surface above it is the epicenter.",
    ],
    terms: [
      { term: "subduction", def: "The sinking of a denser plate beneath another plate at a convergent boundary." },
      { term: "divergent boundary", def: "A boundary where two plates move apart and new crust forms." },
      { term: "transform boundary", def: "A boundary where two plates slide horizontally past each other." },
    ],
    example: {
      prompt: "The Philippines has many volcanoes and frequent earthquakes. How does plate tectonics explain this?",
      steps: [
        "The Philippines sits between the Philippine Sea plate and the Eurasian plate, with smaller plates nearby.",
        "Several boundaries are convergent, so oceanic crust subducts and melts in the mantle.",
        "The melted rock, called magma, rises and feeds volcanoes such as Mayon and Taal.",
        "Friction and sticking along these boundaries suddenly release as earthquakes.",
      ],
      answer:
        "The country lies on active convergent boundaries, so subduction produces magma for volcanoes and stress buildup for earthquakes.",
    },
    mistake:
      "Believing earthquakes and volcanoes strike at random. They strongly cluster along plate boundaries and hot spots.",
  },
  {
    id: "l-gs-rocks-1",
    subjectId: "gensci",
    topicId: "gs-rocks",
    title: "Minerals and the Three Rock Families",
    minutes: 15,
    objectives: [
      "Define a mineral and use its physical properties to identify one.",
      "Classify rocks as igneous, sedimentary, or metamorphic.",
      "Describe how the rock cycle recycles material.",
    ],
    keyPoints: [
      "A mineral is naturally occurring, inorganic, solid, has a definite chemical composition, and has a crystal structure.",
      "Useful mineral properties include hardness, luster, streak, cleavage, and color, though color alone is unreliable.",
      "Igneous rock forms when magma or lava cools: slow cooling underground makes large crystals, fast cooling makes fine or glassy rock.",
      "Sedimentary rock forms when sediments are compacted and cemented, and it is the main rock type that preserves fossils.",
      "Metamorphic rock forms when existing rock is changed by heat and pressure, often producing bands or foliation.",
      "The rock cycle links all three families through melting, cooling, weathering, deposition, and metamorphism.",
    ],
    terms: [
      { term: "mineral", def: "A naturally occurring, inorganic solid with a definite composition and crystal structure." },
      { term: "igneous rock", def: "Rock formed from cooled magma or lava." },
      { term: "sedimentary rock", def: "Rock formed from compacted and cemented sediments." },
    ],
    example: {
      prompt: "A rock sample shows large, interlocking crystals of several minerals and no layers. How would you classify it and why?",
      steps: [
        "Large interlocking crystals mean the molten material cooled slowly, so crystals had time to grow.",
        "Slow cooling happens deep underground, which points to intrusive igneous rock.",
        "No layers or fossils rules out sedimentary rock, and no foliation makes metamorphic rock unlikely.",
      ],
      answer:
        "It is an intrusive igneous rock, such as granite, because large crystals form during slow cooling beneath the surface.",
    },
    mistake:
      "Calling every crystalline rock metamorphic. Crystal size mainly records how fast an igneous melt cooled.",
  },
  {
    id: "l-gs-rocks-2",
    subjectId: "gensci",
    topicId: "gs-rocks",
    title: "Weathering, Erosion, and Deposition",
    minutes: 16,
    objectives: [
      "Distinguish weathering, erosion, and deposition.",
      "Compare mechanical and chemical weathering with examples.",
      "Trace how eroded material builds new landforms.",
    ],
    keyPoints: [
      "Weathering breaks rock down where it sits; erosion carries the pieces away; deposition drops them somewhere new.",
      "Mechanical weathering includes frost wedging, root wedging, exfoliation, and abrasion by wind, water, or ice.",
      "Chemical weathering includes dissolution, oxidation, and hydrolysis; acid rain dissolving limestone is a classic case.",
      "Water, wind, ice, and gravity are the main agents of erosion.",
      "Deposition builds deltas, sandbars, floodplains, dunes, and moraines when the transporting agent slows down.",
      "Soil forms from weathered rock mixed with decayed organic matter, and it takes a very long time to build.",
    ],
    terms: [
      { term: "weathering", def: "The breakdown of rock into smaller pieces or dissolved material in place." },
      { term: "erosion", def: "The transport of weathered material by water, wind, ice, or gravity." },
      { term: "deposition", def: "The dropping of transported sediment when the agent of erosion slows or stops." },
    ],
    example: {
      prompt: "A river carries muddy water and slows as it reaches the sea. What happens to the sediment, and what landform may form?",
      steps: [
        "Fast water can carry more sediment, so the river transports sand and mud downstream.",
        "When the river enters the calm sea, its speed drops and it can no longer carry the load.",
        "The sediment settles and deposition builds a fan-shaped delta over time.",
      ],
      answer:
        "The sediment is deposited at the river mouth, forming a delta such as those at the mouths of large rivers.",
    },
    mistake:
      "Saying water weathers a rock when you mean it carries the pieces away. Transport is erosion, not weathering.",
  },
  {
    id: "l-gs-atmosphere-1",
    subjectId: "gensci",
    topicId: "gs-atmosphere",
    title: "Layers of the Air and the Greenhouse Effect",
    minutes: 15,
    objectives: [
      "Name the atmospheric layers in order and give one feature of each.",
      "Explain how the greenhouse effect keeps Earth warm.",
      "Separate the natural greenhouse effect from human-enhanced warming.",
    ],
    keyPoints: [
      "The troposphere is the lowest layer, holds most of the air and water vapor, and is where weather happens.",
      "In the stratosphere, ozone absorbs ultraviolet light, so temperature rises with height.",
      "Meteors burn up in the mesosphere, the coldest layer, while auroras and the space station sit in the thermosphere.",
      "The exosphere fades into space and has almost no particles.",
      "Greenhouse gases such as CO2, water vapor, methane, and nitrous oxide absorb outgoing infrared radiation and re-emit it, warming the surface.",
      "Without the natural greenhouse effect, Earth's average surface temperature would be far below freezing.",
    ],
    terms: [
      { term: "troposphere", def: "The lowest atmospheric layer, where weather occurs and temperature falls with height." },
      { term: "stratosphere", def: "The layer above the troposphere that contains the ozone layer." },
      { term: "greenhouse gas", def: "A gas that absorbs and re-emits infrared radiation, warming the atmosphere." },
    ],
    example: {
      prompt: "Why is it often colder at the top of a tall mountain than at the beach, even though the mountain is closer to the Sun?",
      steps: [
        "Sunlight passes through the atmosphere and heats Earth's surface, not the air directly.",
        "The surface warms the air above it, so the troposphere is warmest near the ground.",
        "Air also expands and cools as it rises, so higher elevations stay colder.",
      ],
      answer:
        "The troposphere is heated from below by the ground, so temperature generally drops with altitude.",
    },
    mistake:
      "Treating the greenhouse effect as entirely harmful. It is natural and necessary; the concern is the extra warming from added gases.",
  },
  {
    id: "l-gs-atmosphere-2",
    subjectId: "gensci",
    topicId: "gs-atmosphere",
    title: "Weather, Climate, and Typhoons",
    minutes: 18,
    objectives: [
      "Distinguish weather from climate with examples.",
      "List the conditions needed for a typhoon to form.",
      "Describe the structure of a typhoon and the Philippine monsoon seasons.",
    ],
    keyPoints: [
      "Weather is the short-term state of the atmosphere; climate is the average pattern over about 30 years.",
      "Typhoons need warm ocean water above about 26.5 C, plenty of moisture, low wind shear, and the Coriolis effect.",
      "A typhoon has a calm eye, a violent eyewall with the strongest winds, and spiral rainbands.",
      "In the northern hemisphere typhoon winds spin counterclockwise around a low-pressure center.",
      "PAGASA classifies tropical cyclones by maximum wind speed, from tropical depression to super typhoon.",
      "The Philippines has a cool, dry northeast monsoon (amihan) from December to February and a warm, wet southwest monsoon (habagat) from June to October.",
    ],
    terms: [
      { term: "weather", def: "The short-term condition of temperature, humidity, wind, and rain in a place." },
      { term: "climate", def: "The long-term average and range of weather conditions in a region." },
      { term: "typhoon", def: "A mature tropical cyclone with strong rotating winds that forms over warm ocean water." },
    ],
    example: {
      prompt: "A weather report says the Philippines will have rains from the southwest monsoon this week. Is that weather or climate, and what drives it?",
      steps: [
        "A one-week rain forecast describes short-term conditions, so it is weather.",
        "The southwest monsoon, or habagat, carries warm, moist air from the ocean toward the country.",
        "The moist air rises, cools, and forms clouds and heavy rain, often enhanced when a typhoon is nearby.",
      ],
      answer:
        "It is weather; the habagat is a seasonal wind pattern that brings warm, moist air and frequent rain.",
    },
    mistake:
      "Thinking climate change means every single day gets hotter. It shifts long-term averages and makes some extremes more likely.",
  },
  {
    id: "l-gs-space-1",
    subjectId: "gensci",
    topicId: "gs-space",
    title: "The Solar System and Why We Have Seasons",
    minutes: 15,
    objectives: [
      "Compare terrestrial and Jovian planets.",
      "Describe the layout of the solar system.",
      "Explain seasons using axial tilt rather than distance.",
    ],
    keyPoints: [
      "The Sun holds about 99.8 percent of the solar system's mass, and gravity keeps the planets in orbit.",
      "The four inner planets, Mercury, Venus, Earth, and Mars, are small, rocky, and dense.",
      "The four outer planets, Jupiter, Saturn, Uranus, and Neptune, are large gas or ice giants with many moons and rings.",
      "The asteroid belt lies between Mars and Jupiter, while icy bodies populate the Kuiper belt beyond Neptune.",
      "Earth's axis is tilted about 23.5 degrees, so different hemispheres receive sunlight at different angles through the year.",
      "Seasons come from the tilt, not distance: Earth is actually closest to the Sun in January, during northern winter.",
    ],
    terms: [
      { term: "orbit", def: "The curved path an object takes around a more massive body due to gravity." },
      { term: "axis tilt", def: "The angle between a planet's rotation axis and a line perpendicular to its orbital plane." },
      { term: "perihelion", def: "The point in an orbit where the object is closest to the Sun." },
    ],
    example: {
      prompt: "Why is it summer in Australia in December, while it is winter in the Philippines?",
      steps: [
        "In December, Earth's tilted axis points the southern hemisphere toward the Sun.",
        "That hemisphere receives sunlight at a steeper angle and has longer days, so it warms more.",
        "The northern hemisphere is tilted away, so it receives less direct sunlight and has shorter days.",
      ],
      answer:
        "The southern hemisphere is tilted toward the Sun in December, so Australia has summer while the northern hemisphere has winter.",
    },
    mistake:
      "Saying summer happens because Earth is closer to the Sun. The tilt changes sunlight angle and day length far more than distance does.",
  },
  {
    id: "l-gs-space-2",
    subjectId: "gensci",
    topicId: "gs-space",
    title: "Tides, Eclipses, and the Moon",
    minutes: 16,
    objectives: [
      "Explain how the Moon and Sun cause tides.",
      "Distinguish solar and lunar eclipses and their conditions.",
      "Describe why moon phases are not caused by Earth's shadow.",
    ],
    keyPoints: [
      "The Moon's gravity pulls hardest on the ocean nearest it, creating a bulge, while the far side bulges too, giving two high tides.",
      "Most coasts have two high and two low tides each day as Earth rotates through the bulges.",
      "Spring tides, the largest range, occur at new and full moon when the Sun, Moon, and Earth line up.",
      "Neap tides, the smallest range, occur at first and last quarter when the Sun and Moon pull at right angles.",
      "A solar eclipse happens at new moon when the Moon's shadow falls on Earth; a lunar eclipse happens at full moon when the Moon enters Earth's shadow.",
      "The Moon's orbit is tilted about 5 degrees, so eclipses do not happen every month.",
    ],
    terms: [
      { term: "tide", def: "The regular rise and fall of sea level caused mainly by the Moon's gravity." },
      { term: "solar eclipse", def: "An eclipse in which the Moon blocks the Sun's light from reaching part of Earth." },
      { term: "umbra", def: "The darkest, central part of a shadow where light is completely blocked." },
    ],
    example: {
      prompt: "Why does the Moon rise about 50 minutes later each night instead of at the same time?",
      steps: [
        "Earth spins once in about 24 hours, which sets the daily rise and set of the Moon.",
        "Meanwhile the Moon moves eastward in its orbit, completing one orbit in about 29.5 days.",
        "That daily orbital motion shifts the Moon's position by roughly 13 degrees, so Earth must turn a little farther to face it.",
      ],
      answer:
        "The Moon's eastward orbital motion adds roughly 50 minutes to each daily cycle, so it rises later each night.",
    },
    mistake:
      "Believing eclipses happen every month. The Moon's tilted orbit usually carries it above or below Earth's shadow.",
  },
  {
    id: "l-gs-cells-1",
    subjectId: "gensci",
    topicId: "gs-cells",
    title: "Cell Theory and the Parts of a Cell",
    minutes: 15,
    objectives: [
      "State the three parts of the cell theory.",
      "Compare prokaryotic and eukaryotic cells.",
      "Match major organelles to their functions.",
    ],
    keyPoints: [
      "Cell theory says all living things are made of cells, the cell is the basic unit of life, and new cells come from existing cells.",
      "Prokaryotes, such as bacteria, have no membrane-bound nucleus and no organelles except ribosomes.",
      "Eukaryotes have a nucleus and membrane-bound organelles, and include plants, animals, fungi, and protists.",
      "The nucleus stores DNA and directs cell activities, while ribosomes build proteins.",
      "Mitochondria release energy as ATP, the endoplasmic reticulum transports materials, and the Golgi apparatus packages and ships proteins.",
      "Plant cells add a cell wall, chloroplasts for photosynthesis, and a large central vacuole for storage and support.",
    ],
    terms: [
      { term: "cell theory", def: "The principle that all organisms are made of cells, cells are the basic unit of life, and cells come from cells." },
      { term: "organelle", def: "A specialized structure inside a cell that performs a particular job." },
      { term: "ribosome", def: "The organelle that assembles proteins by following instructions from RNA." },
    ],
    example: {
      prompt: "A toxin stops ribosomes from working. What happens to the cell, and why?",
      steps: [
        "Ribosomes are the only place where the cell builds proteins.",
        "Proteins include enzymes, membrane channels, and structural fibers.",
        "Without new proteins, metabolism slows, membranes cannot be repaired, and the cell eventually dies.",
      ],
      answer:
        "The cell cannot make proteins, so essential reactions and structures fail and the cell dies.",
    },
    mistake:
      "Thinking plant cells have no mitochondria. Plant cells respire too and need mitochondria for ATP, especially at night.",
  },
  {
    id: "l-gs-cells-2",
    subjectId: "gensci",
    topicId: "gs-cells",
    title: "Cell Division, Photosynthesis, and Respiration",
    minutes: 18,
    objectives: [
      "Compare mitosis and meiosis in purpose and products.",
      "Summarize the photosynthesis equation and where it occurs.",
      "Relate photosynthesis and cellular respiration as a cycle.",
    ],
    keyPoints: [
      "Mitosis produces two genetically identical diploid cells for growth, repair, and asexual reproduction.",
      "Meiosis produces four genetically different haploid gametes and includes crossing over and two divisions.",
      "Photosynthesis uses light energy to convert CO2 and H2O into glucose and O2 inside chloroplasts.",
      "The light reactions occur in the thylakoid membranes, and the Calvin cycle fixes carbon in the stroma.",
      "Cellular respiration breaks down glucose with O2 to release ATP, CO2, and H2O, mainly in mitochondria.",
      "Anaerobic respiration, or fermentation, makes ATP without oxygen but produces far less energy.",
    ],
    terms: [
      { term: "mitosis", def: "Cell division that produces two identical diploid cells for growth and repair." },
      { term: "meiosis", def: "Cell division that produces four genetically varied haploid gametes." },
      { term: "photosynthesis", def: "The process by which plants use light to make glucose from CO2 and water." },
    ],
    example: {
      prompt: "Why does a plant need both chloroplasts and mitochondria to stay alive?",
      steps: [
        "Chloroplasts capture light and make glucose, storing energy in chemical bonds.",
        "Mitochondria break down that glucose to release ATP that powers cell work.",
        "Photosynthesis also needs ATP and raw materials supplied by the plant's own metabolism.",
      ],
      answer:
        "Chloroplasts produce glucose, and mitochondria release its energy as ATP; the plant needs both to make and use food.",
    },
    mistake:
      "Saying respiration always requires oxygen. Fermentation lets cells release some energy without oxygen.",
  },
  {
    id: "l-gs-genetics-1",
    subjectId: "gensci",
    topicId: "gs-genetics",
    title: "DNA, Genes, and How Traits Are Passed",
    minutes: 15,
    objectives: [
      "Describe the structure of DNA and the role of a gene.",
      "Distinguish genotype from phenotype.",
      "Explain dominant and recessive alleles.",
    ],
    keyPoints: [
      "DNA is a double helix of nucleotides, and the bases pair specifically: A with T, and C with G.",
      "A gene is a section of DNA that carries instructions for a protein or trait.",
      "Chromosomes are long DNA molecules wrapped around proteins; humans have 46 in most body cells.",
      "Genotype is the pair of alleles an organism carries, while phenotype is the trait you can observe.",
      "A dominant allele is expressed even when only one copy is present; a recessive allele shows only when both copies are recessive.",
      "Homozygous means two identical alleles, and heterozygous means two different alleles.",
    ],
    terms: [
      { term: "gene", def: "A segment of DNA that codes for a protein or controls a trait." },
      { term: "allele", def: "One of the alternative versions of a gene." },
      { term: "genotype", def: "The combination of alleles an organism carries for a trait." },
    ],
    example: {
      prompt: "Two heterozygous tall pea plants (Tt) are crossed. What fraction of offspring should be tall?",
      steps: [
        "Each parent can pass either T or t, giving four equally likely combinations: TT, Tt, Tt, tt.",
        "TT and Tt all contain at least one dominant T allele, so they show the tall phenotype.",
        "Only tt is short, so three of the four boxes are tall.",
      ],
      answer: "About 3/4, or 75 percent, of the offspring should be tall.",
    },
    mistake:
      "Thinking a dominant trait must be the most common in a population. Dominance controls expression, not how often an allele appears.",
  },
  {
    id: "l-gs-genetics-2",
    subjectId: "gensci",
    topicId: "gs-genetics",
    title: "Punnett Squares, Mutations, and Pedigrees",
    minutes: 18,
    objectives: [
      "Use a Punnett square to predict offspring ratios.",
      "Explain what mutations are and how they affect traits.",
      "Recognize non-Mendelian patterns such as codominance and sex-linked inheritance.",
    ],
    keyPoints: [
      "Set up a Punnett square by writing one parent's alleles across the top and the other's down the side, then combine them in each box.",
      "A Tt x Tt cross gives a 3:1 phenotype ratio and a 1:2:1 genotype ratio.",
      "A test cross with a recessive individual reveals whether a dominant-looking parent is homozygous or heterozygous.",
      "Incomplete dominance blends the traits, as when red and white snapdragons make pink flowers.",
      "Codominance shows both traits at once, as in AB blood type, and sex-linked genes sit mainly on the X chromosome.",
      "A mutation is a change in the DNA sequence caused by copying errors, radiation, or chemicals, and it may be harmful, neutral, or helpful.",
    ],
    terms: [
      { term: "Punnett square", def: "A grid used to predict the possible allele combinations of offspring." },
      { term: "mutation", def: "A change in the DNA sequence of a gene or chromosome." },
      { term: "codominance", def: "A pattern in which both alleles are fully expressed in the phenotype." },
    ],
    example: {
      prompt: "A brown-eyed parent with genotype Bb marries a blue-eyed parent with genotype bb. What percent of children should have blue eyes?",
      steps: [
        "Write B and b across the top for the Bb parent, and b and b down the side for the bb parent.",
        "The boxes give Bb, Bb, bb, and bb.",
        "Two of four boxes are bb, which is the only blue-eyed genotype.",
      ],
      answer: "About 50 percent of the children should have blue eyes.",
    },
    mistake:
      "Assuming every mutation is harmful. Many mutations are neutral, and some provide an advantage.",
  },
  {
    id: "l-gs-evolution-1",
    subjectId: "gensci",
    topicId: "gs-evolution",
    title: "Natural Selection and Evidence for Evolution",
    minutes: 16,
    objectives: [
      "Explain the steps of natural selection.",
      "Summarize several lines of evidence for evolution.",
      "Distinguish homologous from analogous structures.",
    ],
    keyPoints: [
      "Populations vary, produce more offspring than can survive, and pass inherited traits to the next generation.",
      "Individuals whose traits fit the environment best tend to survive and reproduce more, so those traits become more common.",
      "Fitness depends on the environment, so a trait that helps in one habitat may be useless in another.",
      "Evidence includes fossils, homologous structures, embryology, DNA similarities, and observed changes such as antibiotic resistance.",
      "Homologous structures share an origin but may differ in function, such as the forelimbs of humans, whales, and bats.",
      "Analogous structures share a function but not an origin, such as bird wings and insect wings.",
    ],
    terms: [
      { term: "natural selection", def: "The process by which inherited traits that improve survival and reproduction become more common." },
      { term: "adaptation", def: "An inherited trait that helps an organism survive and reproduce in its environment." },
      { term: "homologous structure", def: "A body part shared by related species because they inherited it from a common ancestor." },
    ],
    example: {
      prompt: "A patient takes antibiotics, but some bacteria survive and the infection returns. Did the bacteria learn to resist the drug? Explain.",
      steps: [
        "Random mutations already made a few bacteria resistant before treatment began.",
        "The antibiotic kills the non-resistant bacteria, leaving the resistant ones with less competition.",
        "The survivors reproduce, so the population becomes mostly resistant.",
      ],
      answer:
        "No, they did not learn. Natural selection favored bacteria that already carried resistance mutations.",
    },
    mistake:
      "Saying individual organisms adapt during their lifetime. Populations evolve over generations; individuals only vary.",
  },
  {
    id: "l-gs-evolution-2",
    subjectId: "gensci",
    topicId: "gs-evolution",
    title: "Speciation and Biodiversity",
    minutes: 15,
    objectives: [
      "Define species and describe how new species form.",
      "Compare allopatric and sympatric speciation.",
      "Explain why biodiversity matters and what threatens it.",
    ],
    keyPoints: [
      "Under the biological species concept, members of a species can interbreed and produce fertile offspring.",
      "Speciation usually begins when gene flow stops and separated populations accumulate different changes.",
      "Allopatric speciation involves a geographic barrier such as a mountain range, sea, or canyon.",
      "Sympatric speciation happens without a barrier, often through polyploidy in plants or strong behavioral differences.",
      "Reproductive isolation, such as different mating seasons or songs, keeps new species separate.",
      "Biodiversity includes genetic, species, and ecosystem diversity, and it supports food, medicine, and stable ecosystems.",
    ],
    terms: [
      { term: "speciation", def: "The formation of new and distinct species from an ancestral population." },
      { term: "reproductive isolation", def: "A condition in which populations can no longer interbreed to produce fertile offspring." },
      { term: "biodiversity", def: "The variety of genes, species, and ecosystems in an area." },
    ],
    example: {
      prompt: "Squirrel populations on opposite rims of the Grand Canyon look different and no longer interbreed. What kind of speciation occurred?",
      steps: [
        "The canyon formed a geographic barrier that separated the populations.",
        "Each group experienced different mutations, predators, and climates, so they diverged genetically.",
        "Over time they became reproductively isolated, completing speciation.",
      ],
      answer:
        "Allopatric speciation, because a geographic barrier separated the populations while they diverged.",
    },
    mistake:
      "Reading survival of the fittest as survival of the strongest. Fitness means fitting the environment well enough to reproduce.",
  },
  {
    id: "l-gs-ecosystems-1",
    subjectId: "gensci",
    topicId: "gs-ecosystems",
    title: "Ecosystems and Energy Flow",
    minutes: 15,
    objectives: [
      "Identify biotic and abiotic components of an ecosystem.",
      "Trace energy through trophic levels.",
      "Apply the 10 percent rule to a food chain.",
    ],
    keyPoints: [
      "An ecosystem includes all living organisms in an area plus the nonliving factors they interact with.",
      "Producers capture sunlight and make food, consumers eat other organisms, and decomposers break down dead matter.",
      "A food chain shows one path of energy, while a food web shows the many interconnected paths.",
      "Only about 10 percent of energy passes to the next trophic level; the rest is lost mostly as heat.",
      "Because of that loss, food chains rarely have more than four or five trophic levels.",
      "Matter such as carbon, nitrogen, and water cycles through ecosystems, but energy flows one way from the Sun.",
    ],
    terms: [
      { term: "ecosystem", def: "A community of organisms interacting with each other and with their nonliving environment." },
      { term: "producer", def: "An organism that makes its own food, usually through photosynthesis." },
      { term: "trophic level", def: "A feeding position in a food chain, such as producer or primary consumer." },
    ],
    example: {
      prompt: "Producers in a grassland store 10,000 kcal of energy. About how much reaches a tertiary consumer?",
      steps: [
        "Primary consumers receive about 10 percent, or 1,000 kcal.",
        "Secondary consumers receive about 10 percent of that, or 100 kcal.",
        "Tertiary consumers receive about 10 percent again, or 10 kcal.",
      ],
      answer: "About 10 kcal, roughly 0.1 percent of the original energy, reaches the tertiary consumer.",
    },
    mistake:
      "Saying energy cycles through an ecosystem. Matter cycles, but energy is lost as heat at every transfer.",
  },
  {
    id: "l-gs-ecosystems-2",
    subjectId: "gensci",
    topicId: "gs-ecosystems",
    title: "Human Impact and Conservation",
    minutes: 16,
    objectives: [
      "Describe major human impacts on ecosystems.",
      "Explain carrying capacity and overshoot.",
      "Propose practical conservation measures.",
    ],
    keyPoints: [
      "Growing populations increase demand for land, water, food, and energy, which pressures natural systems.",
      "Deforestation removes habitats, causes erosion, and releases stored carbon.",
      "Pollution, overfishing, and invasive species can reduce populations faster than they recover.",
      "Eutrophication happens when nutrient runoff feeds algal blooms, whose decay uses up oxygen and kills fish.",
      "Carrying capacity is the largest population an area can support sustainably; overshoot causes decline or damage.",
      "Conservation includes protected areas, reforestation, mangrove and coral restoration, waste reduction, and renewable energy.",
    ],
    terms: [
      { term: "carrying capacity", def: "The maximum population size an environment can support over the long term." },
      { term: "eutrophication", def: "Nutrient enrichment of water that causes algal blooms and low oxygen." },
      { term: "sustainability", def: "Using resources in a way that meets present needs without harming future generations." },
    ],
    example: {
      prompt: "Fertilizer from farms washes into a lake, and weeks later many fish are dead. Explain the sequence.",
      steps: [
        "Nitrogen and phosphorus in the runoff fertilize algae, causing a rapid bloom.",
        "The algae die, and decomposers break them down while consuming dissolved oxygen.",
        "Oxygen levels drop below what fish need, so they suffocate.",
      ],
      answer:
        "Nutrient runoff causes eutrophication: an algal bloom, then oxygen depletion from decomposition, then fish kills.",
    },
    mistake:
      "Believing an untouched ecosystem never changes. Disturbance such as fires and storms is a normal part of many ecosystems.",
  },
  {
    id: "l-gs-matter-1",
    subjectId: "gensci",
    topicId: "gs-matter",
    title: "States of Matter and Atomic Structure",
    minutes: 15,
    objectives: [
      "Compare solids, liquids, gases, and plasma using the particle model.",
      "Describe protons, neutrons, and electrons.",
      "Interpret atomic number and mass number.",
    ],
    keyPoints: [
      "In solids, particles are closely packed and vibrate in place; in liquids they are close but can slide past each other.",
      "Gas particles are far apart and move fast, so gases fill their container and are easy to compress.",
      "Plasma is a very hot state in which electrons are stripped from atoms, as in stars and lightning.",
      "Protons are positive and sit in the nucleus, neutrons are neutral and also in the nucleus, and electrons are negative and orbit outside.",
      "Atomic number equals the number of protons and identifies the element; mass number equals protons plus neutrons.",
      "Isotopes are atoms of the same element with different neutron numbers, and ions are atoms that have gained or lost electrons.",
    ],
    terms: [
      { term: "atom", def: "The smallest unit of an element that keeps that element's properties." },
      { term: "isotope", def: "An atom of an element with a different number of neutrons." },
      { term: "ion", def: "An atom or group of atoms that carries an electric charge after losing or gaining electrons." },
    ],
    example: {
      prompt: "An atom has 11 protons, 12 neutrons, and 11 electrons. Identify the element, its mass number, and its charge.",
      steps: [
        "Atomic number 11 means the element is sodium.",
        "Mass number is protons plus neutrons: 11 + 12 = 23.",
        "Protons equal electrons, so the positive and negative charges cancel.",
      ],
      answer: "It is a neutral sodium-23 atom, written as Na-23.",
    },
    mistake:
      "Confusing mass number with the atomic mass on the periodic table, which is a weighted average of an element's isotopes.",
  },
  {
    id: "l-gs-matter-2",
    subjectId: "gensci",
    topicId: "gs-matter",
    title: "Bonding and Types of Chemical Reactions",
    minutes: 18,
    objectives: [
      "Distinguish ionic, covalent, and metallic bonds.",
      "Balance a simple chemical equation.",
      "Classify common reaction types.",
    ],
    keyPoints: [
      "Ionic bonds form when a metal transfers electrons to a nonmetal, creating oppositely charged ions that attract.",
      "Covalent bonds form when nonmetals share electrons, producing molecules such as H2O and CO2.",
      "Metallic bonds involve a sea of delocalized electrons, which explains why metals conduct electricity.",
      "The law of conservation of mass means atoms are neither created nor destroyed, so equations must be balanced with coefficients.",
      "Reaction types include synthesis, decomposition, single replacement, double replacement, and combustion.",
      "Reaction rates rise with higher temperature, higher concentration, more surface area, and the presence of a catalyst.",
    ],
    terms: [
      { term: "ionic bond", def: "The attraction between oppositely charged ions formed by electron transfer." },
      { term: "covalent bond", def: "A bond formed when atoms share one or more pairs of electrons." },
      { term: "catalyst", def: "A substance that speeds up a reaction by lowering activation energy without being used up." },
    ],
    example: {
      prompt: "Balance CH4 + O2 -> CO2 + H2O and name the reaction type.",
      steps: [
        "Count carbon: one on each side, so CO2 needs no coefficient.",
        "Count hydrogen: four on the left, so put a 2 before H2O.",
        "Count oxygen: two in CO2 plus two in water makes four, so put a 2 before O2.",
      ],
      answer:
        "CH4 + 2O2 -> CO2 + 2H2O. It is a combustion reaction because a fuel burns in oxygen.",
    },
    mistake:
      "Balancing an equation by changing subscripts. Only coefficients may change, because subscripts define the substances.",
  },
  {
    id: "l-gs-motion-1",
    subjectId: "gensci",
    topicId: "gs-motion",
    title: "Motion and Newton's Laws",
    minutes: 16,
    objectives: [
      "Distinguish speed, velocity, and acceleration.",
      "State and apply Newton's three laws of motion.",
      "Solve simple problems using F = ma.",
    ],
    keyPoints: [
      "Distance is total path length, while displacement is a straight-line change in position with direction.",
      "Speed is distance divided by time; velocity is speed in a stated direction.",
      "Acceleration is the change in velocity divided by the time taken, so slowing down or turning counts as acceleration.",
      "Newton's first law says an object keeps its motion unless a net external force acts on it, a property called inertia.",
      "Newton's second law says net force equals mass times acceleration, F = ma.",
      "Newton's third law says every action has an equal and opposite reaction, and the two forces act on different objects.",
    ],
    terms: [
      { term: "inertia", def: "The tendency of an object to resist changes in its state of motion." },
      { term: "acceleration", def: "The rate at which velocity changes over time." },
      { term: "net force", def: "The single force that results from combining all forces acting on an object." },
    ],
    example: {
      prompt: "A net force of 20 N pushes a 5 kg cart on a frictionless track. What is its acceleration?",
      steps: [
        "Start with Newton's second law: F = ma.",
        "Rearrange for acceleration: a = F / m.",
        "Substitute the values: a = 20 N / 5 kg = 4 m/s^2.",
      ],
      answer: "The cart accelerates at 4 m/s^2 in the direction of the force.",
    },
    mistake:
      "Thinking a moving object needs a continuous force. Only a net force is needed to change motion, not to maintain it.",
  },
  {
    id: "l-gs-motion-2",
    subjectId: "gensci",
    topicId: "gs-motion",
    title: "Work, Energy, and Electromagnetism Basics",
    minutes: 18,
    objectives: [
      "Calculate work, power, and mechanical energy.",
      "Apply conservation of energy to simple situations.",
      "Relate current, voltage, resistance, and magnetism.",
    ],
    keyPoints: [
      "Work equals force times displacement in the direction of the force, and it is measured in joules.",
      "Power is work divided by time, measured in watts, where one watt equals one joule per second.",
      "Kinetic energy depends on mass and the square of speed: KE = 1/2 mv^2.",
      "Gravitational potential energy depends on mass, gravity, and height: PE = mgh.",
      "In a closed system, energy changes form but the total stays constant, though friction turns some into heat.",
      "Current is the flow of charge in amperes, voltage is the energy per charge in volts, and resistance is in ohms; Ohm's law says V = IR.",
      "Electric current creates a magnetic field, which is the basis of electromagnets, motors, and generators.",
    ],
    terms: [
      { term: "work", def: "The energy transferred when a force moves an object in the direction of the force." },
      { term: "kinetic energy", def: "The energy an object has because of its motion." },
      { term: "electromagnet", def: "A magnet made by passing electric current through a coil of wire." },
    ],
    example: {
      prompt: "A 2 kg book is lifted from the floor to a shelf 1.5 m high. Using g = 9.8 m/s^2, how much potential energy does it gain?",
      steps: [
        "Use the formula PE = mgh.",
        "Substitute: PE = 2 kg x 9.8 m/s^2 x 1.5 m.",
        "Multiply: 2 x 9.8 = 19.6, and 19.6 x 1.5 = 29.4.",
      ],
      answer: "The book gains about 29.4 J of gravitational potential energy.",
    },
    mistake:
      "Calling it work when you carry a bag horizontally. The force is upward while motion is horizontal, so the work done is zero.",
  },
];
