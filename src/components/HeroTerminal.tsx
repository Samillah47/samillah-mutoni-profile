import { useState, FormEvent } from 'react';
import { Terminal } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface TerminalEntry {
  command: string;
  output: string[];
}

const PRESET_COMMANDS = ['whoami', 'stack', 'focus', 'projects', 'contact'] as const;

function resolveCommand(raw: string): string[] | 'CLEAR' {
  const cmd = raw.trim().toLowerCase();
  if (cmd === 'clear') {
    return 'CLEAR';
  }
  if (cmd === 'whoami') {
    return [
      `${PROFILE.fullName} — ${PROFILE.title}`,
      `B.Sc. Software Engineering (AUCA, Nov 2026) · ${PROFILE.location}`,
    ];
  }
  if (cmd === 'stack') {
    return [
      'Backend  : Java, Spring Boot, Python, Django, DRF, Hibernate',
      'Frontend : React, TypeScript, JavaScript, Tailwind CSS',
      'Data/Ops : PostgreSQL, MySQL, Redis, Docker, Traefik, Nginx, AWS S3',
    ];
  }
  if (cmd === 'focus') {
    return [
      'Primary focus: Backend engineering, RESTful API design,',
      'relational database architecture, and full-stack delivery.',
    ];
  }
  if (cmd === 'projects') {
    return [
      'MedDelivery · EcoTrace Rwanda (Code 1001) · LINK (Hackathon)',
      'ParkSphere · DevOps Deployment System · SecureNet',
    ];
  }
  if (cmd === 'contact') {
    return [
      `Email    : ${PROFILE.email}`,
      `Location : ${PROFILE.location}`,
    ];
  }
  if (cmd === 'help') {
    return [
      'Available commands: whoami, stack, focus, projects, contact, clear',
    ];
  }
  return [`Command not found: "${raw.trim()}". Try "help" or click a preset below.`];
}

export default function HeroTerminal() {
  const [history, setHistory] = useState<TerminalEntry[]>([
    {
      command: 'whoami',
      output: [
        `${PROFILE.fullName} — ${PROFILE.title}`,
        `Backend engineering, scalable APIs & full-stack delivery · ${PROFILE.location}`,
      ],
    },
  ]);
  const [input, setInput] = useState('');

  const runCommand = (cmd: string) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;
    const result = resolveCommand(trimmed);
    if (result === 'CLEAR') {
      setHistory([]);
      return;
    }
    setHistory((prev) => [...prev.slice(-2), { command: trimmed, output: result }]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  return (
    <div className="mt-8 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950/90 overflow-hidden shadow-sm">
      <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 bg-zinc-100/70 dark:bg-zinc-900/70 px-4 py-2">
        <div className="flex items-center gap-2 text-xs font-medium text-zinc-600 dark:text-zinc-400">
          <Terminal className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
          <span>Interactive Profile Shell</span>
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto">
          {PRESET_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => runCommand(cmd)}
              className="rounded px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 font-mono text-xs leading-relaxed text-zinc-700 dark:text-zinc-300 space-y-2.5 max-h-44 overflow-y-auto">
        {history.length === 0 ? (
          <p className="text-zinc-500">Terminal cleared. Type &quot;help&quot; or select a command above.</p>
        ) : (
          history.map((entry, idx) => (
            <div key={`${entry.command}-${idx}`} className="space-y-1">
              <div className="flex items-center gap-2 text-zinc-900 dark:text-zinc-100">
                <span className="text-blue-600 dark:text-blue-400 select-none">$</span>
                <span>{entry.command}</span>
              </div>
              {entry.output.map((line, i) => (
                <div key={i} className="pl-4 text-zinc-600 dark:text-zinc-400">
                  {line}
                </div>
              ))}
            </div>
          ))
        )}

        <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-1 border-t border-zinc-100 dark:border-zinc-900">
          <label htmlFor="hero-terminal-input" className="text-blue-600 dark:text-blue-400 select-none">
            $
          </label>
          <input
            id="hero-terminal-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a command (help, stack, projects)..."
            aria-label="Developer terminal command input"
            className="w-full bg-transparent text-xs text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none"
          />
        </form>
      </div>
    </div>
  );
}
