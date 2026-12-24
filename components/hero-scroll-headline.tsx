'use client'

import { Fragment } from 'react'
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
  scrollY,
  copperTint = false,
}: {
  char: string
  index: number
  centerIndex: number
  scrollY: MotionValue<number>
  copperTint?: boolean
}) {
  const distance = index - centerIndex
  const x = useTransform(scrollY, [0, 620], [0, distance * 3.4])
  const y = useTransform(scrollY, [0, 620], [0, Math.abs(distance) * 1.1])
  const rotateX = useTransform(scrollY, [0, 620], [0, distance * 6])
  const scale = useTransform(scrollY, [0, 620], [1, 0.94])

  return (
    <motion.span
      className={`hero-character hero-character--monument${copperTint ? ' hero-character--copper-tint' : ''}`}
      aria-hidden="true"
      style={{ x, y, rotateX, scale, transformOrigin: 'center center' }}
    >
      {char}
    </motion.span>
  )
}

function KineticWord({
  text,
  scrollY,
  copperTint = false,
}: {
  text: string
  scrollY: MotionValue<number>
  copperTint?: boolean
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
            scrollY={scrollY}
            copperTint={copperTint}
          />
        ),
      )}
    </>
  )
}

function AnimatedName() {
  const { scrollY } = useScroll()
  const opacity = useTransform(scrollY, [0, 560], [1, 0.14])
  const y = useTransform(scrollY, [0, 620], [0, -28])

  return (
    <motion.h1
      aria-label={profile.name}
      style={{ opacity, y, perspective: 1000 }}
      className="hero-crossing-title font-display font-extrabold uppercase"
    >
      <span className="hero-line" aria-hidden="true">
        <span className="hero-word-inner" style={delay(120)}>
          <KineticWord text={firstName} scrollY={scrollY} />
        </span>
      </span>
      <span className="hero-line" aria-hidden="true">
        <span className="hero-word-inner" style={delay(210)}>
          <KineticWord text={lastName} scrollY={scrollY} copperTint />
        </span>
      </span>
    </motion.h1>
  )
}

function StaticName() {
  return (
    <h1 aria-label={profile.name} className="hero-crossing-title font-display font-extrabold uppercase">
      <span className="hero-line" aria-hidden="true">
        <span className="hero-word-inner hero-character--monument" style={delay(120)}>
          {firstName}
        </span>
      </span>
      <span className="hero-line" aria-hidden="true">
        <span
          className="hero-word-inner hero-character--monument hero-character--copper-tint"
          style={delay(210)}
        >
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
