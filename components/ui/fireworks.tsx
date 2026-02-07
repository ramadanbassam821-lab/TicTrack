"use client"

import React, { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { useFireworksStore } from '@/lib/fireworks-store'

export default function Fireworks() {
    const canvasContainerRef = useRef<HTMLDivElement>(null)
    const isActive = useFireworksStore((state) => state.isActive)

    useEffect(() => {
        if (typeof window === 'undefined' || !isActive) return
        const IS_MOBILE = window.innerWidth <= 640
        const IS_DESKTOP = window.innerWidth > 800
        const IS_HIGH_END_DEVICE = (() => {
            if (typeof navigator === 'undefined') return true
            const hwConcurrency = navigator.hardwareConcurrency
            if (!hwConcurrency) return false
            const minCount = window.innerWidth <= 1024 ? 4 : 8
            return hwConcurrency >= minCount
        })()

        const MAX_WIDTH = 7680
        const MAX_HEIGHT = 4320
        const GRAVITY = 0.9
        let simSpeed = 1

        const COLOR = {
            Red: '#ff0043',
            Green: '#14fc56',
            Blue: '#1e7fff',
            Purple: '#e60aff',
            Gold: '#ffbf36',
            White: '#ffffff'
        }

        const INVISIBLE = '_INVISIBLE_'
        const PI_2 = Math.PI * 2
        const PI_HALF = Math.PI * 0.5
        class Stage {
            canvas: HTMLCanvasElement
            ctx: CanvasRenderingContext2D
            width: number = 0
            height: number = 0
            dpr: number = 1

            constructor(canvas: HTMLCanvasElement) {
                this.canvas = canvas
                this.ctx = canvas.getContext('2d')!
                this.resize(window.innerWidth, window.innerHeight)
            }

            resize(w: number, h: number) {
                this.width = w
                this.height = h
                this.dpr = window.devicePixelRatio || 1
                this.canvas.width = this.width * this.dpr
                this.canvas.height = this.height * this.dpr
                this.canvas.style.width = this.width + 'px'
                this.canvas.style.height = this.height + 'px'
                this.ctx.scale(this.dpr, this.dpr)
            }
        }
        let width = window.innerWidth
        let height = window.innerHeight
        let stageW = width
        let stageH = height
        const trailsCanvas = document.createElement('canvas')
        const mainCanvas = document.createElement('canvas')
        if (canvasContainerRef.current) {
            canvasContainerRef.current.innerHTML = ''
            canvasContainerRef.current.appendChild(trailsCanvas)
            canvasContainerRef.current.appendChild(mainCanvas)
        }
        const setCanvasStyle = (c: HTMLCanvasElement) => {
            c.style.position = 'absolute'
            c.style.left = '0'
            c.style.top = '0'
            c.style.width = '100%'
            c.style.height = '100%'
        }
        setCanvasStyle(trailsCanvas)
        setCanvasStyle(mainCanvas)


        const trailsStage = new Stage(trailsCanvas)
        const mainStage = new Stage(mainCanvas)
        const crysanthemumShell = (size = 1) => {
            const glitter = Math.random() < 0.25
            const singleColor = Math.random() < 0.72
            const color = singleColor ? randomColor({ limitWhite: true }) : [randomColor(), randomColor({ notSame: true })]
            const pistil = singleColor && Math.random() < 0.42
            const pistilColor = pistil && makePistilColor(color as string)
            const secondColor = singleColor && (Math.random() < 0.2 || color === COLOR.White) ? pistilColor || randomColor({ notColor: color as string, limitWhite: true }) : null
            const streamers = !pistil && color !== COLOR.White && Math.random() < 0.42
            let starDensity = glitter ? 1.1 : 1.25
            return {
                shellSize: size,
                spreadSize: 300 + size * 100,
                starLife: 900 + size * 200,
                starDensity,
                color,
                secondColor,
                glitter: glitter ? 'light' : '',
                glitterColor: whiteOrGold(),
                pistil,
                pistilColor,
                streamers
            }
        }

        const palmShell = (size = 1) => {
            const color = randomColor()
            const thick = Math.random() < 0.5
            return {
                shellSize: size,
                color,
                spreadSize: 250 + size * 75,
                starDensity: thick ? 0.15 : 0.4,
                starLife: 1800 + size * 200,
                glitter: thick ? 'thick' : 'heavy'
            }
        }

        const ringShell = (size = 1) => {
            const color = randomColor()
            const pistil = Math.random() < 0.75
            return {
                shellSize: size,
                ring: true,
                color,
                spreadSize: 300 + size * 100,
                starLife: 900 + size * 200,
                starCount: 2.2 * PI_2 * (size + 1),
                pistil,
                pistilColor: makePistilColor(color as string),
                glitter: !pistil ? 'light' : '',
                glitterColor: color === COLOR.Gold ? COLOR.Gold : COLOR.White,
                streamers: Math.random() < 0.3
            }
        }

        const shellTypes: any = {
            'Crysanthemum': crysanthemumShell,
            'Palm': palmShell,
            'Ring': ringShell,
        }
        function randomColorSimple() {
            return Object.values(COLOR)[Math.floor(Math.random() * Object.keys(COLOR).length)]
        }

        let lastColor: string | undefined
        function randomColor(options?: { notSame?: boolean, notColor?: string, limitWhite?: boolean }) {
            const notSame = options && options.notSame
            const notColor = options && options.notColor
            const limitWhite = options && options.limitWhite
            let color = randomColorSimple()

            if (limitWhite && color === COLOR.White && Math.random() < 0.6) {
                color = randomColorSimple()
            }

            if (notSame) {
                while (color === lastColor) {
                    color = randomColorSimple()
                }
            }
            else if (notColor) {
                while (color === notColor) {
                    color = randomColorSimple()
                }
            }

            lastColor = color
            return color
        }

        function whiteOrGold() {
            return Math.random() < 0.5 ? COLOR.Gold : COLOR.White
        }

        function makePistilColor(shellColor: string) {
            return (shellColor === COLOR.White || shellColor === COLOR.Gold) ? randomColor({ notColor: shellColor }) : whiteOrGold()
        }

        class Shell {
            shellSize!: number
            spreadSize!: number
            starLife!: number
            starLifeVariation!: number
            color!: string | string[]
            glitterColor!: string
            starCount!: number | undefined
            starDensity!: number
            glitter!: string
            pistil!: boolean
            pistilColor!: string
            streamers!: boolean
            crossette!: boolean
            floral!: boolean
            crackle!: boolean
            fallingLeaves!: boolean
            horsetail!: boolean
            ring!: boolean
            secondColor: string | undefined
            strobe!: boolean
            strobeColor: string | undefined
            comet: any

            constructor(options: any) {
                Object.assign(this, options)
                this.starLifeVariation = options.starLifeVariation || 0.125
                this.color = options.color || randomColor()
                this.glitterColor = options.glitterColor || this.color

                if (!this.starCount) {
                    const density = options.starDensity || 1
                    const scaledSize = this.spreadSize / 54
                    this.starCount = Math.max(6, scaledSize * scaledSize * density)
                }
            }

            launch(position: number, launchHeight: number) {
                const hpad = 60
                const vpad = 50
                const minHeightPercent = 0.45
                const minHeight = height - height * minHeightPercent

                const launchX = position * (width - hpad * 2) + hpad
                const launchY = height
                const burstY = minHeight - (launchHeight * (minHeight - vpad))

                const launchDistance = launchY - burstY
                const launchVelocity = Math.pow(launchDistance * 0.04, 0.64)

                const comet = Star.add(
                    launchX,
                    launchY,
                    typeof this.color === 'string' && this.color !== 'random' ? this.color : COLOR.White,
                    Math.PI,
                    launchVelocity * (this.horsetail ? 1.2 : 1),
                    launchVelocity * (this.horsetail ? 100 : 400)
                )

                comet.heavy = true
                comet.spinRadius = Math.random() * 0.53 + 0.32
                comet.sparkFreq = 8
                comet.sparkLife = 320
                comet.sparkLifeVariation = 3

                comet.onDeath = (c: any) => this.burst(c.x, c.y)

                this.comet = comet
            }

            burst(x: number, y: number) {
                const speed = this.spreadSize / 96
                let color: string | string[], onDeath: any, sparkFreq: number = 0, sparkSpeed: number = 0, sparkLife: number = 0, sparkLifeVariation = 0.25

                if (this.glitter === 'light') {
                    sparkFreq = 400; sparkSpeed = 0.3; sparkLife = 300; sparkLifeVariation = 2;
                }
                else if (this.glitter === 'medium') {
                    sparkFreq = 200; sparkSpeed = 0.44; sparkLife = 700; sparkLifeVariation = 2;
                }
                else if (this.glitter === 'heavy') {
                    sparkFreq = 80; sparkSpeed = 0.8; sparkLife = 1400; sparkLifeVariation = 2;
                }
                else if (this.glitter === 'thick') {
                    sparkFreq = 16; sparkSpeed = 1.65; sparkLife = 1400; sparkLifeVariation = 3;
                }

                const starFactory = (angle: number, speedMult: number) => {
                    const standardInitialSpeed = this.spreadSize / 1800

                    const star = Star.add(
                        x,
                        y,
                        (color || randomColor()) as string,
                        angle,
                        speedMult * speed,
                        this.starLife + Math.random() * this.starLife * this.starLifeVariation,
                        this.horsetail ? this.comet && this.comet.speedX : 0,
                        this.horsetail ? this.comet && this.comet.speedY : -standardInitialSpeed
                    )

                    if (this.secondColor) {
                        star.transitionTime = this.starLife * (Math.random() * 0.05 + 0.32)
                        star.secondColor = this.secondColor
                    }

                    if (this.glitter) {
                        star.sparkFreq = sparkFreq
                        star.sparkSpeed = sparkSpeed
                        star.sparkLife = sparkLife
                        star.sparkLifeVariation = sparkLifeVariation
                        star.sparkColor = this.glitterColor
                        star.sparkTimer = Math.random() * star.sparkFreq
                    }
                }

                if (typeof this.color === 'string') {
                    if (this.color === 'random') color = randomColor() as string
                    else color = this.color

                    if (this.ring) {
                        const ringStartAngle = Math.random() * Math.PI
                        const ringSquash = Math.pow(Math.random(), 2) * 0.85 + 0.15

                        createParticleArc(0, PI_2, this.starCount!, 0, angle => {
                            const initSpeedX = Math.sin(angle) * speed * ringSquash
                            const initSpeedY = Math.cos(angle) * speed
                            const newSpeed = Math.sqrt(initSpeedX * initSpeedX + initSpeedY * initSpeedY)
                            const newAngle = Math.atan2(initSpeedY, initSpeedX) + Math.PI / 2 + ringStartAngle

                            const star = Star.add(
                                x, y, color as string, newAngle, newSpeed,
                                this.starLife + Math.random() * this.starLife * this.starLifeVariation
                            )
                            if (this.glitter) {
                                star.sparkFreq = sparkFreq
                                star.sparkSpeed = sparkSpeed
                                star.sparkLife = sparkLife
                                star.sparkLifeVariation = sparkLifeVariation
                                star.sparkColor = this.glitterColor
                                star.sparkTimer = Math.random() * star.sparkFreq
                            }
                        })
                    } else {
                        createBurst(this.starCount!, starFactory)
                    }
                } else if (Array.isArray(this.color)) {
                    if (Math.random() < 0.5) {
                        const start = Math.random() * Math.PI
                        const start2 = start + Math.PI
                        const arc = Math.PI
                        color = this.color[0]
                        createBurst(this.starCount!, starFactory, start, arc)
                        color = this.color[1]
                        createBurst(this.starCount!, starFactory, start2, arc)
                    } else {
                        color = this.color[0]
                        createBurst(this.starCount! / 2, starFactory)
                        color = this.color[1]
                        createBurst(this.starCount! / 2, starFactory)
                    }
                }
            }
        }

        const Star = {
            drawWidth: 3,
            airDrag: 0.98,
            airDragHeavy: 0.992,
            active: {} as any,
            _pool: [] as any[],

            _new() { return {} },

            add(x: number, y: number, color: string, angle: number, speed: number, life: number, speedOffX?: number, speedOffY?: number) {
                const instance = this._pool.pop() || this._new()
                instance.visible = true
                instance.heavy = false
                instance.x = x
                instance.y = y
                instance.prevX = x
                instance.prevY = y
                instance.color = color
                instance.speedX = Math.sin(angle) * speed + (speedOffX || 0)
                instance.speedY = Math.cos(angle) * speed + (speedOffY || 0)
                instance.life = life
                instance.fullLife = life
                instance.spinAngle = Math.random() * PI_2
                instance.spinSpeed = 0.8
                instance.spinRadius = 0
                instance.sparkFreq = 0
                instance.sparkSpeed = 1
                instance.sparkTimer = 0
                instance.sparkColor = color
                instance.sparkLife = 750
                instance.sparkLifeVariation = 0.25

                if (!this.active[color]) this.active[color] = []
                this.active[color].push(instance)
                return instance
            },

            returnInstance(instance: any) {
                instance.onDeath && instance.onDeath(instance)
                instance.onDeath = null
                instance.secondColor = null
                instance.transitionTime = 0
                instance.colorChanged = false
                this._pool.push(instance)
            }
        }

        const Spark = {
            drawWidth: 0,
            airDrag: 0.9,
            active: {} as any,
            _pool: [] as any[],

            _new() { return {} },

            add(x: number, y: number, color: string, angle: number, speed: number, life: number) {
                const instance = this._pool.pop() || this._new()
                instance.x = x
                instance.y = y
                instance.prevX = x
                instance.prevY = y
                instance.color = color
                instance.speedX = Math.sin(angle) * speed
                instance.speedY = Math.cos(angle) * speed
                instance.life = life
                if (!this.active[color]) this.active[color] = []
                this.active[color].push(instance)
                return instance
            },

            returnInstance(instance: any) {
                this._pool.push(instance)
            }
        }
        function createParticleArc(start: number, arcLength: number, count: number, randomness: number, particleFactory: (angle: number) => void) {
            const angleDelta = arcLength / count
            const end = start + arcLength - (angleDelta * 0.5)

            if (end > start) {
                for (let angle = start; angle < end; angle += angleDelta) {
                    particleFactory(angle + Math.random() * angleDelta * randomness)
                }
            } else {
                for (let angle = start; angle > end; angle += angleDelta) {
                    particleFactory(angle + Math.random() * angleDelta * randomness)
                }
            }
        }

        function createBurst(count: number, particleFactory: (angle: number, speed: number) => void, startAngle = 0, arcLength = PI_2) {
            const R = 0.5 * Math.sqrt(count / Math.PI)
            const C = 2 * R * Math.PI
            const C_HALF = C / 2

            for (let i = 0; i <= C_HALF; i++) {
                const ringAngle = i / C_HALF * PI_HALF
                const ringSize = Math.cos(ringAngle)
                const partsPerFullRing = C * ringSize
                const partsPerArc = partsPerFullRing * (arcLength / PI_2)

                const angleInc = PI_2 / partsPerFullRing
                const angleOffset = Math.random() * angleInc + startAngle
                const maxRandomAngleOffset = angleInc * 0.33

                for (let i = 0; i < partsPerArc; i++) {
                    const randomAngleOffset = Math.random() * maxRandomAngleOffset
                    let angle = angleInc * i + angleOffset + randomAngleOffset
                    particleFactory(angle, ringSize)
                }
            }
        }
        let currentFrame = 0
        let lastTime = 0

        function update(time: number) {
            if (!lastTime) lastTime = time
            const dt = time - lastTime
            lastTime = time

            const width = stageW
            const height = stageH
            const speed = simSpeed * dt / 16.66
            const timeStep = dt

            currentFrame++

            const starDrag = 1 - (1 - Star.airDrag) * speed
            const starDragHeavy = 1 - (1 - Star.airDragHeavy) * speed
            const sparkDrag = 1 - (1 - Spark.airDrag) * speed
            const gAcc = timeStep / 1000 * GRAVITY
            Object.keys(Star.active).forEach(color => {
                const stars = Star.active[color]
                for (let i = stars.length - 1; i >= 0; i--) {
                    const star = stars[i]
                    if (star.updateFrame === currentFrame) continue
                    star.updateFrame = currentFrame

                    star.life -= timeStep
                    if (star.life <= 0) {
                        stars.splice(i, 1)
                        Star.returnInstance(star)
                    } else {
                        const burnRate = Math.pow(star.life / star.fullLife, 0.5)
                        const burnRateInverse = 1 - burnRate

                        star.prevX = star.x
                        star.prevY = star.y
                        star.x += star.speedX * speed
                        star.y += star.speedY * speed

                        if (!star.heavy) {
                            star.speedX *= starDrag
                            star.speedY *= starDrag
                        } else {
                            star.speedX *= starDragHeavy
                            star.speedY *= starDragHeavy
                        }
                        star.speedY += gAcc

                        if (star.sparkFreq) {
                            star.sparkTimer -= timeStep
                            while (star.sparkTimer < 0) {
                                star.sparkTimer += star.sparkFreq * 0.75 + star.sparkFreq * burnRateInverse * 4
                                Spark.add(
                                    star.x, star.y, star.sparkColor,
                                    Math.random() * PI_2,
                                    Math.random() * star.sparkSpeed * burnRate,
                                    star.sparkLife * 0.8 + Math.random() * star.sparkLifeVariation * star.sparkLife
                                )
                            }
                        }
                    }
                }
            })
            Object.keys(Spark.active).forEach(color => {
                const sparks = Spark.active[color]
                for (let i = sparks.length - 1; i >= 0; i--) {
                    const spark = sparks[i]
                    spark.life -= timeStep
                    if (spark.life <= 0) {
                        sparks.splice(i, 1)
                        Spark.returnInstance(spark)
                    } else {
                        spark.prevX = spark.x
                        spark.prevY = spark.y
                        spark.x += spark.speedX * speed
                        spark.y += spark.speedY * speed
                        spark.speedX *= sparkDrag
                        spark.speedY *= sparkDrag
                        spark.speedY += gAcc
                    }
                }
            })

            render(speed)
            requestAnimationFrame(update)
        }

        function render(speed: number) {
            const { dpr } = mainStage
            const width = stageW
            const height = stageH
            const trailsCtx = trailsStage.ctx
            const mainCtx = mainStage.ctx

            trailsCtx.scale(dpr, dpr)
            mainCtx.scale(dpr, dpr)

            trailsCtx.globalCompositeOperation = 'source-over'
            trailsCtx.fillStyle = `rgba(0, 0, 0, ${0.175 * speed})`
            trailsCtx.fillRect(0, 0, width, height)

            mainCtx.clearRect(0, 0, width, height)

            trailsCtx.globalCompositeOperation = 'lighten'

            trailsCtx.lineWidth = Star.drawWidth
            trailsCtx.lineCap = 'round'
            mainCtx.strokeStyle = '#fff'
            mainCtx.lineWidth = 1
            mainCtx.beginPath()

            Object.keys(Star.active).forEach(color => {
                const stars = Star.active[color]
                trailsCtx.strokeStyle = color
                trailsCtx.beginPath()
                stars.forEach((star: any) => {
                    if (star.visible) {
                        trailsCtx.moveTo(star.x, star.y)
                        trailsCtx.lineTo(star.prevX, star.prevY)
                        mainCtx.moveTo(star.x, star.y)
                        mainCtx.lineTo(star.x - star.speedX * 1.6, star.y - star.speedY * 1.6)
                    }
                })
                trailsCtx.stroke()
            })
            mainCtx.stroke()

            trailsCtx.lineWidth = Spark.drawWidth
            trailsCtx.lineCap = 'butt'
            Object.keys(Spark.active).forEach(color => {
                const sparks = Spark.active[color]
                trailsCtx.strokeStyle = color
                trailsCtx.beginPath()
                sparks.forEach((spark: any) => {
                    trailsCtx.moveTo(spark.x, spark.y)
                    trailsCtx.lineTo(spark.prevX, spark.prevY)
                })
                trailsCtx.stroke()
            })

            trailsCtx.setTransform(1, 0, 0, 1, 0, 0)
            mainCtx.setTransform(1, 0, 0, 1, 0, 0)
        }
        function launchShell(x: number, y: number) {
            const shell = new Shell(crysanthemumShell(1.2))
            shell.launch(x, y)
        }
        let sequenceStep = 0
        let autoLaunchTimer: any

        function startConvergingSequence() {
            const runSequence = () => {
                if (sequenceStep === 0) {
                    launchShell(0, 0.5)
                    launchShell(1, 0.5)
                    autoLaunchTimer = setTimeout(runSequence, 800)
                } else if (sequenceStep === 1) {
                    launchShell(0.25, 0.6)
                    launchShell(0.75, 0.6)
                    autoLaunchTimer = setTimeout(runSequence, 800)
                } else if (sequenceStep === 2) {
                    launchShell(0.4, 0.7)
                    launchShell(0.6, 0.7)
                    autoLaunchTimer = setTimeout(runSequence, 800)
                } else if (sequenceStep === 3) {
                    const shell = new Shell(crysanthemumShell(2)) 
                    shell.launch(0.5, 0.9) 
                    autoLaunchTimer = setTimeout(runSequence, 1500)
                }

                sequenceStep = (sequenceStep + 1) % 4
            }
            runSequence()
        }

        requestAnimationFrame(update)
        startConvergingSequence()
        const handleResize = () => {
            width = window.innerWidth
            height = window.innerHeight
            stageW = width
            stageH = height
            trailsStage.resize(width, height)
            mainStage.resize(width, height)
        }

        window.addEventListener('resize', handleResize)

        return () => {
            window.removeEventListener('resize', handleResize)
            if (autoLaunchTimer) clearTimeout(autoLaunchTimer)
        }
    }, [isActive])

    if (!isActive) return null

    if (typeof window === 'undefined') return null

    return createPortal(
        <div
            ref={canvasContainerRef}
            className="fixed inset-0 pointer-events-none z-[100]"
            style={{ mixBlendMode: 'screen' }}
        />,
        document.body
    )
}
