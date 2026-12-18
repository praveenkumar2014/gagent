import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ArrowDown, ArrowRight, Search } from 'lucide-react';
import { cn } from '@/utils/cn';
import type { AgentProfile } from './data/agents';
import type { NavAction } from './data/navigation';
import { Badge, Button, Container, SectionHeading, buttonVariants } from '@/components/ui';
import { AnimatedShinyText, BlurFade, DotPattern, Meteors, ShimmerButton } from '@/components/magicui';
import { Header } from './components/Header';
import { AppleIcon } from './components/AppleIcon';
import { AirplaneCrew } from './components/AirplaneCrew';
import { AgentRoster } from './components/AgentRoster';
import { RosterDirectory } from './components/RosterDirectory';
import { Footer } from './components/Footer';
import { AgentDossierModal } from './components/AgentDossierModal';
import { DownloadModal } from './components/DownloadModal';

interface DirectoryState {
  open: boolean;
  department: string;
  query: string;
}

export function App() {
  const [downloadOpen, setDownloadOpen] = useState(false);
  const [selectedAgent, setSelectedAgent] = useState<AgentProfile | null>(null);
  const [directory, setDirectory] = useState<DirectoryState>({ open: false, department: 'all', query: '' });

  const openDirectory = useCallback((department = 'all', query = '') => {
    setDirectory({ open: true, department, query });
  }, []);
  const closeDirectory = useCallback(() => setDirectory((d) => ({ ...d, open: false })), []);
  const openDownload = useCallback(() => setDownloadOpen(true), []);
  const closeDossier = useCallback(() => setSelectedAgent(null), []);
  const closeDownload = useCallback(() => setDownloadOpen(false), []);

  const handleNavigate = useCallback(
    (action: NavAction) => {
      switch (action.type) {
        case 'directory':
          openDirectory(action.department ?? 'all', action.query ?? '');
          break;
        case 'anchor':
          document.querySelector(action.href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          break;
        case 'external':
          window.open(action.href, '_blank', 'noopener,noreferrer');
          break;
        case 'download':
          setDownloadOpen(true);
          break;
      }
    },
    [openDirectory]
  );

  // ⌘K / Ctrl+K opens the searchable agent directory
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openDirectory('all', '');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openDirectory]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100dvh] w-full overflow-x-clip bg-background text-foreground">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header
          onNavigate={handleNavigate}
          onSelectAgent={setSelectedAgent}
          onSearch={() => openDirectory('all', '')}
          onDownload={openDownload}
        />

        {/* ================= HERO (fills the first viewport) ================= */}
        <div className="relative flex min-h-[calc(100dvh-76px)] w-full flex-col">
          {/* Night sky */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <DotPattern className="[mask-image:radial-gradient(1000px_circle_at_30%_0%,white,transparent)]" />
            <div className="absolute -top-56 left-[8%] h-[520px] w-[820px] rounded-full bg-[radial-gradient(closest-side,rgba(255,49,49,0.2),transparent)] blur-2xl" />
            <div className="absolute -top-40 right-[4%] h-[420px] w-[620px] rounded-full bg-[radial-gradient(closest-side,rgba(255,122,33,0.14),transparent)] blur-2xl" />
            <div className="absolute inset-x-0 top-0 h-[60%]">
              <Meteors number={14} />
            </div>
          </div>

          <main id="main" className="relative z-10 flex w-full flex-1 flex-col justify-between">
            <section aria-label="Hero introduction" className="relative z-20 pb-10 pt-6 sm:pt-10 md:pb-16 md:pt-12">
              <Container>
                <BlurFade inView={false}>
                  <a
                    href="#roster"
                    className="group mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-white/[0.03] py-1 pl-1 pr-3 text-xs transition-colors hover:border-border-strong"
                  >
                    <Badge variant="brand" size="xs">
                      New
                    </Badge>
                    <AnimatedShinyText className="font-medium">800+ specialist agents now boarding</AnimatedShinyText>
                    <ArrowRight className="h-3.5 w-3.5 text-muted transition-transform group-hover:translate-x-0.5" />
                  </a>
                </BlurFade>

                <SectionHeading
                  as="h1"
                  inView={false}
                  eyebrow="AI agents to work for you"
                  titleClassName="max-w-[18ch]"
                  title={
                    <>
                      Let professional AI agents
                      <br className="hidden sm:inline" /> <span className="text-brand-gradient">do the work</span> for
                      you.
                    </>
                  }
                  aside={
                    <>
                      <p className="text-sm leading-relaxed text-muted md:text-base">
                        Choose from a growing team of AI agents, each built to solve a specific problem professionally.
                      </p>
                      <a href="#roster" className={cn(buttonVariants({ variant: 'link' }), 'mt-4 text-sm')}>
                        Browse all 800+ agents <ArrowDown className="h-3.5 w-3.5" />
                      </a>
                    </>
                  }
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <ShimmerButton onClick={openDownload}>
                      <AppleIcon className="-mt-px h-[15px] w-[15px]" />
                      Download
                    </ShimmerButton>
                    <Button
                      variant="outline"
                      size="lg"
                      className="bg-background/70 backdrop-blur-sm"
                      onClick={() => openDirectory('all', '')}
                    >
                      <Search className="h-4 w-4" />
                      Search agents
                    </Button>
                  </div>
                </SectionHeading>
              </Container>
            </section>

            <AirplaneCrew onSelectAgent={setSelectedAgent} onViewAll={() => openDirectory('all')} />
          </main>
        </div>

        {/* ================= 800+ AGENT ROSTER ================= */}
        <AgentRoster onSelectAgent={setSelectedAgent} onOpenDirectory={openDirectory} />

        <Footer onDownloadClick={openDownload} onViewAll={() => openDirectory('all')} />

        <RosterDirectory
          open={directory.open}
          initialDepartment={directory.department}
          initialQuery={directory.query}
          onClose={closeDirectory}
          onSelectAgent={setSelectedAgent}
          escDisabled={selectedAgent !== null || downloadOpen}
        />
        <AgentDossierModal agent={selectedAgent} onClose={closeDossier} onDeployClick={openDownload} />
        <DownloadModal isOpen={downloadOpen} onClose={closeDownload} />
      </div>
    </MotionConfig>
  );
}

export default App;
