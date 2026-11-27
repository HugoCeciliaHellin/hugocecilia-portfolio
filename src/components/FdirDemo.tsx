import { useReducer, useRef, useEffect } from 'react';

type State = 'BOOT' | 'NOMINAL' | 'SAFE' | 'CRITICAL';
type Lang = 'en' | 'es';

const MAX_WD_RESTARTS = 3; // same threshold as the flight software config

const text = {
  en: {
    inject: 'Inject fault',
    recover: 'Recover',
    reset: 'Reset',
    state: 'Current state',
    restarts: 'Watchdog restarts',
    log: 'Event log',
    hint: {
      NOMINAL: 'All subsystems nominal. Full-rate telemetry.',
      SAFE: 'Degraded but alive: reduced telemetry, commands queued to disk.',
      CRITICAL: 'Operations ceased. Needs an operator-commanded reboot.',
      BOOT: 'Running self-test…',
    },
    ev: {
      boot: 'System boot initiated',
      selfTest: 'Self-test passed',
      faults: ['Fault detected: CPU temperature above limit', 'Fault detected: battery SoC below threshold', 'Fault detected: memory usage above limit'],
      wd: (n: number) => `Process killed → systemd restart in RECOVERY_MODE=SAFE (restart #${n})`,
      escalate: (n: number) => `Escalation: ${n} watchdog restarts > ${MAX_WD_RESTARTS}`,
      cleared: 'All faults cleared, stability timer expired',
      reboot: 'Operator-commanded reboot',
    },
  },
  es: {
    inject: 'Inyectar fallo',
    recover: 'Recuperar',
    reset: 'Reiniciar',
    state: 'Estado actual',
    restarts: 'Reinicios del watchdog',
    log: 'Registro de eventos',
    hint: {
      NOMINAL: 'Todos los subsistemas en orden. Telemetría a frecuencia completa.',
      SAFE: 'Degradado pero vivo: telemetría reducida y comandos encolados en disco.',
      CRITICAL: 'Operaciones detenidas. Requiere un reinicio ordenado por el operador.',
      BOOT: 'Ejecutando autotest…',
    },
    ev: {
      boot: 'Arranque del sistema',
      selfTest: 'Autotest superado',
      faults: ['Fallo detectado: temperatura de CPU por encima del límite', 'Fallo detectado: carga de batería por debajo del umbral', 'Fallo detectado: uso de memoria por encima del límite'],
      wd: (n: number) => `Proceso caído → systemd lo reinicia en RECOVERY_MODE=SAFE (reinicio n.º ${n})`,
      escalate: (n: number) => `Escalado: ${n} reinicios del watchdog > ${MAX_WD_RESTARTS}`,
      cleared: 'Fallos resueltos, temporizador de estabilidad cumplido',
      reboot: 'Reinicio ordenado por el operador',
    },
  },
} as const;

interface Entry {
  t: number;
  from: State | null;
  to: State;
  msg: string;
}
interface Model {
  state: State;
  restarts: number;
  faultIdx: number;
  clock: number;
  log: Entry[];
}
type Action = { type: 'inject' } | { type: 'recover' } | { type: 'reset' };

function initial(lang: Lang): Model {
  const L = text[lang].ev;
  return {
    state: 'NOMINAL',
    restarts: 0,
    faultIdx: 0,
    clock: 2,
    log: [
      { t: 0, from: null, to: 'BOOT', msg: L.boot },
      { t: 2, from: 'BOOT', to: 'NOMINAL', msg: L.selfTest },
    ],
  };
}

function makeReducer(lang: Lang) {
  const L = text[lang].ev;
  return (m: Model, a: Action): Model => {
    const push = (entries: Omit<Entry, 't'>[], dt: number) => {
      let clock = m.clock;
      const stamped = entries.map((e) => ({ ...e, t: (clock += dt) }));
      return { clock, log: [...m.log, ...stamped].slice(-30) };
    };
    switch (a.type) {
      case 'reset':
        return initial(lang);
      case 'inject': {
        if (m.state === 'NOMINAL') {
          const msg = L.faults[m.faultIdx % L.faults.length];
          return { ...m, state: 'SAFE', faultIdx: m.faultIdx + 1, ...push([{ from: 'NOMINAL', to: 'SAFE', msg }], 7) };
        }
        if (m.state === 'SAFE') {
          const n = m.restarts + 1;
          if (n > MAX_WD_RESTARTS) {
            return { ...m, state: 'CRITICAL', restarts: n, ...push([{ from: 'SAFE', to: 'CRITICAL', msg: L.escalate(n) }], 3) };
          }
          return { ...m, restarts: n, ...push([{ from: 'SAFE', to: 'SAFE', msg: L.wd(n) }], 3) };
        }
        return m;
      }
      case 'recover': {
        if (m.state === 'SAFE') {
          return { ...m, state: 'NOMINAL', restarts: 0, ...push([{ from: 'SAFE', to: 'NOMINAL', msg: L.cleared }], 30) };
        }
        if (m.state === 'CRITICAL') {
          return {
            ...m,
            state: 'NOMINAL',
            restarts: 0,
            ...push(
              [
                { from: 'CRITICAL', to: 'BOOT', msg: L.reboot },
                { from: 'BOOT', to: 'NOMINAL', msg: L.selfTest },
              ],
              5,
            ),
          };
        }
        return m;
      }
    }
  };
}

const STATES: State[] = ['BOOT', 'NOMINAL', 'SAFE', 'CRITICAL'];
const tone: Record<State, string> = {
  BOOT: 'var(--color-muted)',
  NOMINAL: 'var(--color-accent)',
  SAFE: 'var(--color-warn)',
  CRITICAL: 'var(--color-danger)',
};

const met = (s: number) => {
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return `T+${mm}:${ss}`;
};

export default function FdirDemo({ lang }: { lang: Lang }) {
  const T = text[lang];
  const [m, dispatch] = useReducer(makeReducer(lang), lang, initial);
  const logRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = logRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [m.log.length]);

  return (
    <div className="card p-5 sm:p-6">
      <div className="grid gap-6 sm:grid-cols-[1fr_auto] sm:items-start">
        <div>
          <p className="label">{T.state}</p>
          <p className="mt-2 font-mono text-3xl font-bold" style={{ color: tone[m.state] }} aria-live="polite" aria-atomic="true">
            {m.state}
          </p>
          <p className="mt-2 text-sm text-muted">{T.hint[m.state]}</p>
        </div>
        <div className="sm:text-right">
          <p className="label">{T.restarts}</p>
          <p className="mt-2 font-mono text-xl tabular-nums text-ink">
            {Math.min(m.restarts, MAX_WD_RESTARTS + 1)} / {MAX_WD_RESTARTS}
          </p>
        </div>
      </div>

      <ol className="mt-6 grid grid-cols-4 gap-2" aria-hidden="true">
        {STATES.map((s) => {
          const active = s === m.state;
          return (
            <li
              key={s}
              className="rounded-md border px-2 py-2 text-center font-mono text-[0.7rem] tracking-[0.1em] transition-colors"
              style={{
                borderColor: active ? tone[s] : 'var(--color-line)',
                color: active ? tone[s] : 'var(--color-dim)',
                background: active ? 'var(--color-bg)' : 'transparent',
              }}
            >
              {s}
            </li>
          );
        })}
      </ol>

      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" className="btn" onClick={() => dispatch({ type: 'inject' })} disabled={m.state === 'CRITICAL'}>
          {T.inject}
        </button>
        <button type="button" className="btn btn-primary" onClick={() => dispatch({ type: 'recover' })} disabled={m.state === 'NOMINAL'}>
          {T.recover}
        </button>
        <button type="button" className="btn ml-auto" onClick={() => dispatch({ type: 'reset' })}>
          {T.reset}
        </button>
      </div>

      <p className="label mt-6" id="fdir-log-label">
        {T.log}
      </p>
      <ol
        ref={logRef}
        aria-labelledby="fdir-log-label"
        tabIndex={0}
        className="mt-2 max-h-56 overflow-y-auto rounded-md border border-line bg-bg p-3 font-mono text-xs leading-relaxed"
      >
        {m.log.map((e, i) => (
          <li key={i} className="flex gap-3">
            <span className="shrink-0 text-dim tabular-nums">{met(e.t)}</span>
            <span className="shrink-0" style={{ color: tone[e.to] }}>
              {e.from && e.from !== e.to ? `${e.from}→${e.to}` : e.to}
            </span>
            <span className="text-muted">{e.msg}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
