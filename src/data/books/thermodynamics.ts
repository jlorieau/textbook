import { defineBook, type BookData } from '../../types/book';

export const thermodynamicsBook: BookData = defineBook({
  id: 'thermo',
  slug: 'thermodynamics',
  volume: 'Volume I',
  title: 'Curriculum in Motion: Thermodynamics',
  seriesTitle: 'Curriculum in Motion',
  subjectTitle: 'Thermodynamics',
  tagline: 'Energy transformations, state functions, enthalpy, entropy, and free energies.',
  description:
    'Ideal Gas Law, Enthalpy, Internal Energy, Entropy, Gibbs Free Energy, Equilibria',
  coverImage: '/thermodynamics-cover.jpg',
  colorScheme: 'amber',
  parts: [
    {
      title: '📐 Background',
      chapters: [
        {
          id: 'calculus',
          title: "Why You Can't Master Science Without Calculus",
          shortTitle: 'Calculus Foundations',
          duration: '24:24',
          youtubeId: '_yT3U_3M_DY',
          summary:
            'Learning science and engineering without calculus is like going to culinary school to become a chef, but leaving with the skills of a cook who can only follow recipes.',
          timestamps: [
            { time: '0:04', seconds: 4, label: 'Introduction' },
            { time: '0:58', seconds: 58, label: 'Why is Calculus Important?' },
            { time: '3:40', seconds: 220, label: 'Where Calculus Comes From' },
            { time: '7:47', seconds: 467, label: 'Where Derivatives Come From' },
            { time: '12:57', seconds: 777, label: 'Where Integrals Come From' },
            { time: '16:00', seconds: 960, label: 'Speed Dating - Derivatives' },
            { time: '20:16', seconds: 1216, label: 'Speed Dating - Integrals' },
            { time: '25:11', seconds: 1511, label: 'Key Takeaways' },
          ],
          keyEquations: [
            '\\frac{df}{dx} = \\lim_{\\Delta x \\to 0} \\frac{f(x+\\Delta x) - f(x)}{\\Delta x}',
            '\\int_a^b f(x) dx = F(b) - F(a)',
          ],
        },
        {
          id: 'multivariate-derivatives',
          title: 'Partial Derivatives and Differential Equations in Nature',
          shortTitle: 'Multivariate Derivatives',
          duration: '27:25',
          youtubeId: 'T_exLbnfLOo',
          summary:
            "Introductory calculus courses stop at single-variable slopes and tangent lines, but nature doesn't operate in one dimension.",
          timestamps: [
            { time: '0:00', seconds: 0, label: 'Introduction' },
            { time: '0:45', seconds: 45, label: 'Linear Partial Derivatives' },
            { time: '3:53', seconds: 233, label: 'Non-Linear Partial Derivatives' },
            { time: '16:03', seconds: 963, label: 'Differential Equations' },
            { time: '17:28', seconds: 1048, label: 'ODEs: The Harmonic Oscillator' },
            { time: '23:32', seconds: 1412, label: 'Partial Differential Equations (PDEs)' },
            { time: '27:39', seconds: 1659, label: 'Summary' },
          ],
          keyEquations: [
            '\\frac{\\partial^2 f}{\\partial x \\partial y} = \\frac{\\partial^2 f}{\\partial y \\partial x}',
            'df = \\left(\\frac{\\partial f}{\\partial x}\\right)_y dx + \\left(\\frac{\\partial f}{\\partial y}\\right)_x dy',
          ],
        },
      ],
    },
    {
      title: '🌡️ Enthalpy, Internal Energy, Heat and Work',
      chapters: [
        {
          id: 'path-and-state',
          title: 'Why Thermodynamics Needs Both State and Path Functions',
          shortTitle: 'Path vs. State Variables',
          duration: '13:21',
          youtubeId: '1uXtZ0x-SCE',
          summary:
            'Standard textbooks introduce state and path functions with abstract equations, leaving students wondering why physics needs both.',
          timestamps: [
            { time: '0:00', seconds: 0, label: 'Introduction: What are Path Functions?' },
            { time: '3:16', seconds: 196, label: 'Pre-requisites' },
            { time: '3:30', seconds: 210, label: 'Enthalpy, Internal Energy, Work and Heat' },
            { time: '5:53', seconds: 353, label: 'Irreversible Work' },
            { time: '6:33', seconds: 393, label: 'Reversible Work' },
            { time: '8:17', seconds: 497, label: 'Irreversible Compression/Decompression Cycle' },
            { time: '9:13', seconds: 553, label: 'Reversible Compression/Decompression Cycle' },
            { time: '10:07', seconds: 607, label: '3-Point Thermodynamic Cycle' },
            { time: '12:27', seconds: 747, label: 'Cyclic Integrals' },
            { time: '12:51', seconds: 771, label: 'Summary' },
          ],
          keyEquations: [
            'dU = \\delta q + \\delta w',
            '\\oint dU = 0, \\quad \\oint \\delta w \\neq 0',
          ],
        },
        {
          id: 'internal-energy-enthalpy',
          title: 'Internal Energy and Enthalpy: Where Does the Heat Go?',
          shortTitle: 'Internal Energy & Enthalpy',
          duration: '18:50',
          youtubeId: '6ka-H1xyLUA',
          summary:
            'Why does thermodynamics need two different definitions of energy when heating a gas requires more heat than its internal energy increase?',
          timestamps: [
            { time: '0:00', seconds: 0, label: 'Introduction' },
            { time: '0:57', seconds: 57, label: 'Internal Energy' },
            { time: '3:12', seconds: 192, label: 'Enthalpy' },
            { time: '6:03', seconds: 363, label: 'Heat Capacity' },
            { time: '9:50', seconds: 590, label: 'Molecular Interpretation' },
            { time: '12:23', seconds: 743, label: 'Liquids and Solids' },
            { time: '13:40', seconds: 820, label: 'Common Misconceptions' },
            { time: '18:25', seconds: 1105, label: 'Summary' },
          ],
          keyEquations: [
            'H = U + PV',
            'dH = dU + P\\,dV + V\\,dP = \\delta q_p',
            'C_p - C_v = R',
          ],
        },
        {
          id: 'thermochemistry',
          title: 'Thermochemistry: How to Predict the Heat of Any Reaction',
          shortTitle: 'Thermochemistry',
          duration: '15:39',
          youtubeId: 'CSii7oMhT6M',
          summary:
            "We explore thermochemistry and reveal how enthalpy's path independence allows us to predict its value for any reaction.",
          timestamps: [
            { time: '0:00', seconds: 0, label: 'Introduction' },
            { time: '1:02', seconds: 62, label: "Hess's Law & Path Independence" },
            { time: '1:44', seconds: 104, label: 'The 2500°C Thermite Reaction' },
            { time: '3:35', seconds: 215, label: 'Standard Heats of Formation' },
            { time: '6:59', seconds: 419, label: 'Standard Enthalpy & Standard State' },
            { time: '7:54', seconds: 474, label: "Kirchhoff's Law & Temperature Dependence" },
            { time: '10:01', seconds: 601, label: 'Common Misconceptions (ATP & Reference States)' },
            { time: '14:30', seconds: 870, label: 'Summary & Key Takeaways' },
          ],
          keyEquations: [
            '\\Delta H_{\\text{rxn}}^\\circ = \\sum_i \\nu_i \\Delta H_{f,i}^\\circ',
            '\\Delta H_{\\text{rxn}}^\\circ(T_2) = \\Delta H_{\\text{rxn}}^\\circ(T_1) + \\int_{T_1}^{T_2} \\Delta C_p^\\circ\\,dT',
          ],
        },
      ],
    },
    {
      title: '🎲 Entropy and the Second Law',
      chapters: [
        {
          id: 'entropy-carnot-cycle',
          title: 'Entropy: What is it REALLY? From Heat Engines to Microstates',
          shortTitle: 'Entropy & the Carnot Cycle',
          duration: '1:02:28',
          youtubeId: '15l9p2isW0o',
          summary:
            'A glass of water never cools itself by heating a warmer room, even though not a single joule of energy would be lost—entropy is the reason why.',
          timestamps: [
            { time: '0:00', seconds: 0, label: 'Introduction' },
            { time: '2:06', seconds: 126, label: 'History: The Carnot Cycle' },
            { time: '9:16', seconds: 556, label: 'Carnot Cycle Questions Answered' },
            { time: '20:18', seconds: 1218, label: 'Macroscopic View: Forms of Entropy' },
            { time: '25:05', seconds: 1505, label: 'The Second Law' },
            { time: '30:08', seconds: 1808, label: 'The Clausius Inequality' },
            { time: '35:46', seconds: 2146, label: 'Spontaneity' },
            { time: '43:05', seconds: 2585, label: 'Microscopic View: Dispersion of Energy' },
            { time: '51:20', seconds: 3080, label: "Misconception 1: The Second Law Says We Shouldn't Exist" },
            { time: '53:52', seconds: 3232, label: 'Misconception 2: Entropy Is Disorder' },
            { time: '56:16', seconds: 3376, label: 'Misconception 3: ΔG Overrides the Second Law' },
            { time: '58:05', seconds: 3485, label: 'Misconception 4: Adiabatic Means Isentropic' },
            { time: '59:05', seconds: 3545, label: 'Misconception 5: Exothermic Means Spontaneous' },
            { time: '1:00:55', seconds: 3655, label: 'Summary' },
          ],
          keyEquations: [
            'dS = \\frac{\\delta q_{\\text{rev}}}{T}',
            '\\eta = 1 - \\frac{T_{\\text{cold}}}{T_{\\text{hot}}}',
            'dS \\geq \\frac{\\delta q}{T}',
            'S = k_B \\ln \\Omega',
          ],
        },
      ],
    },
    {
      title: '⚡ Free Energies',
      chapters: [
        {
          id: 'helmholtz-gibbs-energies',
          title: 'Gibbs and Helmholtz: How Much Work Can You Get?',
          shortTitle: 'Helmholtz & Gibbs Energies',
          duration: '28:16',
          youtubeId: '39vnd1iNkg0',
          summary:
            "Even a perfect fuel cell can turn only 237 of hydrogen's 286 kilojoules into electricity, and the second law of thermodynamics says where the other 49 must go.",
          timestamps: [
            { time: '0:00', seconds: 0, label: 'Introduction' },
            { time: '1:38', seconds: 98, label: 'Why We Need Free Energies' },
            { time: '5:16', seconds: 316, label: 'The Maximum Work' },
            { time: '10:34', seconds: 634, label: 'Back to the Fuel Cell' },
            { time: '11:58', seconds: 718, label: 'The Legendre Transform' },
            { time: '15:06', seconds: 906, label: 'The Fundamental Equation' },
            { time: '17:21', seconds: 1041, label: 'From Internal Energy to Helmholtz Energy' },
            { time: '20:22', seconds: 1222, label: 'Four Energies, One Grid' },
            { time: '22:36', seconds: 1356, label: 'Misconceptions' },
            { time: '24:09', seconds: 1449, label: "When the Sign of ΔG Can't Decide" },
            { time: '25:23', seconds: 1523, label: 'dU = T dS − P dV Beyond Reversible Paths' },
            { time: '26:42', seconds: 1602, label: 'Summary' },
          ],
          keyEquations: [
            'A = U - TS, \\quad G = H - TS',
            'w \\geq \\Delta A \\quad (\\text{constant } T)',
            'w_{\\text{non-exp}} \\geq \\Delta G \\quad (\\text{constant } T, P)',
            'dU = T\\,dS - P\\,dV',
          ],
        },
      ],
    },
  ],
  referencesTitle: '📚 Bibliography & Reading',
  references: [
    {
      category: 'Books',
      items: [
        'Atkins, Peter, and Julio de Paula. *Physical Chemistry*, 9th Edition. W. H. Freeman, 2010.',
        'Engel, T., G. Drobny, and P. Reid. *Physical Chemistry for the Life Sciences*. Pearson-Prentice-Hall, 2007.',
        'McQuarrie, Donald A., and John D. Simon. *Physical Chemistry: A Molecular Approach*. University Science Books, 1997.',
        'Schroeder, Daniel V. *An Introduction to Thermal Physics*. Internat. ed. Addison Wesley, 2000.',
        'Silbey, Robert J., Robert A. Alberty, George A. Papadantonakis, and Moungi G. Bawendi. *Physical Chemistry*. Wiley, 2021.',
      ],
    },
  ],
});
