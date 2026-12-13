"use client";
import Link from "next/link";
import { motion } from "framer-motion";

const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] } },
};

function boldMyName(authors) {
  if (!authors) return null;
  const parts = authors.split("Akella, T.");
  if (parts.length === 1) return authors;
  return (
    <>
      {parts[0]}
      <span className="text-foreground font-medium">Akella, T.</span>
      {parts[1]}
    </>
  );
}

export default function PublicationList({ groups }) {
  return (
    <motion.div
      className="space-y-10"
      variants={listVariants}
      initial="hidden"
      animate="show"
    >
      {groups.map((group) => (
        <motion.section key={group.label} variants={itemVariants}>
          <h2 className="font-mono text-xs text-primary uppercase tracking-widest mb-4">
            {group.label}
          </h2>
          <ul className="space-y-6">
            {group.items.map((pub) => (
              <li
                key={pub.title}
                className="border-l-2 border-primary/30 pl-4 -ml-4"
              >
                {pub.slug ? (
                  <Link
                    href={`/research/${pub.slug}`}
                    className="group text-foreground font-medium hover:text-primary transition-colors"
                  >
                    {pub.title}
                    <span className="inline-block opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300 text-primary ml-1">
                      →
                    </span>
                  </Link>
                ) : (
                  <span className="text-foreground font-medium">{pub.title}</span>
                )}
                {pub.authors && (
                  <p className="text-muted-foreground text-sm mt-1.5 leading-relaxed">
                    {boldMyName(pub.authors)}
                  </p>
                )}
                <p className="text-muted-foreground text-sm mt-1 italic leading-relaxed">
                  {pub.venue ?? "Manuscript in preparation"}
                </p>
                {pub.note && (
                  <p className="text-muted-foreground/80 text-xs mt-1">{pub.note}</p>
                )}
              </li>
            ))}
          </ul>
        </motion.section>
      ))}
    </motion.div>
  );
}
