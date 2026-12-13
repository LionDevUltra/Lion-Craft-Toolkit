const SPLASH_TEXTS = [
  "Modular 1.21+ Edition!",
  "Spear & Anvil XP Saver!",
  "Interactive Slime Chunk Map!",
  "Never dig straight down!",
  "8 Blocks = 1 Nether Block!",
  "Easy to Edit data.js!"
];

const MC_COLORS = [
  { code: '0', name: 'Black', hex: '#000000' },
  { code: '1', name: 'Dark Blue', hex: '#0000AA' },
  { code: '2', name: 'Dark Green', hex: '#00AA00' },
  { code: '3', name: 'Dark Aqua', hex: '#00AAAA' },
  { code: '4', name: 'Dark Red', hex: '#AA0000' },
  { code: '5', name: 'Dark Purple', hex: '#AA00AA' },
  { code: '6', name: 'Gold', hex: '#FFAA00' },
  { code: '7', name: 'Gray', hex: '#AAAAAA' },
  { code: '8', name: 'Dark Gray', hex: '#555555' },
  { code: '9', name: 'Blue', hex: '#5555FF' },
  { code: 'a', name: 'Green', hex: '#55FF55' },
  { code: 'b', name: 'Aqua', hex: '#55FFFF' },
  { code: 'c', name: 'Red', hex: '#FF5555' },
  { code: 'd', name: 'Light Purple', hex: '#FF55FF' },
  { code: 'e', name: 'Yellow', hex: '#FFFF55' },
  { code: 'f', name: 'White', hex: '#FFFFFF' }
];

// All Weapons, Tools, Armor, Shield, Elytra & Spear
const GEAR_ENCHANTS = {
  spear: [
    { name: 'Sharpness V', mult: 1, lvl: 5, checked: true },
    { name: 'Lunge III', mult: 2, lvl: 3, checked: true },
    { name: 'Unbreaking III', mult: 1, lvl: 3, checked: true },
    { name: 'Looting III', mult: 2, lvl: 3, checked: true },
    { name: 'Knockback II', mult: 1, lvl: 2, checked: true },
    { name: 'Fire Aspect II', mult: 2, lvl: 2, checked: true },
    { name: 'Mending', mult: 2, lvl: 1, checked: true },
    { name: 'Smite V', mult: 1, lvl: 5, checked: false },
    { name: 'Bane of Arthropods V', mult: 1, lvl: 5, checked: false }
  ],
  sword: [
    { name: 'Sharpness V', mult: 1, lvl: 5, checked: true },
    { name: 'Unbreaking III', mult: 1, lvl: 3, checked: true },
    { name: 'Looting III', mult: 2, lvl: 3, checked: true },
    { name: 'Sweeping Edge III', mult: 2, lvl: 3, checked: true },
    { name: 'Fire Aspect II', mult: 2, lvl: 2, checked: true },
    { name: 'Mending', mult: 2, lvl: 1, checked: true },
    { name: 'Knockback II', mult: 1, lvl: 2, checked: false }
  ],
  axe: [
    { name: 'Sharpness V', mult: 1, lvl: 5, checked: true },
    { name: 'Efficiency V', mult: 1, lvl: 5, checked: true },
    { name: 'Unbreaking III', mult: 1, lvl: 3, checked: true },
    { name: 'Mending', mult: 2, lvl: 1, checked: true },
    { name: 'Fortune III', mult: 2, lvl: 3, checked: false },
    { name: 'Silk Touch', mult: 4, lvl: 1, checked: false }
  ],
  mace: [
    { name: 'Density V', mult: 1, lvl: 5, checked: true },
    { name: 'Wind Burst III', mult: 2, lvl: 3, checked: true },
    { name: 'Unbreaking III', mult: 1, lvl: 3, checked: true },
    { name: 'Fire Aspect II', mult: 2, lvl: 2, checked: true },
    { name: 'Mending', mult: 2, lvl: 1, checked: true },
    { name: 'Breach IV', mult: 2, lvl: 4, checked: false }
  ],
  trident: [
    { name: 'Loyalty III', mult: 1, lvl: 3, checked: true },
    { name: 'Channeling', mult: 4, lvl: 1, checked: true },
    { name: 'Impaling V', mult: 2, lvl: 5, checked: true },
    { name: 'Unbreaking III', mult: 1, lvl: 3, checked: true },
    { name: 'Mending', mult: 2, lvl: 1, checked: true },
    { name: 'Riptide III', mult: 2, lvl: 3, checked: false }
  ],
  bow: [
    { name: 'Power V', mult: 1, lvl: 5, checked: true },
    { name: 'Unbreaking III', mult: 1, lvl: 3, checked: true },
    { name: 'Punch II', mult: 2, lvl: 2, checked: true },
    { name: 'Flame', mult: 2, lvl: 1, checked: true },
    { name: 'Infinity', mult: 4, lvl: 1, checked: true }
  ],
  crossbow: [
    { name: 'Quick Charge III', mult: 1, lvl: 3, checked: true },
    { name: 'Multishot', mult: 2, lvl: 1, checked: true },
    { name: 'Unbreaking III', mult: 1, lvl: 3, checked: true },
    { name: 'Mending', mult: 2, lvl: 1, checked: true },
    { name: 'Piercing IV', mult: 1, lvl: 4, checked: false }
  ],
  shield: [
    { name: 'Unbreaking III', mult: 1, lvl: 3, checked: true },
    { name: 'Mending', mult: 2, lvl: 1, checked: true }
  ],
  pickaxe: [
    { name: 'Efficiency V', mult: 1, lvl: 5, checked: true },
    { name: 'Unbreaking III', mult: 1, lvl: 3, checked: true },
    { name: 'Fortune III', mult: 2, lvl: 3, checked: true },
    { name: 'Mending', mult: 2, lvl: 1, checked: true },
    { name: 'Silk Touch', mult: 4, lvl: 1, checked: false }
  ],
  shovel: [
    { name: 'Efficiency V', mult: 1, lvl: 5, checked: true },
    { name: 'Unbreaking III', mult: 1, lvl: 3, checked: true },
    { name: 'Mending', mult: 2, lvl: 1, checked: true },
    { name: 'Silk Touch', mult: 4, lvl: 1, checked: false },
    { name: 'Fortune III', mult: 2, lvl: 3, checked: false }
  ],
  hoe: [
    { name: 'Efficiency V', mult: 1, lvl: 5, checked: true },
    { name: 'Unbreaking III', mult: 1, lvl: 3, checked: true },
    { name: 'Fortune III', mult: 2, lvl: 3, checked: true },
    { name: 'Mending', mult: 2, lvl: 1, checked: true }
  ],
  helmet: [
    { name: 'Protection IV', mult: 1, lvl: 4, checked: true },
    { name: 'Unbreaking III', mult: 1, lvl: 3, checked: true },
    { name: 'Respiration III', mult: 2, lvl: 3, checked: true },
    { name: 'Aqua Affinity', mult: 2, lvl: 1, checked: true },
    { name: 'Mending', mult: 2, lvl: 1, checked: true },
    { name: 'Thorns III', mult: 4, lvl: 3, checked: false }
  ],
  chestplate: [
    { name: 'Protection IV', mult: 1, lvl: 4, checked: true },
    { name: 'Unbreaking III', mult: 1, lvl: 3, checked: true },
    { name: 'Mending', mult: 2, lvl: 1, checked: true },
    { name: 'Thorns III', mult: 4, lvl: 3, checked: false }
  ],
  leggings: [
    { name: 'Protection IV', mult: 1, lvl: 4, checked: true },
    { name: 'Unbreaking III', mult: 1, lvl: 3, checked: true },
    { name: 'Swift Sneak III', mult: 4, lvl: 3, checked: true },
    { name: 'Mending', mult: 2, lvl: 1, checked: true },
    { name: 'Thorns III', mult: 4, lvl: 3, checked: false }
  ],
  boots: [
    { name: 'Protection IV', mult: 1, lvl: 4, checked: true },
    { name: 'Feather Falling IV', mult: 1, lvl: 4, checked: true },
    { name: 'Unbreaking III', mult: 1, lvl: 3, checked: true },
    { name: 'Depth Strider III', mult: 2, lvl: 3, checked: true },
    { name: 'Soul Speed III', mult: 4, lvl: 3, checked: true },
    { name: 'Mending', mult: 2, lvl: 1, checked: true },
    { name: 'Thorns III', mult: 4, lvl: 3, checked: false }
  ],
  elytra: [
    { name: 'Unbreaking III', mult: 1, lvl: 3, checked: true },
    { name: 'Mending', mult: 2, lvl: 1, checked: true }
  ]
};

const ALL_POTIONS = [
  { name: 'Potion of Healing', color: '#F82423', base: 'Awkward Potion', ing: 'Glistering Melon Slice', effect: 'Instant health (4 HP; Level II = 8 HP).' },
  { name: 'Potion of Regeneration', color: '#CD5CAB', base: 'Awkward Potion', ing: 'Ghast Tear', effect: 'Regenerates HP over 0:45 (Redstone = 1:30).' },
  { name: 'Potion of Strength', color: '#932423', base: 'Awkward Potion', ing: 'Blaze Powder', effect: '+3 melee damage for 3:00 (Glowstone II = +6).' },
  { name: 'Potion of Swiftness', color: '#7CAFC6', base: 'Awkward Potion', ing: 'Sugar', effect: '+20% speed for 3:00 (Redstone = 8:00).' },
  { name: 'Potion of Fire Resistance', color: '#E49A3A', base: 'Awkward Potion', ing: 'Magma Cream', effect: 'Fire & lava immunity for 3:00 (Redstone = 8:00).' },
  { name: 'Potion of Night Vision', color: '#1F1FA1', base: 'Awkward Potion', ing: 'Golden Carrot', effect: 'Clear vision in darkness & water for 3:00.' },
  { name: 'Potion of Invisibility', color: '#7F8392', base: 'Night Vision', ing: 'Fermented Spider Eye', effect: 'Invisibility for 3:00 (Redstone = 8:00).' },
  { name: 'Potion of Water Breathing', color: '#2E5299', base: 'Awkward Potion', ing: 'Pufferfish', effect: 'Underwater breathing for 3:00 (Redstone = 8:00).' },
  { name: 'Potion of Leaping', color: '#22FF4C', base: 'Awkward Potion', ing: "Rabbit's Foot", effect: 'Higher jump & reduced fall damage for 3:00.' },
  { name: 'Potion of Slow Falling', color: '#FFEFD1', base: 'Awkward Potion', ing: 'Phantom Membrane', effect: 'Slow descent & no fall damage for 1:30.' },
  { name: 'Potion of the Turtle Master', color: '#99453A', base: 'Awkward Potion', ing: 'Turtle Shell', effect: 'Resistance III + Slowness IV for 0:20.' },
  { name: 'Potion of Poison', color: '#4E9331', base: 'Awkward Potion', ing: 'Spider Eye', effect: 'Drains HP to 0.5 hearts over 0:45.' },
  { name: 'Potion of Harming', color: '#430A09', base: 'Healing / Poison', ing: 'Fermented Spider Eye', effect: 'Instant 6 HP magic damage (Level II = 12 HP).' },
  { name: 'Potion of Slowness', color: '#5A6C81', base: 'Swiftness / Leaping', ing: 'Fermented Spider Eye', effect: '-15% speed for 1:30 (Redstone = 4:00).' },
  { name: 'Potion of Weakness', color: '#484D48', base: 'Water Bottle', ing: 'Fermented Spider Eye', effect: '-4 melee damage; used to cure Zombie Villagers.' },
  { name: 'Potion of Wind Charging (1.21+)', color: '#BDC9FF', base: 'Awkward Potion', ing: 'Breeze Rod', effect: 'Wind burst on death for 3:00.' },
  { name: 'Potion of Weaving (1.21+)', color: '#78695A', base: 'Awkward Potion', ing: 'Cobweb', effect: 'Spawns cobwebs on death & faster cobweb speed.' },
  { name: 'Potion of Oozing (1.21+)', color: '#99FFA3', base: 'Awkward Potion', ing: 'Slime Block', effect: 'Spawns 2 medium Slimes on death for 3:00.' },
  { name: 'Potion of Infestation (1.21+)', color: '#8C9B8C', base: 'Awkward Potion', ing: 'Stone', effect: 'Chance to spawn Silverfish when hit for 3:00.' }
];

const COMMAND_LIST = [
  { cmd: '/attribute @s minecraft:generic.scale base set 1.5', desc: '1.21+ Resize player or mob scale.' },
  { cmd: '/tick rate 20', desc: 'Set server game tick rate (20 = normal).' },
  { cmd: '/tick freeze', desc: 'Freeze world ticks while players still move.' },
  { cmd: '/tick sprint 1200', desc: 'Fast-forward 1200 ticks quickly.' },
  { cmd: '/gamerule keepInventory true', desc: 'Keep items and XP on death.' },
  { cmd: '/gamerule mobGriefing false', desc: 'Prevent mob terrain griefing.' },
  { cmd: '/locate structure minecraft:trial_chambers', desc: 'Locate nearest Trial Chambers.' },
  { cmd: '/locate structure minecraft:ancient_city', desc: 'Locate nearest Ancient City.' },
  { cmd: '/locate structure minecraft:stronghold', desc: 'Locate nearest End Stronghold.' },
  { cmd: '/fill ~-10 ~-1 ~-10 ~10 ~-1 ~10 minecraft:stone', desc: 'Fill a 21x21 platform under you.' },
  { cmd: '/effect give @s minecraft:night_vision infinite 0 true', desc: 'Infinite Night Vision.' },
  { cmd: '/forceload add ~ ~', desc: 'Keep current chunk loaded.' }
];