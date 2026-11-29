/* Category 3: Family & Everyday Rhythm Packs (2 Packs) */
window.SOVEREIGN_THEME_PACKS.push(
  {
    id: 'road-trip-flight-explorer',
    category: 'family-rhythm',
    emoji: '✈️',
    title: 'Road Trip & Flight Explorer Pack',
    ageRange: 'Ages 1.5–9 (100% Offline Travel)',
    summary: 'Zero-Wi-Fi travel bundle: Airport & Highway I Spy, Cloud Spotter, quiet travel stories, and printable travel passport.',
    palette: ['#cce8fa', '#a5d4f2', '#d7d0c4'],
    scenes: [
      {
        id: 'airport-window',
        tabLabel: '✈️ Airport & Clouds',
        title: 'Window Seat Above the Clouds',
        palette: ['#9fd3f5', '#cce8fa', '#eef6fc'],
        scenery: [
          { icon: '☀️', x: 84, y: 18, size: 48, opacity: 0.75 },
          { icon: '☁️', x: 20, y: 74, size: 58, opacity: 0.7 },
        ],
        targets: [
          { id: 'cumulus', icon: '☁️', label: 'Fluffy Cumulus Cloud', cx: 34, cy: 36, hint: 'Spot the puffy cotton-ball fair-weather cloud on the upper left!', fact: 'Cumulus clouds look like giant cotton balls and usually mean a sunny day!' },
          { id: 'wing-jet', icon: '✈️', label: 'Silver Airplane Wing', cx: 58, cy: 58, hint: 'Look right out the center window at the soaring silver jet!', fact: 'Airplanes cruise around 35,000 feet high — smoother than a bumpy highway!' },
          { id: 'rainbow-arc', icon: '🌈', label: 'Cloud-Top Rainbow', cx: 78, cy: 30, hint: 'Look up on the right for sunlight shining through tiny cloud droplets!', fact: 'From an airplane, rainbows can sometimes look like a complete glowing circle!' },
        ],
      },
      {
        id: 'highway-scenic',
        tabLabel: '🚗 Highway Window',
        title: 'Scenic Family Road Trip',
        palette: ['#c8e6f7', '#b6d9a8', '#c7bfa8'],
        scenery: [
          { icon: '🌲', x: 16, y: 54, size: 48, opacity: 0.6 },
          { icon: '⛰️', x: 82, y: 36, size: 56, opacity: 0.5 },
        ],
        targets: [
          { id: 'freight-train', icon: '🚂', label: 'Rolling Freight Train', cx: 30, cy: 66, hint: 'Spot the long train rolling along the left tracks!', fact: 'Count how many colorful railcars pass by — some freight trains have over 100 cars!' },
          { id: 'red-barn', icon: '🚜', label: 'Countryside Tractor', cx: 68, cy: 68, hint: 'Look across the sunny green field on the right!', fact: 'Big farm tractors help harvest corn, apples, and pumpkins across the Midwest.' },
          { id: 'hawk', icon: '🦅', label: 'Soaring Highway Hawk', cx: 52, cy: 26, hint: 'Look up high in the center sky for a bird riding warm wind currents!', fact: 'Red-tailed hawks ride invisible warm air spirals called thermals without flapping!' },
        ],
      },
    ],
    powers: [
      { id: 'cloud-reader', icon: '☁️', name: 'Sky Cloud Spotter', fact: 'Cumulus = puffy cotton, Cirrus = wispy feathers, Stratus = cozy gray blanket.' },
      { id: 'map-compass', icon: '🧭', name: 'Offline Compass Navigator', fact: 'Follow North, South, East, and West as roads wind past rivers and towns.' },
      { id: 'quiet-headphones', icon: '🎧', name: 'Cozy Travel Story Mode', fact: 'Calm audio stories turn long flights and car rides into peaceful adventures.' },
      { id: 'window-bingo', icon: '🚗', name: 'Eagle-Eye Window Spotter', fact: 'Spotting bridges, silos, and funny clouds makes every mile fly by!' },
    ],
    challenge: {
      question: 'Which cloud type looks like puffy white cotton balls on a sunny travel day?',
      options: [
        { label: '☁️ Cumulus Clouds', reply: 'You got it! Cumulus means "heap" or "pile" — fluffy fair-weather sky pillows!' },
        { label: '🌫️ Stratus Fog', reply: 'Close! Stratus clouds are flat gray blankets, while Cumulus clouds are the puffy cotton balls!' },
      ],
    },
    story: {
      title: 'The Window-Seat Adventure',
      chapters: [
        { heading: 'Snacks Packed, Ready to Roll', text: '{CREW} tucked their field notebook into the seat pocket. No Wi-Fi needed — the best show was right outside the window!' },
        { heading: 'Shapes in the Sky', text: '"Look, {P1}! That cloud looks like a sleepy whale!" Across bridges, barns, and shimmering lakes, every mile brought a new surprise.' },
      ],
    },
    printable: {
      shortTitle: 'Travel Passport',
      title: 'Road Trip & Flight Explorer — Window-Seat Passport Bingo',
      instructions: 'Pack a crayon or pencil! Check off each travel sight {CREW} spots from the car or airplane window.',
      tiles: [
        { icon: '🌉', label: 'Big River Bridge' }, { icon: '🚂', label: 'Train Engine' }, { icon: '☁️', label: 'Animal-Shaped Cloud' },
        { icon: '🚜', label: 'Farm Tractor' }, { icon: '⭐', label: 'FREE SNACK STOP' }, { icon: '🌬️', label: 'Wind Turbine' },
        { icon: '🦅', label: 'Soaring Bird' }, { icon: '🚒', label: 'Emergency Truck' }, { icon: '🌅', label: 'Colorful Sky' },
      ],
      prompt: 'Stamp or draw the favorite place you visited on this trip and one memory you want to keep forever:',
    },
  },

  {
    id: 'calm-bedtime-seasons',
    category: 'family-rhythm',
    emoji: '🌙',
    title: 'Calm Bedtime & Seasons Sanctuary',
    ageRange: 'Ages 1–8 (Zero-Flash Sensory Safe)',
    summary: '4 peaceful seasonal wind-down worlds (Autumn Leaves, Winter Snow, Spring Rain, Summer Fireflies) with 4-4 breathing cues.',
    palette: ['#132036', '#1e3252', '#2b4569'],
    scenes: [
      {
        id: 'summer-fireflies',
        tabLabel: '✨ Summer Fireflies',
        title: 'Twilight Meadow & Gentle Fireflies',
        palette: ['#131e33', '#1f334f', '#253d47'],
        scenery: [
          { icon: '🌙', x: 82, y: 18, size: 48, opacity: 0.85 },
          { icon: '🌲', x: 16, y: 58, size: 54, opacity: 0.55 },
        ],
        targets: [
          { id: 'firefly', icon: '✨', label: 'Sleepy Firefly', cx: 34, cy: 52, hint: 'Spot the soft golden twilight sparkle glowing gently on the left!', fact: 'Fireflies glow with cool, gentle light to say hello across quiet summer meadows.' },
          { id: 'moon-owl', icon: '🦉', label: 'Lullaby Owl', cx: 64, cy: 34, hint: 'Look up in the calm twilight branches on the right!', fact: 'Owls sing a soft, steady hoot that reminds the forest it is time to rest.' },
          { id: 'cozy-fox', icon: '🦊', label: 'Curled-Up Sleepy Fox', cx: 74, cy: 74, hint: 'Look down in the soft moss on the lower right for a warm fluffy tail!', fact: 'Foxes wrap their bushy tails right around their noses like a built-in blanket.' },
        ],
      },
      {
        id: 'winter-cabin',
        tabLabel: '❄️ Winter Cabin Snow',
        title: 'Cozy Lantern Cabin in Falling Snow',
        palette: ['#121d30', '#203352', '#344c6e'],
        scenery: [
          { icon: '❄️', x: 24, y: 20, size: 36, opacity: 0.65 },
          { icon: '❄️', x: 76, y: 24, size: 32, opacity: 0.6 },
        ],
        targets: [
          { id: 'cabin', icon: '🏡', label: 'Warm Lantern Cabin', cx: 48, cy: 62, hint: 'Find the cozy glowing cottage right in the peaceful center!', fact: 'Soft amber lantern light tells our sleepy brains that bedtime is warm and safe.' },
          { id: 'deer', icon: '🦌', label: 'Quiet Snow Deer', cx: 24, cy: 72, hint: 'Spot the gentle forest friend stepping softly on the snowy left!', fact: 'Fresh snow acts like a natural pillow, making winter nights extra quiet.' },
          { id: 'north-star', icon: '⭐', label: 'Steady North Star', cx: 76, cy: 26, hint: 'Look up high on the right for the calmest star in the sky!', fact: 'The North Star stays steady in the sky all night long like a gentle night-light.' },
        ],
      },
    ],
    powers: [
      { id: 'autumn-drift', icon: '🍂', name: 'Autumn Leaf Float', fact: 'Imagine a golden leaf drifting slowly down to rest on soft moss — breathe out slowly.' },
      { id: 'winter-hush', icon: '❄️', name: 'Winter Snow Hush', fact: 'Soft snowflakes quiet the whole world, making blankets feel extra cozy.' },
      { id: 'spring-rain', icon: '🌧️', name: 'Spring Rain Pitter-Patter', fact: 'Gentle raindrops sing a steady lullaby on the windowpane.' },
      { id: 'firefly-glow', icon: '✨', name: 'Summer Firefly Night-Light', fact: 'Slow golden blinks help busy minds settle into peaceful dreams.' },
    ],
    challenge: {
      question: 'Which cozy bedtime habit helps our bodies feel calmest for sleep?',
      options: [
        { label: '🌙 3 Slow Belly Breaths', reply: 'Yes! Breathing in gently and out slowly tells your heart and mind it is safe to rest.' },
        { label: '🥁 Loud Jumping Jacks', reply: 'Haha, save jumping for morning sunshine! Slow belly breaths bring the sweetest dreams.' },
      ],
    },
    story: {
      title: 'Goodnight Across the Four Seasons',
      chapters: [
        { heading: 'Autumn Leaves & Winter Snow', text: 'As the sky turned deep velvet blue, {CREW} whispered goodnight to drifting autumn leaves and quiet winter snowflakes.' },
        { heading: 'Spring Rain & Summer Stars', text: 'Gentle spring raindrops tapped a soft lullaby, and fireflies blinked goodnight. Breathe in slowly... breathe out softly... sweet dreams, {CREW}.' },
      ],
    },
    printable: {
      shortTitle: 'Bedtime Chart',
      title: 'Calm Bedtime & Seasons — Gentle Wind-Down Routine',
      instructions: 'Hang near the bedside! Let {CREW} check off or point to each cozy bedtime step.',
      tiles: [
        { icon: '🛁', label: 'Warm Bath / Wash' }, { icon: '🪥', label: 'Brush Teeth Sparkly' }, { icon: '👕', label: 'Cozy Pajamas On' },
        { icon: '📖', label: 'One Calm Story' }, { icon: '🌙', label: '3 Slow Belly Breaths' }, { icon: '💧', label: 'Sip of Water' },
        { icon: '🧸', label: 'Tuck In Stuffed Friend' }, { icon: '🤗', label: 'Big Family Hug' }, { icon: '✨', label: 'Sweet Dreams!' },
      ],
      prompt: 'Share one grateful thing from today and one peaceful dream you hope to visit tonight:',
    },
  }
);
