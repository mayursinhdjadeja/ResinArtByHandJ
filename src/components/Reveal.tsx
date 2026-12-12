import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { easeSoft } from '../lib/motion'

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  once?: boolean
}

export default function Reveal({
  children,
  className,
  delay = 0,
  y = 26,
  once = true,
}: RevealProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.15, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.8, delay, ease: easeSoft }}
    >
      {children}
    </motion.div>
  )
}