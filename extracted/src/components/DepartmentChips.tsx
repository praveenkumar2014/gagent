import { LayoutGrid } from 'lucide-react';
import { cn } from '@/utils/cn';
import { DEPARTMENTS, DEPT_COUNTS, ROSTER_TOTAL } from '../data/roster';
import { Chip } from '@/components/ui';

interface DepartmentChipsProps {
  active: string;
  onChange: (id: string) => void;
  className?: string;
}

/** Department filter pills, shared by the roster section and the full directory. */
export function DepartmentChips({ active, onChange, className = '' }: DepartmentChipsProps) {
  const chips = [
    { id: 'all', label: 'All departments', count: ROSTER_TOTAL, Icon: LayoutGrid },
    ...DEPARTMENTS.map((d) => ({ id: d.id, label: d.short, count: DEPT_COUNTS[d.id] ?? 0, Icon: d.icon })),
  ];

  return (
    <div className={cn('flex gap-2', className)} role="group" aria-label="Filter agents by department">
      {chips.map(({ id, label, count, Icon }) => {
        const isActive = active === id;
        return (
          <Chip key={id} active={isActive} onClick={() => onChange(id)}>
            <Icon aria-hidden="true" />
            {label}
            <span className={cn('text-[10.5px] font-bold tabular-nums', isActive ? 'text-white/70' : 'text-subtle')}>
              {count}
            </span>
          </Chip>
        );
      })}
    </div>
  );
}
