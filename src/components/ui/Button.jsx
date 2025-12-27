import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

export function Button({ children, className, variant = 'primary', size = 'default', ...props }) {
    const variants = {
        primary: 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-500/20',
        secondary: 'bg-white text-gray-900 border border-gray-200 hover:bg-gray-50 shadow-sm',
        ghost: 'bg-transparent text-gray-600 hover:text-gray-900 hover:bg-gray-100/50',
        outline: 'border-2 border-blue-600 text-blue-600 hover:bg-blue-50'
    };

    const sizes = {
        sm: 'px-4 py-2 text-sm',
        default: 'px-6 py-3 text-base',
        lg: 'px-8 py-4 text-lg font-semibold'
    };

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={cn(
                'rounded-full font-medium transition-all duration-200 flex items-center gap-2 justify-center',
                variants[variant],
                sizes[size],
                className
            )}
            {...props}
        >
            {children}
        </motion.button>
    );
}
