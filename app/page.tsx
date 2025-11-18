"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import BookShell from "@/components/BookShell";
import TOC from "@/components/TOC";
import AttackerPage from "@/components/AttackerPage";
import { getAttackerById } from "@/data/attackers";

export default function Home() {
  const [selectedAttackerId, setSelectedAttackerId] = useState<string | null>(null);
  const selectedAttacker = selectedAttackerId ? getAttackerById(selectedAttackerId) : null;

  return (
    <BookShell isOpen={true}>
      <AnimatePresence mode="wait">
        {!selectedAttacker ? (
          <TOC key="toc" onSelectAttacker={setSelectedAttackerId} />
        ) : (
          <AttackerPage
            key={selectedAttacker.id}
            attacker={selectedAttacker}
            onBack={() => setSelectedAttackerId(null)}
          />
        )}
      </AnimatePresence>
    </BookShell>
  );
}
