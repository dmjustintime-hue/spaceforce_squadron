export const RANKS = [
  // Enlisted
  { id: 'E1', code: 'AB', title: 'Airman Basic', tier: 'Enlisted', minScore: 0, color: '#9ca3af', patch: '▢', medals: 0, pins: 0, description: 'Basic entry-level rank. Focusing on foundational orbital flight training.', gamification: { creditsMultiplier: 1.0, scoreMultiplier: 1.0, unlocks: [] } },
  { id: 'E2', code: 'A1C', title: 'Airman First Class', tier: 'Enlisted', minScore: 2_000, color: '#cbd5e1', patch: '▢▢', medals: 0, pins: 1, description: 'Demonstrated proficiency in standard patrol maneuvers.', gamification: { creditsMultiplier: 1.02, scoreMultiplier: 1.01, unlocks: ['basic_market_access'] } },
  { id: 'E3', code: 'SrA', title: 'Senior Airman', tier: 'Enlisted', minScore: 5_000, color: '#e2e8f0', patch: '▢▢▢', medals: 0, pins: 2, description: 'Experienced pilot capable of leading reconnaissance sorties.', gamification: { creditsMultiplier: 1.05, scoreMultiplier: 1.03, unlocks: ['inventory_slot_1'] } },
  { id: 'E4', code: 'Spc4', title: 'Specialist 4', tier: 'Enlisted', minScore: 12_000, color: '#94a3b8', patch: '▲', medals: 1, pins: 2, description: 'Technical expert in specialized spacecraft systems.', gamification: { creditsMultiplier: 1.08, scoreMultiplier: 1.05, unlocks: ['advanced_repair_discount'] } },
  
  // NCOs
  { id: 'E5', code: 'Sgt', title: 'Sergeant', tier: 'NCO', minScore: 25_000, color: '#22c55e', patch: '▲▲', medals: 1, pins: 3, description: 'The backbone of the squadron. Leads tactical fireteams.', gamification: { creditsMultiplier: 1.12, scoreMultiplier: 1.07, unlocks: ['squad_comm_slot'] } },
  { id: 'E6', code: 'TSgt', title: 'Tech Sergeant', tier: 'NCO', minScore: 45_000, color: '#4ade80', patch: '▲▲▲', medals: 2, pins: 3, description: 'Master of electronic warfare and fleet technical readiness.', gamification: { creditsMultiplier: 1.18, scoreMultiplier: 1.1, unlocks: ['ew_discount', 'priority_market_listings'] } },
  { id: 'E7', code: 'MSgt', title: 'Master Sergeant', tier: 'NCO', minScore: 75_000, color: '#16a34a', patch: '◆', medals: 2, pins: 4, description: 'Senior non-commissioned officer overseeing wing operations.', gamification: { creditsMultiplier: 1.25, scoreMultiplier: 1.15, unlocks: ['extra_inventory_slot'] } },

  // Officers
  { id: 'O1', code: '2LT', title: 'Second Lieutenant', tier: 'Officer', minScore: 120_000, color: '#38bdf8', patch: '★', medals: 3, pins: 4, description: 'Entry-level commissioned officer. Commencing leadership of small flights.', gamification: { creditsMultiplier: 1.3, scoreMultiplier: 1.2, unlocks: ['officer_market_access'] } },
  { id: 'O2', code: '1LT', title: 'First Lieutenant', tier: 'Officer', minScore: 180_000, color: '#0ea5e9', patch: '★★', medals: 3, pins: 5, description: 'Seasoned combat leader with multiple confirmed mission successes.', gamification: { creditsMultiplier: 1.4, scoreMultiplier: 1.25, unlocks: ['reduced_bounty_penalty'] } },
  { id: 'O3', code: 'CPT', title: 'Captain', tier: 'Officer', minScore: 260_000, color: '#0284c7', patch: '★★★', medals: 4, pins: 5, description: 'Squadron Commander. Responsible for mission-critical deployments.', gamification: { creditsMultiplier: 1.6, scoreMultiplier: 1.35, unlocks: ['command_bonus_missions'] } },
  { id: 'O4', code: 'MAJ', title: 'Major', tier: 'Officer', minScore: 380_000, color: '#facc15', patch: '★◆', medals: 4, pins: 6, description: 'Tactical analyst and high-orbit deployment coordinator.', gamification: { creditsMultiplier: 1.8, scoreMultiplier: 1.5, unlocks: ['increased_market_visibility'] } },
  { id: 'O5', code: 'LTC', title: 'Lieutenant Colonel', tier: 'Officer', minScore: 550_000, color: '#fbbf24', patch: '★★◆', medals: 5, pins: 6, description: 'Battalion-level commander managing multi-sector campaigns.', gamification: { creditsMultiplier: 2.0, scoreMultiplier: 1.7, unlocks: ['elite_contracts'] } },
  { id: 'O6', code: 'COL', title: 'Colonel', tier: 'Officer', minScore: 800_000, color: '#eab308', patch: '★★★◆', medals: 5, pins: 7, description: 'Regimental leader. Commands entire Delta units.', gamification: { creditsMultiplier: 2.2, scoreMultiplier: 1.9, unlocks: ['command_market_influence'] } },

  // Flag Officers
  { id: 'O7', code: 'BG', title: 'Brigadier General', tier: 'Flag', minScore: 1_200_000, color: '#f97316', patch: '✦', medals: 6, pins: 7, description: 'First-tier Flag Officer. Strategic oversight of planetary defense.', gamification: { creditsMultiplier: 2.5, scoreMultiplier: 2.1, unlocks: ['flagship_contracts'] } },
  { id: 'O8', code: 'MG', title: 'Major General', tier: 'Flag', minScore: 1_800_000, color: '#fb923c', patch: '✦✦', medals: 6, pins: 8, description: 'Force projection expert. Manages deep-space battle groups.', gamification: { creditsMultiplier: 3.0, scoreMultiplier: 2.4, unlocks: ['strategic_bounties'] } },
  { id: 'O9', code: 'LTG', title: 'Lieutenant General', tier: 'Flag', minScore: 2_600_000, color: '#f97316', patch: '✦✦✦', medals: 7, pins: 8, description: 'High Command member. Architect of galactic security protocols.', gamification: { creditsMultiplier: 3.5, scoreMultiplier: 2.8, unlocks: ['global_market_discount'] } },
  { id: 'O10', code: 'GEN', title: 'Fleet General', tier: 'Flag', minScore: 4_000_000, color: '#ea580c', patch: '✦✦✦✦', medals: 8, pins: 9, description: 'The pinnacle of military achievement. Supreme Fleet authority.', gamification: { creditsMultiplier: 4.0, scoreMultiplier: 3.2, unlocks: ['fleet_commander_rewards'] } },

  // Supreme Command
  { id: 'CINC', code: 'CINC', title: 'Commander in Chief', tier: 'Supreme', minScore: 8_000_000, color: '#fde047', patch: '✪✪✪', medals: 12, pins: 12, description: 'The President of the United Terran Coalition. The ultimate authority over all SpaceForce assets.', gamification: { creditsMultiplier: 5.0, scoreMultiplier: 4.0, unlocks: ['creator_channel', 'legendary_contracts'] } }
];

export function getRankForStats(stats = {}) {
  const totalScore = Number(stats.totalScore || 0);
  const highScore = Number(stats.highScore || 0);
  const effectiveScore = Math.max(totalScore, highScore);

  let best = RANKS[0];
  for (const rank of RANKS) {
    if (effectiveScore >= rank.minScore) {
      best = rank;
    } else {
      break;
    }
  }
  return best;
}