import type { RGBColor, color } from  '@/type'
import { MAX_K, MAX_ITERATION } from '@/const'

const converToHEXColor = (el: RGBColor): color =>
  `#${Math.round(el.R).toString(16).padStart(2, "0")}` +
  `${Math.round(el.G).toString(16).padStart(2, "0")}` +
  `${Math.round(el.B).toString(16).padStart(2, "0")}`;

const converPixelsToHEXColor = (el:RGBColor[][]) => el.map(el => el.map(converToHEXColor))

const clacDistance = (x:RGBColor, y:RGBColor) => {
   return Math.sqrt(
         (x.R - y.R) ** 2 +
               (x.G - y.G) ** 2 +
                   (x.B - y.B) ** 2
   )
}
const calcMiddle = (x:RGBColor, y:RGBColor):RGBColor => {
  return {
    R:(x.R + y.R)/2,
    G:(x.G + y.G)/2,
    B:(x.B + y.B)/2,
  }
}

const clacDistanceForZero = (el:RGBColor) => clacDistance({R:0, G:0, B:0}, el)

const getDefaultColor = (k:number):RGBColor[] => Array.from({length: k}, (_, i) => ({R:255 / (k - 1) * i, G:255 / (k - 1) * i, B:255 / (k - 1) * i}));

const findIndexClaster = (kPoints:RGBColor[], color:RGBColorl): number => {
  let minPoint = 0
  kPoints.reduce((acc, el, i) => {
    const distance = clacDistance(color, el)
    if (distance < acc) minPoint = i

    return Math.min(distance, acc)
  }, +Infinity)
  return minPoint
}

const clasterizationStep = (kPoints:RGBColor[], colors:RGBColorl[]) => {
  let KClasters:[] = Array.from({length:kPoints.length},() => []) 
  colors.map((color) => {
    const indexK = findIndexClaster(kPoints, color)
    KClasters[indexK].push(color)
  })
  return KClasters 
}
const calcKPoints = (colors:RGBColor, k:number) => {
  const KPoints = getDefaultColor(k)
  let iter = MAX_ITERATION

  while (iter >= 0) {
    const KClasters = clasterizationStep(KPoints, colors)

    for (let i = 0; i < k; i++) {
      KPoints[i] = KClasters[i].reduce((acc, el) => calcMiddle(acc, el), KPoints[i]) 
    }
    iter--
  }

  return KPoints
}

export const Kmidle = (pixels:RGBColor[][]) => {
  const colors = pixels.flat()
  const KPoints = calcKPoints(colors, MAX_K)

  pixels = pixels.map(el => el.map(el => {
    return KPoints[findIndexClaster(KPoints, el)]
  })) 

  return converPixelsToHEXColor(pixels)
}


