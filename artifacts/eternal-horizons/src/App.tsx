import { useState, useEffect } from "react";
import {
  initialCharacter,
  inventoryItems,
  quests,
  dungeons,
  worldEvents,
  mapLocations,
  chatMessages as initialChat,
  buffs,
  guildMembers,
  achievements,
  premiumItems,
  hotbarSkills,
  type ChatMessage,
} from "./gameData";
import TopHUD from "./components/TopHUD";
import DraggableWindow from "./components/DraggableWindow";
import CharacterPanel from "./components/CharacterPanel";
import InventoryPanel from "./components/InventoryPanel";
import MapPanel from "./components/MapPanel";
import DungeonPanel from "./components/DungeonPanel";
import WorldEventsPanel from "./components/WorldEventsPanel";
import GuildPanel from "./components/GuildPanel";
import ChatPanel from "./components/ChatPanel";
import PremiumShopPanel from "./components/PremiumShopPanel";
import HotBar from "./components/HotBar";
import BuffsPanel from "./components/BuffsPanel";
import AchievementsPanel from "./components/AchievementsPanel";
import SkillsPanel from "./components/SkillsPanel";
import SpellbookPanel from "./components/SpellbookPanel";
import WorldViewport from "./components/WorldViewport";

type LeftNavTab = 'character' | 'quests' | 'map' | 'talents' | 'skills' | 'spellbook' | 'inventory' | 'crafting' | 'guild' | 'dungeons' | 'achievements' | 'premium' | 'encounter';

const NAV_ITEMS: { key: LeftNavTab; label: string; icon: string }[] = [
  { key: 'character', label: 'Character', icon: '⚔️' },
  { key: 'inventory', label: 'Inventory', icon: '🎒' },
  { key: 'quests', label: 'Quests', icon: '📜' },
  { key: 'skills', label: 'Skills', icon: '✨' },
  { key: 'spellbook', label: 'Spells', icon: '📖' },
  { key: 'map', label: 'Map', icon: '🗺️' },
  { key: 'guild', label: 'Guild', icon: '🛡️' },
  { key: 'dungeons', label: 'Dungeons', icon: '🏰' },
  { key: 'achievements', label: 'Trophies', icon: '🏆' },
  { key: 'premium', label: 'Store', icon: '💎' },
];

export default function App() {
  const [character, setCharacter] = useState(initialCharacter);
  const [windows, setWindows] = useState<Record<string, boolean>>({
    character: true,
    inventory: false,
    quests: true,
    guild: false,
    dungeons: false,
    achievements: false,
    premium: false,
    skills: false,
    spellbook: false,
    map: false,
    encounter: false,
  });

  const toggleWindow = (key: LeftNavTab) => {
    setWindows(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(initialChat);
  
  const handleRoll = (name: string, modifier: number) => {
    const roll = Math.floor(Math.random() * 20) + 1;
    const total = roll + modifier;
    const sign = modifier >= 0 ? '+' : '';
    const newMsg: ChatMessage = {
      id: `roll-${Date.now()}`,
      channel: 'system',
      sender: 'System',
      message: `[Actions] You rolled ${name}: ${roll} ${sign}${modifier} = ${total}`,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
    };
    setChatMessages(prev => [...prev.slice(-49), newMsg]);
  };

  const handleCastSpell = (spellName: string, damageStr: string) => {
    const newMsg: ChatMessage = {
      id: `cast-${Date.now()}`,
      channel: 'combat',
      sender: 'System',
      message: `[Combat] You cast ${spellName}! (${damageStr})`,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
    };
    setChatMessages(prev => [...prev.slice(-49), newMsg]);
  };
  const [activeChatTab, setActiveChatTab] = useState<'all' | 'char' | 'global' | 'party' | 'guild'>('all');
  const [selectedQuest, setSelectedQuest] = useState<string | null>(quests[0]?.id ?? null);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [cooldowns, setCooldowns] = useState<Record<string, number>>({});
  const [enemy, setEnemy] = useState<{name: string, hp: number, maxHp: number, ac: number, modifier: number, log: string[]} | null>(null);

  const startEncounter = (customEnemy?: {name: string, hp: number}) => {
    let picked;
    if (customEnemy) {
       picked = { name: customEnemy.name, maxHp: customEnemy.hp, ac: 15, modifier: +5 };
    } else {
      const enemies = [
        { name: "Orc Warlord", maxHp: 45, ac: 14, modifier: +3 },
        { name: "Undead Skeleton", maxHp: 15, ac: 11, modifier: +1 },
        { name: "Ancient Dragon", maxHp: 150, ac: 18, modifier: +8 },
        { name: "Goblin Thief", maxHp: 12, ac: 13, modifier: +2 },
      ];
      picked = enemies[Math.floor(Math.random() * enemies.length)];
    }
    setEnemy({ ...picked, hp: picked.maxHp, log: [`You encountered a ${picked.name}!`] });
    if (!windows.encounter) toggleWindow('encounter' as LeftNavTab);
  };

  const handleAttack = () => {
    if (!enemy) return;
    if ((character.stamina ?? 100) < 15) {
      setChatMessages(prev => [...prev.slice(-49), {
        id: `sys-${Date.now()}`,
        channel: 'system',
        sender: 'System',
        message: 'Not enough stamina to attack!',
        timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
      }]);
      return;
    }

    setCharacter(prev => ({
      ...prev,
      stamina: Math.max(0, (prev.stamina ?? 100) - 15)
    }));

    const roll = Math.floor(Math.random() * 20) + 1;
    const modifier = Math.floor((character.strength - 10) / 2);
    const total = roll + modifier;
    
    let msg = `[You] Rolled 1d20 + ${modifier} = ${total} vs AC ${enemy.ac}.`;
    let damage = 0;
    if (total >= enemy.ac || roll === 20) {
      // Hit!
      damage = Math.floor(Math.random() * 8) + 1 + modifier; // 1d8 + str
      msg += ` HIT! Dealt ${damage} damage.`;
    } else {
      msg += ` MISS.`;
    }

    const newHp = Math.max(0, enemy.hp - damage);
    let logAdd = [msg];

    if (newHp <= 0) {
      logAdd.push(`You defeated the ${enemy.name}! Gained 50 XP & 10 Gold.`);
      setCharacter(prev => ({
        ...prev,
        xp: prev.xp + 50,
        gold: prev.gold + 10,
      }));
    } else {
      // Enemy attack back
      const eRoll = Math.floor(Math.random() * 20) + 1;
      const eTotal = eRoll + enemy.modifier;
      let eDamage = 0;
      let eMsg = `[Enemy] Rolled 1d20 + ${enemy.modifier} = ${eTotal} vs AC ${character.armorClass}.`;
      if (eTotal >= character.armorClass || eRoll === 20) {
        eDamage = Math.floor(Math.random() * 6) + 1; // 1d6 damage
        eMsg += ` HIT! Took ${eDamage} dmg.`;
        setCharacter(prev => ({ ...prev, hp: Math.max(0, prev.hp - eDamage) }));
      } else {
        eMsg += ` MISS.`;
      }
      logAdd.push(eMsg);
    }
    
    setEnemy({
      ...enemy,
      hp: newHp,
      log: [...enemy.log, ...logAdd].slice(-10) // keep last 10 messages
    });
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCharacter(prev => ({
        ...prev,
        hp: Math.min(prev.maxHp, prev.hp + 2),
        mp: Math.min(prev.maxMp, prev.mp + 5),
        stamina: Math.min(prev.maxStamina ?? 100, (prev.stamina ?? 100) + 10),
      }));
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCooldowns(prev => {
        const updated = { ...prev };
        for (const key of Object.keys(updated)) {
          if (updated[key] > 0) updated[key] = Math.max(0, updated[key] - 1);
        }
        return updated;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const sendChat = () => {
    if (!chatInput.trim()) return;
    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      channel: activeChatTab === 'guild' ? 'guild' : activeChatTab === 'party' ? 'party' : 'all',
      sender: character.name,
      message: chatInput,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
    };
    setChatMessages(prev => [...prev, newMsg]);
    setChatInput('');
  };

  const triggerSkill = (key: string, skillCd: number) => {
    if (skillCd > 0 && cooldowns[key] > 0) return;
    if (skillCd > 0) setCooldowns(prev => ({ ...prev, [key]: skillCd }));
    const skill = hotbarSkills.find(s => s.key === key);
    if (skill) {
      setChatMessages(prev => [...prev.slice(-30), {
        id: `cd-${Date.now()}`,
        channel: 'combat' as const,
        message: `You used ${skill.name}!`,
        timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
      }]);
    }
  };

  return (
    <div className="flex flex-col w-screen h-screen overflow-hidden bg-background" style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", fontSize: '11px' }}>

      {/* ── TOP HUD ── */}
      <TopHUD character={character} />

      {/* ── MAIN PANEL ROW ── */}
      <div className="flex flex-1 min-h-0 gap-[2px] px-[2px] pt-[2px] overflow-hidden">
        {/* ── CENTER / WORLD AREA ── */}
        <div className="flex-1 relative flex overflow-hidden bg-black border border-[hsl(38,30%,22%)] shadow-[inset_0_0_20px_rgba(0,0,0,1)]">
          {/* Base Layer: 3D Viewport fills everything */}
          <div className="absolute inset-0 z-0">
             <WorldViewport />
          </div>

          {/* Absolute Overlays (Fixed UI Elements) */}
          <div className="absolute top-2 right-2 z-10">
            <BuffsPanel buffs={buffs} />
          </div>
          <div className="absolute bottom-2 left-2 z-10 w-[300px] h-[200px] flex flex-col bg-black/60 rounded">
            <ChatPanel
              messages={chatMessages}
              input={chatInput}
              setInput={setChatInput}
              onSend={sendChat}
              activeTab={activeChatTab}
              setActiveTab={setActiveChatTab}
            />
          </div>

          {/* Draggable Windows Layer */}
          <div className="absolute inset-0 pointer-events-none z-30">
            <DraggableWindow id="character" title="Character" isOpen={windows.character} onClose={() => toggleWindow('character')} defaultX={80} defaultY={20} width={180}>
              <CharacterPanel character={character} onUpdate={(updates) => setCharacter((prev) => ({ ...prev, ...updates }))} onRollStat={handleRoll} />
            </DraggableWindow>

            <DraggableWindow id="skills" title="Proficiencies (Skills)" isOpen={windows.skills} onClose={() => toggleWindow('skills')} defaultX={300} defaultY={50} width={180} height={300}>
              <div className="flex flex-col h-full bg-black/50">
                <SkillsPanel character={character} onRollSkill={handleRoll} />
              </div>
            </DraggableWindow>

            <DraggableWindow id="spellbook" title="Spellbook" isOpen={windows.spellbook} onClose={() => toggleWindow('spellbook')} defaultX={320} defaultY={70} width={200} height={250}>
              <div className="flex flex-col h-full bg-black/50">
                <SpellbookPanel character={character} onCastSpell={handleCastSpell} />
              </div>
            </DraggableWindow>

            <DraggableWindow id="map" title="World Map" isOpen={windows.map} onClose={() => toggleWindow('map')} defaultX={150} defaultY={100} width={500} height={350}>
              <div className="flex flex-col h-full bg-black/50 overflow-hidden">
                <MapPanel
                  locations={mapLocations}
                  selectedLocation={selectedLocation}
                  setSelectedLocation={setSelectedLocation}
                />
              </div>
            </DraggableWindow>

            <DraggableWindow id="inventory" title="Backpack" isOpen={windows.inventory} onClose={() => toggleWindow('inventory')} defaultX={900} defaultY={100} width={180} height={300}>
              <div className="flex flex-col h-full bg-black/50">
                <InventoryPanel items={inventoryItems} hoveredItem={hoveredItem} setHoveredItem={setHoveredItem} />
              </div>
            </DraggableWindow>

            <DraggableWindow id="dungeons" title="Dungeon Finder" isOpen={windows.dungeons} onClose={() => toggleWindow('dungeons')} defaultX={280} defaultY={20} width={180} height={200}>
              <DungeonPanel dungeons={dungeons} onEnter={startEncounter} />
            </DraggableWindow>

            <DraggableWindow id="guild" title="Guild" isOpen={windows.guild} onClose={() => toggleWindow('guild')} defaultX={500} defaultY={100} width={200} height={250}>
              <div className="flex flex-col h-full bg-[hsl(220,18%,11%)]">
                <div className="p-2 border-b border-[hsl(38,30%,22%)] flex justify-between items-center bg-black/30 text-[9px]">
                  <span style={{ color: 'hsl(38 75% 65%)' }}>Eternal Vanguard</span>
                  <div className="flex items-center gap-1">
                    <span style={{ color: 'hsl(38 60% 60%)' }}>Lv</span>
                    <span style={{ color: 'hsl(38 80% 68%)' }} className="font-bold">27</span>
                  </div>
                </div>
                <div className="flex-1 overflow-auto bg-black/50">
                  <GuildPanel guildMembers={guildMembers} />
                </div>
              </div>
            </DraggableWindow>

            <DraggableWindow id="encounter" title="Combat Encounter" isOpen={windows.encounter} onClose={() => toggleWindow('encounter')} defaultX={400} defaultY={300} width={250} height={200}>
              <div className="flex flex-col h-full bg-[hsl(220,18%,11%)] p-2">
                {enemy ? (
                  <>
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-bold" style={{ color: 'hsl(0,70%,60%)' }}>{enemy.name}</span>
                      <span className="text-[9px]">AC: {enemy.ac}</span>
                    </div>
                    <div className="stat-bar bg-red-950 mb-2">
                      <div className="stat-bar-fill hp-bar transition-all" style={{ width: `${Math.max(0, (enemy.hp / enemy.maxHp) * 100)}%` }} />
                    </div>
                    <div className="text-[9px] mb-1 flex justify-between">
                      <span>HP: {enemy.hp}/{enemy.maxHp}</span>
                    </div>
                    <div className="flex-1 overflow-y-auto mb-2 bg-black/50 p-1 rounded text-[8px] flex flex-col gap-[2px]">
                      {enemy.log.map((l, i) => (
                        <span key={i} style={{ color: l.includes('HIT') ? 'hsl(38,80%,60%)' : 'hsl(0,0%,70%)' }}>{l}</span>
                       ))}
                    </div>
                    {enemy.hp > 0 ? (
                      <button className="nav-btn py-1 font-bold text-[9px]" onClick={handleAttack}>Swing Weapon (1d20)</button>
                    ) : (
                      <button className="nav-btn py-1 font-bold text-[9px] bg-[hsl(120,40%,30%)]" onClick={() => toggleWindow('encounter')}>Loot & Exit</button>
                    )}
                  </>
                ) : (
                  <div className="flex items-center justify-center h-full text-[10px]">No active encounter.</div>
                )}
              </div>
            </DraggableWindow>

            <DraggableWindow id="achievements" title="Achievements" isOpen={windows.achievements} onClose={() => toggleWindow('achievements')} defaultX={700} defaultY={50} width={180} height={300}>
              <AchievementsPanel achievements={achievements} />
            </DraggableWindow>

            <DraggableWindow id="premium" title="Premium Shop" isOpen={windows.premium} onClose={() => toggleWindow('premium')} defaultX={350} defaultY={200} width={300} height={150}>
              <div className="flex gap-[3px] p-[3px] overflow-x-auto h-full">
                {premiumItems.map(item => <PremiumShopPanel key={item.id} item={item} />)}
              </div>
            </DraggableWindow>

            <DraggableWindow id="quests" title="Quests Log" isOpen={windows.quests} onClose={() => toggleWindow('quests')} defaultX={window.innerWidth - 250 > 800 ? 800 : window.innerWidth - 220} defaultY={50} width={200} height={300}>
              <div className="flex flex-col overflow-y-auto h-full">
                {[
                  { icon: '🏟️', title: 'Solo Arena', sub: 'Trial Experiments, Slickpus roppwlor', id: 'A4933' },
                  { icon: '⚔️', title: 'Team Arena', sub: 'Ranked Matches, Slupson Maesters', id: '' },
                  { icon: '🏰', title: 'Dungeon Raids', sub: 'Conted Dungeons, dungeon this Digest!', id: '' },
                  { icon: '📋', title: 'Daily Guests', sub: '', id: 'A5933' },
                  { icon: '🎉', title: 'Plascies Festival', sub: 'Fierenced or Godliness i and in Poroon lens', id: '' },
                  { icon: '⚒️', title: 'Crafting Buff', sub: 'Frement: atterppting crafting', id: '' },
                  { icon: '🏦', title: 'Bank Burt', sub: 'Free permutable Coar arg burfts', id: '' },
                ].map((entry, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-[5px] py-[4px] px-[5px]"
                    style={{ borderBottom: '1px solid hsl(38 20% 14%)', cursor: 'pointer' }}
                    onClick={() => setSelectedQuest(quests[i % quests.length]?.id ?? null)}
                  >
                    <div className="shrink-0 flex items-center justify-center rounded" style={{ width: '26px', height: '26px', background: 'hsl(220 20% 14%)', border: '1px solid hsl(38 28% 20%)', fontSize: '13px' }}>
                      {entry.icon}
                    </div>
                    <div className="flex flex-col flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-bold truncate text-[9px]" style={{ color: 'hsl(38 80% 70%)' }}>{entry.title}</span>
                        {entry.id && <span className="text-[8px] shrink-0" style={{ color: 'hsl(43 80% 55%)' }}>{entry.id}</span>}
                      </div>
                      {entry.sub && <div className="text-[8px] leading-tight" style={{ color: 'hsl(38 25% 48%)' }}>{entry.sub}</div>}
                      {i === 0 && <div className="text-[7px] mt-[1px]" style={{ color: 'hsl(120 55% 50%)' }}>● Active</div>}
                    </div>
                  </div>
                ))}
                {/* Silver Knights section */}
                <div className="p-[4px] border-t" style={{ borderColor: 'hsl(38 22% 17%)' }}>
                  <div className="flex items-center justify-between mb-[3px]">
                    <span className="text-[9px] font-bold" style={{ color: 'hsl(38 75% 65%)' }}>Silver Knights</span>
                    <span className="text-[8px]" style={{ color: 'hsl(120 55% 52%)' }}>Priority ↑</span>
                  </div>
                  {['Rennierting', 'Coming Battle Salla', 'Dawond'].map((item, i) => (
                    <div key={i} className="flex items-center gap-1 py-[1px]">
                      <span style={{ color: 'hsl(43 80% 52%)', fontSize: '8px' }}>◆</span>
                      <span className="text-[8px]" style={{ color: 'hsl(38 45% 58%)' }}>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </DraggableWindow>

          </div>
        </div>
      </div>

      {/* ── BOTTOM NAV MENU ── */}
      <nav className="flex shrink-0 z-40 bg-[hsl(220,18%,11%)] border-t border-[hsl(38,30%,22%)] overflow-x-auto justify-center p-1 gap-1 custom-scrollbar">
        {NAV_ITEMS.map(item => (
          <button
            key={item.key}
            onClick={() => toggleWindow(item.key)}
            className={`nav-btn flex items-center gap-[4px] py-[4px] px-[8px] text-[10px] ${windows[item.key] ? 'active' : ''}`}
            style={{ flexShrink: 0 }}
          >
            <span style={{ fontSize: '14px' }}>{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      {/* ── BOTTOM HOTBAR ── */}
      <HotBar
        skills={hotbarSkills}
        cooldowns={cooldowns}
        onSkillUse={triggerSkill}
        character={character}
      />
    </div>
  );
}
