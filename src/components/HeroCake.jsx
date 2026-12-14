import React, { memo, useEffect, useRef } from 'react'

const turn = 2 * Math.PI

function makeRenderer(canvas, photo) {
  const context = canvas.getContext('2d')
  if (!context) return
  context.translate(-780, -140)
  const backdrop = context.createRadialGradient(1065, 359, 258, 1065, 359, 285)
  backdrop.addColorStop(0, '#200b02')
  backdrop.addColorStop(1, '#200b0200')
  const fade = context.createLinearGradient(0, 140, 0, 412)
  fade.addColorStop(0, 'transparent')
  fade.addColorStop(.1, 'black')
  fade.addColorStop(.88, 'black')
  fade.addColorStop(1, 'transparent')
  const light = context.createLinearGradient(805, 0, 1325, 0)
  light.addColorStop(0, '#ff994d15')
  light.addColorStop(.28, '#ffac6708')
  light.addColorStop(.72, '#1b040349')
  light.addColorStop(1, '#100103aa')

  const cream = new Path2D('M 1 52 Q -6 22 21 14 Q 42 9 45 -6 L 54 9 Q 80 13 82 26 Q 102 32 91 53 Q 50 71 1 52')
  const truffle = new Path2D()
  truffle.ellipse(25, 19, 25, 19, 0, 0, turn)
  const toppings = []
  function ring(count, radius, mask, texture) {
    for (let index = 0; index < count; index++) {
      toppings.push({ angle: turn * index / count, radius, mask, texture })
    }
  }
  ring(13, 209, cream, [997, 279, 96, 62])
  ring(14, 132, truffle, [983, 245, 50, 38])
  ring(5, 76, truffle, [983, 245, 50, 38])
  ring(3, 44, cream, [900, 270, 94, 60])

  const columns = Array.from({ length: 520 }, (_, index) => {
    const angle = Math.asin((index - 259.5) / 260)
    const depth = Math.cos(angle)
    return { angle, top: 292 + 54 * depth, height: 196 + 14 * depth }
  })

  return rotation => {
    context.clearRect(780, 140, 570, 430)
    context.fillStyle = backdrop
    context.fillRect(780, 140, 570, 272)
    context.globalCompositeOperation = 'destination-in'
    context.fillStyle = fade
    context.fillRect(780, 140, 570, 272)
    context.globalCompositeOperation = 'source-over'

    context.fillStyle = '#290805'
    context.beginPath()
    context.ellipse(1065, 293, 260, 64, 0, 0, turn)
    context.fill()
    for (const topping of toppings) {
      topping.depth = topping.radius * Math.cos(topping.angle + rotation)
    }
    toppings.sort((first, second) => first.depth - second.depth)
    for (const { angle, depth, radius, mask, texture } of toppings) {
      const [left, top, width, height] = texture
      const center = 1065 + radius * Math.sin(angle + rotation)
      context.save()
      context.translate(center, 294 + depth * .25 - (radius < 50 ? 14 : 0))
      const scale = 1 + depth / 1750
      context.scale(scale, scale)
      context.translate(-width / 2, -height)
      context.clip(mask)
      context.drawImage(photo, left, top, width, height, 0, 0, width, height)
      context.restore()
    }

    columns.forEach(({ angle, top, height }, index) => {
      const longitude = (angle - rotation) * 2
      const sample = 1065 + 119 * Math.asin(Math.sin(longitude))
      const curvature = (sample - 1065) ** 2 / 2200
      context.drawImage(photo, sample, 346 - curvature, 1, 208, 805 + index, Math.round(top), 1, Math.round(height))
    })
    context.globalCompositeOperation = 'source-atop'
    context.fillStyle = light
    context.fillRect(805, 290, 520, 270)
    context.globalCompositeOperation = 'source-over'
  }
}

export default memo(function HeroCake() {
  const photo = useRef(null)
  const canvas = useRef(null)
  useEffect(() => {
    const image = photo.current
    const surface = canvas.current
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    let frame, render, previous, rotation = 0
    function tick(time) {
      rotation = (rotation + (time - previous) * turn / 36000) % turn
      previous = time
      render(rotation)
      frame = requestAnimationFrame(tick)
    }
    function update() {
      cancelAnimationFrame(frame)
      surface.hidden = reduced.matches
      if (!visible || document.hidden || reduced.matches || !image.naturalWidth) return
      render ??= makeRenderer(surface, image)
      if (!render) return
      previous = performance.now()
      frame = requestAnimationFrame(tick)
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    observer.observe(surface.parentElement)
    image.addEventListener('load', update)
    reduced.addEventListener('change', update)
    document.addEventListener('visibilitychange', update)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      image.removeEventListener('load', update)
      reduced.removeEventListener('change', update)
      document.removeEventListener('visibilitychange', update)
    }
  }, [])
  return <div className="hero-scene" aria-hidden="true">
    <div className="hero-frame">
      <img ref={photo} className="hero-background" src="/bg1.jpeg" alt=""/>
      <canvas ref={canvas} width="570" height="430"/>
    </div>
  </div>
})
