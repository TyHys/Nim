import { motion } from 'framer-motion';
import { useSound } from '../hooks/useSound';

interface TokenProps {
    index: number;
    isSelected: boolean;
    isHovered: boolean;
    onHover: (index: number | null) => void;
    onClick: (index: number) => void;
}

export const Token = ({ index, isSelected, isHovered, onHover, onClick }: TokenProps) => {
    const { playClick } = useSound();

    const handleInternalClick = () => {
        playClick();
        onClick(index);
    };

    return (
        <motion.div
            layout
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{
                opacity: 1,
                scale: 1,
                y: 0,
                backgroundColor: isSelected || isHovered ? 'rgba(6, 182, 212, 0.4)' : 'rgba(255, 255, 255, 0.05)',
                borderColor: isSelected || isHovered ? 'rgba(6, 182, 212, 0.5)' : 'rgba(255, 255, 255, 0.1)',
                boxShadow: isSelected || isHovered ? '0 0 20px rgba(6, 182, 212, 0.3)' : 'none'
            }}
            exit={{
                opacity: 0,
                scale: 0.5,
                rotate: Math.random() * 20 - 10,
                filter: 'blur(10px)',
                transition: { duration: 0.3 }
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onHoverStart={() => onHover(index)}
            onHoverEnd={() => onHover(null)}
            onClick={handleInternalClick}
            className="w-10 h-20 rounded-xl border-2 cursor-pointer backdrop-blur-md transition-all duration-300 relative group overflow-hidden"
        >
            <div className={`absolute inset-0 opacity-20 bg-gradient-to-br from-white to-transparent ${isSelected || isHovered ? 'from-cyan-400' : ''}`} />
            <div className="absolute inset-[1px] rounded-[10px] bg-slate-900/40" />
        </motion.div>
    );
};
