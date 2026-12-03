/* Alfred’s original competency responses and source references. Source quiz text and keys stay with the publishers. */
(function (root) {
  'use strict';
  const tasks = {
    "1.1": {"lesson": "L01-0-04", "prompt": "Two incident reports describe a momentary finger-to-finger contact and prolonged hand-to-hand contact. Name four possible effects of shock and explain which exposure details matter.", "model": "Shock may produce pain or burns, involuntary muscle contraction, disturbed breathing and a dangerous heart rhythm. Current path, duration, magnitude, waveform and contact conditions affect injury. Visible marks alone are an inadequate severity judgment."},
    "1.2": {"lesson": "L01-0-04", "prompt": "Explain what an untrained coworker should do upon discovering a possible electrical injury. Name what first-aid training adds.", "model": "Keep people clear of the hazard, summon emergency help and follow the dispatcher. Arrange safe isolation through authorized personnel. A trained responder can assess the person and provide CPR or use an AED when appropriate once it is safe to approach."},
    "1.3": {"lesson": "L01-0-05", "prompt": "A technician is asked to substitute cable and overcurrent protection during a building installation. Explain the role of NFPA 70 and write the checks needed before the change.", "model": "The NEC addresses installation safety, including conductor sizing, wiring methods, bonding and protection. Check the adopted edition, local requirements, equipment instructions and the approving authority. Follow the approved plan and work within the authorized role."},
    "1.4": {"lesson": "L01-0-05", "prompt": "Compare an equipment fuse, a time-delay fuse and a resettable circuit breaker. Explain why equal ampere markings alone are insufficient for replacement.", "model": "Overcurrent protection limits damage from excessive current. A time-delay fuse can tolerate expected inrush where specified. A breaker trips and can be reset after addressing the fault. Check voltage, interrupting rating, trip or time-current behavior and manufacturer specification."},
    "1.5": {"lesson": "L01-1-03", "prompt": "Write an ESD plan for unpacking a CMOS device on a prepared bench. Explain how charge forms and where the mat, strap and common ground belong.", "model": "Contact and separation can charge materials. Discharge through CMOS gates can create immediate or latent damage. Use approved shielding and a verified ESD mat and wrist strap connected to the bench common point per procedure. Electrical energy isolation is a separate control."},
    "1.6": {"lesson": "L01-1-05", "prompt": "List a distinct hazard and a practical control for a meter probe, powered hand tool, cutting tool and hot soldering iron.", "model": "Inspect leads and select the proper rating before use. Keep powered tool guards in place and control the work. Use appropriate eye protection and contain cutoffs. Put the iron in its stand and keep combustibles and cables clear."},
    "1.7": {"lesson": "L01-0-06", "prompt": "A switched-off machine has a capacitor and a loaded spring. Describe the purpose of lockout/tagout and what must happen before authorized service.", "model": "Identify electrical and mechanical energy sources, isolate them under the written procedure, apply personal controls as required and address stored energy. Verify effective isolation before work. Restore service only through the authorized release procedure."},
    "1.8": {"lesson": "L12-0-00", "prompt": "A transmitter feeds several antennas on a rooftop. Explain MPE and propose how a supervisor would decide where people can enter.", "model": "Maximum permissible exposure limits depend on frequency, duration and exposure category. Evaluate operating power, duty cycle, antenna patterns, distances and other transmitters under the applicable rules. Use documented boundaries, access controls and approved shutdown where needed."},
    "1.9": {"lesson": "L12-0-00", "prompt": "A fiber appears dark and clipped glass fragments are on a bench. List hazards to eyes and skin and explain the corresponding controls.", "model": "Optical energy may be invisible and can injure eyes. Avoid viewing the end and verify the fiber state with approved equipment under procedure. Glass fragments can puncture skin and enter eyes. Use appropriate protection and collect them into a designated sharps container."},
    "1.10": {"lesson": "L01-0-06", "prompt": "Write a PPE decision for a shop rework task, a site visit near electrical equipment and an optical job. Explain how you select protection.", "model": "Identify the hazard and use engineering and work-practice controls first. Select eye protection and thermal protection for the rework task as required, assessed shock and arc protection for qualified electrical work, and appropriate eye or sharps protection for optical work."},
    "1.10.1": {"lesson": "L01-0-05", "prompt": "A work order names the arc-flash likelihood table and asks for a glove and clothing choice. Explain what information is needed before a qualified worker chooses protection.", "model": "Use the applicable NFPA 70E edition and employer risk assessment. The task, equipment condition, shock exposure and incident energy or permitted PPE-category method govern the required ratings. A likelihood table alone does not specify clothing or authorize the job."},
    "1.10.2": {"lesson": "L12-0-00", "prompt": "A technician works near an antenna for part of a shift. Explain why exposure classification and averaging matter and what documentation sets the allowed limits.", "model": "Exposure evaluation uses applicable RF limits and the correct frequency range, averaging and population category. Public and controlled occupational limits serve different exposure conditions. Follow the employer's documented assessment and applicable regulator or consensus guidance."},
    "1.10.3": {"lesson": "L01-0-06", "prompt": "Give examples of OSHA work-practice obligations for electrical maintenance, ladder use and workplace protection. Describe how a technician can verify what applies.", "model": "Use applicable electrical safe-work and isolation procedures, inspect and use ladders as specified, and follow workplace hazard assessment, training and protection requirements. Check the relevant OSHA standard and site procedure for the activity and industry."},
    "1.11": {"lesson": "L01-0-07", "prompt": "Plan an approved ladder setup for a service location. Explain inspection, footing, angle or locking, access and what changes near exposed electrical hazards.", "model": "Check condition, duty rating and footing. Secure and set the correct ladder geometry or lock the spreaders. Maintain secure contact and keep access clear. Use suitable equipment and maintain required clearances around electrical hazards. Follow applicable ladders and fall-protection rules."},
    "1.12": {"lesson": "L01-0-07", "prompt": "Prepare a departure inspection for a service van carrying a ladder, test instruments and a tablet. Identify hazards during travel and unloading.", "model": "Secure the ladder in an appropriate rack, contain tools and equipment against movement, preserve visibility and distribute load correctly. Set or use screens only as permitted when safely stopped or hands-free by policy. Check overhead clearance and unloading surroundings."},
    "1.13": {"lesson": "L01-0-07", "prompt": "Match ordinary paper, flammable liquid, energized electrical equipment, combustible metal and cooking oil to their fire classes and appropriate extinguisher markings.", "model": "Paper is A, liquid is B, energized equipment is C, combustible metal is D and cooking oil is K. Select an extinguisher specifically rated for the hazard. Metal agents must suit the metal. Follow site procedures and evacuate if conditions exceed training."},
    "1.14": {"lesson": "L01-0-04", "relatedLessons": [["Optical and fiber incident response", "M01", "L12-0-00"]], "prompt": "Give the initial priorities for a suspected live shock, an electrical fire and an eye injury from a fiber fragment. Explain when to hand off to emergency responders.", "model": "For shock, keep clear until safely isolated and call emergency help. For fire, alert and evacuate under site procedure, using trained response only if safe. For a suspected embedded fiber, protect the eye from further contact and get urgent professional help. Follow the dispatcher and site plan."},
    "2.1": {"lesson": "L02-0-03", "prompt": "Draw or describe a simple atom and explain how the charges and relative positions relate to electrons available for conduction.", "model": "Protons are positive and neutrons are neutral in the nucleus. Electrons are negative and occupy states around it. Outer electrons and the material's electronic structure determine how easily charge can move. An ion has unequal proton and electron counts."},
    "2.2": {"lesson": "L07-0-10", "prompt": "Explain what happens when current in a coil increases, then when a magnet moves through an unpowered coil. Include the direction rule for induced effects.", "model": "Current creates a magnetic field. More current generally increases the field before core saturation. Changing magnetic flux produces an induced emf. Its effect opposes the change in flux that produced it, consistent with Lenz's law."},
    "2.2.1": {"lesson": "L07-0-10", "prompt": "Compare the field of a permanent magnet, a steady-current solenoid and a changing-current solenoid. Sketch the field behavior and explain the relevant difference.", "model": "A permanent magnet has a persistent dipole field. A DC solenoid has a field sustained by current, with direction set by the winding and current. A varying solenoid field changes flux and can induce voltage nearby. Outside a dipole, field lines run from north to south and close through the material."},
    "2.2.2": {"lesson": "L07-0-10", "prompt": "Run two paper thought experiments with a conductor next to a compass and a coil next to a moving magnet. Predict what changes when current or motion reverses.", "model": "Reversing conductor current reverses the magnetic field direction. Reversing the magnet motion reverses the change in linked flux and thus the induced polarity. A stationary magnet and stationary coil produce no sustained emf from steady flux."},
    "2.3": {"lesson": "L07-0-10", "prompt": "Choose four technician applications of magnetic fields and explain what magnetism does in each.", "model": "A relay uses force to move contacts. A motor uses forces to produce torque. A transformer uses changing linked flux to transfer energy. An inductive sensor detects changes in field or coupling. Match the function to its input and output."},
    "2.4": {"lesson": "L02-0-07", "prompt": "Give an electrical example for light, heat, motion and signal processing. Identify what changes form or is controlled in each case.", "model": "An LED converts electrical input to light and heat. A resistor heater dissipates power as heat. A motor delivers mechanical work from electrical energy. An amplifier uses supply energy to reproduce a signal at greater amplitude within its limits."},
    "2.5": {"lesson": "L07-0-01", "prompt": "Compare one motor and one generator using a sketch of a coil and magnetic field. Explain where electrical and mechanical energy enter and leave.", "model": "A motor drives current through conductors in a field to create torque. A generator moves conductors relative to a field, changing linked flux and inducing emf. A connected load can draw current and impose counter-torque. Energy losses occur in both."},
    "2.5.1": {"lesson": "L07-0-01", "relatedLessons": [["Generator and motor variants in EM5", "M09", "L07-0-00"]], "prompt": "Open ETA’s EM5 outline. Find one motor or generator topic that extends this lesson, then explain where it would change a troubleshooting decision.", "model": "A useful note names a specific EM5 entry, identifies a new distinction or test condition and connects it to a safe technician decision. This entry directs you to an additional ETA source.", "kind": "reference"},
    "2.6": {"lesson": "L01-0-09", "prompt": "A 6 V source drives a 1 kΩ resistor. Define voltage, current and resistance using the circuit, and predict what changes if resistance doubles.", "model": "Voltage is energy per charge across two points. Current is charge flow per time through the branch. Resistance relates voltage to current for the ohmic load. At fixed 6 V, 6 mA falls to 3 mA when resistance doubles.", "values": [{"label": "Initial current", "unit": "mA", "value": 6.0, "tolerance": 1e-07}, {"label": "Current with doubled resistance", "unit": "mA", "value": 3.0, "tolerance": 1e-07}]},
    "2.7": {"lesson": "L02-0-06", "prompt": "Select resistor materials or construction for a precise small-signal reference, a high-dissipation load and a low-cost general position. Explain each choice.", "model": "Metal film suits many precision, low-noise positions. A properly rated wirewound or power construction handles high dissipation, with parasitics checked. Carbon film fits many general positions. Check tolerance, power, temperature coefficient and frequency behavior."},
    "2.8": {"lesson": "L07-0-04", "prompt": "Explain capacitance physically. Match ceramic, film and electrolytic parts to three jobs and compare dielectric, construction and polarity.", "model": "Capacitors store field energy across a dielectric. Small ceramic parts can decouple fast switching. Film parts suit many stable timing or signal uses. Electrolytics supply larger capacitance for low-frequency energy storage and often require correct polarity. Check voltage and frequency limits."},
    "2.9": {"lesson": "L07-0-05", "prompt": "Sketch a coil and explain why changing its current induces a voltage. Compare air, ferrite and laminated metal cores and name an application for each.", "model": "Current creates flux through turns. Changing current changes flux and produces opposing induced voltage. Air avoids core saturation, ferrite suits many high-frequency inductors and laminated magnetic material reduces eddy losses in low-frequency cores. Device ratings and core losses govern choice."},
    "2.10": {"lesson": "L06-0-00", "prompt": "Compare an ideal resistor, inductor and capacitor at one AC frequency. Describe dissipation, impedance dependence and whether branch current leads or lags.", "model": "A resistor dissipates power and has in-phase voltage and current. Ideal L has X = 2πfL and current lags 90°. Ideal C has reactance magnitude 1/(2πfC) and current leads 90°. Ideal reactive elements exchange stored energy with the source."},
    "2.11": {"lesson": "L06-0-01", "prompt": "A series network has 30 Ω resistance, 70 Ω inductive reactance and 30 Ω capacitive reactance. Derive its impedance and describe its effect on current.", "model": "Subtract the capacitive magnitude from the inductive value to get +40 Ω net reactance. Z = 30 + j40 Ω, magnitude 50 Ω, angle about +53°. Source current lags voltage and its magnitude is the source rms voltage divided by 50 Ω.", "values": [{"label": "Impedance magnitude", "unit": "Ω", "value": 50.0, "tolerance": 1e-07}]},
    "2.12": {"lesson": "L02-0-07", "prompt": "Classify a cell, a photovoltaic panel, a utility alternator and a rectifier with a filter by energy origin and likely output.", "model": "A cell converts chemical energy to DC. A photovoltaic panel produces DC from light. A rotating alternator generates AC from mechanical input. A rectifier/filter derives DC with some ripple from an AC input."},
    "2.12.1": {"lesson": "L04-0-08", "prompt": "A centered sinusoid reaches +8 V and −8 V. Find peak, peak-to-peak and RMS and state why the RMS rule depends on waveform shape.", "model": "Peak is 8 V, peak-to-peak is 16 V and RMS is 8/√2 ≈ 5.66 V. RMS is a power-equivalent measure. The √2 relationship applies to a centered sine.", "values": [{"label": "Peak", "unit": "V", "value": 8.0, "tolerance": 1e-07}, {"label": "Peak-to-peak", "unit": "V", "value": 16.0, "tolerance": 1e-07}, {"label": "RMS", "unit": "V", "value": 5.66, "tolerance": 0.02}]},
    "2.12.2": {"lesson": "L03-0-09", "prompt": "A pulse train is high for 25 µs in every 100 µs period. Calculate duty cycle and repetition frequency. Explain the difference between pulse width and period.", "model": "Pulse width is the 25 µs high interval. Period is 100 µs between successive like edges. Duty cycle is 25% and frequency is 1/(100 µs) = 10 kHz.", "values": [{"label": "Duty cycle", "unit": "%", "value": 25.0, "tolerance": 1e-07}, {"label": "Frequency", "unit": "kHz", "value": 10.0, "tolerance": 1e-07}]},
    "2.13": {"lesson": "L01-0-01", "prompt": "Write the voltage, current and resistance rearrangements, then derive the three equivalent DC power equations for an ohmic resistor.", "model": "V = IR, I = V/R and R = V/I. Start with P = VI. Substitute V = IR to get P = I²R and substitute I = V/R to get P = V²/R."},
    "2.13.1": {"lesson": "L01-0-01", "prompt": "An 18 V supply is across a 3 kΩ resistor. Find I and P. Use your results to recover the resistor value and voltage with independent rearrangements.", "model": "I = 18/3000 = 6 mA, and P = 18 × 0.006 = 108 mW. R = V/I = 3000 Ω and V = IR = 18 V. Keep current in amperes when using ohms and volts.", "values": [{"label": "Current", "unit": "mA", "value": 6.0, "tolerance": 1e-07}, {"label": "Power", "unit": "mW", "value": 108.0, "tolerance": 1e-07}]},
    "2.14": {"lesson": "L01-0-02", "prompt": "A 12 V device draws 0.40 A for 3 h. Compute power and energy and explain how the draw informs supply and resistor ratings.", "model": "Power is 4.8 W and energy is 14.4 Wh or 51,840 J. A supply needs the required voltage and adequate continuous current and margin for transients. Choose component dissipation ratings using its own loss, thermal limits and specified derating.", "values": [{"label": "Power", "unit": "W", "value": 4.8, "tolerance": 1e-07}, {"label": "Energy", "unit": "Wh", "value": 14.4, "tolerance": 1e-07}]},
    "3.1": {"lesson": "L07-0-09", "prompt": "Identify suitable resistor types for a feedback trim, a heater load, a fixed bias network and a temperature measurement. Justify each.", "model": "Use a potentiometer for feedback trim, a rated power resistor for a heater load, a suitable fixed-value resistor for bias and a thermistor or other specified sensor for temperature. Check ratings and integration."},
    "3.1.1": {"lesson": "L02-0-06", "prompt": "Explain where carbon film, metal film, wirewound, a potentiometer, a rheostat and a thermistor belong. Explain what fixed value tells you about construction.", "model": "Carbon film and metal film are fixed resistor constructions, with metal film commonly favored for precision. Wirewound can handle power with inductance considered. A potentiometer has a movable divider tap. A rheostat varies series resistance, generally with two terminals. A thermistor responds to temperature. Fixed value describes behavior."},
    "3.1.2": {"lesson": "L02-0-03", "prompt": "Read brown–black–orange–gold and an SMD marked 472. Explain what markings can and cannot establish about material composition.", "model": "The banded value is 10 kΩ ±5% and the standard 472 marking is 4.7 kΩ. The marking code identifies value and sometimes tolerance. Use package and manufacturer data to confirm construction such as carbon film, metal film or wirewound."},
    "3.1.3": {"lesson": "L02-0-06", "prompt": "Sketch a divider with an NTC thermistor below a fixed resistor. Explain how warming changes the voltage at the junction and name a practical use.", "model": "As temperature rises, an NTC's resistance falls. In this orientation the lower leg shrinks, so the tap voltage falls for fixed supply and negligible load. A controller may infer temperature or trigger an alarm from the measured tap voltage."},
    "3.1.4": {"lesson": "L02-0-02", "prompt": "A 10 kΩ linear pot sits across 10 V with its wiper 40% from the grounded end. Calculate the unloaded output and the output with a 4 kΩ load to ground.", "model": "The unloaded lower leg is 4 kΩ and upper is 6 kΩ, so output is 4 V. With a 4 kΩ load the lower equivalent is 2 kΩ, so output is 10 × 2/(6 + 2) = 2.5 V.", "values": [{"label": "Unloaded wiper voltage", "unit": "V", "value": 4.0, "tolerance": 1e-07}, {"label": "Loaded wiper voltage", "unit": "V", "value": 2.5, "tolerance": 1e-07}]},
    "3.2": {"lesson": "L07-0-04", "prompt": "Name useful capacitor types for bulk filtering, stable timing, high-frequency decoupling and a tuning circuit. State one selection constraint for each.", "model": "Electrolytic for bulk filtering and polarity/ripple rating, film for stable timing and tolerance, ceramic for high-frequency decoupling and dielectric/voltage behavior, and variable capacitor or varactor for tuning range and circuit bias."},
    "3.2.1": {"lesson": "L07-0-04", "prompt": "Describe three ways to change capacitance in a circuit. Use C = εA/d to explain one mechanical method.", "model": "Changing plate overlap A or spacing d alters capacitance. A different dielectric changes ε. A reverse-biased varactor changes its depletion width with voltage. Switching capacitors into a network changes effective capacitance."},
    "3.2.2": {"lesson": "L02-0-03", "prompt": "Define charge and the coulomb, then calculate the charge moved by 2 mA for 15 s and the charge on a 10 µF capacitor at 5 V.", "model": "A coulomb is one ampere-second. Q = It gives 0.030 C for the current. Q = CV gives 50 µC on the magnitude of either ideal capacitor plate, with opposite signs.", "values": [{"label": "Charge moved", "unit": "mC", "value": 30.0, "tolerance": 1e-07}, {"label": "Magnitude of capacitor charge", "unit": "µC", "value": 50.0, "tolerance": 1e-07}]},
    "3.3": {"lesson": "L07-0-05", "prompt": "Compare air-core, ferrite-core and iron-core inductors. Choose likely applications and explain why each core is used.", "model": "Air avoids magnetic saturation and core loss in some RF applications. Ferrite increases inductance and controls losses for specified higher frequencies. Laminated iron or iron-based cores can suit lower-frequency power tasks. Select based on frequency, required inductance, current and losses."},
    "3.3.1": {"lesson": "L07-0-05", "prompt": "Holding turns and core fixed where possible, explain how winding diameter and wire gauge affect an inductor. Include the qualification on geometry.", "model": "For comparable solenoid geometry, larger cross-sectional area tends to increase inductance. Thicker wire lowers DC resistance and may allow more current, but changes winding size, spacing and possible turn count. Self-capacitance and frequency losses depend on actual geometry."},
    "3.4": {"lesson": "L07-0-11", "prompt": "Choose transformer types for line isolation, changing a ratio, matching impedance and sensing current. State how their uses or winding designs differ.", "model": "An isolation transformer has separate windings chosen for an insulation rating. A step transformer changes voltage by turns ratio. A matching transformer reflects impedance by the square of that ratio. A current transformer reproduces current by ratio into an appropriate burden."},
    "3.4.1": {"lesson": "L07-0-11", "prompt": "An ideal transformer has 600 primary turns and 150 secondary turns. Compute secondary voltage for 48 V AC and compare currents for equal input/output power.", "model": "The ratio is 1/4 so secondary voltage is 12 V AC. Ignoring losses, secondary current can be four times primary current for equal power. With reversed winding roles the ratio steps voltage up, subject to ratings.", "values": [{"label": "Secondary RMS voltage", "unit": "V", "value": 12.0, "tolerance": 1e-07}]},
    "3.4.2": {"lesson": "L07-0-05", "prompt": "Explain how a solid iron core can heat in a changing magnetic field and how laminations help. Compare this with the job of ferrite at higher frequencies.", "model": "Changing flux induces currents in conductive core loops. Thin insulated laminations interrupt large eddy-current paths and reduce losses. Ferrite's higher electrical resistivity helps at many higher frequencies, with material-dependent permeability and loss limits."},
    "3.5": {"lesson": "L08-0-05", "prompt": "Choose devices for a small-signal amplifier, a high-impedance switch gate and a higher-voltage power stage. State what must be checked for bias or drive.", "model": "A BJT can suit linear amplification with established base/emitter and collector bias. A MOSFET has a high DC gate impedance, with drive voltage and gate charge checked. An IGBT can suit some high-voltage stages, with gate drive, switching loss and current ratings verified."},
    "3.5.1": {"lesson": "L10-0-06", "prompt": "Explain FET, MOSFET, CMOS, IGBT and Darlington operation in a parts-selection note. Give one appropriate application or tradeoff for each.", "model": "A FET controls channel current with an electric field. A MOSFET uses an insulated gate. CMOS pairs complementary MOS devices for logic. IGBTs combine insulated-gate control and bipolar conduction for some power switches. Darlington BJTs multiply current gain and introduce extra voltage drops."},
    "3.5.2": {"lesson": "L10-0-04", "prompt": "Classify bias in an NPN with V_B = 1.7 V and V_E = 1.0 V, a PNP with V_E = 5 V and V_B = 4.3 V, an n-JFET with V_GS = −2 V and an enhancement n-MOSFET with V_GS = 0 V. State what still must be checked.", "model": "Both BJT emitter junctions are forward biased about 0.7 V. Collector voltage and load determine the operating region. The JFET gate is reverse biased relative to its source, with channel current set by its parameters. The enhancement MOSFET is off in the ideal DC model at zero gate-source voltage."},
    "3.5.3": {"lesson": "L10-0-00", "prompt": "Define BJT alpha and beta from I_C, I_B and I_E. Compare enhancement and depletion behavior at zero gate bias.", "model": "β = I_C/I_B and α = I_C/I_E, with I_E = I_C + I_B in magnitude. An enhancement MOSFET normally has no strong conducting channel at V_GS = 0. A depletion device has a channel at zero gate bias and suitable bias can reduce conduction."},
    "3.6": {"lesson": "L08-0-02", "prompt": "Identify a two-terminal breakover device and two gated devices in a power-switching block. Choose a likely application for each.", "model": "A DIAC provides bilateral breakover and can initiate a TRIAC gate pulse. A TRIAC controls both AC half-cycles. An SCR conducts in the forward direction once triggered and is used for controlled rectification or latching control."},
    "3.6.1": {"lesson": "L08-0-02", "prompt": "Explain how a DIAC, TRIAC and SCR turn on and stop conducting. Distinguish polarity and the roles of triggering and holding current.", "model": "A DIAC breaks over in either direction. A TRIAC is gate-controlled for bidirectional conduction. A forward-biased SCR is triggered at its gate and latches. After latching each device stops when current falls sufficiently below its holding level under the applicable commutation conditions."},
    "3.6.2": {"lesson": "L08-0-02", "prompt": "Compare an SCR with a diode, an ordinary BJT and a TRIAC for a switching application.", "model": "A diode has two terminals and conducts according to bias. A BJT's collector current depends on base drive in its normal switching use. An SCR is gated and latches one forward path. A TRIAC provides bidirectional AC switching."},
    "3.7": {"lesson": "L08-0-01", "prompt": "Identify silicon rectifier, Schottky, germanium, LED, photodiode and Zener parts by intended job. Give one identifying behavior for each.", "model": "Silicon rectifies general signals or power. Schottky offers low forward drop and fast majority-carrier switching. Germanium was common in weak-signal detection. LEDs emit light, photodiodes respond to light, and Zeners are selected for an intended reverse breakdown voltage."},
    "3.7.1": {"lesson": "L08-0-01", "prompt": "Choose a diode for rectification, fast low-drop switching, legacy detection, indication, light sensing and a voltage reference. Explain the operating region.", "model": "Use a rated silicon rectifier forward biased for rectification, Schottky for fast low-drop switching, and a compatible germanium detector in legacy work. A forward LED emits. A photodiode gives photocurrent under light. A Zener reference uses controlled reverse breakdown and current limiting."},
    "3.7.2": {"lesson": "L08-0-03", "prompt": "A 5 V supply feeds 1 kΩ and a forward diode. Compare current and diode power for assumed drops of 0.7 V silicon and 0.3 V germanium. State when the model can fail.", "model": "Silicon gives 4.3 mA and about 3.0 mW. Germanium gives 4.7 mA and about 1.41 mW. Diode drop and leakage depend on current, temperature and the device. Use ratings or measured conditions for real diagnosis.", "values": [{"label": "Silicon current", "unit": "mA", "value": 4.3, "tolerance": 1e-07}, {"label": "Silicon diode power", "unit": "mW", "value": 3.01, "tolerance": 0.03}, {"label": "Germanium current", "unit": "mA", "value": 4.7, "tolerance": 1e-07}, {"label": "Germanium diode power", "unit": "mW", "value": 1.41, "tolerance": 0.02}]},
    "3.7.3": {"lesson": "L08-0-05", "prompt": "A 5.1 V Zener uses a 390 Ω series resistor from 9 V and has a 3 mA load. Estimate Zener current and power, then name rating checks.", "model": "Series current is (9 − 5.1)/390 = 10 mA. About 7 mA remains in the Zener and power is about 35.7 mW. Check current at input and load extremes, test-current conditions, tolerance and thermal power rating.", "values": [{"label": "Zener current", "unit": "mA", "value": 7.0, "tolerance": 1e-07}, {"label": "Zener power", "unit": "mW", "value": 35.7, "tolerance": 0.1}]},
    "3.8": {"lesson": "L10-0-02", "prompt": "Compare a microprocessor, a logic IC, an op-amp and a regulator. Describe how you find a specific part’s power, ground and functional pins.", "model": "A processor executes instructions, logic implements digital functions, an op-amp processes analog differences with feedback and a regulator controls supply voltage. Use the exact part/package data sheet and correct view and pin-one index rather than transferring a pinout across packages."},
    "3.9": {"lesson": "L07-0-02", "prompt": "Select mechanical, reed, solid-state and latching relays for four example jobs and state an operating difference.", "model": "Mechanical contacts can switch isolated loads and wear. Reed relays suit many small signal paths with sealed contacts. Solid-state relays avoid contact bounce and have leakage and thermal limits. Latching relays retain state after the switching command ends."},
    "3.9.1": {"lesson": "L07-0-02", "prompt": "Describe the continuity from common to NC and NO for an ordinary changeover relay when de-energized and when energized.", "model": "Common connects to NC in the de-energized state and switches to NO when the coil actuates. Confirm the diagram's reference state. A maintained or latching relay needs its own state conventions."},
    "3.9.2": {"lesson": "L07-1-04", "prompt": "A relay diagram shows a winding, two switches and a dotted line between them. Identify the coil, contacts and meaning of the dotted line.", "model": "The winding across the designated drive terminals is the coil. The switches are the separate contacts. The dotted line denotes mechanical linkage, with no direct electrical connection indicated."},
    "3.9.3": {"lesson": "L07-0-08", "prompt": "Explain why the same OFF leakage, ON voltage, switching life and noise assumptions cannot be used for a solid-state and an electromechanical relay.", "model": "Solid-state relays can have off-state leakage, an on-state drop and heat without mechanical wear or bounce. Mechanical relays have moving contacts with bounce and finite contact life, and usually very low open-contact leakage within their ratings."},
    "4.1": {"lesson": "L02-0-13", "prompt": "Sketch a single-load circuit, a series divider and parallel loads on a DC source. Describe the current paths and the voltage relationship in each.", "model": "A single load sees source voltage through a closed path. Series elements carry the same current and split voltage by resistance. Parallel branches share the same two nodes and voltage, and their currents sum at the source."},
    "4.2": {"lesson": "L06-0-03", "prompt": "Compare an R load, RL load, RC load and resonant RLC load on sinusoidal AC. Predict the current phase and one equipment example.", "model": "R current is in phase. A series RL load makes current lag, as in an inductive coil. A series RC load makes current lead, as in a coupling/timing network. Series resonance cancels reactance, useful for frequency selection."},
    "4.3": {"lesson": "L06-0-03", "prompt": "Describe how series RLC can select a frequency and what R changes. Predict current below, at and above resonance.", "model": "All components carry the same current. At resonance X_L and X_C cancel and current peaks for fixed source voltage. Below resonance current leads and above it lags. Resistance limits the peak and changes the bandwidth."},
    "4.4": {"lesson": "L06-0-02", "prompt": "A resistance, inductor and capacitor are parallel across a sine source. Explain branch voltages, source current addition and the usefulness of a parallel resonant load.", "model": "All branches see equal voltage. Add in-phase resistance current to the signed reactive currents as phasors. At reactive cancellation a parallel tank can show high input impedance and help select frequency."},
    "4.5": {"lesson": "L04-0-02", "prompt": "Explain why a device can produce periodic voltage with no periodic input and why a crystal is used in precision clocks.", "model": "An oscillator uses a gain and feedback or switching mechanism sustained by energy from the supply. A quartz crystal's mechanical resonance gives a sharply frequency-selective response that stabilizes the clock."},
    "4.6": {"lesson": "L11-0-09", "prompt": "Classify a crystal clock, a free-running two-state circuit, a one-shot and a latch. Explain how the terms oscillator and multivibrator relate.", "model": "The crystal clock oscillates continuously. An astable multivibrator also oscillates by switching states. A monostable produces one timed pulse after a trigger. A bistable has two stable states and holds a selected state."},
    "4.7": {"lesson": "L06-0-03", "prompt": "A series network has X_L = 25 Ω and X_C magnitude 40 Ω. Classify it, state current phase, then explain the effect of making the two reactances equal.", "model": "The net reactance is −15 Ω, so it is capacitive and current leads. Equal reactance magnitudes cancel in series. The remaining impedance is resistive and voltage and current are in phase in the ideal model.", "values": [{"label": "Net reactance including sign", "unit": "Ω", "value": -15.0, "tolerance": 1e-07}]},
    "4.8": {"lesson": "L06-0-05", "prompt": "Calculate the ideal resonant frequency of 10 mH and 100 nF. Explain how the calculation follows from reactive cancellation.", "model": "At resonance 2πfL = 1/(2πfC), so f = 1/(2π√LC). With L = 0.010 H and C = 10⁻⁷ F, f is about 5.03 kHz. The source current behavior depends on series or parallel topology.", "values": [{"label": "Resonant frequency", "unit": "kHz", "value": 5.03, "tolerance": 0.03}]},
    "4.9": {"lesson": "L06-0-04", "prompt": "Convert 12 − j5 Ω into polar form. Explain where the resistive and reactive axes lie and what the sign tells you.", "model": "Magnitude is √(144 + 25) = 13 Ω. Angle is atan2(−5,12) ≈ −22.6°. The real axis is resistance and negative imaginary direction is net capacitive reactance.", "values": [{"label": "Magnitude", "unit": "Ω", "value": 13.0, "tolerance": 1e-07}, {"label": "Phase angle", "unit": "°", "value": -22.6, "tolerance": 0.2}]},
    "4.10": {"lesson": "L02-0-01", "prompt": "A node gets 8 mA and delivers 3 mA along one branch. A separate loop has 12 V supply and a measured 5 V drop. Use both Kirchhoff laws and explain how measurement can flag a fault.", "model": "KCL gives 5 mA in the remaining branch if those are the only paths. KVL gives 7 V in the rest of the loop with correct signs. A mismatch can reveal an omitted path, incorrect reference or measurement error, or a fault.", "values": [{"label": "Remaining branch current", "unit": "mA", "value": 5.0, "tolerance": 1e-07}, {"label": "Remaining loop voltage", "unit": "V", "value": 7.0, "tolerance": 1e-07}]},
    "4.11": {"lesson": "L06-0-03", "prompt": "Compare a simple RC high-pass used as a differentiator and an RC low-pass used as an integrator. Predict their output to a square wave in appropriate frequency regimes.", "model": "With short time constant relative to the pulse spacing and output across R, edges appear as decaying positive and negative pulses. With long time constant for the input variation and output across C, the waveform is smoothed and can approach a ramp over each half-cycle. State the approximation limits."},
    "4.12": {"lesson": "L11-0-05", "prompt": "Draw a PLL block chain and explain the roles of phase comparison, loop filter, oscillator and optional divider during lock.", "model": "A detector compares reference phase with the divided feedback. A filter smooths the error signal and affects loop response. The voltage-controlled or digitally controlled oscillator changes frequency. At lock, the feedback tracks and the divider sets the output ratio."},
    "4.13": {"lesson": "L06-0-02", "prompt": "For removing high-frequency noise, rejecting one interference band and passing a narrow channel, choose three filter responses and describe what each does.", "model": "Low-pass preserves contents below its cutoff region. Notch or band-stop attenuates a band while passing other frequencies. Band-pass passes the desired channel while attenuating frequencies outside it. Actual transition, phase and loss depend on design."},
    "4.14": {"lesson": "L04-0-08", "prompt": "Identify the job of a limiter, Schmitt trigger and pulse differentiator. Predict which can turn a noisy threshold crossing into a clean state transition.", "model": "A limiter clips amplitude. A Schmitt trigger has hysteresis and can suppress chatter from small noise around a threshold. A differentiating network emphasizes edges and produces pulses under appropriate conditions."},
    "4.15": {"lesson": "L04-0-00", "prompt": "A resonant circuit is centered at 100 kHz with half-power points at 95 and 105 kHz. Calculate bandwidth and loaded Q. Explain the effect of larger Q.", "model": "Bandwidth is 10 kHz and Q = f₀/BW = 10. With the same center frequency, larger Q means narrower fractional bandwidth and generally sharper selectivity.", "values": [{"label": "Bandwidth", "unit": "kHz", "value": 10.0, "tolerance": 1e-07}, {"label": "Loaded Q", "unit": "", "value": 10.0, "tolerance": 1e-07}]},
    "4.16": {"lesson": "L11-0-06", "prompt": "Explain the direct and converse piezoelectric effects. Describe why each matters in an oscillator or sensor.", "model": "Mechanical stress can generate an electric charge, and an applied field can deform the material. Repeated deformation around a mechanical resonance gives a sharp electrical response in a crystal oscillator. Stress-induced charge is useful in vibration sensing."},
    "4.17": {"lesson": "L02-0-14", "prompt": "A 12 V source feeds 1 kΩ in series with two parallel 2 kΩ resistors. Calculate total resistance, each voltage drop and branch currents.", "model": "The parallel pair is 1 kΩ, so total resistance is 2 kΩ and source current is 6 mA. The series and parallel equivalents each drop 6 V. Each equal 2 kΩ branch carries 3 mA.", "values": [{"label": "Equivalent resistance", "unit": "kΩ", "value": 2.0, "tolerance": 1e-07}, {"label": "Source current", "unit": "mA", "value": 6.0, "tolerance": 1e-07}, {"label": "Current in each parallel resistor", "unit": "mA", "value": 3.0, "tolerance": 1e-07}]},
    "5.1": {"lesson": "L12-0-00", "prompt": "Inspect a paper solder-station setup with a hot iron, nearby cleaner and a customer PCB. Identify the burn, fire and product-damage risks and controls.", "model": "Use an appropriate stand and keep the cord and hand path clear. Separate heat from combustibles and flammable cleaners. Protect the approved isolated board with the specified ESD and temperature controls. Follow work instructions and ventilation requirements."},
    "5.2": {"lesson": "L12-0-00", "prompt": "Explain what the visible fume over ordinary hand soldering usually comes from. Name a route of lead exposure, a health effect and controls for each exposure.", "model": "Heated flux produces fumes that can irritate the airways and may sensitize workers. Use suitable fume extraction. Lead-bearing residue can transfer from hands to the mouth and lead can harm the nervous system. Follow hygiene rules and keep food away from the work area."},
    "5.3": {"lesson": "L29-0-02", "prompt": "List ways solder or flux can spatter and explain one preventive control for each. Include personal protection.", "model": "Moisture, excessive heat and abrupt application of flux or solder can cause spatter. Keep materials dry and use specified temperature and controlled application. Wear suitable eye protection and keep faces and nearby parts clear of the hazard."},
    "5.4": {"lesson": "L12-0-06", "prompt": "Explain what flux does during soldering and compare rosin, water-soluble and no-clean flux choices for an electronics assembly.", "model": "Flux helps remove or disrupt oxides and allows wetting. Different flux systems vary in activity, residue and cleaning requirements. Water-soluble residues often require thorough cleaning. No-clean and rosin residue choices depend on the process requirements. Use electronics-approved materials."},
    "5.5": {"lesson": "L29-0-00", "prompt": "Compare typical tin-lead and lead-free electronic solders and explain what determines the correct alloy and flux for a repair.", "model": "Tin-lead alloys often melt at lower temperatures and may be specified for some legacy assemblies. Tin-silver-copper alloys are common lead-free choices and typically require a different thermal profile. Follow the approved alloy, compatibility, regulation and process documentation."},
    "5.6": {"lesson": "L12-0-03", "prompt": "Draw a lead with a heat shunt and explain when the clip protects a component and when it can make joint heating harder.", "model": "A clip between the joint and sensitive component body conducts some heat away. It can protect the part during an approved hand procedure. Extra thermal mass changes the joint heat balance, so use the specified tools and temperature profile and verify wetting."},
    "5.7": {"lesson": "L12-0-02", "prompt": "A joint moves intermittently and solder appears poorly bonded to the pad. Identify signs of a cold or poorly wetted joint and distinguish appearance evidence from root cause.", "model": "Look for failure to wet the pad or lead, disturbance or cracking, and an unreliable electrical connection. Insufficient heat, oxidation or movement during solidification can contribute. A dull finish alone can be normal for some alloys. Compare against workmanship criteria."},
    "5.8": {"lesson": "L12-0-02", "prompt": "Compare a sound, wetted termination with a lifted pad, an open fillet and a solder bridge. Describe the mechanical and electrical evidence you would expect.", "model": "A good joint has appropriate wetting, geometry and bond per criteria, with correct net continuity and no unintended shorts. A lifted pad compromises attachment and possibly continuity. An open fillet can leave an intermittent connection. A bridge can short adjacent nets."},
    "5.8.1": {"lesson": "L12-0-04", "prompt": "Prepare a paper handling plan for a small SMT part, a moisture-sensitive BGA and a board with gold fingers. Compare orientation, handling and inspection.", "model": "Use ESD controls and package documentation to establish SMT orientation and process settings. For BGA, verify moisture exposure and profile, and use approved methods to assess hidden joints. Handle gold fingers without touching or abrading contact surfaces and use approved cleaning."},
    "5.8.2": {"lesson": "L12-0-04", "prompt": "Classify a lifted SMT land, a damaged BGA land, an open plated-through barrel and a broken exposed trace. Give the repair type and acceptance evidence for each on an approved training board.", "model": "Match land reconstruction and adhesion to the lifted SMT pad. BGA land repair generally needs specialist equipment and hidden-joint verification. A barrel repair must restore required layer connections. A trace repair restores the conductor path. Check insulation, continuity, net integrity and mechanical acceptance under procedure."},
    "5.9": {"lesson": "L29-0-02", "prompt": "Write a care checklist for an iron tip, hand suction tool, vacuum station and solder braid before and after work.", "model": "Use compatible tips and keep them clean and tinned per instructions. Cool and isolate tools before manufacturer-approved service. Clean suction chambers, nozzles or filters as specified. Keep braid dry and uncontaminated and dispose of residues in the designated stream."},
    "5.10": {"lesson": "L12-0-08", "prompt": "Explain what must happen to remove solder from a pad or through-hole without damaging the board. Identify signs that warrant stopping.", "model": "The solder is heated under approved limits, then removed by wicking or suction chosen for the joint. Keep force and thermal exposure controlled. Stop if solder remains adhered, a land begins lifting or a plated barrel shows damage. Inspect the land and circuit afterward."},
    "5.11": {"lesson": "L12-0-08", "prompt": "Choose among braid, a hand pump, a heated vacuum tool and a rework station for four example jobs. Explain the mechanism and practical limits.", "model": "Braid uses capillary action for accessible excess. A hand pump uses a suction pulse suitable for some larger joints. A heated vacuum tool can remove solder from appropriate through-holes. Controlled rework equipment suits approved SMT removal profiles. Follow board and package procedures."},
    "5.12": {"lesson": "L12-0-08", "prompt": "On an approved isolated practice board with qualified supervision, demonstrate removing excess solder with wick. For paper rehearsal, describe your sequence, stopping point and inspection.", "model": "Use specified equipment and materials. Demonstrate controlled heat transfer and wicking without pulling adhered braid or disturbing the land. Verify the pad and surrounding net afterward. Record before and after evidence and qualified observation for the physical demonstration.", "kind": "observed"},
    "6.1": {"lesson": "L13-0-03", "prompt": "Sketch and label schematic symbols for a resistor, capacitor, inductor, diode, ground/reference, switch and fuse. State a visual cue for each.", "model": "A resistor is commonly zigzag or rectangular. Capacitor plates are separated. An inductor uses loops. A diode marks its cathode with a bar. Ground/reference has a designated symbol. Switch contacts show a break or selected position. A fuse is drawn in series with the protected path. Follow the drawing legend."},
    "6.2": {"lesson": "L13-0-00", "prompt": "A device accepts sound but drives no speaker. Draw an input, preamp, power amp, load and supply block diagram. Show how a block-level test narrows the fault.", "model": "Trace the signal in order and check supply to the relevant blocks. A correct preamp output with absent power-amp output narrows the investigation to the power stage, its load, supply or connections. A block diagram describes functions and signal paths."},
    "6.3": {"lesson": "L13-0-06", "prompt": "Explain what drawing would help identify connector pin routing, calculate amplifier behavior and understand product-level signal flow.", "model": "A wiring diagram shows physical connections and terminals. A schematic shows circuit topology and relationships. A block diagram shows functional sections and the paths between them."},
    "6.4": {"lesson": "L13-0-04", "prompt": "Choose three test points for a source, filter and amplifier signal chain. Mark their reference and explain what a measured change isolates.", "model": "Label a reference and choose accessible specified points at filter input/output and amplifier output. Check the expected DC and AC quantities and loading. A correct signal upstream and a changed signal downstream helps isolate the affected stage."},
    "6.5": {"lesson": "L13-0-03", "prompt": "Read a drawing with repeated net names, intersecting wires, reference designators and an off-page connector. Explain how each convention is interpreted.", "model": "Matching net labels indicate common connectivity when used by that drawing. Distinguish a junction marker from a crossing. Reference designators identify components. Off-page markers direct you to a named net and sheet. Use the sheet's legend and revision."},
    "6.6": {"lesson": "L13-0-04", "prompt": "Write a hypothetical signal-tracing plan for a known low-voltage signal that disappears between system input and output. Include expected readings and tool selection.", "model": "Use a known input, verify power/reference, then compare signal at selected stages using an appropriate probe and instrument. Consider whether the signal is AC, DC, pulse or RF and whether the tool loads it. Isolate the first divergence and verify it with a second observation."},
    "6.7": {"lesson": "L13-0-06", "prompt": "Describe the roles of hot, neutral, equipment grounding, branch circuit protection and receptacle polarity. Explain how that knowledge informs a technician's decision at an unfamiliar site.", "model": "Hot supplies power, neutral is an intended return in applicable systems, and equipment grounding provides a fault path. Branch protection coordinates with the installation. Polarity and protective connections affect safety. Report suspect wiring and leave installation and testing of exposed circuits to qualified personnel."},
    "6.8": {"lesson": "L13-0-05", "prompt": "A board output is dead but its supply is present. Explain how to use its schematic to distinguish an upstream signal fault, an open connector and a shorted load.", "model": "Identify known-good points and the actual net endpoints. Compare staged observations under a suitable procedure. Check connector continuity and separable loads under isolated conditions as appropriate. Document test points, references and why a failure fits the measured pattern."},
    "6.9": {"lesson": "L13-0-05", "prompt": "Draw a flowchart for a no-start complaint with a supply check, signal check and an escalation branch. Explain what each box and arrow means.", "model": "Use a start, action and decision symbols as appropriate. Label each decision outcome and define what is tested, expected and next. Good power sends the process toward signal checks. A hazardous, inconclusive or out-of-scope finding goes to escalation."},
    "6.10": {"lesson": "L13-0-05", "prompt": "A data sheet gives top-view and board-view drawings of an IC. Explain how to establish pin 1, identify power and ground, and trace a signal through the schematic.", "model": "Use the exact package marking and the view legend. Identify supply, ground and signal pins by number and function, then trace matching schematic nets and connector pins. Check the footprint orientation before deciding a wiring fault exists."},
    "7.1": {"lesson": "L19-0-03", "prompt": "List common wire constructions for a fixed installation, moving harness, twisted pair, shielded signal cable and coax. Explain key structural differences.", "model": "Solid conductors retain shape, stranded conductors tolerate flex, twisted pairs control coupling, shielded cable adds a conductor around signals and coax has concentric inner conductor, dielectric and shield. Select insulation and category for purpose and environment."},
    "7.2": {"lesson": "L19-0-03", "prompt": "Choose relatively larger or smaller gauge for a high-current harness, low-current signal pair and long voltage-sensitive run. Explain the AWG number direction and constraints.", "model": "Smaller AWG numbers designate larger conductors. Current, length, allowable voltage drop, insulation, bundling and terminal ratings govern the choice. A low-current signal may use smaller wire if signal and mechanical criteria allow."},
    "7.3": {"lesson": "L19-0-04", "prompt": "Draw a coax cross section. Explain what determines characteristic impedance and what changes if the dielectric is crushed.", "model": "A coax has a center conductor, dielectric, shield and jacket. Characteristic impedance depends on conductor geometry and dielectric properties. Crushing changes spacing and may create a local impedance discontinuity and reflections."},
    "7.4": {"lesson": "L19-0-03", "prompt": "Compare #18 and #24 AWG and explain how a category-labeled UTP cable conveys additional information. Name where to verify each specification.", "model": "Nominal bare solid copper is about 1.02 mm for #18 and 0.51 mm for #24. Gauge describes conductor size. A category label gives transmission performance under the applicable ANSI/TIA specifications. Verify construction, markings and manufacturer documentation."},
    "7.5": {"lesson": "L19-0-04", "prompt": "Compare twisted-pair copper, coax and optical fiber for signal form, interference, length and termination in a short network design.", "model": "Twisted pair carries balanced electrical signals and uses pair geometry to reduce interference. Coax has a specified shield and impedance. Fiber carries light with immunity to electromagnetic pickup, and needs optical transceivers, cleanliness, bend control and appropriate connectors."},
    "7.6": {"lesson": "L19-0-13", "prompt": "Explain why a cable has a characteristic impedance and why a DC resistance measurement does not directly give that value.", "model": "The propagating wave sees distributed inductance and capacitance and, for real cables, losses. Characteristic impedance is a wave voltage-to-current relation. DC conductor resistance measures a different property through the conductor path."},
    "7.6.1": {"lesson": "L19-1-03", "prompt": "Explain how a long untwisted section, pinching a coax and substituting an unmatched connector can affect an installed link.", "model": "Long untwisted sections change pair balance and coupling. Pinching changes coax geometry. An unmatched connector can create a reflective discontinuity. Preserve the specified geometry and terminate within manufacturer and link limits."},
    "7.7": {"lesson": "L19-1-03", "prompt": "A 50 Ω source and coax drive a 50 Ω load, then an open load. Predict what changes in reflections and observed pulse shape.", "model": "Matching minimizes the load reflection. An open reflects with positive voltage reflection coefficient in the ideal model. The returning wave can change observed steps or cause ringing depending on other discontinuities and timing."},
    "7.8": {"lesson": "L19-1-03", "prompt": "Explain why equipment bonding, protective earthing and signal shielding are each used. Give one convention and where to check it.", "model": "Bonding joins conductive parts for an intended fault or equalizing path, protective earthing ties required parts into the safety system, and shielding controls interference. Shield termination depends on design and frequency. Use the wiring diagram, applicable rules and approved installation plan."},
    "7.9": {"lesson": "L19-0-05", "prompt": "Outline approval and verification for a coax splice and a twisted-pair copper splice. Compare what must be preserved.", "model": "An approved coax splice preserves impedance and shield continuity. Approved pair work preserves pair assignment, twist and strength as specified. Check continuity, shorts and performance for the applicable link. Replace or use listed repair methods when required."},
    "7.9.1": {"lesson": "L19-0-02", "prompt": "Compare fusion and mechanical fiber splices. Explain common preparation and how quality is checked.", "model": "Both require proper cleaning, cleaving, alignment and protection. Fusion joins fibers by controlled heat. Mechanical splices align and hold the ends in a coupling fixture. Verify optical loss and documented acceptance using appropriate instruments and supervised safe handling."},
    "7.10": {"lesson": "L19-0-06", "prompt": "Propose tests for twisted pair, coax and optical links. For each, say what a continuity test or loss reading can reveal and name the proper dB reference.", "model": "Twisted pair can be wire-mapped and qualified for insertion loss and crosstalk. Coax can be checked for continuity, impedance discontinuities and RF loss. Fiber can be checked with an optical source and power meter or located with OTDR. Use a defined reference and 10 log of power ratio for loss, consistent sign and wavelength/frequency."},
    "7.11": {"lesson": "L19-0-02", "prompt": "Compare a modular copper plug, an RF coax fitting and an optical connector. Name visible and measured defects for each.", "model": "A modular plug can show wrong pinout, pair untwist or incomplete seating. A coax fitting can show bent pin, braid short or poor impedance match. Optical interfaces can have dirt, damaged end faces or excessive loss. Select connector and test for the exact system."},
    "7.12": {"lesson": "L19-0-05", "prompt": "Describe how a manufacturer-matched terminal, conductor and die create a good crimp. Explain what inspection would catch insulation or strand mistakes.", "model": "Use the specified wire, strip length, terminal and calibrated or approved tool. Proper conductor compression and insulation support are checked separately. Inspect strand capture and deformation, and apply the approved pull or electrical acceptance checks."},
    "7.13": {"lesson": "L19-0-05", "prompt": "In a supervised training setup, prep and crimp a scrap approved sample, then compare it with an instructor's defective sample. For paper rehearsal, state the tool order and inspection differences.", "model": "Identify the correct stripper, cutter, terminal and die, and follow the work instruction. Show intact strands, correct conductor capture and strain relief. Contrast wrong die, nicked strands, excess exposed wire or insufficient compression. Record qualified observation and inspection results for physical demonstration.", "kind": "observed"},
    "8.1": {"lesson": "L03-0-03", "prompt": "Trace how an analog moving-coil meter and a digital meter display a DC reading. Explain an observation error that differs between them.", "model": "A moving-coil movement deflects a pointer according to current through its movement and scale, with range networks setting sensitivity. A digital meter converts its conditioned input to a code and display. Pointer parallax differs from quantization, update rate and range behavior."},
    "8.2": {"lesson": "L03-0-00", "prompt": "Draw simplified input sections for voltage, current and resistance measurement. Label the divider, shunt or test source and the display/converter.", "model": "Voltage uses a high-input-impedance divider or amplifier. Current is inferred from voltage across a shunt through a protected current path. Resistance mode uses an internal test source and observes the response. Show range switching, protection and readout."},
    "8.3": {"lesson": "L03-0-03", "prompt": "A meter has voltage and fused current jacks. Explain your pre-check of leads, CAT/voltage ratings, function and connection method for paper measurement scenarios.", "model": "Use the meter and leads within their applicable ratings and inspect them and their fuse. Voltage is measured across nodes, current in an approved series path, and resistance on an isolated circuit. Verify jack and mode before contact. Leave hazardous work to qualified personnel."},
    "8.4": {"lesson": "L03-0-00", "prompt": "A meter lead shows intermittent continuity and cracked insulation. Write a care and disposition note for the leads, fuse and meter.", "model": "Remove the damaged lead from use and replace with the specified rated part. Inspect meter body and jacks, use the specified fuse only, and follow storage, batteries and calibration intervals. Do not improvise repairs or use unsafe equipment."},
    "8.5": {"lesson": "L03-0-04", "prompt": "Choose instruments for a low-frequency sine sweep, a digital pulse and a receiver alignment signal. State which generator settings matter.", "model": "A function generator can produce sine and other baseband shapes, a pulse generator controls digital transitions and timing, and an RF signal generator provides specified carrier frequency, amplitude and modulation. Set output impedance, amplitude convention and offset for the load."},
    "8.6": {"lesson": "L03-0-03", "prompt": "A node has 100 kΩ source resistance and 10 V open circuit. Calculate the indication with a 100 kΩ voltmeter and explain how to reduce error.", "model": "The detector becomes a divider with 100 kΩ plus 100 kΩ and reads 5 V. Use a higher input impedance or buffer. At higher frequency account for probe capacitance, bandwidth and the specified grounding arrangement.", "values": [{"label": "Indicated voltage", "unit": "V", "value": 5.0, "tolerance": 1e-07}]},
    "8.7": {"lesson": "L03-0-04", "prompt": "Describe a direct-counting frequency counter. During a 0.1 s gate, it counts 1000 cycles. Calculate the frequency and give two limitations.", "model": "The count divided by gate time is 10 kHz. Short gates have larger quantization uncertainty and faster display updates. Timebase accuracy, trigger level, signal noise and input bandwidth limit a valid reading.", "values": [{"label": "Measured frequency", "unit": "kHz", "value": 10.0, "tolerance": 1e-07}]},
    "8.8": {"lesson": "L03-0-08", "prompt": "Explain how a decade resistance box, capacitance substitution box or inductance standard can help isolate a suspected component. Name the safe limits to consider.", "model": "A known selectable component replaces or models the value in an isolated or approved low-energy test to compare behavior. Check tolerance, power, voltage, saturation, frequency and parasitics. Disconnected measurements or simulation may be needed."},
    "8.9": {"lesson": "L03-0-08", "prompt": "Two electrolytics read similar capacitance but one has high ESR at the test frequency. Explain what ESR measures and how to interpret an in-circuit reading.", "model": "ESR models resistive loss in series with capacitance at the test conditions. Elevated ESR can cause ripple, heating or reduced filtering. Parallel circuit paths may distort results. Use safe discharge and conditions per procedure and compare against known specifications or an isolated component."},
    "8.10": {"lesson": "L18-0-01", "prompt": "Explain what high, low and pulsing indicators on a logic probe mean and list checks before probing an unfamiliar board.", "model": "Connect to the approved reference and compatible supply, verify logic family, expected voltage thresholds and probe limits. A probe indicates interpreted logic state or pulses within its bandwidth. It does not display analog shape, exact timing or noise margin."},
    "8.11": {"lesson": "L18-0-01", "prompt": "A logic stage has a known input but uncertain output. Explain when a logic pulser can provide a test stimulus and how to avoid contention.", "model": "Use an approved point with compatible levels and timing and ensure the signal is not driven by an incompatible active output. Apply a controlled pulse and trace the response with a probe or scope. A pulser injects a stimulus and does not itself observe the output."},
    "8.12": {"lesson": "L03-0-02", "prompt": "A scope display shows 2 divisions amplitude and 5 divisions per period at 0.5 V/div and 200 µs/div. Compute amplitude and frequency and list a useful scope diagnostic.", "model": "With the stated displayed scaling, amplitude is 1 V, period is 1 ms and frequency is 1 kHz. If probe factor is not already included, account for it. A scope also lets you inspect edge shape, clipping, noise or timing between channels.", "values": [{"label": "Amplitude", "unit": "V", "value": 1.0, "tolerance": 1e-07}, {"label": "Frequency", "unit": "kHz", "value": 1.0, "tolerance": 1e-07}]},
    "8.12.1": {"lesson": "L03-0-00", "prompt": "Explain which scope controls change vertical scale, position, input coupling, time scale and stable triggering. Describe what a probe factor setting affects.", "model": "Volts/div and vertical position control height and level placement. AC/DC coupling determines whether DC is blocked or retained. Time/div and horizontal position set window. Trigger source, level, slope and mode stabilize acquisition. Probe factor aligns displayed amplitude with attenuation."},
    "8.13": {"lesson": "L20-0-06", "prompt": "Choose a spectrum analyzer setup to compare a carrier and nearby harmonics or spurs. Explain center/span, resolution bandwidth and reference level.", "model": "A spectrum analyzer displays amplitude or power versus frequency. Set span to include expected products and RBW narrow enough to resolve them. Use input attenuation/reference level to avoid overload and respect power limits. State measurement units and distinguish noise-floor effects."},
    "8.14": {"lesson": "L03-0-07", "prompt": "Sketch where a 50 Ω RF dummy load goes when testing a transmitter and explain why impedance, power and frequency ratings matter.", "model": "The load replaces the antenna on the RF output and absorbs energy with little radiation. Match the specified impedance and ensure its RF frequency and power/duty ratings suit the job. An underrated or mismatched load can overheat or reflect power."},
    "8.15": {"lesson": "L03-0-07", "prompt": "Compare a rheostat, an isolation transformer and a variable autotransformer. Explain why voltage, current or VA and power ratings matter.", "model": "A rheostat varies series resistance and dissipates power. An isolation transformer has separated windings when rated and wired for that purpose. A typical variac varies AC through an autotransformer and does not provide galvanic isolation. Use approved equipment within ratings and qualified procedures."},
    "8.16": {"lesson": "L02-0-02", "prompt": "Draw a potentiometer as a divider, name the terminals and explain why a low-resistance load changes the voltage at the wiper.", "model": "End terminals span the supply and the wiper taps the resistance ratio. A load to the lower node parallels the lower track and changes the effective ratio. Check taper, resistance, power and permissible load."},
    "9.1": {"lesson": "L01-0-01", "prompt": "Across a 2.4 kΩ resistor, 12 V DC is measured. Write the voltage, current, resistance and power formulas, and solve for current and power.", "model": "V = IR, I = V/R and R = V/I. For the ohmic load P = VI = I²R = V²/R. Current is 5 mA and power is 60 mW. Keep RMS and phase distinctions in mind for AC.", "values": [{"label": "Current", "unit": "mA", "value": 5.0, "tolerance": 1e-07}, {"label": "Power", "unit": "mW", "value": 60.0, "tolerance": 1e-07}]},
    "9.2": {"lesson": "L01-0-01", "prompt": "From memory, write a formula with units for each job. Find delivered energy, capacitor charge, an RC time constant, inductive and capacitive reactance, LC resonance, period and a power ratio in dB.", "model": "E = Pt in joules with W and s. Q = CV in coulombs. τ = RC in seconds. X_L = 2πfL and the magnitude of X_C = 1/(2πfC) in ohms. f₀ = 1/(2π√LC) in hertz. T = 1/f in seconds. Power ratio in dB = 10 log₁₀(P₂/P₁). State when each applies."},
    "9.3": {"lesson": "L20-0-09", "prompt": "Calculate free-space wavelength at 150 MHz and find the power delivered by 2 V RMS across a 50 Ω resistive load. Explain how to reverse the wavelength calculation.", "model": "λ = v/f ≈ 3×10⁸/(150×10⁶) = 2 m in free space. In a medium use its propagation speed. f = v/λ. Delivered P = V_RMS²/R = 4/50 = 0.08 W.", "values": [{"label": "Free-space wavelength", "unit": "m", "value": 2.0, "tolerance": 1e-07}, {"label": "Power", "unit": "mW", "value": 80.0, "tolerance": 1e-07}]},
    "9.4": {"lesson": "L11-0-07", "prompt": "Convert decimal 45 into binary, octal and hex. Then convert hexadecimal 2D back to decimal and explain the grouping.", "model": "45 = 101101₂ = 55₈ = 2D₁₆. D is 13, so 2×16 + 13 = 45. Group binary digits in threes for octal and fours for hexadecimal from the least significant end."},
    "9.5": {"lesson": "L11-0-03", "prompt": "Create a truth table for F = A(B + ¬B) and simplify it. Explain why the result matters when implementing a gate network.", "model": "B + ¬B is 1 under Boolean OR, so F = A. For AB = 00, 01, 10, 11 the outputs are 0, 0, 1, 1. The simpler representation implements the same steady-state logic with fewer gates."},
    "9.6": {"lesson": "L10-0-04", "prompt": "Find power gain in dB for 10 mW to 40 mW. For a 2× voltage ratio at equal impedance, compute voltage gain in dB and explain the assumption.", "model": "10 log₁₀(40/10) ≈ 6.02 dB. At equal impedance, voltage doubling means power quadruples, so 20 log₁₀(2) ≈ 6.02 dB. Log units make cascade gains/losses additive. An audio absolute level needs a stated reference and method.", "values": [{"label": "Power gain", "unit": "dB", "value": 6.02, "tolerance": 0.04}, {"label": "Voltage gain", "unit": "dB", "value": 6.02, "tolerance": 0.04}]},
    "9.7": {"lesson": "L04-0-05", "prompt": "Sketch voltage versus time for a charge curve and current versus voltage for an ohmic resistor. Label axes and explain what slope or an important point describes.", "model": "In a charge curve the horizontal axis is time and vertical axis is voltage, with the time constant identifying progress toward the final value. A current-versus-voltage line has slope 1/R. Label units, reference and scale before interpreting a graph."},
    "9.8": {"lesson": "L04-0-03", "prompt": "Convert 3.3 kΩ to ohms, 470 nF to µF and 2.5 mA to amperes. Explain why case matters.", "model": "3.3 kΩ = 3300 Ω. 470 nF = 0.470 µF. 2.5 mA = 0.0025 A. Prefix symbols are case-sensitive. m denotes milli and M denotes mega.", "values": [{"label": "Value of 3.3 kΩ", "unit": "Ω", "value": 3300.0, "tolerance": 1e-07}, {"label": "Value of 470 nF", "unit": "µF", "value": 0.47, "tolerance": 1e-07}, {"label": "Value of 2.5 mA", "unit": "A", "value": 0.0025, "tolerance": 1e-07}]},
    "9.8.1": {"lesson": "L04-0-03", "prompt": "Format 4.7 kilohms, 2 megohms and 12 millivolts in words and symbols. Explain the two spelling conventions named by NIST SP 811.", "model": "The words are kilohm and megohm, with the final vowel of the prefix omitted in these names. Millivolt retains the usual prefix. Write 4.7 kΩ, 2 MΩ and 12 mV, with a space between number and unit and no space between prefix and unit."},
    "9.9": {"lesson": "L04-0-03", "prompt": "Rewrite 0.000047 in scientific notation. Calculate (3×10³)(2×10⁻⁶) and explain the power-of-ten step.", "model": "0.000047 = 4.7×10⁻⁵. Multiply coefficients and add exponents to get 6×10⁻³. A negative exponent gives a reciprocal power of ten."},
    "10.1": {"lesson": "L09-0-01", "prompt": "A supply is unplugged and its indicator is dark. Explain why servicing can still pose shock hazards and what belongs in the safe-work plan.", "model": "Input circuits, charged capacitors, alternate sources and stored energy can remain hazardous. Darkness or unplugging alone does not prove safe conditions. Use the authorized isolation, stored-energy control and verification process by qualified personnel."},
    "10.2": {"lesson": "L09-0-01", "prompt": "Compare a transformer-isolated DC supply, a line-connected supply and an isolated switch-mode supply in a block diagram. Explain the measurement consequence.", "model": "A suitable isolated transformer provides a galvanic boundary, which can be at line or switching frequency. A line-connected circuit may be referenced directly to mains. Treat primary and other hazardous sections under qualified procedure. Check the topology and proper instrument reference before measuring."},
    "10.3": {"lesson": "L09-1-03", "prompt": "Choose battery supplies for a handheld meter, a backup unit and a rechargeable tool. Explain what capacity and load information is needed.", "model": "Match voltage, current capability, runtime, protection and compatible chemistry. Primary cells can suit a meter, rechargeable packs suit many tools and a managed backup battery supports outages. Capacity and discharge rate affect usable energy and runtime."},
    "10.3.1": {"lesson": "L08-0-02", "prompt": "Explain why charge methods differ among lead-acid, lithium-ion and nickel-based packs. State the safety checks before replacing a charger.", "model": "Each chemistry requires compatible voltage/current limits, termination and temperature behavior. Li-ion normally also needs protection and cell management suited to the pack. Use the exact approved charger and pack specifications and handle damaged batteries under site procedure."},
    "10.4": {"lesson": "L08-0-00", "prompt": "A rectified supply shows periodic ripple. Explain the source of hum, name three filter topologies and state what changes ripple under load.", "model": "Rectification leaves pulsating output. A reservoir and filtering reduce ripple as charge is replenished and drawn between peaks. L-section, T and π filters combine series reactance with shunt capacitance. Ripple depends on load, capacitance, frequency and series impedance."},
    "10.4.1": {"lesson": "L08-0-00", "prompt": "Sketch an L-section choke-input filter and explain what the series choke and shunt capacitor each do.", "model": "Place L in series, C across the load after it and take output across C. L opposes changes in current and presents ripple impedance. C provides a lower-impedance path for higher-frequency ripple components, with rated operating conditions."},
    "10.4.2": {"lesson": "L08-0-00", "prompt": "Sketch an L-C-L T filter and show its output and load. Explain how the second choke changes the circuit.", "model": "L1 and L2 are in series with the shunt C at their junction. The load normally connects after L2, and output is measured across that load. The second choke adds series ripple impedance. Check the actual schematic when the guide's wording describes a different measurement node."},
    "10.4.3": {"lesson": "L08-0-00", "prompt": "Sketch a C-L-C π filter. Identify the input reservoir, series choke and output capacitor and describe ripple attenuation.", "model": "C1 and C2 shunt their respective nodes to the return, with L in series between them. The output is across C2/load. C1 helps store energy and L with C2 further attenuates ripple. The topology resembles π."},
    "10.5": {"lesson": "L08-0-02", "prompt": "An unregulated rail changes with input and load. Describe how a Zener reference, linear regulator and switching regulator can address regulation and name supporting components.", "model": "Regulation holds the output near target over specified line/load ranges. A reference and feedback set the target, a linear pass element drops excess voltage and a switching controller uses a power switch, magnetic/capacitive storage and feedback. Verify stability, headroom, heat and current limits."},
    "10.6": {"lesson": "L09-0-02", "prompt": "Explain the role of an integrated high-voltage transformer assembly in legacy equipment. Compare it with a direct line supply and a low-voltage transformer supply.", "model": "A flyback or integrated high-voltage assembly can use a high-frequency switching waveform and specialized winding/rectification to produce a high DC potential and other outputs. A direct supply lacks that transformation or isolation stage. Ratings, stored energy and safe-work requirements differ."},
    "10.7": {"lesson": "L09-1-00", "prompt": "Explain how one supply can deliver isolated 5 V, +12 V and −12 V outputs. Discuss multiple windings, regulation, returns and load interaction.", "model": "Separate windings and rectifier/filter circuits can establish distinct rails. Center taps or independent winding arrangements permit positive and negative rails. Regulation and common versus isolated returns depend on design. Cross-regulation and loads must be checked."},
    "10.8": {"lesson": "L09-0-07", "prompt": "Compare a typical household branch breaker with a replaceable equipment fuse. Explain where each is in its circuit, how ratings are set and how to handle a failed protection device.", "model": "A branch breaker protects the approved wiring at the distribution panel, commonly labeled 15 A or 20 A for typical household branch circuits. An equipment fuse is in series with the protected input or load and can be a much smaller rated value. Use specified class, voltage, interrupting and time-current ratings. Qualified personnel handle panel work and investigate faults."},
    "10.9": {"lesson": "L09-0-05", "prompt": "An isolated 9 V RMS sine source feeds a bridge and large capacitor. Estimate no-load DC using two 0.65 V diode drops. Recalculate for a one-diode topology using the same peak at the conducting winding.", "model": "Peak is about 12.73 V. The bridge estimate is 12.73 − 1.30 = 11.43 V. A one-drop charging path at the same peak gives about 12.08 V. Ripple and regulation lower or change actual loaded measurements.", "values": [{"label": "Bridge DC estimate", "unit": "V", "value": 11.43, "tolerance": 0.04}, {"label": "One-diode estimate", "unit": "V", "value": 12.08, "tolerance": 0.04}]},
    "10.10": {"lesson": "L09-1-04", "prompt": "Sketch half-wave, center-tapped full-wave and full-bridge rectifiers. Identify how many pulses per input cycle and how many diodes conduct in each path.", "model": "Half-wave uses one half-cycle and one conducting diode. Center-tapped full-wave uses opposite halves of the secondary with one diode per charging path. A bridge uses both input half-cycles with two conducting diodes per path. Full-wave ripple repeats twice per input cycle."},
    "10.11": {"lesson": "L08-0-02", "prompt": "Draw a switch-mode supply block diagram and explain the job of switching, energy storage, rectification/filtering and feedback.", "model": "A controller drives a power switch, using an inductor or transformer to move energy and shape current. A synchronous device or rectifier and capacitors establish DC. Feedback adjusts duty or switching behavior to maintain voltage. Isolation and protection depend on topology."},
    "11.1": {"lesson": "L10-0-00", "prompt": "Select an audio preamp, a power amp and a video amp for different stages of a signal system. State what output and bandwidth requirements differ.", "model": "A preamp raises a low signal to a useful level with appropriate noise and input impedance. A power stage supplies load current and power. A video amplifier needs suitable wide bandwidth, transient response and load drive."},
    "11.1.1": {"lesson": "L14-27-01", "prompt": "Compare a common-emitter stage with an emitter follower. Explain how its DC operating point limits swing and when the next stage needs AC or DC coupling.", "model": "Common-emitter can give inverted voltage gain and an emitter follower gives approximately unity noninverting voltage gain with buffering. Bias places the stage within its usable swing. AC coupling passes signal variation and permits separate DC bias. Direct coupling preserves a required offset if stages are compatible."},
    "11.2": {"lesson": "L10-1-03", "prompt": "Draw a simple capacitively coupled BJT amplifier. Explain the job of the bias divider, collector load, emitter resistor, bypass capacitor and input/output coupling capacitors.", "model": "The divider sets base bias, collector load converts current changes to output voltage and emitter resistance improves DC stability and can reduce AC gain. A bypass capacitor can reduce AC degeneration over a frequency range. Coupling capacitors separate stage DC biases and affect low-frequency response."},
    "11.3": {"lesson": "L10-0-07", "prompt": "Compare classes A, B, AB, C and D for conduction or switching behavior, distortion and typical uses.", "model": "A conducts over the whole cycle and trades efficiency for linearity. B conducts about half a cycle per device and can have crossover distortion. AB adds overlap to reduce it. C conducts for less than half with a tuned load. D switches devices and commonly uses filtering."},
    "11.3.1": {"lesson": "L10-1-02", "prompt": "A BJT stage has 30 mV RMS input and 0.60 V RMS inverted output across 2 kΩ. Calculate signed voltage gain and delivered power.", "model": "State the phase sign and use RMS magnitudes. Gain is −0.60/0.030 = −20 V/V. P = 0.60²/2000 = 0.18 mW. The small-signal result does not imply rail-to-rail swing.", "values": [{"label": "Signed voltage gain", "unit": "V/V", "value": -20.0, "tolerance": 1e-07}, {"label": "Load power", "unit": "mW", "value": 0.18, "tolerance": 1e-07}]},
    "11.3.2": {"lesson": "L10-0-00", "prompt": "A common-source FET stage delivers 0.80 V RMS inverted to a 4 kΩ load from 40 mV RMS input. Find gain and power and explain what source degeneration changes.", "model": "Gain is −20 V/V. Load power is 0.80²/4000 = 0.16 mW. Unbypassed source degeneration provides local negative feedback and typically reduces AC gain while improving linearity.", "values": [{"label": "Signed voltage gain", "unit": "V/V", "value": -20.0, "tolerance": 1e-07}, {"label": "Load power", "unit": "mW", "value": 0.16, "tolerance": 1e-07}]},
    "11.4": {"lesson": "L10-0-04", "prompt": "A stage gives flat gain at midband and less at bass and high frequencies. Explain the causes, locate half-power points and predict an effect on a pulse.", "model": "Coupling or bypass components can set low-frequency roll-off, while device and stray bandwidth limit the highs. The −3 dB voltage points correspond to about 0.707 of midband gain under the usual equal-load assumption. Limited high bandwidth slows edges."},
    "11.5": {"lesson": "L10-0-00", "prompt": "Describe a microphone preamplifier and a line amplifier in a sound system. Compare typical input signal and intended output.", "model": "A mic preamp provides substantial low-noise gain for a low-level microphone signal. A line amplifier buffers or adjusts a line-level signal to drive the next stage with appropriate levels and impedance. Check the equipment's operating levels."},
    "11.6": {"lesson": "L10-0-02", "prompt": "Explain how a general-purpose op-amp with feedback can implement more than amplification. Compare its inputs and typical use with a fixed power amplifier stage.", "model": "An op-amp is a high-open-loop-gain differential device. External feedback can implement a buffer, summer, filter or gain stage within limits. Fixed power amplifiers are optimized for specified output loads and power delivery. Observe supply, input common-mode and output-swing limits."},
    "11.6.1": {"lesson": "L10-0-06", "prompt": "An ideal inverting op-amp has 2 kΩ input and 10 kΩ feedback resistors. Find Vout for 0.20 V RMS input and power in a 5 kΩ resistive load.", "model": "Gain = −R_f/R_in = −5. Output is 1.00 V RMS with inversion. Load power is 1²/5000 = 0.20 mW. Check headroom and current for a real device.", "values": [{"label": "Output magnitude (RMS)", "unit": "V", "value": 1.0, "tolerance": 1e-07}, {"label": "Load power", "unit": "mW", "value": 0.2, "tolerance": 1e-07}]},
    "11.7": {"lesson": "L10-0-04", "prompt": "Distinguish clipping, crossover distortion and unintended nonlinear gain. Name one remedy for each and how a technician could check improvement.", "model": "Clipping comes from insufficient headroom and can be reduced by lowering signal swing or correcting the design/bias. Crossover artifacts can be reduced by appropriate AB bias. Nonlinear operation can be improved by correct bias or feedback within stability limits. Compare time and frequency traces with a known input."},
    "11.8": {"lesson": "L10-0-04", "prompt": "A scope probe changes the measured amplifier response at high frequency. Explain how resistive and capacitive loading can each cause error.", "model": "Input resistance can form a divider with source impedance and reduce indicated amplitude. Probe capacitance presents decreasing impedance as frequency rises and can distort response and edges. Compare the source/probe impedance and verify probe configuration."},
    "11.8.1": {"lesson": "L10-0-04", "prompt": "Choose three ways to reduce measurement loading in a high-impedance amplifier and explain tradeoffs.", "model": "Use a properly compensated 10× probe or appropriate active high-impedance probe, a suitable buffer, or a specified lower-impedance test point. Check bandwidth, capacitance, attenuation/display scaling and common-mode/ground constraints. A 50 Ω termination intentionally loads the node."},
    "11.9": {"lesson": "L10-0-04", "prompt": "Compare broadband and narrowband amplifiers by bandwidth, gain flatness, input/output matching and typical application.", "model": "Broadband stages specify useful gain and impedance over a wide frequency span and control flatness and phase as needed. Narrowband stages prioritize performance in a limited band, often using tuning or selective networks. Compare −3 dB limits, gain, noise and application load."},
    "12.1": {"lesson": "L19-0-08", "prompt": "Compare typical input levels for a microphone preamp, consumer line input, professional line input, composite video input and an RF instrument. State which values are references and which must come from specifications.", "model": "Mic signals are often millivolts. Consumer −10 dBV is about 0.316 V RMS and professional +4 dBu is about 1.23 V RMS at nominal level. Composite video is commonly about 1 V peak-to-peak into 75 Ω. RF equipment needs specified impedance, power range and input protection."},
    "12.2": {"lesson": "L18-0-03", "prompt": "A cabinet has mechanically compatible plugs on two different interfaces. Explain how you decide which mating connector is correct and why fit alone is insufficient.", "model": "Check pin assignment, direction, voltage and signal format, grounding or shielding, impedance, current rating and mechanical keying. Use specified connectors and adapters. A fitting plug can route signals or power to incompatible pins."},
    "12.3": {"lesson": "L18-0-03", "prompt": "A device hums after a second ground path is connected and fails after a different supply is fitted. Explain proper grounding, plausible causes and verification.", "model": "Separate protective grounding from signal return and shield design. Multiple return paths can carry noise. Preserve required protective earth and check the approved wiring. Match supply voltage, AC/DC type, polarity, current and connector before use."},
    "12.4": {"lesson": "L19-0-08", "prompt": "List symptoms of mismatched signal levels, incompatible digital timing and two outputs driving one line. State a measurement that could distinguish them.", "model": "Overdrive can cause clipping and low drive can reduce signal-to-noise ratio. Timing or threshold conflict can cause intermittent data errors. Bus contention can give invalid levels and excess current. Compare specifications and use appropriate calibrated voltage or timing observation."},
    "12.5": {"lesson": "L17-0-07", "prompt": "Compare USB, Zigbee and I²C for medium, scope, roles and a compatibility check.", "model": "USB is a wired host/device family that can carry data and power. Zigbee is a low-power wireless networking stack. I²C is a short-board two-wire addressed bus with open-drain signals and pull-ups. Check actual roles, versions, voltage and addressing or network profile as applicable."},
    "13.1": {"lesson": "L11-0-01", "prompt": "Name the common gates AND, OR, NOT, NAND, NOR, XOR and XNOR and explain how to recognize each from its output rule.", "model": "AND requires all high, OR any high and NOT inverts. NAND and NOR invert AND and OR. Two-input XOR is high for differing inputs, and XNOR high for matched inputs. A bubble can mark inversion on a schematic."},
    "13.2": {"lesson": "L11-0-03", "prompt": "Build all four rows for two-input AND, OR, NAND, NOR, XOR and XNOR. Add the two rows for NOT. Explain why you tested every input combination.", "model": "For AB = 00, 01, 10, 11, AND is 0001, OR 0111, NAND 1110, NOR 1000, XOR 0110 and XNOR 1001. NOT outputs 1,0 for inputs 0,1. Complete enumeration covers every possible input state under the stated logic model."},
    "13.3": {"lesson": "L11-0-09", "prompt": "Draw the state sequence of a three-bit up counter and explain how clock, reset and ripple versus synchronous connections affect it.", "model": "The states progress 000 through 111 then wrap to 000. Reset sets a defined start state. Ripple clocks successive stages from earlier outputs and introduces propagation delay. Synchronous designs clock stages together with logic deciding which bits change."},
    "13.4": {"lesson": "L11-0-02", "prompt": "Explain why a flip-flop can store a bit. Compare D, JK and T behavior at a clock edge and distinguish a latch.", "model": "A D flip-flop captures D at its active edge. JK can hold, set, clear or toggle. T holds or toggles. A latch is level-sensitive in its transparent condition. Setup and hold constraints apply to physical devices."},
    "13.5": {"lesson": "L15-0-04", "prompt": "Draw a CPU, memory and I/O connected by address, data and control buses. Follow one read transaction and show how shared drivers avoid contention.", "model": "Address or selection identifies the target, control indicates the operation and data carries the result. The addressed device drives data during the allowed time. Other devices release shared lines or use the designed arbitration/multiplexing scheme."},
    "13.6": {"lesson": "L11-0-05", "prompt": "Show how a driver could display the digit 2 on seven segments. Compare common-anode and common-cathode drive and name another way to render letters.", "model": "Segments a, b, g, e and d form 2. A common-anode implementation usually sinks current on selected cathodes. Common-cathode usually sources current into selected anodes. Use suitable current control. Dot matrices or more segment positions can render varied letters."},
    "13.7": {"lesson": "L18-1-01", "prompt": "Distinguish tracing an ordinary digital pulse from injecting one with a pulser. Explain what a successful downstream response would show.", "model": "A pulser supplies a compatible known stimulus at an approved point free of driver contention. A probe, scope or analyzer observes elsewhere. A correct response supports operation of the downstream path under that test and narrows the upstream investigation."},
    "13.8": {"lesson": "L03-1-00", "prompt": "A logic probe shows static low at a point expected to toggle. Explain how to verify the indication and what the probe may miss.", "model": "Confirm reference, supply, family thresholds and test point. Check the probe with a known state and verify that the circuit should be toggling now. A narrow or infrequent pulse can be missed. Use a suitable scope or logic analyzer to examine timing if needed."},
    "13.9": {"lesson": "L13-1-00", "prompt": "A digital board resets intermittently when another load switches. Write a diagnostic sequence that distinguishes supply droop, reset assertion and a clock/data fault.", "model": "Confirm symptoms and share a time reference. Examine rail, reset and clock around the event with appropriate acquisition. Check thresholds and timing before changing components. Identify the first abnormal event and confirm the causal relationship with a repeatable test."},
    "13.10": {"lesson": "L11-0-04", "prompt": "Draw a clock source feeding a divider and counter. Explain frequency, duty cycle, edge and why clock quality matters.", "model": "A crystal or oscillator establishes repetition. A divider produces a lower clock rate and counters update on specified edges. Duty cycle describes high-time fraction. Levels, rise time, jitter and distribution affect reliable timing."},
    "13.11": {"lesson": "L11-1-03", "prompt": "A TTL-family output drives a CMOS-family input. Explain how to decide whether the link works without assuming equal supply voltage means compatibility.", "model": "Compare specified VOH to VIH and VOL to VIL under load, calculate noise margins and check current drive, fan-out, supply and input tolerance. Standard TTL and several CMOS families use different thresholds. Select a compatible family or level translator if needed."},
    "13.12": {"lesson": "L16-0-03", "prompt": "Sketch a microcontroller that reads a switch and sets an output. Describe CPU, memory, peripherals and the meaning of read, branch and write.", "model": "A microcontroller combines a CPU, memory and I/O peripherals. A read samples a configured input. A conditional branch selects a path. A write changes an output register per the algorithm. Define initialization, electrical limits and timing for a real implementation."},
    "14.1": {"lesson": "L14-0-00", "prompt": "Draw a computer with processor, memory, storage, I/O, power and communications. Describe what happens to a saved file when an app opens it.", "model": "Persistent storage holds the file, memory holds active instructions/data and CPU executes the application's work. I/O presents the result and captures input, network hardware connects remote resources, and power supports the subsystems."},
    "14.2": {"lesson": "L14-0-03", "prompt": "Explain when to look at a computer block diagram and when to follow a troubleshooting flowchart. Give a concrete example of each.", "model": "The block diagram locates functional subsystems and their interconnections. The flowchart orders diagnostic decisions and branch outcomes. A storage fault can be located in relation to the controller on the block diagram and investigated in sequence with the flowchart."},
    "14.3": {"lesson": "L14-0-06", "prompt": "Describe the control unit, ALU, registers, program counter, buses and optional cache in the course of an instruction cycle.", "model": "The program counter points to an instruction. The control unit sequences fetch, decode and execution. Registers hold operands and results, the ALU computes and buses move addresses/data/control. Cache reduces access latency for frequently needed information."},
    "14.4": {"lesson": "L15-0-05", "prompt": "Compare registers/cache, DRAM, SRAM, ROM/flash and persistent drives by function, storage principle at a basic level and behavior after loss of power.", "model": "Registers/cache are fast working storage, with cache often SRAM. SRAM retains bits in powered latches and DRAM in refreshed capacitive cells. ROM or flash retains firmware without power, with flash electrically reprogrammable. Persistent drives store files using nonvolatile media."},
    "14.5": {"lesson": "L14-0-04", "prompt": "Explain the PLC scan cycle and choose two jobs a PLC can handle. Distinguish control, actuators and a required safety function.", "model": "A typical PLC reads inputs, executes programmed logic and updates outputs cyclically or on scheduled tasks. It can sequence a conveyor and control a process. Sensors and actuators are external. Required safety functions use the approved safety-rated architecture and procedures."},
    "14.6": {"lesson": "L14-0-02", "prompt": "Write pseudocode to read three measurements, count those above a limit and report the count. Identify variable, loop and branch.", "model": "Initialize a count to zero. Repeat a read and comparison three times. Increment only when a reading exceeds the limit, then report the count. The variable stores state, the loop repeats and the branch handles the condition."},
    "14.7": {"lesson": "L14-0-03", "prompt": "Compare machine code, assembly, a compiled high-level language and a scripting language in a technician's tool chain.", "model": "Machine code is executed by the processor. An assembler translates mnemonics to instructions. A compiler translates higher-level abstractions to machine code or an intermediate representation. A runtime/interpreter commonly executes scripts or bytecode. Tradeoffs include portability, control and development effort."},
    "14.8": {"lesson": "L14-0-05", "prompt": "Define peripheral and classify a keyboard, monitor, external drive and network adapter by input, output or bidirectional service.", "model": "A peripheral extends computer input, output, storage or communications. Keyboard is input, monitor output, drive reads and writes and network adapter exchanges traffic. A subsystem can be physically internal and still provide a peripheral function."},
    "14.9": {"lesson": "L14-0-05", "prompt": "Choose interface devices for older serial equipment, faster network service and an added storage bus. Explain what drivers, electrical compatibility and mechanics matter.", "model": "An appropriate serial adapter translates logic and protocol correctly. A compatible network adapter supplies the link type and speed. A storage interface connects the intended device and host bus. Check connector, signals, driver support, firmware and physical/power limits."},
    "15.1": {"lesson": "L14-0-03", "prompt": "Describe basic operation from power-up through loading a program, processing data, displaying output and saving a file.", "model": "Firmware initializes hardware and starts the OS. The OS schedules programs and provides memory, device and file services. An application processes data, uses input/output and writes data to persistent storage via the OS."},
    "15.2": {"lesson": "L27-0-03", "prompt": "Outline an approved computer setup from unpacking to acceptance. Include connections, boot, updates, account setup and a verification check.", "model": "Check compatible power and peripherals, connect them and boot through prescribed setup. Install approved drivers and updates, configure accounts with appropriate rights, connect authorized networking and verify storage, display, sound, network and recovery expectations."},
    "15.3": {"lesson": "L27-0-03", "prompt": "Compare configurations for a technician bench machine and office workstation. Explain choices about memory/storage, drivers, accounts and power settings.", "model": "Match capacity, ports and software to tasks. Use compatible signed or approved drivers and least-privilege accounts. Set network, display and power behavior for sanctioned work. Document changes, confirm necessary functions and preserve a recovery path."},
    "15.4": {"lesson": "L17-0-04", "prompt": "Explain how to install a common application and preserve its data safely. Distinguish program files, documents and backups.", "model": "Use an approved source and compatibility checks, follow required install rights and settings, then verify launch and version. Store documents in an authorized accessible location separate from system files, and protect them through verified backups and correct permissions."},
    "15.5": {"lesson": "L17-0-04", "prompt": "Name four utilities and the symptom or maintenance task each addresses. Include a case where the tool's result needs follow-up.", "model": "System monitoring identifies resource usage, disk or file tools show space and integrity, malware protection checks threats, and backup utilities copy or recover data. A successful backup job still needs a restore check."},
    "15.6": {"lesson": "L17-0-05", "prompt": "Design a backup strategy for important service files. Include two storage types, separation, frequency and one restore test.", "model": "Use redundant copies, such as local versioned backup plus an authorized separate or off-site copy. Choose frequency by acceptable loss and protect access. Periodically restore a representative file to confirm integrity. Synchronization alone can propagate deletions."},
    "15.7": {"lesson": "L17-0-08", "prompt": "Distinguish a power-line surge from a computer virus and give separate preventive measures.", "model": "Surges are transient overvoltages from switching, lightning or disturbances. Use appropriate surge protection and approved power infrastructure. A virus propagates via malicious code or files and needs prevention through updates, trusted sources, least privilege and appropriate endpoint protection."},
    "15.8": {"lesson": "L17-0-02", "prompt": "Describe a safe path from Wi-Fi or Ethernet to an Internet service. Include names for basic services and precautions when accessing them.", "model": "Join the authorized network, obtain IP and DNS settings and use the approved browser, mail or remote service. Verify the destination, use encrypted sessions and multifactor authentication as required, keep software updated and avoid untrusted downloads or credential requests."},
    "15.9": {"lesson": "L27-0-00", "prompt": "Outline how you would download an approved data file, driver or app and verify you received the intended version.", "model": "Use the provider's authorized page or managed distribution, match platform and version, check signing or checksum when furnished and follow malware and access controls. Open data with the appropriate program or install through the sanctioned process."},
    "15.10": {"lesson": "L17-0-02", "prompt": "Compare a standalone computer and two networked computers for storage, addressing, shared services and risks.", "model": "Standalone work can use local data without network dependence. A network uses links, addresses and protocols to reach shared resources. The benefits include sharing and remote access, with authentication, permissions and network faults to manage."},
    "16.1": {"lesson": "L19-0-01", "prompt": "Draw a home entertainment chain with media source, receiver or processor, displays, power amplification and speakers. Explain the role of each.", "model": "A source produces media signals. A receiver or processor selects, decodes or routes them. The display converts video to images. Audio amplification drives speakers. Each interface has defined signal direction and operating level."},
    "16.2": {"lesson": "L19-0-07", "prompt": "Compare a dynamic microphone, condenser microphone and digital mic interface for transduction, power and signal handling.", "model": "A dynamic mic commonly uses a moving coil and often needs no external power. A condenser uses a varying capacitance and generally needs suitable power/bias. A digital interface includes conversion and transmits data. Check sensitivity, impedance and compatible input."},
    "16.3": {"lesson": "L19-0-14", "prompt": "Sketch a dynamic loudspeaker with coil, magnet, cone and suspension. Explain amplifier match and two handling precautions.", "model": "Coil current in the field produces motion, moving the diaphragm to create pressure variation. Suspension controls motion. Match impedance and power for the amplifier/speaker. Avoid excessive drive, mechanical damage and unsafe sound levels."},
    "16.4": {"lesson": "L19-0-07", "prompt": "Trace an audio signal through recording and playback for a digital recorder. Briefly compare an analog storage system.", "model": "A transducer converts sound to a signal, conditioning and sampling/quantization produce digital data, and storage records it. Playback decodes it and converts to analog for amplification and sound output. Analog storage encodes continuous variation subject to its own noise and wear."},
    "16.5": {"lesson": "L19-0-01", "prompt": "Design a high-level path for a door alert to mute or notify a media system. Explain interface isolation and why the alarm's core function stays independent.", "model": "Use an approved contact, interface module or event protocol. Preserve ratings and electrical isolation where required, set priorities and verify notification. The media integration is a secondary action and must not compromise the listed alarm function."},
    "16.6": {"lesson": "L10-0-06", "prompt": "Separate clipping, ground hum, loudspeaker rattle and room resonance in a listening complaint. Identify one check for each.", "model": "Clipping can show flattened waveform under high drive. Hum may track power frequency or a return path. Rattle can follow mechanical movement and remain tied to one speaker. Room resonance changes with position. Compare a known clean source and measure stage or environment."},
    "16.7": {"lesson": "L19-0-08", "prompt": "Name symptoms of an analog level mismatch, wrong digital format and an interference path between devices. Describe how to test each hypothesis.", "model": "Wrong level can produce noise or clipping. Incompatible digital format or timing can cause blank video, dropouts or no lock. Interference can create hum or artifacts. Use specified interfaces and a known-good source/cable, then substitute one element at a time."},
    "16.8": {"lesson": "L19-0-08", "prompt": "A media chain fails intermittently. Write a test order using source, cable, receiver and display swaps that preserves a useful record.", "model": "Verify the failure and settings, then use known-good source or display and compatible leads to isolate blocks. Change one variable at a time, reproduce the issue and log conditions. Verify full operation after the repair."},
    "16.9": {"lesson": "L19-0-01", "prompt": "List indicative levels for microphone, consumer line, professional line, analog composite video and speaker outputs, and state where to verify exact levels.", "model": "Mic output can be millivolts. Consumer −10 dBV is 0.316 V RMS and professional +4 dBu about 1.23 V RMS at nominal level. Composite video is typically about 1 V peak-to-peak into 75 Ω. Speaker output depends on power and load. Digital video uses its own interface specifications."},
    "17.1": {"lesson": "L19-0-09", "prompt": "List four common display types and match each with a product use.", "model": "Examples include seven-segment LED numeric indicators, backlit LCD panels, emissive OLED panels and legacy CRT displays. Choose by content, brightness, power, viewing conditions and compatibility."},
    "17.1.1": {"lesson": "L19-0-09", "prompt": "Compare how an LED segment, LCD, OLED and CRT makes a visible image. Give one advantage and constraint for each.", "model": "An LED segment emits directly and suits simple bright characters. LCD controls light transmission and often uses a backlight. OLED pixels emit locally for strong contrast with material aging considerations. A CRT scans an electron beam over phosphors and is bulky with hazardous internal voltage in service."},
    "17.2": {"lesson": "L19-0-09", "prompt": "Match an indicator LED, photodiode, phototransistor, photoresistor and photovoltaic cell to appropriate applications.", "model": "LEDs emit light for indication or signaling. Photodiodes give fast light-dependent current. Phototransistors can amplify a light response at generally lower speed. Photoresistors vary resistance with light. Photovoltaic cells deliver electrical energy under illumination."},
    "17.2.1": {"lesson": "L19-0-09", "prompt": "Draw an LED and current-limiting element, then explain which terminal drive turns on a common-anode seven-segment element.", "model": "A forward-biased LED emits and needs controlled current. In a common-anode display, the positive common feeds all anodes. A selected cathode is pulled sufficiently lower through an appropriate current path. Segment patterns form digits."},
    "17.2.2": {"lesson": "L19-0-09", "prompt": "Explain the role of the backlight, polarizers and liquid crystal in a typical LCD. Compare OLED and an emissive LED matrix.", "model": "LCD pixel voltages change how light passes through polarizers, with illumination from a backlight or ambient reflection. OLED pixels emit from organic layers, and an LED matrix directly drives discrete or integrated LEDs. Compare brightness, power, contrast and use."},
    "17.3": {"lesson": "L19-0-10", "prompt": "A machine detects a moving label using light. Explain the output of a photodiode, phototransistor and photoresistor and how a threshold is obtained.", "model": "A photodiode develops photocurrent, a phototransistor provides light-controlled transistor current and a photoresistor changes resistance. Appropriate bias, a divider or amplifier and a threshold stage convert the response to an actionable state. Consider speed and ambient light."},
    "17.3.1": {"lesson": "L19-0-10", "prompt": "Explain how light creates usable voltage/current in a photovoltaic cell. Predict how illumination and load affect measurements.", "model": "Photons create carriers in the semiconductor and the junction helps separate them. A connected load allows current. Illuminance and spectrum influence available current, and terminal voltage depends on the load and cell conditions. Open-circuit voltage differs from the operating point."},
    "17.3.2": {"lesson": "L19-0-10", "prompt": "Name common photovoltaic and detector materials and explain why material choice follows wavelength and product needs.", "model": "Crystalline silicon is common in solar cells and visible/near-infrared detectors. Thin-film technologies can use compounds such as CdTe or CIGS. Compound semiconductors like InGaAs serve some longer-wavelength detectors. Bandgap, process and application determine suitability."},
    "17.4": {"lesson": "L19-0-12", "prompt": "Draw an electronic camera chain from lens to image file. Explain pixels, exposure, color capture and readout.", "model": "The lens forms an image on CCD or CMOS photosites. Exposure builds a light-dependent signal. Color can be sampled with a filter array or separate sensors. Readout converts signals into data and processing produces the usable image."},
    "17.5": {"lesson": "L19-0-11", "prompt": "Explain why an opto-isolator is placed between a controller and a separate electrical domain. Describe input, output and ratings.", "model": "An LED converts input current into light and a photodetector controls the output without a direct conductive signal path. It can separate signal references or support a rated isolation barrier. Check working voltage, insulation, speed and transfer behavior."},
    "17.5.1": {"lesson": "L19-0-11", "prompt": "Name three places opto-isolation may appear and explain what domains it separates in each.", "model": "Examples include isolated switch-mode feedback from secondary to primary, industrial I/O between field wiring and controller, and a separated communication or gate-control path. Use the actual circuit and required isolation ratings."},
    "17.6": {"lesson": "L19-0-12", "prompt": "Design a paper light-activated night switch and an object sensor. Explain which photodevice and threshold arrangement you would use.", "model": "A light-dependent divider, photodiode amplifier or phototransistor can sense light. Compare the signal to a threshold with suitable hysteresis. An object sensor may use a controlled emitter and detector geometry to distinguish beam changes from ambient light."},
    "17.6.1": {"lesson": "L19-0-10", "prompt": "Sketch or identify a photoresistor, photodiode and phototransistor. Explain the role of the light arrows and the underlying part symbol.", "model": "The arrows point toward the photosensitive element. The photoresistor uses a resistor symbol, a photodiode a diode symbol and a phototransistor a transistor symbol. Compare with outward arrows on an emitting LED."},
    "17.7": {"lesson": "L19-0-13", "prompt": "Trace one broadband RF link and one optical data link. Compare conversion, medium, interference and loss checks.", "model": "RF equipment modulates a signal and launches electromagnetic waves through an antenna or guided medium. Optical equipment drives a light source through fiber and detects it with a photodetector. Compare frequency/optical power budgets, modulation, connectors and impairments."},
    "18.1": {"lesson": "L20-0-03", "prompt": "Explain how the same transmitter can produce a strong line-of-sight signal and fades indoors. Include reflection, interference and polarization.", "model": "Waves propagate with loss and may reflect, diffract or be absorbed. Multiple paths can add or cancel depending on phase. Polarization mismatch reduces received signal. Physical surroundings and frequency affect the link."},
    "18.1.1": {"lesson": "L26-27-01", "prompt": "A 40 kHz sine becomes distorted and new lines appear at 80 kHz and 120 kHz. Identify the lines and explain how removing them changes the waveform and period.", "model": "They are the second and third harmonics. Adding harmonic components with their amplitudes and phases changes the summed waveform. Removing them leaves the fundamental if other components are negligible, with period 25 µs. Harmonic generation from a clean input suggests nonlinear behavior.", "values": [{"label": "Period", "unit": "µs", "value": 25.0, "tolerance": 1e-07}]},
    "18.2": {"lesson": "L06-0-05", "prompt": "Explain how an antenna converts a guided RF signal into radiation and what geometry, resonance and reciprocity imply for receive use.", "model": "Time-varying current and charge create electromagnetic fields. Antenna dimensions relative to wavelength influence pattern and match. A reciprocal antenna often has the same transmit and receive pattern under comparable conditions. Feed and surroundings influence behavior."},
    "18.2.1": {"lesson": "L20-0-04", "prompt": "List three feedline types and explain when their balance, impedance and frequency use differ.", "model": "Coax is shielded and usually unbalanced. Twin-lead or balanced ladder line has two separated conductors. Waveguide can carry suitable higher-frequency modes. Select characteristic impedance, loss, connectors, environment and power ratings."},
    "18.3": {"lesson": "L20-0-03", "prompt": "Explain electric and magnetic fields in a propagating wave, define polarization and distinguish a static electric field from RF radiation.", "model": "A far-field wave has transverse electric and magnetic fields tied to direction of propagation. Polarization describes the electric-field orientation or rotation. A static electric field comes from stationary charge distribution. Time-varying fields allow propagating energy."},
    "18.4": {"lesson": "L20-0-01", "prompt": "Compare AM, FM, broadcast digital TV and land mobile voice. Then describe where CDMA, GSM, LTE and 5G fit as radio technologies.", "model": "AM varies carrier amplitude and FM varies instantaneous frequency. Digital TV carries encoded data using its regional modulation standard. Land mobile systems may use analog or digital voice. CDMA is a code-based access method, GSM is a cellular family commonly using time slots, and LTE and 5G NR use multicarrier schemes with standardized access and scheduling."},
    "18.5": {"lesson": "L20-0-05", "prompt": "Compare a two-way dispatch radio and a commercial broadcast receiver by direction, channel access, modulation and receiver goals.", "model": "Dispatch equipment transmits and receives through assigned channels and may use push-to-talk or trunked operation. A broadcast receiver listens to one-to-many program services. Both require selectivity and intelligibility, with channel control and authorization for transmitting."},
    "18.6": {"lesson": "L20-0-05", "prompt": "Draw a superheterodyne receiver from antenna to audio or data. Explain the job of the RF section, mixer, local oscillator, IF and detector.", "model": "The RF section selects and sometimes amplifies desired inputs. The mixer and local oscillator convert frequency to IF. IF filters and amplifiers provide selectivity and gain. The detector recovers information, followed by audio or data stages."},
    "18.7": {"lesson": "L20-0-01", "prompt": "List LF, MF, HF, VHF, UHF, SHF and EHF with approximate frequency limits. Give a familiar band example.", "model": "LF 30–300 kHz, MF 0.3–3 MHz, HF 3–30 MHz, VHF 30–300 MHz, UHF 300–3000 MHz, SHF 3–30 GHz and EHF 30–300 GHz. FM broadcast around 100 MHz is VHF and many cellular bands are UHF."},
    "18.8": {"lesson": "L20-0-05", "prompt": "Describe why RF alignment may adjust an oscillator, tuned RF stage and IF filter. Explain what to measure before changing anything.", "model": "The oscillator sets conversion frequency, RF tuning selects desired input and IF response sets bandwidth and selectivity. Follow model-specific test points and authorized procedure using appropriate generators and monitoring. Record initial behavior and avoid adjustments during unauthorized transmission."},
    "18.9": {"lesson": "L20-0-10", "prompt": "Compute VSWR for a measured standing-wave voltage maximum 3 V and minimum 1.5 V. Explain what the result says about matching and one way to measure.", "model": "VSWR is Vmax/Vmin = 2:1. A 1:1 ratio is ideal matching. A suitable directional instrument can derive the ratio from incident/reflected waves with the correct reference. Check instrument range, calibration and line position.", "values": [{"label": "Voltage standing-wave ratio", "unit": "", "value": 2.0, "tolerance": 1e-07}]},
    "18.10": {"lesson": "L20-0-00", "prompt": "Find free-space wavelength for 300 MHz and 600 MHz and explain why cable wavelength can differ at the same frequency.", "model": "Using λ = v/f and c ≈ 3×10⁸ m/s, the wavelengths are about 1.0 m and 0.50 m. In cable, use the stated velocity factor. Higher frequency gives shorter wavelength at the same propagation speed.", "values": [{"label": "Wavelength at 300 MHz", "unit": "m", "value": 1.0, "tolerance": 1e-07}, {"label": "Wavelength at 600 MHz", "unit": "m", "value": 0.5, "tolerance": 1e-07}]},
    "18.11": {"lesson": "L06-0-02", "prompt": "Explain what goes wrong when a 50 Ω RF link meets a 75 Ω termination. List causes of mismatch and how to locate one.", "model": "The discontinuity causes a reflected wave and reduces delivered signal under many conditions. Connector geometry, cable damage, wrong terminations or frequency-dependent antenna loads can cause mismatch. Use approved reflection or time-domain measurements and verify the specified impedance."},
    "19.1": {"lesson": "L20-0-02", "prompt": "Compare aviation, land mobile and maritime two-way radio systems by users, coverage and normal communication pattern.", "model": "Aviation voice supports air-ground operations on designated systems, land mobile serves field and dispatch groups and maritime VHF supports vessel and shore communication. Channel, equipment, coverage and authorization depend on service."},
    "19.2": {"lesson": "L20-0-08", "prompt": "Explain how a handheld device exchanges voice, video and data with network infrastructure. Distinguish radio interoperability from building cabling standards and name an ANSI/TIA example.", "model": "A radio access network links the device to core services and supports mobility and packet traffic. Voice and video need suitable quality and coding. ANSI/TIA-568 applies to structured premises cabling. Cellular air-interface specifications come from the applicable standards family, such as 3GPP."},
    "19.3": {"lesson": "L20-0-08", "prompt": "Draw an uplink, satellite payload and downlink. Explain path loss, delay, antenna pointing and one difference between low Earth and geostationary orbits.", "model": "The earth station sends an uplink and the satellite receives and retransmits or processes it. The downlink reaches a receiver. Range determines significant loss and delay. GEO satellites appear fixed with long paths, while LEO satellites move relative to the ground and can need tracking or handoff."},
    "19.4": {"lesson": "L19-0-02", "prompt": "Compare a twisted-pair Ethernet segment, a fiber backbone and a wired telephone loop for signal, topology and reasonable tests.", "model": "Ethernet exchanges frames through compatible interfaces and switch links. Fiber backbone uses optical transceivers and loss budgets. A telephone loop serves a pair and voice/signaling requirements. Choose appropriate wire map, link performance, optical loss or approved telecom tests."},
    "19.5": {"lesson": "L20-0-04", "prompt": "Sketch a conventional tip/ring local loop and explain DC feed, off-hook behavior, ringing, pair marking and approved splicing practice.", "model": "The two-wire pair carries feed and speech, and off-hook completes a loop that equipment detects. Ringing uses a distinct signal that can present a hazard. Identify and preserve the correct pair and polarity as specified. Use approved telecom procedures and splice hardware."},
    "20.1": {"lesson": "L28-0-03", "prompt": "Prepare an invoice outline for a job with two labor hours at a stated rate, parts and an authorized extra. Explain which items must be distinguished.", "model": "Itemize labor with rate and quantity, materials, authorization, charges/credits, taxes where applicable and total. Tie it to the work order, clarify estimate versus actual charges and document the terms and any approved changes."},
    "20.2": {"lesson": "L28-0-04", "prompt": "A manufacturer has issued multiple board revisions. Explain how to obtain the correct service literature and verify it matches the equipment.", "model": "Start with authorized manufacturer documentation or a controlled service library. Match model, serial range, board revision and applicable bulletin. Record publication number and revision. Check availability safely and escalate if a current procedure is unavailable."},
    "20.3": {"lesson": "L28-0-03", "prompt": "Cross-reference a discontinued part for a controlled repair. Explain what identifiers and specifications are needed and how approval works.", "model": "Use equipment, BOM and manufacturer part numbers plus revision and package. Compare electrical, mechanical, environmental and approval attributes. Find an authorized replacement or obtain engineering disposition and record traceability."},
    "20.4": {"lesson": "L28-0-02", "prompt": "Write the headings of a service report and explain how a technician can make findings reproducible.", "model": "Include equipment/serial number, complaint, test conditions, tools and measurements, diagnosis, actions/parts, verification and release status. Separate observations from inference and retain records according to policy."},
    "20.5": {"lesson": "L28-0-07", "prompt": "Two technicians bill 20 of 40 available hours and 25 of 30. Calculate each productivity ratio and the department ratio for that period.", "model": "Using the defined billed/available measure, individual results are 50% and about 83.3%. Department productivity is (20 + 25)/(40 + 30) = about 64.3%. Use total hours for the same time window and stated definition.", "values": [{"label": "First technician", "unit": "%", "value": 50.0, "tolerance": 1e-07}, {"label": "Second technician", "unit": "%", "value": 83.3, "tolerance": 0.2}, {"label": "Department", "unit": "%", "value": 64.3, "tolerance": 0.2}]},
    "20.6": {"lesson": "L28-0-04", "prompt": "Draft a brief request to a manufacturer's service desk for an intermittent fault. Identify the information to have ready and how to record the outcome.", "model": "Give model/serial and revision, symptom, conditions, evidence and tests already done, then ask a specific technical question. Use the approved support channel. Record the case ID, advice, authorization and follow-up."},
    "20.7": {"lesson": "L28-0-03", "prompt": "Prepare a service estimate that distinguishes diagnostics, parts, labor and verification. Explain how uncertainty and test planning affect it.", "model": "State the customer-approved scope, assumptions, labor and material costs, and expected tests or acceptance. Identify uncertain work and approval triggers for changes. Plan tests before deciding that repair or replacement is appropriate."},
    "20.8": {"lesson": "L28-0-08", "prompt": "Compare a field visit with an in-shop repair for access, safety, equipment, communication and verification.", "model": "Field work needs site access and hazard review, portable approved tools, local coordination and a fallback if the environment prevents a valid test. Shop work can use controlled fixtures and inventory. Both need records, authorization and acceptance evidence."},
    "20.9": {"lesson": "L22-0-02", "prompt": "Plan a small repair project. List the order for defining scope, scheduling dependencies, tracking changes, verifying output and closing.", "model": "Define acceptance and scope, break work into tasks, identify dependencies/resources and assign timing. Track risks and approved changes. Verify against agreed criteria, document the sign-off and close with records and lessons."},
  };
  const ast = [
    {"number": 1, "module": "M01", "page": "L01-1-03", "topic": "ESD terminology and CMOS protection", "objective": "1.5"},
    {"number": 2, "module": "M01", "page": "L01-0-04", "topic": "Shock physiology and exposure variables", "objective": "1.1", "note": "Use current shock physiology. Risk depends on the current path, duration, body conditions and other factors. The legacy numerical choice is an exam artifact and gives no safe threshold."},
    {"number": 3, "module": "M01", "page": "L01-0-04", "topic": "Electrical shock as a safety hazard", "objective": "1.1"},
    {"number": 4, "module": "M02", "page": "L02-0-03", "topic": "Atomic components and charge", "objective": "2.1"},
    {"number": 5, "module": "M02", "page": "L02-0-03", "topic": "Electron shells as an introductory model", "objective": "2.1"},
    {"number": 6, "module": "M02", "page": "L02-0-03", "topic": "Conductors, semiconductors and insulators", "objective": "2.1"},
    {"number": 7, "module": "M01", "page": "L01-0-07", "topic": "Fire classification and extinguisher selection", "objective": "1.13"},
    {"number": 8, "module": "M02", "page": "L02-0-03", "topic": "Point-charge force and inverse-square distance", "objective": "3.2.2", "note": "For point charges the magnitude is proportional to the product of the charge magnitudes and to the inverse square of their separation. The distance wording in the old question omits the square."},
    {"number": 9, "module": "M09", "page": "L07-0-10", "topic": "Magnetic flux and field-line models", "objective": "2.2.1"},
    {"number": 10, "module": "M05", "page": "L03-0-03", "topic": "Analog multimeter functions", "objective": "8.1"},
    {"number": 11, "module": "M06", "page": "L03-0-00", "topic": "Dual-trace scope and reading the display", "objective": "8.12"},
    {"number": 12, "module": "M02", "page": "L01-0-08", "topic": "Voltage as energy per unit charge", "objective": "2.6", "note": "Voltage is energy per unit charge between two points. Delivered energy also depends on the charge moved."},
    {"number": 13, "module": "M08", "page": "L06-0-01", "topic": "Complex impedance versus resistance", "objective": "2.11", "note": "Impedance includes resistive and reactive effects. A complex impedance describes magnitude and phase at a stated frequency."},
    {"number": 14, "module": "M03", "page": "L02-0-03", "topic": "Resistor color bands and place value", "objective": "3.1.2"},
    {"number": 15, "module": "M07", "page": "L04-0-02", "topic": "Inductance and henry units", "objective": "2.9"},
    {"number": 16, "module": "M03", "page": "L01-0-01", "topic": "Ohm's law versus the power equation", "objective": "2.13", "note": "Ohm’s law relates voltage, current and resistance for an ohmic element. The power equation is a separate relationship that can be combined with it."},
    {"number": 17, "module": "M03", "page": "L01-0-10", "topic": "Electrical power and interchangeable equations", "objective": "2.14"},
    {"number": 18, "module": "M02", "page": "L04-0-03", "topic": "Scientific notation and unit prefixes", "objective": "9.8"},
    {"number": 19, "module": "M04", "page": "L02-0-13", "topic": "Series equivalent resistance", "objective": "4.17"},
    {"number": 20, "module": "M04", "page": "L02-0-13", "topic": "Series circuit current", "objective": "4.17"},
    {"number": 21, "module": "M04", "page": "L02-0-13", "topic": "Parallel branches, common voltage and current", "objective": "4.1", "note": "Parallel branches share the same node voltage. Branch current depends on each branch’s impedance."},
    {"number": 22, "module": "M04", "page": "L02-0-13", "topic": "Parallel equivalent resistance", "objective": "4.17"},
    {"number": 23, "module": "M04", "page": "L05-0-00", "topic": "Series-parallel reduction", "objective": "4.17"},
    {"number": 24, "module": "M13", "page": "L09-1-03", "topic": "Battery capacity versus ideal runtime", "objective": "10.3", "note": "Capacity divided by load current is an ideal runtime illustration. Temperature, cutoff, cell chemistry and discharge rate change usable runtime."},
    {"number": 25, "module": "M06", "page": "L04-0-00", "topic": "AC amplitude, period, frequency and wavelength", "objective": "2.12.1"},
    {"number": 26, "module": "M06", "page": "L04-0-08", "topic": "RMS of a sinusoidal waveform", "objective": "2.12.1", "note": "Dividing peak by √2 assumes a centered sine. Use RMS from the actual waveform for a different shape."},
    {"number": 27, "module": "M06", "page": "L04-0-00", "topic": "Frequency from measured time per cycle", "objective": "8.12"},
    {"number": 28, "module": "M22", "page": "L19-0-04", "topic": "Reading a coaxial cross-section", "objective": "7.3"},
    {"number": 29, "module": "M07", "page": "L07-0-05", "topic": "Turns, geometry and inductance", "objective": "3.3.1", "note": "Turn count, geometry, core permeability and coupling matter. Doubling turns at fixed geometry does not generally double inductance."},
    {"number": 30, "module": "M07", "page": "L04-0-02", "topic": "Equivalent inductance and mutual coupling assumptions", "objective": "2.9", "note": "Use the simple series sum for uncoupled inductors. Coupled coils can add or subtract a mutual term."},
    {"number": 31, "module": "M09", "page": "L07-0-11", "topic": "Transformer applications", "objective": "3.4"},
    {"number": 32, "module": "M09", "page": "L07-0-11", "topic": "Induction and transformer action", "objective": "3.4.1"},
    {"number": 33, "module": "M09", "page": "L07-0-11", "topic": "Primary, secondary and transformer core", "objective": "3.4"},
    {"number": 34, "module": "M09", "page": "L07-0-11", "topic": "Ideal transformer voltage ratios", "objective": "3.4.1", "note": "Use the ideal turns ratio with the same voltage convention on both windings. Actual measurements can differ with loading."},
    {"number": 35, "module": "M07", "page": "L04-0-08", "topic": "RC time constant and fraction of step change", "objective": "9.2", "note": "RC is the time constant, denoted by τ. Both the name and its symbol describe the same quantity. After 1τ, a first-order step has completed about 63% of its change."},
    {"number": 36, "module": "M07", "page": "L07-0-04", "topic": "Series capacitance", "objective": "3.2.1"},
    {"number": 37, "module": "M07", "page": "L06-0-00", "topic": "Capacitive reactance from frequency and capacitance", "objective": "2.10", "note": "Use X_C = 1/(2πfC). At 440 Hz and 9 µF, full precision gives about 40.19 Ω. The source’s nearest rounded option is 40.21 Ω."},
    {"number": 38, "module": "M08", "page": "L06-0-04", "topic": "RC phasors versus total series-circuit phase", "objective": "4.9", "note": "State which element voltage or source voltage is the reference before assigning a phase angle. The total circuit angle depends on R and X."},
    {"number": 39, "module": "M07", "page": "L06-0-00", "topic": "Ideal capacitor lead and lag", "objective": "2.10", "note": "In the ideal capacitor, current leads its own terminal voltage by 90°. The phase of a larger network can be different."},
    {"number": 40, "module": "M07", "page": "L06-0-00", "topic": "Frequency versus capacitive reactance", "objective": "2.10"},
    {"number": 41, "module": "M08", "page": "L06-0-02", "topic": "Parallel AC impedance and branch relationships", "objective": "4.4", "note": "Add parallel branch currents as phasors and calculate Z from the common voltage and total current."},
    {"number": 42, "module": "M22", "page": "L19-0-04", "topic": "Coax characteristic impedance", "objective": "7.3"},
    {"number": 43, "module": "M22", "page": "L19-0-04", "topic": "Coax propagation speed, permittivity and permeability", "objective": "18.10"},
    {"number": 44, "module": "M08", "page": "L06-0-03", "topic": "Series impedance magnitude", "objective": "2.11", "note": "Sum series R and signed net X in rectangular form, then take the magnitude. R and reactance magnitudes add at right angles in the ideal case."},
    {"number": 45, "module": "M11", "page": "L07-0-07", "topic": "Approximate silicon junction drop", "objective": "3.7.2", "note": "The ordinary silicon approximation is about 0.7 V forward at a representative current. Real voltage changes with current, temperature and device."},
    {"number": 46, "module": "M12", "page": "L08-0-05", "topic": "NPN bias conditions and operating point", "objective": "3.5.2", "note": "The keyed pin voltages give the expected polarity order for an NPN, but they imply V_BE = 2 V. That is too large for the usual forward-active silicon model. Calculate the junction differences, then check the collector junction and load."},
    {"number": 47, "module": "M22", "page": "L19-0-03", "topic": "AWG and conductor size", "objective": "7.4"},
    {"number": 48, "module": "M04", "page": "L05-0-01", "topic": "Power from a reduced DC network", "objective": "4.17"},
    {"number": 49, "module": "M04", "page": "L05-0-01", "topic": "Power in one resistor branch", "objective": "4.17"},
    {"number": 50, "module": "M04", "page": "L05-0-00", "topic": "Branch current through a resistor", "objective": "4.17", "note": "Find the voltage across the named resistor and then use that resistor’s value."},
    {"number": 51, "module": "M04", "page": "L02-0-02", "topic": "Wheatstone bridge midpoint voltage", "objective": "3.1.4", "note": "Subtract the two divider midpoint voltages with the requested polarity and keep extra digits until the end."},
    {"number": 52, "module": "M04", "page": "L02-0-02", "topic": "Unloaded divider equation and denominator grouping", "objective": "8.16", "note": "The unloaded divider uses Vout = Vin × Rlower/(Rupper + Rlower). A connected load changes the effective lower leg."},
    {"number": 53, "module": "M04", "page": "L02-0-15", "topic": "Back-solving a loaded divider with branch currents", "objective": "3.1.4", "note": "Apply current conservation at the divider junction. A load in parallel with the lower leg alters the upper current."},
    {"number": 54, "module": "M12", "page": "L08-1-04", "topic": "FET versus BJT input impedance", "objective": "3.5"},
    {"number": 55, "module": "M11", "page": "L08-0-05", "topic": "Zener breakdown and reverse bias", "objective": "3.7.3"},
    {"number": 56, "module": "M12", "page": "L08-1-04", "topic": "Control terminals in BJTs and JFETs", "objective": "3.5.2"},
    {"number": 57, "module": "M12", "page": "L08-0-02", "topic": "MOSFET terminals and bulk connection", "objective": "3.5.1"},
    {"number": 58, "module": "M11", "page": "L08-0-02", "topic": "Legacy UJT versus a thyristor", "objective": "3.6", "note": "A legacy unijunction transistor can generate trigger pulses. A thyristor instead uses regenerative conduction and latches under the stated current conditions."},
    {"number": 59, "module": "M12", "page": "L08-0-04", "topic": "Common-base current gain", "objective": "3.5.3"},
    {"number": 60, "module": "M11", "page": "L08-0-02", "topic": "Thyristor layer and junction count", "objective": "3.6.1"},
    {"number": 61, "module": "M08", "page": "L06-0-03", "topic": "Series RL impedance from resistance and reactance", "objective": "2.11", "note": "Use √(R² + X_L²) for series RL impedance magnitude. Full-precision arithmetic gives about 980.39 Ω. The source uses a rounded reactance and its nearest listed value is 979.93 Ω."},
    {"number": 62, "module": "M08", "page": "L04-0-02", "topic": "Voltage across a parallel LC branch", "objective": "4.4", "note": "Combine the parallel L and C at the same node voltage before adding the series portion. A series LC explanation does not fit the diagram."},
    {"number": 63, "module": "M08", "page": "L06-0-02", "topic": "Source-current magnitude in a parallel RLC network", "objective": "4.4", "note": "Use a common voltage reference. Add resistor current on the real axis and subtract the opposing inductor and capacitor currents on the imaginary axis before taking the magnitude."},
    {"number": 64, "module": "M14", "page": "L10-1-02", "topic": "Decibels for a power ratio", "objective": "9.6", "note": "Use 10 log₁₀ of a power ratio. Use a voltage ratio with 20 log₁₀ when the impedances are equal or the voltage-level definition calls for it."},
    {"number": 65, "module": "M14", "page": "L10-1-02", "topic": "Decibels and approximately half power", "objective": "9.6"},
    {"number": 66, "module": "M14", "page": "L10-1-02", "topic": "Absolute power in dBm and milliwatts", "objective": "9.6", "note": "Convert an absolute dBm level to power using 1 mW as the reference."},
    {"number": 67, "module": "M14", "page": "L10-1-02", "topic": "Reference power for dBm", "objective": "9.6", "note": "0 dBm equals 1 mW. A voltage depends on the specified impedance."},
    {"number": 68, "module": "M10", "page": "L04-0-02", "topic": "Colpitts capacitive feedback network", "objective": "4.5", "note": "Identify the capacitive divider feeding back signal in the Colpitts topology."},
    {"number": 69, "module": "M10", "page": "L11-0-06", "topic": "Crystal oscillator stability", "objective": "4.16"},
    {"number": 70, "module": "M08", "page": "L06-0-05", "topic": "Calculating LC resonance", "objective": "4.8"},
    {"number": 71, "module": "M10", "page": "L06-0-03", "topic": "Differentiator edge pulse. M17 lesson 8 covers flip-flops.", "objective": "4.11", "note": "A small-time-constant differentiator responds to the transition with a brief pulse. Compare this with the separate setup, hold and active-edge behavior of the flip-flop."},
    {"number": 72, "module": "M14", "page": "L10-1-00", "topic": "Parasitic oscillation and conditional damping", "objective": "11.7", "note": "First verify whether ringing or oscillation is genuine. Damping and layout changes depend on the stage impedance and design."},
    {"number": 73, "module": "M14", "page": "L10-0-07", "topic": "Class C conduction angle", "objective": "11.3"},
    {"number": 74, "module": "M16", "page": "L11-0-00", "topic": "Hexadecimal radix", "objective": "9.4"},
    {"number": 75, "module": "M16", "page": "L11-0-07", "topic": "Decimal-to-hexadecimal conversion", "objective": "9.4"},
    {"number": 76, "module": "M16", "page": "L11-0-07", "topic": "Converting each operand to decimal before adding", "objective": "9.4", "note": "Add right to left and carry when a binary column sums to 2 or 3. Converting both operands to decimal is an independent check."},
    {"number": 77, "module": "M17", "page": "L11-0-01", "topic": "Inferring gate behavior from circuit logic", "objective": "13.1"},
    {"number": 78, "module": "M17", "page": "L11-0-03", "topic": "Deriving a truth table from a gate network", "objective": "13.2"},
    {"number": 79, "module": "M20", "page": "L15-0-05", "topic": "EAROM and modern nonvolatile-memory terminology", "objective": "14.4", "note": "EAROM is historical terminology for electrically alterable nonvolatile storage. Verify the data sheet for the properties of the particular memory."},
    {"number": 80, "module": "M20", "page": "L14-0-06", "topic": "CPU control, arithmetic and interfaces", "objective": "14.3"},
    {"number": 81, "module": "M06", "page": "L03-0-09", "topic": "Time-base scaling and pulse width", "objective": "2.12.2"},
    {"number": 82, "module": "M26", "page": "L20-0-04", "topic": "Legacy Ethernet and cable-TV impedances. M22 covers media.", "objective": "18.11", "note": "Legacy 50 Ω coax Ethernet and 75 Ω cable TV use different systems. Most modern wired Ethernet uses twisted pairs or fiber."},
    {"number": 83, "module": "M15", "page": "L12-0-06", "topic": "Flux, oxides and solder wetting", "objective": "5.4"},
    {"number": 84, "module": "M15", "page": "L29-0-02", "topic": "Tin-lead eutectic composition and melting point", "objective": "5.5", "note": "Read alloy compositions in the specified order. The familiar eutectic electronics solder is 63% tin and 37% lead, melting at about 183 °C. Use the approved alloy or lead-free process for actual work."},
    {"number": 85, "module": "M14", "page": "L10-0-04", "topic": "Amplifier stage coupling", "objective": "11.1.1", "note": "Identify whether the stage uses direct, capacitive or transformer coupling and which DC bias is preserved."},
    {"number": 86, "module": "M14", "page": "L10-0-09", "topic": "Difference-amplifier transfer and resistor ratios", "objective": "11.6.1", "note": "Check both resistor ratios before claiming an ideal difference amplifier rejects common-mode input."},
    {"number": 87, "module": "M13", "page": "L08-0-00", "topic": "Power-supply ripple and pi-filter tradeoffs. M08 covers AC.", "objective": "10.4.3", "note": "In a π filter the output is across the second shunt capacitor and load. Compare ripple with unchanged loading and stated ripple frequency."},
    {"number": 88, "module": "M05", "page": "L13-0-00", "topic": "Schematic purpose versus other drawing types", "objective": "6.3"},
    {"number": 89, "module": "M01", "page": "L01-1-03", "topic": "Humidity, vinyl and an illustrative ESD table. M15 covers ESD at the bench.", "objective": "1.5", "note": "ESD examples depend on material, contact and humidity. Use verified ESD controls regardless of a historical table’s rounded voltage."},
    {"number": 90, "module": "M17", "page": "L11-0-09", "topic": "Binary counter modulus", "objective": "13.3"},
    {"number": 91, "module": "M15", "page": "L12-0-08", "topic": "Selecting a desoldering method for the joint", "objective": "5.11", "note": "Choose wick or suction for the geometry and thermal limits and verify the pad or plated barrel afterward."},
    {"number": 92, "module": "M27", "page": "L20-0-11", "topic": "Time-division multiplexing in historical voice networks", "objective": "19.4", "note": "Time-division multiplexing interleaves channels into time slots. It is a method of sharing a link and is still relevant to the historical network example."},
    {"number": 93, "module": "M27", "page": "L19-0-02", "topic": "Local exchange carrier and local loop", "objective": "19.5"},
    {"number": 94, "module": "M27", "page": "L20-0-07", "topic": "Circuit-switched path versus packet forwarding", "objective": "19.4", "note": "Circuit switching holds a path for the call. Packet switching forwards discrete units through shared links."},
    {"number": 95, "module": "M27", "page": "L20-0-01", "topic": "Classic multiple access and modern successors", "objective": "18.4", "note": "Separate historical cellular families and access methods from current LTE and 5G radio terminology."},
    {"number": 96, "module": "M25", "page": "L19-0-09", "topic": "Historical CRT signal intensity and amplitude", "objective": "17.1.1", "note": "CRT descriptions are historical display theory. Compare the drive and brightness behavior with the modern display cases."},
    {"number": 97, "module": "M26", "page": "L20-0-03", "topic": "Electric and magnetic vectors in an ideal far-field wave", "objective": "18.3", "note": "For an ideal plane wave in the far field the E and H axes are mutually perpendicular and transverse to propagation."},
    {"number": 98, "module": "M26", "page": "L20-0-03", "topic": "Vertical polarization and field-axis geometry", "objective": "18.3", "note": "Vertical polarization names the electric field orientation for the stated geometry."},
    {"number": 99, "module": "M26", "page": "L20-0-00", "topic": "Conventional four-meter band label", "objective": "18.7", "note": "Four-meter names a roughly 70 MHz band in some regions. Use the applicable allocation before making any on-air decision."},
    {"number": 100, "module": "M25", "page": "L19-0-09", "topic": "Common-anode LED drive. M17 lesson 5 also covers it.", "objective": "17.2.1", "note": "In a common-anode display, selected cathodes are driven lower through a suitable current-limited path. Compare common-cathode drive to check your reasoning."},
  ];
  const assignments = {
    "sg-w01-ch02-p007-015": {"chapter": 2, "printed": [[7, 15]], "pages": "7–15", "page": "L01-0-06", "module": "M01"},
    "sg-w01-ch03-p016-018": {"chapter": 3, "printed": [[16, 18]], "pages": "16–18", "page": "L04-0-03", "module": "M02"},
    "alf-v15-m03-ch04-p027": {"chapter": 4, "printed": [[27, 27]], "pages": "27", "page": "L01-0-10", "module": "M03"},
    "m03-b45-book-ch05-resistor-section": {"chapter": 5, "printed": [[36, 37]], "pages": "36–37", "page": "L02-0-03", "module": "M03", "instruction": "Use the resistance review and color-code examples. Decode one unfamiliar resistor, then calculate its tolerance range."},
    "sg-w02-ch04-p027-031": {"chapter": 4, "printed": [[28, 31]], "pages": "28–31", "page": "L02-0-15", "module": "M04", "instruction": "Compare the series/parallel reductions and the loaded divider to your own node-by-node calculation. Printed p. 27 is an earlier M03 reading."},
    "m04-b46-ch05-series-parallel-crossreading": {"chapter": 5, "printed": [[37, 39]], "pages": "37–39", "page": "L05-0-04", "module": "M04", "instruction": "Read the series, parallel and mixed network examples. Label the common nodes before reproducing a reduction."},
    "sg-w13-ch18-p161-162": {"chapter": 18, "printed": [[161, 162]], "pages": "161–162", "page": "L13-0-06", "module": "M05"},
    "m05-b47-ch19-meter-reading": {"chapter": 19, "printed": [[167, 170]], "pages": "167–170", "page": "L03-0-03", "module": "M05", "instruction": "Compare meter movement, sensitivity, input resistance and how instruments affect a circuit. Use the Alfred safety lesson and specified test equipment for current work."},
    "m05-b47-ch08-probe-context": {"chapter": 8, "printed": [[63, 65]], "pages": "63–65", "page": "L13-0-07", "module": "M05", "instruction": "Read how real capacitors and inductors behave. Explain why a probe’s capacitance changes its loading with frequency."},
    "v50-m06-ch06-whole": {"chapter": 6, "printed": [[45, 47]], "pages": "45–47", "page": "L04-0-08", "module": "M06", "instruction": "Use the opening AC discussion to connect amplitude and frequency to your scope observations. The full impedance and phase analysis is assigned in M08."},
    "m06-b48-ch03-notation": {"chapter": 3, "printed": [[16, 19]], "pages": "16–19", "page": "L04-0-08", "module": "M06", "instruction": "Check the powers of ten, frequency, period and AC quantity examples. Solve a similar case using consistent units."},
    "m06-b48-ch19-scope": {"chapter": 19, "printed": [[172, 175]], "pages": "172–175", "page": "L03-0-04", "module": "M06", "instruction": "Compare the controls and waveforms with Alfred’s scope lesson. Follow current instrument instructions and safe-work procedures for any real measurement."},
    "sg-w04-ch03-p019-022": {"chapter": 3, "printed": [[16, 24]], "pages": "16–24", "page": "L06-0-00", "module": "M07"},
    "m07-b49-ch05-components": {"chapter": 5, "printed": [[39, 42]], "pages": "39–42", "page": "L07-0-05", "module": "M07", "instruction": "Compare dielectric and core construction. Choose how an intended inductance, capacitance or frequency affects the component selection."},
    "m07-b49-ch08-reactive-parts": {"chapter": 8, "printed": [[63, 65]], "pages": "63–65", "page": "L07-0-00", "module": "M07", "instruction": "Compare real capacitor and coil choices. Identify one rating and one limitation you would look up in a specific part’s documentation."},
    "sg-w06-ch06-p045-049": {"chapter": 6, "printed": [[45, 52]], "pages": "45–52", "page": "L06-1-03", "module": "M08"},
    "sg-w07-ch07-p053-057": {"chapter": 7, "printed": [[53, 61]], "pages": "53–61", "page": "L07-0-01", "module": "M09"},
    "b42-full-ch05": {"chapter": 5, "printed": [[36, 44]], "pages": "36–44", "page": "L07-1-02", "module": "M09"},
    "b52-m10-ch05-filters": {"chapter": 5, "printed": [[36, 44]], "pages": "36–44", "page": "L04-0-00", "module": "M10"},
    "b52-m10-ch10-special": {"chapter": 10, "printed": [[79, 84]], "pages": "79–84", "page": "L04-0-02", "module": "M10"},
    "b52-m10-ch12-pll": {"chapter": 12, "printed": [[96, 97]], "pages": "96–97", "page": "L11-0-05", "module": "M10", "instruction": "Follow the input, IF and frequency detector in the guide. Draw the phase detector, loop filter, controlled oscillator and feedback path using the Alfred PLL lesson."},
    "b52-m10-ch16-multivibrators": {"chapter": 16, "printed": [[138, 143]], "pages": "138–143", "page": "L11-0-09", "module": "M10", "instruction": "Compare timing, storage and state changes in the digital chapter. Use the multivibrator lesson to explain what starts and ends each pulse or state."},
    "sg-w08-ch09-p072-076": {"chapter": 9, "printed": [[72, 73], [75, 76]], "pages": "72–73, 75–76", "page": "L08-0-05", "module": "M11"},
    "b42-full-ch08": {"chapter": 8, "printed": [[62, 69]], "pages": "62–69", "page": "L08-0-04", "module": "M11"},
    "v50-m12-ch09-whole": {"chapter": 9, "printed": [[70, 78]], "pages": "70–78", "page": "L08-0-05", "module": "M12"},
    "b42-full-ch10": {"chapter": 10, "printed": [[79, 84]], "pages": "79–84", "page": "L10-0-07", "module": "M12"},
    "sg-w09-ch11-p085-089": {"chapter": 11, "printed": [[85, 90]], "pages": "85–90", "page": "L08-0-02", "module": "M13"},
    "sg-w10-ch12-selected": {"chapter": 12, "printed": [[91, 101]], "pages": "91–101", "page": "L10-0-03", "module": "M14", "instruction": "Compare configuration, bias, coupling, class and gain. Recalculate one example with the applicable load assumption before taking the chapter quiz."},
    "v50-m15-ch20-whole": {"chapter": 20, "printed": [[176, 181]], "pages": "176–181", "page": "L12-0-06", "module": "M15"},
    "sg-w11-ch16-p132-140": {"chapter": 16, "printed": [[132, 136], [138, 140]], "pages": "132–136, 138–140", "page": "L11-0-00", "module": "M16"},
    "v50-m17-ch16-whole": {"chapter": 16, "printed": [[132, 148]], "pages": "132–148", "page": "L11-0-02", "module": "M17"},
    "v50-m18-ch18-whole": {"chapter": 18, "printed": [[159, 164]], "pages": "159–164", "page": "L18-1-06", "module": "M18"},
    "b61-m19-ch18-interconnect-selected": {"chapter": 18, "printed": [[161, 164]], "pages": "161–164", "page": "L19-0-03", "module": "M19", "instruction": "Use the block diagram and schematic examples to explain a first-good/first-bad diagnostic decision. M18 is the main reading of Chapter 18.", "supporting": true},
    "sg-w14-ch17-p149-150": {"chapter": 17, "printed": [[149, 150]], "pages": "149–150", "page": "L14-0-06", "module": "M20"},
    "v50-m21-ch17-whole": {"chapter": 17, "printed": [[149, 158]], "pages": "149–158", "page": "L14-0-00", "module": "M21"},
    "sg-w19-ch13-p108-109": {"chapter": 13, "printed": [[109, 110]], "pages": "109–110", "page": "L19-0-04", "module": "M22"},
    "v50-m23-ch19-whole": {"chapter": 19, "printed": [[165, 175]], "pages": "165–175", "page": "L03-0-06", "module": "M23"},
    "v50-m24-ch12-whole": {"chapter": 12, "printed": [[91, 96], [97, 100]], "pages": "91–96, 97–100", "page": "L10-0-07", "module": "M24", "instruction": "Apply the earlier amplifier reading to audio signal levels, clipping and the difference between a power ratio and a referenced level."},
    "sg-w19-ch09-p077": {"chapter": 9, "printed": [[77, 78]], "pages": "77–78", "page": "L19-0-10", "module": "M25"},
    "sg-w20-ch13-p104-107": {"chapter": 13, "printed": [[104, 112]], "pages": "104–112", "page": "L20-0-05", "module": "M26"},
    "sg-w20-ch14-p113-114": {"chapter": 14, "printed": [[113, 119]], "pages": "113–119", "page": "L20-0-01", "module": "M26"},
    "sg-w20-ch15-p120-121": {"chapter": 15, "printed": [[120, 131]], "pages": "120–131", "page": "L20-0-07", "module": "M27"},
    "sg-w28-ch21-p182-184": {"chapter": 21, "printed": [[182, 187]], "pages": "182–187", "page": "L20-1-02", "module": "M28"},
    "sg-w28-ch22-p188-190": {"chapter": 22, "printed": [[188, 193]], "pages": "188–193", "page": "L28-0-02", "module": "M28"},
    "b42-historical-ch01": {"chapter": 1, "printed": [[1, 6]], "pages": "1–6", "page": "L28-0-08", "module": "M28"},
  };
  const chapters = {
    1: {"title": "The ETA certification program", "printed": [1, 6], "quiz": [6, 6], "sections": [{"printed": [1, 6], "topic": "ETA certification levels, ethics and certification administration", "objectives": ["20.4", "20.6"]}]},
    2: {"title": "Safety precautions", "printed": [7, 15], "quiz": [15, 15], "sections": [{"printed": [7, 10], "topic": "Shock, isolation, grounding and high-voltage hazards", "objectives": ["1.1", "1.3", "1.7", "10.1"]}, {"printed": [11, 15], "topic": "Fires, emergency response and field safety", "objectives": ["1.6", "1.12", "1.13", "1.14"]}]},
    3: {"title": "Basic mathematics for electronics", "printed": [16, 24], "quiz": [23, 24], "quizLabel": "Worked problems and reference tables", "sections": [{"printed": [16, 19], "topic": "Scientific units, power, source resistance and basic wave relationships", "objectives": ["9.8", "9.9", "9.1", "2.12.1"]}, {"printed": [20, 24], "topic": "Capacitor charge, time constant, inductance, impedance and resonance", "objectives": ["3.2.2", "9.2", "2.11", "4.8"]}]},
    4: {"title": "DC circuits", "printed": [25, 35], "quiz": [34, 34], "sections": [{"printed": [25, 27], "topic": "Electrical matter, circuit quantities, Ohm’s law and power", "objectives": ["2.1", "2.6", "9.1"]}, {"printed": [28, 35], "topic": "Series and parallel networks, load power, measurements and unit review", "objectives": ["4.1", "4.10", "4.17", "8.6"]}]},
    5: {"title": "Capacitance, inductance, transformers and filters", "printed": [36, 44], "quiz": [44, 44], "sections": [{"printed": [36, 39], "topic": "Resistance, markings and mixed networks", "objectives": ["3.1.2", "4.17"]}, {"printed": [39, 41], "topic": "Capacitance, construction, coil cores and combinations", "objectives": ["2.8", "3.2.1", "2.9", "3.3.1"]}, {"printed": [41, 44], "topic": "Transformer ratios and filter behavior", "objectives": ["3.4.1", "4.13", "4.8"]}]},
    6: {"title": "AC circuit operations", "printed": [45, 52], "quiz": [52, 52], "sections": [{"printed": [45, 47], "topic": "AC quantities, reactance and phase", "objectives": ["2.12.1", "2.10", "4.9"]}, {"printed": [48, 52], "topic": "Impedance in combination circuits, vectors and power factor", "objectives": ["2.11", "4.3", "4.4", "4.7"]}]},
    7: {"title": "Generators, alternators and motors", "printed": [53, 61], "quiz": [58, 58], "sections": [{"printed": [53, 58], "topic": "Generators, alternators, motor types and three-phase concepts", "objectives": ["2.2", "2.5", "3.4.1"]}, {"printed": [59, 61], "topic": "AC electronics unit review", "objectives": ["2.10", "4.4", "4.8", "9.2"]}]},
    8: {"title": "Electronic components", "printed": [62, 69], "quiz": [69, 69], "sections": [{"printed": [62, 63], "topic": "Cells, fuses, protective devices and basic parts", "objectives": ["10.3", "10.3.1", "1.4", "3.1"]}, {"printed": [63, 66], "topic": "Capacitors, resistors, inductors and historical vacuum devices", "objectives": ["3.1.1", "3.2", "3.3", "10.6"]}, {"printed": [67, 69], "topic": "Diodes, controlled semiconductors, packages and memory", "objectives": ["3.7", "3.6.1", "3.8", "14.4"]}]},
    9: {"title": "Semiconductors", "printed": [70, 78], "quiz": [78, 78], "sections": [{"printed": [70, 74], "topic": "Material, junction operation, bias and diode types", "objectives": ["3.7.1", "3.7.2", "3.7.3"]}, {"printed": [74, 78], "topic": "Transistors, thyristor behavior and optical devices", "objectives": ["3.5.1", "3.5.2", "3.6.1", "17.3"]}]},
    10: {"title": "Discrete solid-state circuits", "printed": [79, 84], "quiz": [83, 83], "sections": [{"printed": [79, 81], "topic": "Recognizing circuits, packages and circuit functions", "objectives": ["3.8", "4.13", "6.10"]}, {"printed": [82, 84], "topic": "Component tests, switching and semiconductor unit review", "objectives": ["3.6.2", "3.7.2", "6.6", "13.9"]}]},
    11: {"title": "Electronic power supplies", "printed": [85, 90], "quiz": [90, 90], "sections": [{"printed": [85, 87], "topic": "Line and transformer supplies, rectifiers and DC estimates", "objectives": ["10.1", "10.2", "10.9", "10.10"]}, {"printed": [88, 90], "topic": "Filtering, regulation and power-supply fault reasoning", "objectives": ["10.4", "10.5", "10.11"]}]},
    12: {"title": "Amplifiers, gain and decibels", "printed": [91, 103], "quiz": [101, 101], "sections": [{"printed": [91, 96], "topic": "Amplifier stages, bias, coupling, class and gain", "objectives": ["11.1.1", "11.2", "11.3", "11.3.1", "11.3.2"]}, {"printed": [97, 100], "topic": "Logarithmic ratios, reference units and load assumptions", "objectives": ["9.6", "11.4", "11.8"]}, {"printed": [101, 103], "topic": "Amplifier practice and analog circuits unit review", "objectives": ["11.6.1", "11.7", "11.9"]}]},
    13: {"title": "Basic radio and RF", "printed": [104, 112], "quiz": [112, 112], "sections": [{"printed": [104, 108], "topic": "Radio blocks, conversion, detection and antennas", "objectives": ["18.2", "18.4", "18.6", "18.8"]}, {"printed": [109, 112], "topic": "Cable losses, bands, propagation, filtering and RF safety", "objectives": ["7.10", "18.1", "18.7", "1.8", "4.13"]}]},
    14: {"title": "Transmitters", "printed": [113, 119], "quiz": [119, 119], "sections": [{"printed": [113, 115], "topic": "Transmitter classes, modulation and historic RF devices", "objectives": ["18.4", "18.5", "18.8"]}, {"printed": [116, 119], "topic": "Feedline, propagation, directivity and polarization", "objectives": ["18.2.1", "18.3", "18.9", "18.11"]}]},
    15: {"title": "Telephone systems", "printed": [120, 131], "quiz": [130, 130], "sections": [{"printed": [120, 124], "topic": "Basic telephone loop, switching, trunking and signaling", "objectives": ["19.4", "19.5"]}, {"printed": [125, 131], "topic": "Multiplexing, cellular access, wired networks and telecommunications review", "objectives": ["19.1", "19.2", "18.4", "19.4"]}]},
    16: {"title": "Digital concepts and logic", "printed": [132, 148], "quiz": [148, 148], "sections": [{"printed": [132, 137], "topic": "Place values, Boolean logic and truth tables", "objectives": ["9.4", "9.5", "13.1", "13.2"]}, {"printed": [138, 143], "topic": "Memory, flip-flops, counters, registers and arithmetic", "objectives": ["13.3", "13.4", "13.10", "14.4"]}, {"printed": [144, 148], "topic": "Computer ports, buses, interfaces and digital quiz", "objectives": ["13.5", "14.1", "14.9", "12.5"]}]},
    17: {"title": "Microprocessors and controllers", "printed": [149, 158], "quiz": [156, 156], "sections": [{"printed": [149, 152], "topic": "CPU, microcontroller, sensing, control and setpoints", "objectives": ["13.12", "14.3", "14.5"]}, {"printed": [153, 158], "topic": "Programming, debugging and digital/microprocessor unit review", "objectives": ["14.6", "14.7", "13.9", "14.4"]}]},
    18: {"title": "Diagnostic techniques", "printed": [159, 164], "quiz": [164, 164], "sections": [{"printed": [159, 160], "topic": "Diagnosing symptoms, evidence and troubleshooting flow", "objectives": ["6.9", "13.9", "20.4"]}, {"printed": [161, 164], "topic": "Block and schematic interpretation, test decisions and repair verification", "objectives": ["6.2", "6.3", "6.8", "20.8"]}]},
    19: {"title": "Test equipment", "printed": [165, 175], "quiz": [175, 175], "sections": [{"printed": [165, 167], "topic": "Test source selection, equipment features and safe isolation concepts", "objectives": ["8.3", "8.5", "8.15"]}, {"printed": [168, 172], "topic": "Meter burden, component and capacitance tests and instrument limits", "objectives": ["8.1", "8.2", "8.6", "8.8", "8.9"]}, {"printed": [173, 175], "topic": "Scope controls, timebase, probes and display interpretation", "objectives": ["8.12", "8.12.1", "11.8"]}]},
    20: {"title": "Soldering, desoldering and PCB repair", "printed": [176, 181], "quiz": [180, 180], "sections": [{"printed": [176, 180], "topic": "Materials, hazards, workmanship, rework and solder tools", "objectives": ["5.1", "5.2", "5.4", "5.5", "5.7", "5.8", "5.11", "5.12"]}, {"printed": [181, 181], "topic": "Mixed diagnostic and workmanship unit review", "objectives": ["6.8", "8.12", "5.8.2", "2.8"]}]},
    21: {"title": "Record keeping and service management", "printed": [182, 187], "quiz": [187, 187], "sections": [{"printed": [182, 184], "topic": "Service records, scheduling, contracts and invoices", "objectives": ["20.1", "20.2", "20.4", "20.7"]}, {"printed": [185, 187], "topic": "Productivity, inventory and professional conduct", "objectives": ["20.3", "20.5", "20.8"]}]},
    22: {"title": "Technical writing", "printed": [188, 193], "quiz": [193, 193], "sections": [{"printed": [188, 191], "topic": "Writing for a reader, planning and verifying a draft", "objectives": ["20.4", "20.6", "20.9"]}, {"printed": [192, 193], "topic": "Technical reports, instructions and shop management review", "objectives": ["20.1", "20.4", "20.7", "20.9"]}]},
  };
  const unitReviews = [
    ["DC electronics", [35, 35], [3, 4]],
    ["AC electronics", [59, 61], [5, 6, 7]],
    ["Components and semiconductors", [84, 84], [8, 9, 10]],
    ["Analog circuits", [102, 103], [11, 12]],
    ["RF and telecommunications", [131, 131], [13, 14, 15]],
    ["Digital circuits and microprocessors", [157, 158], [16, 17]],
    ["Diagnostics, instruments and workmanship", [181, 181], [18, 19, 20]],
  ];
  const appendix = [
    {"form": 1, "printed": [194, 194], "questions": [1, 12], "topics": [{"topic": "Wavelength and decibel ratios", "objectives": ["9.3", "9.6"]}, {"topic": "Number conversion and binary addition", "objectives": ["9.4"]}, {"topic": "Resistor markings, thermistors, capacitor networks and wire size", "objectives": ["3.1.2", "3.1.3", "2.8", "7.4"]}, {"topic": "Full-wave ripple, sensing, autotransformers and dual traces", "objectives": ["10.10", "2.12", "8.15", "8.12"]}]},
    {"form": 1, "printed": [195, 195], "questions": [13, 26], "topics": [{"topic": "Semiconductor and IC behavior, measurements and unit notation", "objectives": ["3.7.2", "3.8", "8.1", "9.8"]}, {"topic": "LED drive and capacitor markings", "objectives": ["17.2.1", "3.2"]}, {"topic": "Digital storage scopes, microphones, antenna length and bit combinations", "objectives": ["8.12", "16.2", "18.10", "9.4"]}]},
    {"form": 1, "printed": [196, 196], "questions": [27, 40], "topics": [{"topic": "Inductor behavior, computer interfaces and display technologies", "objectives": ["2.9", "14.9", "17.1.1"]}, {"topic": "AM and FM, base conversions, dBm and differential amplifiers", "objectives": ["18.4", "9.4", "9.6", "11.6.1"]}, {"topic": "DC and AC motor behavior", "objectives": ["2.5"]}]},
    {"form": 1, "printed": [197, 197], "questions": [41, 54], "topics": [{"topic": "Voltage, op-amp terminology, response and overcurrent protection", "objectives": ["2.6", "11.6", "11.4", "1.4"]}, {"topic": "Transformer supplies, rectified waveforms and RMS", "objectives": ["10.2", "10.9", "10.10", "2.12.1"]}, {"topic": "π filters and inductive response", "objectives": ["10.4.3", "2.10"]}]},
    {"form": 1, "printed": [198, 198], "questions": [55, 67], "topics": [{"topic": "Capacitor charge, time constant, geometry and reactance", "objectives": ["3.2.1", "9.2", "2.10"]}, {"topic": "Filtering, capacitor tests, regulation and Zener limiting", "objectives": ["10.4", "8.9", "10.5", "3.7.3"]}]},
    {"form": 1, "printed": [199, 199], "questions": [68, 81], "topics": [{"topic": "Regulated circuits, conductor sizes, cells and flux", "objectives": ["10.5", "7.4", "10.3", "5.4"]}, {"topic": "Core laminations, resistor voltage and power", "objectives": ["3.4.2", "9.1"]}, {"topic": "Cable loss, antenna dimensions and standing waves", "objectives": ["7.10", "18.2", "18.9", "18.10"]}]},
    {"form": 1, "printed": [200, 200], "questions": [82, 94], "topics": [{"topic": "RF sidebands, power ratios and reference levels", "objectives": ["18.4", "9.6"]}, {"topic": "Digital gates, display operation and logic testing", "objectives": ["13.1", "17.2.2", "13.8"]}, {"topic": "SCR, JFET, MOSFET, ESD and battery safety", "objectives": ["3.6.1", "3.5.2", "1.5", "10.3.1"]}, {"topic": "Electrical generation", "objectives": ["2.5"]}]},
    {"form": 1, "printed": [201, 201], "questions": [95, 100], "topics": [{"topic": "Baseband signal level and spectrum display", "objectives": ["16.9", "8.13"]}, {"topic": "Nonvolatile storage, solder/workmanship evidence and phase", "objectives": ["14.4", "5.7", "5.8", "4.9"]}]},
    {"form": 2, "printed": [202, 202], "questions": [1, 12], "topics": [{"topic": "Legacy disk, memory, display and PC components", "objectives": ["14.1", "14.4", "16.1"]}, {"topic": "Scope displays, receiver IF and cable attenuation", "objectives": ["8.12", "18.6", "7.10"]}, {"topic": "Audio fault isolation, radio gain, charging and LED use", "objectives": ["16.8", "18.6", "10.3.1", "17.2.1"]}]},
    {"form": 2, "printed": [203, 203], "questions": [13, 25], "topics": [{"topic": "Scope terminology, inverting op-amp, circuit types and signal definitions", "objectives": ["8.12.1", "11.6.1", "4.13", "16.4"]}, {"topic": "Stored-energy precautions and schematics", "objectives": ["10.1", "6.3"]}, {"topic": "Resistive equivalents and audio signals", "objectives": ["4.17", "16.9"]}]},
    {"form": 2, "printed": [204, 204], "questions": [26, 37], "topics": [{"topic": "DC generation, safe fault isolation and a diode-capacitor doubler", "objectives": ["2.5", "13.9", "2.8", "10.10"]}, {"topic": "Fiber, meter choice and block/logic interpretation", "objectives": ["17.7", "8.1", "6.2", "13.1"]}, {"topic": "PC memory and LED bias", "objectives": ["14.4", "17.2.1"]}]},
    {"form": 2, "printed": [205, 205], "questions": [38, 49], "topics": [{"topic": "Zener rating, rectification and switch-mode conversion", "objectives": ["3.7.3", "10.10", "10.11"]}, {"topic": "Analog speed control, PC interfaces, capacitor combinations and Ohm’s law", "objectives": ["11.6", "14.9", "2.8", "9.1", "2.12"]}]},
    {"form": 2, "printed": [206, 206], "questions": [50, 61], "topics": [{"topic": "Analog scales, scope axes, inductive and capacitive reactance", "objectives": ["8.1", "8.12.1", "2.10", "9.2"]}, {"topic": "Cells, regulation, magnetic force and antenna references", "objectives": ["10.3", "10.5", "2.5", "18.2"]}, {"topic": "Components, instruments and differential gain", "objectives": ["3.7", "8.5", "11.6.1"]}]},
    {"form": 2, "printed": [207, 207], "questions": [62, 73], "topics": [{"topic": "Generator excitation, armature paths and electrical quantities", "objectives": ["2.5", "2.6", "2.11"]}, {"topic": "Transformer ratio, semiconductor behavior, tuned circuits and inductor sums", "objectives": ["3.4.1", "3.5", "4.8", "2.9"]}]},
    {"form": 2, "printed": [208, 208], "questions": [74, 87], "topics": [{"topic": "Photo devices, blocks, capacitors, inductors and resistor markings", "objectives": ["17.3", "6.2", "2.8", "2.9", "3.1.2"]}, {"topic": "Feedline selection, logic tracing and encoding", "objectives": ["18.2.1", "13.8", "9.4"]}, {"topic": "Varying capacitance, meter multipliers, resonance and MOSFET behavior", "objectives": ["3.2.1", "8.2", "4.8", "3.5.1"]}]},
    {"form": 2, "printed": [209, 209], "questions": [88, 100], "topics": [{"topic": "Transformer effects, PLLs, RF and optical displays", "objectives": ["3.4", "4.12", "18.6", "17.1.1"]}, {"topic": "Solder tools, ferrite, binary addition, drift and diode behavior", "objectives": ["5.11", "3.3", "9.4", "11.4", "3.7.1"]}, {"topic": "Line-of-sight propagation", "objectives": ["18.1", "18.7"]}]},
  ];
  const lessonNotes = {
    "M03:L01-0-01": [["Choose a formula by the quantity you need", "Power P is energy per time. Energy E = Pt uses a constant P over time t. Charge Q = It uses constant current, and Q = CV uses ideal capacitor voltage. For example, a 0.25 W load for 40 s takes 10 J. A 20 µF capacitor at 5 V stores 100 µC of charge magnitude on each plate. RC time constant, LC resonance and AC reactance describe different circuit behavior. The 9.2 task asks you to retrieve those relations, their units and the conditions for using a decibel ratio."]],
    "M03:L02-0-06": [["Choose a thermistor or thermocouple", "A thermistor changes resistance with temperature. An NTC thermistor’s resistance falls with rising temperature and a divider can convert that into a voltage. A thermocouple generates a small voltage associated with the temperature difference between its measurement and reference junctions. Its readout accounts for the reference junction. Identify which mechanism is present before interpreting a meter reading."]],
    "M08:L06-0-02": [["Calculate total current for three parallel AC branches", "Use the common AC voltage as 0° reference. If the resistive branch draws 1.20 A RMS, the inductor 1.20 A RMS lagging 90° and the capacitor 0.30 A RMS leading 90°, total current is 1.20 − j0.90 A. Its magnitude is 1.50 A and it lags by about 36.9°. Two reactive branch currents can partly cancel while the real load still draws current."]],
    "M09:L07-0-01": [
      ["Generator excitation and commutation in the book", "In a wound-field generator the field current establishes magnetic flux. Rotation changes flux linkage and induces voltage. A DC generator’s commutator switches the armature connections in step with rotation, so the external polarity remains one direction. Slip rings preserve a rotating connection without that switching. On paper, increasing field excitation at the same speed generally increases open-circuit voltage within the unsaturated range."],
      ["Three-phase and induction-motor reasoning", "Three-phase windings create fields displaced in time and space. Their combined field rotates and induces rotor current in an induction motor by relative motion. A loaded induction motor normally runs below synchronous speed, which is 120f divided by pole count in rpm. A four-pole 60 Hz motor has 1800 rpm synchronous speed. Phase order determines rotation direction in the ideal model. Actual service tests and reconnection follow qualified procedures."],
      ["Series, shunt and compound self-excitation", "A self-excited generator supplies its own field current. Residual magnetism can produce an initial voltage when the machine turns. With the correct polarity, speed and field circuit, that voltage drives field current that strengthens the flux and builds the generated voltage. A series field carries the load current. A shunt field is connected across the generator terminals and draws its own current from the generated voltage. A compound generator uses both windings. In a cumulative compound arrangement the series field reinforces the shunt field as load increases. In a differential arrangement it opposes the shunt field. These are the generator connections described in Chapter 7, printed page 54."],
      ["Worked example · Compare the field with the load disconnected", "Consider a series generator and a shunt generator at the same running speed. With the load disconnected, the series field carries essentially no current and the machine may produce only a small voltage from residual flux. The shunt field still has a closed path across its own terminals and can sustain excitation if the buildup conditions are met. Now reconnect a load in the paper model. In a cumulative compound design, the rising series-field current can help offset some of the drop in terminal voltage under load. Trace the current through the field before predicting the voltage."],
    ],
    "M11:L08-0-03": [["Historical vacuum devices and their modern analogies", "A heated cathode can emit electrons into a vacuum. The positive plate or anode of a thermionic diode collects them, enabling rectification in one direction. A triode adds a control grid that changes plate current. A load can convert that change to signal voltage. Treat this as device-history and schematic-reading practice. Tube equipment can contain hazardous voltages."]],
    "M13:L08-0-00": [["Full-wave average DC and meter interpretation", "An unfiltered ideal full-wave rectifier produces the absolute value of the sine. Its mean DC value is 2Vpeak/π and its RMS equals that of the original centered sine. With a filter capacitor, loaded DC approaches the rectified peak less losses and ripple. For a 10 V peak input, the ideal unfiltered average is about 6.37 V and the RMS about 7.07 V. Identify the quantity the instrument is measuring."]],
    "M14:L10-1-02": [["Absolute cable-TV signal level in dBmV", "dBmV uses 1 mV RMS as its voltage reference. A 0 dBmV signal therefore measures 1 mV RMS. At a matched 75 Ω load, that is about 13.3 nW or −48.75 dBm relative to 1 mW. State the impedance when changing a voltage level into power."]],
    "M16:L11-0-07": [["Add binary values one column at a time", "Work from the least significant bit. Write 0 and carry 1 for a two-unit column sum. Write 1 and carry 1 for a three-unit column sum. In 10110₂ + 00111₂, the rightmost bits yield 1, then 0 with a carry, then 1 with a carry. Propagate the last carry and finish with 11101₂. Check in decimal: 22 + 7 = 29."]],
    "M20:L15-0-05": [["Conventional PC RAM, cache and removable media", "Older PC sources describe the conventional address region below 640 KiB, the upper area below 1 MiB, and extended memory above 1 MiB. Those describe a historical layout. Cache holds recently needed data or instructions near the processor. A tape drive is an external storage medium in the guide's distinction. For a magnetic disk or diskette, tracks are divided into sectors. Modern solid-state storage presents logical blocks without physical tracks."]],
    "M22:L19-0-06": [["Why coax loss usually rises with frequency", "In a real cable, conductor and dielectric loss reduce delivered signal. At higher frequencies current is concentrated nearer conductor surfaces along with frequency-dependent dielectric loss. Use the cable’s attenuation per unit length at the stated frequency. A separate impedance discontinuity causes reflection and can add to the loss seen by a link."]],
    "M23:L03-0-06": [["Analog scope axes and trace blanking", "On a classic CRT oscilloscope, X is horizontal position, normally time in a sweep, and Y is vertical deflection from signal voltage. The Z or intensity control affects brightness. Blanking suppresses visible retrace while the beam returns. Digital storage oscilloscopes instead sample, retain and display records. Compare two channels using a shared timebase and stated probe factors."]],
    "M26:L20-0-01": [["Historic transmitter output devices", "The study guide names klystrons and magnetrons as examples of vacuum microwave devices. A klystron uses velocity modulation and bunching of an electron beam to couple energy into RF cavities. A magnetron uses electron interaction with resonant cavities in crossed electric and magnetic fields to generate oscillation. These descriptions help identify blocks in legacy documentation. The hardware belongs to specialist service."]],
    "M26:L20-0-05": [["Legacy receiver frequencies and detection", "In textbook broadcast superheterodynes, common examples are about 455 kHz IF for AM and 10.7 MHz IF for FM. IF choices vary by design. A slope detector can use a tuned response to translate frequency movement into amplitude movement before detection. An envelope detector follows amplitude variation. Compare the received signal type and the function of the detector block."]],
    "M28:L28-0-02": [["Write a report that its intended reader can use", "The book’s writing process starts by defining the reader and purpose, then gathering evidence, drafting, reviewing and revising. A customer summary can state the symptom and result plainly. A service report needs identifiers, reference conditions, units, observed readings, action and acceptance evidence. In a procedure, put prerequisites and stop conditions before ordered actions. Ask someone to check whether the evidence supports the conclusion or whether the procedure leaves a decision ambiguous."]],
    "M10:L06-0-03": [
      ["An edge pulse at a flip-flop input", "In the pulse-forming circuit described by AST Q71, an RC differentiator turns an input transition into a short pulse that can serve as a trigger. A series capacitor followed by a resistor to the signal reference makes a first-order high-pass network. A rising step produces a positive pulse and a falling step produces a negative pulse when the network has settled between transitions. As the capacitor charges or discharges, the output returns toward its baseline. The receiving stage needs the intended polarity, valid logic levels and enough pulse width. A clean compatible clock can drive an edge-triggered flip-flop directly."],
      ["Worked example · Follow the pulse into the clock input", "Take a 0-to-3 V step into an ideal high-pass network with RC = 1 µs. The output initially jumps to +3 V and falls to about +1.10 V after one time constant. With an illustrative threshold of 1.5 V, it stays above that threshold for about 0.69 µs, since 3e^(−t/RC) = 1.5 at t = RC ln(2). If the input falls after the network settles, it creates a pulse of opposite polarity. A practical conditioning stage selects the desired edge and keeps the signal within the receiving device’s limits. For a D flip-flop, the resulting clock event samples D according to the device’s timing requirements."],
    ],
    "M17:L11-0-02": [
      ["What the differentiator supplies", "A pulse-forming RC network can emphasize a transition and provide a short trigger in a legacy flip-flop circuit. In the integrator and differentiator lesson, a rising step creates a positive pulse that returns toward baseline. For a clocked D flip-flop, the accepted clock edge determines when D is sampled. D supplies the state being stored. Check the device’s clock polarity and minimum pulse width and keep D stable during the specified setup and hold intervals."],
    ],
    "M13:L09-0-07": [
      ["Recognize common breaker and fuse ratings", "Typical U.S. residential general-purpose branch protection is labeled 15 A or 20 A. Those are examples of installed ratings. Selection depends on the conductors, equipment and adopted code. A branch breaker or fuse is in series with the protected ungrounded conductor at the panel. A single-pole breaker serves one ungrounded conductor. A common-trip two-pole breaker opens the two associated conductors together in an applicable circuit. Older panels may use plug or cartridge fuses. Equipment fuses are sized for the particular device and may have much smaller ratings."],
      ["Worked example · Read the panel and equipment labels", "On paper, trace a circuit from a panel labeled 15 A to a powered instrument whose service documentation specifies a 500 mA time-delay fuse. The panel device protects the building branch wiring. The instrument fuse protects its specified internal circuit and can tolerate the inrush allowed by the approved time-current characteristic. A fuse marked 500 mA fast-acting has the same current marking and a different opening characteristic. Match the equipment documentation for fuse type, current, voltage and interrupting rating. Repeated opening calls for diagnosis of the underlying fault."],
      ["Service-panel precautions", "The approved panel and circuit determine the permissible breaker or fuse replacement. Leave internal panel work to qualified personnel who can isolate the applicable supply and verify the condition of the parts they will contact. Turning off a branch breaker leaves other parts of the panel supplied. Describe the protection device, circuit rating and observed fault when escalating a service-panel problem."],
    ],
  };
  const lessonHeadings = {
    "M27:L20-0-02": [
      "CETa 20.1: compare the purposes of two-way radio services",
      "CETa 19.1 · Compare the purposes of two-way radio services"
    ],
    "M28:L28-0-07": [
      "CETa 21.5: productivity and first-pass yield measure different things",
      "CETa 20.5 · Productivity and first-pass yield measure different things"
    ]
  };
  const lessonDetails = {
    "M05:L13-0-04": [
      {
        "title": "Trace the Appendix C tuner and IF block",
        "printed": [161, 217],
        "reading": [
          "Turn printed p. 217 until the tuners are on the left. The UHF antenna feeds BT-842. Its UHF intermediate-frequency output, UIF, connects to UIF IN on BT-802. The VHF antenna has its own input on BT-802. Follow BT-802’s IF OUT to IF IN on board A. This path explains how both bands can feed the same IF stages.",
          "On board A, follow IC201’s VIF AMP toward video detection and the video output. The SIF DET branch leads to IC202 for sound IF, FM detection, volume control and audio drive. Read the control traces separately. VHF AGC SW D201 and UHF AGC SW D202 are on the band-specific automatic gain-control paths. AFT at IC151 is automatic fine tuning and responds to a tuning error."
        ],
        "example": "In a paper service case, VHF picture and sound are normal. During the UHF check, the service record shows the expected UIF signal at BT-802’s UIF IN and no usable signal at its IF OUT. The observations focus the diagnosis on the UHF selection and transfer path within BT-802. The working VHF case independently shows that board A can process IF under the tested conditions.",
        "prompt": "The picture is normal, but the sound is missing on both bands. Use the block labels to name the branch and the first blocks you would check.",
        "answer": "The normal picture supports the common path through video IF and detection. Start at SIF DET and follow the separate sound path through IC202, checking sound IF, FM detection, volume control and audio drive. A shared audio supply, mute control or output fault can also affect both bands."
      }
    ],
    "M05:L13-0-06": [
      {
        "title": "Trace the Appendix C line-rectifier section",
        "printed": [162, 218],
        "reading": [
          "Locate board F (LINE RECT) on printed p. 218. Find fuse F6101 and the S6101 power switch in the lower portion. In the upper portion, locate the rectifier marked by D6101 and D6102. The bridge below it uses D6103 through D6106 and is marked 25 V RECT. Follow that bridge’s two AC connections toward the transformer. Follow the joined cathodes toward the positive DC output and reservoir capacitor, and the opposite corner toward the DC return.",
          "D6107 and D6108 are shown on separate rectifier branches. D6109 is marked DAMP alongside relay RY6101. Use the connection lines to distinguish that coil-damping branch from the supply rectifiers. M601 is the fan motor shown at lower right. This is a paper trace of an older line-powered circuit. For physical service, use the equipment procedure and specified measurement reference."
        ],
        "example": "In a simplified 60 Hz supply with the same four-diode topology, the service record shows normal AC at the bridge input. The output charges its reservoir capacitor once per cycle, at 60 Hz. A healthy bridge charges twice per cycle, at 120 Hz. An open bridge diode or connection on one conduction path could explain the missing alternate charging pulses.",
        "prompt": "A different record shows unusually large 120 Hz ripple and low DC voltage under load. What would you check next?",
        "answer": "Check the load current and the reservoir capacitor. Both charging pulses are still present, so excessive load, lost capacitance or increased capacitor resistance could explain the ripple. Compare the observed current and ripple with the service specifications before identifying a failed component.",
        "references": [["Tektronix on grounded and floating measurements", "https://download.tek.com/document/51W_10640_1.pdf"]]
      }
    ],
    "M01:L12-0-09": [
      {
        "title": "How the CET program developed",
        "printed": [
          1,
          5,
          6
        ],
        "reading": [
          "The Sixth Edition traces the broader Certified Electronics Technician program to 1965 and dates ETA’s certification-maintenance program to 1996. The book distinguishes the Associate foundation from experience-based specialty and higher levels. It also describes how a certification administrator arranges and protects the official exam. Some credentials have separate paths.",
          "For the book’s historical questions, use its dates and terminology. For actual eligibility, renewal, continuing education or proctor arrangements, open ETA’s current certification and maintenance guidance. The old administrator directory, older exam sequence and example training-hour totals describe their publication period."
        ],
        "example": "Separate three questions in a study note. The origin of the CET program belongs to 1965 in the guide. ETA’s maintenance-program launch belongs to 1996. Whether a particular credential needs renewal or has an applicable experience requirement is a current ETA policy question.",
        "prompt": "The guide mentions an old continuing-education schedule. Which source governs a renewal due this year?",
        "answer": "Use current ETA guidance for that credential. Use Chapter 1 to answer what the older schedule was and to understand why maintenance exists.",
        "references": [
          [
            "ETA electronics certifications",
            "https://www.etai.org/electronics.html"
          ]
        ]
      },
      {
        "title": "Read the historical certification pathways with their dates",
        "printed": [
          2,
          3,
          4,
          5,
          6
        ],
        "reading": [
          "In the printing used here, the Associate examination is a foundation for many electronics specialties. The guide describes a journeyman path using experience or training and a specialty examination, a separate Senior path with a higher exam score, and a Master path built from multiple specialties. The chapter describes Computer Service Technician as one historical stand-alone credential. The current published ETA profiles are the place to verify active credentials and application requirements.",
          "The book’s older maintenance example uses a four-year cycle, either retesting or documenting 40 training contact hours, and describes the move toward reporting updates during the cycle. The guide describes completing Associate before advancing to journeyman, with arrangements for taking the exams together. Use current rules for your own application or renewal."
        ],
        "example": "A learner mistakes the historical Senior example’s 85% score for the official CETa examination’s passing score. Read the two credential descriptions separately, then find current exam details directly in ETA’s listing.",
        "prompt": "A book table lists fees, administrators and older specialty titles. Which items are stable enough to use as course history, and which must be verified now?",
        "answer": "Use dated facts and role descriptions for history. Confirm today’s fees, administrators, exam routes and renewal requirements from ETA.",
        "references": [
          [
            "ETA’s current certification maintenance information",
            "https://www.etai.org/maintenance.html"
          ]
        ]
      }
    ],
    "M01:L01-0-03": [
      {
        "title": "B+ rails, leakage readings and equipment limits",
        "printed": [
          7,
          8,
          15
        ],
        "reading": [
          "In older vacuum-tube schematics, B+ designates the DC plate or anode supply. The name usually marks the supply’s function. Its voltage, reference node and ability to retain energy depend on the equipment. A present-day design may use the same label for a supply rail with a different voltage.",
          "Leakage or touch current is evaluated using the product’s required test configuration, including the measurement network, accessible point, supply conditions and product class. The older guide’s 500 µA example is a textbook equipment case. An applicable product standard and approved service procedure supply the actual acceptance limit."
        ],
        "example": "On a shaded vintage schematic, the manual identifies a B+ rail with a filter capacitor and calls out a separate chassis leakage test. The paper inspection identifies a stored-energy hazard on B+ and a separate, equipment-specific touch-current test. Read the equipment legend and procedure for each.",
        "prompt": "A repaired device has a B+ label but its service manual is unavailable. Can its supply voltage or allowable leakage be inferred from Chapter 2’s examples?",
        "answer": "Both need the actual model, applicable test conditions and documentation. Treat the unknown source and stored energy as hazards and route it to qualified service."
      }
    ],
    "M01:L01-0-07": [
      {
        "title": "ANSI A14 and OSHA ladder decisions",
        "printed": [
          11,
          15
        ],
        "reading": [
          "ANSI A14 is a family of ladder consensus standards. OSHA’s construction appendix points to examples for wood, metal, fixed and reinforced-plastic ladders. Inspect the actual ladder, read its duty label and follow the applicable workplace rule. The intended load includes the user, tools and materials.",
          "Use 29 CFR 1910.23 for general-industry ladder use and 1926.1053 for construction ladders. The general-industry fall-protection rule 1910.28 excludes portable ladders from that section. A fixed ladder, an unprotected platform edge, and a portable extension ladder are different work conditions. For common unprotected sides and edges, the general-industry example starts at 4 ft under 1910.28(b)(1), while the construction example starts at 6 ft under 1926.501(b)(1). Different activities and site rules can require different protection. Construction ladder rules address stable footing, extension at upper landings, ladder angle and nonconductive side rails where contact with exposed energized equipment is possible. Isolate the electrical hazard and follow site procedures."
        ],
        "example": "A portable extension ladder serves an upper landing on a construction job. Check the duty label and defects, secure the setup and confirm the construction rule for top access. That rule calls for side rails generally at least 3 ft above the landing, or the specified secured and graspable alternative when extension cannot be achieved. If the site involves exposed electric power, the crew must address that hazard before use.",
        "prompt": "A colleague equates a portable stepladder in a shop with an unprotected elevated platform. Which rule distinction changes your decision?",
        "answer": "Check §1910.23 for portable ladder placement, load and use. Evaluate the platform separately under the relevant fall-protection rule and site conditions. Replace a damaged ladder and choose equipment rated for the actual task.",
        "references": [
          [
            "OSHA general-industry ladders",
            "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.23"
          ],
          [
            "OSHA construction ladders",
            "https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.1053"
          ],
          [
            "ANSI A14 examples in OSHA Appendix A",
            "https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926SubpartXAppA"
          ],
          [
            "OSHA duty to have fall protection",
            "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.28"
          ],
          [
            "OSHA construction fall protection",
            "https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.501"
          ]
        ]
      }
    ],
    "M01:L12-0-00": [
      {
        "title": "Respond to a suspected optical or fiber injury",
        "printed": [
          11,
          15
        ],
        "reading": [
          "Separate possible laser exposure from a mechanical fiber fragment. Invisible optical power can reach an eye without a warning flash or immediate discomfort. A fragment can penetrate an eye or skin. Stop the work, warn others, secure the equipment using the authorized procedure and contact the site emergency lead or laser safety officer.",
          "Suspected laser eye exposure or a possible embedded fragment needs prompt professional assessment. Follow the workplace emergency plan. Avoid rubbing the eye or trying to remove an embedded fragment. Give the responders the exposure time, equipment identity, known wavelength or class, and location of the possible contact. Authorized personnel secure the area and collect fragments using the approved sharps procedure."
        ],
        "example": "A technician briefly looked toward a disconnected port and reports a new visual spot. The tool’s wavelength is invisible. Treat the event as a possible eye exposure, make the area safe, notify the site lead and get urgent medical evaluation. A later power reading cannot undo or diagnose the exposure.",
        "prompt": "A coworker reports a sharp sensation in the eye while stripping fiber, even though the transmitter was confirmed off. Which branch of the response applies?",
        "answer": "Treat the reported contact as a possible mechanical eye injury. Stop work, avoid rubbing or removing a fragment, seek prompt professional assessment and secure scrap under the approved procedure.",
        "references": [
          [
            "University of Florida laser emergency procedure",
            "https://www.ehs.ufl.edu/wp-content/uploads/2021/06/Laser-Emergency.pdf"
          ],
          [
            "MedlinePlus eye emergencies",
            "https://medlineplus.gov/ency/article/000054.htm"
          ]
        ]
      }
    ],
    "M01:L01-0-05": [
      {
        "title": "Surge limiting and the construction of time-delay fuses",
        "printed": [
          62,
          69,
          197,
          208
        ],
        "reading": [
          "A metal-oxide varistor or MOV presents high resistance at normal voltage and conducts much more strongly during a sufficiently large overvoltage. In a properly designed surge protective device it diverts a brief current pulse and limits the transient voltage. Thermal or overcurrent protection may disconnect a degraded device. A series fuse opens for enough current over time and a breaker interrupts a fault within its rating.",
          "Fuse elements can implement delay in different ways. One traditional small time-delay construction places a fusible wire around an insulating core. Some dual-element fuses separate a fast short-circuit element from a thermal time-delay assembly. Use the specified listing, interrupting rating and time–current curve to identify a replacement."
        ],
        "example": "A surge strip uses a varistor across the supply and a protective device in series. Draw the varistor as normally high resistance. A short transient can make it conduct across the supply. A sustained overload in the series path calls for the separate protective device.",
        "prompt": "Two fuses both say 500 mA. One is time-delay and one is fast acting. Why might they behave differently at start-up?",
        "answer": "The time–current curves differ. An approved time-delay fuse can tolerate a specified short inrush where the fast fuse can open. Match the full equipment specification.",
        "references": [
          [
            "Littelfuse Fuseology selection guide",
            "https://www.littelfuse.com/assetdocs/fuseology-selection-guide?assetguid=fa4aa360-f6c4-4eec-88a6-3d7ec3fe57d5"
          ]
        ]
      }
    ],
    "M05:L13-0-03": [
      {
        "title": "Read the service manual’s schematic legend",
        "printed": [
          9,
          15
        ],
        "reading": [
          "A schematic symbol identifies a function. A line weight, shaded shape, border or special marking can convey extra information defined by that particular manual. Some older service drawings use shading to identify safety-critical parts for which exact replacements are specified. A different drawing can use shading for readability or a functional area."
        ],
        "example": "A manual legend marks several input capacitors as requiring authorized, exact replacements. A same-value general-purpose part has the wrong safety rating. Match the manual and associated approval, then verify the installed part’s identification through the prescribed release process.",
        "prompt": "One drawing shades all of its power-supply blocks and another shades two individual parts. Which marking establishes a replacement requirement?",
        "answer": "Use each drawing’s legend and parts list. The visual styling alone cannot establish a voltage, part rating or authorized substitution."
      }
    ],
    "M02:L01-0-08": [
      {
        "title": "The pump analogy for voltage and current",
        "printed": [
          25,
          205
        ],
        "reading": [
          "A pump can establish a pressure difference that drives water around a closed path. A battery establishes a potential difference that can drive charge through a closed circuit. Fluid flow corresponds loosely to current, and a restriction corresponds loosely to resistance. Pressure difference and flow are different quantities, just as voltage and current are."
        ],
        "example": "An ideal 9 V source and a 3 kΩ resistor give 3 mA. Doubling the resistance at the same source voltage reduces current to 1.5 mA. This is like adding a restriction while holding pressure difference constant. The analogy ends where the hydraulic description cannot represent charge, reactive components or signal propagation.",
        "prompt": "An open switch stops current in a circuit with an ideal battery. What happens to the battery’s terminal voltage in the simple model?",
        "answer": "The branch current becomes zero. The battery can still maintain its terminal potential difference, just as a pump system can maintain pressure with a closed valve."
      }
    ],
    "M08:L06-0-01": [
      {
        "title": "Conductance, admittance and susceptance",
        "printed": [
          23,
          24,
          45
        ],
        "reading": [
          "Conductance G is the reciprocal of resistance R for a pure resistor. Admittance Y is the reciprocal of complex impedance Z. Write Y = G + jB, where G is real conductance and B is susceptance. They are all expressed in siemens. A capacitor has positive susceptance and an inductor has negative susceptance with the usual e^(jωt) convention.",
          "Common symbols in this unit are θ for phase angle, ω for angular frequency, π for the circle constant, Ω for ohms, μ for micro, and τ for time constant. Lowercase φ often marks a phase angle, whereas uppercase Φ commonly represents magnetic flux. Read the definition and unit before using a symbol."
        ],
        "example": "A 100 Ω resistor in parallel with a capacitor whose reactance magnitude is 50 Ω has Y = 0.010 + j0.020 S. At 10 V RMS applied, the branch currents are 0.10 A in phase and 0.20 A leading. Their combined magnitude is √(0.10² + 0.20²) ≈ 0.224 A. Dividing 10 V by that current gives about 44.7 Ω in magnitude.",
        "prompt": "A resistor branch contributes 5 mS and an ideal inductive branch contributes −j12 mS. Find the total admittance and its magnitude.",
        "answer": "Y = 5 − j12 mS. Its magnitude is 13 mS. Net susceptance is inductive and the total current lags the applied sinusoidal voltage."
      }
    ],
    "M04:L02-0-15": [
      {
        "title": "Maximum power transfer from a real source",
        "printed": [
          31,
          34
        ],
        "reading": [
          "Represent a linear DC source by a Thévenin voltage Vth in series with resistance Rth. The load current is Vth/(Rth + RL). Load power is Vth²RL/(Rth + RL)², so the maximum for a positive, adjustable resistance occurs when RL = Rth. A short has zero load voltage and an open has zero load current.",
          "At this maximum, the load and source resistance each dissipate half the power drawn from the ideal voltage source. Power distribution usually prioritizes small internal losses and stable voltage. For an idealized fixed-frequency AC source with positive real resistance and an adjustable complex load, maximum average power occurs when the load impedance is the complex conjugate of the source impedance."
        ],
        "figure": {
          "file": "alfred-ceta-maximum-load-power.png",
          "alt": "Power-versus-resistance curve for a 12 volt source and 4 ohms of internal resistance, with the peak at 4 ohms and 9 watts.",
          "caption": "At the peak the load resistance equals the source resistance. The load receives less power on either side of that peak."
        },
        "example": "For Vth = 12 V and Rth = 4 Ω, a 2 Ω load receives 8 W, a 4 Ω load receives 9 W, and an 8 Ω load receives 8 W. For Zth = 50 + j20 Ω at one frequency, use a load of 50 − j20 Ω for the conjugate-match model. The reactances cancel and the 50 Ω real parts match.",
        "prompt": "A source has Vth = 10 V and Rth = 5 Ω. Find the maximizing load and its power.",
        "answer": "Use 5 Ω. The series total is 10 Ω, so the current is 1 A and the load receives 1² × 5 = 5 W. The source resistor also dissipates 5 W.",
        "references": [
          [
            "LibreTexts source and load power curves",
            "https://eng.libretexts.org/Courses/Canada_College/Circuits_and_Devices/04%3A_Analysis_Theorems_and_Techniques/4.06%3A_Maximum_Power_Transfer_Theorem"
          ]
        ]
      }
    ],
    "M03:L02-0-03": [
      {
        "title": "Decode surface-mount resistor body codes",
        "printed": [
          36,
          39
        ],
        "reading": [
          "Many surface-mount resistors use a digits-and-multiplier code. On a common three-digit marking, the first two digits are significant and the last digit is a power of ten. A common four-digit marking uses three significant digits. An R can mark the decimal point, and a separate EIA-96 system uses a two-digit lookup and a multiplier letter."
        ],
        "example": "472 means 47 × 10² Ω = 4.7 kΩ. The four-digit code 1001 means 100 × 10¹ Ω = 1.00 kΩ, and 4R7 means 4.7 Ω in a common decimal-mark style. Very small bodies may be unmarked. Identify packages using the board list, the manufacturer’s scheme and an approved disconnected check if needed.",
        "prompt": "Using the ordinary digits-and-multiplier scheme, decode 221 and 2202. What does this marking alone tell you about power rating?",
        "answer": "221 is 22 × 10¹ Ω = 220 Ω. 2202 is 220 × 10² Ω = 22 kΩ. These codes give resistance under the stated scheme. The power rating comes from the part specification and operating conditions."
      }
    ],
    "M07:L07-0-04": [
      {
        "title": "Decode older ceramic capacitor markings",
        "printed": [
          39,
          61,
          195
        ],
        "reading": [
          "Older small ceramic discs may print a capacitance directly in pF and add a tolerance letter. In that convention the guide’s 47 and 47K examples denote 47 pF, with K indicating ±10%. On a common multiplier code the first two digits are significant and the third gives the number of zeros in pF. K in that notation still indicates tolerance."
        ],
        "example": "Compare 47K and 473K under the stated disc conventions. The first is nominally 47 pF and the second is 47,000 pF or 47 nF. A 47 pF ±10% part has a 42.3–51.7 pF nominal tolerance band at its specified conditions. Body color and size alone do not establish dielectric, rating, or code family.",
        "prompt": "An identified disc family uses the three-digit pF code plus tolerance. Interpret 102J, where the part sheet defines J as ±5%.",
        "answer": "10 × 10² pF = 1,000 pF = 1 nF with ±5% tolerance. Use the part sheet for voltage, dielectric and application limits."
      }
    ],
    "M22:L19-0-03": [
      {
        "title": "AWG dimensions and cable identification",
        "printed": [
          109,
          131
        ],
        "reading": [
          "Nominal #18 solid bare AWG conductor is about 0.0403 in or 1.024 mm in diameter. Nominal #24 is about 0.0201 in or 0.511 mm. Their solid conductor areas are approximately 0.823 mm² and 0.205 mm². Insulation and strand arrangement change what a caliper measures on a finished wire.",
          "The AWG rule is d = 0.005 in × 92^((36 − n)/39), where n is the gauge number. ANSI/TIA-568 descriptions of unshielded twisted pair address communications cable and termination performance. A category or UTP label alone cannot set the conductor’s ampacity."
        ],
        "example": "The diameter ratio for #18 and #24 is about 2. The area ratio is about 2² = 4. With the same copper, length and temperature, the #24 conductor therefore has about four times the DC resistance.",
        "prompt": "The outside of an insulated lead measures about 1.0 mm. Is it necessarily #18 AWG?",
        "answer": "No. #18’s approximately 1.024 mm refers to the bare solid conductor. Check the conductor specification, and consult its applicable installation or cable rating separately.",
        "references": [
          [
            "NIST copper wire tables",
            "https://nvlpubs.nist.gov/nistpubs/Legacy/hb/nbshandbook100.pdf"
          ]
        ]
      }
    ],
    "M22:L19-0-00": [
      {
        "title": "NEC cable articles and building ratings",
        "printed": [
          12,
          15
        ],
        "reading": [
          "The guide’s reference to Article 770 concerns optical fiber cable and raceways. Electrical communications systems are covered by the adopted edition’s Chapter 8. For example, in the 2023 NEC general communications requirements and communications circuits are separated into Articles 800 and 805. Locate the work in the edition adopted where it is installed.",
          "A marking for flame spread or smoke performance is tied to a cable type and installed location, such as an environmental-air space or riser. Solid or stranded construction, AWG, bandwidth category, and building-location listing serve different purposes."
        ],
        "example": "A patch cable has an electrical performance category that meets the link target. To run permanent cable through a plenum, separately verify the cable’s printed environmental listing, route, support and the adopted article. The same decision applies to an optical route under its own cable family.",
        "prompt": "Two cables both say Category 6. Which fact tells you whether each is permitted in a particular air-handling space?",
        "answer": "Use each cable’s actual listing, the space classification and the adopted code or authority having jurisdiction. Category 6 describes the channel’s transmission characteristics.",
        "references": [
          [
            "NFPA 70 National Electrical Code",
            "https://www.nfpa.org/codes-and-standards/nfpa-70-standard-development/70"
          ]
        ]
      }
    ],
    "M08:L06-0-02": [
      {
        "title": "Read the RC topology before predicting its response",
        "printed": [
          43,
          69
        ],
        "reading": [
          "An RC circuit has a frequency-dependent divider. If R is in series and C shunts the output, the capacitor impedance falls as frequency rises, reducing high-frequency output. If C is in series and R shunts the output, the capacitor blocks steady DC and increasingly couples higher frequencies. Both contain R and C, so identify the output and return nodes first."
        ],
        "example": "For R = 1 kΩ and C = 100 nF, f_c ≈ 1/(2πRC) = 1.59 kHz under light loading. At frequencies well below it, the voltage across C in the low-pass version follows the input. Voltage across R in the high-pass version is small.",
        "prompt": "The input uses a series capacitor, then a 10 kΩ resistor from output to common. Which end of the band is passed?",
        "answer": "The voltage is measured across R, so this is a high-pass connection. Well below cutoff capacitor impedance is large and the output is strongly attenuated."
      }
    ],
    "M09:L07-0-01": [
      {
        "title": "Capacitor-start motors and auxiliary windings",
        "printed": [
          55,
          56,
          57,
          58
        ],
        "reading": [
          "A single main stator winding on single-phase AC produces a pulsating field. A second winding is displaced around the stator. A series start capacitor shifts its current relative to the main winding current. Together the two winding fields generate starting torque in a preferred direction.",
          "In a capacitor-start induction motor, a speed-operated switch, relay or electronic circuit can disconnect the start branch once the rotor has accelerated. A permanent-split-capacitor design retains a rated run capacitor and auxiliary winding. In a capacitor-start/capacitor-run design, a start capacitor is removed while a run capacitor remains. Use the manufacturer’s diagram."
        ],
        "figure": {
          "file": "alfred-ceta-capacitor-start-motor.png",
          "alt": "Two parallel branches across a single-phase supply: main winding, and a switch and start capacitor in series with the auxiliary winding.",
          "caption": "The capacitor is in series with the auxiliary winding. The complete start branch is in parallel with the main winding."
        },
        "example": "In a paper fault trace, the motor hums without accelerating but runs if an approved service test establishes rotation. A missing or weak starting field is consistent with an open start branch, bad capacitor or failed control. A blocked shaft or other fault can look similar. Qualified diagnosis starts with the equipment isolated, including assessment of stored energy.",
        "prompt": "What is the functional difference between a start switch stuck open and one stuck closed in a capacitor-start design?",
        "answer": "Open can remove starting torque. Closed can leave a start-rated branch powered after acceleration, risking overheating or capacitor damage. Treat both as faults to investigate using the equipment’s approved procedure.",
        "references": [
          [
            "DOE comparison of single-phase motor circuits",
            "https://www.energy.gov/sites/default/files/2013/08/f2/DOE%20Navigant%20Master%20Presentation.pdf#page=23"
          ]
        ]
      },
      {
        "title": "Universal motors, cage rotors and damper windings",
        "printed": [
          55,
          56,
          57,
          58,
          196
        ],
        "reading": [
          "A universal motor is a series-wound commutator motor designed for AC or DC. In the AC case armature and field current reverse together, preserving the torque direction. Historically, its high starting torque and speed made it common in corded drills, mixers and appliances. Separate designs can produce similar torque with electronically commutated motors.",
          "An induction motor’s squirrel-cage rotor has conducting bars shorted by end rings. The stator’s rotating field induces cage current while the rotor slips below synchronous speed in normal motoring. Some synchronous motors add a shorted damper cage for induction starting and damping. Once synchronized, the synchronous rotor runs at the field speed and its main field arrangement maintains torque."
        ],
        "example": "At 60 Hz a four-pole stator field rotates at 1,800 rpm. A cage induction rotor running at 1,746 rpm has 3% slip. A synchronous rotor that has locked to the same field runs at 1,800 rpm. A commutator universal motor is identified by its series circuit and construction, and its speed is not determined by the same slip formula.",
        "prompt": "Which physical feature allows induction starting in the older synchronous-motor example?",
        "answer": "The shorted damper bars and end rings support induced currents and torque before the rotor synchronizes."
      },
      {
        "title": "Three-phase connections and DC armature paths",
        "printed": [
          53,
          54,
          58,
          207
        ],
        "reading": [
          "In a balanced wye connection, each phase connects between a line and a shared star point. Line-to-line voltage is √3 times phase voltage, and line current equals phase current. In a balanced delta, the three phases join end to end in a loop. Line voltage equals the phase voltage, and the line current magnitude is √3 times the individual phase current.",
          "A DC generator’s series, shunt or compound field connections control excitation. The armature’s number of parallel paths is a separate construction decision. If equal-voltage paths are correctly arranged in parallel, total current capability can increase at substantially the path voltage. Turns per path, polarity, current sharing and commutation affect what combinations are practical."
        ],
        "figure": {
          "file": "alfred-ceta-wye-and-delta.png",
          "alt": "Wye winding connections meet at one star point; delta winding connections make a closed triangle with line terminals at the corners.",
          "caption": "Trace each phase winding to see whether its ends connect line-to-neutral or line-to-line."
        },
        "example": "Three 120 V phase windings give about 208 V line-to-line in a balanced wye. The same rated phase voltage in a properly designed balanced delta gives 120 V line-to-line. Separately, two identical paper-model 24 V armature paths each rated 2 A can share a 4 A total at about 24 V in a valid parallel design.",
        "prompt": "What changes if those two matched 24 V winding paths are instead viewed as an ideal series-additive model?",
        "answer": "Their voltage adds to 48 V while the same current passes through both, so the per-path 2 A limit still governs. Real generator connections are fixed by the machine design and documentation.",
        "references": [
          [
            "LibreTexts three-phase generator figures",
            "https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electronics/AC_Electrical_Circuit_Analysis%3A_A_Practical_Approach_%28Fiore%29/09%3A_Polyphase_Power/9.2%3A_Polyphase_Definition"
          ]
        ]
      }
    ],
    "M09:L07-0-10": [
      {
        "title": "Fleming’s left-hand rule for motor force",
        "printed": [
          53,
          56,
          206
        ],
        "reading": [
          "For a straight current-carrying conductor in a field, the force direction follows the vector product Iℓ × B. Fleming’s motor left-hand rule shows the same relationship: first finger along the magnetic field from north to south, second finger along conventional current, and thumb along force or motion. Field, current and force form perpendicular directions in the simple teaching arrangement."
        ],
        "example": "Take conventional current to the right on the page and magnetic field upward. The force points out of the page. Reversing only the current reverses force. Reversing both current and field restores the original force direction. For generator induction distinguish Faraday’s EMF magnitude from Lenz’s explanation of the induced effect’s direction.",
        "prompt": "The conductor and field are parallel. What does the simple magnetic force model predict?",
        "answer": "The force is zero because F = BIℓ sin θ and θ = 0°. There can still be other forces and magnetic effects elsewhere in a machine."
      }
    ],
    "M11:L08-0-03": [
      {
        "title": "Vacuum tubes and solid-state devices",
        "printed": [
          64,
          65,
          69
        ],
        "reading": [
          "A thermionic diode uses a heated cathode and a plate to guide electron flow. A triode’s control grid changes plate current, which a plate load can turn into an amplified voltage. Solid-state junction devices perform related switching and amplification functions using charge carriers in semiconductor material.",
          "A heater consumes power, takes time to warm up, and can fail. Solid-state devices commonly reduced size and eliminated the heater in historical replacements. Reliability still depends on device ratings and thermal environment. The guide’s general longevity comparison is an equipment-era comparison, with exceptions in today’s special-purpose applications."
        ],
        "example": "An older audio stage needs a warm-up period before the plate circuit amplifies. A transistor amplifier of similar system function normally relies on a transistor bias circuit instead of a cathode heater.",
        "prompt": "Why can a transistor perform the same signal role with a different pinout and different supply requirements?",
        "answer": "The shared role is current control for amplification. The active-device physics and bias requirements differ, so the complete circuits and their ratings govern the design."
      }
    ],
    "M12:L08-0-01": [
      {
        "title": "Why a bipolar transistor has a thin base",
        "printed": [
          72,
          75,
          78
        ],
        "reading": [
          "In a typical BJT the emitter is more heavily doped than the base. A thin, relatively lightly doped base lets a large fraction of the carriers injected by the emitter cross to the collector with limited recombination. The collector structure is designed for its junction voltage and heat dissipation. The thin base is central to transistor action."
        ],
        "example": "If an illustrative NPN has emitter current 2.00 mA and collector current 1.98 mA, the base current is the 0.02 mA difference. The collector current is large because most injected carriers reach the collector in forward-active operation.",
        "prompt": "A different transistor has emitter current 5.0 mA and base current 0.1 mA. Find collector current in the same current-sign convention.",
        "answer": "I_C = I_E − I_B = 4.9 mA. Actual current gain depends on the device and bias conditions."
      }
    ],
    "M12:L08-0-02": [
      {
        "title": "Why the MOSFET gate has high input impedance",
        "printed": [84],
        "reading": [
          "The gate of a MOSFET is insulated from the channel. A gate-to-source voltage changes the electric field and controls the channel. Once the gate voltage has settled, the device draws only a small gate leakage current in normal operation. High input impedance is the feature tested by Unit 4 Question 6.",
          "The gate and its neighboring conductors also form capacitances. During a voltage transition, the driver must transfer charge. Choose a driver using the device’s gate charge at the applicable switching conditions. A BJT in a sustained on-state normally needs continuous base drive, which is a different control mechanism."
        ],
        "example": "Suppose a gate at 5 V has 0.1 µA of steady leakage in an illustrative test. Its effective DC input resistance at that point is 5 V ÷ 0.1 µA = 50 MΩ. A driver delivering 10 nC in 100 ns supplies an average of 100 mA during that transition.",
        "prompt": "For a simple gate model with 2 nF of capacitance, estimate the average current to move its voltage from 0 V to 5 V in 1 µs. What happens after it settles?",
        "answer": "Q = CΔV = 10 nC and average current is Q ÷ t = 10 mA during the step. After the voltage settles, the ideal capacitor current stops and the remaining DC gate current is leakage. Use the manufacturer’s gate-charge data for a practical driver.",
        "references": [["Texas Instruments on MOSFET gate charge and drive", "https://www.ti.com/lit/ml/slua618a/slua618a.pdf"]]
      }
    ],
    "M12:L10-0-02": [
      {
        "title": "Packages, shunt capacitance and the guide’s equipment categories",
        "printed": [
          67,
          69,
          79,
          83
        ],
        "reading": [
          "DIP stands for dual in-line package. It commonly has two parallel rows of through-hole pins. A SOIC uses surface-mount leads. A BGA puts contacts under the package in a ball grid. Pin position, pitch, lead type and electrical function must be checked independently.",
          "Pins, junctions, wiring and circuit nodes have parasitic capacitance to nearby conductors. At high frequency shunt capacitance lowers impedance to its return path and can reduce amplitude or slow edges. Layout and device technology determine the actual limit. Discrete transistors or passive parts remain useful in RF matching and high-frequency circuits.",
          "The guide’s older product categories compare consequences of failure. Ordinary consumer use, business or industrial downtime, and critical safety service represent different stakes. A business fax or copier fits the book’s category 2 examples, while a life-support monitor has more consequential failure modes. Real acceptance classes come from the applicable contract and standard."
        ],
        "example": "A 1 kΩ node sees 50 pF of stray capacitance to return. In a first-order model that creates a pole near 3.18 MHz. A redesign that reduces the shunt capacitance to 10 pF moves the pole near 15.9 MHz at the same resistance.",
        "prompt": "A drawing identifies a part as DIP-8. Which facts can you infer from the package name?",
        "answer": "It has a dual in-line arrangement with eight positions. The package name alone supplies neither function nor pin assignments. Read the actual part documentation."
      },
      {
        "title": "How IC packages reduce board space",
        "printed": [84],
        "reading": [
          "An integrated circuit combines circuit elements on a semiconductor die. The package protects the die and connects it to the board through pins, leads, pads or balls. Putting functions that would otherwise use several discrete components into a compact packaged IC can reduce board area. That space benefit is the point of Unit 4 Question 7.",
          "Compare the board land pattern and the required assembly clearances. External components add to the total area. For a real choice, use the part drawing, pinout and thermal information alongside the space calculation. Power consumption and heat removal are separate engineering checks."
        ],
        "example": "A board reserves 14 mm × 10 mm for a circuit built from discrete components. An integrated implementation, including its required external parts and clearances, occupies 8 mm × 7 mm. The occupied area falls from 140 mm² to 56 mm², a reduction of 84 mm² or 60%.",
        "prompt": "A design can use either a through-hole IC or a smaller surface-mount version. What information would you check before changing the layout?",
        "answer": "Check the exact part and pin assignment, land pattern, clearances, assembly process and required external parts. Check the operating ratings and available path for heat in the new package.",
        "references": [["IEEE on integrated circuit packaging", "https://technav.ieee.org/area/integrated-circuit-packaging/"]]
      }
    ],
    "M11:L08-0-02": [
      {
        "title": "What an SCR bench check can establish",
        "printed": [
          75,
          200
        ],
        "reading": [
          "An SCR normally blocks forward current until a valid gate trigger permits conduction. The anode current must reach latching current after triggering and remain above holding current thereafter. Analog resistance ranges can source different currents and may put the positive test potential on a different lead than expected. Identify lead polarity from the meter documentation.",
          "For a meaningful supervised check, isolate and de-energize the assembly, identify anode, cathode and gate from the device sheet, and choose an approved current-limited test that stays inside all terminal ratings. A meter that cannot supply enough gate or anode current may fail to show latching in a healthy SCR. A single in-circuit reading can include other paths."
        ],
        "example": "A paper SCR model needs 3 mA to latch and 2 mA to hold. The available meter supplies at most 1 mA under the relevant setting. Failure to stay on with that meter does not diagnose an open SCR. A controlled compliant setup would measure the current with stated conditions.",
        "prompt": "A confirmed forward-biased SCR turns off when its anode current falls below the specified holding current. What should the learner conclude?",
        "answer": "That transition is expected behavior. Diagnose the trigger path, ratings and actual current conditions before interpreting a resistance reading as a fault."
      }
    ],
    "M12:L08-1-04": [
      {
        "title": "JFET meter polarity and near-symmetric channel behavior",
        "printed": [
          76,
          200
        ],
        "reading": [
          "The JFET gate forms a PN junction to the channel. Many traditional JFETs have approximately symmetric source-to-drain conduction at small voltage with V_GS near zero. A legacy analog-ohmmeter comparison in both directions tests that limited condition. Some devices are asymmetric or have different pin assignments, and the meter current and lead polarity vary by range.",
          "For an isolated part, follow the equipment and device procedures. Check the actual source, drain and gate assignments and avoid forward-biasing or overstressing a gate during a channel measurement. Compare both directions under known gate conditions. Use a separate gate-junction check and a controlled bias check if the fault hypothesis calls for it."
        ],
        "example": "Two small-signal drain/source readings are similar in both directions after verifying an approximately symmetric device and a defined gate condition. They are consistent with a continuous channel. A shorted gate or missing pinch-off could still be present.",
        "prompt": "One reading changes sharply when the floating gate is touched or a meter lead is reversed. Is that alone proof of a failed channel?",
        "answer": "First establish the gate reference and verify meter polarity, test current and pinout. The change can be a bias effect or related to device structure. Use the specified comparison and verify without touching energized equipment."
      }
    ],
    "M13:L09-0-05": [
      {
        "title": "A diode-capacitor voltage doubler",
        "printed": [
          86,
          89,
          204
        ],
        "reading": [
          "In a half-wave voltage doubler, an input coupling capacitor charges during one half-cycle through a clamp diode. During the other half-cycle the AC input adds to that stored voltage. A second diode transfers charge to the output capacitor. Both capacitors have defined polarity and voltage ratings in a real design.",
          "The ideal no-load result is close to twice the input peak minus two diode drops in the common simple topology. Load current and leakage lower the average output and create ripple. Stored charge can persist in an actual circuit. Use the paper or simulator example to study the current paths."
        ],
        "figure": {
          "file": "alfred-ceta-half-wave-doubler.png",
          "alt": "A series capacitor feeds the clamp node. One diode connects common to the node and a second connects the node to the output capacitor.",
          "caption": "On opposite half-cycles, D1 establishes the clamp and D2 transfers charge to the output."
        },
        "example": "With a 6 V peak input and two 0.7 V diode drops, the light-load output is approximately 2 × 6 − 2 × 0.7 = 10.6 V. During the negative excursion D1 clamps the intermediate node near −0.7 V. During the positive excursion the intermediate node rises near 11.3 V, allowing D2 to charge the output near 10.6 V.",
        "prompt": "With a 4 V peak source and the same approximated drops, what no-load value should a simulation approach?",
        "answer": "2 × 4 − 1.4 = 6.6 V. Actual output depends on diode current, capacitor size and the load.",
        "references": [
          [
            "Reference circuit and half-cycle waveforms",
            "https://www.allaboutcircuits.com/textbook/semiconductors/chpt-3/voltage-multipliers/"
          ]
        ]
      }
    ],
    "M13:L08-0-00": [
      {
        "title": "Compare CRC and CLC pi filters",
        "printed": [
          87,
          88,
          198
        ],
        "reading": [
          "Both π filters start and end with shunt capacitors. The middle element is a resistor in a CRC filter or an inductor in a CLC filter. A resistor is simple and damps resonances, but its DC voltage drop and dissipation increase with load current. A choke presents increasing reactance with frequency and can pass DC with a small winding-resistance drop. It has size, current-rating, saturation and resonance constraints."
        ],
        "figure": {
          "file": "alfred-ceta-pi-filters.png",
          "alt": "Two pi filters with shunt capacitors on either side of a middle series resistor or middle series choke.",
          "caption": "The circuits differ at the series element. Compare its DC behavior and its impedance at the ripple frequency."
        },
        "example": "A 22 Ω series resistor carrying 0.10 A drops 2.2 V and dissipates 0.22 W. A choke with 2 Ω winding resistance drops 0.2 V at that current. If its inductance is 100 mH, its reactance magnitude at 120 Hz is about 75 Ω. Actual ripple is set by the entire circuit and load.",
        "prompt": "Which series part is most likely to show significant DC drop as load current rises, assuming the choke remains within its rating?",
        "answer": "The 22 Ω resistor drops more DC voltage than the 2 Ω choke winding. Check the acceptable ripple, thermal ratings and transient behavior for either filter."
      }
    ],
    "M13:L09-1-00": [
      {
        "title": "Calculate percent load regulation",
        "printed": [
          88,
          90,
          198
        ],
        "reading": [
          "Measure output at no load and full rated load with the input and other stated conditions held constant. The guide uses % load regulation = 100 × (V_no-load − V_full-load)/V_full-load. Some specifications use another reference, so explicitly state the denominator. Ideal zero change gives 0% by this convention."
        ],
        "example": "A paper supply is 12.60 V at no load and 12.00 V at full load. Its load regulation by this convention is 100 × 0.60/12.00 = 5.0%. A 6 V supply that remains 6.00 V in both conditions has 0% change. Varying the supply input at a fixed load would be a line-regulation test.",
        "prompt": "A supply gives 5.10 V unloaded and 5.00 V at rated load. Find its load regulation under the guide’s convention.",
        "answer": "100 × (5.10 − 5.00)/5.00 = 2.0%. State both test points and keep the input constant when comparing specifications."
      }
    ],
    "M13:L09-1-03": [
      {
        "title": "Nickel cells, lead-acid charging and shop precautions",
        "printed": [
          57,
          58,
          62,
          84,
          199,
          200
        ],
        "reading": [
          "One NiCd or NiMH cell is nominally about 1.2 V. A fully charged unloaded cell can read higher. Four such cells in series have a nominal 4.8 V. The historical NiCd memory-effect discussion describes loss of apparent usable voltage or early voltage depression in some repeated cycling conditions. It does not justify routinely deep-discharging an unknown pack.",
          "Charging a flooded lead-acid battery can release flammable hydrogen and involves corrosive electrolyte. Charge in an approved ventilated area, control ignition sources, keep the approved PPE and emergency facilities available, and follow the battery and charger procedures. OSHA construction requirements address ventilation, protective equipment and facilities for electrolyte spills. Other work settings have their own applicable rules."
        ],
        "example": "In a paper shop review the charger is beside a potential ignition source without verified ventilation. The technician pauses the operation. The designated station, specified charger, handling protection and spill/eye-wash procedures must be identified first.",
        "prompt": "A circuit originally uses four 1.2 V nickel cells. What nominal voltage would you expect, and why is voltage alone insufficient for selecting a substitute?",
        "answer": "The nominal pack voltage is 4.8 V. Compare the chemistry, charge algorithm, peak voltage, current capability, dimensions and protection before substituting.",
        "references": [
          [
            "OSHA construction battery charging requirements",
            "https://www.osha.gov/laws-regs/regulations/standardnumber/1926/1926.441"
          ]
        ]
      }
    ],
    "M14:L14-27-01": [
      {
        "title": "Small-signal gain in tube and JFET stages",
        "printed": [
          91,
          92,
          93,
          101
        ],
        "reading": [
          "For a triode, transconductance g_m is the incremental plate-current change per grid-voltage change at constant plate voltage. Plate resistance r_p is the incremental plate-voltage change per plate-current change at constant grid voltage. The magnitudes satisfy μ = g_m r_p. Equivalently, the magnitude of μ is the plate-voltage change needed per unit grid-voltage change to hold plate current constant.",
          "Common-cathode, common-emitter and common-source stages typically invert voltage. Common-grid, common-base and common-gate stages can serve low input impedances. Common-plate, common-collector and common-drain followers usually have gain near or below unity and buffer a load. Actual power and voltage gains depend on bias, source and load.",
          "For a bypassed common-source JFET small-signal stage, voltage gain is approximately −g_m(r_d ∥ R_D ∥ R_L). If an effective external drain load R is defined and μ = g_m r_d, its magnitude can also be written μR/(r_d + R). Both equations describe the same local model with the stated loading assumptions."
        ],
        "example": "With g_m = 2 mS, r_d = 20 kΩ and an effective drain load of 5 kΩ, the parallel combination is 4 kΩ, so the gain is about −8. The alternative μ = 40 gives a magnitude of 40 × 5/(20 + 5) = 8.",
        "prompt": "A common-source design has g_m = 1 mS and the combined drain load is 3 kΩ. What gain do you predict and what does the sign mean?",
        "answer": "Approximately −3 V/V in the stated small-signal model. The minus sign expresses phase inversion in the midband approximation."
      }
    ],
    "M14:L10-0-00": [
      {
        "title": "Video bandwidth depends on the stage and signal",
        "printed": [
          94,
          106,
          131,
          195
        ],
        "reading": [
          "A video amplifier must preserve changes in picture information across its specified baseband and handle its actual termination. Older analog television examples use video content from near DC to the low megahertz range, often about 4.2 MHz for U.S. NTSC luminance, with a 6 MHz broadcast RF channel. A wide video amplifier can be specified to around 6 MHz in a legacy exercise. The RF channel width and the required baseband response describe different points in the signal chain.",
          "Radar video is the detected pulse-amplitude signal. Its required bandwidth depends on pulse rise time and the processing chain rather than a fixed television value. A stage before detection handles RF or IF, with different frequencies and bandwidth constraints."
        ],
        "example": "A vintage television video path should pass a 1 MHz baseband feature without substantial attenuation. The broadcast channel is centered far higher than 1 MHz. Testing the baseband stage checks its own response and termination, while the tuner and picture-carrier stages require different instrumentation.",
        "prompt": "Two stages are labeled video and IF, respectively. Which measurement tells you the first stage preserves picture detail?",
        "answer": "Measure the video stage’s gain and phase or step response over its stated baseband into the specified load. An RF channel allocation alone cannot establish that response."
      }
    ],
    "M15:L12-0-06": [
      {
        "title": "Compare flux chemistry and residue requirements",
        "printed": [
          176,
          177,
          180,
          199
        ],
        "reading": [
          "Flux removes or disrupts oxides and helps molten solder wet the surface. For electronics, select the approved chemistry and activity under the assembly process. Traditional rosin fluxes can leave rosin residue. Water-soluble fluxes often require prompt, controlled washing and drying. A qualified no-clean process permits its specified residue under defined conditions. Coatings, high-impedance circuits or cleanliness limits can still require removal.",
          "Rosin, water-soluble and no-clean describe overlapping aspects of chemistry and use. Verify the actual data sheet, safety data, process compatibility and residue criteria. Use suitable fume control and eye protection. An acid flux intended for plumbing can leave corrosive residue on electronics."
        ],
        "example": "A conformally coated high-impedance board has an approved water-soluble process with a specified wash and inspection. The technician uses that process rather than assuming every residue can remain or changing to a visually similar solder.",
        "prompt": "A no-clean solder wets correctly but the assembly instruction requires a cleanliness test before coating. Do you skip cleaning or inspection?",
        "answer": "Follow the assembly’s qualified cleaning and acceptance method. The no-clean product label does not change coating compatibility or the job’s release requirements.",
        "references": [
          [
            "Kester no-clean flux technical data example",
            "https://www.kester.com/downloads?Command=Core_Download&EntryId=38909"
          ]
        ]
      }
    ],
    "M15:L12-0-03": [
      {
        "title": "Tip power, induction and plated-tip care",
        "printed": [
          176,
          178,
          180,
          199,
          201
        ],
        "reading": [
          "The roughly 30 W example in the guide describes a historical small electronics station. Wattage rates available heat delivery, and controlled tip temperature, tip geometry, joint thermal mass and recovery determine exposure to the assembly. A classic transformer soldering gun passes high secondary current through a loop tip and can generate a substantial alternating magnetic field. Use the approved controlled tool near sensitive electronics.",
          "A plated tip that oxidizes stops wetting well. Check that the tip is within the specified operating temperature. Use the station maker’s approved cleaner and fresh solder to restore tinning. If the approved recovery procedure fails or the plating is damaged, replace the tip. Filing or sanding can strip the protective plating."
        ],
        "example": "A nominally high-power temperature-controlled station with a small correctly shaped tip can still deliver heat precisely. A small oxidized tip at the same setting may demand prolonged contact. Select and maintain the approved tip and look for wetting within the permitted heat exposure.",
        "prompt": "The tip heats normally but fresh solder beads up on its surface. What do you check before increasing temperature?",
        "answer": "Inspect for oxidation and plating damage. Use the approved cleaning and tinning technique and check the tip specification. Increased temperature alone can worsen oxidation or damage.",
        "references": [
          [
            "Hakko guidance on tip oxidation and wetting",
            "https://www.hakko.com/english/support/maintenance/detail.php?seq=181"
          ]
        ]
      }
    ],
    "M15:L12-0-02": [
      {
        "title": "Joint geometry at high voltage",
        "printed": [
          178,
          201
        ],
        "reading": [
          "A sharp point, solder spike or wire strand concentrates the electric field near the surface. At sufficiently high voltage this can encourage corona, insulation stress or breakdown. In high-voltage equipment, joint profile, clearance through air, creepage along surfaces, cleanliness and insulation are controlled by the approved design and workmanship procedure."
        ],
        "example": "Compare two isolated sample photographs. In one the fillet conforms to the terminal shape. In the other a protruding strand comes close to adjacent metal. Record the protrusion and suspect compromised clearance and field geometry. The applicable drawing and inspection criteria determine disposition.",
        "prompt": "A wire connection passes continuity but has a sharp solder point inside a high-voltage enclosure. Is continuity enough for release?",
        "answer": "No. Document the workmanship issue and verify geometry, insulation and spacing against the approved procedure. Refer the assembly to qualified inspection."
      }
    ],
    "M15:L12-0-08": [
      {
        "title": "Solder-wick demonstration and inspection",
        "printed": [
          179,
          180
        ],
        "reading": [
          "Wick is copper braid that draws molten solder into its strands by capillary action. Rehearse on paper first. For ETA 5.12 use an approved isolated training coupon and authorized observation. The instructor identifies the specified iron, tip, braid size, flux, PPE and extraction before the learner handles the tool.",
          "Place clean braid over the joint and transfer controlled heat through it until solder flows into the braid. Lift braid and tip together while the solder is still molten. Stop if the braid adheres, the land moves or the allowable heat exposure is reached. Reinspect the land, adjacent joints and board under suitable magnification once cool."
        ],
        "example": "For a practice solder bridge, the observer records the selected braid and heat method, whether the learner avoided pulling adhered braid, what excess solder was removed, and what the land and nearby joints look like afterward. Follow the coupon’s approved continuity and isolation checks.",
        "prompt": "During the demonstration the braid sticks as the solder cools. What should the observer expect the learner to do?",
        "answer": "Stop pulling. Follow the approved method for reheating and safe release, then inspect the land and traces. Record whether the learner actually demonstrated safe recovery and inspection. Written reasoning rehearses the decision."
      }
    ],
    "M22:L19-0-05": [
      {
        "title": "Demonstrate and inspect a crimp",
        "printed": [
          109,
          110,
          131
        ],
        "reading": [
          "For ETA 7.13, use an instructor-approved scrap wire, contact and specified tool and die. Identify the cutter, stripper and crimper in that sequence. Check strip length, intact strands and terminal orientation. Finish the full tool stroke according to the terminal instructions. The controlled dimensions come from the combination of wire, contact and tooling.",
          "Compare a compliant example with prepared defects such as cut strands, an empty conductor wing, insulation inside the conductor barrel, excessive exposed conductor or a poorly formed strain relief. On an open-barrel terminal distinguish conductor capture from insulation support. Use prescribed height or sample pull verification where the procedure calls for it."
        ],
        "example": "A good training sample has intact, fully captured strands and a properly supported insulated jacket. A second sample passes a simple continuity test but one side of the conductor barrel misses strands. A qualified observer rejects it under the sample criteria and records what the learner checked and measured.",
        "prompt": "A prepared bad sample has intact continuity but strain relief grips the bare conductor instead of insulation. What should the learner document?",
        "answer": "Document the wrong support location, probable strain or fatigue risk, and the applicable acceptance criterion. Compare it with compliant support, and perform any required pull test only on a designated training sample."
      }
    ],
    "M06:L03-0-00": [
      {
        "title": "Alternate and chop modes on dual-trace scopes",
        "printed": [
          173,
          194
        ],
        "reading": [
          "Many classic dual-trace oscilloscopes use one CRT beam and select between two vertical channels. Alternate mode displays one channel for an entire sweep, then uses the other channel on the following sweep. Chop mode switches rapidly back and forth within a sweep. Digital oscilloscopes instead acquire signals through their channel paths and display the sampled records."
        ],
        "example": "At a relatively fast sweep rate, alternate mode can display two clean repetitive traces because both refresh frequently. At a slow sweep the traces can appear to take turns or flicker. Chop mode can make both slow traces visible, provided the switching is fast enough relative to the signal.",
        "prompt": "A historical dual-trace scope flickers on alternating sweeps during a slow measurement. Which mode is worth comparing?",
        "answer": "Compare chop. It presents both channels within one sweep. Confirm the instrument’s mode, channel references and timing before interpreting the traces."
      }
    ],
    "M06:L04-0-08": [
      {
        "title": "Why an average-responding RMS meter uses 1.11",
        "printed": [
          45,
          166,
          175,
          181
        ],
        "reading": [
          "An average-responding AC voltmeter commonly full-wave rectifies and averages its input, then multiplies by about 1.11 to display the RMS-equivalent value for a sine wave. For a sine, rectified mean is 2V_peak/π and RMS is V_peak/√2. Their ratio is π/(2√2), about 1.1107."
        ],
        "example": "A centered sine with 10 V peak gives about 6.37 V rectified mean and 7.07 V RMS. A symmetric ±6 V square wave has 6.00 V rectified mean and 6.00 V true RMS. The sine-calibrated average meter would indicate about 6.66 V for the square wave if its bandwidth and other conditions accept the waveform.",
        "prompt": "A symmetric ±4 V square wave passes both meters’ bandwidth checks. Compare a true-RMS result with a sine-calibrated average-responding result.",
        "answer": "True RMS is 4.00 V. The sine-calibrated average-responding display is approximately 4.44 V by its scale factor. Coupling, crest factor and bandwidth still matter."
      }
    ],
    "M06:L03-0-02": [
      {
        "title": "Phase in oscilloscope X–Y mode",
        "printed": [
          173,
          181
        ],
        "reading": [
          "In X–Y display one signal controls horizontal position and a second controls vertical position. For equal-frequency, equal-scaled sine waves, zero phase difference produces a positive-slope line and 180° gives a negative-slope line. A 90° phase separation produces a circle with equal axis scaling and zero offsets. Other phase or scaling choices can produce ellipses."
        ],
        "figure": {
          "file": "alfred-ceta-scope-xy-patterns.png",
          "alt": "Three X-Y traces: an upward diagonal for zero degrees, a circle for ninety degrees, and a downward diagonal for one hundred eighty degrees.",
          "caption": "The plot displays one input against the other, so the circle is a phase relationship rather than a time-versus-voltage trace."
        },
        "example": "Set X = 2 cos(ωt) and Y = 2 sin(ωt). Dividing by the common amplitude gives (X/2)² + (Y/2)² = 1. If Y has only half the amplitude with the same display scaling, the circle is compressed vertically to an ellipse.",
        "prompt": "Two equal-scale input waves give a positive-slope straight line. Which simple phase relationship fits the observation?",
        "answer": "In the ideal equal-frequency model the signals are in phase, with both deflections changing together. Check axis assignment, polarity and gain before applying the conclusion to an instrument.",
        "references": [
          [
            "Tektronix instrument X–Y mode example",
            "https://download.tek.com/manual/TBS1000C-Series-Digital-Storage-Oscilloscope-User-Manual-077157100.pdf#page=110"
          ]
        ]
      }
    ],
    "M23:L03-0-03": [
      {
        "title": "Reading a transistor junction on a traditional ohmmeter",
        "printed": [
          169,
          175
        ],
        "reading": [
          "A transistor junction is nonlinear, so the resistance display depends on the meter’s applied current, polarity and range. On an old analog meter an ordinary lower-resistance range may apply more current than a higher range, but instrument design determines this. The guide’s higher-range suggestion reflects a traditional method to reduce test current."
        ],
        "example": "On an isolated training transistor, review the data sheet and meter manual first. Confirm which lead is electrically positive in resistance mode and use a suitable approved test limit. Compare forward and reverse indications under stated conditions and compare them with a known good part or its specification.",
        "prompt": "An analog and a digital meter give unlike resistance numbers across the same junction but the diode test has plausible polarity and forward drop. Is that automatically a failure?",
        "answer": "No. The two resistance functions need not use the same source and model. Document the test conditions and use the specified junction test for an acceptance decision."
      }
    ],
    "M09:L07-0-00": [
      {
        "title": "Ring testing for shorted turns",
        "printed": [
          170,
          175
        ],
        "reading": [
          "A ring tester briefly excites a compatible isolated inductor or transformer winding, then measures its damped oscillations. A shorted turn can act like a heavily loaded secondary, dissipating stored energy and causing the oscillation to decay faster. A DC continuity check may show little change if the fault affects only one turn."
        ],
        "example": "On a paper comparison, a known good sample rings several cycles while the suspect winding with identical setup damps far sooner. First remove alternative loading paths, compare compatible core types and verify the test method. If the difference persists, a shorted turn is a plausible fault.",
        "prompt": "An in-circuit winding barely rings but the same winding rings normally when isolated by the approved procedure. What changed?",
        "answer": "The attached circuit may have loaded the test. Interpret the isolated comparison and rated procedure before replacing the winding."
      },
      {
        "title": "Use ETA EM5 to compare generator and motor variants",
        "printed": [
          53,
          55,
          57,
          58
        ],
        "reading": [
          "CETa 2.5.1 directs you to the machine detail in ETA’s separate EM5 outline. Read EM5 sections 7 and 8 with the Alfred machine lessons. Section 7 separates DC-generator commutation and excitation from AC alternator construction. A rotating-field alternator can take its main AC output from stationary windings, avoiding the need to carry that output through rotor contacts. A rotating-armature design takes AC from the rotor via its rotating connections.",
          "Section 8 distinguishes forms of starting torque. Resistance-start split-phase windings use different resistance-to-reactance ratios to displace current phase. A capacitor-start branch increases this phase separation. A shaded-pole motor has a shorted turn around part of the pole. Its induced current delays the field in that portion, yielding a weak sweep of the field and starting torque.",
          "Keep motor-force and generator-induction directions separate. With conventional current use the motor left-hand rule or the vector force rule. For a generator, the conventional induced direction follows motion crossed with magnetic field for positive charge, as in Fleming’s generator right-hand rule. Reversing the indicated charge-flow convention reverses the current direction, which helps explain the alternate hand-language in the EM5 reference."
        ],
        "example": "For a 60 Hz synchronous machine with four poles, n_s = 120 × 60/4 = 1,800 rpm. A stationary-output alternator can use four field poles at that shaft speed for 60 Hz. An induction motor rated for the same supply and pole count runs somewhat slower under normal motoring load.",
        "prompt": "A tiny fan uses a single-phase shaded-pole motor. Which construction helps it start, and why is its starting torque usually modest?",
        "answer": "A shorted shading turn delays flux change in part of the stator pole. This produces a small rotating component of field without the stronger second-phase current of a capacitor-start design.",
        "references": [
          [
            "ETA EM5 generator and motor competencies",
            "https://www.etai.org/comps/EM5_comps.pdf#page=3"
          ]
        ]
      }
    ],
    "M23:L03-0-04": [
      {
        "title": "An audio test tone for signal tracing",
        "printed": [
          165,
          181
        ],
        "reading": [
          "A clean 1 kHz sine is a common midband audio reference, which makes amplitude and distortion convenient to compare. Use the service document’s frequency, level, impedance, termination and test point. A frequency appropriate for one test cannot establish performance across the entire band."
        ],
        "example": "On an isolated training chain, apply the specified tone to the line input and record its level at the input buffer and later outputs with their stated loads. If the tone is visible before a stage and missing afterward, check gain, bias, routing or power in that stage before adjusting anything.",
        "prompt": "A voltage trace looks clean at 1 kHz but the low-frequency response is suspect. What follow-up isolates the additional issue?",
        "answer": "Keep the level and termination controlled and compare additional frequencies in the specified band. One clean 1 kHz result is a reference point, not a full response test."
      }
    ],
    "M16:L11-0-05": [
      {
        "title": "Compare minterms and maxterms",
        "printed": [
          135,
          136,
          148
        ],
        "reading": [
          "A minterm is an AND of every input, complemented as needed, that is true for exactly one truth-table row. Sum-of-products combines the minterms of the rows whose output is 1. A maxterm is an OR of every input that is false for exactly one row. Product-of-sums combines the maxterms of the rows whose output is 0."
        ],
        "example": "For XOR, Y is 1 at rows 01 and 10, so SOP is (¬A AND B) OR (A AND ¬B). Y is 0 at rows 00 and 11, so POS is (A OR B) AND (¬A OR ¬B). Test row 10 in both representations to confirm they agree.",
        "prompt": "A two-input function is 0 on row 10. Write the maxterm that is false specifically on that row.",
        "answer": "The maxterm is (¬A OR B). At A = 1 and B = 0, both literals are 0. In every other row at least one literal is 1."
      }
    ],
    "M20:L14-0-04": [
      {
        "title": "Proportional, integral and derivative control",
        "printed": [
          150,
          151,
          152,
          156
        ],
        "reading": [
          "Let error e = target − measured value. Proportional action responds to current error. Integral action accumulates error with time and can correct a persistent offset. Derivative action responds to a change rate and can help damp a rapid approach on a suitable loop. Derivative signals are sensitive to noise and are often filtered or formed from the measured value.",
          "In the continuous control model, the command adds K_p e, K_i times the integral of e over time, and K_d times the derivative of e with respect to time. A PLC calculates approximate values on a scan interval. Gains have units, and output limits or unsuitable gains can cause saturation, overshoot or oscillation."
        ],
        "example": "With a constant +2 °C error, K_p = 3% per °C gives a +6% proportional contribution. If the integral gain is 0.5% per °C·s, over four seconds the integral contribution rises 0.5 × 2 × 4 = 4 percentage points. The derivative contribution is zero while error stays constant.",
        "prompt": "A loop holds steady 1 °C below target for a long time. Which action continues trying to remove that offset? Which action specifically responds when the error changes quickly?",
        "answer": "Integral action continues accumulating the positive error, subject to the output limits. Derivative action responds to a rapid change in error or measured value depending on implementation."
      }
    ],
    "M20:L14-0-08": [
      {
        "title": "Trace an analog motor speed feedback loop",
        "printed": [
          149,
          151,
          156,
          205
        ],
        "reading": [
          "An analog speed-control loop compares a reference voltage with a tachometer or sensor voltage representing actual speed. A differential or operational amplifier creates the error signal. A separate power driver controls motor energy. With negative feedback, a load-caused slowdown creates a correction toward the original speed.",
          "Trace the sensor, error amplifier, power driver and motor as separate stages. A reversed sensor or amplifier sign can produce positive feedback. A clamped output may indicate a driver limit or supply issue instead of a controller error."
        ],
        "example": "A reference represents 1,200 rpm at 2.4 V using 2 mV/rpm. When speed falls to 1,100 rpm, feedback is 2.2 V and the error becomes +0.2 V. A proportional gain of 5 V/V requests +1.0 V of correction at the controller output, within the example’s limits. The driver delivers the actual motor current.",
        "prompt": "The measured motor speed is low while feedback voltage is already above the reference. What should you investigate first?",
        "answer": "Check the speed sensor scaling, reference point, polarity and calibration. A controller seeing falsely high feedback could correctly reduce the command even though the physical motor is slow."
      }
    ],
    "M28:L28-0-06": [
      {
        "title": "The guide’s TEST troubleshooting mnemonic",
        "printed": [
          159,
          160,
          164
        ],
        "reading": [
          "The Sixth Edition groups four tools as TEST: technical education, experience, service literature, and test equipment. Education supports a prediction. Experience helps choose an efficient first check. Service literature supplies the correct safety and test conditions. The equipment produces evidence against the prediction."
        ],
        "example": "An unfamiliar instrument resets when its load increases. Use knowledge of supply sag to form a hypothesis, use experience to consider recent changes, find the manufacturer’s allowed load and test point, and choose a meter or scope suitable for the transient before collecting a measurement.",
        "prompt": "You have a plausible diagnosis from experience but the service literature calls for a different configuration than the one used. What moves next?",
        "answer": "Verify the configuration and safe procedure first. Reproduce the observed behavior and check whether a controlled test supports the suspected cause."
      }
    ],
    "M28:L28-0-02": [
      {
        "title": "Formal technical report sections and document control",
        "printed": [
          188,
          190,
          191,
          192,
          193
        ],
        "reading": [
          "A report can start with an abstract summarizing purpose, method, main result and conclusion. The body explains the problem and evidence. A figure list locates drawings and plots. An index locates named topics. A distribution list identifies intended recipients. Appendices hold detailed evidence that readers may consult separately.",
          "A technical report can be distinct from a concise cover or transmittal letter, which sends it to the reader. The book’s older conventions place some markings or supporting lists at specific locations. Apply the employer’s current template and handling rules for controlled material. Authorized distribution, version tracking and classification markings depend on the actual system."
        ],
        "example": "A vibration investigation has a short results abstract, a body with reasoning, figures of each measurement and an appendix with raw records. A supervisor checks the distribution list and approved document markings before release.",
        "prompt": "Where should you put a one-paragraph account of the outcome, a list of authorized recipients, and a table of all waveform plots?",
        "answer": "Use the abstract for the outcome, distribution list for recipients and figure list for the waveform references. Follow the governing template for where those sections appear."
      },
      {
        "title": "Chapters 21–22 review · From service record to technical report",
        "printed": [182, 187, 188, 193],
        "reading": [
          "Use the service record to identify the equipment, capture the reported symptom, track the authorized work and preserve dated changes. Record the test conditions and acceptance limits with the before-and-after readings. That evidence gives a technician enough context to repeat the check or continue the work.",
          "Build the report for the intended reader. Summarize the purpose and outcome in the abstract. Put the method, results and reasoning in the body. Link the worksheet or figures that support each conclusion. Identify the recipients and release the report through the approved document process."
        ],
        "example": "A client authorizes up to $120 for a controller repair. The estimate is $105. The work order records 10.6 V before and 11.9 V after the repair, both under the same specified load, with a limit of 11.4–12.6 V. The report summarizes the measured recovery, links the work order and worksheet, and identifies the load condition covered by the result.",
        "prompt": "Another job’s revised estimate is $155 against a $120 authorization. What belongs in the work order before the additional work, and what belongs in the report after the final test?",
        "answer": "Record the revised estimate and reason, then obtain and record authorization before doing the additional work. After testing, document the equipment, method, conditions, limits and measured results. Summarize the outcome for the intended reader and link the supporting records."
      }
    ],
    "M28:L28-0-03": [
      {
        "title": "Historical service pricing and durable records",
        "printed": [
          182,
          183,
          184,
          187
        ],
        "reading": [
          "The guide’s 30-30-30 heuristic splits a shop labor rate into approximately 30% wages, 30% overhead and 30% reinvestment, leaving 10% contingency. It illustrates accounting categories. Actual rates depend on costs, authorization, contracts and local requirements.",
          "A service record needs durable, traceable entries and approved corrections. The historic book favored permanent black ballpoint for paper forms. Use the current form’s instructions and the approved digital audit trail when applicable. Around machinery, secure or remove loose clothing and accessories as required by the site. The guide’s tie-bar example is period-specific."
        ],
        "example": "In the historical $100-per-hour example, $30 goes to each of the three categories and $10 to contingency. For a $120 shop rate under that same illustrative rule, the allocations would be $36, $36, $36 and $12.",
        "prompt": "A current service ticket exists in a controlled electronic system and a technician recalls the textbook’s pen rule. What should govern the correction of that ticket?",
        "answer": "Follow the system’s traceable amendment procedure and the applicable work instruction. Preserve the original record and the reason for the change."
      }
    ],
    "M25:L19-0-02": [
      {
        "title": "Fiber acceptance angle and numerical aperture",
        "printed": [
          107,
          110,
          195
        ],
        "reading": [
          "A step-index fiber guides light because its core index n₁ exceeds its cladding index n₂. Light entering the end within the acceptance cone can reach the core-cladding boundary at angles that support total internal reflection. Measure the external half-angle from the fiber axis, not from the sidewall. In air, numerical aperture is approximately NA = √(n₁² − n₂²) = sin θ_max in the simple ray model.",
          "Launching outside the cone or offset from the core can reduce coupled power. Practical coupling also depends on beam position and focus, end-face quality, connectors, the optical source and the fiber type. Inspect and measure only with the approved optical procedures."
        ],
        "figure": {
          "file": "alfred-ceta-fiber-acceptance.png",
          "alt": "A fiber end with two dashed rays defining the acceptance cone around its axis and one ray reflecting within the core.",
          "caption": "The cone’s half-angle is measured outside the fiber from the optical axis. The ray bends at the face before it reaches the core-cladding boundary."
        },
        "example": "For n₁ = 1.48 and n₂ = 1.46 in air, NA ≈ √(2.1904 − 2.1316) ≈ 0.242. The external half-angle is arcsin(0.242), about 14°. An aligned 10° launch is inside that ideal cone. A 20° launch is outside.",
        "prompt": "A fiber’s specified NA is 0.20 in air. What external half-angle does the simple model predict?",
        "answer": "arcsin(0.20) is about 11.5°. The full cone is about 23°. Check the manufacturer’s specification for the actual launch conditions.",
        "references": [
          [
            "Fiber Optic Association explanation of numerical aperture",
            "https://www.thefoa.org/tech/lighting/lighting.html"
          ]
        ]
      }
    ],
    "M24:L19-0-07": [
      {
        "title": "How a carbon microphone works",
        "printed": [
          123,
          131,
          195
        ],
        "reading": [
          "In the historical carbon transmitter, a diaphragm compresses and relaxes carbon granules as sound arrives. Granule contact changes the effective electrical resistance. In a circuit with a DC feed, the resulting variations in current carry the audio. This differs from a moving-coil microphone that produces a voltage by induction and a condenser microphone that varies capacitance."
        ],
        "example": "A paper model places a carbon element in series with a feed source and reference resistance. When sound pressure packs the granules and the element resistance falls, total circuit resistance falls and feed current rises. A coupling path can send the resulting AC variation to the next stage.",
        "prompt": "Under this model, why can a sound produce little electrical output if the DC feed has opened?",
        "answer": "Changing the carbon resistance needs a bias current to create the useful current modulation. An open feed interrupts the path, so check the feed and circuit before condemning the microphone."
      }
    ],
    "M25:L19-0-09": [
      {
        "title": "Twisted-nematic LCD operation and temperature",
        "printed": [
          138,
          196,
          200,
          202
        ],
        "reading": [
          "In one common normally white twisted-nematic cell, crossed polarizers sit on either side of the liquid crystal. With little drive, the twist in the cell rotates the transmitted polarization by roughly 90°, letting light pass the second polarizer. A drive field reduces the twist and darkens the pixel in this configuration. Normally black, IPS, VA and other cells use different optical arrangements.",
          "Liquid-crystal response changes with temperature. At low temperature molecular response can slow, causing lag or smeared transitions. At temperature extremes contrast and function can change. Use the operating range in the panel specification."
        ],
        "example": "A legacy TN panel shows normal steady contrast at room temperature but its cold response to a rapid change is slow. Check panel temperature and its rating before blaming the video clock. Trace the backlight separately when the complete image is uniformly dim.",
        "prompt": "A normally white, crossed-polarizer TN cell loses segment drive. What is one possible visible outcome?",
        "answer": "That portion can remain in the higher-transmission state of the simplified model. Confirm actual panel bias and optical arrangement before interpreting the symptom."
      }
    ],
    "M19:L17-0-07": [
      {
        "title": "Centronics parallel versus USB printer interfaces",
        "printed": [
          145,
          146,
          196
        ],
        "reading": [
          "A historical Centronics-compatible printer interface carries eight data bits on parallel lines with control lines such as strobe, busy and acknowledge. One common PC cable used a 25-pin host connection and a 36-contact printer connection. Modern USB carries packetized serial traffic with enumeration and a host-controlled protocol."
        ],
        "example": "When a service manual shows D0–D7 plus STROBE and BUSY, you can follow the parallel handshake: the sender presents a byte, signals it is valid, and watches whether the printer accepts it. When the device uses USB, identify enumeration and driver state instead of looking for eight data wires.",
        "prompt": "A legacy printer has a parallel interface but the host has only USB. What must exist between them?",
        "answer": "Use a supported active adapter or controller that implements the required protocol, drivers and voltage conventions. Physical connector conversion alone cannot translate these interfaces."
      }
    ],
    "M20:L14-0-05": [
      {
        "title": "Legacy video modes and PC disk interfaces",
        "printed": [
          144,
          145,
          147,
          202
        ],
        "reading": [
          "Common historical PC display examples are CGA graphics at 320×200 or 640×200 depending on mode, EGA at up to 640×350, VGA commonly 640×480, SVGA often 800×600, and XGA at 1024×768. The guide’s XVGA label refers to an extended high-resolution example. Exact modes, refresh and color depth depend on the adapter and display. Count horizontal and vertical active pixels under a named mode when comparing resolution.",
          "IDE denotes the older integrated-drive interface often implemented as parallel ATA, with ribbon cable in a desktop. SATA uses a serial point-to-point link and separate data and power connectors on a typical desktop drive. The storage interface, transfer protocol and disk layout are separate concepts."
        ],
        "example": "An 800×600 mode has 480,000 active pixel positions and 1024×768 has 786,432. In a different diagnostic case, a wide ATA ribbon and master/slave settings point to a legacy parallel interface, while an ordinary SATA data link goes to one device at each port.",
        "prompt": "A disk’s data plug is SATA but the display adapter is labeled VGA. Which label has anything to do with disk enumeration?",
        "answer": "SATA is relevant to storage enumeration. VGA describes a video interface or mode family. Check the storage controller, power and compatible link when the disk is missing."
      }
    ],
    "M26:L20-0-01": [
      {
        "title": "See the carrier and sidebands in single-sideband AM",
        "printed": [
          105,
          114,
          195
        ],
        "reading": [
          "A sinusoid modulating a carrier at f_c produces a lower sideband at f_c − f_m and an upper sideband at f_c + f_m. Ordinary double-sideband AM transmits both sidebands and a carrier. An SSB transmitter retains one sideband. A common SSB voice system also suppresses the carrier and the receiver reinserts a local carrier reference for demodulation.",
          "A multitone voice signal creates a band of spectral components on each side. Either sideband contains the message information under the ordinary model. The selected sideband and carrier offset must match at the receiver or the recovered voice shifts in pitch."
        ],
        "figure": {
          "file": "alfred-ceta-ssb-sidebands.png",
          "alt": "Spectrum comparison of standard AM, with lower and upper sidebands and a central carrier, and upper-sideband SSB, with only the upper band retained.",
          "caption": "The lower and upper sidebands mirror the message around the carrier. The SSB example suppresses the carrier and the opposite sideband."
        },
        "example": "With f_c = 1,000 kHz and f_m = 2 kHz, the lower component is 998 kHz and the upper is 1,002 kHz. Selecting USB in a suppressed-carrier system retains 1,002 kHz for that tone. The receiver’s reinserted 1,000 kHz reference recovers the original 2 kHz difference.",
        "prompt": "A 3 kHz tone modulates a 7,100 kHz carrier. Where is the LSB component, and what happens to the upper component in ideal LSB?",
        "answer": "The lower component is 7,097 kHz. The ideal LSB signal rejects the component at 7,103 kHz. Carrier suppression depends on the SSB mode.",
        "references": [
          [
            "ARRL bandwidth comparison figure",
            "https://www.arrl.org/files/file/ARRL%20Handbook%20Supplemental%20Files/2021%20Edition/C_F4Web.pdf#page=2"
          ]
        ]
      }
    ],
    "M26:L20-0-05": [
      {
        "title": "Image rejection and active AM detection",
        "printed": [
          95,
          97,
          101,
          105
        ],
        "reading": [
          "A superheterodyne mixer can make the same IF difference from two inputs on opposite sides of the local oscillator. One is the desired RF and the other is its image. The front-end tuned circuit or preselector rejects the unwanted image before the mixer. An IF filter alone cannot distinguish two signals that fall at the same IF.",
          "For AM, an envelope detector converts the RF or IF’s varying amplitude to recovered audio. A simple diode and RC network can do this passively. An active detector uses a biased device such as a transistor to help rectify and develop the envelope. Trace the tuned input, the nonlinear detector, the envelope load/filter and the audio output in the guide’s drawing on p97."
        ],
        "example": "With a 1,000 kHz desired station and a 455 kHz IF, high-side injection uses a 1,455 kHz LO. A 1,910 kHz input also gives a 455 kHz difference. The preselector passes the desired station and rejects the 1,910 kHz image. After mixing and detection, the detector’s filter suppresses carrier-frequency variation while retaining audio.",
        "prompt": "A mixer uses a 10.7 MHz IF and high-side LO to receive a 90.0 MHz station. Find the LO and image frequencies.",
        "answer": "LO = 100.7 MHz. The image is 111.4 MHz because it is 10.7 MHz above the LO. Rejecting it before conversion prevents it from occupying the same IF."
      }
    ],
    "M26:L20-0-11": [
      {
        "title": "Receiver noise, compression and automatic gain",
        "printed": [
          104,
          106,
          131,
          202
        ],
        "reading": [
          "Early receiver stages matter to weak-signal performance. In the linear cascade model, the first stage adds its own noise and its gain reduces the input-referred contribution from later stages. For two matched stages, total noise factor in linear units is F₁ + (F₂ − 1)/G₁. Bandwidth also determines how much noise reaches the detector.",
          "Gain compression occurs when a large signal drives a stage beyond its linear range, so output rises less than expected for a further input increase. Automatic gain control intentionally changes gain to accommodate varying received levels. An FM limiter can reduce amplitude variation ahead of frequency detection. Keep these mechanisms distinct while reading the guide’s older receiver terminology."
        ],
        "example": "If the front stage has F₁ = 2 and G₁ = 10 and a later stage has F₂ = 5, the cascade noise factor is 2 + 4/10 = 2.4, about 3.8 dB. A test level that overloads the front stage invalidates that small-signal calculation and can put spurious signals into the IF.",
        "prompt": "A strong nearby signal makes a weak tuned station disappear and the displayed gain drops. Which checks distinguish deliberate gain control from unintended overload?",
        "answer": "Use approved test levels and compare input/output linearity, gain-control voltage or status, and weak-signal sensitivity with and without the strong input. Check the receiver’s gain-control and overload specifications."
      },
      {
        "title": "Analog receiver signal compression",
        "printed": [202, 223],
        "reading": [
          "Appendix A, Practice Exam 2 item 6 asks what analog receiver signal compression does. The keyed response describes reducing the amplitude of a strong signal within the receive path. An automatic gain control loop senses signal level and turns down the gain of a variable RF or IF stage as the received level rises. This narrows the change in level delivered to later stages.",
          "The remaining choices concern digital-to-analog conversion, modulation conversion and background noise. An analog AGC loop can use a level detector, a reference and an analog variable-gain stage. Its control action changes amplitude while preserving the tuned frequency and modulation mode. Noise behavior and nonlinear overload are separate checks on receiver performance."
        ],
        "example": "A measured input rises from −75 dBm to −55 dBm. The gain controller changes the stage gain from 45 dB to 30 dB. Using output level = input level + gain, the output changes from −30 dBm to −25 dBm. The input rose by 20 dB and the controlled output rose by 5 dB.",
        "prompt": "An input rises from −65 dBm to −50 dBm while gain falls from 30 dB to 18 dB. How much did the output level rise?",
        "answer": "The output moved from −35 dBm to −32 dBm, a 3 dB increase. The 12 dB gain reduction absorbed 12 dB of the 15 dB rise in received level.",
        "references": [["Analog Devices on receiver gain control", "https://www.analog.com/en/resources/technical-articles/integrated-vga-aids-precise-gain-control.html"]]
      }
    ],
    "M26:L20-0-00": [
      {
        "title": "AM broadcast allocations and antenna gain references",
        "printed": [
          108,
          109,
          112,
          199,
          206
        ],
        "reading": [
          "In the U.S. the AM broadcast band is 535–1,705 kHz. Named carrier frequencies go from 540 to 1,700 kHz in 10 kHz steps. AFC, IF and oscillator frequencies in a receiver are separate from the frequencies assigned to broadcast stations. FCC stands for Federal Communications Commission. WX often means weather in older radio shorthand.",
          "A thin center-fed half-wave dipole in free space radiates most strongly broadside and has nulls off its ends. A plane cut that contains the wire shows the familiar figure-eight. Gain relative to that dipole is dBd. Gain relative to an isotropic radiator is dBi. For this reference, 0 dBd is about 2.15 dBi."
        ],
        "figure": {
          "file": "alfred-ceta-dipole-pattern.png",
          "alt": "Two-lobed dipole radiation cut, broad at right angles to the wire and zero off both wire ends.",
          "caption": "The reference half-wave dipole has broadside maxima and end nulls. Its full three-dimensional pattern wraps around the wire."
        },
        "example": "5 dBd corresponds to about 7.15 dBi. For a dipole cut, a receiver broadside to the wire has a stronger ideal signal than one along the wire’s axis at the same distance and polarization.",
        "prompt": "A datasheet quotes 4.15 dBi. Convert it to dBd using the free-space reference.",
        "answer": "4.15 − 2.15 = 2.0 dBd. This is a change of reference, with the same physical antenna and direction.",
        "references": [
          [
            "FCC AM broadcast definitions",
            "https://www.ecfr.gov/current/title-47/section-73.14"
          ]
        ]
      }
    ],
    "M26:L20-0-03": [
      {
        "title": "Ionospheric absorption, ducting and polarization",
        "printed": [
          109,
          111,
          112,
          116,
          203,
          205
        ],
        "reading": [
          "Ground wave follows the surface under appropriate conditions, skywave depends on ionospheric propagation, and a space wave commonly follows direct or reflected paths. The daytime ionospheric D region can absorb lower-frequency skywave signals. The D region weakens at night, often allowing more distant reception in the AM band. Other layers, season and frequency also affect a path.",
          "VHF and UHF links often operate near line of sight. A strong gradient of refractive index in the lower atmosphere can bend and sometimes guide energy along a duct, carrying certain signals unusually far. This tropospheric effect differs physically from ionospheric reflection.",
          "Conventional terrestrial TV receive antennas were often horizontally oriented to match the service. Typical CB mobile vertical whips use vertical polarization. Use the actual service and antenna as the evidence because installations can use other orientations and circular or mixed polarization."
        ],
        "example": "A receiver hears a distant UHF site for a few hours during a suitable weather pattern, far beyond its usual link. Investigate antenna alignment, reflection and possible tropospheric ducting rather than assuming the path has become a permanent reliable link.",
        "prompt": "A weak VHF signal improves when the receiving linearly polarized antenna rotates to the transmitter’s orientation. Which loss was likely reduced?",
        "answer": "Polarization mismatch. Path loss and receiver selectivity can still matter after the antennas are aligned.",
        "references": [
          [
            "ITU radiowave propagation through tropospheric refraction",
            "https://www.itu.int/rec/R-REC-P.834/en"
          ]
        ]
      }
    ],
    "M26:L20-0-04": [
      {
        "title": "Why waveguide size grows at lower frequency",
        "printed": [
          109,
          116,
          131,
          208
        ],
        "reading": [
          "A hollow rectangular guide has a cutoff frequency for its dominant TE₁₀ mode. In air this is approximately f_c = c/(2a), where a is the internal broad wall dimension. Useful operation is above cutoff, within the designed bandwidth. Close to cutoff, the propagation and dispersion behavior changes rapidly."
        ],
        "example": "A broad wall of 2.5 cm gives cutoff near 6 GHz in air. For 100 MHz, the broad wall would need to exceed about 1.5 m even to be above cutoff in this simple model. Coax and other appropriate transmission lines are therefore much more practical for many lower-frequency installations.",
        "prompt": "What happens if a 4 GHz signal is applied to the 2.5 cm example waveguide?",
        "answer": "4 GHz is below the 6 GHz dominant-mode cutoff, so it does not propagate in the usual traveling mode along a sufficiently long guide. Confirm the actual guide dimensions, fill material and design band."
      }
    ],
    "M22:L19-0-13": [
      {
        "title": "Recognize a BNC bayonet connector",
        "printed": [
          109,
          131
        ],
        "reading": [
          "A BNC plug has a rotating collar with slots that engage two pins on the mating jack. The push-and-turn bayonet is its distinguishing mechanical feature. An F connector and a typical SMA connector use threaded coupling. The same connector family can have variants for different impedances or applications. Verify the part specification, not just the shape."
        ],
        "figure": {
          "file": "alfred-ceta-bnc-connectors.jpg",
          "alt": "MHV plug and jack on the left and BNC plug and jack on the right. View the bayonet fittings on the right-hand pair.",
          "caption": "Focus on the BNC pair on the right. The plug collar locks onto the jack’s side pins. A similar-looking coupling alone cannot establish voltage rating or safe interchangeability.",
          "credit": "Photograph by Lulrik. Unmodified.",
          "source": "https://commons.wikimedia.org/wiki/File:MHV_vs_BNC_connectors.jpg",
          "license": "https://creativecommons.org/licenses/by-sa/4.0/"
        },
        "example": "A scope cable clicks onto two mating pins with a short turn. That identifies the bayonet style. Confirm the intended 50 Ω or 75 Ω system separately when the application relies on impedance.",
        "prompt": "A connector has an external threaded nut and no bayonet slots. Should you identify it as BNC because the center contact looks similar?",
        "answer": "No. Inspect coupling and pin geometry together. Compare the equipment part documentation to distinguish a threaded connector and confirm the correct mate.",
        "references": [
          [
            "Amphenol RF BNC plug and jack drawings",
            "https://www.amphenolrf.com/en-us/assets/file/4067456646/#page=14"
          ]
        ]
      }
    ],
    "M27:L20-0-12": [
      {
        "title": "POTS loop voltage, dial tone and DTMF",
        "printed": [
          120,
          121,
          130,
          131
        ],
        "reading": [
          "In conventional North American analog telephone service, a nominal −48 V central-office battery feeds the idle loop. Off-hook loop current causes voltage drops in the feed and loop, leaving a substantially lower voltage across the set in many installations. A classroom example can use around 6 V off hook, depending on feed design, length and the subscriber equipment. Ringing can add a substantially higher AC voltage.",
          "A traditional North American dial tone combines 350 and 440 Hz. A keypad encoder sends one row and one column frequency. Rows from top to bottom are 697, 770, 852 and 941 Hz. The usual three columns are 1209, 1336 and 1477 Hz. A fourth extended keypad column uses 1633 Hz."
        ],
        "example": "Digit 5 is in row two and column two, giving 770 + 1336 Hz. Dial tone already exists before digits are pressed. Its 350 + 440 Hz pair tells the subscriber the exchange is ready. These are distinct events in a call.",
        "prompt": "Which tones does digit 9 send on a 12-key keypad?",
        "answer": "Row three is 852 Hz and column three is 1477 Hz. Use an isolated simulator or documented trainer for practical work rather than accessing a live line."
      }
    ],
    "M27:L19-0-02": [
      {
        "title": "Telephony trunks, signaling and hybrid circuits",
        "printed": [
          120,
          122,
          123,
          126,
          130
        ],
        "reading": [
          "A trunk historically connects telephone switches or central offices. Common-channel signaling such as SS7 can carry call setup and control on a signaling network separate from the voice bearer. A competitive local exchange carrier (CLEC) competes with the incumbent local carrier. A local access and transport area (LATA) is a service-area term from U.S. telephone regulation, independent of a numbering area code.",
          "A telephone hybrid, historically implemented with a coil and a balancing network, separates incoming and outgoing audio between a shared two-wire loop and a four-wire interface. On the transmit side a balanced hybrid reduces excessive sidetone in the receiver. Impedance imbalance sends more of the local voice signal back into the receive path."
        ],
        "example": "Twenty-four 64 kb/s voice channels contribute 1.536 Mb/s. A classical DS1/T1 signal adds 8 kb/s of framing for 1.544 Mb/s. The aggregate rate differs from a single channel’s rate. A separate signaling channel or network can establish the call while the voice occupies one of the bearer channels.",
        "prompt": "A call reaches a subscriber in another area code. Can that alone tell you whether it is interLATA?",
        "answer": "No. Identify the endpoints’ service-area boundaries and the calling arrangement. Area code is numbering information and a LATA is a service-area boundary."
      }
    ],
    "M02:L04-0-03": [
      {
        "title": "Greek symbols in electronics and the guide",
        "printed": [
          24
        ],
        "reading": [
          "Use the printed p. 24 alphabet as a lookup. The first eight names are alpha Α/α, beta Β/β, gamma Γ/γ, delta Δ/δ, epsilon Ε/ε, zeta Ζ/ζ, eta Η/η and theta Θ/θ. The next eight are iota Ι/ι, kappa Κ/κ, lambda Λ/λ, mu Μ/μ, nu Ν/ν, xi Ξ/ξ, omicron Ο/ο and pi Π/π. The final eight are rho Ρ/ρ, sigma Σ/σ, tau Τ/τ, upsilon Υ/υ, phi Φ/φ, chi Χ/χ, psi Ψ/ψ and omega Ω/ω.",
          "Symbols can carry different meanings by context. Ω is the resistance unit ohm while lowercase ω often means angular frequency. The prefix µ in µF means one millionth. In a triode calculation μ may name a unitless amplification factor. Δ before a variable denotes a change."
        ],
        "example": "Contrast 2 kΩ, ω = 2πf, a 2 µF capacitor and μ = 20 for an amplifier. The first is a resistance, the second an angular frequency in radians per second, the third a capacitance, and the fourth a relative gain parameter.",
        "prompt": "A chart marks λ = 2 m and f = 150 MHz. Which symbol gives length, and which gives cycles per second?",
        "answer": "Lambda is the wavelength in metres. Frequency f gives cycles per second. The product fλ is a propagation speed in metres per second."
      }
    ],
    "M01:L01-0-06": [
      {
        "title": "Interpret the older service-safety exercises",
        "printed": [
          15,
          78,
          181,
          203,
          204
        ],
        "reading": [
          "A schematic can contain charged capacitors, a battery, an external backfeed, or more than one supply. Use equipment-specific isolation and approved stored-energy control. In applicable electrical service, a qualified person verifies the de-energized condition with suitable instruments. The safety sequence applies before handling a transistor, a filter capacitor or an unknown shorted assembly.",
          "Older exercises may name shorting a device terminal, an unspecified chassis return, or a fixed series resistor. Treat these phrases as context-dependent book material. They cannot replace the approved isolation, current-limiting and verification procedures for the equipment and location."
        ],
        "example": "A high-voltage rail remains charged despite an open mains switch. First follow the documented isolation and stored-energy procedure. A selected test point must be verified relative to the correct reference. An unqualified person stops and hands the work to an authorized technician.",
        "prompt": "A colleague says a low reading between two transistor leads establishes that the entire assembly is de-energized. What evidence is missing?",
        "answer": "Identify every possible source, the designated test points, their references and the specified verification procedure. A reading between two selected device terminals says little about energy on an unrelated rail or capacitor.",
        "references": [
          [
            "OSHA electrical work practices",
            "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.333"
          ]
        ]
      }
    ]
  };
  root.AlfredCetaSourceContent = Object.freeze({
    tasks, ast, assignments, chapters, unitReviews, appendix, lessonNotes, lessonHeadings, lessonDetails
  });
})(globalThis);
