import type { Lesson, Subject, Topic } from "../types";

export const subject: Subject = {
  id: "chem",
  name: "Chemistry",
  short: "Chem",
  grade: "Grade 11-12",
  blurb: "Atoms, bonds, and reactions, without the hand-waving.",
  sigil: "CH",
};

export const topics: Topic[] = [
  {
    id: "ch-measurement",
    subjectId: "chem",
    title: "Matter, Measurement, and Significant Figures",
    grade: 11,
    summary:
      "Learn how chemists sort matter, report measurements in SI units, and keep significant figures honest in every calculation.",
  },
  {
    id: "ch-atoms",
    subjectId: "chem",
    title: "Atomic Structure and Electron Configuration",
    grade: 11,
    summary:
      "Follow the models that led to the modern atom, then read electron configurations using the quantum rules that govern them.",
  },
  {
    id: "ch-periodic",
    subjectId: "chem",
    title: "Periodic Table and Periodic Trends",
    grade: 11,
    summary:
      "See how the periodic table organizes the elements and why atomic size, ionization energy, and electronegativity change across it.",
  },
  {
    id: "ch-bonding",
    subjectId: "chem",
    title: "Chemical Bonding and Intermolecular Forces",
    grade: 11,
    summary:
      "Build ionic, covalent, and metallic bonds, draw Lewis structures, predict shapes with VSEPR, and explain why water beads up.",
  },
  {
    id: "ch-stoichiometry",
    subjectId: "chem",
    title: "Chemical Reactions and Stoichiometry",
    grade: 11,
    summary:
      "Balance equations and use the mole as a bridge between particles, mass, and moles in real reactions.",
  },
  {
    id: "ch-gases",
    subjectId: "chem",
    title: "Gases and the Gas Laws",
    grade: 12,
    summary:
      "Connect pressure, volume, temperature, and moles with the gas laws, and see how kinetic molecular theory explains their behavior.",
  },
  {
    id: "ch-solutions",
    subjectId: "chem",
    title: "Solutions and Concentration",
    grade: 12,
    summary:
      "Understand how solutes dissolve, express concentration in molarity and molality, and predict colligative effects.",
  },
  {
    id: "ch-acids",
    subjectId: "chem",
    title: "Acids, Bases, and pH",
    grade: 12,
    summary:
      "Define acids and bases three ways, compare strong and weak behavior, and calculate pH, pOH, and titration amounts.",
  },
  {
    id: "ch-thermo",
    subjectId: "chem",
    title: "Thermochemistry and Reaction Rates",
    grade: 12,
    summary:
      "Track energy with enthalpy and calorimetry, apply Hess's law, and explain reaction rates with collision theory.",
  },
  {
    id: "ch-organic",
    subjectId: "chem",
    title: "Introduction to Organic Chemistry",
    grade: 12,
    summary:
      "Meet the carbon family: name alkanes, alkenes, and alkynes, spot functional groups, and tell isomers apart.",
  },
];

export const lessons: Lesson[] = [
  {
    id: "l-ch-measurement-1",
    subjectId: "chem",
    topicId: "ch-measurement",
    title: "Classifying Matter and SI Units",
    minutes: 15,
    objectives: [
      "Sort samples of matter into pure substances and mixtures, then into elements and compounds.",
      "Tell physical and chemical changes apart using evidence from observations.",
      "Report measurements with the correct SI base unit and prefix.",
    ],
    keyPoints: [
      "Matter is anything with mass and volume. A pure substance has a fixed composition, while a mixture can vary.",
      "Elements cannot be broken down chemically. Compounds are elements joined chemically, and mixtures keep the properties of their parts.",
      "Homogeneous mixtures look the same throughout, like salt water. Heterogeneous mixtures show separate parts, like sand and water.",
      "Physical changes alter form or state without making a new substance. Chemical changes make new substances and often release heat, light, gas, or color.",
      "The SI base units you will use most are the kilogram, meter, second, kelvin, and mole. Prefixes such as milli-, centi-, and kilo- scale them by powers of ten.",
    ],
    terms: [
      {
        term: "Pure substance",
        def: "Matter with a fixed composition and uniform properties, either an element or a compound.",
      },
      {
        term: "Homogeneous mixture",
        def: "A mixture with the same composition throughout, also called a solution.",
      },
      {
        term: "Density",
        def: "Mass per unit volume, calculated as mass divided by volume.",
      },
    ],
    example: {
      prompt:
        "A 25.0 cm^3 sample of an unknown metal has a mass of 67.5 g. Is it likely aluminum (2.70 g/cm^3), zinc (7.14 g/cm^3), or lead (11.3 g/cm^3)?",
      steps: [
        "Write the density formula: density = mass / volume.",
        "Substitute the values: 67.5 g / 25.0 cm^3.",
        "Divide to get 2.70 g/cm^3, then compare with the given values.",
      ],
      answer: "The density is 2.70 g/cm^3, so the metal is most likely aluminum.",
    },
    mistake:
      "Do not call a mixture a compound just because it looks uniform. Salt water is a mixture, and you can separate it by evaporation.",
  },
  {
    id: "l-ch-measurement-2",
    subjectId: "chem",
    topicId: "ch-measurement",
    title: "Precision, Accuracy, and Significant Figures",
    minutes: 18,
    objectives: [
      "Distinguish accuracy from precision using repeated measurements.",
      "Count significant figures and round results correctly.",
      "Convert units with dimensional analysis so unwanted units cancel.",
    ],
    keyPoints: [
      "Accuracy means close to the true value. Precision means close to each other and reproducible. You can be precise without being accurate.",
      "Nonzero digits count. Zeros between nonzero digits count. Leading zeros never count. Trailing zeros after a decimal point count, but trailing zeros in a whole number without a decimal are ambiguous.",
      "For addition and subtraction, keep the fewest decimal places. For multiplication and division, keep the fewest significant figures.",
      "Conversion factors are exact ratios, so they do not limit significant figures. Multiply so that the unit you want to remove cancels.",
      "Carry extra digits through the work and round only at the end, then attach the correct unit.",
    ],
    terms: [
      {
        term: "Accuracy",
        def: "How close a measurement is to the accepted or true value.",
      },
      {
        term: "Precision",
        def: "How close repeated measurements are to each other.",
      },
      {
        term: "Significant figures",
        def: "The digits in a measurement that carry meaningful information about its precision.",
      },
    ],
    example: {
      prompt: "Convert 45.0 km/h to meters per second.",
      steps: [
        "Set up the conversion so kilometers cancel: 45.0 km/h x (1000 m / 1 km).",
        "Convert hours to seconds so hours cancel: x (1 h / 3600 s).",
        "Multiply and divide: 45.0 x 1000 / 3600 = 12.5 m/s.",
      ],
      answer: "12.5 m/s, reported to three significant figures.",
    },
    mistake:
      "Do not round at every step. Rounding early piles up error; keep extra digits and round once at the end.",
  },
  {
    id: "l-ch-atoms-1",
    subjectId: "chem",
    topicId: "ch-atoms",
    title: "From Dalton to the Quantum Atom",
    minutes: 15,
    objectives: [
      "Describe how atomic models changed from Dalton to the quantum model.",
      "Identify the charge, mass, and location of protons, neutrons, and electrons.",
      "Use atomic number, mass number, isotopes, and ions to count subatomic particles.",
    ],
    keyPoints: [
      "Dalton pictured atoms as solid indivisible spheres. Thomson proposed electrons embedded in a positive cloud. Rutherford's gold foil experiment revealed a small, dense, positive nucleus. Bohr added quantized orbits, and the quantum model replaced orbits with probability clouds called orbitals.",
      "Protons carry a +1 charge and sit in the nucleus. Neutrons have no charge and also sit in the nucleus. Electrons carry a -1 charge and occupy the space around the nucleus.",
      "Atomic number (Z) is the number of protons and defines the element. Mass number (A) is protons plus neutrons.",
      "Isotopes have the same number of protons but different numbers of neutrons. The atomic mass on the periodic table is a weighted average of isotope masses.",
      "Ions form when electrons are lost or gained. Losing electrons makes a positive cation, and gaining electrons makes a negative anion. The proton count never changes.",
    ],
    terms: [
      {
        term: "Isotope",
        def: "An atom of the same element with a different number of neutrons.",
      },
      {
        term: "Atomic number",
        def: "The number of protons in an atom, which identifies the element.",
      },
      {
        term: "Cation",
        def: "A positively charged ion formed by losing one or more electrons.",
      },
    ],
    example: {
      prompt: "An atom of chlorine-37 has how many protons, neutrons, and electrons?",
      steps: [
        "Chlorine's atomic number is 17, so it has 17 protons.",
        "Subtract the atomic number from the mass number: 37 - 17 = 20 neutrons.",
        "The atom is neutral, so electrons equal protons: 17 electrons.",
      ],
      answer: "17 protons, 20 neutrons, and 17 electrons.",
    },
    mistake:
      "Do not confuse mass number with the average atomic mass printed on the periodic table. Mass number is a count for one isotope; the table value is a weighted average.",
  },
  {
    id: "l-ch-atoms-2",
    subjectId: "chem",
    topicId: "ch-atoms",
    title: "Quantum Numbers and Electron Configuration",
    minutes: 20,
    objectives: [
      "Describe orbitals and the information carried by each quantum number.",
      "Apply the aufbau principle, the Pauli exclusion principle, and Hund's rule.",
      "Write electron configurations and identify valence electrons for main-group elements.",
    ],
    keyPoints: [
      "The principal quantum number n gives the energy level and approximate size. The angular momentum quantum number l gives the shape: s, p, d, and f correspond to l = 0, 1, 2, 3. The magnetic quantum number ml gives orbital orientation, and ms gives spin.",
      "An orbital holds at most two electrons with opposite spins. An s subshell has 1 orbital and holds 2 electrons, p has 3 and holds 6, d has 5 and holds 10, and f has 7 and holds 14.",
      "The aufbau principle fills the lowest-energy subshells first: 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p. Hund's rule says to put one electron in each equal-energy orbital before pairing.",
      "Configurations are written as 1s2 2s2 2p6 and so on. Noble gas shorthand replaces the inner core, as in [Ne] 3s1 for sodium.",
      "Valence electrons are the electrons in the outermost energy level. They determine the element's chemical behavior.",
    ],
    terms: [
      {
        term: "Orbital",
        def: "A region of space where an electron is most likely to be found, holding up to two electrons.",
      },
      {
        term: "Aufbau principle",
        def: "The rule that electrons fill the lowest-energy available subshell first.",
      },
      {
        term: "Hund's rule",
        def: "Within equal-energy orbitals, electrons occupy singly with parallel spins before pairing.",
      },
    ],
    example: {
      prompt: "Write the full electron configuration for chlorine (Z = 17) and give its number of valence electrons.",
      steps: [
        "Fill in order: 1s2 2s2 2p6 3s2 3p5, which uses 2 + 2 + 6 + 2 + 5 = 17 electrons.",
        "The highest energy level is n = 3, holding 2 + 5 = 7 electrons.",
      ],
      answer: "1s2 2s2 2p6 3s2 3p5, with 7 valence electrons.",
    },
    mistake:
      "Do not fill 3d before 4s. Follow the energy order, even though the configuration is usually written with 3d before 4p.",
  },
  {
    id: "l-ch-periodic-1",
    subjectId: "chem",
    topicId: "ch-periodic",
    title: "Reading the Periodic Table",
    minutes: 15,
    objectives: [
      "Explain the periodic law and how the table is organized.",
      "Locate periods, groups, and blocks, and relate group number to valence electrons.",
      "Classify elements as metals, nonmetals, or metalloids and recognize key families.",
    ],
    keyPoints: [
      "The periodic law states that element properties repeat periodically when elements are arranged by increasing atomic number.",
      "Periods are horizontal rows and correspond to energy levels. Groups are vertical columns and share the same number of valence electrons.",
      "For main-group elements, the group number tells the valence count: groups 1 and 2 have 1 and 2, while groups 13 through 18 have 3 through 8.",
      "Metals sit on the left and center, nonmetals on the upper right along with hydrogen, and metalloids hug the staircase: B, Si, Ge, As, Sb, and Te.",
      "Important families are the alkali metals in group 1, alkaline earth metals in group 2, halogens in group 17, and noble gases in group 18.",
    ],
    terms: [
      {
        term: "Group",
        def: "A vertical column of the periodic table whose members share valence electron patterns.",
      },
      {
        term: "Period",
        def: "A horizontal row of the periodic table corresponding to a principal energy level.",
      },
      {
        term: "Metalloid",
        def: "An element with properties between metals and nonmetals, found along the staircase.",
      },
    ],
    example: {
      prompt: "How many valence electrons does an element in group 16 have? Name two elements in that group.",
      steps: [
        "For main-group columns 13 to 18, subtract 10 from the group number: 16 - 10 = 6.",
        "Look down group 16 for members: oxygen and sulfur.",
      ],
      answer: "Six valence electrons, as in oxygen and sulfur.",
    },
    mistake:
      "Hydrogen sits above group 1 but is a nonmetal with one valence electron. Do not treat it as an alkali metal.",
  },
  {
    id: "l-ch-periodic-2",
    subjectId: "chem",
    topicId: "ch-periodic",
    title: "Periodic Trends",
    minutes: 18,
    objectives: [
      "Describe trends in atomic radius, ionization energy, electronegativity, and metallic character.",
      "Connect each trend to nuclear charge and shielding by inner electrons.",
      "Use trends to predict which of two elements is larger or more reactive.",
    ],
    keyPoints: [
      "Across a period from left to right, nuclear charge grows while electrons stay in the same shell. The pull gets stronger, so atomic radius decreases, ionization energy increases, electronegativity increases, and metallic character decreases.",
      "Down a group, new shells are added and inner electrons shield the outer ones. Radius increases, ionization energy decreases, electronegativity decreases, and metallic character increases.",
      "Ionization energy is the energy needed to remove an electron. Removing a second electron always costs more because the remaining ion holds its electrons more tightly.",
      "Electronegativity is the tendency of an atom to attract shared electrons. Fluorine is the highest at about 4.0.",
      "There are small anomalies. Aluminum has a lower first ionization energy than magnesium because aluminum's single 3p electron is easier to remove than a paired 3s electron.",
    ],
    terms: [
      {
        term: "Ionization energy",
        def: "The energy required to remove an electron from a gaseous atom or ion.",
      },
      {
        term: "Electronegativity",
        def: "A measure of how strongly an atom attracts shared electrons in a bond.",
      },
      {
        term: "Shielding",
        def: "The reduction in nuclear pull felt by outer electrons because inner electrons repel them.",
      },
    ],
    example: {
      prompt: "Rank sodium, magnesium, and potassium by atomic radius, largest first.",
      steps: [
        "Potassium is below sodium in group 1, so it has one more shell and is larger than sodium.",
        "Sodium and magnesium are in the same period. Radius decreases left to right, so sodium is larger than magnesium.",
      ],
      answer: "Potassium > sodium > magnesium.",
    },
    mistake:
      "A larger atom does not hold its outer electrons more tightly. Larger radius means lower ionization energy, because the outer electron is farther from the nucleus.",
  },
  {
    id: "l-ch-bonding-1",
    subjectId: "chem",
    topicId: "ch-bonding",
    title: "Ionic, Covalent, and Metallic Bonds",
    minutes: 18,
    objectives: [
      "Predict whether a pair of elements will form an ionic, covalent, or metallic bond.",
      "Draw Lewis structures for simple molecules and polyatomic ions.",
      "Relate bond type to melting point, conductivity, and malleability.",
    ],
    keyPoints: [
      "Ionic bonds form between metals and nonmetals. The metal transfers electrons to the nonmetal, and oppositely charged ions attract. Ionic solids have high melting points and conduct only when melted or dissolved.",
      "Covalent bonds form between nonmetals that share electrons. Unequal sharing gives a polar covalent bond, while equal sharing gives a nonpolar covalent bond.",
      "Metallic bonds consist of metal cations in a sea of delocalized electrons. This explains conductivity, malleability, and ductility.",
      "To draw a Lewis structure, count valence electrons, connect atoms with single bonds, complete octets, then form multiple bonds if the central atom is short.",
      "Electronegativity difference is a rough guide: near 0 is nonpolar covalent, roughly 0.4 to 1.7 is polar covalent, and above 1.7 is mostly ionic.",
    ],
    terms: [
      {
        term: "Ionic bond",
        def: "An electrostatic attraction between oppositely charged ions after electrons are transferred.",
      },
      {
        term: "Covalent bond",
        def: "A bond formed when two atoms share one or more pairs of electrons.",
      },
      {
        term: "Lattice energy",
        def: "The energy released when gaseous ions pack into a solid ionic crystal.",
      },
    ],
    example: {
      prompt: "Draw the Lewis structure of water, H2O.",
      steps: [
        "Count valence electrons: 2 from hydrogen + 6 from oxygen = 8.",
        "Place oxygen in the center and connect each hydrogen with a single bond, using 4 electrons.",
        "Add the remaining 4 electrons to oxygen as two lone pairs.",
      ],
      answer:
        "Oxygen sits in the middle with two single bonds and two lone pairs, giving each H a duet and O an octet.",
    },
    mistake:
      "Hydrogen follows the duet rule, not the octet rule. Never give H more than two electrons.",
  },
  {
    id: "l-ch-bonding-2",
    subjectId: "chem",
    topicId: "ch-bonding",
    title: "Shapes, Polarity, and Intermolecular Forces",
    minutes: 20,
    objectives: [
      "Predict molecular shape and bond angle using VSEPR theory.",
      "Decide whether a molecule is polar or nonpolar from its bonds and shape.",
      "Identify intermolecular forces and use them to compare boiling points.",
    ],
    keyPoints: [
      "VSEPR theory says electron pairs repel and spread as far apart as possible. Lone pairs repel more strongly than bonding pairs, so they squeeze bond angles smaller.",
      "Common shapes: two pairs give linear at 180 degrees; three pairs give trigonal planar at 120 degrees; four pairs give tetrahedral at 109.5 degrees. One lone pair gives trigonal pyramidal near 107 degrees, and two lone pairs give bent near 104.5 degrees.",
      "A molecule is polar when its polar bonds do not cancel. Symmetric shapes such as CO2, BF3, and CCl4 cancel out and are nonpolar even though their bonds are polar.",
      "Intermolecular forces from weakest to strongest are London dispersion, dipole-dipole, and hydrogen bonding. Hydrogen bonding occurs when H is bonded directly to N, O, or F.",
      "Stronger intermolecular forces mean higher boiling point, higher surface tension, and higher viscosity.",
    ],
    terms: [
      {
        term: "VSEPR theory",
        def: "A model that predicts molecular shape from the repulsion between electron pairs around a central atom.",
      },
      {
        term: "Dipole",
        def: "A separation of charge in a molecule caused by unequal sharing of electrons.",
      },
      {
        term: "Hydrogen bond",
        def: "A strong dipole attraction between H bonded to N, O, or F and a lone pair on a nearby N, O, or F.",
      },
    ],
    example: {
      prompt: "Explain why water boils at 100 degrees C while hydrogen sulfide, H2S, boils at about -60 degrees C.",
      steps: [
        "Both molecules are bent, so both are polar and have dipole-dipole forces.",
        "Oxygen is more electronegative than sulfur, so the O-H bond is strongly polar and water forms hydrogen bonds.",
        "Hydrogen bonds are much stronger than the dipole-dipole forces available to H2S.",
      ],
      answer:
        "Water's hydrogen bonds are stronger, so more energy is needed to separate its molecules and its boiling point is much higher.",
    },
    mistake:
      "Polar bonds do not always make a polar molecule. Carbon dioxide has two polar C=O bonds, but the linear shape cancels them.",
  },
  {
    id: "l-ch-stoichiometry-1",
    subjectId: "chem",
    topicId: "ch-stoichiometry",
    title: "Balancing Equations and the Mole",
    minutes: 18,
    objectives: [
      "Balance chemical equations by adjusting coefficients only.",
      "Convert between mass, moles, and number of particles.",
      "Calculate molar mass from atomic masses.",
    ],
    keyPoints: [
      "The law of conservation of mass requires the same number and kind of atoms on both sides of an equation. Change coefficients, never subscripts.",
      "One mole contains 6.022 x 10^23 particles, a value called Avogadro's number.",
      "Molar mass is the mass in grams of one mole of a substance, found by adding the atomic masses in its formula.",
      "The mole is the bridge in calculations: mass divides by molar mass to give moles, and moles multiply by Avogadro's number to give particles.",
      "Always check that the equation is balanced and include state symbols such as (s), (l), (g), and (aq) when they are known.",
    ],
    terms: [
      {
        term: "Mole",
        def: "The amount of substance containing 6.022 x 10^23 representative particles.",
      },
      {
        term: "Molar mass",
        def: "The mass in grams of one mole of a substance, in g/mol.",
      },
      {
        term: "Avogadro's number",
        def: "6.022 x 10^23, the number of particles in one mole.",
      },
    ],
    example: {
      prompt: "How many water molecules are in 36.0 g of H2O?",
      steps: [
        "Calculate molar mass: 2(1.01) + 16.00 = 18.02 g/mol.",
        "Convert mass to moles: 36.0 g / 18.02 g/mol = 2.00 mol.",
        "Multiply by Avogadro's number: 2.00 x 6.022 x 10^23 = 1.20 x 10^24.",
      ],
      answer: "About 1.20 x 10^24 water molecules.",
    },
    mistake:
      "Never balance an equation by changing subscripts. H2O is water; changing it to H2O2 gives hydrogen peroxide, a different substance.",
  },
  {
    id: "l-ch-stoichiometry-2",
    subjectId: "chem",
    topicId: "ch-stoichiometry",
    title: "Limiting Reagents and Percent Yield",
    minutes: 20,
    objectives: [
      "Use mole ratios from a balanced equation to predict product amounts.",
      "Identify the limiting reagent and the excess reagent.",
      "Calculate theoretical yield, actual yield, and percent yield.",
    ],
    keyPoints: [
      "Mole ratios come from the coefficients of the balanced equation and convert moles of one substance to moles of another.",
      "The limiting reagent is used up first and caps how much product can form. The excess reagent remains afterward.",
      "A reliable method is to convert each reactant to moles of product, then choose the smallest result. That reactant is limiting.",
      "Theoretical yield is the maximum product calculated from the limiting reagent. Actual yield is what you measure in the lab.",
      "Percent yield equals actual yield divided by theoretical yield, times 100. A result above 100 percent usually means the product is wet or impure.",
    ],
    terms: [
      {
        term: "Limiting reagent",
        def: "The reactant that is completely consumed first and limits the amount of product formed.",
      },
      {
        term: "Theoretical yield",
        def: "The maximum mass of product predicted by stoichiometry from the limiting reagent.",
      },
      {
        term: "Percent yield",
        def: "Actual yield divided by theoretical yield, multiplied by 100.",
      },
    ],
    example: {
      prompt:
        "For 2H2 + O2 -> 2H2O, you start with 4.0 mol H2 and 3.0 mol O2. What is the limiting reagent, and how many moles of water form?",
      steps: [
        "From H2: 4.0 mol H2 x (2 mol H2O / 2 mol H2) = 4.0 mol H2O.",
        "From O2: 3.0 mol O2 x (2 mol H2O / 1 mol O2) = 6.0 mol H2O.",
        "The smaller amount comes from H2, so H2 is limiting and 4.0 mol of water forms.",
      ],
      answer: "H2 is limiting, and 4.0 mol of H2O is produced.",
    },
    mistake:
      "Do not compare reactant masses directly. Convert each to moles first, because different substances have different molar masses.",
  },
  {
    id: "l-ch-gases-1",
    subjectId: "chem",
    topicId: "ch-gases",
    title: "Kinetic Molecular Theory and the Simple Gas Laws",
    minutes: 18,
    objectives: [
      "State the assumptions of kinetic molecular theory and explain gas pressure.",
      "Apply Boyle's, Charles's, and Gay-Lussac's laws.",
      "Use the combined gas law when pressure, volume, and temperature all change.",
    ],
    keyPoints: [
      "Kinetic molecular theory assumes gas particles move randomly and constantly, are tiny compared with the space between them, do not attract each other much, and collide elastically. Average kinetic energy depends only on kelvin temperature.",
      "Gas pressure comes from particles colliding with the walls of the container. More collisions or harder collisions mean more pressure.",
      "Boyle's law: at constant temperature, pressure and volume are inversely proportional, so P1V1 = P2V2.",
      "Charles's law: at constant pressure, volume and kelvin temperature are directly proportional, so V1/T1 = V2/T2.",
      "Gay-Lussac's law: at constant volume, pressure and kelvin temperature are directly proportional. The combined gas law puts all three together: P1V1/T1 = P2V2/T2.",
    ],
    terms: [
      {
        term: "Pressure",
        def: "Force exerted per unit area, caused by gas particles striking a surface.",
      },
      {
        term: "Boyle's law",
        def: "At constant temperature, the volume of a fixed amount of gas is inversely proportional to its pressure.",
      },
      {
        term: "Absolute zero",
        def: "0 K, or -273.15 degrees C, the temperature at which particle motion is minimal.",
      },
    ],
    example: {
      prompt:
        "A gas occupies 2.0 L at 300 K. It is heated to 450 K at constant pressure. What is the new volume?",
      steps: [
        "Temperatures are already in kelvin, so use Charles's law: V2 = V1 x T2 / T1.",
        "Substitute: V2 = 2.0 L x 450 K / 300 K.",
        "Calculate: 2.0 x 1.5 = 3.0 L.",
      ],
      answer: "The new volume is 3.0 L.",
    },
    mistake:
      "Always convert to kelvin before using a gas law. Plugging in 27 degrees C instead of 300 K gives nonsense.",
  },
  {
    id: "l-ch-gases-2",
    subjectId: "chem",
    topicId: "ch-gases",
    title: "The Ideal Gas Law and Partial Pressures",
    minutes: 18,
    objectives: [
      "Solve problems with the ideal gas law, PV = nRT.",
      "Use molar volume at STP and interpret gas density.",
      "Apply Dalton's law of partial pressures to gas mixtures.",
    ],
    keyPoints: [
      "The ideal gas law is PV = nRT, where R = 0.0821 L atm/(mol K) when pressure is in atm and volume in liters.",
      "At STP, 0 degrees C and 1 atm, one mole of an ideal gas occupies 22.4 L.",
      "Dalton's law says the total pressure of a gas mixture is the sum of the partial pressures of each gas.",
      "Partial pressure equals mole fraction times total pressure, because each gas behaves independently.",
      "Real gases deviate from ideal behavior at high pressure and low temperature, where particle volume and attractions matter.",
    ],
    terms: [
      {
        term: "Ideal gas",
        def: "A model gas whose particles have no volume and no attractions, following PV = nRT exactly.",
      },
      {
        term: "Partial pressure",
        def: "The pressure a single gas in a mixture would exert if it occupied the container alone.",
      },
      {
        term: "Mole fraction",
        def: "The number of moles of one component divided by the total number of moles in the mixture.",
      },
    ],
    example: {
      prompt: "What is the pressure of 0.50 mol of an ideal gas at 300 K in a 10.0 L container?",
      steps: [
        "Rearrange PV = nRT to P = nRT / V.",
        "Substitute with R = 0.0821 L atm/(mol K): P = (0.50)(0.0821)(300) / 10.0.",
        "Multiply and divide: 12.315 / 10.0 = 1.23 atm.",
      ],
      answer: "The pressure is about 1.23 atm.",
    },
    mistake:
      "Match the units of R to the units in the problem. Using 8.314 J/(mol K) with liters and atm gives the wrong answer.",
  },
  {
    id: "l-ch-solutions-1",
    subjectId: "chem",
    topicId: "ch-solutions",
    title: "Dissolving and Concentration",
    minutes: 18,
    objectives: [
      "Explain solubility using the like-dissolves-like rule.",
      "Calculate molarity from moles of solute and liters of solution.",
      "Perform dilution calculations with M1V1 = M2V2.",
    ],
    keyPoints: [
      "Like dissolves like. Polar solvents dissolve ionic and polar solutes, while nonpolar solvents dissolve nonpolar solutes.",
      "Solubility is the maximum amount of solute that dissolves at a given temperature. A saturated solution holds that maximum, an unsaturated solution can dissolve more, and a supersaturated solution holds more than expected.",
      "Molarity is moles of solute divided by liters of solution. The volume is the final solution volume, not the volume of solvent added.",
      "Dilution adds solvent without changing the moles of solute, so M1V1 = M2V2.",
      "Electrolytes dissociate into ions in water and conduct electricity, while nonelectrolytes dissolve as neutral molecules.",
    ],
    terms: [
      {
        term: "Solute",
        def: "The substance that is dissolved in a solution.",
      },
      {
        term: "Molarity",
        def: "Moles of solute per liter of solution, abbreviated M.",
      },
      {
        term: "Dilution",
        def: "Adding solvent to a solution to lower its concentration without changing the amount of solute.",
      },
    ],
    example: {
      prompt: "You dilute 25.0 mL of 2.00 M HCl to a final volume of 100.0 mL. What is the new concentration?",
      steps: [
        "Use M1V1 = M2V2 and solve for M2: M2 = M1V1 / V2.",
        "Substitute: M2 = (2.00 M)(25.0 mL) / 100.0 mL.",
        "Calculate: 50.0 / 100.0 = 0.500 M.",
      ],
      answer: "The diluted concentration is 0.500 M.",
    },
    mistake:
      "Molarity uses liters of solution, not liters of solvent. Adding 1 L of water to 1 mol of solute does not always give 1 M.",
  },
  {
    id: "l-ch-solutions-2",
    subjectId: "chem",
    topicId: "ch-solutions",
    title: "Molality and Colligative Properties",
    minutes: 18,
    objectives: [
      "Calculate molality from moles of solute and kilograms of solvent.",
      "Explain the four colligative properties in terms of solute particles.",
      "Predict how the van't Hoff factor changes boiling point and freezing point effects.",
    ],
    keyPoints: [
      "Molality is moles of solute divided by kilograms of solvent. Because it uses mass, molality does not change with temperature.",
      "Colligative properties depend on the number of dissolved particles, not on what the particles are. They include vapor pressure lowering, boiling point elevation, freezing point depression, and osmotic pressure.",
      "Boiling point elevation uses delta Tb = Kb x m x i, and freezing point depression uses delta Tf = Kf x m x i.",
      "The van't Hoff factor i counts the particles a formula unit produces. Glucose has i = 1, NaCl has i = 2, and CaCl2 has i = 3.",
      "Colligative effects explain why salt melts ice, why antifreeze protects engines, and why salted water boils above 100 degrees C.",
    ],
    terms: [
      {
        term: "Molality",
        def: "Moles of solute per kilogram of solvent, abbreviated m.",
      },
      {
        term: "Colligative property",
        def: "A physical property of a solution that depends on the number of solute particles, not their identity.",
      },
      {
        term: "van't Hoff factor",
        def: "The number of particles one formula unit of solute produces in solution.",
      },
    ],
    example: {
      prompt:
        "What is the freezing point of a solution made from 0.50 mol NaCl in 1.00 kg of water? Kf for water is 1.86 degrees C/m.",
      steps: [
        "Find molality: 0.50 mol / 1.00 kg = 0.50 m.",
        "NaCl gives two ions, so i = 2. Use delta Tf = Kf x m x i.",
        "Calculate: 1.86 x 0.50 x 2 = 1.86 degrees C of depression.",
      ],
      answer: "The solution freezes at about -1.86 degrees C.",
    },
    mistake:
      "Molality uses kilograms of solvent, not kilograms of solution. The difference matters in concentrated solutions.",
  },
  {
    id: "l-ch-acids-1",
    subjectId: "chem",
    topicId: "ch-acids",
    title: "Three Ways to Define Acids and Bases",
    minutes: 18,
    objectives: [
      "Compare the Arrhenius, Bronsted-Lowry, and Lewis definitions.",
      "Identify conjugate acid-base pairs in a reaction.",
      "Distinguish strong from weak acids and bases.",
    ],
    keyPoints: [
      "Arrhenius acids produce H+ in water, and Arrhenius bases produce OH- in water. This works well for simple aqueous reactions.",
      "Bronsted-Lowry acids are proton donors, and bases are proton acceptors. Every acid has a conjugate base, and every base has a conjugate acid, differing by one H+.",
      "The Lewis definition is the broadest: an acid accepts an electron pair, and a base donates one. It covers reactions with no protons at all.",
      "Strong acids and bases ionize completely in water. Weak ones ionize only partly and set up an equilibrium.",
      "The common strong acids are HCl, HBr, HI, HNO3, H2SO4, and HClO4. Amphoteric substances such as water can act as either an acid or a base.",
    ],
    terms: [
      {
        term: "Conjugate base",
        def: "What remains of an acid after it donates a proton.",
      },
      {
        term: "Strong acid",
        def: "An acid that ionizes completely in water.",
      },
      {
        term: "Amphoteric",
        def: "A substance that can act as either an acid or a base.",
      },
    ],
    example: {
      prompt:
        "In NH3 + H2O <-> NH4+ + OH-, identify the acid, the base, and the conjugate pairs.",
      steps: [
        "Water donates a proton to ammonia, so H2O is the acid and NH3 is the base.",
        "After donating, H2O becomes OH-, so OH- is the conjugate base of water.",
        "After accepting, NH3 becomes NH4+, so NH4+ is the conjugate acid of ammonia.",
      ],
      answer:
        "H2O is the acid, NH3 is the base, and the pairs are H2O/OH- and NH3/NH4+.",
    },
    mistake:
      "Strong and concentrated are not the same. Strength is how completely a substance ionizes; concentration is how much is dissolved.",
  },
  {
    id: "l-ch-acids-2",
    subjectId: "chem",
    topicId: "ch-acids",
    title: "pH, pOH, and Titrations",
    minutes: 20,
    objectives: [
      "Convert between hydrogen ion concentration, hydroxide ion concentration, pH, and pOH.",
      "Classify solutions as acidic, basic, or neutral.",
      "Solve titration problems at the equivalence point.",
    ],
    keyPoints: [
      "pH = -log[H+], and pOH = -log[OH-]. At 25 degrees C, pH + pOH = 14.",
      "Kw = [H+][OH-] = 1.0 x 10^-14 at 25 degrees C. Neutral water has 1.0 x 10^-7 M of each ion.",
      "Acidic solutions have pH below 7, neutral solutions have pH 7, and basic solutions have pH above 7. Each pH unit is a factor of 10 in hydrogen ion concentration.",
      "For a strong monoprotic acid, [H+] equals the acid concentration. For a strong base such as NaOH, [OH-] equals the base concentration.",
      "At the equivalence point in a titration, acid and base have reacted in their mole ratio. Use M_a V_a / n_a = M_b V_b / n_b, where n is the number of H+ or OH- per formula unit.",
    ],
    terms: [
      {
        term: "pH",
        def: "The negative base-10 logarithm of the hydrogen ion concentration.",
      },
      {
        term: "Titration",
        def: "A procedure that adds a solution of known concentration to find the concentration of another solution.",
      },
      {
        term: "Equivalence point",
        def: "The point in a titration where acid and base have completely reacted in their stoichiometric ratio.",
      },
    ],
    example: {
      prompt: "What are the pH and pOH of a 0.010 M HCl solution at 25 degrees C?",
      steps: [
        "HCl is a strong monoprotic acid, so [H+] = 0.010 M.",
        "pH = -log(0.010) = 2.00.",
        "pOH = 14.00 - 2.00 = 12.00.",
      ],
      answer: "pH = 2.00 and pOH = 12.00.",
    },
    mistake:
      "pH is logarithmic. A solution at pH 3 is 100 times more acidic than one at pH 5, not 2 times.",
  },
  {
    id: "l-ch-thermo-1",
    subjectId: "chem",
    topicId: "ch-thermo",
    title: "Enthalpy, Calorimetry, and Hess's Law",
    minutes: 20,
    objectives: [
      "Interpret the sign and size of an enthalpy change.",
      "Calculate heat transfer with q = mc(delta T).",
      "Combine reactions using Hess's law to find an unknown enthalpy change.",
    ],
    keyPoints: [
      "Enthalpy H tracks heat content at constant pressure. A negative delta H means the reaction releases heat and is exothermic. A positive delta H means it absorbs heat and is endothermic.",
      "Calorimetry measures heat exchanged with surroundings using q = mc(delta T). For water, c = 4.18 J/(g degrees C).",
      "In a simple calorimeter, heat lost by the reaction equals heat gained by the solution, so q_reaction = -q_solution.",
      "Hess's law says the total enthalpy change depends only on the initial and final states, not the path. Add reactions and add their delta H values.",
      "When you reverse a reaction, change the sign of delta H. When you multiply a reaction by a factor, multiply delta H by the same factor.",
    ],
    terms: [
      {
        term: "Enthalpy",
        def: "The heat content of a system at constant pressure, measured in kJ.",
      },
      {
        term: "Exothermic",
        def: "A reaction that releases heat to the surroundings, giving a negative delta H.",
      },
      {
        term: "Hess's law",
        def: "The total enthalpy change of a reaction is the same no matter what pathway is taken.",
      },
    ],
    example: {
      prompt:
        "Given A + B -> C with delta H = -100 kJ and C -> D with delta H = +50 kJ, find delta H for A + B -> D.",
      steps: [
        "Add the two equations. C appears on both sides and cancels, leaving A + B -> D.",
        "Add the enthalpy changes: -100 kJ + 50 kJ.",
      ],
      answer: "delta H = -50 kJ, so the overall reaction is exothermic.",
    },
    mistake:
      "If you reverse an equation, flip the sign of delta H. If you double the coefficients, double delta H as well.",
  },
  {
    id: "l-ch-thermo-2",
    subjectId: "chem",
    topicId: "ch-thermo",
    title: "Collision Theory and Reaction Rates",
    minutes: 15,
    objectives: [
      "Explain reaction rate with collision theory.",
      "Predict how concentration, surface area, temperature, and catalysts affect rate.",
      "Distinguish a catalyst from a reactant and explain what it does to activation energy.",
    ],
    keyPoints: [
      "Collision theory says particles must collide with at least the activation energy and with the correct orientation for a reaction to occur.",
      "Higher concentration means more particles in the same space, so collisions are more frequent and the rate rises.",
      "More surface area exposes more particles to collisions, which is why powdered solids react faster than large chunks.",
      "Higher temperature raises both the collision frequency and the fraction of collisions with enough energy, so rate increases sharply.",
      "A catalyst lowers activation energy by providing an alternate pathway. It is not consumed and does not change the enthalpy change or the final equilibrium position.",
    ],
    terms: [
      {
        term: "Activation energy",
        def: "The minimum energy colliding particles need for a reaction to occur.",
      },
      {
        term: "Catalyst",
        def: "A substance that speeds up a reaction by lowering activation energy without being used up.",
      },
      {
        term: "Reaction rate",
        def: "The change in concentration of a reactant or product per unit time.",
      },
    ],
    example: {
      prompt:
        "Why does powdered calcium carbonate react faster with hydrochloric acid than a single marble chip of the same mass?",
      steps: [
        "Powder has much more exposed surface area than a chip.",
        "More exposed surface means more collisions between acid particles and carbonate particles per second.",
        "More collisions per second mean a faster rate, even though the total mass and the reaction are the same.",
      ],
      answer:
        "The powder has greater surface area, so acid particles collide with it more often and the reaction proceeds faster.",
    },
    mistake:
      "A catalyst does not change delta H or how much product forms. It only lowers the barrier so the reaction reaches the same endpoint faster.",
  },
  {
    id: "l-ch-organic-1",
    subjectId: "chem",
    topicId: "ch-organic",
    title: "Hydrocarbons: Alkanes, Alkenes, and Alkynes",
    minutes: 18,
    objectives: [
      "Classify hydrocarbons as alkanes, alkenes, or alkynes.",
      "Name simple straight-chain hydrocarbons from their structures.",
      "Recognize structural isomers and compare their physical properties.",
    ],
    keyPoints: [
      "Hydrocarbons contain only carbon and hydrogen. Carbon forms four bonds, so it can build chains, branches, and rings.",
      "Alkanes have only single bonds and follow CnH2n+2. They are saturated because each carbon holds as many hydrogens as possible.",
      "Alkenes contain at least one C=C double bond and follow CnH2n. Alkynes contain at least one carbon-carbon triple bond and follow CnH2n-2.",
      "Name hydrocarbons with a prefix for the carbon count and a suffix for the bond type: meth, eth, prop, but, pent, hex, then -ane, -ene, or -yne.",
      "Structural isomers share a molecular formula but differ in how atoms are connected, as with butane and 2-methylpropane, both C4H10. Branching usually lowers the boiling point.",
    ],
    terms: [
      {
        term: "Hydrocarbon",
        def: "A compound containing only carbon and hydrogen atoms.",
      },
      {
        term: "Structural isomer",
        def: "A compound with the same molecular formula but a different arrangement of atoms.",
      },
      {
        term: "Unsaturated",
        def: "Describing a hydrocarbon with one or more double or triple carbon bonds.",
      },
    ],
    example: {
      prompt: "Name CH3-CH2-CH2-CH3 and give one structural isomer with the same formula.",
      steps: [
        "Count the carbon chain: four carbons, so the prefix is but-.",
        "There are only single bonds, so the suffix is -ane, giving butane.",
        "Rearrange the same four carbons into a branched shape: 2-methylpropane.",
      ],
      answer: "The straight chain is butane, and its isomer is 2-methylpropane.",
    },
    mistake:
      "C2H4 is ethene, an alkene, not ethane. Count the double bond before choosing the suffix.",
  },
  {
    id: "l-ch-organic-2",
    subjectId: "chem",
    topicId: "ch-organic",
    title: "Functional Groups and Reaction Types",
    minutes: 18,
    objectives: [
      "Identify common functional groups from a structure or a formula.",
      "Distinguish addition reactions from substitution reactions.",
      "Describe esterification and the properties functional groups add.",
    ],
    keyPoints: [
      "An alcohol contains -OH, an aldehyde has a carbonyl C=O at the end of a chain, and a ketone has C=O inside the chain.",
      "A carboxylic acid contains -COOH, an ester contains -COO- with two carbon groups attached, and an amine contains -NH2.",
      "Functional groups control physical properties. Alcohols and carboxylic acids hydrogen bond and have higher boiling points than similar-sized alkanes or ethers.",
      "Addition reactions add atoms across a double or triple bond, as when ethene plus H2 gives ethane. Alkenes and alkynes undergo addition.",
      "Substitution reactions replace one atom or group with another, as when CH4 plus Cl2 gives CH3Cl plus HCl under ultraviolet light. Alkanes mainly undergo substitution.",
    ],
    terms: [
      {
        term: "Functional group",
        def: "A specific group of atoms that gives a molecule its characteristic chemical behavior.",
      },
      {
        term: "Addition reaction",
        def: "A reaction in which atoms add across a double or triple bond.",
      },
      {
        term: "Esterification",
        def: "The reaction of a carboxylic acid with an alcohol to form an ester and water.",
      },
    ],
    example: {
      prompt: "What ester forms when ethanol reacts with ethanoic acid?",
      steps: [
        "The alcohol is ethanol and the acid is ethanoic acid.",
        "Esterification joins the acid's carbonyl carbon to the alcohol's oxygen and releases water.",
        "Name the ester from the alcohol part first, then the acid part: ethyl ethanoate.",
      ],
      answer: "Ethyl ethanoate plus water.",
    },
    mistake:
      "Alkanes do not undergo addition, because they have no double or triple bond. Addition needs an unsaturated bond to open.",
  },
];
