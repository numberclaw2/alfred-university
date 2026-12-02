/* The 2027 outline is applied after the historical course and formative data load. */
(() => {
  'use strict';

  const year = '2027';
  const url = 'https://www.etai.org/comps/CETa_comps.pdf';
  const categories = [
    'Safety precautions',
    'Electrical theory',
    'Electronic components',
    'Series and parallel circuits',
    'Soldering and desoldering tools',
    'Block diagrams, schematics and wiring',
    'Cabling',
    'Test equipment and measurements',
    'Mathematics and formulas',
    'Power supplies',
    'Amplifiers',
    'Interfacing electronics products',
    'Digital concepts and circuitry',
    'Computer electronics',
    'Computer applications and software',
    'Audio and video systems',
    'Optical electronics',
    'RF communications technology',
    'Telecommunications basics',
    'Technician work procedures'
  ];
  // Last numbered objective on each printed PDF page of the 2027 requirements.
  const pageEnds = ['2.10', '4.9', '7.8', '10.5', '13.12', '17.7', '20.9'];
  const compareObjectives = (left, right) =>
    left.localeCompare(right, 'en', { numeric: true });

  function currentId(id) {
    return id.replace(/^(1[5-9]|2[01])(?=\.|$)/, category => String(Number(category) - 1));
  }

  function previousCategory(category) {
    return Number(category) >= 14 ? String(Number(category) + 1) : category;
  }

  function pdfPage(id) {
    const index = pageEnds.findIndex(end => compareObjectives(id, end) <= 0);
    return index < 0 ? null : index + 1;
  }

  // Only change numeric IDs that are explicitly introduced as ETA/competency references.
  // Measurements, chapter numbers, exercise numbers, and archived evidence use their own numbering.
  const qualifier = String.raw`(?:ETA(?:['’]s)?(?: +(?:International|2025|CETa|official|published|objectives?|competenc(?:y|ies)))*|competenc(?:y|ies)|objectives?)`;
  const code = String.raw`(?:[1-9]|1[0-9]|2[01])\.(?:\d+(?:\.\d+)?|x)`;
  const reference = new RegExp(
    String.raw`\b(${qualifier}[ :#]+\*{0,2})(${code}(?:(?:\s*[–—,&-]\s*|\s+(?:and|through|to)\s+)${code})*)`,
    'gi'
  );
  const codeToken = new RegExp(code, 'g');

  function teachingText(text) {
    return text
      .replace(reference, (match, prefix, ids) => prefix + ids.replace(codeToken, currentId))
      .replace(/\b(?:2025 ETA|ETA 2025)(?= (?:CETa|competenc|outline|requirement|objective|scope|dB|\d+\.))/gi, 'ETA 2027')
      .replace(/\b2025 (CETa competency|official (?:scope|[0-9]+\.))/gi, '2027 $1');
  }

  function refreshSourceText(value) {
    if (typeof value === 'string') return teachingText(value);
    if (Array.isArray(value)) return value.map(refreshSourceText);
    if (value && typeof value === 'object') {
      return Object.fromEntries(Object.entries(value).map(([key, entry]) => [key, refreshSourceText(entry)]));
    }
    return value;
  }

  const amplifier = {
    objective: '11.1.1',
    module: 'M14',
    section: 'M14.S04',
    page: 'L14-27-01',
    concept: 'M14:amplifier-stage',
    dependencies: ['M14:coupling', 'M14:inverting-bjt', 'M14:buffer'],
    title: 'Amplifier configurations, bias and coupling',
    requirement: 'Explain how amplifier configuration, DC bias and coupling determine stage operation.',
    intro: 'Trace an amplifier in two passes. First establish the DC operating point. Then follow the AC signal through the stage and into its load.',
    paragraphs: [
      ['Configuration sets the signal path',
        'In a common-emitter stage, the input is applied at the base and the output is taken at the collector. An increase in collector current increases the drop across the collector resistor, so collector voltage falls. This gives an inverted small-signal output. A common-collector stage takes its output at the emitter. It follows the input without inversion and is often used as a buffer. A common-base stage takes its input at the emitter and output at the collector. It usually has low input impedance and can provide noninverting voltage gain. Choose the configuration for the required gain, phase and load.'],
      ['Bias establishes the room to swing',
        'Bias is the no-signal DC operating point. The active device controls energy from the supply while the input moves it around this point. For a simple resistively loaded NPN stage, the collector can rise toward the supply as the transistor cuts off. It can fall only toward the emitter voltage plus the saturation voltage. If the operating point lies near either boundary, one side of the output clips before the other. Gain predictions apply while the device stays in its intended region.'],
      ['Coupling determines what reaches the next stage',
        'A direct connection passes both DC and AC, so one stage can shift the next stage’s bias. A series coupling capacitor blocks steady DC after settling, while the receiving stage’s bias network sets its own DC level. With the effective resistance seen by the capacitor, it forms a high-pass response. In the first-order model, the corner is 1/(2πRC). Transformer coupling transfers changing signals through magnetic flux. Its bandwidth, impedance transformation and isolation depend on the device and circuit.']
    ],
    worked: {
      heading: 'Predict inversion, clipping and coupling',
      scenario: 'In an idealized low-voltage paper circuit, a 9 V common-emitter stage has an emitter near DC ground and a no-signal collector voltage of 4.5 V. Assume saturation at a collector voltage near 0.2 V and small-signal gain of −10 V/V. The output uses a 1.0 µF coupling capacitor with an effective resistance of 10 kΩ.',
      steps: [
        'With a +0.10 V input change, the predicted collector change is −10 × 0.10 V = −1.0 V. The collector reaches about 3.5 V, within its approximate 0.2–9 V swing limits.',
        'If the no-signal collector voltage instead sits at 8.8 V, a −0.10 V input change would ask the collector to rise to 9.8 V under the same ideal gain assumption. It cannot. The upper output peak clips near cutoff.',
        'Find the coupling corner: 1/(2π × 10,000 Ω × 1.0 µF) ≈ 15.9 Hz. The capacitor passes a 1 kHz signal with little attenuation in this model and blocks the steady collector DC level from the next stage.'
      ],
      conclusion: 'Predict the signal’s phase from the configuration, its unclipped range from DC bias, and its low-frequency loss from the coupling path.'
    },
    reflection: {
      ask: 'A biased voltage-gain stage inverts and clips only the upper output peak. A coupling capacitor also makes very slow input changes smaller at the next stage. Which three parts of the model explain those observations?',
      answer: 'A common-emitter collector output inverts. A collector bias near the upper swing limit leaves too little room for upward signal excursions. The series capacitor and receiving resistance form a high-pass path, so slower changes are attenuated even when the DC bias is corrected.'
    },
    transfer: {
      prompt: 'A sensor’s DC offset must be kept for calibration, and its load needs a low-impedance drive. Which amplifier configuration and coupling choice fit that job? What DC value must you check?',
      modelReasoning: 'A properly biased emitter follower can provide a noninverting buffer with low output impedance. Direct coupling can carry a DC offset. Check the absolute input and output DC voltages, including the emitter follower’s base-to-emitter drop and the next stage’s allowable bias range. A follower does not reproduce an absolute DC level exactly.'
    }
  };

  const harmonics = {
    objective: '18.1.1',
    module: 'M26',
    section: 'M26.S04',
    page: 'L26-27-01',
    concept: 'M26:harmonic-distortion',
    dependencies: ['M06:harmonics', 'M26:receiver-quality'],
    title: 'Harmonics and waveform distortion',
    requirement: 'Explain how harmonic frequency components change a waveform’s shape.',
    intro: 'A periodic waveform can contain a fundamental and higher-frequency components. An oscilloscope shows their combined shape, while a spectrum view shows the components by frequency.',
    paragraphs: [
      ['Find the fundamental and its harmonics',
        'The fundamental frequency f₀ is the repetition frequency of the waveform. A harmonic is a component at an integer multiple of f₀. The fundamental is the first harmonic, the next two harmonic positions are 2f₀ and 3f₀, and an offset at zero frequency is DC. Each harmonic component is sinusoidal. The combination can be a complex waveform because the components add with their own amplitudes and phases.'],
      ['Relate the spectrum to its shape',
        'A pure sine wave has only its fundamental in the ideal model. Adding a component at 3f₀ changes the instantaneous sum even though the waveform can still repeat at f₀. The way the peaks and edges change depends on the amplitude and phase of the added component. A square wave intentionally contains odd harmonics. Removing its higher harmonics rounds its edges while leaving its original repetition rate.'],
      ['Distinguish clipping, intended content and sidebands',
        'A linear amplifier driven by a single clean sine can scale or phase-shift it without producing new harmonics. Clipping is nonlinear. A sine that clips symmetrically develops predominantly odd harmonics in the ideal symmetric case. Asymmetry can produce even harmonics too. In a modulated RF signal, lines close to the carrier can be sidebands. Determine whether a line is an integer multiple of the specified fundamental before calling it a harmonic.']
    ],
    worked: {
      heading: 'Read one signal in both domains',
      scenario: 'A paper exercise shows a clean 100 kHz sine at a stage input. The output trace has flat peaks and repeat spacing of 10 µs. An ideal spectrum display shows strong lines at 100, 300 and 500 kHz.',
      steps: [
        'Convert the repeat spacing: 1/(10 × 10⁻⁶ s) = 100 kHz. This matches the fundamental in the spectrum.',
        'Divide the other frequencies by 100 kHz. The 300 kHz and 500 kHz lines are the third and fifth harmonics.',
        'Compare the input and output traces. The added odd harmonics and flat peaks fit symmetric clipping. In this model the added components change the shape, while the fundamental repetition rate remains 100 kHz.'
      ],
      conclusion: 'A waveform can keep the same period while its shape changes. Use the input signal, frequency ratios and the time trace together to explain the change.'
    },
    reflection: {
      ask: 'A 40 kHz sine input produces an output with lines at 40, 80 and 120 kHz and visibly different positive and negative peaks. Name the new components and explain what their presence can suggest.',
      answer: '80 kHz and 120 kHz are the second and third harmonics. The input was a single sine, so if the measurements are sound the stage has introduced distortion. The even harmonic and dissimilar peaks are consistent with asymmetry. The spectrum by itself does not locate the fault or establish the exact cause.'
    },
    transfer: {
      prompt: 'An ideal 20 kHz square wave is passed through a filter that keeps its 20 kHz component and strongly attenuates the 60 and 100 kHz components. Predict the new waveform shape and its period.',
      modelReasoning: '60 and 100 kHz are the third and fifth harmonics. Reducing them removes components that sharpen the square wave’s transitions, so the output approaches a rounded shape or a sine as higher harmonics are removed. The fundamental stays at 20 kHz, giving a period of 50 µs.'
    }
  };

  const additions = [amplifier, harmonics];

  function scored(topic, id, prompt, choices, answer, explanation) {
    return {
      id, prompt, choices, answer, explanation,
      objectiveIds: [topic.objective],
      focusObjectiveId: topic.objective,
      origin: 'Alfred original practice for the ETA 2027 outline',
      sourceModuleId: topic.module,
      sourcePageId: topic.page,
      reviewedRemediationModuleId: topic.module,
      reviewedRemediationPageId: topic.page,
      readinessEligible: false
    };
  }

  const moduleChecks = [
    scored(amplifier, 'ETA27-M14-01',
      'A common-emitter voltage stage has a clean sine at its input, but the upper peaks of the collector output flatten close to the supply rail. Its collector DC bias is already near the rail. What best explains the symptom?',
      ['The collector’s DC operating point leaves too little upward swing.',
        'A common-emitter stage always clips as it inverts.',
        'The series input coupling capacitor passes the entire DC bias.',
        'The output phase changes from inverted to noninverted as the frequency falls.'],
      0, 'Collector voltage can rise only toward the supply as transistor current falls. Bias near that limit leaves little room for the upper excursion. Inversion alone does not clip the signal.'),
    scored(amplifier, 'ETA27-M14-02',
      'A common-emitter preamp needs voltage gain and inversion. Its next stage must keep its own DC bias while receiving the 1 kHz signal. Which arrangement fits?',
      ['Take the output from the emitter and directly connect the stages.',
        'Take the output from the collector and directly connect both DC bias nodes.',
        'Use a series coupling capacitor with the collector output and a receiving bias network.',
        'Connect a capacitor across the collector load to pass the receiving stage’s DC bias.'],
      2, 'The collector provides the inverted voltage signal. A series coupling capacitor blocks steady DC, the receiving network sets its own bias, and a corner well below 1 kHz limits attenuation.'),
    scored(harmonics, 'ETA27-M26-01',
      'A clean 80 kHz sine becomes visibly flat-topped. The output spectrum has new lines at 240 and 400 kHz. What explains the change?',
      ['The fundamental shifted to 240 kHz.',
        'The new lines are the third and fifth harmonics and alter the waveform shape.',
        'The two lines are the upper and lower sidebands nearest 80 kHz.',
        'The waveform’s period must triple when a third harmonic appears.'],
      1, '240/80 = 3 and 400/80 = 5. The additional odd harmonics add to the fundamental and can flatten the peaks while the original 80 kHz repetition remains.'),
    scored(harmonics, 'ETA27-M26-02',
      'A filter removes most higher harmonics from an ideal 10 kHz square wave and leaves its fundamental. How should the output change?',
      ['It becomes a 30 kHz sine wave.',
        'It becomes a steady DC level.',
        'It retains sharp edges and starts repeating more slowly.',
        'It becomes more sinusoidal and still repeats at 10 kHz.'],
      3, 'The fundamental component remains at 10 kHz. Removing higher odd harmonics reduces the content that sharpens the edges.')
  ];

  // Each replacement removes a tag that the companion form still samples.
  const mockReplacements = {
    M29: {
      'ALF52-A-043': scored(amplifier, 'ETA27-A-AMP',
        'A stage must deliver an inverted small AC signal to a biased ADC input. The ADC must keep its own DC midpoint. Which choice satisfies both requirements?',
        ['A common-collector output with direct coupling.',
          'A common-emitter collector output with series capacitive coupling and an ADC bias network.',
          'A common-emitter collector output directly tied to the ADC midpoint.',
          'A common-collector output with a transformer that must pass the DC midpoint from the source.'],
        1, 'A common-emitter collector output provides inversion, and the coupling capacitor separates the two DC operating points. The ADC-side network establishes the receiving midpoint.'),
      'ALF52-A-059': scored(harmonics, 'ETA27-A-RF',
        'A spectrum shows a 60 kHz fundamental and new lines at 120 and 180 kHz after an initially clean sine passes through a stage. The output still repeats every 16.7 µs. What is the best interpretation?',
        ['The output repeats at the third harmonic, 180 kHz.',
          'The new lines are unrelated to waveform shape because the period stayed the same.',
          'The output has even and odd harmonic distortion around the original fundamental.',
          'The 120 kHz component is DC and the 180 kHz component is an unrelated carrier.'],
        2, '120 and 180 kHz are two and three times 60 kHz. A changed harmonic mixture can alter shape while the original period stays about 16.7 µs.')
    },
    M30: {
      'ALF52-B-029': scored(amplifier, 'ETA27-B-AMP',
        'A 6 V common-emitter stage with an assumed gain of −8 V/V has a no-signal collector voltage of 5.7 V. A −0.10 V input excursion is applied. What should you predict?',
        ['The collector would need to rise to 6.5 V in the linear model, so the upper excursion clips.',
          'The collector falls to 4.9 V because this stage is noninverting.',
          'The collector rises to 6.5 V because a coupling capacitor increases the supply voltage.',
          'The operating point must be correct whenever the input stays small.'],
        0, 'The linear model gives an output change of −8 × (−0.10 V) = +0.8 V. Starting at 5.7 V would require 6.5 V, beyond the 6 V upper limit.'),
      'ALF52-B-047': scored(harmonics, 'ETA27-B-RF',
        'A clean carrier at 1 MHz clips in a stage. Measurements reveal lines at 0.99 MHz, 1.01 MHz, 3 MHz and 5 MHz. Which lines are higher harmonics of the specified carrier?',
        ['Only 0.99 MHz and 1.01 MHz.',
          'All four lines, because the carrier is present.',
          'Only 1.01 MHz because it lies immediately above the carrier.',
          '3 MHz and 5 MHz because they are integer multiples of 1 MHz.'],
        3, 'The third and fifth harmonics lie at integer multiples of the fundamental. Lines 10 kHz either side of the carrier are not its harmonics.')
    }
  };

  function objectiveFor(topic) {
    return { id: topic.objective, title: topic.requirement, sectionId: topic.section, introduced: year };
  }

  function lessonFor(topic) {
    return {
      id: topic.page,
      title: topic.title,
      text: topic.intro,
      remember: topic.worked.conclusion,
      sectionId: topic.section,
      sourceTrack: 'CETa',
      sourceLesson: 'ETA 2027 competency outline',
      goldTeaching: {
        paragraphs: topic.paragraphs,
        worked: topic.worked,
        reflection: topic.reflection,
        transferPractice: topic.transfer,
        version: 'ETA 2027'
      }
    };
  }

  function alignQuestion(q) {
    const aligned = {
      ...q,
      prompt: teachingText(q.prompt),
      explanation: q.explanation ? teachingText(q.explanation) : q.explanation,
      objectiveIds: (q.objectiveIds || []).map(currentId)
    };
    if (q.focusObjectiveId) aligned.focusObjectiveId = currentId(q.focusObjectiveId);
    if (q.originalObjectiveIds) aligned.originalObjectiveIds = q.originalObjectiveIds.map(currentId);
    return aligned;
  }

  function applyFormal(data) {
    const home = new Map(data.course.map(module => [module.id, module]));
    const ids = data.course.flatMap(module => module.objectives.map(o => currentId(o.id)));
    if (new Set(ids).size !== 262 || ids.length !== 262 || additions.some(topic => ids.includes(topic.objective))) {
      throw Error('ETA 2027 alignment requires the complete 2025 curriculum.');
    }
    for (const [moduleId, replacements] of Object.entries(mockReplacements)) {
      const published = home.get(moduleId)?.freshExamQuestionsV52;
      if (published?.length !== 100 || !Object.keys(replacements).every(id => published.some(q => q.id === id))) {
        throw Error('The historical mock form needed for the ETA 2027 update is missing.');
      }
    }
    for (const module of data.course) {
      module.objectives = module.objectives.map(o => {
        const id = currentId(o.id);
        return id === o.id ? o : { ...o, id, legacyId: o.id };
      });
      module.sections = module.sections.map(s => ({ ...s, objectiveIds: s.objectiveIds.map(currentId) }));
      for (const field of ['pages', 'guided', 'teachBack', 'readings', 'examples', 'labs', 'guideCompanion']) {
        if (module[field]) module[field] = refreshSourceText(module[field]);
      }
      if (module.number <= 28) {
        module.questions = module.questions.map(alignQuestion);
        module.candidateQuestions = (module.candidateQuestions || []).map(alignQuestion);
      }
    }
    for (const topic of additions) {
      const module = home.get(topic.module);
      module.objectives.push(objectiveFor(topic));
      module.sections.push({ id: topic.section, title: topic.title, objectiveIds: [topic.objective], teachingSpecification: topic.requirement });
      module.pages.push(lessonFor(topic));
      module.questions.push(...moduleChecks.filter(q => q.sourceModuleId === topic.module));
    }
    for (const module of data.course) {
      module.curriculumSourceContract.objectiveIds = module.objectives.map(o => o.id);
    }
    for (const [moduleId, replacements] of Object.entries(mockReplacements)) {
      const module = home.get(moduleId);
      module.freshExamQuestions2027 = module.freshExamQuestionsV52.map(q => ({
        ...(replacements[q.id] || alignQuestion(q)),
        examEdition: 'fresh-2027',
        sourceAuthority: 'ETA International Associate CET 2027 competency outline',
        isExternalETAExam: false
      }));
    }
    data.etaOutline = { year, url, categories };
    data.release = 'Alfred Associate CET preparation · ETA 2027 alignment';
    data.etaPrimaryAuthorities.competencies = {
      ...data.etaPrimaryAuthorities.competencies,
      revision: '©2027',
      url
    };
    data.etaPrimaryAuthorities.studyGuide.edition = 'ETA’s 2027 outline cites the Sixth Edition, Sixth Printing (2026). Alfred’s companion is the earlier Sixth Edition scan with publisher errata.';
    data.publishedObjectivesProvisional = ids.length + additions.length;
  }

  function applyKnowledge(graph) {
    for (const module of graph.modules) {
      module.objectives = module.objectives.map(o => ({ ...o, id: currentId(o.id) }));
      for (const page of module.pages) page.sectionObjectives = page.sectionObjectives.map(currentId);
    }
    for (const node of graph.nodes) {
      node.objectives = node.objectives.map(currentId);
      node.sectionObjectives = node.sectionObjectives.map(currentId);
      node.claim = teachingText(node.claim);
    }
    for (const topic of additions) {
      const module = graph.modules.find(m => m.id === topic.module);
      const pageIndex = module.pages.length;
      module.objectives.push(objectiveFor(topic));
      module.pages.push({ id: topic.page, title: topic.title, sectionId: topic.section, sectionObjectives: [topic.objective] });
      graph.nodes.push({
        id: topic.concept, module: topic.module, page: topic.page, name: topic.title,
        claim: topic.worked.conclusion, deps: topic.dependencies, objectives: [topic.objective],
        sectionObjectives: [topic.objective], status: 'authored-candidate',
        source: {
          file: 'alfred-ceta-eta-2027.js',
          url: 'https://github.com/numberclaw2/alfred-university/blob/main/alfred-ceta-eta-2027.js',
          base: 'course.js', pageIndex, sectionId: topic.section
        }
      });
    }
    graph.etaOutline = year;
    graph.limitations = graph.limitations.replace('262 competency placements', '264 competency entries');
  }

  const extraRetrieval = [
    {
      id: 'ETA27-RET-M14-1', conceptId: amplifier.concept, kind: 'retrieval',
      prompt: 'An inverting collector stage clips its upper peaks as its DC collector voltage rises toward the supply. Which explanation fits?',
      choices: ['Too little upward output headroom.', 'Inversion requires clipping.', 'The stage is passing too much steady DC through a series capacitor.'],
      correct: 0,
      why: 'Higher DC collector bias leaves a smaller available upward excursion.'
    },
    {
      id: 'ETA27-RET-M14-2', conceptId: amplifier.concept, kind: 'retrieval',
      prompt: 'Two stages require separate DC bias points and must pass an AC signal above their coupling corner. Which connection is appropriate?',
      choices: ['A direct short between the bias nodes.', 'A series coupling capacitor and an input bias network.', 'A shunt capacitor that shorts the wanted signal.'],
      correct: 1,
      why: 'Series capacitive coupling blocks steady DC and passes signals above the RC corner. The receiving bias network sets its DC level.'
    },
    {
      id: 'ETA27-RET-M26-1', conceptId: harmonics.concept, kind: 'retrieval',
      prompt: 'What changes when a waveform loses its higher harmonics but keeps its 25 kHz fundamental?',
      choices: ['Its period necessarily doubles.', 'It becomes DC.', 'Its shape changes and its fundamental period stays 40 µs.'],
      correct: 2,
      why: 'Higher components shape the waveform. The 25 kHz fundamental still corresponds to a 40 µs period.'
    },
    {
      id: 'ETA27-RET-M26-2', conceptId: harmonics.concept, kind: 'retrieval',
      prompt: 'A spectrum from a clipped 45 kHz sine shows a line at 135 kHz. How does that line relate to the fundamental?',
      choices: ['It is the third harmonic.', 'It is the first harmonic.', 'It must be a sideband.'],
      correct: 0,
      why: '135 kHz is 3 × 45 kHz. Adding it to the fundamental changes the shape of the time-domain trace.'
    }
  ];

  const formativeChecks = [
    {
      id: 'ETA27-GUIDE-M14-1', conceptId: amplifier.concept, kind: 'formative-check',
      prompt: 'A 12 V common-emitter stage rests at 11.6 V at its collector. Its small-signal model predicts a 0.9 V upward swing. Which result is plausible?',
      choices: ['The upper excursion clips because it would reach 12.5 V.', 'The lower excursion must clip first.', 'DC bias is irrelevant to the amplitude.'],
      correct: 0, why: 'The predicted upper peak exceeds the supply. The DC operating point leaves just 0.4 V of upward headroom.'
    },
    {
      id: 'ETA27-GUIDE-M14-2', conceptId: amplifier.concept, kind: 'formative-check',
      prompt: 'A common-collector buffer passes an audio signal through a series capacitor to a stage with its own input bias. What should you expect above the coupling corner?',
      choices: ['The buffer inverts and passes its DC offset.', 'The buffer follows the signal without inversion and the capacitor separates the DC levels.', 'The capacitor conveys the DC bias while removing the audio.'],
      correct: 1, why: 'The emitter output is a noninverting follower. Above the corner the coupling capacitor can pass the AC signal while blocking its steady DC level.'
    },
    {
      id: 'ETA27-GUIDE-M26-1', conceptId: harmonics.concept, kind: 'formative-check',
      prompt: 'A 30 kHz input sine develops flat peaks and two output spectral lines at 90 and 150 kHz. Which observation links the spectrum to the new shape?',
      choices: ['The 150 kHz component is the fundamental.', 'The 90 kHz component means that the waveform becomes DC.', 'The third and fifth harmonics combine with the fundamental and alter the peaks.'],
      correct: 2, why: '90 and 150 kHz are three and five times the fundamental. Adding them changes the instantaneous sum without requiring the 30 kHz fundamental to move.'
    },
    {
      id: 'ETA27-GUIDE-M26-2', conceptId: harmonics.concept, kind: 'formative-check',
      prompt: 'A signal is examined relative to its specified 200 kHz fundamental. Which observed line is a higher harmonic of that fundamental?',
      choices: ['800 kHz.', '210 kHz.', '190 kHz.'],
      correct: 0, why: '800 kHz is four times the fundamental. Nearby spectral lines are not harmonics of the specified fundamental unless their frequency is an integer multiple.'
    }
  ];

  function applySessions(sessions) {
    for (const topic of additions) {
      sessions[topic.concept] = { predict: topic.reflection.ask, teach: topic.worked.conclusion };
    }
  }

  function updateLessonCompanions(pages) {
    for (const page of Object.values(pages)) {
      page.paragraphs = refreshSourceText(page.paragraphs);
      page.worked = refreshSourceText(page.worked);
      page.reflection = refreshSourceText(page.reflection);
    }
    for (const topic of additions) {
      pages[topic.module + ':' + topic.page] = {
        title: topic.title, intro: topic.intro, paragraphs: topic.paragraphs,
        worked: topic.worked, reflection: topic.reflection, notes: []
      };
    }
  }

  const root = globalThis;
  root.AlfredEta2027 = Object.freeze({ year, url, pdfPage, currentId, previousCategory, teachingText, updateLessonCompanions });
  if (root.ALFRED_CETA_DATA && !root.ALFRED_CETA_DATA.etaOutline) applyFormal(root.ALFRED_CETA_DATA);
  if (root.AlfredKnowledgeData && !root.AlfredKnowledgeData.etaOutline) {
    applyKnowledge(root.AlfredKnowledgeData);
    root.AlfredLearnerReviewData?.push(...formativeChecks, ...extraRetrieval);
    if (root.AlfredSessionData) applySessions(root.AlfredSessionData);
    if (root.AlfredModuleReadings) root.AlfredModuleReadings = refreshSourceText(root.AlfredModuleReadings);
  }
})();
