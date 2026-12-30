import { useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Mail, MessageCircle, Phone, X } from 'lucide-react';
import { CONTACT } from '@/data/content';
import { useI18n } from '@/lib/i18n';

const EASE = [0.16, 1, 0.3, 1] as const;

export function ContactFab() {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const { t } = useI18n();
  const copy = t.contactFab;
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const contactItems = [
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      detail: CONTACT.phoneDisplay,
      href: `https://wa.me/${CONTACT.phoneRaw}`,
      icon: MessageCircle,
      external: true,
      accent: true,
    },
    {
      id: 'email',
      label: copy.email,
      detail: CONTACT.email,
      href: `mailto:${CONTACT.email}`,
      icon: Mail,
      external: false,
      accent: false,
    },
    {
      id: 'phone',
      label: copy.phone,
      detail: CONTACT.phoneDisplay,
      href: `tel:+${CONTACT.phoneRaw}`,
      icon: Phone,
      external: false,
      accent: false,
    },
  ] as const;

  useEffect(() => {
    if (!open) return;

    const closeOnOutside = (event: PointerEvent) => {
      if (rootRef.current?.contains(event.target as Node)) return;
      setOpen(false);
    };

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      triggerRef.current?.focus();
    };

    document.addEventListener('pointerdown', closeOnOutside);
    document.addEventListener('keydown', closeOnEscape);

    return () => {
      document.removeEventListener('pointerdown', closeOnOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [open]);

  const onTriggerKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (!open) return;

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const items = Array.from(menuRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []);
      if (!items.length) return;
      items[event.key === 'ArrowDown' ? 0 : items.length - 1]?.focus();
    }
  };

  const onMenuKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();

    const items = Array.from(menuRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []);
    if (!items.length) return;

    const current = items.indexOf(document.activeElement as HTMLElement);
    let next = 0;

    if (event.key === 'ArrowDown') next = current < 0 ? 0 : (current + 1) % items.length;
    else if (event.key === 'ArrowUp') next = current <= 0 ? items.length - 1 : current - 1;
    else if (event.key === 'End') next = items.length - 1;

    items[next]?.focus();
  };

  return (
    <div className="contact-fab" ref={rootRef}>
      <button
        ref={triggerRef}
        className="contact-fab-trigger"
        type="button"
        aria-label={open ? copy.closeAria : copy.openAria}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls="contact-fab-menu"
        onClick={() => setOpen((value) => !value)}
        onKeyDown={onTriggerKeyDown}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={open ? 'close' : 'open'}
            className="contact-fab-trigger-icon"
            initial={reduce ? { opacity: 0 } : { opacity: 0, rotate: -45, scale: 0.8 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, rotate: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, rotate: 45, scale: 0.8 }}
            transition={{ duration: reduce ? 0.1 : 0.18, ease: EASE }}
          >
            {open ? <X aria-hidden="true" /> : <MessageCircle aria-hidden="true" />}
          </motion.span>
        </AnimatePresence>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="contact-fab-menu"
            ref={menuRef}
            className="contact-fab-menu"
            role="menu"
            aria-label={copy.menuAria}
            onKeyDown={onMenuKeyDown}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.88, borderRadius: 28 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1, borderRadius: 14 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.9, borderRadius: 28 }}
            transition={reduce ? { duration: 0.12 } : { type: 'spring', stiffness: 420, damping: 30, mass: 0.8 }}
          >
            <span className="contact-fab-menu-label">{copy.menuLabel}</span>

            {contactItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.a
                  className={`contact-fab-item${item.accent ? ' is-accent' : ''}`}
                  href={item.href}
                  key={item.id}
                  role="menuitem"
                  {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  onClick={() => setOpen(false)}
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.22,
                    delay: reduce ? 0 : 0.06 + index * 0.045,
                    ease: EASE,
                  }}
                >
                  <span className="contact-fab-item-icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <span className="contact-fab-item-copy">
                    <strong>{item.label}</strong>
                    <small>{item.detail}</small>
                  </span>
                  <ArrowUpRight className="contact-fab-item-arrow" aria-hidden="true" />
                </motion.a>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
