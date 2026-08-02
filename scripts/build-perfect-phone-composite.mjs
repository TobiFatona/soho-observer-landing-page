import sharp from 'sharp'

const width = 1024
const height = 1536
const screenLeft = 330
const screenRight = 674
const screenTopLeft = 265
const screenTopRight = 334
const screenBottomLeft = 1089
const screenBottomRight = 1138
const screenWidth = screenRight - screenLeft

const container = await sharp('public/images/iphone-hero-container-final.png')
  .ensureAlpha()
  .raw()
  .toBuffer()
const { data: screen, info: screenInfo } = await sharp('design-reference/app-home-overlay-v2.png')
  .removeAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true })

const output = Buffer.from(container)

const topEdge = Array(width).fill(null)
for (let x = 250; x < 730; x += 1) {
  for (let y = 230; y < 460; y += 1) {
    if (container[(y * width + x) * 4 + 3] > 24) {
      topEdge[x] = y
      break
    }
  }
}

const rightEdge = Array(height).fill(null)
for (let y = 230; y < 1200; y += 1) {
  for (let x = 720; x >= 250; x -= 1) {
    if (container[(y * width + x) * 4 + 3] > 24) {
      rightEdge[y] = x
      break
    }
  }
}

const cornerRadii = {
  topLeft: { x: 0.09, y: 0.055 },
  topRight: { x: 0.13, y: 0.065 },
  bottomLeft: { x: 0.1, y: 0.05 },
  bottomRight: { x: 0.1, y: 0.05 },
}

function surfaceCoordinates(x, y) {
  const u = (x - screenLeft) / screenWidth
  const top = screenTopLeft + (screenTopRight - screenTopLeft) * u
  const bottom = screenBottomLeft + (screenBottomRight - screenBottomLeft) * u
  return { u, v: (y - top) / (bottom - top) }
}

function insideRoundedScreen(u, v) {
  if (u < 0 || u > 1 || v < 0 || v > 1) return false
  const tl = cornerRadii.topLeft
  const tr = cornerRadii.topRight
  const bl = cornerRadii.bottomLeft
  const br = cornerRadii.bottomRight
  if (u < tl.x && v < tl.y) return ((u - tl.x) / tl.x) ** 2 + ((v - tl.y) / tl.y) ** 2 <= 1
  if (u > 1 - tr.x && v < tr.y) return ((u - (1 - tr.x)) / tr.x) ** 2 + ((v - tr.y) / tr.y) ** 2 <= 1
  if (u < bl.x && v > 1 - bl.y) return ((u - bl.x) / bl.x) ** 2 + ((v - (1 - bl.y)) / bl.y) ** 2 <= 1
  if (u > 1 - br.x && v > 1 - br.y) return ((u - (1 - br.x)) / br.x) ** 2 + ((v - (1 - br.y)) / br.y) ** 2 <= 1
  return true
}

function insidePhoneGlass(x, y) {
  const nearestX = Math.max(0, Math.min(width - 1, Math.round(x)))
  const nearestY = Math.max(0, Math.min(height - 1, Math.round(y)))
  const top = topEdge[nearestX]
  const right = rightEdge[nearestY]
  if (top !== null && y < top + 8) return false
  if (right !== null && x > right - 8) return false
  return true
}

function sampleScreen(u, v, channel) {
  const sourceX = Math.max(0, Math.min(screenInfo.width - 1, u * (screenInfo.width - 1)))
  const sourceY = Math.max(0, Math.min(screenInfo.height - 1, v * (screenInfo.height - 1)))
  const x0 = Math.floor(sourceX)
  const y0 = Math.floor(sourceY)
  const x1 = Math.min(screenInfo.width - 1, x0 + 1)
  const y1 = Math.min(screenInfo.height - 1, y0 + 1)
  const tx = sourceX - x0
  const ty = sourceY - y0
  const a = screen[(y0 * screenInfo.width + x0) * 3 + channel]
  const b = screen[(y0 * screenInfo.width + x1) * 3 + channel]
  const c = screen[(y1 * screenInfo.width + x0) * 3 + channel]
  const d = screen[(y1 * screenInfo.width + x1) * 3 + channel]
  return (a * (1 - tx) + b * tx) * (1 - ty) + (c * (1 - tx) + d * tx) * ty
}

const sampleOffsets = [0.125, 0.375, 0.625, 0.875]
for (let y = 250; y <= 1150; y += 1) {
  for (let x = screenLeft - 1; x <= screenRight + 1; x += 1) {
    let coverage = 0
    for (const offsetY of sampleOffsets) {
      for (const offsetX of sampleOffsets) {
        const { u, v } = surfaceCoordinates(x + offsetX, y + offsetY)
        if (insideRoundedScreen(u, v) && insidePhoneGlass(x + offsetX, y + offsetY)) coverage += 1
      }
    }
    if (coverage === 0) continue
    const alpha = coverage / 16
    const { u, v } = surfaceCoordinates(x + 0.5, y + 0.5)
    const outputOffset = (y * width + x) * 4
    const baseAlpha = output[outputOffset + 3] / 255
    const compositeAlpha = alpha + baseAlpha * (1 - alpha)
    for (let channel = 0; channel < 3; channel += 1) {
      const foreground = sampleScreen(u, v, channel)
      const background = output[outputOffset + channel]
      output[outputOffset + channel] = Math.round((foreground * alpha + background * baseAlpha * (1 - alpha)) / compositeAlpha)
    }
    output[outputOffset + 3] = Math.round(compositeAlpha * 255)
  }
}

await sharp(output, { raw: { width, height, channels: 4 } })
  .png()
  .toFile('public/images/iphone-hero-composite-final.png')
