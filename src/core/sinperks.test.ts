import { describe, expect, it } from 'vitest';
import { Game } from './game';
import { PLAY_MODE_IDS } from './modes';

/** Sube de nivel sumando las líneas que faltan (sin jugar piezas). */
function levelUp(g: Game, times = 1) {
  for (let i = 0; i < times; i++) (g as unknown as { addLevelProgress(n: number): void }).addLevelProgress(g.linesNeeded());
}

describe('modo sin mejoras (oculto)', () => {
  it('no sale en el selector de la portada', () => {
    expect(PLAY_MODE_IDS).not.toContain('sinperks');
  });

  it('sube de nivel sin cartas, hiperperk ni recargas', () => {
    const g = new Game();
    g.start(0x5150, 'sinperks');
    expect(g.rerolls).toBe(0);
    levelUp(g, 6);
    expect(g.level).toBe(7);
    expect(g.pendingLevelUps).toBe(0);
    expect(g.state).toBe('playing');
    expect(g.hyper).toBeNull();
    expect(g.choices).toHaveLength(0);
  });

  it('la repetición guarda el modo sin mejoras', () => {
    const g = new Game();
    g.start(0x5150, 'sinperks');
    expect(g.replay().mode).toBe('sinperks');
  });
});
