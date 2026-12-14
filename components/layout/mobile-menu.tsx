"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { navigation, site } from "@/lib/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        aria-label="Menyuni ochish"
        className="-mr-2 grid size-11 place-items-center md:hidden"
      >
        <Menu aria-hidden strokeWidth={1.5} />
      </Dialog.Trigger>
      <AnimatePresence>
        {open ? (
          <Dialog.Portal forceMount>
            <Dialog.Content forceMount asChild aria-describedby={undefined}>
              <motion.div
                initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
                animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
                transition={{ duration: 0.7, ease }}
                className="fixed inset-0 z-50 flex flex-col bg-sky px-5 pb-8 md:hidden"
              >
                <div className="flex h-18 shrink-0 items-center justify-between">
                  <Dialog.Title className="font-display text-2xl tracking-[0.02em]">
                    {site.name}
                  </Dialog.Title>
                  <Dialog.Close
                    aria-label="Menyuni yopish"
                    className="-mr-2 grid size-11 place-items-center"
                  >
                    <X aria-hidden strokeWidth={1.5} />
                  </Dialog.Close>
                </div>
                <nav aria-label="Mobil menyu" className="my-auto">
                  <ul>
                    {navigation.map((item, index) => (
                      <motion.li
                        key={item.href}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.15 + index * 0.06, ease }}
                      >
                        <a
                          href={item.href}
                          onClick={() => setOpen(false)}
                          className="block py-2 font-display text-5xl tracking-[-0.01em]"
                        >
                          {item.label}
                        </a>
                      </motion.li>
                    ))}
                  </ul>
                </nav>
                <p className="text-sm">{site.address.join(", ")}</p>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        ) : null}
      </AnimatePresence>
    </Dialog.Root>
  );
}
