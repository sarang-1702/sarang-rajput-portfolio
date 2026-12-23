'use client'

import { Fragment, useRef } from 'react'
import type { CSSProperties } from 'react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react'
import { profile } from '@/lib/portfolio-data'

const nameParts = profile.name.toUpperCase().split(' ')
const firstName = nameParts[0]
const lastName = nameParts.slice(1).join(' ')
const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

function Character({
  char,
  index,
  centerIndex,
  progress,
  copperChrome,
}: {
  char: string
  index: number
  centerIndex: number
  progress: MotionValue<number>
  copperChrome: boolean
}) {
  const distance = index - centerIndex
  const x = useTransform(progress, [0, 0.92], [distance * 1.7, 0])
  const y = useTransform(progress, [0, 0.92], [Math.abs(distance) * 0.4, 0])
  const rotateX = useTransform(progress, [0, 0.92], [distance * 5, 0])
  const scale = useTransform(progress, [0, 0.92], [0.98, 1])

  return (
    <motion.span
      className={`hero-character hero-character--chrome${copperChrome ? ' hero-character--copper' : ''}`}
      aria-hidden="true"
      style={{ x, y, rotateX, scale, transformOrigin: 'center center' }}
    >
      {char}
    </motion.span>
  )
}

function KineticName({
  text,
  progress,
  copperChrome = false,
}: {
  text: string
  progress: MotionValue<number>
  copperChrome?: boolean
}) {
  const characters = Array.from(text)
  const centerIndex = (characters.length - 1) / 2

  return (
    <>
      {characters.map((char, index) =>
        char === ' ' ? (
          <Fragment key={index}>{' '}</Fragment>
        ) : (
          <Character
            key={index}
            char={char}
            index={index}
            centerIndex={centerIndex}
            progress={progress}
            copperChrome={copperChrome}
          />
        ),
      )}
    </>
  )
}

function AnimatedName() {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const { scrollYProgress } = useScroll({
    target: headingRef,
    offset: ['start end', 'end start'],
  })

  return (
    <h1
      ref={headingRef}
      aria-label={profile.name}
      className="hero-identity mt-4 font-display font-extrabold uppercase"
      style={{ perspective: 900 }}
    >
      <span className="hero-line" aria-hidden="true">
        <span className="chrome-text hero-chrome-parent" style={delay(70)}>
          <KineticName text={firstName} progress={scrollYProgress} />
        </span>
      </span>
      <span className="hero-line" aria-hidden="true">
        <span className="chrome-text hero-chrome-parent hero-name-second" style={delay(150)}>
          <KineticName text={lastName} progress={scrollYProgress} copperChrome />
        </span>
      </span>
    </h1>
  )
}

function StaticName() {
  return (
    <h1 aria-label={profile.name} className="hero-identity mt-4 font-display font-extrabold uppercase">
      <span className="hero-line" aria-hidden="true">
        <span className="chrome-text" style={delay(70)}>
          {firstName}
        </span>
      </span>
      <span className="hero-line" aria-hidden="true">
        <span className="chrome-text hero-name-second" style={delay(150)}>
          {lastName}
        </span>
      </span>
    </h1>
  )
}

export function HeroScrollHeadline() {
  const prefersReducedMotion = useReducedMotion()

  return prefersReducedMotion ? <StaticName /> : <AnimatedName />
}
