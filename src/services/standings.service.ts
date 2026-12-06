import { standings } from '../data/standings.data.js';
import type { TeamStanding } from '../models/team.model.js';

export function getStandings(limit: number): TeamStanding[] {
  return standings.slice(0, limit);
}

function normalizeName(name: string): string {
  return name
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export function getTeam(name: string): TeamStanding | undefined {
  const normalizedName = normalizeName(name);

  return standings.find(
    (standing) => normalizeName(standing.team) === normalizedName,
  );
}
