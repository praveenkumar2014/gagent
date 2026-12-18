import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, Search } from 'lucide-react';
import { cn } from '@/utils/cn';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import type { AgentProfile } from '@/data/agents';
import type { NavAction } from '@/data/navigation';
import { Button, Container, Kbd } from '@/components/ui';
import { AppleIcon } from './AppleIcon';
import { GuidesoftLogo } from './GuidesoftLogo';
import { MegaMenu } from './navigation/MegaMenu';
import { MobileNav } from './navigation/MobileNav';

interface HeaderProps {
  onNavigate: (action: NavAction) => void;
  onSelectAgent: (agent: AgentProfile) => void;
  onSearch: () => void;
  onDownload: () => void;
}

export function Header({ onNavigate, onSelectAgent, onSearch, onDownload }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const solid = scrolled || menuOpen;

  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-40 w-full"
    >
      {/* Background layer kept separate so fixed overlays aren't trapped by backdrop-filter */}
      <div
        aria-hidden="true"
        className={cn(
          'absolute inset-0 -z-10 border-b transition-all duration-300',
          solid ? 'border-border bg-background/85 backdrop-blur-xl' : 'border-transparent bg-transparent'
        )}
      />

      <Container className="flex h-[76px] items-center justify-between gap-4">
        <div className="flex items-center gap-6 xl:gap-10">
          <a
            href="https://guideitsol.com"
            target="_blank"
            rel="noreferrer"
            aria-label="GUIDESOFT home — guideitsol.com"
            className="group flex items-center rounded-md text-white outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-4 focus-visible:ring-offset-background"
          >
            <GuidesoftLogo className="h-[22px] w-auto origin-left transition-transform duration-300 group-hover:scale-[1.03] sm:h-[26px]" />
          </a>
          <MegaMenu onNavigate={onNavigate} onSelectAgent={onSelectAgent} onOpenChange={setMenuOpen} />
        </div>

        <div className="flex items-center gap-2">
          <TooltipProvider delayDuration={250}>
            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  onClick={onSearch}
                  className="hidden h-10 cursor-pointer items-center gap-2.5 rounded-full border border-border bg-white/[0.03] pl-3.5 pr-2 text-[13px] text-muted outline-none transition-colors hover:border-border-strong hover:text-foreground focus-visible:ring-2 focus-visible:ring-brand-orange md:inline-flex"
                >
                  <Search className="h-4 w-4" />
                  Search agents
                  <Kbd>⌘K</Kbd>
                </button>
              </TooltipTrigger>
              <TooltipContent side="bottom">Search all 825 agents</TooltipContent>
            </Tooltip>
          </TooltipProvider>
          <Button onClick={onDownload} className="h-9 px-4 sm:h-10 sm:px-5">
            <AppleIcon className="h-[15px] w-[15px] -mt-px" />
            Download
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="lg:hidden"
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </Container>

      <MobileNav
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onNavigate={onNavigate}
        onSearch={onSearch}
        onDownload={onDownload}
      />
    </motion.header>
  );
}
