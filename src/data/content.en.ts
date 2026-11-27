import type { Content } from './types';
import { repos, skills } from './shared';

const content: Content = {
  about: [
    'I’m a software engineer trained in Spain and the UK, working across the full stack: backend services, frontends and the databases underneath them.',
    'I’m drawn to systems where reliability and data integrity are the point, not an afterthought — and to problems with a quantitative side, where you can measure whether the design actually works.',
    'I’m based in Madrid, available immediately, and looking for a junior role in a strong engineering team where I can keep learning from people who care about doing things properly.',
  ],
  projects: [
    {
      slug: 'asterion-one',
      name: 'Asterion One',
      context: 'Satellite operations simulator · Final Year Project · 2025–2026',
      summary:
        'A desk-scale satellite mission: Python flight software, a Node.js ground segment on PostgreSQL, a React operator console and a NumPy digital twin, running as one coherent system on commodity hardware.',
      highlights: [
        'DTN-style store-and-forward telemetry over WebSockets: an on-disk queue, sequence IDs and cumulative ACKs replay everything held during link outages — zero messages lost or duplicated in fault-injection tests.',
        'FDIR state machine (BOOT / NOMINAL / SAFE / CRITICAL): recovery to SAFE and escalation to CRITICAL verified in simulated reboots.',
        'First-order RC thermal model in the digital twin that warns 15+ minutes ahead of a breach, with a plain-language rationale.',
        '374 automated tests (pytest + Jest) running on GitHub Actions CI.',
      ],
      stack: ['Python', 'NumPy', 'Node.js', 'WebSockets', 'React', 'PostgreSQL', 'Docker'],
      repo: repos.asterion,
      caseStudy: 'projects/asterion-one/',
      featured: true,
    },
    {
      slug: 'padeliox',
      name: 'Padeliox',
      context: 'Padel court booking platform · Higher Diploma final project (solo) · 2025',
      summary:
        'A full booking platform for padel courts, with user accounts, real payments in test mode and an admin side — built end to end on my own.',
      highlights: [
        'REST API (MVC, Sequelize, MySQL 8) for users, courts, bookings and payments.',
        'Stripe Checkout: a booking is only created after the server checks that the session is paid, and repeated confirmations return the existing booking instead of creating a duplicate.',
        'JWT access + refresh tokens (refresh tokens stored server-side and revoked on logout), bcrypt password hashing.',
        'Overlap control that rejects conflicting bookings with HTTP 409.',
      ],
      stack: ['Node.js', 'Express', 'React', 'MySQL', 'Stripe'],
      repo: repos.padeliox,
      featured: true,
    },
  ],
  experience: [
    {
      role: 'Software Engineer Intern',
      company: 'Getecom',
      companyNote: 'Telecommunications',
      location: 'Madrid',
      period: 'Feb – Jun 2025',
      datetime: { start: '2025-02', end: '2025-06' },
      bullets: [
        'Built internal network-monitoring dashboards (Python, Django, React) giving a single, unified view of device status and metrics.',
        'Implemented and optimised the Django REST APIs that serve network telemetry to those dashboards.',
        'Wrote unit and integration tests so that deployments to staging stayed stable.',
      ],
    },
  ],
  education: [
    {
      title: 'BSc (Hons) Software Engineering — First Class Honours',
      school: 'York St John University',
      location: 'York, UK',
      period: 'Sep 2025 – Jun 2026',
      details: [
        'Direct entry into the final year.',
        'Modules: Cloud Computing Security and Compliance, Software and Web Security, Software Testing, Internet of Things.',
      ],
    },
    {
      title: 'Higher Technician in Web Application Development (CFGS DAW, EQF 5)',
      school: 'Instituto Nebrija',
      location: 'Madrid',
      period: 'Sep 2023 – Jun 2025',
      details: ['GPA 8.23 / 10.'],
    },
  ],
  skills: {
    ...skills,
    spoken: ['Spanish — native', 'English — full professional proficiency'],
  },
  asterion: {
    title: 'Asterion One',
    subtitle: 'A desk-scale satellite mission: resilient flight software, intermittent links and a predictive digital twin.',
    description:
      'Case study: Asterion One, a satellite operations simulator with Python flight software, a Node.js/PostgreSQL ground segment, a React console and a NumPy digital twin.',
    problem: [
      'The software that keeps a satellite alive has to cope with things most web apps never see: the link to the ground disappears for most of the orbit, a crashed process can’t be fixed by hand, and operators need to know about a problem before it happens — and why.',
      'Industrial mission simulators that train engineers for this cost from six to seven figures, while open-source tools are fragmented. My Final Year Project asked how much of that operational rigour can be reproduced on a Raspberry-Pi-class machine with only open-source tools.',
    ],
    layers: [
      {
        name: 'Flight software',
        tech: 'Python 3.11 · systemd',
        text: 'FDIR state machine, watchdog recovery, telemetry generation, on-disk queue and Ed25519 command verification.',
      },
      {
        name: 'Ground segment',
        tech: 'Node.js · Express · PostgreSQL',
        text: 'REST API and WebSocket gateway, command planning and a hash-chained, tamper-evident audit log.',
      },
      {
        name: 'Operator console',
        tech: 'React · Vite',
        text: 'Five dashboard views, including a contact-window pass planner and browser-side command signing.',
      },
      {
        name: 'Digital twin',
        tech: 'Python · NumPy',
        text: 'First-order RC thermal and state-of-charge models that forecast 30 minutes ahead and explain each alert.',
      },
    ],
    decisions: [
      {
        title: 'DTN semantics without the heavyweight stack',
        text: 'Instead of a full Bundle Protocol implementation, telemetry goes through a persistent FIFO on disk with monotonically increasing sequence IDs. The ground acknowledges cumulatively, so after an outage the flight side simply replays everything above the last ACK — and duplicates are discarded by sequence number.',
      },
      {
        title: 'An explicit, testable state machine',
        text: 'Fault protection is a four-state machine (BOOT, NOMINAL, SAFE, CRITICAL) with named transitions. If the process dies, systemd restarts it straight into SAFE; repeated watchdog restarts escalate to CRITICAL instead of looping forever.',
      },
      {
        title: 'Physics over black boxes',
        text: 'The digital twin uses a first-order RC thermal model rather than an opaque ML model, so every alert comes with a causal explanation: load, temperature slope, threshold and predicted breach time.',
      },
      {
        title: 'Evidence you can re-run',
        text: 'A fault-injection CLI (network outage, process kill, bad signature, thermal spike) drives every experiment, and every result is reproducible from documented commands, backed by pytest and Jest suites on CI.',
      },
    ],
    results: [
      { value: '0', label: 'messages lost or duplicated during a 120 s simulated outage (20 queued, 20 replayed)' },
      { value: '215 ms', label: 'p95 command latency, against a 2,000 ms requirement' },
      { value: '15.6 ms', label: 'to re-enter SAFE after the flight process was killed (requirement: ≤ 3 s)' },
      { value: '≥ 15 min', label: 'thermal breach warning lead time in gate tests, with human-readable rationale' },
      { value: '374', label: 'automated tests across ~12,000 lines of code' },
    ],
    resultsNote:
      'Three of the four fault-injection scenarios passed cleanly. The signed-command scenario was marked partial: the audit chain stayed valid, but the run exposed a distributed-observability gap that I documented as a finding rather than hide.',
    stack: ['Python', 'NumPy', 'Node.js', 'Express', 'WebSockets', 'React', 'PostgreSQL', 'Docker', 'GitHub Actions'],
    repo: repos.asterion,
  },
};

export default content;
