import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const SectionBackground = ({ src, opacity = "opacity-40", parallax = true, children }) => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    // Logika Parallax
    const y = useTransform(scrollYProgress, [0, 1], ["-30%", "30%"]);

    return (
        <div ref={ref} className="absolute inset-0 z-0 overflow-hidden">
            <motion.div
                style={{ y, backgroundImage: `url('${src}')` }}
                className={`absolute inset-0 bg-cover bg-bottom ${opacity} scale-110 will-change-transform`}
            />
            {children}
        </div>
    );
};

export default SectionBackground;