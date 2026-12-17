export const SLOTS = [[7.5,3],[2,3],[2,0],[2,-3],[7.5,-3],[7.5,0]];
export const side = (team: number) => team === 0 ? -1 : 1;
export class Match {
  score = [0,0]; sets = [0,0]; serving = 0; time = 0; winner = -1;
  /** Returns true when the serve changes hands, so the winner rotates. */
  point(team: number) {
    const sideOut = team !== this.serving; this.serving = team; this.score[team]++;
    const target = this.sets[0] + this.sets[1] === 2 ? 15 : 25;
    if (this.score[team] >= target && this.score[team] - this.score[1-team] >= 2) {
      this.sets[team]++; this.score = [0,0];
      if (this.sets[team] === 2) this.winner = team;
    }
    return sideOut;
  }
}
