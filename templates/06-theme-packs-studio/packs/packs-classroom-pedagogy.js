/* Category 2: Classroom & Parker Progressive Pedagogy Packs (4 Packs) */
window.SOVEREIGN_THEME_PACKS.push(
  {
    id: 'school-garden-pollinators',
    category: 'classroom-pedagogy',
    emoji: '🌱',
    title: 'School Garden & Pollinator Lab',
    ageRange: 'JK–Grade 4 (Hands-On Science)',
    summary: 'Seed-to-sprout life cycles, native bees, earthworm composting, and progressive outdoor observation.',
    palette: ['#d8f1d4', '#a7d7a3', '#8c6d46'],
    scenes: [
      {
        id: 'pollinator-bed',
        tabLabel: '🐝 Pollinator Bed',
        title: 'Sunny School Garden Raised Bed',
        palette: ['#d7f0fb', '#a9d9a4', '#9c7850'],
        scenery: [
          { icon: '☀️', x: 84, y: 16, size: 50, opacity: 0.75 },
          { icon: '🌻', x: 18, y: 52, size: 54, opacity: 0.65 },
        ],
        targets: [
          { id: 'bumblebee', icon: '🐝', label: 'Fuzzy Bumblebee', cx: 34, cy: 36, hint: 'Spot the buzzing golden pollinator hovering near the left blossoms!', fact: 'Bumblebees wiggle their wings to shake pollen loose — called buzz pollination!' },
          { id: 'sprout', icon: '🌱', label: 'Baby Bean Sprout', cx: 56, cy: 66, hint: 'Look in the middle soil bed for two bright green baby leaves!', fact: 'A seed already holds a tiny baby plant and its very first packed lunch inside.' },
          { id: 'earthworm', icon: '🪱', label: 'Compost Earthworm', cx: 78, cy: 78, hint: 'Check down in the rich dark compost soil on the lower right!', fact: 'Earthworms tunnel through soil to let air and rainwater reach thirsty plant roots.' },
        ],
      },
    ],
    powers: [
      { id: 'buzz-pollinate', icon: '🐝', name: 'Buzz Pollination', fact: 'Native bees help grow strawberries, tomatoes, apples, and pumpkins!' },
      { id: 'photosynthesis', icon: '☀️', name: 'Sunlight Leaf Kitchen', fact: 'Green leaves mix sunlight, water, and air to cook plant food and release fresh oxygen.' },
      { id: 'worm-compost', icon: '🪱', name: 'Compost Soil Builder', fact: 'Worms and microbes recycle fallen leaves and apple cores into super-rich garden soil.' },
      { id: 'seed-dispersal', icon: '🌬️', name: 'Dandelion Parachute', fact: 'Tiny fluffy parachutes carry seeds on the wind to sprout in new sunny spots.' },
    ],
    challenge: {
      question: 'What three things does a seed need to wake up and sprout?',
      options: [
        { label: '💧 Water, Warmth & Air', reply: 'Correct! Water softens the seed coat, warmth wakes the sprout, and air helps it grow!' },
        { label: '🧊 Ice & Darkness Only', reply: 'Good try! Most seeds sleep through winter ice and wake up when spring brings water, warmth, and air!' },
      ],
    },
    story: {
      title: 'The Classroom Sprout Journal',
      chapters: [
        { heading: 'Planting Day', text: '{CREW} tucked three speckled bean seeds into warm brown soil and gave them a gentle watering-can shower.' },
        { heading: 'A Visitor with Fuzzy Stripes', text: 'Two weeks later, a fuzzy bumblebee landed on the garden’s yellow squash flower, dusted with golden pollen from head to toe!' },
      ],
    },
    printable: {
      shortTitle: 'Garden Field Log',
      title: 'School Garden & Pollinator Lab — Observation Sheet',
      instructions: 'Observe a garden bed, windowsill plant, or park patch with {CREW} and check off every living clue!',
      tiles: [
        { icon: '🌱', label: 'New Green Sprout' }, { icon: '🐝', label: 'Pollinator Visiting' }, { icon: '🪱', label: 'Healthy Dark Soil' },
        { icon: '🐞', label: 'Garden Ladybug' }, { icon: '💧', label: 'Rain or Water Drop' }, { icon: '🌻', label: 'Open Flower Petals' },
        { icon: '🍂', label: 'Compost Leaves' }, { icon: '☀️', label: 'Sunny Shadow Check' }, { icon: '⭐', label: 'Garden Steward' },
      ],
      prompt: 'Measure one plant today (how many fingers tall?) and sketch its leaves and roots:',
    },
  },

  {
    id: 'neighborhood-helpers',
    category: 'classroom-pedagogy',
    emoji: '🗺️',
    title: 'Neighborhood & Community Helpers',
    ageRange: 'Ages 1.5–7 (JK–Grade 2)',
    summary: 'Celebrate librarians, firefighters, transit conductors, bakers, botanists, and architects in your neighborhood!',
    palette: ['#f8e6d0', '#d8e8f2', '#c8d6c3'],
    scenes: [
      {
        id: 'main-street',
        tabLabel: '🏘️ Main Street',
        title: 'Friendly Neighborhood Corner',
        palette: ['#d4ebfa', '#ece3d5', '#c9d4c5'],
        scenery: [
          { icon: '🌳', x: 14, y: 42, size: 52, opacity: 0.6 },
          { icon: '☀️', x: 86, y: 16, size: 46, opacity: 0.7 },
        ],
        targets: [
          { id: 'fire-truck', icon: '🚒', label: 'Firehouse Helpers', cx: 26, cy: 68, hint: 'Spot the bright red helper truck ready to keep everyone safe on the left!', fact: 'Firefighters check smoke alarms, rescue pets, and teach families fire safety.' },
          { id: 'library', icon: '📚', label: 'Neighborhood Librarian', cx: 52, cy: 42, hint: 'Look right in the center for shelves full of free stories for everyone!', fact: 'Public libraries lend books, audiobooks, museum passes, and cozy storytimes for free!' },
          { id: 'train', icon: '🚆', label: 'City Train Conductor', cx: 78, cy: 66, hint: 'Spot the commuter train gliding smoothly along the right!', fact: 'Transit conductors help thousands of neighbors travel safely to school and work.' },
        ],
      },
    ],
    powers: [
      { id: 'library-card', icon: '📚', name: 'Library Story Finder', fact: 'Librarians can help you find the exact book for any question you dream up!' },
      { id: 'baker-yeast', icon: '🥖', name: 'Neighborhood Baker’s Warmth', fact: 'Bakers wake up before sunrise to knead dough and fill the block with warm bread smells.' },
      { id: 'architect-plan', icon: '📐', name: 'Community Architect Vision', fact: 'Architects design sunlit schools, cozy homes, and ramps so every neighbor can enter easily.' },
      { id: 'transit-map', icon: '🚆', name: 'Transit Route Navigator', fact: 'Reading stops on a train or bus map turns every neighborhood ride into a geography adventure.' },
    ],
    challenge: {
      question: 'Who helps everyone in a neighborhood borrow books, puzzles, and museum passes for free?',
      options: [
        { label: '📚 The Librarian', reply: 'Yes! Libraries are community treasure chests open to every single neighbor!' },
        { label: '🚆 The Train Conductor', reply: 'Great helper too! Conductors carry us across town, and Librarians help us borrow free books!' },
      ],
    },
    story: {
      title: 'A Thank-You Walk Around the Block',
      chapters: [
        { heading: 'Waves on the Sidewalk', text: '{CREW} walked down their favorite tree-lined street, waving hello to the postal carrier and the corner baker.' },
        { heading: 'Inside the Quiet Library', text: 'At the library desk, the librarian smiled and handed {CREW} a picture book about bridges and whales. "Happy exploring!"' },
      ],
    },
    printable: {
      shortTitle: 'Neighborhood Map',
      title: 'Neighborhood & Community Helpers — Walk & Map Sheet',
      instructions: 'Take a walk around your neighborhood with {CREW} and check off each helper or landmark you spot!',
      tiles: [
        { icon: '📚', label: 'Library / Little Library' }, { icon: '🚒', label: 'Fire Hydrant / Station' }, { icon: '📮', label: 'Mailbox / Carrier' },
        { icon: '🥐', label: 'Local Bakery / Cafe' }, { icon: '🚌', label: 'Bus or Train Stop' }, { icon: '🌳', label: 'Community Park' },
        { icon: '🏥', label: 'Clinic / Care Helper' }, { icon: '🚸', label: 'Crosswalk Sign' }, { icon: '⭐', label: 'Kind Neighbor Wave' },
      ],
      prompt: 'Draw a map of your favorite block — include your home, a tree, and one helper place you love visiting:',
    },
  },

  {
    id: 'world-folktales-theater',
    category: 'classroom-pedagogy',
    emoji: '📚',
    title: 'Storyteller’s Myth & Folktale Theater',
    ageRange: 'Ages 4–9 (K–Grade 4)',
    summary: 'Calm watercolor tales from around the world — Anansi the Spider, Momotarō, Coyote, and Norse/Greek nature myths.',
    palette: ['#efe5d8', '#d9c6b0', '#b59d84'],
    scenes: [
      {
        id: 'story-lantern-stage',
        tabLabel: '🏮 Folktale Stage',
        title: 'Lantern-Lit World Story Stage',
        palette: ['#2e3a59', '#5a5f82', '#c79a6b'],
        scenery: [
          { icon: '🌙', x: 84, y: 18, size: 48, opacity: 0.75 },
          { icon: '✨', x: 16, y: 20, size: 36, opacity: 0.7 },
        ],
        targets: [
          { id: 'anansi', icon: '🕷️', label: 'Anansi’s Story Web', cx: 28, cy: 36, hint: 'Look up on the left for a clever West African weaver of golden stories!', fact: 'In Akan folktales from Ghana, Anansi uses wit and curiosity to bring stories to the world.' },
          { id: 'peach', icon: '🍑', label: 'Momotarō’s Giant Peach', cx: 54, cy: 66, hint: 'Spot the glowing storybook peach floating down the center river!', fact: 'In Japanese folklore, Momotarō shares millet dumplings to make loyal animal friends.' },
          { id: 'coyote-star', icon: '🐺', label: 'Coyote’s Star Blanket', cx: 76, cy: 44, hint: 'Look to the right beneath the moonlight for a clever desert storyteller!', fact: 'Many Indigenous North American stories tell how Coyote scattered sparkling stars across the sky.' },
        ],
      },
    ],
    powers: [
      { id: 'anansi-wit', icon: '🕷️', name: 'Anansi’s Clever Riddle', fact: 'Shows that kindness and smart thinking can solve puzzles better than brute strength.' },
      { id: 'peach-teamwork', icon: '🍑', name: 'Momotarō’s Teamwork', fact: 'Sharing snacks and working together with friends turns hard journeys into joyful ones.' },
      { id: 'star-story', icon: '🌟', name: 'Constellation Myth Maker', fact: 'For thousands of years, families looked at night stars and wove stories to remember the seasons.' },
      { id: 'fable-moral', icon: '📖', name: 'Fable Moral Compass', fact: 'Every folktale leaves a small nugget of wisdom you can carry into real life.' },
    ],
    challenge: {
      question: 'In West African Akan folktales, how did Anansi share wisdom with everyone?',
      options: [
        { label: '🕷️ Through Clever Stories', reply: 'Yes! Anansi’s stories teach curiosity, humor, and sharing wisdom with the whole village!' },
        { label: '🏰 By Locking It Away', reply: 'Aha! Anansi actually learned that wisdom works best when it is shared openly with everyone!' },
      ],
    },
    story: {
      title: 'The Lantern of Four Corners',
      chapters: [
        { heading: 'Opening the Story Box', text: 'Once upon a twilight, {CREW} lit a warm paper lantern. Inside rested stories carried across oceans by grandmothers and travelers.' },
        { heading: 'Anansi’s Pot of Wisdom', text: 'Anansi tried to climb a tall tree while hugging a giant pot of wisdom on his belly — until a child laughed and said, "Tie it on your back!" Wisdom belongs to everyone.' },
        { heading: 'Your Turn to Weave a Fable', text: 'Pick an animal, a tricky problem, and a kind solution — now {CREW} can tell tonight’s brand-new family folktale!' },
      ],
    },
    printable: {
      shortTitle: 'Story Dice & Cards',
      title: 'Storyteller’s Theater — Build-Your-Own Fable Cards',
      instructions: 'Pick 1 Hero, 1 Setting, and 1 Kindness Tool from the grid below to invent a brand-new fable with {CREW}!',
      tiles: [
        { icon: '🦊', label: 'Hero: Clever Fox' }, { icon: '🐢', label: 'Hero: Patient Turtle' }, { icon: '🦉', label: 'Hero: Curious Owl' },
        { icon: '🏔️', label: 'Setting: Misty Peak' }, { icon: '🌊', label: 'Setting: Lantern Cove' }, { icon: '🌳', label: 'Setting: Talking Tree' },
        { icon: '🏮', label: 'Tool: Paper Lantern' }, { icon: '🎵', label: 'Tool: Magic Flute' }, { icon: '🤝', label: 'Tool: Shared Snack' },
      ],
      prompt: 'Storyboard your original fable in 3 frames (Beginning • Middle • Kind Ending):',
    },
  },

  {
    id: 'kitchen-chemistry-bakery',
    category: 'classroom-pedagogy',
    emoji: '🔢',
    title: 'Kitchen Chemistry & Math Bakery',
    ageRange: 'Ages 3–9 (JK–Grade 4)',
    summary: 'Fractions, measuring cups, baking-soda fizz, color mixing, and states of matter — digital practice + real kitchen cards!',
    palette: ['#fdf3e2', '#f7d9b5', '#e8b896'],
    scenes: [
      {
        id: 'cozy-bakery',
        tabLabel: '🧁 Math Bakery Lab',
        title: 'Sunlit Kitchen Chemistry Counter',
        palette: ['#fcf3e3', '#f2dec0', '#dfc099'],
        scenery: [
          { icon: '🪟', x: 84, y: 20, size: 48, opacity: 0.5 },
          { icon: '🥣', x: 16, y: 74, size: 46, opacity: 0.55 },
        ],
        targets: [
          { id: 'measuring-cup', icon: '🥛', label: 'Half-Cup Measurer', cx: 28, cy: 52, hint: 'Spot the clear measuring cup on the left counter!', fact: 'Two 1/2 cups poured together always equal 1 whole cup — delicious fraction math!' },
          { id: 'fizz-bowl', icon: '🌋', label: 'Baking Soda Fizz Bowl', cx: 54, cy: 62, hint: 'Look in the center mixing bowl for bubbly lemon-and-baking-soda science!', fact: 'Mixing baking soda (base) and lemon juice (acid) releases harmless carbon dioxide bubbles!' },
          { id: 'muffin-tin', icon: '🧁', label: 'Warm Berry Muffins', cx: 78, cy: 50, hint: 'Spot the golden baked muffins cooling on the right!', fact: 'Oven heat turns liquid batter into fluffy solid muffins — an irreversible chemical change!' },
        ],
      },
    ],
    powers: [
      { id: 'fraction-halves', icon: '🍕', name: 'Fraction Slicer (1/2 & 1/4)', fact: 'Cutting a pancake into 2 equal pieces makes halves; 4 equal pieces makes quarters!' },
      { id: 'acid-base-fizz', icon: '🍋', name: 'Lemon Fizz Catalyst', fact: 'Acid + Base = bubbly CO2 gas that makes quick breads and muffins rise tall!' },
      { id: 'color-wheel', icon: '🎨', name: 'Natural Color Mixer', fact: 'Red berries + yellow turmeric make warm orange; blue butterfly pea + lemon turns purple!' },
      { id: 'states-of-matter', icon: '🧊', name: 'Ice-to-Steam Transformer', fact: 'Water can be solid ice, liquid splash, or invisible steam just by changing temperature!' },
    ],
    challenge: {
      question: 'If a recipe asks for 1 whole cup of oats, how many 1/2-cup scoops do you need?',
      options: [
        { label: '🥄 2 Half-Cup Scoops', reply: 'Bingo! 1/2 + 1/2 = 1 whole cup! You are a certified Math Bakery Chef!' },
        { label: '🥄 4 Half-Cup Scoops', reply: 'Almost! 4 half-cups would make 2 whole cups — 2 half-cups make 1 whole cup!' },
      ],
    },
    story: {
      title: 'The Great Pancake Fraction Lab',
      chapters: [
        { heading: 'Aprons On!', text: '{CREW} lined up the measuring spoons from smallest to biggest. "Science tastes even better when it smells like cinnamon!"' },
        { heading: 'Tiny Bubbles at Work', text: 'As the batter warmed on the griddle, tiny bubbles popped to the top — proof that kitchen chemistry was making the pancakes light and fluffy.' },
      ],
    },
    printable: {
      shortTitle: 'Kitchen Lab Cards',
      title: 'Kitchen Chemistry & Math Bakery — Safe Home Experiment Cards',
      instructions: 'Try these safe, grown-up-assisted kitchen science labs with {CREW} and check off each discovery!',
      tiles: [
        { icon: '🥄', label: '1/2 + 1/2 = 1 Cup Test' }, { icon: '🍋', label: 'Baking Soda + Lemon Fizz' }, { icon: '🧊', label: 'Ice Cube Melt Race' },
        { icon: '🎨', label: 'Primary Color Water Mix' }, { icon: '🫧', label: 'Sink or Float Orange' }, { icon: '🍿', label: 'Count by 5s Snack Pile' },
        { icon: '🥖', label: 'Watch Yeast Rise' }, { icon: '🍎', label: 'Apple Slice Fractions' }, { icon: '⭐', label: 'Junior Kitchen Scientist' },
      ],
      prompt: 'Write or draw your favorite family recipe and circle every number or fraction in it:',
    },
  }
);
