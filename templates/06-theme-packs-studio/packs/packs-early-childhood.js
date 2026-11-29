/* Category 1: Early Childhood & Elementary Theme Packs (6 Packs) */
window.SOVEREIGN_THEME_PACKS.push(
  {
    id: 'ocean-sanctuary',
    category: 'early-childhood',
    emoji: '🌊',
    title: 'Living Ocean Sanctuary: Reef, Kelp & Blue Sea',
    ageRange: 'Ages 1.5–8 (JK–3)',
    summary: 'Calm watercolor marine sanctuary: spot Ollie the Octopus, Toby the Sea Turtle, and Luna the singing Humpback Whale!',
    palette: ['#bae6fd', '#7dd3fc', '#0369a1'],
    scenes: [
      {
        id: 'ocean-reef',
        tabLabel: '🪸 Sunlit Reef',
        title: 'Ollie’s Sunlit Coral Reef',
        palette: ['#bae6fd', '#67e8f9', '#fde68a'],
        targets: [
          { id: 'octopus', icon: '🐙', label: 'Ollie the Octopus', cx: 30, cy: 64, hint: 'Look for warm coral-orange curly arms peeking from the purple coral arch!', fact: 'Octopuses have 3 hearts, blue blood, and can change both color and skin texture in a heartbeat!' },
          { id: 'parrotfish', icon: '🐠', label: 'Rainbow Parrotfish', cx: 75, cy: 75, hint: 'Spot the pastel rainbow fish smiling near the golden sandy floor!', fact: 'Parrotfish nibble algae off coral and create over 600 pounds of clean white beach sand every year!' },
          { id: 'manta', icon: '🪁', label: 'Gliding Manta Ray', cx: 72, cy: 33, hint: 'Look up high in the sunlit rays for graceful kite-like wings!', fact: 'Manta rays glide smoothly through sunlit water like underwater birds with 20-foot wingspans.' },
        ],
      },
      {
        id: 'ocean-kelp',
        tabLabel: '🌿 Giant Kelp',
        title: 'Toby’s Giant Kelp Treehouse',
        palette: ['#a7f3d0', '#34d399', '#065f46'],
        targets: [
          { id: 'turtle', icon: '🐢', label: 'Toby the Sea Turtle', cx: 37, cy: 52, hint: 'Find the calm smiling green sea turtle gliding through the sunbeams!', fact: 'Sea turtles can navigate thousands of miles across open ocean using Earth’s magnetic field!' },
          { id: 'seal', icon: '🦭', label: 'Playful Harbor Seal', cx: 72, cy: 73, hint: 'Spot the whiskered smiling harbor seal twirling near the mossy stones!', fact: 'Harbor seals use sensitive whiskers to feel tiny water ripples from swimming fish.' },
          { id: 'shoal', icon: '🐟', label: 'Shimmering Silver Fish', cx: 77, cy: 34, hint: 'Look up on the right near the kelp canopy for shimmering silver fish!', fact: 'Swimming together in a swirling school keeps little fish safe and helps them glide faster.' },
        ],
      },
      {
        id: 'ocean-blue',
        tabLabel: '🐋 Open Blue',
        title: 'Luna’s Open Blue Sound Highway',
        palette: ['#38bdf8', '#0284c7', '#0c4a6e'],
        targets: [
          { id: 'whale', icon: '🐋', label: 'Luna the Humpback Whale', cx: 33, cy: 56, hint: 'Spot the gentle singing whale with scalloped white flippers and golden song ripples!', fact: 'Humpback whale songs travel hundreds of miles underwater across entire ocean basins!' },
          { id: 'dolphin', icon: '🐬', label: 'Spinner Dolphins', cx: 80, cy: 67, hint: 'Look on the right side for two smiling dolphins gliding side-by-side!', fact: 'Dolphins give each other unique signature whistles — just like underwater names!' },
        ],
      },
    ],
    powers: [
      { id: 'octopus-camo', icon: '🐙', name: 'Octopus Color-Shift Camouflage', fact: 'Specialized pigment cells let octopuses match coral patterns in less than a second!' },
      { id: 'kelp-wave-shield', icon: '🌿', name: 'Giant Kelp Wave Shield', fact: 'Tall swaying kelp forests absorb ocean wave energy, creating calm nurseries for baby sea life.' },
      { id: 'whale-song-sonar', icon: '🐋', name: 'Humpback Song Highway', fact: 'Sound travels 4 times faster in ocean water than in air, letting whale families sing across miles.' },
      { id: 'turtle-compass', icon: '🐢', name: 'Sea Turtle Magnetic Compass', fact: 'Green sea turtles remember the exact magnetic signature of the beach where they hatched.' },
    ],
    challenge: {
      question: 'Which ocean friend creates hundreds of pounds of clean white beach sand every year?',
      options: [
        { label: '🐠 Rainbow Parrotfish', reply: 'Yes! Parrotfish crunch algae off dead coral with beak-like teeth and turn it into soft white beach sand!' },
        { label: '🐋 Humpback Whale', reply: 'Great guess! Whales sing underwater lullabies and feed tiny krill, while Parrotfish make beach sand!' },
      ],
    },
    story: {
      title: 'The Sunlit Reef to Open Blue',
      chapters: [
        { heading: 'Hello, Ollie the Octopus', text: '{CREW} peered softly through the submarine porthole. Eight coral-orange arms waved hello from a cozy purple coral arch.' },
        { heading: 'Swaying Through Giant Kelp', text: 'Sunlight danced like golden ribbons through tall green kelp blades while Toby the Sea Turtle glided past with a calm smile.' },
        { heading: 'Luna’s Ocean Lullaby', text: 'Out in the peaceful open blue, Luna the Humpback Whale sang a slow, resonant song that echoed gently all the way home.' },
      ],
    },
    printable: {
      shortTitle: 'Ocean Field Log',
      title: 'Living Ocean Sanctuary — Marine Explorer & Tidepool Log',
      instructions: 'Bring this to an aquarium, beach, or bathtub science lab! Check off each marine discovery with {CREW}.',
      tiles: [
        { icon: '🐙', label: '8-Armed Octopus' }, { icon: '🐢', label: 'Gliding Sea Turtle' }, { icon: '🐋', label: 'Singing Whale' },
        { icon: '🐠', label: 'Rainbow Reef Fish' }, { icon: '🌿', label: 'Swaying Kelp Forest' }, { icon: '🦭', label: 'Whiskered Seal' },
        { icon: '🪁', label: 'Manta Ray Wings' }, { icon: '🐚', label: 'Spiral Seashell' }, { icon: '⭐', label: 'Ocean Steward Stamp' },
      ],
      prompt: 'Draw your favorite sea creature in its habitat and write one way families can help keep oceans clean:',
    },
  },

  {
    id: 'great-lakes-naturalists',
    category: 'early-childhood',
    emoji: '🚂',
    title: 'Great Lakes & Chicago Backyard Naturalists',
    ageRange: 'Ages 1.5–8 (JK–3)',
    summary: 'Explore Lake Michigan dunes, Lincoln Park butterflies, prairie grasshoppers, Snowy Owls, and Monarch migration.',
    palette: ['#cbe8f6', '#b8dfc2', '#e8d4a2'],
    scenes: [
      {
        id: 'lakefront-dunes',
        tabLabel: '🏖️ Lakefront Dunes',
        title: 'Lake Michigan Sunlit Dunes',
        palette: ['#bfe4f7', '#89c4e1', '#e8d39e'],
        scenery: [
          { icon: '☀️', x: 84, y: 16, size: 52, opacity: 0.75 },
          { icon: '🌊', x: 24, y: 60, size: 44, opacity: 0.45 },
          { icon: '🌾', x: 78, y: 78, size: 48, opacity: 0.5 },
        ],
        targets: [
          { id: 'snowy-owl', icon: '🦉', label: 'Snowy Owl', cx: 24, cy: 30, hint: 'Look up on the left for a white winter owl visiting Lake Michigan!', fact: 'Snowy Owls fly south from the Arctic to rest near Lake Michigan beaches in winter.' },
          { id: 'monarch', icon: '🦋', label: 'Monarch Butterfly', cx: 56, cy: 36, hint: 'Spot the bright orange butterfly gliding near the center sky!', fact: 'Monarch butterflies fly up to 3,000 miles from Chicago parks all the way to Mexico!' },
          { id: 'painted-turtle', icon: '🐢', label: 'Painted Turtle', cx: 74, cy: 76, hint: 'Look down on the sandy right shore for a sun-loving pond turtle!', fact: 'Painted turtles love basking on warm driftwood logs in Lincoln Park ponds.' },
        ],
      },
      {
        id: 'conservatory-prairie',
        tabLabel: '🌿 Prairie & Conservatory',
        title: 'Lincoln Park Prairie & Butterfly Haven',
        palette: ['#d4f0dc', '#9fd1a8', '#c8b88a'],
        scenery: [
          { icon: '🌻', x: 16, y: 74, size: 54, opacity: 0.6 },
          { icon: '🌳', x: 86, y: 34, size: 58, opacity: 0.5 },
        ],
        targets: [
          { id: 'grasshopper', icon: '🦗', label: 'Prairie Grasshopper', cx: 30, cy: 72, hint: 'Look near the tall golden prairie grass on the lower left!', fact: 'Prairie grasshoppers can leap 20 times their own body length!' },
          { id: 'robin', icon: '🐦', label: 'Lakefront Robin', cx: 66, cy: 28, hint: 'Check the upper right branches for a cheerful spring songbird!', fact: 'Robins listen closely with their tilted heads to spot earthworms in damp soil.' },
          { id: 'fern', icon: '🌿', label: 'Conservatory Fern', cx: 52, cy: 66, hint: 'Look right in the middle for a curly green fern frond!', fact: 'Ferns are ancient plants that grew alongside dinosaurs millions of years ago.' },
        ],
      },
    ],
    powers: [
      { id: 'monarch-compass', icon: '🦋', name: 'Monarch Sun Compass', fact: 'Monarchs use the position of the sun and tiny magnetic sensors in their antennae to navigate south!' },
      { id: 'owl-silent-wings', icon: '🦉', name: 'Snowy Owl Silent Flight', fact: 'Soft fringed feathers break up air turbulence so owls glide almost completely silently.' },
      { id: 'prairie-roots', icon: '🌾', name: 'Deep Prairie Roots', fact: 'Tallgrass prairie plants send roots 10 feet underground to hold rainwater and survive winter.' },
      { id: 'dune-wind-ripple', icon: '🏖️', name: 'Lakefront Dune Shaper', fact: 'Lake Michigan winds sculpt singing sand dunes that shift gently every season.' },
    ],
    challenge: {
      question: 'Which Chicago backyard explorer travels the farthest every year?',
      options: [
        { label: '🦋 Monarch Butterfly', reply: 'Yes! Monarchs migrate up to 3,000 miles each autumn — an incredible tiny-wing journey!' },
        { label: '🐢 Painted Turtle', reply: 'Great guess! Painted turtles stay cozy right in their local pond mud all winter, while Monarchs fly 3,000 miles!' },
      ],
    },
    story: {
      title: 'The Lakefront Explorer Walk',
      chapters: [
        { heading: 'Morning by the Blue Lake', text: '{CREW} zipped up their explorer jackets and stepped onto the warm Lake Michigan trail. A cool breeze carried the scent of pine needles and freshwater waves.' },
        { heading: 'Wings Over the Conservatory', text: 'Near the sunlit milkweed patch, a bright orange Monarch paused on a purple flower. "{P1}, look at the stained-glass pattern on its wings!"' },
        { heading: 'Treasures in the Field Notebook', text: 'Before heading home, {CREW} sketched a fern leaf, counted three painted turtles on a log, and gave a quiet wave to the lakefront sky.' },
      ],
    },
    printable: {
      shortTitle: 'Scavenger Bingo',
      title: 'Great Lakes & Backyard Naturalist Scavenger Bingo',
      instructions: 'Bring this sheet on your next park or lakefront walk! Cross off 3 in a row (or all 9!) as {CREW} spots each nature clue.',
      tiles: [
        { icon: '🦋', label: 'Orange Butterfly' }, { icon: '🐿️', label: 'Busy Squirrel' }, { icon: '🍂', label: 'Heart-Shaped Leaf' },
        { icon: '🦆', label: 'Water Bird' }, { icon: '⭐', label: 'FREE WONDER SPOT' }, { icon: '🪨', label: 'Smooth Lake Stone' },
        { icon: '🌻', label: 'Yellow Flower' }, { icon: '☁️', label: 'Animal-Shaped Cloud' }, { icon: '🌲', label: 'Pinecone or Acorn' },
      ],
      prompt: 'Draw the coolest leaf, bird, or lake stone you discovered today and write one question you wonder about it:',
    },
  },

  {
    id: 'cosmic-explorers',
    category: 'early-childhood',
    emoji: '🚀',
    title: 'Cosmic Explorers: Solar System & Rovers',
    ageRange: 'Ages 2–8 (JK–3)',
    summary: 'Swap Creature Powers for Spacecraft & Planet Powers: Mars Rover drills, Saturn Ring gliders, and Moon low-gravity hops!',
    palette: ['#182442', '#283d6b', '#4b3f72'],
    scenes: [
      {
        id: 'mars-crater',
        tabLabel: '🔴 Mars Rover Base',
        title: 'Jezero Crater on Mars',
        palette: ['#241e38', '#8a3e2c', '#c96f45'],
        scenery: [
          { icon: '✨', x: 20, y: 18, size: 36, opacity: 0.7 },
          { icon: '🪐', x: 82, y: 20, size: 48, opacity: 0.65 },
        ],
        targets: [
          { id: 'rover', icon: '🤖', label: 'Mars Rover', cx: 34, cy: 70, hint: 'Spot the six-wheeled science robot rolling across the red dust on the left!', fact: 'NASA rovers carry mini laser labs to study ancient Martian river rocks!' },
          { id: 'mars-heli', icon: '🚁', label: 'Ingenuity Scout Helicopter', cx: 68, cy: 34, hint: 'Look up in the pink Martian sky on the right for a tiny twin-blade flyer!', fact: 'Ingenuity was the first aircraft ever to fly on another planet!' },
          { id: 'meteorite', icon: '☄️', label: 'Shiny Space Rock', cx: 76, cy: 76, hint: 'Check near the lower right crater rim for a glowing meteorite!', fact: 'Meteorites help scientists learn how planets formed 4.5 billion years ago.' },
        ],
      },
      {
        id: 'saturn-rings',
        tabLabel: '🪐 Saturn & Voyager',
        title: 'Saturn’s Icy Ring Highway',
        palette: ['#101935', '#243463', '#3b4a7a'],
        scenery: [
          { icon: '🌟', x: 14, y: 22, size: 32, opacity: 0.8 },
          { icon: '🌌', x: 88, y: 74, size: 46, opacity: 0.5 },
        ],
        targets: [
          { id: 'saturn', icon: '🪐', label: 'Ringed Saturn', cx: 48, cy: 48, hint: 'Find the giant golden planet with sparkling ice rings right in the center!', fact: 'Saturn’s rings are made of billions of tumbling ice chunks and snowballs.' },
          { id: 'voyager', icon: '🛰️', label: 'Voyager Space Probe', cx: 22, cy: 30, hint: 'Look up on the left for a golden-dish explorer waving from deep space!', fact: 'Voyager 1 carries a Golden Record of Earth’s music and greetings into interstellar space.' },
          { id: 'moon-hop', icon: '🌕', label: 'Icy Moon Enceladus', cx: 78, cy: 66, hint: 'Look to the lower right for a bright icy moon with water geysers!', fact: 'Enceladus sprays sparkling fountains of ocean ice into space!' },
        ],
      },
    ],
    powers: [
      { id: 'mars-drill', icon: '🤖', name: 'Mars Rover Core Drill', fact: 'Drills tiny chalk-sized rock cores and seals them in clean titanium tubes for scientists.' },
      { id: 'saturn-glider', icon: '🪐', name: 'Saturn Ring Glider', fact: 'Surfs safely above Saturn’s shimmering ice-crystal rings with zero friction.' },
      { id: 'moon-bounce', icon: '🌕', name: 'Moon Low-Gravity Hop', fact: 'Because the Moon has 1/6th of Earth’s gravity, a gentle jump lifts you six times higher!' },
      { id: 'voyager-ping', icon: '🛰️', name: 'Voyager Deep-Space Ping', fact: 'Sends radio whispers across billions of miles at the speed of light.' },
    ],
    challenge: {
      question: 'Which planet has rings made of billions of sparkling ice chunks?',
      options: [
        { label: '🪐 Saturn', reply: 'Spot on! Saturn’s dazzling rings stretch over 175,000 miles wide yet are thinner than a football field!' },
        { label: '🔴 Mars', reply: 'Close! Mars has two tiny potato-shaped moons, while Saturn wears the giant icy rings!' },
      ],
    },
    story: {
      title: 'Blastoff to the Ring Highway',
      chapters: [
        { heading: '3, 2, 1 — Gentle Liftoff!', text: '{CREW} buckled into their cozy cardboard-and-starlight rocket. With a soft whoosh, Earth curved below like a bright blue marble.' },
        { heading: 'Hello, Red Planet Rover', text: 'Over Mars, {CREW} waved at the six-wheeled rover scooping rusty-orange pebbles. Beep-boop! The rover flashed its friendly camera eyes.' },
        { heading: 'Starlight Lullaby Home', text: 'After gliding past Saturn’s icy rings, {CREW} steered gently back toward Earth’s glowing blue atmosphere just in time for cocoa.' },
      ],
    },
    printable: {
      shortTitle: 'Mission Patches',
      title: 'Cosmic Explorers — Mission Patches & Planet Fact Passport',
      instructions: 'Color each Mission Patch after {CREW} completes a space activity, then cut them out or tape them in your field notebook!',
      tiles: [
        { icon: '🚀', label: 'Liftoff Captain' }, { icon: '🌕', label: 'Moon Hopper' }, { icon: '🔴', label: 'Mars Rover Driver' },
        { icon: '🪐', label: 'Ring Surfer' }, { icon: '🛰️', label: 'Voyager Listener' }, { icon: '☄️', label: 'Comet Spotter' },
        { icon: '🌍', label: 'Earth Protector' }, { icon: '🔭', label: 'Stargazer' }, { icon: '⭐', label: 'Solar System Pro' },
      ],
      prompt: 'Design your own spacecraft below! Where does it fly, and what friendly robot helper rides along?',
    },
  },

  {
    id: 'prehistoric-time-travelers',
    category: 'early-childhood',
    emoji: '🦕',
    title: 'Prehistoric Time-Travelers (Dino & Ice Age)',
    ageRange: 'Ages 2–8 (JK–3)',
    summary: 'Travel through Jurassic fern valleys, Cretaceous dino seas, and Ice Age tundras with fossil-dig I Spy and science matchups!',
    palette: ['#d8ecc7', '#9ec98f', '#c9a978'],
    scenes: [
      {
        id: 'jurassic-valley',
        tabLabel: '🦕 Jurassic Valley',
        title: 'Sunlit Jurassic Fern Valley',
        palette: ['#d2eff5', '#95c78e', '#c9a675'],
        scenery: [
          { icon: '🌋', x: 82, y: 24, size: 54, opacity: 0.55 },
          { icon: '🌴', x: 16, y: 40, size: 52, opacity: 0.6 },
        ],
        targets: [
          { id: 'brachio', icon: '🦕', label: 'Brachiosaurus', cx: 34, cy: 48, hint: 'Spot the gentle long-necked plant eater reaching for high treetops!', fact: 'Brachiosaurus could nibble leaves over 40 feet off the ground — taller than a 4-story building!' },
          { id: 'trex', icon: '🦖', label: 'Friendly T-Rex Footprint', cx: 70, cy: 70, hint: 'Look near the lower right fern trail for a giant Cretaceous dino!', fact: 'T-Rex had the sharpest sense of smell and super-keen binocular vision.' },
          { id: 'amber-egg', icon: '🥚', label: 'Cozy Dino Nest', cx: 24, cy: 78, hint: 'Look gently in the warm mossy nest at the bottom left!', fact: 'Many dinosaurs carefully guarded their round nests just like modern birds!' },
        ],
      },
      {
        id: 'ice-age-tundra',
        tabLabel: '🦣 Ice Age Meadow',
        title: 'Sparkling Ice Age Meadow',
        palette: ['#d9ecfa', '#b7d4eb', '#e8eff5'],
        scenery: [
          { icon: '🏔️', x: 50, y: 26, size: 62, opacity: 0.5 },
          { icon: '❄️', x: 84, y: 18, size: 38, opacity: 0.7 },
        ],
        targets: [
          { id: 'mammoth', icon: '🦣', label: 'Woolly Mammoth', cx: 36, cy: 62, hint: 'Find the shaggy furry giant with curving tusks on the left!', fact: 'Woolly Mammoths had tiny ears and thick wool coats to stay toasty in Ice Age snow.' },
          { id: 'ammonite', icon: '🐚', label: 'Spiral Fossil Shell', cx: 74, cy: 76, hint: 'Spot the curly golden fossil peeking from the lower right stones!', fact: 'Ammonites were ancient ocean cousins of octopuses with spiral shells.' },
          { id: 'owl-ice', icon: '🦉', label: 'Ice Age Owl', cx: 72, cy: 28, hint: 'Look up high on the right snowy ridge!', fact: 'Ancient owls soared over Ice Age glaciers just as Snowy Owls do today.' },
        ],
      },
    ],
    powers: [
      { id: 'brachio-reach', icon: '🦕', name: 'Treetop Neck Reach', fact: 'Long necks let sauropods graze entire tree canopies without moving their giant feet.' },
      { id: 'mammoth-coat', icon: '🦣', name: 'Woolly Mammoth Winter Coat', fact: 'Two layers of wool plus cozy blubber kept mammoths warm in sub-zero snowstorms.' },
      { id: 'fossil-brush', icon: '🖌️', name: 'Paleontologist Soft Brush', fact: 'Real fossil hunters use gentle paintbrushes so delicate ancient bones stay whole.' },
      { id: 'ammonite-jet', icon: '🐚', name: 'Ammonite Jet Swim', fact: 'Ancient spiral ammonites squirted tiny water jets to glide backward through prehistoric seas.' },
    ],
    challenge: {
      question: 'Who Would Win the Warm-Winter-Coat Science Award?',
      options: [
        { label: '🦣 Woolly Mammoth', reply: 'Winner! Woolly Mammoths had hair up to 3 feet long to stay cozy in Ice Age blizzards!' },
        { label: '🦕 Brachiosaurus', reply: 'Fun guess! Brachiosaurus loved warm sunny Jurassic forests, while Woolly Mammoths ruled the snowy Ice Age!' },
      ],
    },
    story: {
      title: 'Footprints Through Time',
      chapters: [
        { heading: 'The Time-Compass Clicks', text: '{CREW} spun their brass Time-Compass and stepped softly into a warm fern valley filled with rustling leaves.' },
        { heading: 'Gentle Giants at Lunch', text: 'A tall Brachiosaurus munched treetop needles and gave a low, musical hum that sounded like a cello.' },
        { heading: 'Snowflakes & Shaggy Tusks', text: 'One more spin brought {CREW} to a sparkling Ice Age meadow where a baby Woolly Mammoth shook snow off its fuzzy trunk.' },
      ],
    },
    printable: {
      shortTitle: 'Fossil Field Log',
      title: 'Prehistoric Time-Travelers — Fossil Dig & Dino Size Log',
      instructions: 'Use a measuring tape at home or outside! Check off each fossil discovery and compare dino sizes with {CREW}.',
      tiles: [
        { icon: '🦕', label: '40 ft Tall (Brachio)' }, { icon: '🦖', label: '3-Toed Footprint' }, { icon: '🐚', label: 'Spiral Ammonite' },
        { icon: '🦣', label: 'Curved Mammoth Tusk' }, { icon: '🌿', label: 'Ancient Fern Leaf' }, { icon: '🥚', label: 'Dino Nest Egg' },
        { icon: '🖌️', label: 'Gentle Brush Tool' }, { icon: '🔍', label: 'Magnifying Glass' }, { icon: '⭐', label: 'Junior Paleontologist' },
      ],
      prompt: 'Invent a brand-new friendly dinosaur! What does it eat, and what special Creature Power does it have?',
    },
  },

  {
    id: 'mini-engineers',
    category: 'early-childhood',
    emoji: '🏗️',
    title: 'Mini Engineers & Simple Machines',
    ageRange: 'Ages 3–8 (JK–3)',
    summary: 'Combine levers, pulleys, arches, wind turbines, and paper gliders to help animal friends cross rivers and light lighthouses!',
    palette: ['#e4eef7', '#d8e3dc', '#e5d4b3'],
    scenes: [
      {
        id: 'river-bridge',
        tabLabel: '🌉 Bridge & Pulley Lab',
        title: 'Willow River Bridge Workshop',
        palette: ['#d2eaf7', '#a8d5e5', '#c5b492'],
        scenery: [
          { icon: '🌊', x: 50, y: 82, size: 50, opacity: 0.55 },
          { icon: '☁️', x: 22, y: 18, size: 46, opacity: 0.7 },
        ],
        targets: [
          { id: 'arch-bridge', icon: '🌉', label: 'Strong Arch Bridge', cx: 50, cy: 56, hint: 'Look right across the center of the river for a curved bridge!', fact: 'Arches push weight outward into the riverbanks, making bridges super strong!' },
          { id: 'pulley-crane', icon: '🏗️', label: 'Pulley Lifting Crane', cx: 22, cy: 40, hint: 'Spot the tall lifting machine on the left bank!', fact: 'A pulley wheel changes the direction of your pull so heavy baskets feel lighter!' },
          { id: 'wind-turbine', icon: '🌬️', label: 'Clean Wind Spinner', cx: 80, cy: 32, hint: 'Look up on the breezy right hill for spinning clean-energy blades!', fact: 'Wind turbines turn moving air into clean electricity for cozy homes and lighthouses.' },
        ],
      },
    ],
    powers: [
      { id: 'arch-keystone', icon: '🌉', name: 'Arch Keystone Power', fact: 'The center stone of an arch locks every other block together under gentle pressure!' },
      { id: 'lever-fulcrum', icon: '⚖️', name: 'Lever & Fulcrum Lift', fact: 'Moving the balance point closer to a heavy rock lets even a little explorer lift it!' },
      { id: 'pulley-hoist', icon: '🏗️', name: 'Treehouse Pulley Hoist', fact: 'Two pulley wheels working together cut your lifting effort in half.' },
      { id: 'paper-glider', icon: '✈️', name: 'Aerodynamic Wing Fold', fact: 'Curved wings help air move smoothly so paper gliders soar farther.' },
    ],
    challenge: {
      question: 'Which simple machine helps you lift a snack bucket up to a treehouse?',
      options: [
        { label: '🏗️ Pulley Wheel & Rope', reply: 'Yes! Pull down on the rope and the pulley lifts the bucket smoothly upward!' },
        { label: '📐 Triangle Wedge', reply: 'Good thinking! Wedges split wood or hold doors open, while a pulley wheel lifts buckets upward!' },
      ],
    },
    story: {
      title: 'The Bridge for Barnaby Bear',
      chapters: [
        { heading: 'A Puzzle at Willow Creek', text: 'Barnaby Bear wanted to share blueberry muffins across the creek, but the stepping stones were slippery. {CREW} opened their wooden toolbox!' },
        { heading: 'Testing the Arch', text: 'First they tried flat sticks — wiggle, wobble! Then {CREW} curved the blocks into a strong arch. It held a whole basket of muffins!' },
      ],
    },
    printable: {
      shortTitle: 'Blueprint Cards',
      title: 'Mini Engineers — Hands-On Build Challenge Cards',
      instructions: 'Grab blocks, cardboard tubes, tape, or paper! Check off each engineering mission {CREW} builds and tests.',
      tiles: [
        { icon: '🌉', label: 'Paper Bridge (Holds 10 Coins)' }, { icon: '✈️', label: 'Glider That Flies 10 Feet' }, { icon: '🏗️', label: 'String & Cup Pulley' },
        { icon: '🗼', label: 'Tallest Block Tower' }, { icon: '⛵', label: 'Foil Boat That Floats' }, { icon: '⚖️', label: 'Ruler Seesaw Lever' },
        { icon: '🌀', label: 'Paper Pinwheel' }, { icon: '🏠', label: 'Cozy Animal Shelter' }, { icon: '⭐', label: 'Master Builder Stamp' },
      ],
      prompt: 'Sketch your favorite invention blueprint below and label its moving parts:',
    },
  },

  {
    id: 'world-rhythms',
    category: 'early-childhood',
    emoji: '🎵',
    title: 'World Rhythms & Instrument Safari',
    ageRange: 'Ages 1.5–8 (JK–3)',
    summary: 'Explore West African djembe, Japanese taiko, Andean panpipes, Celtic harp, Chicago jazz brass, and Caribbean steelpan!',
    palette: ['#fcebd5', '#f3d1b0', '#d8a48f'],
    scenes: [
      {
        id: 'global-bandstand',
        tabLabel: '🎶 World Bandstand',
        title: 'Sunlit World Music Courtyard',
        palette: ['#fce9cc', '#f0c79e', '#d9a47b'],
        scenery: [
          { icon: '🎶', x: 50, y: 18, size: 46, opacity: 0.45 },
          { icon: '🏮', x: 84, y: 22, size: 42, opacity: 0.55 },
        ],
        targets: [
          { id: 'djembe', icon: '🥁', label: 'West African Djembe', cx: 26, cy: 66, hint: 'Spot the warm hand-carved goblet drum on the left!', fact: 'A djembe makes three main voices — bass, tone, and slap — depending on where your hand taps!' },
          { id: 'brass', icon: '🎺', label: 'Chicago Jazz Trumpet', cx: 52, cy: 48, hint: 'Look right in the center for a shiny golden horn!', fact: 'Chicago helped shape jazz and blues music heard all around the world!' },
          { id: 'harp', icon: '🎻', label: 'Stringed Folk Fiddle', cx: 76, cy: 64, hint: 'Find the singing wooden strings on the right!', fact: 'Longer strings vibrate slowly for low notes; shorter strings vibrate fast for high notes!' },
        ],
      },
    ],
    powers: [
      { id: 'djembe-pulse', icon: '🥁', name: 'Djembe Heartbeat Pulse', tone: 0, fact: 'Steady drumbeats help whole communities dance, march, and tell stories together.' },
      { id: 'panpipe-breath', icon: '🎋', name: 'Andean Panpipe Breeze', tone: 4, fact: 'Short bamboo tubes sing high bright notes while long tubes sing warm deep notes.' },
      { id: 'steelpan-shimmer', icon: '🏝️', name: 'Caribbean Steelpan Shimmer', tone: 6, fact: 'Musicians in Trinidad invented steelpans by tuning recycled steel drums with hammers!' },
      { id: 'jazz-improv', icon: '🎺', name: 'Chicago Jazz Improv Spark', tone: 3, fact: 'Jazz players listen closely to each other and invent brand-new melodies right on the spot!' },
    ],
    challenge: {
      question: 'Which bamboo panpipe tube makes the HIGHEST sound?',
      options: [
        { label: '🎋 The Shortest Tube', reply: 'Yes! Short columns of air vibrate faster, making higher, brighter musical pitches!' },
        { label: '🎋 The Longest Tube', reply: 'Good guess! The longest tube makes the deepest, lowest note — the shortest tube makes the highest!' },
      ],
    },
    story: {
      title: 'The Rhythm Passport Concert',
      chapters: [
        { heading: 'Every Place Has a Beat', text: '{CREW} tapped their knees: boom-tap, boom-tap! From West African courtyards to Chicago street corners, music connects neighbors.' },
        { heading: 'Play the Instrument Pads Below!', text: 'Try tapping the 6 playable World Instrument Pads right below this story to compose a brand-new family song!' },
      ],
    },
    printable: {
      shortTitle: 'Rhythm Clap Cards',
      title: 'World Rhythms — Kitchen Band & Clap Pattern Cards',
      instructions: 'Use wooden spoons, pots, or clapping hands to play each rhythm pattern with {CREW}!',
      tiles: [
        { icon: '👏', label: 'CLAP - CLAP - REST' }, { icon: '🥁', label: 'BOOM - TAP - BOOM' }, { icon: '🪇', label: 'Rice-in-Jar Shaker' },
        { icon: '🐢', label: 'Slow Turtle Tempo' }, { icon: '🐇', label: 'Fast Rabbit Tempo' }, { icon: '🤫', label: 'Whisper Quiet (Piano)' },
        { icon: '🎺', label: 'Big Parade (Forte)' }, { icon: '🌙', label: 'Soft Lullaby Hum' }, { icon: '⭐', label: 'Family Band Encore!' },
      ],
      prompt: 'Draw a homemade instrument you can build from a cardboard box, rubber bands, or paper towel tube:',
    },
  }
);
