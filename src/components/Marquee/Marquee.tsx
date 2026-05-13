import { motion } from "motion/react";
import { type ReactNode } from "react";

interface MarqueeProps {
    children: ReactNode
};

export default function Marquee({
    children,
}: MarqueeProps) {
    return (
        <div style={{ display: 'flex'}}>
        <motion.div initial={{ x: 0}} animate={{ x: '-100%'}} transition={{ duration: 8, repeat: Infinity, repeatType: 'loop', ease: "linear" }}>
            {children}
        </motion.div>
        </div>
    );
}