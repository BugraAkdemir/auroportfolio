import { motion } from 'framer-motion'
import './LoadingScreen.css'

export default function LoadingScreen() {
    return (
        <div className="loading">
            <motion.div
                className="loading__content"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
            >
                <div className="loading__logo">
                    <span className="loading__bracket">&lt;</span>
                    <motion.span
                        className="loading__text"
                        initial={{ width: 0 }}
                        animate={{ width: 'auto' }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                    >
                        Dev
                    </motion.span>
                    <span className="loading__slash gradient-text">/</span>
                    <span className="loading__bracket">&gt;</span>
                </div>

                <div className="loading__bar">
                    <motion.div
                        className="loading__bar-fill"
                        initial={{ width: '0%' }}
                        animate={{ width: '100%' }}
                        transition={{ duration: 1.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    />
                </div>

                <motion.p
                    className="loading__status"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    Loading experience...
                </motion.p>
            </motion.div>
        </div>
    )
}
