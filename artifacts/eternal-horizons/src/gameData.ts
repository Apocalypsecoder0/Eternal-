export interface Weapon {
  id: string;
  name: string;
  type: string;
  subtype: string;
  damage: string;
  element?: string;
  subElement?: string;
  levelReq: number;
  rarity: string;
  effects?: string[];
}

export interface Armor {
  id: string;
  name: string;
  slot: string;
  armorClassValue: number;
  levelReq: number;
  rarity: string;
  effects?: string[];
}

export interface Character {
  name: string;
  level: number;
  class: string;
  subclass?: string;
  race: string;
  type?: string;
  subtype?: string;
  vigor: number;
  mind: number;
  endurance: number;
  strength: number;
  dexterity: number;
  intelligence: number;
  faith: number;
  arcane: number;
  armorClass: number;
  initiative: number;
  speed: number;
  hp: number;
  maxHp: number;
  mp: number;
  maxMp: number;
  stamina?: number;
  maxStamina?: number;
  
  // Sub-stats
  critRate?: number;
  critDamage?: number;
  haste?: number;
  armorPenetration?: number;
  magicPenetration?: number;
  blockChance?: number;

  equippedWeapon?: Weapon;
  equippedArmor?: Armor;

  gold: number;
  gems: number;
  tokens: number;
  xp: number;
  xpRequired: number;
  subscriptionLevel: number;
  portrait: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  icon: string;
  quality: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
  type: string;
  stats?: string;
  count?: number;
}

export interface Quest {
  id: string;
  name: string;
  description: string;
  progress: number;
  maxProgress: number;
  xpReward: number;
  goldReward: number;
  type: 'main' | 'side' | 'daily' | 'guild';
  active: boolean;
}

export interface Mob {
  name: string;
  level: number;
  hp: number;
  type: string;
  element?: string;
}

export interface Boss {
  name: string;
  level: number;
  hp: number;
  type: string;
  element?: string;
  lootTable?: string[];
}

export interface DungeonEntry {
  id: string;
  name: string;
  type?: 'Dungeon' | 'Trial' | 'Raid';
  level: number;
  maxLevel?: number;
  players: string;
  difficulty: string;
  icon: string;
  rating?: number;
  status?: string;
  mobs?: Mob[];
  bosses?: Boss[];
}

export interface WorldEvent {
  id: string;
  name: string;
  description: string;
  timeLeft: string;
  type: string;
  reward: string;
  icon: string;
}

export interface MapLocation {
  id: string;
  name: string;
  x: number;
  y: number;
  type: 'city' | 'dungeon' | 'boss' | 'zone';
  level: string;
  active?: boolean;
}

export interface ChatMessage {
  id: string;
  channel: 'all' | 'party' | 'guild' | 'system' | 'combat';
  sender?: string;
  message: string;
  timestamp: string;
}

export interface Buff {
  id: string;
  name: string;
  icon: string;
  duration: number;
  type: 'buff' | 'debuff';
  description: string;
}

export interface GuildMember {
  id: string;
  name: string;
  class: string;
  level: number;
  online: boolean;
  rank: string;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  progress: number;
  maxProgress: number;
  points: number;
  completed: boolean;
}

export interface PremiumItem {
  id: string;
  name: string;
  icon: string;
  price: number;
  currency: 'gems' | 'tokens';
  boost?: string;
  description: string;
}

export const initialCharacter: Character = {
  name: "Hero",
  level: 11,
  class: "Warrior",
  subclass: "Champion",
  race: "Human",
  type: "Humanoid",
  subtype: "Mortal",
  vigor: 25,
  mind: 10,
  endurance: 15,
  strength: 18,
  dexterity: 14,
  intelligence: 9,
  faith: 10,
  arcane: 8,
  armorClass: 16,
  initiative: 2,
  speed: 30,
  hp: 125,
  maxHp: 125,
  mp: 48,
  maxMp: 48,
  stamina: 100,
  maxStamina: 100,

  critRate: 5,
  critDamage: 150,
  haste: 0,
  armorPenetration: 5,
  magicPenetration: 0,
  blockChance: 15,

  equippedWeapon: {
    id: "w1",
    name: "Shadowsteel Sword",
    type: "Sword",
    subtype: "Longsword",
    damage: "1d8+4",
    levelReq: 10,
    rarity: "rare"
  },
  equippedArmor: {
    id: "a1",
    name: "Ironclad Armor",
    slot: "Chest",
    armorClassValue: 16,
    levelReq: 10,
    rarity: "uncommon"
  },

  gold: 257,
  gems: 35,
  tokens: 35,
  xp: 21375,
  xpRequired: 44000,
  subscriptionLevel: 5,
  portrait: "⚔️",
};

export const inventoryItems: (InventoryItem | null)[][] = [
  [
    { id: 'i1', name: 'Shadowsteel Sword', icon: '⚔️', quality: 'rare', type: 'weapon', stats: '+120 ATK, +15 STR' },
    { id: 'i2', name: 'Ironclad Armor', icon: '🛡️', quality: 'uncommon', type: 'armor', stats: '+200 DEF' },
    { id: 'i3', name: 'Amulet of Fate', icon: '📿', quality: 'epic', type: 'accessory', stats: '+35 INT, +20 CRIT' },
    { id: 'i4', name: 'Speed Boots', icon: '👢', quality: 'rare', type: 'boots', stats: '+45 AGI' },
    { id: 'i5', name: 'Ring of Power', icon: '💍', quality: 'legendary', type: 'ring', stats: '+50 all stats' },
    { id: 'i6', name: 'War Helm', icon: '⛑️', quality: 'uncommon', type: 'helmet', stats: '+80 DEF' },
  ],
  [
    { id: 'i7', name: 'Health Potion', icon: '🧪', quality: 'common', type: 'consumable', count: 8 },
    { id: 'i8', name: 'Mana Elixir', icon: '💧', quality: 'uncommon', type: 'consumable', count: 5 },
    { id: 'i9', name: 'Fire Scroll', icon: '📜', quality: 'rare', type: 'consumable', count: 3 },
    { id: 'i10', name: 'Dragon Scale', icon: '🐉', quality: 'epic', type: 'material', count: 2 },
    { id: 'i11', name: 'Moonstone', icon: '💎', quality: 'rare', type: 'gem', count: 6 },
    { id: 'i12', name: 'Ancient Key', icon: '🗝️', quality: 'epic', type: 'quest' },
  ],
  [
    { id: 'i13', name: 'Iron Ore', icon: '⛏️', quality: 'common', type: 'material', count: 24 },
    { id: 'i14', name: 'Silk Thread', icon: '🧵', quality: 'common', type: 'material', count: 12 },
    { id: 'i15', name: 'Darkwood', icon: '🪵', quality: 'uncommon', type: 'material', count: 7 },
    null,
    { id: 'i16', name: 'Chaos Shard', icon: '🔮', quality: 'legendary', type: 'material' },
    null,
  ],
  [
    null,
    { id: 'i17', name: 'Smoke Bomb', icon: '💨', quality: 'common', type: 'consumable', count: 4 },
    null,
    { id: 'i18', name: 'Binding Stone', icon: '🪨', quality: 'rare', type: 'quest' },
    null,
    null,
  ],
];

export const quests: Quest[] = [
  { id: 'q1', name: 'The Abyssal Depths', description: 'Explore the newly opened Abyssal Depths dungeon and defeat the final boss.', progress: 2, maxProgress: 5, xpReward: 5000, goldReward: 200, type: 'main', active: true },
  { id: 'q2', name: 'Guild Contract: Supplies', description: 'Collect 10 Iron Ore and 5 Darkwood for the Guild.', progress: 8, maxProgress: 10, xpReward: 1500, goldReward: 75, type: 'guild', active: true },
  { id: 'q3', name: 'Daily: Arena Battles', description: 'Win 3 matches in the Solo Arena today.', progress: 1, maxProgress: 3, xpReward: 800, goldReward: 50, type: 'daily', active: true },
  { id: 'q4', name: 'Hunt: Ember Wolves', description: 'Kill 20 Ember Wolves in the Emberfrost region.', progress: 12, maxProgress: 20, xpReward: 2200, goldReward: 100, type: 'side', active: true },
  { id: 'q5', name: 'Grim Coast Secrets', description: 'Discover all hidden locations along the Grim Coast.', progress: 3, maxProgress: 8, xpReward: 3000, goldReward: 150, type: 'side', active: false },
];

export const dungeons: DungeonEntry[] = [
  { 
    id: 'd1', name: 'Goblin Caves', type: 'Dungeon', level: 1, maxLevel: 10, players: '1-3', difficulty: 'Normal', icon: '🏕️', rating: 4.2, status: 'Beginner',
    mobs: [{ name: 'Cave Goblin', level: 2, hp: 50, type: 'Humanoid', element: 'Earth' }],
    bosses: [{ name: 'Goblin Chief', level: 5, hp: 300, type: 'Humanoid', element: 'Earth', lootTable: ['Rusty Sword', 'Goblin Coins'] }]
  },
  { 
    id: 't1', name: 'Trial of the Initiate', type: 'Trial', level: 10, players: '1', difficulty: 'Hard', icon: '⚔️', rating: 3.8, status: 'Test',
    mobs: [],
    bosses: [{ name: 'Swordmaster Illusion', level: 10, hp: 800, type: 'Construct', element: 'Light', lootTable: ['Initiate Badge'] }]
  },
  { 
    id: 'd2', name: 'Erdorspring Ruins', type: 'Dungeon', level: 15, maxLevel: 30, players: '5', difficulty: 'Hard', icon: '🏔️', rating: 3.8, status: 'Popular',
    mobs: [{ name: 'Stone Golem', level: 18, hp: 450, type: 'Elemental', element: 'Earth' }],
    bosses: [{ name: 'Ancient Guardian', level: 25, hp: 2000, type: 'Elemental', element: 'Earth', lootTable: ['Guardian Fragment', 'Earth Rune'] }]
  },
  { 
    id: 'r1', name: 'Blackrathing Citadel', type: 'Raid', level: 30, maxLevel: 50, players: '10', difficulty: 'Elite', icon: '🏰', rating: 4.5, status: 'Weekly',
    mobs: [{ name: 'Citadel Guard', level: 35, hp: 1200, type: 'Humanoid', element: 'Dark' }],
    bosses: [{ name: 'Lord Blackrath', level: 50, hp: 15000, type: 'Undead', element: 'Dark', lootTable: ['Blackwood Blade', 'Citadel Armor'] }]
  },
  { 
    id: 't2', name: 'Crucible of Fire', type: 'Trial', level: 100, players: '5', difficulty: 'Mythic', icon: '🔥', rating: 4.8, status: 'High Tier',
    mobs: [{ name: 'Lava Spawn', level: 100, hp: 8000, type: 'Elemental', element: 'Fire' }],
    bosses: [{ name: 'Ignis the Charred', level: 120, hp: 120000, type: 'Elemental', element: 'Fire', lootTable: ['Molten Core', 'Flame Woven Robes'] }]
  },
  { 
    id: 'd3', name: 'Miar Deep', type: 'Dungeon', level: 250, maxLevel: 350, players: '5', difficulty: 'Legendary', icon: '☠️', status: 'Endgame',
    mobs: [{ name: 'Deep Lurker', level: 280, hp: 45000, type: 'Aberration', element: 'Water' }],
    bosses: [{ name: 'Leviathan of Miar', level: 350, hp: 850000, type: 'Beast', element: 'Water', lootTable: ['Leviathan Scale', 'Tidal Wand'] }]
  },
  { 
    id: 'r2', name: 'Celestial Spire', type: 'Raid', level: 500, maxLevel: 600, players: '25', difficulty: 'Divine', icon: '✨', rating: 4.9, status: 'Guild Raid',
    mobs: [{ name: 'Spire Warden', level: 520, hp: 150000, type: 'Celestial', element: 'Light' }],
    bosses: [{ name: 'Archangel Seraphim', level: 600, hp: 5000000, type: 'Celestial', element: 'Light', lootTable: ['Halo of Grace', 'Seraphic Wings'] }]
  },
  { 
    id: 't3', name: 'Void Nexus End', type: 'Trial', level: 720, players: '1-10', difficulty: 'Infinite', icon: '🌌', rating: 5.0, status: 'Pinnacle',
    mobs: [{ name: 'Void Manifest', level: 720, hp: 500000, type: 'Aberration', element: 'Dark' }],
    bosses: [{ name: 'The Entropy Matrix', level: 720, hp: 99999999, type: 'Outer', element: 'Dark', lootTable: ['Amulet of the End', 'Singularity Edge'] }]
  },
];

export const worldEvents: WorldEvent[] = [
  { id: 'e1', name: 'Conksion Laer', description: 'therness ot', timeLeft: '2h 15m', type: 'guild', reward: '500 XP', icon: '⚔️' },
  { id: 'e2', name: 'Blackrathing', description: 'Findemendes: this', timeLeft: '45m', type: 'dungeon', reward: '1200 XP + Gear', icon: '🏚️' },
  { id: 'e3', name: 'Frekenting', description: 'findlentess of renna', timeLeft: '3h 30m', type: 'world', reward: '800 XP', icon: '🌍' },
  { id: 'e4', name: 'Well', description: 'feep prges', timeLeft: '1h 20m', type: 'event', reward: '600 XP', icon: '💧' },
  { id: 'e5', name: 'Errant', description: 'Final Boss: Easy Efire', timeLeft: '6h', type: 'boss', reward: '3000 XP + Legendary', icon: '🐉' },
];

export const mapLocations: MapLocation[] = [
  { id: 'l1', name: 'Sundale', x: 62, y: 18, type: 'city', level: '1-10' },
  { id: 'l2', name: 'Emberfrost', x: 82, y: 22, type: 'city', level: '20-30', active: true },
  { id: 'l3', name: 'Blackfern', x: 45, y: 38, type: 'city', level: '10-20' },
  { id: 'l4', name: 'Everfall', x: 88, y: 40, type: 'dungeon', level: '25-35' },
  { id: 'l5', name: 'Geetin Coast', x: 72, y: 48, type: 'zone', level: '15-25', active: true },
  { id: 'l6', name: 'Mythreach', x: 38, y: 58, type: 'dungeon', level: '30-40' },
  { id: 'l7', name: 'Grim Coast', x: 68, y: 72, type: 'zone', level: '35-45' },
];

export const chatMessages: ChatMessage[] = [
  { id: 'c1', channel: 'all', sender: 'Alex', message: 'Heading to Emberfrost!', timestamp: '10:43' },
  { id: 'c2', channel: 'guild', sender: 'Mira', message: 'Need backup at Darkwood..', timestamp: '10:48' },
  { id: 'c3', channel: 'all', sender: 'Red', message: 'ONG, Alcot |Quest: Last Reltc updated.', timestamp: '10:77' },
  { id: 'c4', channel: 'party', sender: 'Kare', message: 'On my way!', timestamp: '12:46' },
  { id: 'c5', channel: 'all', sender: 'Htorm', message: 'Hiahu. Erci canino', timestamp: '12:46' },
  { id: 'c6', channel: 'guild', sender: 'Alex', message: 'Heading to Emberfrost!', timestamp: '12:48' },
  { id: 'c7', channel: 'guild', sender: 'Mira', message: 'Need backup at Darkwood..', timestamp: '12:48' },
  { id: 'c8', channel: 'all', sender: 'Red', message: 'ONG, Alcot |Quest: Last Reltc updated.', timestamp: '12:43' },
  { id: 'c9', channel: 'all', sender: 'Stre', message: 'On my way!', timestamp: '12:48' },
];

export const buffs: Buff[] = [
  { id: 'b1', name: 'Scarlet Rot', icon: '🥀', duration: 30, type: 'debuff', description: 'Take rapid damage over time' },
  { id: 'b2', name: 'Poison', icon: '☠️', duration: 60, type: 'debuff', description: 'Take slow damage over time' },
  { id: 'b3', name: 'Frostbite', icon: '❄️', duration: 45, type: 'debuff', description: 'Reduces stamina recovery and increases damage taken' },
  { id: 'b4', name: 'Golden Vow', icon: '✨', duration: 90, type: 'buff', description: 'Increases attack power and defense' },
  { id: 'b5', name: 'Flame, Grant Me Strength', icon: '🔥', duration: 30, type: 'buff', description: 'Increases physical and fire attack power' },
  { id: 'b6', name: 'Blessing of the Erdtree', icon: '🌳', duration: 120, type: 'buff', description: 'Gradually restores HP' },
  { id: 'b7', name: 'Terra Magica', icon: '🔵', duration: 60, type: 'buff', description: 'Increases magic attack power' },
];

export const guildMembers: GuildMember[] = [
  { id: 'g1', name: 'Trampensum', level: 45, class: 'Paladin', online: true, rank: 'Officer' },
  { id: 'g2', name: 'Iporig', level: 38, class: 'Mage', online: true, rank: 'Member' },
  { id: 'g3', name: 'Othey', level: 52, class: 'Ranger', online: false, rank: 'Elder' },
];

export const achievements: Achievement[] = [
  { id: 'a1', name: 'Passages', description: 'Complete 50 dungeons', progress: 43, maxProgress: 50, points: 150, completed: false },
  { id: 'a2', name: 'Berathades', description: 'Defeat 100 elite monsters', progress: 100, maxProgress: 100, points: 200, completed: true },
  { id: 'a3', name: 'Kerathos', description: 'Reach Level 50', progress: 11, maxProgress: 50, points: 500, completed: false },
  { id: 'a4', name: 'Betzaflion', description: 'Win 25 PvP matches', progress: 18, maxProgress: 25, points: 300, completed: false },
  { id: 'a5', name: 'Freendy', description: 'Join a guild', progress: 1, maxProgress: 1, points: 50, completed: true },
];

export const premiumItems: PremiumItem[] = [
  { id: 'p1', name: 'EXP Boost', icon: '⭐', price: 0, currency: 'gems', boost: '3.5%', description: 'Boost experience gain for 7 days' },
  { id: 'p2', name: 'Mount: War Bear', icon: '🐻', price: 1200, currency: 'gems', description: 'Epic War Bear mount with +30% speed' },
  { id: 'p3', name: 'Pet: Ember Wolf', icon: '🐺', price: 2500, currency: 'gems', description: 'Loyal Ember Wolf pet companion' },
  { id: 'p4', name: 'Ender Wolf', icon: '🐺', price: 800, currency: 'tokens', description: 'Dark variant Ender Wolf' },
  { id: 'p5', name: 'Toner Lisca', icon: '🔮', price: 650, currency: 'tokens', description: 'Magical toner for gear enhancement' },
];

export const dndSpells = [
  // Level 0 (Cantrips)
  { name: 'Magma Burst', level: 0, school: 'Evocation', damage: '1d10 Fire', element: 'Fire', subElement: 'Magma' },
  { name: 'Plasma Arc', level: 0, school: 'Evocation', damage: '1d12 Fire', element: 'Fire', subElement: 'Plasma' },
  { name: 'Ray of Frost', level: 0, school: 'Evocation', damage: '1d8 Water', element: 'Water', subElement: 'Ice' },
  { name: 'Sacred Flame', level: 0, school: 'Evocation', damage: '1d8 Light', element: 'Light', subElement: 'Holy' },
  { name: 'Eldritch Blast', level: 0, school: 'Evocation', damage: '1d10 Dark', element: 'Dark', subElement: 'Void' },
  { name: 'Thaumaturgy', level: 0, school: 'Transmutation', damage: 'Utility', element: 'Nature', subElement: 'Flora' },
  { name: 'Guidance', level: 0, school: 'Divination', damage: 'Buff', element: 'Light', subElement: 'Holy' },
  // Level 1
  { name: 'Ash Cloud', level: 1, school: 'Conjuration', damage: 'Utility', element: 'Fire', subElement: 'Ash' },
  { name: 'Ice Shard', level: 1, school: 'Evocation', damage: '2d8 Water', element: 'Water', subElement: 'Ice' },
  { name: 'Cure Wounds', level: 1, school: 'Evocation', damage: 'Healing', element: 'Light', subElement: 'Holy' },
  { name: 'Inflict Wounds', level: 1, school: 'Necromancy', damage: '3d10 Dark', element: 'Dark', subElement: 'Abyssal' },
  { name: 'Thunderwave', level: 1, school: 'Evocation', damage: '2d8 Air', element: 'Air', subElement: 'Storm' },
  { name: 'Burning Hands', level: 1, school: 'Evocation', damage: '3d6 Fire', element: 'Fire', subElement: 'Magma' },
  { name: 'Mage Armor', level: 1, school: 'Abjuration', damage: 'Utility', element: 'Earth', subElement: 'Crystal' },
  { name: 'Sleep', level: 1, school: 'Enchantment', damage: 'Utility', element: 'Dark', subElement: 'Shadow' },
  { name: 'Shield', level: 1, school: 'Abjuration', damage: '+5 AC', element: 'Air', subElement: 'Vacuum' },
  // Level 2
  { name: 'Vapor Form', level: 2, school: 'Transmutation', damage: '+10 AC', element: 'Water', subElement: 'Vapor' },
  { name: 'Crystalize', level: 2, school: 'Abjuration', damage: '+15 Block', element: 'Earth', subElement: 'Crystal' },
  { name: 'Holy Smite', level: 2, school: 'Evocation', damage: '5d8 Light', element: 'Light', subElement: 'Holy' },
  { name: 'Venom Fangs', level: 2, school: 'Transmutation', damage: '4d4 Nature', element: 'Nature', subElement: 'Venom' },
  { name: 'Spiritual Weapon', level: 2, school: 'Evocation', damage: '1d8 Light', element: 'Light', subElement: 'Holy' },
  { name: 'Hold Person', level: 2, school: 'Enchantment', damage: 'Utility', element: 'Dark', subElement: 'Shadow' },
  { name: 'Misty Step', level: 2, school: 'Conjuration', damage: 'Utility', element: 'Air', subElement: 'Vacuum' },
  { name: 'Web', level: 2, school: 'Conjuration', damage: 'Utility', element: 'Nature', subElement: 'Flora' },
  // Level 3
  { name: 'Blood Rend', level: 3, school: 'Necromancy', damage: '4d6 Water', element: 'Water', subElement: 'Blood' },
  { name: 'Lightning Strike', level: 3, school: 'Evocation', damage: '8d6 Air', element: 'Air', subElement: 'Lightning' },
  { name: 'Fungal Bloom', level: 3, school: 'Necromancy', damage: 'Healing', element: 'Nature', subElement: 'Fungal' },
  { name: 'Fireball', level: 3, school: 'Evocation', damage: '8d6 Fire', element: 'Fire', subElement: 'Magma' },
  { name: 'Dispel Magic', level: 3, school: 'Abjuration', damage: 'Utility', element: 'Light', subElement: 'Radiant' },
  { name: 'Revivify', level: 3, school: 'Necromancy', damage: 'Healing', element: 'Light', subElement: 'Radiant' },
  { name: 'Haste', level: 3, school: 'Transmutation', damage: 'Utility', element: 'Air', subElement: 'Lightning' },
  { name: 'Spirit Guardians', level: 3, school: 'Conjuration', damage: '3d8 Light', element: 'Light', subElement: 'Holy' },
  { name: 'Fly', level: 3, school: 'Transmutation', damage: 'Utility', element: 'Air', subElement: 'Storm' },
  // Level 4
  { name: 'Storm Call', level: 4, school: 'Evocation', damage: '10d6 Air', element: 'Air', subElement: 'Storm' },
  { name: 'Abyssal Gaze', level: 4, school: 'Divination', damage: 'Utility', element: 'Dark', subElement: 'Abyssal' },
  { name: 'Polymorph', level: 4, school: 'Transmutation', damage: 'Utility', element: 'Nature', subElement: 'Flora' },
  { name: 'Dimension Door', level: 4, school: 'Conjuration', damage: 'Utility', element: 'Air', subElement: 'Vacuum' },
  { name: 'Wall of Fire', level: 4, school: 'Evocation', damage: '5d8 Fire', element: 'Fire', subElement: 'Plasma' },
  { name: 'Banishment', level: 4, school: 'Abjuration', damage: 'Utility', element: 'Light', subElement: 'Radiant' },
  // Level 5
  { name: 'Radiant Dawn', level: 5, school: 'Evocation', damage: '12d10 Light', element: 'Light', subElement: 'Radiant' },
  { name: 'Void Eruption', level: 5, school: 'Conjuration', damage: '15d8 Dark', element: 'Dark', subElement: 'Void' },
  { name: 'Cone of Cold', level: 5, school: 'Evocation', damage: '8d8 Water', element: 'Water', subElement: 'Ice' },
  { name: 'Mass Cure Wounds', level: 5, school: 'Evocation', damage: 'Healing', element: 'Light', subElement: 'Holy' },
  { name: 'Hold Monster', level: 5, school: 'Enchantment', damage: 'Utility', element: 'Dark', subElement: 'Shadow' },
  { name: 'Scrying', level: 5, school: 'Divination', damage: 'Utility', element: 'Dark', subElement: 'Void' },
  // Level 6
  { name: 'Chain Lightning', level: 6, school: 'Evocation', damage: '10d8 Air', element: 'Air', subElement: 'Lightning' },
  { name: 'Heal', level: 6, school: 'Evocation', damage: 'Healing', element: 'Light', subElement: 'Radiant' },
  { name: 'Sunbeam', level: 6, school: 'Evocation', damage: '6d8 Light', element: 'Light', subElement: 'Solar' },
  { name: 'Disintegrate', level: 6, school: 'Transmutation', damage: '10d6+40 Earth', element: 'Earth', subElement: 'Sand' },
  // Level 7
  { name: 'Finger of Death', level: 7, school: 'Necromancy', damage: '7d8+30 Dark', element: 'Dark', subElement: 'Void' },
  { name: 'Teleport', level: 7, school: 'Conjuration', damage: 'Utility', element: 'Air', subElement: 'Vacuum' },
  { name: 'Fire Storm', level: 7, school: 'Evocation', damage: '7d10 Fire', element: 'Fire', subElement: 'Ash' },
  { name: 'Divine Word', level: 7, school: 'Evocation', damage: 'Utility/Kill', element: 'Light', subElement: 'Holy' },
  // Level 8
  { name: 'Sunburst', level: 8, school: 'Evocation', damage: '12d6 Light', element: 'Light', subElement: 'Solar' },
  { name: 'Earthquake', level: 8, school: 'Evocation', damage: '50 Earth', element: 'Earth', subElement: 'Metal' },
  { name: 'Power Word Stun', level: 8, school: 'Enchantment', damage: 'Utility', element: 'Dark', subElement: 'Void' },
  { name: 'Mind Blank', level: 8, school: 'Abjuration', damage: 'Utility', element: 'Air', subElement: 'Vacuum' },
  // Level 9
  { name: 'Meteor Swarm', level: 9, school: 'Evocation', damage: '40d6 Fire', element: 'Fire', subElement: 'Magma' },
  { name: 'Power Word Kill', level: 9, school: 'Enchantment', damage: 'Fatal', element: 'Dark', subElement: 'Void' },
  { name: 'Time Stop', level: 9, school: 'Transmutation', damage: 'Utility', element: 'Air', subElement: 'Vacuum' },
  { name: 'Wish', level: 9, school: 'Conjuration', damage: 'Infinite', element: 'Light', subElement: 'Radiant' },
];

export const hotbarSkills = [
  // Fighter / Warrior
  { key: '1', icon: '❤️', name: 'Second Wind', cooldown: 60 },
  { key: '2', icon: '⚡', name: 'Action Surge', cooldown: 120 },
  { key: '3', icon: '🛡️', name: 'Shield Wall', cooldown: 45 },
  { key: '4', icon: '⚔️', name: 'Heroic Strike', cooldown: 3 },
  // Rogue
  { key: '5', icon: '🗡️', name: 'Sneak Attack', cooldown: 0 },
  { key: '6', icon: '🏃', name: 'Cunning Action', cooldown: 8 },
  { key: '7', icon: '💨', name: 'Uncanny Dodge', cooldown: 15 },
  // Barbarian
  { key: '8', icon: '💢', name: 'Rage', cooldown: 180 },
  { key: '9', icon: '🪓', name: 'Reckless Attack', cooldown: 0 },
  // Paladin
  { key: '0', icon: '✨', name: 'Divine Smite', cooldown: 5 },
  { key: 'F1', icon: '👐', name: 'Lay on Hands', cooldown: 30 },
  { key: 'F2', icon: '🌟', name: 'Aura of Protection', cooldown: 0 },
  // Monk
  { key: 'F3', icon: '👊', name: 'Flurry of Blows', cooldown: 2 },
  { key: 'F4', icon: '💥', name: 'Stunning Strike', cooldown: 8 },
  // Ranger
  { key: 'F5', icon: '🎯', name: 'Hunters Mark', cooldown: 30 },
  { key: 'F6', icon: '🐺', name: 'Primeval Awareness', cooldown: 60 },
  // Generic Caster / Druid / etc
  { key: 'F7', icon: '🔮', name: 'Metamagic', cooldown: 10 },
  { key: 'F8', icon: '🐻', name: 'Wild Shape', cooldown: 300 },
  { key: 'F9', icon: '🧪', name: 'Potion', cooldown: 0 },
  { key: 'F10', icon: '📜', name: 'Scroll', cooldown: 0 },
];

export const dndSkills = [
  { name: 'Acrobatics', stat: 'dexterity' },
  { name: 'Animal Handling', stat: 'faith' },
  { name: 'Arcana', stat: 'intelligence' },
  { name: 'Athletics', stat: 'strength' },
  { name: 'Deception', stat: 'arcane' },
  { name: 'History', stat: 'intelligence' },
  { name: 'Insight', stat: 'faith' },
  { name: 'Intimidation', stat: 'strength' },
  { name: 'Investigation', stat: 'intelligence' },
  { name: 'Medicine', stat: 'faith' },
  { name: 'Nature', stat: 'intelligence' },
  { name: 'Perception', stat: 'mind' },
  { name: 'Performance', stat: 'arcane' },
  { name: 'Persuasion', stat: 'arcane' },
  { name: 'Religion', stat: 'faith' },
  { name: 'Sleight of Hand', stat: 'dexterity' },
  { name: 'Stealth', stat: 'dexterity' },
  { name: 'Survival', stat: 'endurance' },
];

export const GAME_RACES = [
  'Human', 'Elf', 'Dwarf', 'Orc', 'Undead', 'Goblin', 'Dragonborn', 'Beastman', 'Celestial'
];

export const GAME_CLASSES: Record<string, string[]> = {
  Warrior: ['Champion', 'Berserker', 'Battlemaster'],
  Mage: ['Pyromancer', 'Frost Magus', 'Arcane Weaver'],
  Ranger: ['Beastmaster', 'Marksman', 'Tracker'],
  Paladin: ['Oathbreaker', 'Crusader', 'Templar'],
  Rogue: ['Assassin', 'Thief', 'Nightblade'],
  Cleric: ['Lifebringer', 'War Priest', 'Shadow Cultist'],
  Warlock: ['Demonologist', 'Soul Reaper', 'Hexblade'],
  Druid: ['Shapeshifter', 'Elementalist', 'Warden'],
  Monk: ['Brawler', 'Zen Master', 'Windwalker']
};

export const GAME_TYPES: Record<string, string[]> = {
  'Humanoid': ['Mortal', 'Fey-touched', 'Cursed'],
  'Undead': ['Skeletal', 'Spectral', 'Vampiric'],
  'Beast': ['Feral', 'Awakened', 'Lycanthrope'],
  'Dragon': ['Wyvren', 'Drake', 'Ancient'],
  'Celestial': ['Divine', 'Fallen', 'Watcher']
};

export const ELEMENTS: Record<string, string[]> = {
  'Fire': ['Magma', 'Plasma', 'Ash'],
  'Water': ['Ice', 'Vapor', 'Blood'],
  'Earth': ['Crystal', 'Metal', 'Sand'],
  'Air': ['Lightning', 'Storm', 'Vacuum'],
  'Light': ['Radiant', 'Holy', 'Solar'],
  'Dark': ['Void', 'Shadow', 'Abyssal'],
  'Nature': ['Venom', 'Flora', 'Fungal']
};

export const SPELL_SCHOOLS: Record<string, string[]> = {
  'Evocation': ['Destruction', 'Channeling'],
  'Conjuration': ['Summoning', 'Creation'],
  'Abjuration': ['Warding', 'Banishment'],
  'Necromancy': ['Reanimation', 'Soul-binding'],
  'Illusion': ['Phantasm', 'Glamour'],
  'Transmutation': ['Alteration', 'Enhancement'],
  'Divination': ['Scrying', 'Foresight'],
  'Enchantment': ['Compulsion', 'Charm']
};

export const WEAPON_TYPES: Record<string, string[]> = {
  'Sword': ['Longsword', 'Greatsword', 'Rapier', 'Katana'],
  'Axe': ['Hand Axe', 'Battleaxe', 'Halberd'],
  'Mace': ['Morningstar', 'Warhammer', 'Flail'],
  'Dagger': ['Stiletto', 'Kris', 'Dirk'],
  'Bow': ['Longbow', 'Shortbow', 'Crossbow'],
  'Staff': ['Quarterstaff', 'Wand', 'Scepter'],
  'Catalyst': ['Tome', 'Orb', 'Talisman']
};

export const ARMOR_TYPES: Record<string, string[]> = {
  'Cloth': ['Robe', 'Tunic', 'Vestments'],
  'Leather': ['Jerkin', 'Brigandine', 'Hide'],
  'Mail': ['Chainmail', 'Scale', 'Ringmail'],
  'Plate': ['Full Plate', 'Half Plate', 'Splint']
};

export const STATUS_EFFECTS: Record<string, string> = {
  'Bleed': 'Deals physical damage over time and reduces healing.',
  'Burn': 'Deals fire damage over time and reduces armor by 15%.',
  'Freeze': 'Stops movement and increases physical damage taken by 20%.',
  'Shock': 'Micro-stuns and reduces attack speed by 30%.',
  'Poison': 'Deals nature damage over time.',
  'Stun': 'Incapacitates the target completely.',
  'Silence': 'Prevents the casting of magical spells.',
  'Blind': 'Reduces hit chance by 50%.',
  'Curse': 'Reduces all stats and sub-stats by 10%.'
};
