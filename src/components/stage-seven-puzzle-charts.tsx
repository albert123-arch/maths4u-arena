import { bands, bandLabel, teams, times, type Team } from "@/lib/stage7-puzzle-data";
import styles from "./stage-seven-puzzle.module.css";

type Rows = Record<Team, number[]>;

export function FrequencyChart({ data, dots, step }: {data: Rows; dots:boolean; step:number}) {
  const key = dots ? "One symbol represents one player" : "Each grid step represents " + step + (step === 1 ? " player" : " players");
  const description = bands.map((start,i) => bandLabel(start) + " seconds, A " + data.A[i] + ", B " + data.B[i]).join(". ");
  return <figure className={styles.figure}>
    <svg viewBox="0 0 340 240" role="img" aria-label={key + ". " + description}>
      <text x="8" y="16">Players</text>
      {Array.from({length:6/step+1}, (_,i) => i*step).map(n => <g key={n} transform={`translate(32 ${186-26*n})`}>
        <text x="-9" y="5" textAnchor="end">{n}</text>
        <path d="M0 0H300" className={styles.line} opacity={n ? .3 : 1} />
      </g>)}
      {bands.map((start,i) => <g key={start} transform={`translate(${69+75*i} 0)`}>
        <text x="0" y="207" textAnchor="middle">{bandLabel(start)}</text>
        {teams.map((team,t) => {
          const count = data[team][i];
          return <g key={team} transform={`translate(${t ? 13 : -13} 186)`}
            className={t ? styles.outline : styles.solid}>
            {dots ? Array.from({length:count}, (_,k) => t
              ? <rect key={k} x="-7" y={-20-26*k} width="14" height="14" />
              : <circle key={k} cy={-13-26*k} r="7" />)
              : count > 0 && <rect x="-10" y={-26*count} width="20" height={26*count} />}
          </g>;
        })}
      </g>)}
      <text x="180" y="232" textAnchor="middle">Time (seconds)</text>
    </svg>
    <figcaption>Team A · {dots ? "filled circles" : "solid bars"} &nbsp; Team B · {dots ? "open squares" : "outlined bars"}. {key}.</figcaption>
  </figure>;
}

export function TimePlot({ data, wide = false }: {data:Rows; wide?:boolean}) {
  const max = wide ? 100 : 40;
  const x = (value:number) => 38 + (value-20)*280/(max-20);
  const ticks = wide ? [20,40,60,80,100] : [20,25,30,35,40];
  return <svg viewBox="0 0 340 130" className={styles.plot} role="img"
    aria-label={teams.map(t => "Team "+t+" times in seconds: "+data[t].join(", ")).join(". ")}>
    {teams.map((team,i) => <g key={team} transform={`translate(0 ${24+40*i})`}>
      <text x="10" y="5">{team}</text>
      <path className={styles.line} d="M38 0H318" opacity=".35" />
      {data[team].map((n,k) => {
        const row = wide ? data[team].filter(v => v<n && v<40).length % 3 : 1;
        return <circle key={k} cx={x(n)} cy={wide && n<40 ? 11*(row-1) : 0} r={wide?4:5}
          className={i ? styles.outline : styles.solid} />;
      })}
    </g>)}
    <path className={styles.line} d="M38 82H318" />
    {ticks.map(n => <g key={n} transform={`translate(${x(n)} 82)`}>
      <path d="M0 0v5" className={styles.line}/><text textAnchor="middle" y="22">{n}</text>
    </g>)}
    <text x="178" y="125" textAnchor="middle">Time (seconds)</text>
  </svg>;
}

export function Poster({ baseline }: {baseline:number}) {
  const x = (value:number) => 43 + (value-baseline)*252/(35-baseline);
  const ticks = baseline ? [25,30,35] : [0,5,10,15,20,25,30,35];
  return <svg viewBox="0 0 340 158" role="img" className={styles.plot}
    aria-label={`Slowest times. A 35 seconds, B 30 seconds. Scale starts at ${baseline} seconds.`}>
    <text x="6" y="16">Slowest finish (seconds)</text>
    {teams.map((team,i) => {
      const end = Math.max(...times[team]);
      return <g key={team} transform={`translate(0 ${30+42*i})`}>
        <text x="9" y="20">{team}</text>
        <rect x="43" width={x(end)-43} height="26" className={i ? styles.outline : styles.solid} />
        <text x={x(end)+6} y="20">{end}</text>
      </g>;
    })}
    <path className={styles.line} d="M43 25V112H295" />
    {ticks.map(n => <g key={n} transform={`translate(${x(n)} 112)`}>
      <path className={styles.line} d="M0 0v6" /><text textAnchor="middle" y="24">{n}</text>
    </g>)}
  </svg>;
}
