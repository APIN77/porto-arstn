/**
 * Creates a cubic-bezier easing function matching CSS cubic-bezier(x1, y1, x2, y2).
 */
export function cubicBezier(x1: number, y1: number, x2: number, y2: number) {
  const sample = (a: number, b: number, u: number) =>
    ((1 - 3 * b + 3 * a) * u + (3 * b - 6 * a)) * u * u + 3 * a * u

  const slope = (a: number, b: number, u: number) =>
    3 * (1 - 3 * b + 3 * a) * u * u + 2 * (3 * b - 6 * a) * u + 3 * a

  return (x: number): number => {
    if (x <= 0) return 0
    if (x >= 1) return 1
    let u = x
    for (let i = 0; i < 6; i++) {
      const dx = sample(x1, x2, u) - x
      const d = slope(x1, x2, u)
      if (Math.abs(dx) < 1e-5 || Math.abs(d) < 1e-6) break
      u -= dx / d
    }
    if (u < 0 || u > 1) {
      let lo = 0
      let hi = 1
      u = x
      for (let i = 0; i < 12; i++) {
        const val = sample(x1, x2, u)
        if (val < x) lo = u
        else hi = u
        u = (lo + hi) * 0.5
      }
    }
    return sample(y1, y2, u)
  }
}
