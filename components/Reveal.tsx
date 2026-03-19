"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
    children: ReactNode;
    delay?: number;
    y?: number;
};

export default function Reveal({
    children,
    delay = 0,
    y = 26,
}: RevealProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{
                duration: 0.65,
                delay,
                ease: [0.22, 1, 0.36, 1],
            }}
        >
            {children}
        </motion.div>
    );
}