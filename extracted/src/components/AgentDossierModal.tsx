import { useEffect, useState } from 'react';
import { ArrowRight, Check, Copy, Sparkles, Star } from 'lucide-react';
import type { AgentProfile } from '../data/agents';
import { formatTasks } from '../data/roster';
import { Badge, Button, Dialog } from '@/components/ui';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AgentWindow } from './AgentWindow';

interface AgentDossierModalProps {
  agent: AgentProfile | null;
  onClose: () => void;
  onDeployClick: () => void;
}

export function AgentDossierModal({ agent, onClose, onDeployClick }: AgentDossierModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => setCopied(false), [agent]);

  const copyPrompt = () => {
    if (!agent) return;
    navigator.clipboard?.writeText(agent.samplePrompt);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <Dialog open={agent !== null} onClose={onClose} labelledBy="dossier-title" className="max-w-[640px]">
      {agent && (
        <div className="p-6 sm:p-8">
          <div className="flex flex-col items-start gap-6 sm:flex-row">
            <AgentWindow agent={agent} size="lg" active className="w-[120px] flex-shrink-0 sm:w-[138px]" />

            <div className="min-w-0 flex-1 pr-8">
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <Badge variant="outline" size="xs">
                  Seat {agent.seat}
                </Badge>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-brand-orange">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-orange" />
                  {agent.status}
                </span>
              </div>
              <h2 id="dossier-title" className="text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-3xl">
                {agent.role}
              </h2>
              <p className="mb-3 mt-0.5 text-sm font-medium italic">
                <span className="text-brand-gradient pr-1">GUIDESOFT Specialist — {agent.name}</span>
              </p>
              <p className="text-sm leading-relaxed text-muted">{agent.fullDesc}</p>

              {(agent.department || agent.focus || agent.rating) && (
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {agent.department && (
                    <Badge variant="glow" size="xs">
                      {agent.gate ? `${agent.gate} · ` : ''}
                      {agent.department}
                    </Badge>
                  )}
                  {agent.focus && <Badge size="sm">{agent.focus}</Badge>}
                  {agent.rating && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-muted">
                      <Star className="h-3 w-3 fill-brand-orange text-brand-orange" aria-hidden="true" />
                      {agent.rating.toFixed(1)} · {formatTasks(agent.tasks)} tasks
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>

          <Tabs defaultValue="specialties" className="mt-6 border-t border-border pt-5">
            <TabsList className="mb-1">
              <TabsTrigger value="specialties">Specialties</TabsTrigger>
              <TabsTrigger value="assignment">Assignment</TabsTrigger>
            </TabsList>

            <TabsContent value="specialties">
              <h3 className="mb-3 text-[11px] font-bold uppercase tracking-[0.14em] text-subtle">Core specialties</h3>
              <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {agent.capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-2.5 text-sm text-foreground">
                    <span className="mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-brand-gradient">
                      <Check className="h-2.5 w-2.5 text-white" strokeWidth={3} />
                    </span>
                    <span className="leading-snug">{cap}</span>
                  </li>
                ))}
              </ul>
            </TabsContent>

            <TabsContent value="assignment">
              <div className="rounded-xl border border-border bg-white/[0.03] p-4">
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.12em] text-subtle">
                    <Sparkles className="h-3.5 w-3.5 text-brand-orange" />
                    Sample assignment
                  </span>
                  <button
                    type="button"
                    onClick={copyPrompt}
                    className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-semibold text-foreground transition-colors hover:text-brand-orange"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-brand-orange" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" /> Copy
                      </>
                    )}
                  </button>
                </div>
                <p className="text-sm font-medium leading-relaxed text-foreground">“{agent.samplePrompt}”</p>
              </div>
            </TabsContent>
          </Tabs>

          <div className="mt-6 flex flex-col items-center justify-between gap-3 sm:flex-row">
            <span className="text-xs text-subtle">Included in the GUIDESOFT desktop crew · guideitsol.com</span>
            <Button
              className="w-full sm:w-auto"
              onClick={() => {
                onClose();
                onDeployClick();
              }}
            >
              Hire {agent.name.split(' ')[0]} <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </Dialog>
  );
}
