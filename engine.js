// ===== JUGAAD-GPT ENGINE =====
// Project generation logic, templates, and reality checks

const JugaadEngine = (() => {

  // Impossible/sci-fi request detection
  const IMPOSSIBLE_KEYWORDS = {
    'antigravity': { alt: 'Magnetic Levitation Desk Toy', humor: "Sadly, antigravity is still firmly in sci-fi territory — gravity's grip is strong! But we CAN make something that *looks* like it defies gravity using magnets or string tension." },
    'anti-gravity': { alt: 'Magnetic Levitation Desk Toy', humor: "Newton would love to chat about this one! Gravity isn't going anywhere, but we can fake it beautifully." },
    'time machine': { alt: 'Retro-Futuristic LED Clock', humor: "We checked — time only goes forward (trust us, we tried). But we can build something that looks straight out of a time travel movie!" },
    'time travel': { alt: 'Retro-Futuristic LED Clock', humor: "Doc Brown needed a DeLorean and 1.21 gigawatts. We have a 9V battery. Let's be realistic — but still awesome!" },
    'teleport': { alt: 'Wireless LED Signal Transmitter', humor: "Quantum teleportation exists... for single particles. For you? Not yet. But we can send signals wirelessly!" },
    'teleporter': { alt: 'Wireless LED Signal Transmitter', humor: "Beam me up? Not today. But we can beam an LED signal across the room!" },
    'laser weapon': { alt: 'LED Flashlight with Focus Lens', humor: "Building laser weapons is both illegal and dangerous. But a super-bright focused LED flashlight? That's legal AND cool." },
    'laser gun': { alt: 'LED Flashlight with Focus Lens', humor: "Pew pew! Sorry, real laser weapons are a no-go. Let's channel that energy into a powerful LED torch instead." },
    'death ray': { alt: 'Solar-Powered LED Spotlight', humor: "Archimedes allegedly used mirrors as a death ray, but historians are skeptical. We can, however, harness sunlight for a cool solar project!" },
    'perpetual motion': { alt: 'Magnetic Spinner Desk Toy', humor: "Thermodynamics says no — energy is always lost somewhere. But a well-balanced magnetic spinner can spin for a surprisingly long time!" },
    'free energy': { alt: 'Hand-Crank LED Generator', humor: "Free energy violates the laws of thermodynamics (sorry!). But you can generate your OWN energy with a hand-crank generator — that's pretty empowering!" },
    'nuclear': { alt: 'Battery-Powered LED Reactor Model', humor: "Nuclear reactions require conditions we can't (and shouldn't!) create at home. But a glowing reactor model? Now we're talking!" },
    'reactor': { alt: 'Glowing LED Arc Reactor Prop', humor: "Tony Stark had a cave and a box of scraps... okay, you have scraps too, but let's skip the nuclear part and build the cool glowing prop!" },
    'flying car': { alt: 'Propeller-Powered Cardboard Car', humor: "Flying cars need FAA approval and way more engineering. A propeller-powered desk racer, though? Totally doable!" },
    'robot army': { alt: 'Simple Vibration Bot', humor: "World domination via robot army is... ambitious. Let's start with one adorable vibration bot that wiggles around your desk." },
    'invisibility': { alt: 'LED Persistence-of-Vision Display', humor: "Metamaterial cloaking is still in the lab. But a POV display can make text appear to float in thin air — which is basically magic!" },
    'lightsaber': { alt: 'Glowing LED Tube Saber', humor: "Plasma containment in a handheld tube isn't happening yet. But an LED tube with a diffuser looks surprisingly close to the real thing!" },
    'jetpack': { alt: 'Propeller-Powered Fan Hat', humor: "Jetpacks need serious thrust. Your DC motor can't lift you, but it CAN power a hilarious fan hat!" },
    'hoverboard': { alt: 'Magnetic Levitation Platform', humor: "Real hoverboards need superconductors and liquid nitrogen. We'll use magnets for a mini floating platform instead!" }
  };

  // Component categories for matching
  const COMPONENT_MAP = {
    motor: ['motor', 'dc motor', '5v motor', '3v motor', '12v motor', 'servo', 'vibration motor'],
    magnet: ['magnet', 'neodymium', 'neo magnet', 'rare earth magnet'],
    led: ['led', 'leds', 'light', 'diode', 'rgb led'],
    wire: ['wire', 'copper wire', 'jumper wire', 'cable', 'usb cable'],
    battery: ['battery', '9v', 'aa battery', 'aaa', 'cell', 'power bank', 'usb'],
    speaker: ['speaker', 'buzzer', 'piezo'],
    resistor: ['resistor', 'resistance'],
    capacitor: ['capacitor', 'cap'],
    switch: ['switch', 'button', 'toggle'],
    arduino: ['arduino', 'microcontroller', 'nano', 'uno', 'esp32', 'esp8266'],
    breadboard: ['breadboard', 'protoboard', 'pcb'],
    container: ['bottle', 'can', 'tin', 'jar', 'box', 'cardboard', 'plastic'],
    fan: ['fan', 'propeller', 'blade'],
    sensor: ['sensor', 'ir sensor', 'ultrasonic', 'temperature', 'ldr', 'photoresistor'],
    amplifier: ['amplifier', 'amp', 'audio amp'],
    potentiometer: ['potentiometer', 'pot', 'knob', 'variable resistor'],
    audio_jack: ['audio jack', '3.5mm', 'aux', 'headphone jack'],
    solar: ['solar', 'solar panel', 'solar cell', 'photovoltaic'],
    gear: ['gear', 'gears', 'cog'],
    spring: ['spring', 'coil spring'],
    nail: ['nail', 'iron nail', 'screw', 'bolt'],
    string: ['string', 'thread', 'fishing line', 'rope']
  };

  // ===== PROJECT TEMPLATES =====
  const PROJECTS = [
    {
      id: 'desk_fan',
      title: '🌀 The Scrapyard Breeze — USB Desk Fan',
      emoji: '🌀',
      needs: ['motor', 'container'],
      optional: ['switch', 'battery', 'wire'],
      keywords: ['fan', 'cool', 'breeze', 'wind', 'air'],
      science: 'A DC motor spins a propeller blade to push air molecules forward, creating a breeze through angular momentum transfer.',
      difficulty: 'Easy',
      steps: [
        { title: 'Build the Blade', desc: 'Cut a plastic bottle in half. From the top half, cut 4-6 evenly spaced strips and bend them at 30° angles to form propeller blades. Trim each blade to roughly equal size.' },
        { title: 'Attach to Motor', desc: 'Push the bottle cap onto the motor shaft. If loose, use hot glue to secure it. The cap becomes the hub of your propeller.' },
        { title: 'Build the Stand', desc: 'Use cardboard or the bottom of the bottle to create a stable base. Hot-glue the motor upright in the center so the blades can spin freely.' },
        { title: 'Wire It Up', desc: 'Connect the motor leads to a USB cable (red to +, black to −) or a 9V battery with a switch in series. Strip about 1cm of insulation from each wire end.' },
        { title: 'Add a Switch (Optional)', desc: 'Wire a toggle switch between the positive lead and the motor for easy on/off control.' },
        { title: 'Test & Adjust', desc: 'Power it on! If the blades wobble, trim them to equal length. Adjust blade angles for more or less airflow. Your desk fan is ready!' }
      ],
      safetyNote: 'Keep fingers away from spinning blades. Use a guard made of wire mesh if available.'
    },
    {
      id: 'mag_lev',
      title: '🧲 The Floating Wonder — Magnetic Levitation Display',
      emoji: '🧲',
      needs: ['magnet'],
      optional: ['container', 'string', 'wire'],
      keywords: ['levitat', 'float', 'hover', 'magnetic', 'antigravity', 'suspend'],
      science: 'Opposing magnetic poles repel each other. By carefully arranging magnets, you can create a stable equilibrium where an object appears to float, stabilized by a physical constraint.',
      difficulty: 'Medium',
      steps: [
        { title: 'Prepare the Base', desc: 'Get a small cardboard box or cut a piece of thick cardboard (about 15cm × 15cm). This will be your display base.' },
        { title: 'Mount Base Magnets', desc: 'Place 2 neodymium magnets on top of the base with the NORTH pole facing UP. Space them about 3cm apart. Secure with hot glue.' },
        { title: 'Create the Floating Platform', desc: 'Cut a small circle of cardboard (about 5cm diameter). Attach 2 magnets to the BOTTOM with the NORTH pole facing DOWN — so they repel the base magnets.' },
        { title: 'Add a Guide Constraint', desc: 'Push a thin wooden skewer or straightened paperclip through the center of the base and floating platform. This guides the platform and prevents it from flipping — allowing stable levitation!' },
        { title: 'Calibrate the Float', desc: 'Adjust magnet positions until the platform hovers steadily 1-2cm above the base. You may need to add small weights (coins) for balance.' },
        { title: 'Decorate', desc: 'Place a small figurine or object on the floating platform. Add LEDs underneath the base for a glowing effect. Your levitation display is complete!' }
      ],
      safetyNote: 'Neodymium magnets are very strong — keep them away from electronics, credit cards, and pacemakers. They can pinch skin if snapped together.'
    },
    {
      id: 'electromagnet',
      title: '⚡ The Junkyard Magnet — DIY Electromagnet',
      emoji: '⚡',
      needs: ['wire', 'nail'],
      optional: ['battery', 'switch'],
      keywords: ['electromagnet', 'magnet', 'pick up', 'attract', 'iron'],
      science: 'When electric current flows through a coiled wire around an iron core, it creates a magnetic field — this is the principle behind every electric motor and speaker.',
      difficulty: 'Easy',
      steps: [
        { title: 'Get Your Core', desc: 'Find a large iron nail (about 7-10cm long). This will be the core of your electromagnet.' },
        { title: 'Wind the Coil', desc: 'Wrap copper wire tightly around the nail in neat rows, leaving about 15cm of free wire on each end. More wraps = stronger magnet. Aim for at least 50-100 turns.' },
        { title: 'Secure the Coil', desc: 'Use tape to hold the wire coil in place so it doesn\'t unravel.' },
        { title: 'Connect Power', desc: 'Strip the ends of the wire and connect them to a 9V battery. The nail should now attract paperclips, staples, and small metal objects!' },
        { title: 'Add a Switch', desc: 'For on/off control, add a switch in the circuit. Now you have a controllable magnet — pick up and drop metal at will!' },
        { title: 'Experiment', desc: 'Try different core materials, change the number of wraps, or use a stronger battery. Record which setup lifts the most paperclips!' }
      ],
      safetyNote: 'The wire may get warm after prolonged use. Don\'t leave it connected for too long. Use 9V or lower only.'
    },
    {
      id: 'led_cube',
      title: '✨ The Glow Matrix — Mini LED Light Show',
      emoji: '✨',
      needs: ['led', 'resistor'],
      optional: ['arduino', 'breadboard', 'wire', 'battery'],
      keywords: ['light', 'glow', 'led', 'display', 'cube', 'matrix', 'show'],
      science: 'LEDs (Light Emitting Diodes) convert electrical energy directly into light when current flows through them in the forward direction, producing photons at the semiconductor junction.',
      difficulty: 'Medium',
      steps: [
        { title: 'Plan Your Layout', desc: 'Decide on a pattern — a line of 10 LEDs, a star shape, or a small 2×5 grid. Sketch it on cardboard first.' },
        { title: 'Punch Holes', desc: 'Poke holes in your cardboard base matching your LED layout. Push each LED through so the legs stick out the back.' },
        { title: 'Wire the Resistors', desc: 'Connect a 220Ω resistor to the long leg (anode/+) of each LED. This protects them from burning out.' },
        { title: 'Create the Circuit', desc: 'Connect all the resistor ends together to form the positive rail. Connect all short legs (cathode/−) together for the ground rail.' },
        { title: 'Connect Power', desc: 'Wire the positive rail to 5V (USB cable red wire) and the ground rail to GND (USB cable black wire). All LEDs should light up!' },
        { title: 'Add Patterns (with Arduino)', desc: 'If you have an Arduino, connect each LED to a separate pin through its resistor. Upload a simple blink pattern sketch to create a mesmerizing light show!' }
      ],
      safetyNote: 'Always use resistors with LEDs — without them, LEDs will burn out instantly. Never connect LEDs directly to a battery without resistance.'
    },
    {
      id: 'speaker_amp',
      title: '🔊 The Tin Can Boombox — Amplified Speaker',
      emoji: '🔊',
      needs: ['speaker'],
      optional: ['amplifier', 'potentiometer', 'audio_jack', 'battery', 'container'],
      keywords: ['speaker', 'music', 'sound', 'audio', 'boombox', 'amplif'],
      science: 'A speaker works by running electric current through a coil in a magnetic field, causing a cone to vibrate and push air molecules — creating sound waves your ears can detect.',
      difficulty: 'Medium',
      steps: [
        { title: 'Prepare the Enclosure', desc: 'Take a tin can or sturdy cardboard tube. Cut a circular hole in one end slightly smaller than your speaker diameter.' },
        { title: 'Mount the Speaker', desc: 'Hot-glue the speaker over the hole from inside the can, ensuring an airtight seal. The sealed enclosure amplifies bass response.' },
        { title: 'Wire the Amplifier', desc: 'Connect the speaker wires to the OUTPUT of the amplifier module. Connect a 3.5mm audio jack to the INPUT of the amplifier.' },
        { title: 'Add Volume Control', desc: 'Wire a potentiometer between the audio jack and amplifier input. This becomes your volume knob.' },
        { title: 'Power It Up', desc: 'Connect a 9V battery to the amplifier\'s power input (check polarity!). Mount the battery inside the can with tape.' },
        { title: 'Test & Tune', desc: 'Plug in your phone via the audio jack, play music, and adjust the potentiometer. Decorate the can for style points! 🎵' }
      ],
      safetyNote: 'Be careful with sharp tin can edges — file them down or cover with tape. Keep volume reasonable to protect your hearing.'
    },
    {
      id: 'vibro_bot',
      title: '🤖 Jitter Bug — Vibrating Scrap Robot',
      emoji: '🤖',
      needs: ['motor'],
      optional: ['battery', 'container', 'wire', 'switch'],
      keywords: ['robot', 'bot', 'move', 'walk', 'vibrat', 'bristle', 'bug'],
      science: 'An off-center weight on a motor creates vibrations. When placed on angled bristles or legs, these vibrations translate into directional movement — this is the principle behind bristle bots.',
      difficulty: 'Easy',
      steps: [
        { title: 'Create the Body', desc: 'Use a small plastic container lid, bottle cap, or piece of cardboard as the robot\'s body (about 5-8cm long).' },
        { title: 'Add Legs', desc: 'Hot-glue 3-4 angled bristles (from a toothbrush) or bent paperclips to the bottom. Angle them backward so vibrations push the bot forward.' },
        { title: 'Mount the Motor', desc: 'Glue a small DC motor on top of the body. Attach a small piece of hot glue or an eraser chunk to the shaft OFF-CENTER. This creates wobble!' },
        { title: 'Wire the Battery', desc: 'Connect a coin cell or 9V battery to the motor. Tape or glue the battery onto the body.' },
        { title: 'Optional Switch', desc: 'Add a small switch between the battery and motor for easy on/off control.' },
        { title: 'Race Time!', desc: 'Place your Jitter Bug on a smooth surface and watch it skitter around! Build multiple bots and race them!' }
      ],
      safetyNote: 'Supervise young children around small parts (batteries, wire pieces) which can be choking hazards.'
    },
    {
      id: 'hand_crank_gen',
      title: '🔋 The People\'s Power Plant — Hand-Crank Generator',
      emoji: '🔋',
      needs: ['motor', 'led'],
      optional: ['wire', 'gear', 'container', 'capacitor'],
      keywords: ['generator', 'power', 'energy', 'crank', 'dynamo', 'charge', 'electricity'],
      science: 'A DC motor works in reverse too — when you spin the shaft manually, it acts as a generator, converting mechanical energy into electrical energy through electromagnetic induction (Faraday\'s Law).',
      difficulty: 'Easy',
      steps: [
        { title: 'Prepare the Motor-Generator', desc: 'A DC motor IS a generator. When you spin its shaft, it produces voltage. Take your 5V DC motor — this is your generator.' },
        { title: 'Build the Crank Handle', desc: 'Bend a piece of thick wire or use a small gear to create a handle that connects to the motor shaft. Hot-glue a bottle cap on top for a comfortable grip.' },
        { title: 'Mount on Base', desc: 'Glue the motor to a sturdy cardboard or wooden base so it stays steady while cranking.' },
        { title: 'Connect an LED', desc: 'Wire an LED (with a 220Ω resistor) to the motor leads. Spin the crank — the LED lights up! You\'re generating electricity!' },
        { title: 'Add a Capacitor (Optional)', desc: 'Wire a capacitor (100-1000µF) in parallel with the LED. It stores energy while you crank and keeps the LED lit briefly when you stop.' },
        { title: 'Experiment', desc: 'Try spinning faster/slower and observe brightness changes. Try connecting multiple LEDs. Calculate how much power you can generate!' }
      ],
      safetyNote: 'Use low-voltage LEDs only. The motor won\'t generate dangerous voltage from hand-cranking.'
    },
    {
      id: 'tensegrity',
      title: '🏗️ The Impossible Table — Tensegrity Structure',
      emoji: '🏗️',
      needs: ['string'],
      optional: ['container', 'magnet'],
      keywords: ['table', 'tensegrity', 'float', 'impossible', 'structure', 'suspend', 'string'],
      science: 'Tensegrity structures use a balance of continuous tension (strings) and isolated compression (rigid struts) to create structures where pieces appear to float — the tension network holds everything stable.',
      difficulty: 'Medium',
      steps: [
        { title: 'Cut the Platforms', desc: 'Cut two identical pieces of cardboard (about 12×12cm each) for the top and bottom platforms.' },
        { title: 'Prepare the Center Chain', desc: 'Cut 3 pieces of string/chain. One piece (about 8cm) will be the CENTER string connecting the inner edges of both platforms.' },
        { title: 'Attach Center String', desc: 'Poke a hole in the center of each platform edge. Thread the center string through and knot it. This is the ONLY rigid connection — it hangs under compression.' },
        { title: 'Add Tension Strings', desc: 'Attach 3 longer strings from the OUTER corners of the bottom platform UP to the opposite outer corners of the top platform. These provide tension.' },
        { title: 'Balance & Adjust', desc: 'Carefully adjust string lengths until the top platform floats level. The center string should be taut and vertical. The outer strings angle outward providing stability.' },
        { title: 'Amaze Everyone', desc: 'Place a small object on top. It looks like the table is floating! The secret is the center chain carries weight while outer strings prevent tipping.' }
      ],
      safetyNote: 'Use sharp tools carefully when cutting cardboard. Supervise younger builders with scissors.'
    },
    {
      id: 'solar_charger',
      title: '☀️ Sun Harvester — Solar USB Charger',
      emoji: '☀️',
      needs: ['solar'],
      optional: ['wire', 'capacitor', 'battery', 'switch'],
      keywords: ['solar', 'charge', 'sun', 'green', 'renewable', 'phone', 'usb'],
      science: 'Solar cells use the photovoltaic effect — photons from sunlight knock electrons free in semiconductor material, creating a flow of electricity that can charge devices.',
      difficulty: 'Medium',
      steps: [
        { title: 'Check Your Solar Panel', desc: 'Verify your solar panel outputs at least 5V (check label). If you have multiple smaller panels, you may need to wire them in series to reach 5V.' },
        { title: 'Build the Frame', desc: 'Mount the solar panel on a piece of cardboard angled at ~30° for optimal sun exposure. Use a folded cardboard triangle as a stand.' },
        { title: 'Add a Voltage Regulator', desc: 'If you have a voltage regulator module (like 7805), wire it after the solar panel to ensure a steady 5V output and protect your devices.' },
        { title: 'Wire the USB Port', desc: 'Connect the regulated 5V output to a USB-A female port (salvage from an old cable). Red wire to +5V, black to GND.' },
        { title: 'Optional: Add Storage', desc: 'Wire a rechargeable battery with a charge controller between the panel and USB output for power storage.' },
        { title: 'Test in Sunlight', desc: 'Place in direct sunlight and test with an LED first, then try charging a small device. Monitor that voltage stays at safe 5V.' }
      ],
      safetyNote: 'Never exceed 5V for USB charging. Always use a voltage regulator. Don\'t leave batteries charging unattended in direct heat.'
    },
    {
      id: 'night_light',
      title: '🌙 The Scrap Lantern — Automatic Night Light',
      emoji: '🌙',
      needs: ['led', 'sensor'],
      optional: ['resistor', 'battery', 'container', 'wire'],
      keywords: ['night', 'light', 'dark', 'auto', 'sensor', 'lamp', 'lantern', 'glow'],
      science: 'A Light Dependent Resistor (LDR) changes resistance based on light — high resistance in dark, low in bright light. Combined with a transistor, it automatically switches LEDs on when darkness falls.',
      difficulty: 'Easy',
      steps: [
        { title: 'Gather Electronics', desc: 'You need an LDR (photoresistor), an NPN transistor (like 2N2222), a 10kΩ resistor, a 220Ω resistor, LED, and a 9V battery.' },
        { title: 'Build the Light Sensor Circuit', desc: 'Connect the LDR and 10kΩ resistor as a voltage divider. The junction point goes to the transistor base. This controls the on/off switching.' },
        { title: 'Wire the LED', desc: 'Connect the LED with its 220Ω resistor to the transistor collector. The emitter goes to ground. When it\'s dark, the transistor turns on and lights the LED.' },
        { title: 'Build the Enclosure', desc: 'Poke the LED through a plastic bottle or jar. Mount the LDR on the outside where it can detect ambient light.' },
        { title: 'Connect Battery', desc: 'Wire the 9V battery to power the circuit. Cover your LDR with your hand — the LED should light up! Uncover it — it turns off!' },
        { title: 'Place & Enjoy', desc: 'Set your automatic night light in a hallway or bedroom. It turns on by itself when the room gets dark. Decorate the enclosure for a custom lamp look!' }
      ],
      safetyNote: 'Use only battery power (9V or less). Never connect to mains electricity. Replace batteries when they run low.'
    }
  ];

  // Parse user components into categories
  function parseComponents(input) {
    const lower = input.toLowerCase();
    const found = {};
    for (const [category, keywords] of Object.entries(COMPONENT_MAP)) {
      for (const kw of keywords) {
        if (lower.includes(kw)) {
          found[category] = true;
          break;
        }
      }
    }
    return found;
  }

  // Extract individual component strings
  function extractMaterials(input) {
    return input.split(/[,\n]/)
      .map(s => s.trim())
      .filter(s => s.length > 0);
  }

  // Check for impossible requests
  function checkReality(request) {
    if (!request) return null;
    const lower = request.toLowerCase();
    for (const [keyword, data] of Object.entries(IMPOSSIBLE_KEYWORDS)) {
      if (lower.includes(keyword)) {
        return { keyword, ...data };
      }
    }
    return null;
  }

  // Score projects against available components and request
  function scoreProject(project, componentMap, request) {
    let score = 0;
    // Required components match
    const needsMet = project.needs.filter(n => componentMap[n]);
    score += (needsMet.length / project.needs.length) * 50;
    // Optional component bonus
    const optMet = (project.optional || []).filter(o => componentMap[o]);
    score += optMet.length * 5;
    // Keyword match with request
    if (request) {
      const lower = request.toLowerCase();
      for (const kw of project.keywords) {
        if (lower.includes(kw)) score += 20;
      }
    }
    // Penalty for missing required components
    const missing = project.needs.filter(n => !componentMap[n]);
    score -= missing.length * 15;
    return { project, score, needsMet, missing };
  }

  // Main generation function
  function generate(componentsText, requestText) {
    return new Promise((resolve) => {
      // Simulate processing delay
      setTimeout(() => {
        const componentMap = parseComponents(componentsText);
        const materials = extractMaterials(componentsText);
        const reality = checkReality(requestText);

        // Score all projects
        let scored = PROJECTS.map(p => scoreProject(p, componentMap, reality ? reality.alt : requestText));
        scored.sort((a, b) => b.score - a.score);

        // If reality check triggered, find the best alternative project
        if (reality) {
          // Boost projects matching the alternative keywords
          const altLower = reality.alt.toLowerCase();
          scored = PROJECTS.map(p => {
            const s = scoreProject(p, componentMap, altLower);
            for (const kw of p.keywords) {
              if (altLower.includes(kw)) s.score += 30;
            }
            return s;
          });
          scored.sort((a, b) => b.score - a.score);
        }

        const best = scored[0];
        const additionalItems = [];
        // Check for missing components and suggest household alternatives
        for (const m of best.missing) {
          const suggestions = {
            motor: 'a small DC motor (salvage from an old toy or CD drive)',
            magnet: 'neodymium magnets (find in old hard drives or speakers)',
            led: 'LEDs (salvage from old electronics or buy a cheap pack)',
            wire: 'copper wire or any thin insulated wire',
            battery: 'a 9V battery or USB power bank',
            speaker: 'a small speaker (from old headphones or toys)',
            resistor: 'resistors (from old circuit boards)',
            container: 'a plastic bottle or cardboard box',
            sensor: 'an LDR sensor (from old garden lights)',
            string: 'string, thread, or fishing line',
            nail: 'an iron nail or screw',
            solar: 'a small solar panel (from a garden light or calculator)'
          };
          if (suggestions[m]) additionalItems.push(suggestions[m]);
        }

        resolve({
          project: best.project,
          reality: reality,
          materials: materials,
          additionalItems: additionalItems,
          score: best.score
        });
      }, 1500 + Math.random() * 1000);
    });
  }

  return { generate, parseComponents, checkReality };
})();
