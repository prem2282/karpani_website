import { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { Menu, X } from 'lucide-react';

type NavItem = { label: string; href: string };

type Props = {
  items: NavItem[];
};

export default function MobileNav({ items }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[var(--text-primary)] hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
          aria-label="Open menu"
        >
          <Menu size={22} />
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm" />
        <Dialog.Content className="fixed inset-y-0 right-0 z-[110] flex w-[min(100%,20rem)] flex-col bg-karpanai-cosmic-deep p-6 shadow-elevation-3 focus:outline-none">
          <div className="mb-8 flex items-center justify-between">
            <Dialog.Title className="font-[family-name:var(--font-display)] text-lg font-semibold text-white">
              Menu
            </Dialog.Title>
            <Dialog.Close asChild>
              <button
                type="button"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-karpanai-accent"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </Dialog.Close>
          </div>
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-3 text-base font-medium text-karpanai-text-secondary hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-karpanai-accent"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="/apps"
              className="btn-primary mt-4 text-center"
              onClick={() => setOpen(false)}
            >
              Get the app
            </a>
          </nav>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
