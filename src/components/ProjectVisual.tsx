import { useState } from 'react';
import {
  Activity,
  Car,
  Container,
  Globe2,
  Pill,
  QrCode,
  ShieldAlert,
} from 'lucide-react';
import { ProjectItem } from '../types/portfolio';

interface ProjectVisualProps {
  project: ProjectItem;
  compact?: boolean;
}

export default function ProjectVisual({ project, compact = false }: ProjectVisualProps) {
  const [imgError, setImgError] = useState(false);

  if (project.screenshotUrl && !imgError) {
    return (
      <div
        className={`relative w-full overflow-hidden bg-zinc-100 dark:bg-zinc-950 ${
          compact ? 'aspect-[16/10]' : 'aspect-[16/9]'
        }`}
      >
        <img
          src={project.screenshotUrl}
          alt={`${project.title} preview`}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover object-center"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full overflow-hidden border-b border-zinc-200 dark:border-zinc-800 bg-zinc-100/70 dark:bg-zinc-950 ${
        compact ? 'aspect-[16/10]' : 'aspect-[16/9]'
      }`}
    >
      {/* Subtle blueprint grid */}
      <div
        aria-hidden="true"
        className="bg-architectural-grid absolute inset-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.14),transparent_60%)]"
      />

      <div className="relative flex h-full w-full flex-col justify-between p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2 text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
          <span>
            {project.visualKind === 'devops'
              ? 'INFRASTRUCTURE TOPOLOGY'
              : project.visualKind === 'securenet'
                ? 'ML DETECTION PIPELINE'
                : 'SYSTEM ARCHITECTURE'}
          </span>
          <span>{project.technologies.slice(0, 2).join(' · ')}</span>
        </div>

        {/* Tailored domain schematic */}
        {project.visualKind === 'meddelivery' && (
          <div className="my-auto grid grid-cols-3 gap-2 sm:gap-3 items-center">
            <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-900/90 p-2.5">
              <Pill className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <p className="mt-1.5 text-[11px] font-semibold text-zinc-900 dark:text-zinc-100">
                Patient &amp; Pharmacy
              </p>
              <p className="text-[10px] text-zinc-500 dark:text-zinc-400">React Native + Web</p>
            </div>
            <div className="rounded-lg border border-blue-600/40 bg-white/95 dark:bg-zinc-900 p-2.5">
              <p className="font-mono text-[10px] text-blue-600 dark:text-blue-400">REST + JWT</p>
              <p className="mt-1 text-[11px] font-semibold text-zinc-900 dark:text-zinc-100">
                Spring Boot Core
              </p>
              <p className="text-[10px] text-zinc-500 dark:text-zinc-400">Order &amp; Stock API</p>
            </div>
            <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-900/90 p-2.5">
              <p className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">Data Layer</p>
              <p className="mt-1 text-[11px] font-semibold text-zinc-900 dark:text-zinc-100">
                PostgreSQL · Redis
              </p>
              <p className="text-[10px] text-zinc-500 dark:text-zinc-400">Firebase · Docker</p>
            </div>
          </div>
        )}

        {project.visualKind === 'ecotrace' && (
          <div className="my-auto grid grid-cols-3 gap-2 sm:gap-3 items-center">
            <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-900/90 p-2.5">
              <p className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">Origin</p>
              <p className="mt-1 text-[11px] font-semibold text-zinc-900 dark:text-zinc-100">
                Farmers &amp; Co-ops
              </p>
              <p className="text-[10px] text-zinc-500 dark:text-zinc-400">Washing Stations</p>
            </div>
            <div className="rounded-lg border border-blue-600/40 bg-white/95 dark:bg-zinc-900 p-2.5">
              <QrCode className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <p className="mt-1.5 text-[11px] font-semibold text-zinc-900 dark:text-zinc-100">
                ZXing Batch QR
              </p>
              <p className="text-[10px] text-zinc-500 dark:text-zinc-400">Java Swing Desktop</p>
            </div>
            <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-900/90 p-2.5">
              <p className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">Persistence</p>
              <p className="mt-1 text-[11px] font-semibold text-zinc-900 dark:text-zinc-100">
                JDBC + SQLite
              </p>
              <p className="text-[10px] text-zinc-500 dark:text-zinc-400">Batch Trace Logs</p>
            </div>
          </div>
        )}

        {project.visualKind === 'link' && (
          <div className="my-auto grid grid-cols-3 gap-2 sm:gap-3 items-center">
            <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-900/90 p-2.5">
              <Globe2 className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <p className="mt-1.5 text-[11px] font-semibold text-zinc-900 dark:text-zinc-100">
                Multilingual NLP
              </p>
              <p className="text-[10px] text-zinc-500 dark:text-zinc-400">RW · SW · FR · EN</p>
            </div>
            <div className="rounded-lg border border-blue-600/40 bg-white/95 dark:bg-zinc-900 p-2.5">
              <p className="font-mono text-[10px] text-blue-600 dark:text-blue-400">Gemini API</p>
              <p className="mt-1 text-[11px] font-semibold text-zinc-900 dark:text-zinc-100">
                Intent Parser
              </p>
              <p className="text-[10px] text-zinc-500 dark:text-zinc-400">Corridor &amp; Amount</p>
            </div>
            <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-900/90 p-2.5">
              <p className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">Concept Layer</p>
              <p className="mt-1 text-[11px] font-semibold text-zinc-900 dark:text-zinc-100">
                Mobile Money
              </p>
              <p className="text-[10px] text-zinc-500 dark:text-zinc-400">Cross-Border Flow</p>
            </div>
          </div>
        )}

        {project.visualKind === 'parksphere' && (
          <div className="my-auto grid grid-cols-3 gap-2 sm:gap-3 items-center">
            <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-900/90 p-2.5">
              <Car className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <p className="mt-1.5 text-[11px] font-semibold text-zinc-900 dark:text-zinc-100">
                React Client
              </p>
              <p className="text-[10px] text-zinc-500 dark:text-zinc-400">OTP &amp; Sessions</p>
            </div>
            <div className="rounded-lg border border-blue-600/40 bg-white/95 dark:bg-zinc-900 p-2.5">
              <p className="font-mono text-[10px] text-blue-600 dark:text-blue-400">Spring MVC</p>
              <p className="mt-1 text-[11px] font-semibold text-zinc-900 dark:text-zinc-100">
                RESTful APIs
              </p>
              <p className="text-[10px] text-zinc-500 dark:text-zinc-400">PDF Reporting</p>
            </div>
            <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-900/90 p-2.5">
              <p className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">DAO Layer</p>
              <p className="mt-1 text-[11px] font-semibold text-zinc-900 dark:text-zinc-100">
                PostgreSQL
              </p>
              <p className="text-[10px] text-zinc-500 dark:text-zinc-400">Distributed State</p>
            </div>
          </div>
        )}

        {project.visualKind === 'devops' && (
          <div className="my-auto grid grid-cols-3 gap-2 sm:gap-3 items-center">
            <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-900/90 p-2.5">
              <p className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">Security Edge</p>
              <p className="mt-1 text-[11px] font-semibold text-zinc-900 dark:text-zinc-100">
                Firewall + HTTPS
              </p>
              <p className="text-[10px] text-zinc-500 dark:text-zinc-400">Linux Host</p>
            </div>
            <div className="rounded-lg border border-blue-600/40 bg-white/95 dark:bg-zinc-900 p-2.5">
              <Container className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <p className="mt-1.5 text-[11px] font-semibold text-zinc-900 dark:text-zinc-100">
                Traefik Proxy
              </p>
              <p className="text-[10px] text-zinc-500 dark:text-zinc-400">Load Balancing</p>
            </div>
            <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-900/90 p-2.5">
              <p className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">Containers</p>
              <p className="mt-1 text-[11px] font-semibold text-zinc-900 dark:text-zinc-100">
                Docker + Nginx
              </p>
              <p className="text-[10px] text-zinc-500 dark:text-zinc-400">Static &amp; Dynamic</p>
            </div>
          </div>
        )}

        {project.visualKind === 'securenet' && (
          <div className="my-auto grid grid-cols-3 gap-2 sm:gap-3 items-center">
            <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-900/90 p-2.5">
              <Activity className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <p className="mt-1.5 text-[11px] font-semibold text-zinc-900 dark:text-zinc-100">
                Traffic Flows
              </p>
              <p className="text-[10px] text-zinc-500 dark:text-zinc-400">Feature Extraction</p>
            </div>
            <div className="rounded-lg border border-blue-600/40 bg-white/95 dark:bg-zinc-900 p-2.5">
              <p className="font-mono text-[10px] text-blue-600 dark:text-blue-400">Supervised ML</p>
              <p className="mt-1 text-[11px] font-semibold text-zinc-900 dark:text-zinc-100">
                RF · XGB · LGBM
              </p>
              <p className="text-[10px] text-zinc-500 dark:text-zinc-400">Precision / F1 Eval</p>
            </div>
            <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-900/90 p-2.5">
              <ShieldAlert className="h-4 w-4 text-zinc-700 dark:text-zinc-300" />
              <p className="mt-1.5 text-[11px] font-semibold text-zinc-900 dark:text-zinc-100">
                Threat Dashboard
              </p>
              <p className="text-[10px] text-zinc-500 dark:text-zinc-400">Anomaly Alerts</p>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400">
          <span className="truncate">{project.subtitle}</span>
          <span className="font-mono shrink-0">Case Study</span>
        </div>
      </div>
    </div>
  );
}
