// One drawing context per mounted lesson. Times are in seconds.
export function illustrator(c, sprites, stories) {
  const W = 1200,
    H = 600,
    PI = Math.PI
  const ink = '#153a40',
    teal = '#06736c',
    red = '#b04126',
    paper = '#fffdf6',
    gold = '#ffc55e'
  const clamp = (t) => Math.min(1, Math.max(0, t)),
    s = (t) => ((t = clamp(t)), t * t * (3 - 2 * t)),
    tween = (a, b, t) => a + (b - a) * t,
    seg = (t, start, len) => s((t - start) / len)
  function group(x, y, scale, fn, a = 1, rot = 0) {
    c.save()
    c.translate(x, y)
    c.scale(scale, scale)
    c.rotate(rot)
    c.globalAlpha *= clamp(a)
    fn()
    c.restore()
  }
  function shape(fill, stroke, w = 1) {
    if (fill) {
      c.fillStyle = fill
      c.fill()
    }
    if (stroke) {
      c.strokeStyle = stroke
      c.lineWidth = w
      c.stroke()
    }
  }
  function rect(x, y, w, h, col, r = 0, edge = null, lw = 1) {
    c.beginPath()
    c.roundRect(x, y, w, h, r)
    shape(col, edge, lw)
  }
  function clip(x, y, w, h, r, fn) {
    c.save()
    c.beginPath()
    c.roundRect(x, y, w, h, r)
    c.clip()
    fn()
    c.restore()
  }
  function oval(x, y, w, h, col, angle = 0, stroke = null, lw = 1) {
    c.beginPath()
    c.ellipse(x, y, w, h, angle, 0, 2 * PI)
    shape(col, stroke, lw)
  }
  function path(pts, col, stroke, w) {
    c.beginPath()
    c.moveTo(...pts[0])
    for (let p of pts.slice(1))
      p.length === 2 ? c.lineTo(...p) : p.length === 4 ? c.quadraticCurveTo(...p) : c.bezierCurveTo(...p)
    shape(col, stroke, w)
  }
  function line(x, y, X, Y, col, w = 2) {
    path(
      [
        [x, y],
        [X, Y],
      ],
      null,
      col,
      w,
    )
  }
  function grad(y1, y2, ...colors) {
    let g = c.createLinearGradient(0, y1, 0, y2)
    colors.forEach((a, i) => g.addColorStop(i / (colors.length - 1), a))
    return g
  }
  function label(str, x, y, size, fill = ink, weight = 700, align = 'center', family = 'Arial') {
    c.font = weight + ' ' + size + 'px ' + family
    c.textAlign = align
    c.textBaseline = 'middle'
    c.fillStyle = fill
    c.fillText(str, x, y)
  }
  function shadow(x, y, w, h, amt = 0.3) {
    group(x, y, 1, () => {
      c.scale(1, h / w)
      let g = c.createRadialGradient(0, 0, 0, 0, 0, w)
      g.addColorStop(0, 'rgba(43,23,18,' + amt + ')')
      g.addColorStop(1, 'rgba(71,39,20,0)')
      oval(0, 0, w, w, g)
    })
  }
  function actor(k, i, x, feet, ht, opacity = 1) {
    let a = sprites[k],
      im = a[Math.max(0, Math.min(a.length - 1, Math.round(i)))]
    group(x, feet, ht / 416, () => c.drawImage(im, -176, -382, 352, 416), opacity)
  }
  function cloud(x, y, k) {
    group(
      x,
      y,
      k,
      () => {
        for (let [dx, dy, r] of [
          [-45, 5, 23],
          [-10, -6, 32],
          [20, 0, 23],
          [47, 6, 17],
        ])
          oval(dx, dy, r * 1.5, r, '#fffdf1')
        rect(-96, 7, 187, 14, '#fffdf1', 8)
      },
      0.78,
    )
  }
  function pine(x, y, k, col) {
    group(x, y, k, () => {
      rect(-3, -50, 6, 50, col)
      for (let j = 0; j < 3; j++) {
        let w = 19 + 7 * j
        path(
          [
            [0, -110 + 21 * j],
            [w, -57 + 22 * j],
            [-w, -57 + 22 * j],
          ],
          col,
        )
      }
    })
  }
  function hills(t, p) {
    rect(0, 0, W, 450, grad(0, 358, '#83cbd9', '#d4ebe1', '#ffdfad'))
    oval(962, 98, 62, 62, '#fff6cc')
    for (let i = -1; i < 6; i++)
      cloud(i * 366 + 140 + ((t * 3) % 366) - p * 0.05, 86 + Math.sin(i * 8) * 35, 1.4 + (i % 2) * 0.48)
    for (let i = -1; i < 6; i++)
      group(i * 370 - p * 0.1, 0, 1, () => {
        path(
          [
            [-260, 345],
            [0, 126],
            [55, 182],
            [105, 150],
            [338, 344],
          ],
          '#93bbbd',
        )
        path(
          [
            [-86, 198],
            [0, 126],
            [55, 182],
            [105, 150],
            [175, 208],
            [99, 182],
            [53, 213],
            [23, 178],
            [-12, 191],
            [-15, 168],
          ],
          '#fbf7dd',
        )
      })
    for (let i = -2; i < 7; i++) oval(i * 340 - p * 0.19, 375, 275, 139 + Math.sin(i * 4) * 34, '#6c9d93')
    for (let i = 0; i < 32; i++) {
      let x = i * 62 - p * 0.3,
        y = 343 + Math.cos(i * 7) * 12,
        h = 49 + 28 * Math.cos(i * 11)
      if (i % 4 === 1 || i % 7 === 0) {
        rect(x, y - h, 77, h + 30, i % 2 ? '#ffe2b7' : '#f8eaca')
        path(
          [
            [x - 8, y - h],
            [x + 38, y - h - 37],
            [x + 85, y - h],
          ],
          '#c76e4b',
        )
        for (let j = 0; j < 3; j++) rect(x + 10 + j * 22, y - h + 10, 11, 18, '#679095', 2)
      } else pine(x, y + 21, 0.66 + 0.3 * Math.sin(i * 5), i % 3 ? '#376e69' : '#518778')
    }
  }
  function plant(x, y, k, t) {
    group(x, y, k, () => {
      shadow(0, 0, 100, 16)
      for (let j = -3; j <= 3; j++) {
        let dx = j * 23,
          h = 123 + 28 * Math.sin(6.9 * j) + 50 * (1 - Math.abs(j / 3))
        path(
          [
            [0, -44],
            [dx * 0.4, -120, dx, -h],
          ],
          null,
          '#39644b',
          4,
        )
        group(
          dx,
          -h,
          1,
          () => {
            path(
              [
                [0, 0],
                [-55, -34, -13, -69, 6, -87],
                [23, -64, 45, -17, 0, 0],
              ],
              j % 2 ? '#44876b' : '#266855',
            )
            line(0, -4, 5, -68, '#8db678', 2)
          },
          1,
          j * 0.36 + 0.05 * Math.sin(2 * t + j),
        )
      }
      path(
        [
          [-56, -72],
          [56, -72],
          [40, 0],
          [-40, 0],
        ],
        grad(-75, 0, '#af5139', '#ed9b61'),
      )
      rect(-63, -80, 126, 22, '#ec9967', 7)
      rect(-46, -10, 92, 11, '#a65339', 6)
      for (let j = -2; j <= 2; j++) oval(j * 17, -36, 4, 7, '#ffdfb2')
    })
  }
  function clock(x, y, r, h, m) {
    group(x, y, r / 60, () => {
      oval(0, 3, 60, 60, '#183e42')
      oval(0, 0, 53, 53, '#fff6dc')
      for (let i = 0; i < 12; i++)
        group(0, 0, 1, () => rect(-2, -47, 4, i % 3 === 0 ? 12 : 7, ink), 1, (i * PI) / 6)
      for (let [a, l] of [
        [(h + m / 60) / 6, 28],
        [m / 30, 39],
      ])
        group(0, 0, 1, () => rect(-3, -l, 6, l + 6, ink, 3), 1, a * PI)
      oval(0, 0, 6, 6, '#cb5534')
    })
  }
  function station(t, p) {
    hills(t, p)
    rect(0, 350, W, 112, '#727973')
    for (let i = 0; i < 3; i++) rect(0, 359 + i * 36, W, 6, '#364952')
    for (let i = 0; i < 21; i++) {
      let x = i * 84 - p * 0.49
      rect(x, 309, 6, 44, '#254f55')
      line(x, 315, x + 84, 315, '#365c59', 5)
    }
    for (let x of [224, 1250, 2276])
      group(x - p * 0.48, 0, 1, () => {
        rect(-8, 52, 16, 305, '#41676b')
        rect(-57, 180, 114, 46, '#164c57', 6)
        label('Seedorf', 0, 204, 24, '#fffcef')
        rect(-22, 33, 44, 32, '#39606a')
      })
  }
  function canopy(p) {
    for (let x of [416, 1540, 2664])
      group(x - p, 0, 1, () => {
        rect(-209, 0, 6, 78, ink)
        rect(-62, 0, 6, 78, ink)
        rect(-239, 63, 203, 75, '#163e4b', 7)
        label('Gleis', -174, 101, 33, '#f9f4d9')
        label('2', -83, 103, 57, '#fffcec')
        rect(30, 0, 7, 91, ink)
        clock(33, 104, 50, 10, 10)
      })
    rect(0, 0, 1200, 48, grad(0, 48, '#153940', '#365e61'))
    for (let j = 0; j < 30; j++) {
      let x = j * 112 - p * 1.07
      path(
        [
          [x, 0],
          [x + 34, 0],
          [x + 105, 44],
          [x + 77, 44],
        ],
        '#527573',
      )
    }
    rect(0, 39, 1200, 13, '#173e48')
    rect(0, 51, 1200, 5, '#dda667')
  }
  function platform(p) {
    rect(0, 432, 1200, 168, grad(432, 600, '#b9a68e', '#eadabe'))
    for (let j = 0; j < 34; j++) {
      let x = j * 112 - (p % 112) - 100
      line(x, 432, x + (x - 600) * 0.68, 600, '#8c7c6b60', 2)
    }
    for (let y of [433, 458, 502, 563]) line(0, y, 1200, y, '#9279615c', 2)
    rect(0, 441, 1200, 13, '#ffe189')
    for (let j = 0; j < 64; j++) rect(j * 21 - (p % 21), 444, 14, 5, '#c19646', 3)
  }
  function windowPane(x, y, w, h) {
    rect(x, y, w, h, '#152d39', 13)
    rect(x + 5, y + 5, w - 10, h - 10, grad(y, y + h, '#276175', '#78a5ad'), 9)
    clip(x + 6, y + 6, w - 12, h - 12, 9, () => {
      for (let a of [x + 9, x + w - 52]) {
        rect(a, y + h - 50, 47, 84, '#27404b', 14)
        rect(a + 7, y + h - 50, 33, 11, '#eeb166', 6)
      }
      path(
        [
          [x + 27, y],
          [x + 73, y],
          [x + 19, y + h],
          [x - 27, y + h],
        ],
        '#e6ffff30',
      )
      path(
        [
          [x + 88, y],
          [x + 99, y],
          [x + 45, y + h],
          [x + 34, y + h],
        ],
        '#e6ffff42',
      )
    })
  }
  function train(door, open, t, board = null) {
    group(door, 0, 1, () => {
      rect(-224, 377, 2950, 52, '#27383c', 16)
      for (let x = -180; x < 2400; x += 237) {
        oval(x, 408, 33, 33, '#162d35')
        oval(x, 408, 17, 17, '#789091')
      }
      rect(-240, 129, 2920, 278, grad(130, 410, '#e8d6b3', '#fff5da', '#e8d4b9'), [76, 20, 10, 24])
      clip(-240, 129, 2920, 278, [76, 20, 10, 24], () => {
        rect(-240, 131, 2950, 21, '#abab9d')
        rect(-240, 169, 2950, 150, '#173e50')
        rect(-240, 322, 2950, 11, '#da503b')
        rect(-240, 374, 2950, 40, grad(374, 406, '#e55038', '#b1342e'))
        for (let i = 0; i < 3; i++) {
          let x = i * 1040
          for (let j = 0; j < 5; j++) windowPane(x + 114 + j * 165, 187, 146, 114)
          windowPane(x - 215, 187, 105, 114)
          rect(x + 757, 132, 32, 275, '#23434d', 4)
          for (let j = 0; j < 3; j++) line(x + 763 + j * 9, 142, x + 763 + j * 9, 399, '#4c6667', 3)
          label('2', x + 106, 354, 32, ink)
          rect(x + 187, 344, 205, 18, '#beb19b', 7)
          for (let j = 0; j < 5; j++) line(x + 198 + j * 39, 351, x + 221 + j * 39, 351, '#837969', 3)
        }
        rect(-89, 158, 178, 254, '#12333d', 16)
        clip(-83, 164, 166, 245, 12, () => {
          rect(-82, 164, 164, 246, grad(164, 410, '#594a41', '#e0a95c'))
          rect(-59, 192, 118, 97, '#7b9ea1', 12)
          rect(-86, 373, 172, 36, '#674431')
          rect(-86, 373, 172, 7, '#ffe7a6')
          if (board) board()
          for (let sign of [-1, 1]) {
            let x = (sign < 0 ? -84 : 0) + sign * 82 * open
            rect(x, 160, 84, 250, grad(160, 410, '#f17846', '#cb392b'), 2, '#882a22', 2)
            windowPane(x + 9, 183, 66, 114)
            rect(x + (sign < 0 ? 66 : 10), 318, 7, 42, '#ffc497', 4)
          }
        })
        for (let y of [349, 376]) oval(-213, y, 10, 10, '#ff5434', 0, '#7b231b', 4)
      })
      rect(-95, 402, 190, 9, '#3c4942', 4)
    })
  }
  const mod = (n, w) => ((n % w) + w) % w
  function groveTree(x, y, k, t, dark = false) {
    group(x, y, k, () => {
      let u = Math.sin(t * 1.8 + x) * 3
      path(
        [
          [-8, 0],
          [-5, -108],
          [5, -108],
          [9, 0],
        ],
        '#805741',
      )
      path(
        [
          [0, -43],
          [-27, -77],
        ],
        null,
        '#805741',
        6,
      )
      for (let [a, b, r, col] of [
        [-25, -93, 33, 0],
        [25, -87, 37, 0],
        [15, -126, 37, 1],
        [-20, -115, 42, 1],
        [5, -148, 31, 2],
        [-30, -133, 24, 2],
      ]) {
        oval(
          a + u,
          b,
          r,
          r * 1.12,
          (dark ? ['#24564f', '#347568', '#5d9660'] : ['#428065', '#77a158', '#a7c65c'])[col],
        )
      }
      for (let i = 0; i < 8; i++)
        oval(-35 + 35 * Math.sin(i * 7) + u, -115 + 31 * Math.cos(i * 7), 4, 9, '#ffffb234', i)
    })
  }
  function villageHouse(x, y, k, n) {
    group(x, y, k, () => {
      rect(-52, -90, 108, 90, ['#fee8b4', '#efa77c', '#fff4df', '#f4c99f'][mod(n, 4)])
      rect(36, -119, 11, 34, '#a76445')
      path(
        [
          [-61, -88],
          [-4, -132],
          [61, -88],
        ],
        n % 2 ? '#ab5a3d' : '#526b73',
      )
      rect(-59, -90, 117, 6, '#8c503f')
      for (let i = -1; i < 2; i++)
        for (let j = 0; j < 2; j++) {
          rect(i * 34 - 10, -72 + 37 * j, 20, 27, '#fff5d7', 2)
          rect(i * 34 - 7, -69 + 37 * j, 14, 21, '#65969b')
          line(i * 34, -69 + j * 37, i * 34, -48 + j * 37, '#fff4d6', 2)
        }
      rect(-9, -38, 18, 38, '#815843', 3)
    })
  }
  function tea(x, y, t, k = 1) {
    group(x, y, k, () => {
      shadow(0, 4, 70, 10, 0.45)
      oval(0, 0, 65, 11, '#c6b79b')
      oval(0, -4, 65, 10, '#fff6dd')
      oval(36, -33, 19, 16, null, 0, '#fef6da', 9)
      path(
        [
          [-41, -60],
          [41, -60],
          [40, -7, 25, -3],
          [10, 3, -23, -3],
          [-39, -7, -41, -60],
        ],
        grad(-60, 0, '#fff9e5', '#f6e9c7', '#ddcba6'),
      )
      rect(-38, -45, 76, 10, '#cf6c37', 4)
      oval(0, -60, 41, 8, '#fffdf3')
      oval(0, -59, 35, 5, '#87482c')
      for (let j = -1; j <= 1; j++) {
        let v = (t * 0.8 + 0.33 * j + 3) % 1,
          y = -62 - 69 * v
        path(
          [
            [j * 12 + 6 * Math.sin(t * 5 + j), y],
            [j * 12 - 15, y - 13, j * 12 + 17, y - 18, j * 12, y - 34],
          ],
          null,
          'rgba(255,255,255,' + 0.7 * Math.sin(PI * v) + ')',
          5,
        )
      }
    })
  }
  function bench(x, y, k) {
    group(x, y, k, () => {
      shadow(0, 0, 145, 22)
      for (let a of [-76, 72]) {
        rect(a, -91, 10, 91, '#345554', 4)
        line(a + 5, -31, a + 22, 0, '#345554', 9)
      }
      for (let j = 0; j < 3; j++) {
        rect(-108, -84 + j * 21, 225, 16, '#a95533', 5)
        rect(-107, -83 + j * 21, 223, 9, '#d99043', 4)
      }
      rect(-111, -34, 233, 10, '#804731', 4)
    })
  }
  function flowers(x, y, k, t) {
    group(x, y, k, () => {
      for (let j = 0; j < 12; j++) {
        let h = 18 + 9 * Math.sin(j * 7),
          u = 4 * Math.sin(j + t * 3)
        path(
          [
            [j * 12, 0],
            [j * 12 + u * 3, -13, j * 12 + u, -h],
          ],
          null,
          '#457242',
          3,
        )
        if (j % 3 === 0) oval(j * 12 + u, -h, 7, 7, j % 2 ? '#fff4d2' : '#ffb343')
      }
    })
  }
  function autoBody(x, y, k, theta, distance, brake) {
    group(
      x,
      y,
      k,
      () => {
        shadow(0, 1, 161, 26, 0.54)
        for (let i of [-85, 90])
          group(i, -33, 1, () => {
            oval(0, 0, 33, 33, '#172e3f')
            oval(0, 0, 24, 24, '#475967')
            oval(0, 0, 19, 19, '#faf0d6')
            for (let j = 0; j < 6; j++)
              group(0, 0, 1, () => rect(-2, 5, 5, 11, '#778786', 2), 1, (j * PI) / 3 + distance / 32)
            oval(0, 0, 6, 6, '#294555')
          })
        let bob = Math.sin(distance * 0.09) * 1.1
        group(0, bob, 1, () => {
          path(
            [
              [-135, -30],
              [-147, -30, -145, -85, -120, -93],
              [-94, -141, -74, -155, -37, -155],
              [12, -155],
              [42, -154, 62, -129, 85, -96],
              [115, -92, 148, -86, 149, -47],
              [147, -30],
              [127, -30],
              [127, -87, 52, -87, 52, -30],
              [-46, -30],
              [-48, -88, -123, -86, -124, -30],
            ],
            grad(-156, -29, '#ffe687', '#ffb82e', '#f38a29'),
            '#9e5528',
            3,
          )
          path(
            [
              [-110, -94],
              [-93, -130, -66, -145, -41, -145],
              [8, -145],
              [40, -145, 58, -118, 73, -94],
            ],
            grad(-141, -94, '#719eaa', '#21475b'),
            '#603c2b',
            4,
          )
          path(
            [
              [-40, -141],
              [-20, -141],
              [-56, -97],
              [-75, -97],
            ],
            '#cff9ff61',
          )
          path(
            [
              [25, -139],
              [44, -125],
              [18, -96],
              [-5, -96],
            ],
            '#cff9ff61',
          )
          line(-16, -142, -21, -93, '#273d45', 9)
          line(-21, -88, -20, -44, '#c37a20', 2)
          line(67, -84, 64, -69, '#c37a20', 2)
          rect(-11, -84, 19, 5, '#815032', 3)
          rect(-89, -84, 19, 5, '#815032', 3)
          rect(53, -100, 23, 15, '#df7422', 7, '#994c2a', 2)
          rect(-139, -85, 15, 24, brake ? '#ff4320' : '#c84324', 6)
          rect(128, -76, 19, 19, '#fffad4', 7, '#db8424', 2)
          rect(126, -44, 30, 13, '#324554', 6)
          rect(-147, -44, 23, 11, '#324554', 6)
          rect(-45, -42, 96, 8, '#71442a', 3)
        })
      },
      1,
      theta,
    )
  }
  function cone(x, y, k = 1) {
    group(x, y, k, () => {
      shadow(0, 0, 54, 9, 0.6)
      rect(-33, -9, 65, 12, '#4b4641', 4)
      path(
        [
          [-23, -9],
          [-6, -76],
          [6, -76],
          [24, -9],
        ],
        '#f3672d',
      )
      path(
        [
          [-19, -23],
          [-16, -38],
          [16, -38],
          [20, -23],
        ],
        '#fff8d7',
      )
      path(
        [
          [-12, -50],
          [-9, -62],
          [10, -62],
          [13, -50],
        ],
        '#fff8d7',
      )
    })
  }
  function atHarbour(t) {
    rect(0, 0, W, 600, grad(0, 262, '#76c8dc', '#d0ece6', '#ffe1a8'))
    oval(242, 103, 51, 51, '#fff4c2')
    for (let i = 0; i < 6; i++) cloud(i * 249 + 80 + 12 * t, 65 + (i % 2) * 39, 1.07)
    for (let i = 0; i < 6; i++) oval(10 + 245 * i, 253, 181, 62 + (i % 3) * 27, '#87a8a4')
    for (let i = 0; i < 13; i++) villageHouse(i * 120 + 389, 246, 0.89 + 0.17 * (i % 2), i)
    rect(0, 243, W, 134, grad(244, 382, '#5fa9b5', '#93d3c8'))
    for (let i = 0; i < 97; i++)
      rect(mod(i * 483 - t * 28, 1280) - 75, 249 + mod(i * 71, 114), 22 + (i % 29), 3, '#fff8d895', 2)
    group(94, 247, 1, () => {
      oval(0, 0, 134, 15, '#567b6a')
      path(
        [
          [-22, 0],
          [-12, -126],
          [12, -126],
          [23, 0],
        ],
        '#fff6dd',
      )
      for (let j of [-0.9, -0.4]) {
        let y = j * 116,
          w = 23 + y * 0.08
        path(
          [
            [-w, y],
            [w, y],
            [w + 2, y + 25],
            [-w - 2, y + 25],
          ],
          '#cc5437',
        )
      }
      rect(-13, -145, 27, 22, '#ffd371', 2, ink, 4)
      path(
        [
          [-22, -146],
          [0, -164],
          [22, -146],
        ],
        ink,
      )
      rect(-7, -27, 14, 28, ink, 7)
      rect(-23, -127, 46, 8, ink, 3)
    })
    group(196 + 32 * t, 302 + 3 * Math.cos(t * 3), 0.85, () => {
      line(0, -112, 0, 1, '#523c36', 5)
      path(
        [
          [-6, -106],
          [-74, -20],
          [-6, -13],
        ],
        '#fff7e4',
      )
      path(
        [
          [6, -97],
          [7, -16],
          [65, -19],
        ],
        '#e5864a',
      )
      path(
        [
          [-76, -7],
          [81, -7],
          [52, 12],
          [-60, 12],
        ],
        ink,
      )
      line(-84, 13, 33, 13, '#fffcdf', 3)
    })
    for (let j = 0; j < 4; j++) {
      const x = 76 + 73 * t + j * 117,
        y = 40 + (j % 2) * 24,
        h = -14 * Math.cos(5 * t + j)
      path(
        [
          [x - 23, y + h],
          [x - 9, y - 9, x, y + 3],
          [x + 9, y - 9, x + 23, y + h],
        ],
        null,
        '#365967',
        3,
      )
    }
    rect(0, 363, 1200, 131, '#677e83')
    for (let j = 0; j < 15; j++) rect(j * 92, 291, 9, 72, ink, 3)
    line(0, 301, 1200, 301, ink, 8)
    line(0, 334, 1200, 334, ink, 6)
    rect(0, 454, 1200, 146, grad(452, 598, '#b89776', '#efd09b'))
    rect(0, 453, 1200, 10, '#fff4ce')
    for (let x = -3; x < 13; x++) line(x * 125, 463, x * 155 - 190, 602, '#a181625a', 3)
    for (let y of [485, 528, 584]) line(0, y, W, y, '#a181626e', 3)
  }
  function gardenBed(t) {
    rect(0, 0, W, H, grad(0, 393, '#79c6dc', '#ffe7c2'))
    oval(983, 87, 56, 56, '#fff0b4')
    for (let j = 0; j < 6; j++) cloud(j * 287 + 19 - 7 * t, 97 - 31 * (j % 2), 1.31)
    for (let j = 0; j < 9; j++) oval(j * 177, 344, 195, 146 + Math.cos(j) * 42, '#89b594')
    for (let x of [27, 413, 582, 1158]) groveTree(x, 302, 1.13, t, true)
    rect(0, 294, 1200, 305, grad(298, 600, '#acd66d', '#5f9e65'))
    for (let j = 0; j < 31; j++) {
      let x = 41 * j - 14
      path(
        [
          [x, 333],
          [x, 215],
          [x + 17, 198],
          [x + 34, 215],
          [x + 34, 333],
        ],
        '#fff3d7',
      )
    }
    for (let y of [240, 300]) rect(0, y, 1200, 16, '#f4dba8')
    for (let j = 0; j < 24; j++) oval(j * 55, 392, 72, 61 + 32 * Math.sin(3 * j), j % 2 ? '#78a349' : '#508353')
    for (let j = 0; j < 10; j++) flowers(j * 141, 434, 1.86, t)
    path(
      [
        [0, 454],
        [498, 408, 1200, 452],
        [1200, 585],
        [611, 555, 0, 591],
      ],
      grad(420, 576, '#d7ac78', '#e8c58c'),
    )
    for (let j = 0; j < 91; j++) oval((j * 367) % 1200, 452 + ((j * 53) % 107), 3 + (j % 6), 2, '#ad693938')
    for (let j = 0; j < 9; j++) flowers(162 * j, 605, 1.2, t)
  }
  function seat() {
    shadow(112, 582, 236, 30, 0.7)
    rect(76, 435, 114, 145, '#273d47', 14)
    rect(56, 569, 177, 17, '#28444f', 8)
    rect(-83, 408, 466, 57, '#2b4b58', 19)
    rect(-76, 392, 479, 59, grad(390, 445, '#548684', '#25525b'), 24)
    rect(-88, 400, 487, 9, '#8fb9a3', 4)
    path(
      [
        [-80, 434],
        [-74, 112],
        [-67, 79, -34, 78],
        [62, 78],
        [97, 80, 103, 119],
        [163, 385],
        [155, 435],
      ],
      grad(80, 426, '#215569', '#193947'),
    )
    path(
      [
        [9, 93],
        [104, 90],
        [126, 92, 127, 122],
        [162, 390],
        [48, 390],
      ],
      '#4d8387',
    )
    path(
      [
        [63, 229],
        [118, 204, 143, 227],
        [169, 384],
        [98, 383],
      ],
      '#396d74',
    )
    for (let j = 0; j < 3; j++) line(84 + 18 * j, 245, 107 + 18 * j, 375, '#9fbfb648', 3)
    rect(-16, 86, 162, 124, grad(87, 208, '#598d90', '#266271'), 28)
    rect(3, 88, 125, 103, '#f5edda', 16)
    rect(3, 170, 125, 7, '#cb603e')
  }
  const sin = Math.sin,
    cos = Math.cos,
    lerp = tween,
    clamp01 = clamp,
    deep = '#193d46',
    coral = '#c85937',
    cream = '#fff2c9'
  function ring(x, y, rx, ry, t) {
    oval(x, y, rx + 3 * sin(6 * t), ry + 2 * sin(6 * t), null, 0, '#fff6cb', 11)
    oval(x, y, rx + 3 * sin(6 * t), ry + 2 * sin(6 * t), null, 0, teal, 5)
  }
  function pearl(x, y, k, color = '#fffbdc') {
    oval(x, y, k, k, color)
  }
  function cap(x, y, txt, size = 32, col = deep) {
    c.font = 'bold ' + size + 'px Arial'
    const w = c.measureText(txt).width + size * 1.35,
      h = size * 1.65
    rect(x - w / 2, y - h / 2, w, h, col, h / 2)
    label(txt, x, y + 1, size, '#fff9e9')
  }
  function adult(which, idx, x, y, k = 0.72, flip = 1, shade = 1) {
    if (shade) shadow(x, y, 159 * k, 23 * k, 0.46 * shade)
    group(x, y, k, () => {
      c.scale(flip, 1)
      c.drawImage(sprites[which][Math.round(idx)], -320, -694, 640, 700)
    })
  }
  function posture(index, x, y, k = 0.72, flip = 1, shade = 1) {
    adult('L', index, x, y, k, flip, shade)
  }
  function walker(x, y, t, k = 0.57, who = 'step', flip = 1, shade = 1) {
    const n = sprites[who].length
    adult(who, Math.floor(mod(t * 20, n)), x, y, k, flip, shade)
  }
  function kid(idx, x, y, k = 1, flip = 1, rot = 0) {
    shadow(x, y, 116 * k, 18 * k, 0.44)
    group(
      x,
      y,
      k,
      () => {
        c.scale(flip, 1)
        c.drawImage(sprites.mia[idx], -192, -488, 384, 512)
      },
      1,
      rot,
    )
  }
  function sunSky(t) {
    rect(0, 0, W, H, grad(0, 380, '#78c8da', '#b9e7e7', '#fce2a9'))
    pearl(949, 92, 51, '#fff4cb')
    for (let i = 0; i < 5; i++) cloud(i * 299 + mod(t * 8, 299), 72 + sin(8 * i) * 26, 0.9 + 0.15 * cos(i))
  }
  function river(t, y = 320) {
    rect(0, y, 1200, 600 - y, grad(y, 600, '#69bfbf', '#44989e', '#3b7c8e'))
    for (let j = 0; j < 92; j++)
      rect(mod(j * 251 - t * 48, 1300) - 90, y + mod(j * 53, 600 - y), 34 + (j % 7) * 9, 4, '#d3f9e57a', 2)
  }
  function wood(y, h = 600 - y) {
    rect(0, y, W, h, grad(y, 600, '#b77b4b', '#f2bd80'))
    for (let i = 0; i < 14; i++) line(i * 103, y, i * 163 - 340, 600, '#a96a4769', 2)
    for (let j = 1; j < 4; j++) line(0, y + j * j * 16, 1200, y + j * j * 16, '#a162425a', 2)
  }
  function wall(t) {
    rect(0, 0, W, H, grad(0, 380, '#e7ca91', '#fff1cf'))
    rect(0, 290, W, 165, '#83a99a')
    for (let i = 0; i < 27; i++) rect(i * 46, 290, 3, 155, '#486f6729')
    rect(0, 278, 1200, 15, '#fff5d6')
    rect(0, 293, 1200, 6, '#75563752')
    rect(0, 437, 1200, 22, '#506f65')
    wood(459)
  }
  function shelf(x, y, n = 9) {
    rect(x - 5, y - 2, n * 25 + 24, 17, '#935737', 4)
    rect(x - 7, y - 8, n * 25 + 29, 9, '#db9861', 5)
    for (let i = 0; i < n; i++) {
      let h = 65 + Math.cos(i * 12.3) * 12 + sin(i * 2.32) * 17
      rect(x + 6 + i * 25, y - h - 8, 23, h, ['#b34838', '#257573', '#faad42', '#4c6280', '#e17b54'][i % 5], 3)
      rect(x + 9 + i * 25, y - 27, 17, 4, '#fbe6af')
    }
  }
  function houseWindow(x, y, w, h, t, night = false) {
    rect(x - 16, y - 16, w + 32, h + 32, '#8a532e45', 15)
    rect(x - 20, y - 21, w + 35, h + 35, '#fff7e1', 14)
    clip(x, y, w, h, 4, () => {
      group(x, y, Math.max(w / 1020, h / 366), () => hills(t, 0))
      if (night) {
        rect(x, y, w, h, '#1e305fb8')
        pearl(x + w * 0.66, y + 48, 29, '#ffebaa')
        for (let i = 0; i < 8; i++) pearl(x + mod(i * 73, w), y + 12 + mod(i * 81, 120), 2)
      }
    })
    rect(x + w / 2 - 5, y, 10, h, '#fff7e0')
    rect(x, y + h * 0.4, w, 9, '#fff7e0')
    rect(x - 40, y + h + 8, w + 76, 19, '#b47346', 6)
  }
  function rug(x, y, k = 1) {
    oval(x, y, 420 * k, 62 * k, '#b75939')
    oval(x, y - 4, 413 * k, 58 * k, '#efd699')
    for (let i = 0; i < 3; i++) oval(x, y - 4, (392 - i * 13) * k, (52 - i * 2) * k, null, 0, '#b87448', 2)
  }
  function star(x, y, r, col) {
    let a = []
    for (let i = 0; i < 10; i++) {
      let v = i % 2 ? r * 0.51 : r
      a.push([x + v * sin((i * PI) / 5), y - v * cos((i * PI) / 5)])
    }
    path(a, col)
  }
  function book(x, y, k = 1, a = 0) {
    group(
      x,
      y,
      k,
      () => {
        rect(-68, -44, 139, 103, '#842d25', 8)
        rect(-59, -40, 125, 95, '#ffefbe', 5)
        rect(-68, -58, 134, 106, '#d85a34', 7)
        rect(-64, -58, 13, 110, '#a23e25', 6)
        rect(-45, -48, 102, 87, null, 5, '#ffc577', 3)
        star(8, -6, 33, '#fff2a8')
      },
      1,
      a,
    )
  }
  function ball(x, y, r, a = 0, color = '#dc5f35') {
    group(
      x,
      y,
      r / 67,
      () => {
        pearl(0, 0, 67, color)
        clip(-67, -67, 134, 134, 67, () => {
          for (let j of [-1, 1])
            path(
              [
                [-63, j * 31],
                [0, -j * 18, 63, j * 31],
              ],
              null,
              '#fff0bc',
              15,
            )
          pearl(0, 0, 13, '#e7a639')
          let g = c.createRadialGradient(-23, -34, 4, 0, 0, 69)
          g.addColorStop(0, '#fff6de65')
          g.addColorStop(0.5, '#fbc97100')
          g.addColorStop(1, '#67261e69')
          pearl(0, 0, 67, g)
        })
      },
      1,
      a,
    )
  }
  function steam(x, y, t, k = 1) {
    group(x, y, k, () => {
      for (let i = 0; i < 5; i++) {
        let u = mod(t * 0.71 + 0.21 * i, 1),
          a = 24 * sin(i * 8) + 11 * sin(t * 4 + i)
        path(
          [
            [a, -98 * u],
            [a - 33, -115 * u - 9, a + 31, -118 * u - 17, a - 4, -114 * u - 38],
          ],
          null,
          'rgba(255,255,252,' + 0.75 * sin(PI * u) + ')',
          8,
        )
      }
    })
  }
  function railFence(y, col = '#22514f') {
    for (let i = 0; i < 17; i++) rect(i * 78, y - 87, 9, 88, col, 4)
    rect(0, y - 80, 1200, 9, col)
    rect(0, y - 32, 1200, 7, col)
  }
  function drawScene(number, t, m) {
    c.save()
    c.lineCap = 'round'
    c.lineJoin = 'round'
    clip(0, 0, 1200, 600, 0, () => drawers[number](t, m))
    c.restore()
  }
  const drawers = {}

  function grip(x, y, k, flip = 1, young = false, angle = 0) {
    const col = young ? '#ffdbb0' : '#ecc198',
      shade = young ? '#c88a68' : '#ae7652'
    group(
      x,
      y,
      k,
      () => {
        c.scale(flip, 1)
        oval(0, 0, 17, 14, col, 0, shade, 1.5)
        for (let i = 0; i < 4; i++) {
          let dx = 12 - i * 6
          line(dx, -7 + i, dx - 2, 6 + i * 0.88, shade, 8)
          line(dx, -8 + i, dx - 2, 5 + i * 0.88, col, 6.5)
        }
        path(
          [
            [-12, 3],
            [-20, -15, -5, -20, 9, -14],
            [15, -11, 11, -6, 5, -7],
            [-6, -9, -1, 1, -12, 3],
          ],
          col,
          shade,
          1.2,
        )
      },
      1,
      angle,
    )
  }
  function arm(x, y, tx, ty, k, kid = false) {
    const col = kid ? '#ffdbb0' : '#ecc198'
    line(x, y, tx, ty, kid ? '#d9a37f' : '#b17c52', k + 2)
    line(x, y, tx, ty, col, k)
    line(x, y - k * 0.24, tx, ty - k * 0.22, kid ? '#ffe5c7' : '#f7cfa5', k * 0.33)
  }
  function apron(x, y, k) {
    group(x, y, k / 0.83, () => {
      path(
        [
          [-36, -325],
          [38, -325],
          [38, -306],
          [48, -249],
          [-40, -249],
          [-25, -295],
        ],
        '#a86d74',
      )
      path(
        [
          [-38, -308],
          [42, -305],
          [41, -289],
          [-31, -292],
        ],
        '#ffe2b8',
      )
      line(-30, -309, 36, -306, '#e5c5a2', 3)
      path(
        [
          [-34, -324],
          [24, -322],
          [33, -304],
          [-29, -307],
        ],
        '#915864',
      )
    })
  }
  function giveBook(t, m, tag1 = 'es', tag2 = 'ihr') {
    wall(t)
    houseWindow(820, 36, 300, 195, t)
    for (let j = 1; j < 5; j++) shelf(10, j * 115, 10)
    plant(1102, 495, 0.91, t)
    rug(595, 533, 1.18)
    const approach = clamp(t / 1.42),
      l = 254 + 266 * approach,
      extend = seg(t, 1.32, 0.58),
      take = seg(t, 1.83, 0.57),
      release = seg(t, 2.44, 0.47),
      away = seg(t, 2.92, 1.12)
    const mx = 754 + 54 * away,
      bx = l + 63 + 24 * extend + 89 * release + 72 * away,
      by = 252 + 3 * sin(approach * PI * 6) - 1 * extend + 49 * release + 12 * away
    const lx = lerp(bx - 44, l + 28, release),
      ly = lerp(by + 37, 289, release)
    shadow(l, 534, 132, 17)
    if (approach < 1) {
      clip(0, 0, 1200, 365, 0, () => posture(6, l, 532, 0.76, 1, 0))
      clip(0, 365, 1200, 235, 0, () => walker(l, 532, t, 0.76, 'step', 1, 0))
    } else posture(6, l, 532, 0.76, 1, 0)
    apron(l, 532, 0.76)
    arm(l - 33, 243, lx, ly, 19)
    const tx = lerp(mx - 55, bx + 44 - 84 * away, take),
      ty = lerp(367, by + 28, take)
    const ex = lerp(mx - 47, mx - 78 + 47 * release, seg(t, 1.14, 0.84)),
      ey = lerp(329, 292 + 45 * release, seg(t, 1.14, 0.84))
    shadow(mx, 532, 92, 16)
    group(mx, 532, 0.79, () => {
      c.scale(-1, 1)
      clip(-192, -488, 247, 512, 0, () => c.drawImage(sprites.mia[0], -192, -488, 384, 512))
      clip(54, -488, 138, 141, 0, () => c.drawImage(sprites.mia[0], -192, -488, 384, 512))
      clip(54, -267, 138, 290, 0, () => c.drawImage(sprites.mia[0], -192, -488, 384, 512))
    })
    arm(mx - 37, 284, ex, ey, 15, true)
    arm(ex, ey, tx, ty, 13, true)
    if (release > 0.4) arm(mx + 39, 296, mx + 39, 357, 15, true)
    book(bx, by, 0.82)
    if (release > 0.4) {
      let wrap = seg(t, 2.65, 0.72)
      arm(mx + 40, 346, mx + 49 - 58 * wrap, 368 - 30 * wrap, 13, true)
      grip(mx + 49 - 58 * wrap, 368 - 30 * wrap, 0.61, -1, true)
    }
    grip(lx, ly, 0.9, 1, false, -0.09)
    grip(tx, ty, 0.72, -1, true, 0.19)
    if (m && t > 1.05) {
      group(
        0,
        0,
        1,
        () => {
          cap(bx - 31 * take, by - 93, tag1, 34, teal)
          cap(mx, 96, tag2, 35, red)
        },
        seg(t, 1.05, 0.35),
      )
    }
  }
  drawers[22] = giveBook
  drawers[24] = (t, m) => {
    gardenBed(t)
    bench(1041, 435, 0.98)
    let u = clamp((t - 0.32) / 2.1),
      x = 125 + 614 * u
    let v = seg(t, 2.65, 0.72),
      k = seg(t, 3.54, 0.41),
      ballx = lerp(1120, 772, 1 - (1 - clamp(t / 2.21)) ** 2),
      by = 476 - 158 * (1 - u) * Math.abs(sin(PI * (1 - u) * 3.5)) - 179 * k
    shadow(ballx, 524, 75, 14, 0.35)
    if (u < 1) adult('jog', Math.floor(t * 20) % 15, x, 530, 0.73)
    else posture(clamp((t - 2.43) / 1.64) * 39 + 10, x, 530, 0.73)
    ball(ballx + 14 * k, by, 52, t < 2.2 ? ballx / 51 : 0.9)
    if (m) {
      if (t < 3.96) cap(lerp(182, 740, u), 64, 'Wer?', 34, red)
      else cap(740, 59, 'Lena', 34, teal)
    }
  }
  function kitchen(t) {
    wall(t)
    houseWindow(88, 47, 288, 171, t)
    for (let j = 0; j < 3; j++) {
      let x = 721 + 149 * j
      rect(x, -26, 142, 220, '#39736c', 10)
      rect(x + 12, -12, 118, 187, '#629388', 5)
      pearl(x + 108, 151, 8, cream)
    }
    for (let j = 0; j < 5; j++)
      for (let i = 0; i < 21; i++) rect(i * 60, 207 + j * 53, 57, 50, (i + j) % 2 ? '#efd2a2' : '#fae5bf', 3)
    plant(102, 255, 0.48, t)
  }
  function soupPot(x, y, t, done) {
    group(x, y, 1, () => {
      shadow(0, 6, 238, 22)
      if (!done) for (let i = -4; i <= 4; i++) oval(34 * i, -3, 10, 14 + 9 * Math.abs(sin(11 * t + i)), '#f99d33')
      rect(-174, -120, 348, 80, '#345059', 25)
      rect(-140, -141, 280, 135, grad(-141, 0, '#f1764f', '#d94626', '#a43d27'), 39)
      rect(-122, -116, 23, 78, '#ffb47175', 11)
      oval(0, -139, 145, 35, '#fff3c7')
      oval(0, -138, 135, 29, '#f1a336')
      for (let j = 0; j < 17; j++) {
        let a = j * 17 + t * (done ? 0.2 : 2)
        oval(
          (113 - (j % 4) * 17) * cos(a),
          -138 + ((j % 3) * 8 + 4) * sin(a),
          11,
          5,
          ['#ce5e1d', '#6b8b36', '#ffdf85'][j % 3],
          0.2 * cos(a),
        )
      }
      if (!done)
        for (let i = 0; i < 9; i++)
          pearl(-119 + i * 29, -143 - 29 * mod(i * 3.2 + t * 2, 1), 2 + 4 * mod(t * 2 + i * 0.74, 1), '#fff5d788')
      steam(31, -133, t, 1.3)
    })
  }
  drawers[28] = (t, m) => {
    kitchen(t)
    const done = m && t > 3.4
    posture(6, 365, 690, 1.06)
    rect(0, 473, W, 127, '#965d39')
    rect(0, 409, W, 105, grad(409, 515, '#f2be75', '#ffdb94'))
    rect(0, 507, W, 14, '#c28747')
    rect(404, 434, 388, 54, '#29474a', 26)
    soupPot(593, 468, t, done)
    let pour = m ? seg(t, 2.38, 1.04) : 0,
      sw = sin(5 * t) * (1 - pour),
      hx = 395 + 23 * sw + 54 * pour,
      hy = 297 + 7 * cos(5 * t) * (1 - pour) - 42 * pour
    let x = hx + 168 + 19 * sw,
      y = hy + 33 + 11 * cos(t * 5) * (1 - pour) - 8 * pour
    apron(365, 690, 1.06)
    arm(316, 285, hx, hy, 25)
    line(hx - (x - hx) * 0.26, hy - (y - hy) * 0.26, x, y, '#6c412b', 19)
    line(hx - (x - hx) * 0.26, hy - (y - hy) * 0.26 - 3, x, y - 3, '#d28b4d', 9)
    grip(hx, hy, 1.26, 1, false, Math.atan2(y - hy, x - hx))
    let tip = m ? seg(t, 3.38, 0.59) : 0
    oval(x, y, 37, 17, '#995026', 0.1 + tip * 0.84)
    if (tip < 1) oval(x, y - 6, 33 * (1 - tip), 10, '#f3a331', 0.1 + tip * 0.84)
    group(-290 * pour, 43 * pour, 1, () => {
      shadow(934, 491, 150, 16)
      path(
        [
          [812, 406],
          [1056, 406],
          [1044, 496, 930, 492],
          [828, 486, 812, 406],
        ],
        '#258584',
      )
      oval(934, 408, 124, 27, '#fff1cb')
      oval(934, 409, 110, 19, '#e2c499')
      if (m && t > 3.51) {
        let u = seg(t, 3.51, 0.72)
        oval(934, 409, 110 * u, 19 * u, '#ed932a')
        for (let i = 0; i < 7; i++)
          oval(934 + 76 * u * sin(i * 5), 409 + 8 * u * cos(i * 3), 10 * u, 5 * u, i % 2 ? '#6d902c' : '#ffcd72')
        steam(954, 396, t, u)
      }
    })
    if (m && t > 3.38 && t < 4.29)
      line(
        x + 22,
        y + 13 + 149 * seg(t, 4.02, 0.26),
        643,
        lerp(y + 13, 450, seg(t, 3.38, 0.14)),
        '#f4a330',
        12 - 8 * seg(t, 4, 0.25),
      )
  }
  function harbor(t, p, city, name = 'Hamburg') {
    sunSky(t)
    river(t, 234)
    group(-p, 0, 1, () => {
      if (city) {
        for (let i = 0; i < 15; i++) {
          let x = 90 * i,
            h = 91 + 37 * sin(i * 7)
          rect(x, 245 - h, 89, h, '#a94d35')
          path(
            [
              [x, 245 - h],
              [x + 44, 210 - h],
              [x + 89, 245 - h],
            ],
            '#40636a',
          )
          for (let j = 0; j < 4; j++)
            for (let k = 0; k < 3; k++) rect(x + 9 + j * 21, 254 - h + k * 26, 10, 16, '#ffe6bd', 2)
        }
        rect(603, 102, 276, 149, '#a85339')
        path(
          [
            [603, 132],
            [619, 15],
            [661, 135, 759, 38, 840, 40],
            [878, 19],
            [878, 132],
          ],
          '#427a93',
        )
        for (let x = 625; x < 871; x += 23) for (let y = 98; y < 209; y += 22) rect(x, y, 11, 12, '#d7ebdf')
        if (name === 'Köln') {
          for (let x of [656, 804]) {
            rect(x - 32, 91, 64, 143, ink)
            path(
              [
                [x - 35, 94],
                [x, 0],
                [x + 35, 94],
              ],
              ink,
            )
            rect(x - 11, 114, 22, 97, gold, 11)
          }
        }
        cap(747, 176, name, 34)
      } else {
        oval(690, 241, 130, 14, '#759a6a')
        path(
          [
            [659, 241],
            [676, 87],
            [704, 87],
            [722, 241],
          ],
          '#fff7da',
        )
        for (let y of [121, 185]) rect(671 - (y - 121) * 0.12, y, 39 + (y - 121) * 0.26, 30, '#c14a2c')
        rect(669, 62, 42, 38, '#ffd775', 4, ink, 7)
        path(
          [
            [659, 63],
            [691, 31],
            [722, 63],
          ],
          ink,
        )
        rect(679, 203, 24, 37, ink, 6)
      }
      group(392 + 34 * t, 308 + 4 * sin(t * 3), 1, () => {
        path(
          [
            [-91, 0],
            [78, 0],
            [48, 26],
            [-66, 26],
          ],
          '#8e3a2a',
        )
        line(0, 0, 0, -139, ink, 5)
        path(
          [
            [-7, -128],
            [-83, -11],
            [-7, -11],
          ],
          cream,
        )
        path(
          [
            [6, -110],
            [7, -12],
            [78, -12],
          ],
          '#f29744',
        )
      })
    })
  }
  function destination(t, m, name = 'Hamburg') {
    const d = seg(t, 1.61, 3.18),
      end = seg(t, 4.75, 1.87)
    group(600, 277, 0.56 + 0.44 * d + 0.115 * end, () => {
      c.translate(-600, -277)
      rect(-790, -470, 2800, 1700, '#9dd8dd')
      rect(-760, -510, 2900, 760, grad(0, 380, '#78c8da', '#b9e7e7', '#fce2a9'))
      harbor(t, 0, m, name)
      for (let i of [-1, 1]) {
        rect(i < 0 ? -680 : 1200, 234, 680, 198, '#69bfbf')
      }
      rect(-790, 373, 2800, 740, m ? '#8daf7b' : '#f5d288')
      if (!m) for (let i = 0; i < 32; i++) oval(i * 68 - 580, 373 + 3 * sin(i + t * 4), 63, 9, '#fff6dc')
      for (let j = 0; j < 11; j++) {
        const a = mod(j * 133, 1260)
        oval(a - 130, 411 + mod(j * 49, 81), 12, 4, '#b9976d77')
      }
      for (let side of [-1, 1])
        group(600, 0, 1, () => {
          c.scale(side, 1)
          for (let i = 0; i < 6; i++) groveTree(460 + i * 130, 515 + i * 15, 1.48 + 0.24 * i, t, i % 2 === 1)
          path(
            [
              [77, 421],
              [186, 421],
              [815, 1020],
              [205, 1020],
            ],
            '#a0a293',
          )
          path(
            [
              [77, 421],
              [186, 421],
              [815, 1020],
              [205, 1020],
            ],
            null,
            '#fcf0c9',
            6,
          )
          for (let j = 0; j < 5; j++) line(81 + 25 * j, 440 + 116 * j, 203 + 122 * j, 440 + 116 * j, '#58696c', 4)
        })
      path(
        [
          [119, 1000],
          [504, 417],
          [696, 417],
          [1081, 1000],
        ],
        '#686358',
      )
      for (let j = 0; j < 11; j++) {
        let depth = j * j * 6
        line(503 - depth * 0.68, 423 + depth, 697 + depth * 0.68, 423 + depth, '#453a39', 6 + j * 2.1)
      }
      for (let q of [-1, 1]) line(600 + q * 53, 421, 600 + q * 349, 1000, '#e6e3cb', 10)
      group(-690, -28, 1, () => {
        rect(834, 344, 12, 139, ink)
        rect(1068, 344, 12, 139, ink)
        rect(784, 302, 341, 89, deep, 11, paper, 5)
        label(m ? name + ' Hbf' : 'Strandbahnhof', 954, 349, 38, paper)
      })
      const y = lerp(894, 474, 1 - (1 - clamp((t - 1.6) / 3.13)) ** 2)
      group(600, y, 0.66 + (y - 474) * 0.0047, () => {
        shadow(0, 0, 193, 31)
        rect(-158, -240, 316, 231, '#c34431', 50)
        rect(-141, -260, 282, 75, '#c8cac2', 32)
        rect(-163, -230, 326, 164, deep, 38)
        rect(-127, -172, 254, 81, '#72989d', 16)
        path(
          [
            [-127, -163],
            [-73, -172],
            [-123, -98],
          ],
          '#bfe2e1',
        )
        label(m ? name : 'Seebad', 0, -202, 30, cream)
        rect(-158, -72, 316, 17, cream)
        for (let q of [-1, 1]) pearl(q * 113, -38, 14, '#ffad6d')
        rect(-69, -28, 138, 30, '#3e4449', 8)
      })
      if (t > 4.64) {
        let r = clamp((t - 4.64) / 1.73)
        if (r < 1) walker(702 + 211 * r, 479 + 42 * r, t, 0.21 + r * 0.18)
        else posture(0, 913, 521, 0.39)
      }
    })
  }
  drawers[37] = (t, m) => {
    if (t >= 1.64) {
      destination(t, m)
      rect(0, 0, W, H, 'rgba(255,243,216,' + (1 - seg(t, 1.64, 0.26)) + ')')
      return
    }
    rect(0, 0, W, H, '#eedfbd')
    rect(0, 448, W, 152, '#587072')
    rect(54, 18, 1101, 414, ink, 51)
    clip(70, 34, 1069, 381, 44, () => {
      hills(t, t * 474)
      for (let j = 0; j < 6; j++) {
        let x = j * 307 - 437 * t + 377
        groveTree(x, 430, 1.92, t, true)
      }
      for (let j = 0; j < 4; j++) {
        let x = 810 + j * 80 - t * 46,
          y = 94 + (j % 2) * 22
        path(
          [
            [x - 19, y + 10 * sin(6 * t)],
            [x - 7, y - 4, x, y + 4],
            [x + 9, y - 5, x + 19, y + 10 * sin(6 * t)],
          ],
          null,
          ink,
          3,
        )
      }
      rect(0, 365, 1200, 8, '#486562')
      for (let j = 0; j < 9; j++) rect(mod(j * 173 - 560 * t, 1557), 365, 14, 53, '#516762')
    })
    group(0, sin(t * 15), 1, () => {
      group(25, 0, 1, seat)
      adult('sit', Math.floor(mod(4 * t, 17)), 368, 573, 1.06)
      rect(0, 339, 196, 37, ink, 13)
      rect(0, 335, 196, 15, '#c7894b', 7)
      rect(974, 507, 153, 29, '#7d5429', 10)
      rect(1008, 398, 86, 73, null, 8, ink, 13)
      rect(937, 432, 231, 141, '#b85b38', 17)
      for (let i of [975, 1115]) rect(i, 431, 18, 144, '#6c3b2b', 7)
      rect(1016, 464, 59, 46, cream, 6)
      star(1047, 487, 20, '#d75737')
    })
    rect(0, 0, W, H, 'rgba(255,243,216,' + seg(t, 1.38, 0.26) + ')')
  }
  function apple(x, y, r, t) {
    group(
      x,
      y,
      r / 100,
      () => {
        line(0, -64, 14, -133, '#6b432c', 12)
        path(
          [
            [11, -110],
            [28, -151, 84, -139, 89, -135],
            [58, -96, 30, -97, 11, -110],
          ],
          '#408059',
        )
        path(
          [
            [0, -70],
            [-93, -120, -140, -13, -64, 81],
            [-36, 108, -24, 91, 0, 95],
            [43, 103, 66, 101, 93, 30],
            [136, -72, 60, -101, 0, -70],
          ],
          grad(-100, 98, '#ff9853', '#db4826', '#a8281e'),
        )
        oval(-49, -34, 17, 32, '#ffce997a', 0.49)
      },
      1,
      t,
    )
  }
  drawers[42] = (t, m) => {
    if (m === 0) {
      sunSky(t)
      for (let i = 0; i < 9; i++) groveTree(i * 182 + 30, 450, 1.7, t, i % 2 === 0)
      rect(0, 317, W, 283, '#a2bd65')
    } else {
      wall(t)
      shelf(50, 157, 13)
      shelf(820, 157, 13)
    }
    rect(0, 406, 1200, 194, grad(401, 586, '#ffcf8a', '#d99658'))
    for (let j = 0; j < 4; j++) line(0, 424 + j * 49, 1200, 424 + j * 49, '#b6673866', 4)
    const r = [
      [131, 80],
      [102, 102],
      [0.92, 1.51],
    ][m]
    for (let j = 0; j < 2; j++) {
      let x = 345 + j * 510,
        q = clamp((t - j * 0.52) / 1.66),
        ht = m === 2 ? r[j] * 108 : r[j] * 2,
        h = 452 - ht,
        fall = 1 - clamp(q / 0.56) ** 2
      let y =
        452 -
        ht * 0.5 -
        445 * fall -
        96 * Math.abs(sin(PI * clamp((q - 0.56) / 0.44) * 2)) * (1 - clamp((q - 0.56) / 0.44))
      shadow(x, 455, ht * 0.74, 18, 0.52)
      if (m === 0) apple(x, y, r[j], (1 - q) * 1.5)
      else if (m === 1) ball(x, y, r[j], q * 5, j ? '#438994' : '#e36d34')
      else book(x, y, r[j], (1 - q) * 0.65)
      cap(x, 524, j ? 'B' : 'A', 36)
      if (t > 2.31) {
        let p = seg(t, 2.31, 0.64),
          ax = j ? 638 : 562
        line(ax, 454, ax, 454 - ht * p, teal, 6)
        line(ax - 18, 454 - ht * p, ax + 18, 454 - ht * p, teal, 6)
        line(ax - 18, 454, ax + 18, 454, teal, 6)
        c.setLineDash([8, 10])
        line(ax, 454 - ht * p, x, 454 - ht * p, teal, 3)
        c.setLineDash([])
      }
    }
    if (t > 3.1) cap(600, 113, ['A > B', 'A = B', 'A < B'][m], 38)
  }
  function keyArt(x, y, k, a = 0) {
    group(
      x,
      y,
      k,
      () => {
        line(2, 0, 109, 0, '#7d4b22', 20)
        for (let u of [74, 101]) line(u, 2, u, 22, '#844b21', 20)
        line(2, -3, 109, -3, '#f7ba34', 14)
        for (let u of [74, 101]) line(u, -4, u, 19, '#ffc331', 13)
        oval(-18, -2, 30, 30, null, 0, '#865630', 19)
        oval(-18, -4, 30, 30, null, 0, '#ffcf54', 14)
        line(10, -8, 105, -8, '#fff3c0', 4)
      },
      1,
      a,
    )
  }
  function doorViz(t) {
    wall(t)
    rect(583, 16, 347, 457, '#80412c', 13)
    rect(601, 36, 311, 431, '#cc7542', 9)
    for (let x of [624, 757]) for (let y of [61, 271]) rect(x, y, 114, 165, '#ac5432', 5, '#f19457', 5)
    rect(608, 155, 50, 141, '#703e2c', 12)
    oval(633, 249, 14, 14, '#ffe088')
    pearl(633, 248, 6, ink)
    line(633, 248, 633, 257, ink, 7)
    group(
      635,
      196,
      1,
      () => {
        rect(-15, -12, 89, 25, '#ffc04b', 10)
      },
      1,
      0.24 * sin(t * 18) * seg(t, 1.13, 0.12) * (1 - seg(t, 1.92, 0.19)),
    )
    rug(740, 496, 0.56)
    plant(1070, 503, 1.54, t)
    houseWindow(70, 88, 213, 162, t)
    if (t < 1.17) walker(296 + 225 * t, 526, t, 0.68)
    else if (t < 2.04) posture(t < 1.38 ? 1 : 3, 556, 526, 0.68)
    else adult('sp', Math.min(45, 25 + (t - 2.04) * 17), 543, 526, 0.68)
    if (t > 2.28) {
      group(
        310,
        171,
        1,
        () => {
          pearl(131, 45, 9, paper)
          pearl(106, 25, 16, paper)
          oval(0, 0, 112, 85, paper)
          keyArt(-18, -1, 0.87, -0.34)
          line(-55, -56, 55, 54, red, 10)
        },
        seg(t, 2.28, 0.32),
      )
    }
  }
  drawers[55] = (t, m) => {
    if (!m || t < 3.06) doorViz(t)
    if (m && t >= 2.8) {
      const alpha = seg(t, 2.8, 0.26),
        r = t - 3.06
      group(
        0,
        0,
        1,
        () => {
          wall(t)
          houseWindow(375, 36, 425, 189, t)
          plant(1116, 502, 1.21, t)
          shelf(42, 177, 9)
          walker(528 + r * 245, 483, r, 0.6)
          rect(0, 399, 1200, 201, grad(401, 600, '#ffd692', '#c98951'))
          rect(0, 561, 1200, 39, '#895134')
          for (let j = 0; j < 4; j++) line(0, 406 + j * 43, 1200, 406 + j * 43, '#7b442a4d', 2)
          book(217, 471, 1.44, 0.13)
          shadow(607, 505, 192, 20)
          keyArt(533, 469, 1.58, -0.23)
          if (r > 0.58) ring(597, 449, 178, 79, r)
          cap(205, 65, 'Vorher', 34, '#684879')
        },
        alpha,
      )
    }
  }
  function butterfly(x, y, t, k) {
    group(
      x,
      y,
      k,
      () => {
        for (let d of [-1, 1])
          group(0, 0, 1, () => {
            c.scale(d * (0.6 + 0.38 * cos(18 * t)), 1)
            oval(21, -11, 16, 29, '#fdab35', 0.8, ink, 3)
            pearl(14, 12, 12, '#df6726')
            pearl(25, -18, 6, cream)
          })
        oval(0, 0, 4, 23, ink)
      },
      1,
      -0.33 + 0.16 * sin(t * 3),
    )
  }
  drawers[57] = (t, m) => {
    wall(t)
    rect(408, 59, 691, 379, '#ca975d', 7)
    clip(424, 70, 657, 335, 4, () => group(322, 45, 0.95, () => hills(t, 0)))
    rect(406, 392, 708, 21, '#fff0c8', 5)
    const r = m ? seg(t, 0.95, 1.68) : 0,
      x = 442 + 313 * r
    rect(744, 71, 334, 321, '#8ccdd344', 2, '#fff4d4', 14)
    rect(750, 202, 319, 14, '#fff4d4')
    rect(x, 79, 305, 309, '#4387a779', 4, '#fff6d9', 18)
    path(
      [
        [x + 39, 375],
        [x + 156, 91],
        [x + 188, 91],
        [x + 73, 375],
      ],
      '#ffffff78',
    )
    rect(x, 203, 295, 14, '#fff6d9')
    rect(x + 5, 141, 21, 103, '#815331', 9)
    line(x + 10, 170, x + 10, 216, '#ffcc81', 10)
    rect(372, 398, 763, 32, '#ab623a', 7)
    rect(375, 397, 758, 11, '#e4a768', 6)
    plant(153, 502, 1.53, t)
    if (t < 0.64) walker(240 + t * 224, 529, t, 0.691)
    else {
      const ax = 386 + 313 * r
      if (r > 0 && r < 1) {
        shadow(ax, 529, 105, 17)
        clip(0, 295, 1200, 305, 0, () => walker(ax, 529, t, 0.69, 'step', 1, 0))
        clip(0, 0, 1200, 297, 0, () => posture(3, ax, 529, 0.69, 1, 0))
      } else posture(t < 0.84 ? 1 : 3, ax, 529, 0.69)
    }
    if (!m || t < 1.64) butterfly(641 + 54 * sin(t * 3), 177 + 36 * sin(t * 5), t, 0.88)
    else {
      let q = seg(t, 1.64, 2.8)
      butterfly(591 - 324 * q + 62 * sin(q * 6), 206 + 71 * sin(q * 9) - 68 * q, t, 0.88 + q * 0.6)
    }
  }
  function envelope(x, y, k, a = 0) {
    group(
      x,
      y,
      k,
      () => {
        rect(-98, -59, 196, 118, '#fff9e5', 9, '#b48254', 4)
        path(
          [
            [-95, -48],
            [0, 15],
            [95, -48],
          ],
          '#eed6ae',
          '#b97c49',
          4,
        )
        for (let j = 0; j < 3; j++) line(-19, 21 + j * 10, 62, 21 + j * 10, '#776544', 3)
        rect(54, -49, 34, 36, '#368888', 2)
        star(71, -31, 14, '#fef4cf')
      },
      1,
      a,
    )
  }
  function postBox(t) {
    const q = seg(t, 0.56, 1.4),
      shift = seg(t, 2.15, 0.85)
    sunSky(t)
    for (let i = 0; i < 11; i++) villageHouse(i * 137, 393, 2 + (i % 3) * 0.29, i)
    rect(0, 376, 1200, 224, '#d7be9b')
    for (let j = 0; j < 12; j++) line(j * 125, 380, j * 168 - 208, 600, '#b89775', 2)
    for (let j = 0; j < 4; j++) line(0, 404 + j * 63, 1200, 404 + j * 63, '#b89775')
    groveTree(75, 419, 2.13, t)
    bench(1052, 488, 1.14)
    shadow(590, 552, 250, 29, 0.54)
    rect(500, 277, 188, 270, '#2e4d56', 19)
    rect(453, 530, 284, 26, '#274450', 12)
    rect(388, 107, 396, 315, '#c57b20', 39)
    rect(378, 95, 390, 302, grad(95, 393, '#ffd757', '#ed9b19'), 32)
    rect(413, 143, 317, 41, '#764720', 12)
    rect(426, 153, 291, 29, ink, 7)
    clip(0, -100, 1200, 277, 0, () => {
      envelope(571 - 400 * (1 - seg(t, 0, 0.78)), 70 + 191 * q, 1.12, 0.14 * (1 - q))
    })
    rect(404, 176, 341, 15, '#ea9c26', 5)
    envelope(571, 294, 0.8)
    if (t > 1.99)
      group(766, 294, shift, () => {
        pearl(0, 0, 47, teal)
        path(
          [
            [-20, -1],
            [-5, 15],
            [24, -19],
          ],
          null,
          paper,
          10,
        )
      })
  }
  drawers[63] = (t, m) => {
    postBox(t)
    let u = seg(t, 2.37, 0.52)
    if (u > 0)
      group(
        0,
        0,
        1,
        () => {
          hills(t, 0)
          rect(0, 341, W, 260, '#76a954')
          rect(0, 392, W, 169, '#61737c')
          for (let i = 0; i < 11; i++) rect(i * 159, 529, 92, 7, cream)
          for (let i = 0; i < 8; i++) pine(i * 196 + 50, 386, 0.9 + (i % 3) * 0.45, '#2c6850')
          group(-208 + 390 * (t - 2.36), 498, 1, () => {
            shadow(0, 0, 276, 21, 0.44)
            for (let x of [-142, 132]) {
              pearl(x, -30, 42, ink)
              pearl(x, -30, 23, '#bdd1c2')
              group(x, -30, 1, () => line(-16, 0, 16, 0, ink, 7), 1, t * 10)
            }
            rect(-213, -243, 289, 199, '#f9bd29', 16)
            envelope(-66, -140, 0.89)
            path(
              [
                [84, -46],
                [84, -193],
                [161, -193],
                [206, -127],
                [223, -108],
                [223, -46],
              ],
              '#efa32b',
            )
            path(
              [
                [96, -181],
                [152, -181],
                [188, -125],
                [96, -125],
              ],
              ink,
            )
            rect(205, -86, 22, 22, cream, 6)
          })
        },
        u,
      )
  }
  function cup(x, y, kind, amount, t) {
    group(x, y, 1, () => {
      let col = ['#d8952b', '#763c25', '#fbad20', '#a6dbdd'][kind]
      shadow(0, 0, 143, 24, 0.44)
      oval(0, -7, 121, 18, cream)
      if (kind < 2) oval(83, -83, 38, 35, null, 0, cream, 15)
      path(
        [
          [-86, -161],
          [86, -161],
          [74, -49, 59, -16],
          [0, 0, -59, -16],
          [-80, -46, -86, -161],
        ],
        '#f8ffea8c',
        '#fff2d4',
        8,
      )
      if (amount > 0)
        group(0, -18, 1, () => {
          c.scale(1, amount)
          path(
            [
              [-80, -131],
              [80, -131],
              [71, -37, 53, 0],
              [0, 11, -53, 0],
              [-71, -38, -80, -131],
            ],
            col,
          )
          oval(0, -131, 80, 13, kind === 1 ? '#b88146' : col)
        })
      oval(0, -161, 87, 15, null, 0, cream, 7)
      if (kind === 0) {
        line(55, -159, 81, -94, cream, 3)
        rect(63, -112, 33, 37, '#478960', 6)
      }
      if (kind < 2 && amount > 0.6) steam(0, -162, t)
      line(-68, -139, -61, -73, '#ffffffa1', 8)
    })
  }
  drawers[80] = (t, m) => {
    wall(t)
    shelf(40, 152, 8)
    plant(1103, 230, 0.8, t)
    rect(235, -112, 732, 594, '#284b53', 57)
    rect(258, 76, 688, 386, '#3d696c', 28)
    rect(223, 7, 752, 139, grad(0, 155, '#9c462e', '#ce6642'), 28)
    for (let j = 0; j < 7; j++) rect(274 + j * 56, 34, 34, 38, '#712f22', 7)
    clock(879, 73, 49, 9, 15)
    rect(0, 429, 1200, 171, grad(420, 600, '#f7c98e', '#d99961'))
    for (let j = 0; j < 2; j++) {
      let x = 411 + j * 365,
        kind = m >= 2 && j ? 2 : j,
        n = m === 0 || m === j + 2
      rect(x - 32, 145, 64, 52, ink, 8)
      rect(x - 20, 183, 40, 23, '#97afb1', 5)
      cap(x, 119, ['Tee', 'Kaffee', 'Saft'][kind], 30)
      let q = clamp((t - 0.66 - j * 0.22) / 1.81)
      if (n && q > 0 && q < 1) rect(x - 7, 202, 14, 244 - 139 * q, ['#e09634', '#80401e', '#ffb62e'][kind])
      let away = n ? 0 : seg(t, 0.72, 1.38)
      cup(x + away * (j ? 676 : -676), 458 + 37 * away, kind, n ? q : 0, t)
    }
    if (m === 1 && t > 1.41) cup(600, 740 - 253 * seg(t, 1.41, 0.96), 3, 0.82, t)
  }
  function drops(t, n, bottom = 600) {
    for (let i = 0; i < n; i++) {
      let y = mod(i * 76.31 + t * (487 + (i % 5) * 96), bottom + 80) - 52,
        x = mod(i * 59.3 - y * 0.22, 1210)
      line(x, y, x - 9, y + 29, i % 2 ? '#d4f6ffc2' : '#d4f6ff75', i % 3 ? 2 : 3)
    }
  }
  drawers[81] = (t, m) => {
    hills(t, 0)
    rect(0, 310, W, 290, '#68904b')
    path(
      [
        [539, 314],
        [672, 314],
        [1140, 600],
        [25, 600],
      ],
      '#ddbb82',
    )
    for (let x of [25, 218, 389, 774, 958, 1140])
      groveTree(x, 351 + Math.abs(x - 558) * 0.3, 1 + Math.abs(x - 558) * 0.002, t, true)
    for (let j = 0; j < 6; j++) oval(232 * j - 14 * t, 8, 203, 91 + 42 * sin(j * 8), '#678292')
    let dur = [1.15, 2.95, 5.4][m],
      v = Math.min(t, dur) / 5.4
    rect(0, 0, W, H, 'rgba(26,52,82,' + (0.25 + 0.24 * v) + ')')
    for (let j = 0; j < 19; j++) {
      let y = 354 + mod(j * 61, 228),
        x = 600 + sin(j * 49) * (y - 319) * 1.05,
        k = ((y - 300) / 300) * (0.2 + v)
      oval(x, y, 211 * k, 46 * k, '#859fa8', 0.04, '#536c75', 3)
      oval(x - 5, y, 173 * k, 32 * k, '#a4c2c6')
      if (t < dur + 0.4) {
        let a = mod(2 * t + j * 0.47, 1)
        oval(x, y, 48 * k * a, 11 * k * a, null, 0, 'rgba(238,252,255,' + (1 - a) + ')', 3)
      }
    }
    group(0, 0, 1, () => drops(t, 221), 1 - seg(t, dur, 0.34))
    cap(162, 68, ['Kurz', 'Länger', 'Sehr lange'][m], 36)
  }
  function swells(t, top) {
    for (let i = 0; i < 40; i++) {
      let x = mod(i * 361 + 58 * t, 1340) - 130,
        y = top + mod(i * 61, 600 - top)
      path(
        [
          [x, y],
          [x + 30, y - 8, x + 51, y],
          [x + 70, y + 6, x + 97, y - 2],
        ],
        null,
        '#c6f8df75',
        3,
      )
    }
  }
  function mill(t) {
    sunSky(t)
    for (let j = 0; j < 9; j++) oval(j * 201 - 15, 269, 207, 153 + 41 * sin(8 * j), '#78a293')
    rect(0, 221, 1200, 300, '#99bc63')
    for (let j = 0; j < 16; j++) pine(j * 92, 246, 1.21 + 0.3 * sin(j * 4), '#477855')
    for (let x of [134, 345, 997]) villageHouse(x, 260, 0.86, x)
    rect(555, 78, 258, 198, '#ffe2ac')
    path(
      [
        [526, 104],
        [642, 28],
        [740, 28],
        [837, 102],
      ],
      '#ab5136',
    )
    rect(568, 102, 11, 174, '#935b3a')
    for (let j = 0; j < 4; j++) rect(555, 120 + j * 47, 253, 8, '#a66339')
    for (let j = 0; j < 3; j++) rect(592 + 78 * j, 96, 9, 176, '#9e5f36')
    for (let j = 0; j < 2; j++) rect(609 + j * 80, 136, 45, 53, '#498289', 3, '#fff5d5', 6)
    rect(608, 190, 45, 86, '#894d32', 10)
    river(t, 272)
    swells(t, 295)
    group(800, 220, 1, () => {
      oval(0, 0, 102, 102, null, 0, '#684532', 18)
      for (let i = 0; i < 12; i++)
        group(
          0,
          0,
          1,
          () => {
            rect(-5, 0, 10, 102, '#8c5733')
            rect(-19, 99, 39, 15, '#623d25', 3)
            rect(-18, 99, 35, 6, '#e89e5a')
          },
          1,
          (i * PI) / 6 - t * 0.99,
        )
      pearl(0, 0, 22, '#7d4b32')
      pearl(0, 0, 12, '#dd9960')
    })
    for (let i = 0; i < 27; i++) oval(719 + i * 6 + mod(t * 44, 26), 312 + 8 * sin(i + 11 * t), 16, 6, '#fffde1a6')
    path(
      [
        [0, 421],
        [384, 563, 712, 433, 1200, 465],
        [1200, 600],
        [0, 600],
      ],
      '#7aab57',
    )
    path(
      [
        [0, 494],
        [407, 621, 733, 461, 1200, 489],
        [1200, 559],
        [709, 534, 659, 635, 0, 595],
      ],
      '#f4cd83',
    )
    for (let i = 0; i < 8; i++) flowers(i * 161, 601, 1.4, t)
    bench(223, 523, 1.12)
    for (let x of [23, 1145]) groveTree(x, 483, 2.1, t, true)
  }
  function alpine(t) {
    hills(t, 0)
    rect(0, 326, 1200, 284, '#6c9b68')
    path(
      [
        [0, 366],
        [163, 246],
        [477, 266],
        [649, 164],
        [762, 106],
        [1019, 134],
        [1200, 226],
        [1200, 416],
      ],
      '#80a661',
    )
    for (let i = 0; i < 14; i++) pine(i * 104, 346 + 23 * cos(i), 0.85 + 0.38 * sin(i * 7), '#336555')
    for (let x of [664, 728, 1092]) pine(x, 181, 1.22, '#326953')
    rect(810, 66, 165, 112, '#a5653f')
    for (let j = 0; j < 6; j++) rect(803, 69 + j * 18, 182, 6, '#cd9461')
    rect(826, 99, 45, 72, '#744024')
    rect(892, 100, 57, 44, '#ffd570', 3, '#f5d7a1', 5)
    rect(933, 34, 26, 47, '#93543b')
    path(
      [
        [772, 76],
        [876, 18],
        [1005, 76],
      ],
      '#71442e',
    )
    for (let j = 0; j < 5; j++)
      oval(945 + 33 * mod(t * 0.61 + j * 0.2, 1), 34 - 81 * mod(t * 0.61 + j * 0.2, 1), 15, 10, '#fff9df90')
    path(
      [
        [855, 176],
        [671, 221, 872, 233, 732, 292],
        [727, 316, 872, 300, 784, 365],
      ],
      null,
      '#d7b26a',
      14,
    )
    river(t, 370)
    swells(t, 387)
    for (let j = 0; j < 12; j++) pine(36 * j, 627, 1.78 + 0.35 * cos(j * 8), '#36695d')
  }
  function canoe(x, y, t, k = 1) {
    group(x, y + 4 * sin(t * 3), k, () => {
      path(
        [
          [-118, -18],
          [129, -18],
          [113, 32, 0, 24],
          [-86, 28, -118, -18],
        ],
        '#bb5032',
      )
      rect(-118, -21, 245, 10, '#ffe8a6', 4)
      path(
        [
          [-80, -24],
          [-48, -71],
          [35, -71],
          [75, -23],
        ],
        '#fce4bc',
      )
      rect(-28, -60, 38, 28, '#448196')
      rect(-51, -80, 104, 14, '#1e4f59', 5)
      for (let i = 0; i < 3; i++)
        line(-174 - 39 * mod(t + i * 0.33, 1), 18 + i * 6, -71, 18 + i * 6, '#e3ffea90', 3)
    })
  }
  drawers[111] = (t, m) => {
    const k = 1 + 0.39 * (1 - seg(t, 0.19, 2.22))
    group(m ? 904 : 731, m ? 84 : 152, k, () => {
      c.translate(m ? -904 : -731, m ? -84 : -152)
      if (m) alpine(t)
      else mill(t)
      canoe(-144 + t * 238, m ? 462 : 379, t, 0.69)
    })
    if (t > 2.38) {
      if (!m) {
        ring(690, 179, 211, 161, t)
        cap(616, 386, 'Fluss', 30)
      } else {
        ring(890, 111, 143, 99, t)
        cap(935, 474, 'See', 30)
      }
    }
  }
  function footBridge(t, check = false) {
    sunSky(t)
    for (let j = 0; j < 13; j++) villageHouse(j * 107, 225, 0.85 + sin(j * 5) * 0.19, j)
    river(t, 230)
    for (let side of [0, 1])
      group(side ? 1200 : 0, 0, 1, () => {
        if (side) c.scale(-1, 1)
        path(
          [
            [0, 194],
            [275, 220],
            [287, 310],
            [189, 470],
            [262, 600],
            [0, 600],
          ],
          '#79aa56',
        )
        for (let i = 0; i < 3; i++) groveTree(55 + i * 69, 264, 1.21 + 0.17 * sin(i), t, i % 2 !== 0)
        path(
          [
            [0, 399],
            [238, 399],
            [214, 474],
            [0, 520],
          ],
          '#f3d28f',
        )
      })
    canoe(296 + mod(103 * t, 647), 285, t, 0.48)
    for (let a of [286, 882]) {
      rect(a, 422, 54, 158, '#776457')
      rect(a + 4, 432, 36, 140, '#af8b68')
      rect(a - 14, 543, 83, 27, '#775c4b', 6)
      oval(a + 25, 573, 72, 9, null, 0, '#e1fff199', 3)
    }
    for (let j = 0; j < 17; j++) rect(226 + j * 45, 322, 10, 110, '#805439')
    rect(227, 323, 735, 14, '#9b5434', 4)
    rect(212, 397, 771, 72, grad(396, 473, '#f8c785', '#c48148'))
    for (let i = 0; i < 19; i++) line(227 + i * 41, 397, 203 + i * 44, 466, '#9a623b', 3)
    rect(210, 463, 780, 31, '#70432e', 4)
    rect(209, 466, 783, 10, '#bf6737')
  }
  function bridgeFront() {
    for (let j = 0; j < 11; j++) rect(222 + j * 75, 393, 11, 86, '#71402d', 3)
    rect(216, 394, 777, 11, '#9e5734', 5)
    rect(214, 389, 781, 6, '#ef9956', 3)
    rect(217, 445, 766, 6, '#a05c33')
  }
  drawers[116] = (t, m) => {
    if (m) {
      sunSky(t)
      for (let j = 0; j < 14; j++) villageHouse(j * 126 - t * 19, 265, 1.4 + sin(j) * 0.32, j)
      river(t, 263)
      canoe(1040 - t * 116, 341, t, 0.9)
      rect(0, 418, 1200, 183, '#ead2a7')
      rect(0, 412, 1200, 19, '#a16c4a')
      for (let i = 0; i < 15; i++) line(i * 106, 432, 126 * i - 173, 600, '#bda479', 2)
      for (let x of [62, 1144]) groveTree(x, 476, 1.93, t, true)
    } else footBridge(t)
    const x = 87 + clamp(t / 5.2) * (m ? 851 : 951)
    walker(x + (m ? 156 : 99 + 57 * sin(PI * clamp(t / 5.2))), m ? 507 : 428, t + 0.32, 0.422, 'stride')
    walker(x, m ? 551 : 454, t, 0.475)
    if (!m) bridgeFront()
    else {
      rect(0, 581, 1200, 19, '#81ab57')
      for (let i = 0; i < 8; i++) flowers(i * 166, 613, 1.5, t)
    }
  }
  drawers[120] = (t, m) => {
    wall(t)
    houseWindow(719, 60, 331, 189, t, true)
    shelf(14, 131, 8)
    rect(60, 157, 146, 370, '#aa5b31', 24)
    rect(98, 353, 975, 164, '#ffe9c4', 44)
    rect(94, 470, 1039, 75, '#a4542c', 18)
    oval(356, 314, 202, 114, '#fffdf0', -0.32)
    const sleep = !m && t > 1.7,
      d = +!m * seg(t, 0.94, 1.21)
    clip(0, 0, 1200, 456, 0, () =>
      group(
        420 + 27 * d,
        462 - 12 * d,
        0.89,
        () => {
          let img = sprites.mia[sleep || (m && t > 1.6 && t < 1.72) ? 1 : 2]
          c.drawImage(img, -192, -404, 384, 512)
        },
        1,
        -0.08 - 0.63 * d,
      ),
    )
    path(
      [
        [221, 455],
        [205, 383, 294, 326, 459, 329],
        [620, 263, 949, 238, 1060, 341],
        [1126, 407, 1057, 468],
        [260, 472],
      ],
      grad(279, 474, '#69bdb6', '#337f83'),
    )
    for (let i = 0; i < 13; i++) star(291 + i * 58, 378 + 43 * sin(i * 2), 17, '#ffe7a4')
    rect(1029, 268, 83, 250, '#914b2d', 16)
    if (m) {
      group(455, 322 + 6 * sin(3 * t), 1, () => {
        path(
          [
            [-129, -74],
            [0, -28],
            [133, -83],
            [118, 46],
            [0, 71],
            [-114, 44],
          ],
          '#b44629',
        )
        for (let side of [-1, 1])
          group(0, 0, 1, () => {
            c.scale(side, 1)
            path(
              [
                [0, -34],
                [65, -65, 120, -87],
                [111, 32],
                [0, 60],
              ],
              '#fff4cb',
            )
          })
        let w = cos(t * 4) * 113
        path(
          [
            [0, -34],
            [w, -79],
            [w * 0.92, 33],
            [0, 59],
          ],
          '#e9d6a9',
        )
        line(0, -33, 0, 67, '#9c4934', 9)
      })
    }
    rect(8, 0, 7, 134, ink)
    path(
      [
        [8, 99],
        [80, 99],
        [132, 223],
        [-8, 223],
      ],
      '#ef9b47',
    )
    oval(72, 221, 101, 13, '#fff3a0')
    rect(0, 0, W, H, 'rgba(25,34,83,' + d * 0.42 + ')')
    if (sleep)
      for (let i = 0; i < 3; i++) {
        let q = mod(t * 0.43 + i / 3, 1)
        label('Z', 245 + 96 * q, 200 - 146 * q, 24 + q * 26, '#fff7cf')
      }
  }
  function quote(x, y, w, txt, anchor) {
    path(
      [
        [x - w * 0.33, y + 34],
        [anchor[0], anchor[1]],
        [x + w * 0.27, y + 44],
      ],
      paper,
    )
    rect(x - w * 0.5, y - 59, w, 117, paper, 32)
    label(txt, x, y, 37, ink)
  }
  drawers[148] = (t, m) => {
    wall(t)
    houseWindow(110, 31, 346, 197, t, true)
    shelf(909, 178, 10)
    plant(90, 489, 0.91, t)
    clock(787, 222, 58, 10, 52)
    let q = m ? seg(t, 2.45, 0.88) : 0
    adult('sp', t < 2.4 ? Math.min(25, t * 12) : Math.min(45, 26 + 19 * (t - 2.4)), 306, 579, 0.852)
    group(947, 565, 0.81, () => {
      c.scale(-1, 1)
      actor('run', Math.min(42, 41 + q), 0, 0, 488)
    })
    if (!m || q < 0.5) {
      group(585, 96, seg(t, 0.04, 0.31) * (1 - q), () => quote(0, 0, 397, '„Ich bin müde.“', [-204, 88]))
    } else {
      group(720, 94, q, () => quote(0, 0, 689, 'Lena sagt, sie sei müde.', [182, 129]))
    }
  }
  function ice(t, freeze) {
    hills(t, 0)
    rect(0, 286, 1200, 314, '#eef4ed')
    river(t, 312)
    for (let i = 0; i < 13; i++) {
      pine(i * 116, 313, 1 + sin(i) * 0.28, '#285854')
      pine(i * 116, 297, 0.71 + sin(i) * 0.26, '#e1eeec')
    }
    const u = freeze ? seg(t, 1.52, 2.74) : 0
    if (u > 0)
      for (let side of [-1, 1])
        group(side === 1 ? 0 : 1200, 0, 1, () => {
          c.scale(side, 1)
          let p = [[0, 312]]
          for (let j = 0; j <= 17; j++) p.push([(815 + 78 * sin(j * 7) + j * -1.6) * u, 312 + j * 18])
          p.push([0, 622])
          path(p, grad(313, 601, '#b6d8e4', '#e5f4f5', '#b7dcdf'), '#fff9e9', 5)
          for (let j = 0; j < 12; j++)
            if (j * 54 < 610 * u)
              path(
                [
                  [j * 54, 340 + ((j * 67) % 175)],
                  [j * 54 + 53, 318 + ((j * 67) % 175)],
                  [j * 54 + 77, 326 + ((j * 67) % 175)],
                ],
                null,
                '#93bdcf',
                3,
              )
        })
    for (let j = 0; j < 109; j++)
      pearl(mod(j * 79 + t * 41, 1200), mod(j * 377 + t * (66 + (j % 5) * 17), 611), 2 + (j % 4), '#fffff0cd')
    rect(49, 48, 162, 423, '#214457ed', 29)
    rect(116, 74, 24, 254, '#fff9e2', 13)
    let h = 94 + (freeze ? 179 : 36) * seg(t, 0.3, 1.8)
    rect(121, h, 14, 345 - h, '#db5235', 7)
    pearl(128, 344, 27, '#ee613b')
    for (let i = 0; i < 8; i++) rect(75, 88 + 31 * i, 27, 4, paper)
    label(Math.round(6 - (freeze ? 15 : 3) * seg(t, 0.3, 1.8)) + ' °C', 130, 419, 36, paper)
  }
  drawers[153] = ice
  drawers[154] = (t, m) => {
    station(t, 0)
    let pass = m && t > 2.04,
      q = pass ? seg(t, 2.08, 0.55) : 0
    const a = seg(t, 0, 1.07),
      dx = pass ? clamp((t - 2.48) / 2.26) : 0,
      x = 154 + 197 * a + 542 * dx,
      y = 528 - 94 * dx - 44 * seg(dx, 0.77, 0.23),
      k = 0.58 - 0.235 * dx
    function passenger(z = 0) {
      if (t < 1 || (pass && dx > 0 && dx < 0.98)) walker(x - z, y, t, k)
      else posture(m && dx >= 0.98 ? 0 : 6, x - z, y, k)
    }
    const board = dx > 0.994,
      roll = m ? seg(t, 5.59, 1.18) * 284 : 0
    train(893 + roll, seg(t, 0.24, 0.73) - (m ? seg(t, 4.84, 0.76) : 0), t, board ? () => passenger(893) : null)
    platform(0)
    canopy(0)
    if (!board) passenger()
    rect(421, 275, 83, 288, '#304c55', 15)
    rect(431, 284, 64, 92, '#112c34', 12)
    pearl(463, 320, 23, pass ? '#6fe8a3' : '#ed6847')
    group(
      464,
      438,
      1,
      () => {
        rect(-9, -21, 193, 42, '#fcf5d5', 11)
        for (let j = 0; j < 4; j++) rect(j * 48 + 4, -21, 24, 42, pass ? teal : '#c94c34')
      },
      1,
      -q * PI * 0.5,
    )
    pearl(462, 439, 27, '#f2bf6c')
    if (m && t < 2.57) {
      let r = seg(t, 0.9, 1.03)
      group(
        205 + 255 * r,
        173 + 120 * r,
        1 - 0.59 * r,
        () => {
          rect(-141, -65, 282, 130, cream, 14, teal, 6)
          label('Ticket', -31, -4, 42, teal)
          for (let j = 0; j < 8; j++) rect(47 + j * 9, -46, j % 2 ? 7 : 4, 93, ink)
        },
        1 - seg(t, 2.03, 0.45),
        -0.12,
      )
    }
    if (!m && t > 1.17) cap(739, 520, 'Kein Ticket', 36, red)
  }
  function checkMark(x, y, r, ok = true) {
    pearl(x, y, r, ok ? teal : red)
    if (ok)
      path(
        [
          [x - r * 0.54, y],
          [x - r * 0.12, y + r * 0.39],
          [x + r * 0.55, y - r * 0.39],
        ],
        null,
        paper,
        r * 0.19,
      )
    else
      for (let n of [-1, 1]) line(x - r * 0.41, y - n * r * 0.41, x + r * 0.41, y + n * r * 0.41, paper, r * 0.18)
  }
  drawers[414] = (t, m) => {
    footBridge(t)
    const inspected = t > 2.7,
      raise = m ? seg(t, 3.3, 0.79) : 0,
      move = m ? Math.max(0, t - 3.88) : 0
    const x = 96 + Math.min(1054, Math.pow(move, 1.46) * 267)
    autoBody(x, 454, 0.79, 0, x, !raise)
    bridgeFront()
    group(
      235,
      402,
      1,
      () => {
        rect(-19, -198, 38, 226, '#fff6d5', 6)
        for (let i = 0; i < 5; i++) rect(-19, -195 + 41 * i, 38, 23, '#d64b32')
      },
      1,
      (1 - raise) * 1.55,
    )
    rect(194, 381, 74, 139, '#324955', 10)
    pearl(231, 419, 22, raise > 0.83 ? '#63dc95' : '#fc5737')
    const a = seg(t, 0.12, 2.25)
    if (t < 2.75)
      group(
        286 + a * 639,
        451 + 40 * sin(3 * a * PI),
        1,
        () => {
          line(68, 44, 158, 128, '#203e43', 39)
          line(78, 55, 158, 128, '#d98b49', 22)
          oval(0, 0, 91, 91, '#fff6d155', 0, deep, 13)
          oval(0, 0, 81, 81, null, 0, '#fff6d1', 5)
          path(
            [
              [-61, -12],
              [-56, -53, -12, -63],
            ],
            null,
            '#ffffed',
            12,
          )
        },
        1 - seg(t, 2.4, 0.31),
      )
    for (let j = 0; j < 3; j++) if (a > j * 0.4 + 0.09) checkMark(316 + j * 297, 432, 29)
    cap(600, 74, raise > 0.8 ? '2   Freigabe' : '1   Prüfung', 39, raise > 0.8 ? teal : deep)
    if (inspected) checkMark(788, 74, 34)
  }
  function workshop(t) {
    rect(0, 0, 1200, 600, grad(0, 489, '#85b8ac', '#bdd7bf'))
    for (let j = 0; j < 16; j++) rect(j * 80, 0, 3, 511, '#173e4619')
    rect(0, 436, 1200, 57, '#31645f')
    wood(493)
    rect(737, -11, 316, 153, '#965c36', 8, '#683721', 8)
    for (let i = 0; i < 6; i++) for (let j = 0; j < 14; j++) pearl(754 + j * 21, 6 + i * 23, 3, '#5b3320')
    for (let i = 0; i < 5; i++)
      group(
        777 + i * 59,
        37,
        0.78 + (i % 3) * 0.17,
        () => {
          rect(-8, 0, 16, 81, '#e1e8cf', 8)
          pearl(0, 0, 17, '#e1e8cf')
          rect(-7, -19, 14, 21, '#965c36', 2)
          pearl(0, 76, 4, '#546563')
        },
        1,
        0.11 * sin(i * 4),
      )
    rect(0, 160, 259, 19, '#99603d', 4)
    for (let i = 0; i < 4; i++) {
      rect(i * 61 + 5, 86, 48, 74, ['#fff0be', '#e3663d', '#23495b', '#ffbb52'][i], 4)
      rect(i * 61 + 3, 77, 52, 12, '#365967', 4)
      rect(i * 61 + 11, 100, 35, 22, '#fff5dc', 2)
    }
  }
  function bicycle(t, prog) {
    const full = seg(prog, 0, 0.86),
      spin = Math.max(0, prog - 0.75) * 23,
      j = 29 * (1 - full)
    group(0, 0, 1, () => {
      for (let x of [374, 917]) {
        shadow(x, 535, 105, 12)
        let y = x === 374 ? 393 + j : 393
        group(x, y, 1, () => {
          if (x === 374) {
            oval(0, 137 - j, 105 * (1 - full) + 1, 6 * (1 - full) + 1, '#1b313b')
            c.scale(1, 1 - 0.21 * (1 - full))
          }
          oval(0, 0, 130, 130, null, 0, '#1b313b', 25)
          oval(0, 0, 119, 119, null, 0, '#ffebbf', 5)
          for (let i = 0; i < 20; i++)
            group(
              0,
              0,
              1,
              () => {
                line(0, 0, 0, 117, '#657577', 3)
                if (i % 10 === 1) rect(-12, 75, 26, 12, gold, 5)
              },
              1,
              (i * PI) / 10 + (x === 374 ? 0 : spin),
            )
          pearl(0, 0, 18, '#364554')
        })
      }
      const f = '#c13f25'
      path(
        [
          [374, 393 + j],
          [561, 252],
          [828, 241],
          [641, 414],
          [374, 393 + j],
          [561, 252],
          [641, 414],
        ],
        null,
        f,
        17,
      )
      path(
        [
          [917, 393],
          [865, 357],
          [809, 179],
        ],
        null,
        f,
        18,
      )
      path(
        [
          [812, 187],
          [797, 149],
          [855, 135, 918, 147, 893, 183],
          [871, 202],
        ],
        null,
        '#273e45',
        16,
      )
      line(559, 253, 529, 203, deep, 14)
      path(
        [
          [479, 185],
          [539, 185, 606, 198],
          [594, 215],
          [509, 219],
          [470, 206, 479, 185],
        ],
        '#62372a',
      )
      pearl(640, 414, 39, '#634633')
      pearl(640, 414, 29, '#d1b68a')
      line(373, 377 + j, 638, 376, '#483d39', 5)
      line(372, 409 + j, 638, 451, '#483d39', 5)
      group(
        640,
        414,
        1,
        () => {
          line(0, -65, 0, 65, '#415457', 12)
          for (let i of [-1, 1]) line(-21, i * 65, 21, i * 65, '#253841', 14)
          pearl(0, 0, 11, '#e6f4df')
        },
        1,
        0.86,
      )
    })
    const h = (1 - full) * (69 + 62 * cos(t * 8))
    rect(40, 519, 161, 24, deep, 8)
    line(120, 184 + h, 120, 444, '#596969', 18)
    rect(54, 176 + h, 132, 27, '#1f4149', 8)
    rect(93, 302, 54, 228, '#e56b32', 14)
    rect(104, 315, 8, 196, '#ffc34c', 4)
    path(
      [
        [120, 503],
        [289, 587, 313, 499, 246, 432 + j],
      ],
      null,
      '#243e45',
      10,
    )
    line(245, 435 + j, 267, 422 + j, '#a88750', 14)
    pearl(120, 394, 42, deep)
    pearl(120, 394, 34, paper)
    line(120, 394, 120 - 25 * cos(full * PI), 394 - 25 * sin(full * PI), red, 7)
    if (full >= 1) checkMark(1049, 253, 43)
  }
  drawers[440] = (t, m) => {
    workshop(t)
    let start = m >= 4 ? 1.48 : 0.23,
      u = clamp((t - start) / (m === 0 ? 5.75 : 3.32))
    bicycle(Math.max(0, t - start), u)
    let caption = ['Jetzt', 'Damals', 'Vorhin', 'Noch früher', 'Später', 'Bis morgen'][m]
    cap(488, 74, caption, 37, m >= 4 ? '#674981' : deep)
    if (m >= 4) {
      c.save()
      c.setLineDash([17, 14])
      rect(14, 13, 1171, 574, null, 29, '#ffedb8', 8)
      c.restore()
      if (t < 1.6)
        group(
          605,
          339,
          1,
          () => {
            clock(0, 0, 123, 10, t * 36)
          },
          1 - seg(t, 1.12, 0.46),
        )
    }
  }
  function street(t, p) {
    sunSky(t)
    for (let i = 0; i < 9; i++) villageHouse(134 + i * 198 - p * 0.37, 310, 1.67 + sin(i) * 0.24, i)
    rect(0, 304, W, 296, '#778587')
    rect(0, 299, W, 11, '#ddd5b5')
    for (let j = 0; j < 10; j++) rect(mod(j * 177 - p, 1770) - 128, 370, 92, 8, '#eae6c0')
    rect(0, 432, 1200, 168, '#e9d5b0')
    for (let j = 0; j < 18; j++)
      line(mod(j * 103 - p, 1854) - 108, 433, mod(j * 103 - p, 1854) - 151, 600, '#b1967555', 3)
    for (let j = 0; j < 3; j++) rect(0, 458 + j * 55, 1200, 3, '#b1967555')
    for (let i = 0; i < 4; i++) groveTree(920 - p + i * 475, 457, 2.1, t, i % 2)
  }
  drawers[464] = (t, m) => {
    const z = Math.max(0, t - 2.02),
      p = Math.max(0, z - 0.94) * 334
    street(t, p)
    group(-p, 0, 1, () => {
      rect(78, 88, 529, 356, '#bedede94', 7, '#255c5b', 14)
      rect(35, 47, 601, 54, '#236962', 16)
      for (let x of [97, 582]) rect(x, 88, 23, 363, '#234d50')
      bench(324, 456, 1.3)
      rect(147, 125, 402, 117, deep, 9)
      rect(170, 146, 75, 61, cream, 9)
      rect(179, 154, 58, 28, deep, 3)
      pearl(182, 194, 5, deep)
      pearl(232, 194, 5, deep)
      for (let x of [183, 233]) rect(x - 5, 198, 10, 17, cream, 3)
      if (t > 0.8) {
        line(170, 215, 250, 138, '#fb633f', 12)
        label('Fällt aus', 388, 186, 43, '#ffd479')
      } else label('Bus  14', 383, 185, 47, cream)
      rect(694, 83, 17, 371, deep)
      pearl(702, 93, 67, '#1e6759')
      pearl(702, 93, 56, '#ffcd54')
      label('H', 702, 98, 76, '#1e6759', 900)
    })
    let x = 407 + z * 334 - p
    if (z === 0)
      group(x, 551, 1, () => {
        c.scale(-1, 1)
        actor('run', 42, 0, 0, 363)
      })
    else actor('run', Math.floor(mod(z * 22, 30)), x, 551, 364)
    if (t > 3.01) cap(252, 82, m ? 'weshalb ich lief' : 'Daher lief ich.', 37)
  }
  function plane(x, y, t) {
    group(x, y, 1, () => {
      shadow(0, 6, 419, 21, 0.5)
      for (let dx of [246, 8, -19]) {
        line(dx, -62, dx, -14, ink, 11)
        pearl(dx, -12, 15, deep)
        pearl(dx, -12, 7, '#b7c6c1')
      }
      path(
        [
          [-305, -87],
          [-344, -259],
          [-286, -251],
          [-161, -104],
        ],
        teal,
      )
      path(
        [
          [-324, -122],
          [235, -122],
          [275, -123, 292, -107, 323, -82],
          [391, -53, 328, -34, 277, -32],
          [-99, -32],
          [-327, -62, -330, -100],
        ],
        grad(-119, -35, '#fff8eb', '#fffdf4', '#a8b9b1'),
      )
      path(
        [
          [-317, -89],
          [323, -77],
          [340, -69],
          [268, -65],
          [-261, -65],
        ],
        '#ed8b38',
      )
      for (let i = 0; i < 16; i++) rect(-173 + 26 * i, -105, 15, 21, '#2c555b', 7)
      path(
        [
          [266, -107],
          [291, -107],
          [318, -86],
          [272, -86],
        ],
        '#194754',
      )
      path(
        [
          [101, -69],
          [-162, -18],
          [-246, -19],
          [-63, -77],
        ],
        '#8a9e9d',
      )
      rect(-18, -57, 143, 50, '#096360', 21)
      oval(108, -31, 15, 24, deep, 0, '#7fa9a9', 5)
      path(
        [
          [-284, -86],
          [-380, -124],
          [-323, -122],
          [-232, -86],
        ],
        '#4d8283',
      )
      if (sin(t * 10) > 0.2) pearl(-341, -255, 7, '#ff4f35')
    })
  }
  drawers[485] = (t, m) => {
    if (m) {
      let p = t * 218
      hills(t, p * 0.23)
      rect(0, 325, 1200, 290, '#edf2ee')
      for (let j = 0; j < 15; j++) {
        let x = mod(j * 152 - p * 0.59, 2280) - 111
        pine(x, 380, 1.87, '#436767')
        pine(x, 361, 1.62, '#dce6e4')
      }
      rect(0, 403, 1200, 147, '#627a86')
      for (let j = 0; j < 12; j++) rect(mod(j * 192 - p, 2304) - 125, 476, 113, 8, '#f3ebda')
      autoBody(228 + 127 * t, 524, 1.48, 0, p + t * 127, 0)
      for (let j = 0; j < 256; j++)
        pearl(mod(j * 79 - t * 82, 1200), mod(j * 117 + t * (95 + (j % 5) * 32), 610), 3 + (j % 5), '#fffff0df')
      return
    }
    const a = seg(t, 0.26, 2.28)
    sunSky(t)
    rect(0, 312, 1200, 300, '#a3ba99')
    rect(883, 99, 99, 232, '#e5e1ce')
    rect(911, 94, 39, 234, '#88a6ac')
    line(931, 65, 931, 6, deep, 6)
    path(
      [
        [837, 53],
        [1028, 53],
        [997, 135],
        [864, 135],
      ],
      deep,
    )
    for (let j = 0; j < 4; j++) rect(861 + 37 * j, 68, 31, 47, '#a4d3d1', 5)
    for (let j = 0; j < 6; j++) rect(j * 183, 249, 171, 81, '#93a6a0', 6)
    rect(0, 356, 1200, 178, '#657e85')
    for (let j = 0; j < 8; j++) rect(j * 185, 486, 96, 9, paper)
    for (let j = 0; j < 12; j++) pearl(j * 111, 354, 7, '#ffdfa2')
    rect(0, 0, 1200, 600, 'rgba(226,232,228,' + (0.12 + 0.78 * a) + ')')
    plane(278 + 382 * (1 - (1 - clamp(t / 2.79)) ** 2), 456, t)
    group(
      0,
      0,
      1,
      () => {
        for (let i = 0; i < 11; i++) oval(mod(t * 74 + i * 198, 1800) - 300, 38 + i * 45, 506, 67, '#e2e7e482')
      },
      a * 0.79,
    )
    rect(61, 52, 22, 548, '#254049')
    rect(30, 37, 631, 101, deep, 13)
    label('Flug  804', 179, 91, 44, paper)
    label(t > 2.75 ? 'Fällt aus' : '10.30 Uhr', 458, 91, 42, t > 2.75 ? '#ffad72' : '#c0efdc')
    if (t > 2.75) checkMark(610, 88, 33, false)
  }
  function transitBus(x, t, doors) {
    group(x, 449, 1, () => {
      shadow(322, -5, 422, 30, 0.62)
      for (let a of [108, 540]) {
        oval(a, -42, 51, 51, '#263b47')
        oval(a, -42, 32, 32, '#a5beba')
        group(a, -42, 1, () => {
          for (let j = 0; j < 8; j++) group(0, 0, 1, () => oval(0, 21, 4, 6, '#394f52'), 1, (j * PI) / 4 + x / 50)
          oval(0, 0, 11, 11, '#526875')
        })
      }
      const body = 1.6 * Math.sin(9 * t) * (1 - seg(t, 1.35, 0.42))
      group(0, body, 1, () => {
        rect(43, -314, 502, 41, '#769395', 16)
        rect(63, -314, 459, 12, '#ced9cd', 6)
        path(
          [
            [0, -62],
            [0, -258],
            [0, -299, 39, -299],
            [576, -299],
            [633, -300, 642, -266],
            [666, -150],
            [666, -66],
            [658, -40],
            [600, -40],
            [599, -121, 479, -120, 480, -40],
            [170, -40],
            [170, -121, 46, -120, 46, -40],
            [14, -40],
          ],
          grad(-299, -42, '#e6ad45', '#ffcb59', '#ed8729'),
          '#ac5d2c',
          4,
        )
        rect(0, -145, 665, 21, '#fbf1d4')
        rect(0, -126, 665, 9, '#207375')
        path(
          [
            [14, -156],
            [14, -253],
            [14, -279, 43, -279],
            [605, -279],
            [625, -277, 629, -254],
            [648, -156],
          ],
          '#173947',
        )
        for (let j = 0; j < 3; j++) {
          let x = 25 + j * 95
          rect(x, -258, 84, 92, grad(-258, -166, '#779fae', '#356175'), 8)
          path(
            [
              [x + 42, -258],
              [x + 61, -258],
              [x + 24, -166],
              [x + 6, -166],
            ],
            '#ffffff28',
          )
          rect(x, -239, 84, 6, '#244754')
          rect(x + 32, -186, 43, 20, '#7eacad', 6)
        }
        rect(321, -260, 77, 93, '#547e8e', 6)
        path(
          [
            [539, -243],
            [621, -243],
            [636, -167],
            [539, -167],
          ],
          '#58899b',
        )
        path(
          [
            [555, -240],
            [586, -240],
            [562, -168],
            [541, -168],
          ],
          '#ecf9f535',
        )
        label('7', 577, -264, 28, '#ffdd75', 700)
        path(
          [
            [627, -245],
            [688, -245],
            [688, -207],
          ],
          null,
          '#263e48',
          7,
        )
        rect(676, -218, 24, 56, ink, 8)
        rect(629, -94, 36, 23, '#fff9cf', 8)
        rect(2, -100, 14, 34, '#c44627', 4)
        rect(616, -57, 55, 16, '#345462', 7)
        for (let i = 0; i < 4; i++) rect(202, -97 + 11 * i, 82, 6, '#ab5f27', 3)
        // Two sliding glass leaves, recessed stairwell, handrails and a dark aisle.
        rect(358, -267, 157, 228, '#153343', 11)
        clip(365, -258, 143, 213, 4, () => {
          rect(365, -258, 143, 213, grad(-258, -45, '#658b91', '#324448', '#172931'))
          rect(384, -224, 107, 85, '#92becc', 7)
          rect(410, -155, 69, 79, '#175968', 13)
          for (let j = 0; j < 3; j++) {
            rect(365, -99 + j * 19, 143, 8, '#f2bd66')
            rect(365, -91 + j * 19, 143, 10, '#7f8d88')
          }
          for (let s of [-1, 1]) {
            let a = 436 + s * 60
            line(a, -241, a, -90, '#ffbd44', 6)
            group(436 + s * 70 * doors, 0, 1, () => {
              c.scale(s, 1)
              rect(0, -258, 73, 213, '#203b44')
              rect(6, -252, 62, 199, grad(-252, -53, '#70a5b5', '#36647e'), 7)
              path(
                [
                  [39, -249],
                  [64, -249],
                  [26, -55],
                  [7, -55],
                ],
                '#feffff28',
              )
              rect(2, -159, 67, 10, '#e7aa3c')
            })
          }
        })
      })
    })
  }
  function daisy(x, y, h, r, col, t, damp, j) {
    const wobble = Math.sin(t * 2.3 + j) * 4 + damp * 9 * Math.sin(15 * t + j),
      a = x + 10 * Math.sin(j * 3) + wobble,
      b = y - h + damp * 5 * Math.sin(12 * t + j)
    path(
      [
        [x, y],
        [x + 20, y - h * 0.58, a, b],
      ],
      null,
      '#346445',
      9,
    )
    for (let side of [1, -1]) {
      let u = x + 3,
        v = y - 31 - (side + 1) * 15
      group(
        u,
        v,
        1,
        () => {
          c.scale(side, 1)
          path(
            [
              [0, 0],
              [11, -41, 45, -35, 66, -47],
              [59, -9, 37, 13, 0, 0],
            ],
            side === 1 ? '#398154' : '#2f6948',
          )
          path(
            [
              [2, 0],
              [33, -9, 58, -40],
            ],
            null,
            '#8cb75c',
            3,
          )
        },
        1,
        0.13 * Math.sin(t * 3 + j),
      )
    }
    group(
      a,
      b,
      r / 43,
      () => {
        for (let n = 0; n < 10; n++)
          group(
            0,
            0,
            1,
            () => {
              oval(0, -26, 14, 24, col)
              oval(0, -20, 5, 14, '#ffecb566')
            },
            1,
            (2 * PI * n) / 10,
          )
        oval(0, 0, 19, 19, '#9f5426')
        oval(-1, -3, 17, 16, '#ffc145')
        for (let i = 0; i < 6; i++) oval(10 * Math.cos(i * 1.04), 10 * Math.sin(i * 1.04) - 2, 2, 2, '#d37b2a')
      },
      1,
      0.1 * Math.sin(t * 2 + j),
    )
  }
  function watering(t, passive) {
    let focus = passive ? seg(t, 0.42, 1.43) : 0,
      zoom = 1 + 0.59 * focus
    group(-633 * focus, -194 * focus, zoom, () => {
      gardenBed(t)
      const ts = t,
        turn = seg(ts, 0.24, 0.81) - seg(ts, 4.53, 0.94)
      const tilt = 0.39 - 0.55 * turn + turn * 0.074 * Math.sin(t * 3.1)
      const reach = seg(t, 1.05, 1.43) - seg(t, 2.66, 1.49)
      const stream = seg(t, 0.78, 0.38) - seg(t, 4.28, 0.43)
      let bend = 0.023 * Math.sin(2.8 * t) * turn + 0.018 * turn
      // Mia uses the course's pointing pose. The elbow anchors the hose nozzle.
      let ax = 293,
        ay = 530,
        scale = 0.924
      let project = (x, y, a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)]
      let p = project(73, 1, tilt),
        h = project((103 + p[0]) * scale, (-314 + p[1]) * scale, bend)
      let grip = [ax + h[0], ay + h[1]],
        e = project(59, 2, bend + tilt),
        noz = [grip[0] + e[0], grip[1] + e[1]]
      shadow(297, 528, 110, 21, 0.46)
      let hose = [
        [0, 509],
        [41, 474, 179, 532, 106, 553],
        [24, 573, 4, 499, 131, 519],
        [285, 564, 421, 580, 451, 487],
        [488, 385, grip[0] - 24, grip[1] + 89, grip[0], grip[1]],
      ]
      for (let [color, width] of [
        ['#15433e', 20],
        ['#348277', 14],
        ['#5bb4a0', 4],
      ])
        path(hose, null, color, width)
      group(
        ax,
        ay,
        scale,
        () => {
          let im = sprites.mia[0]
          c.drawImage(im, 0, 145, 297, 367, -192, -343, 297, 367)
          c.save()
          c.translate(10, 0)
          c.scale(-1, 1)
          c.drawImage(im, 0, 0, 297, 146, -192, -488, 297, 146)
          if ((t > 1.57 && t < 1.73) || (t > 4.12 && t < 4.28))
            c.drawImage(sprites.mia[1], 150, 92, 67, 25, -42, -396, 67, 25)
          c.restore()
          group(
            103,
            -314,
            1,
            () => {
              rect(49, -11, 69, 26, '#203f46', 7)
              rect(98, -13, 30, 30, '#e88f33', 4)
              path(
                [
                  [117, -12],
                  [140, -22],
                  [140, 23],
                  [117, 14],
                ],
                '#286e65',
              )
              rect(137, -23, 9, 48, '#e69943', 3)
              c.drawImage(im, 295, 154, 87, 34, 0, -20, 87, 34)
            },
            1,
            tilt,
          )
        },
        1,
        bend,
      )
      shadow(828, 537, 342, 39, 0.48)
      path(
        [
          [547, 442],
          [1099, 442],
          [1079, 534],
          [574, 534],
        ],
        grad(445, 535, '#9c492e', '#de7544', '#c15f32'),
      )
      rect(537, 411, 573, 50, '#a34d2a', 12)
      oval(824, 416, 281, 26, '#f9a763')
      oval(824, 415, 264, 18, '#825039')
      let absorbed = seg(t, 1.11, 3.45)
      oval(764 + absorbed * 55, 420, 230 * absorbed, 13 * absorbed, '#493327')
      for (let j = 0; j < 6; j++) {
        let x = 615 + 83 * j,
          h = [91, 152, 110, 169, 116, 148][j]
        daisy(
          x,
          421,
          h,
          36 + 5 * (j % 2),
          ['#fdf0d0', '#f37757', '#ffb54a', '#feeedb', '#e25e4a', '#ffc145'][j],
          t,
          stream * clamp(1 - Math.abs(x - (674 + 269 * reach)) / 123),
          j,
        )
      }
      rect(539, 430, 570, 25, '#ee9855', 8)
      for (let j = 0; j < 12; j++) oval(608 + j * 40, 492, 6, 11, '#ffc47a', 0.23)
      // Water follows a family of parabolas. Ripples and splashes stay on the soil.
      for (let j = 0; j < 10; j++) {
        const target = 674 + 269 * reach + (j - 4.5) * 18
        const pt = (u) => [
          tween(noz[0], target, u),
          tween(noz[1] + (j - 4) * 2.75, 413, u) - (240 + 9 * j) * u * (1 - u),
        ]
        for (let a = 0; a < 18; a++) {
          if (t - ((a + 0.5) / 18) * 0.44 > 0.82 && t - ((a + 0.5) / 18) * 0.44 < 4.43)
            line(...pt(a / 18), ...pt((a + 1) / 18), '#a9efff80', 4.5)
          let u = (a + mod(t * 40 + j * 0.45, 1)) / 18,
            em = t - u * 0.44
          if (em < 0.8 || em > 4.45) continue
          line(...pt(u), ...pt(Math.min(1, u + 0.036)), j % 2 ? '#39a5d5dc' : '#d8faff', 3.7)
        }
        if (t > 1.25 && t < 4.95) {
          let q = mod(t * 3.6 + j * 0.37, 1)
          oval(target + (j - 4) * 6 * q, 414 - 116 * q * (1 - q), 3.7, 5, '#bcf0ff', q)
          oval(target, 418, 12 * q, 4 * q, null, 0, '#9bddf1', 1.9)
        }
      }
    })
  }
  function townCar(x, y, k, color, dist, slow) {
    group(x, y, k, () => {
      shadow(0, 2, 159, 23, 0.62)
      for (let a of [-81, 79]) {
        oval(a, -26, 30, 30, '#253c49')
        oval(a, -26, 21, 21, '#d6dad1')
        for (let j = 0; j < 5; j++)
          group(a, -26, 1, () => rect(-4, -17, 8, 11, '#5d7779', 3), 1, j * PI * 0.4 + dist / 28)
      }
      path(
        [
          [-127, -27],
          [-143, -74, -117, -82],
          [-79, -123, -42, -130],
          [-15, -135, 38, -144, 86, -83],
          [139, -79, 134, -53, 134, -31],
          [116, -28],
          [115, -81, 44, -81, 42, -28],
          [-44, -28],
          [-45, -80, -119, -80, -119, -28],
        ],
        color,
        '#2f535b',
        4,
      )
      path(
        [
          [-96, -83],
          [-65, -120, -21, -120],
          [0, -120],
          [34, -121, 51, -107, 69, -83],
        ],
        '#294b61',
      )
      path(
        [
          [-41, -117],
          [-19, -117],
          [-47, -87],
          [-69, -87],
        ],
        '#7eb6cc',
      )
      line(-12, -122, -12, -81, color, 8)
      rect(-132, -72, 13, 19, slow ? '#ff3524' : '#9d3a27', 4)
      rect(110, -72, 20, 16, '#fffde0', 5)
      if (slow) oval(-136, -60, 18, 14, '#ff422986')
    })
  }
  const driveTime = (slow) => (slow ? 7.6 : 3.4)
  function bridgeDrive(t, slow) {
    let elapsed = Math.min(driveTime(slow), t)
    // A stopped queue resumes in two waves. The same car goes between the same markers.
    let d = slow
      ? 0.225 * seg(elapsed, 0, 1.43) + 0.181 * seg(elapsed, 2.17, 1.46) + 0.594 * seg(elapsed, 4.4, 3.2)
      : seg(elapsed, 0, 3.4)
    let x = 119 + 913 * d
    rect(0, 0, W, 300, grad(0, 179, '#77c5d7', '#ffffd9'))
    oval(889, 48, 30, 30, '#ffebae')
    for (let i = 0; i < 6; i++) cloud(i * 243 + 29 + t * 9, 42 + (i % 2) * 18, 0.72)
    for (let i = 0; i < 8; i++) oval(i * 167, 178, 198, 91 + 21 * Math.sin(i * 6), '#8ab5ad')
    for (let j = 0; j < 11; j++) villageHouse(29 + j * 121, 171, 0.59 + (j % 3) * 0.07, j)
    rect(0, 164, 1200, 148, grad(160, 300, '#69b9bc', '#57969e'))
    for (let j = 0; j < 43; j++) rect(mod(j * 417 + t * 38, 1236) - 30, 184 + ((j * 33) % 117), 51, 4, '#bce0d6a8')
    for (let a of [341, 837]) {
      rect(a - 25, 218, 49, 85, '#6d7369', 3)
      rect(a - 25, 218, 33, 85, '#c4ac8e', 4)
      rect(a - 43, 230, 86, 29, '#ac8b6e', 5)
    }
    // Suspension bridge with a clear start and an end on opposite banks.
    for (let a of [341, 837]) {
      for (let s of [-1, 1]) {
        let y0 = 28,
          x0 = a
        for (let j = 1; j <= 10; j++) {
          let x1 = a + s * (j * 24.8),
            y1 = 28 + 110 * (1 - (1 - j / 10) ** 2)
          line(x0, y0, x1, y1, '#a75840', 7)
          line(x1, y1, x1, 201, '#ad6e4b', 3)
          x0 = x1
          y0 = y1
        }
      }
      rect(a - 12, 18, 24, 197, '#a5523b', 5)
      rect(a - 9, 22, 9, 183, '#f39960', 3)
      rect(a - 19, 15, 38, 12, '#854633', 4)
    }
    for (let j = 0; j < 60; j++) rect(j * 22, 165, 5, 35, '#3f6b69')
    rect(0, 161, 1200, 7, '#315960')
    rect(0, 195, 1200, 47, '#4b5962')
    rect(0, 226, 1200, 12, '#f1d7ad')
    rect(0, 238, 1200, 9, '#844d38')
    for (let j = 0; j < 20; j++) rect(j * 79 + 10, 217, 44, 4, '#f1ead5')
    for (let a of [120, 1034]) {
      rect(a - 3, 116, 7, 90, ink)
      for (let l = 0; l < 3; l++)
        for (let j = 0; j < 5; j++)
          rect(a + 3 + 10 * j, 116 + 10 * l, 10, 10, a === 120 ? '#338863' : (l + j) % 2 ? ink : '#fffbe6')
    }
    const driverScale = 0.509
    let braking = slow && ((t > 1.03 && t < 2.19) || (t > 3.23 && t < 4.42))
    if (slow) {
      for (let j = 1; j <= 7; j++) {
        const i = j - 2,
          shift = t + Math.max(0, i) * 0.061
        let u = 0.225 * seg(shift, 0, 1.43) + 0.181 * seg(shift, 2.17, 1.46) + 0.594 * seg(shift, 4.4, 3.2)
        let v = 119 + 913 * u + i * 166
        if (i && v < 1320)
          townCar(
            v,
            212,
            driverScale,
            ['#cf6749', '#2f8179', '#fcf0cf', '#5288c0', '#983d37', '#e9debe', '#548a76'][j - 1],
            v / driverScale,
            braking,
          )
      }
    }
    autoBody(x, 211, driverScale, 0, x / driverScale, braking)
    if (braking) oval(x - 71, 177, 10, 9, '#ff3825cc')
    // The time is scaled to the demonstration and stops at the second flag.
    rect(19, 12, 288, 60, '#15474b', 20)
    label(slow ? 'Viel Verkehr' : 'Wenig Verkehr', 163, 43, 32, '#fff8e7')
    rect(952, 12, 229, 60, d >= 1 ? teal : '#153e47', 20)
    oval(991, 42, 19, 19, null, 0, '#fff5dc', 4)
    line(991, 42, 991 + 14 * Math.sin(elapsed * 2), 42 - 14 * Math.cos(elapsed * 2), '#ffcc62', 4)
    label(elapsed.toFixed(1).replace('.', ',') + ' s', 1091, 44, 38, '#fff9db')
  }
  function traffic(t, m) {
    // Both trips use one clock so the first car holds at the finish as the queue catches up.
    for (let j = 0; j < 2; j++) {
      group(0, j * 300, 1, () => clip(0, 0, W, 300, 0, () => bridgeDrive(t, j === 1 && m === 1)))
    }
    rect(0, 297, W, 6, '#fff8e9')
  }
  function gardenGate(open) {
    const dark = '#184b48',
      edge = '#367069',
      sun = '#efb851',
      pale = '#f9e3ae'
    function masonry(x) {
      group(x, 370, 1, () => {
        shadow(0, 6, 108, 16, 0.48)
        rect(-34, -242, 68, 242, '#cc9359')
        rect(-30, -242, 48, 240, '#ffdb98')
        for (let j = 1; j < 7; j++) {
          rect(-34, -j * 34, 68, 4, '#b77e4b')
          rect(-30, -j * 34 + 4, 48, 2, pale)
        }
        for (let y of [-243, -31]) {
          rect(-44, y, 88, 29, '#c89360', 4)
          rect(-42, y, 62, 25, '#f1b970', 4)
          rect(-49, y - 6, 98, 12, '#ffe7ad', 4)
        }
        rect(-15, -299, 30, 52, '#ffdb77', 5, dark, 7)
        line(0, -300, 0, -250, dark, 4)
        path(
          [
            [-26, -292],
            [0, -314],
            [26, -292],
          ],
          dark,
        )
        oval(0, -314, 6, 7, sun)
      })
    }
    for (let side of [-1, 1])
      group(side < 0 ? 306 : 874, 0, 1, () => {
        if (side < 0) c.scale(-1, 1)
        rect(0, 341, 340, 30, '#98623d')
        rect(0, 337, 340, 14, '#f7c681')
        for (let j = 0; j < 11; j++) {
          let x = j * 36
          rect(x - 3, 246, 7, 97, dark, 2)
          path(
            [
              [x - 7, 247],
              [x, 232],
              [x + 7, 247],
            ],
            dark,
          )
          oval(x, 267, 5, 5, sun)
        }
        for (let y of [257, 323]) rect(0, y, 341, 8, dark, 3)
      })
    path(
      [
        [310, 149],
        [390, 5, 784, 5, 870, 149],
      ],
      null,
      dark,
      20,
    )
    path(
      [
        [310, 154],
        [387, 55, 795, 55, 870, 154],
      ],
      null,
      dark,
      9,
    )
    for (let i = 1; i <= 15; i++) {
      let a = i / 16,
        b = 1 - a
      const foot = 149 - 432 * a * b
      line(
        310 + 80 * (3 * a * b * b) + 474 * (3 * b * a * a) + 560 * a * a * a,
        foot,
        310 + 80 * (3 * a * b * b) + 474 * (3 * b * a * a) + 560 * a * a * a,
        foot + 30 * a * b * 4,
        edge,
        5,
      )
    }
    for (let x of [306, 874]) masonry(x)
    rect(437, 25, 306, 77, dark, 35, pale, 5)
    label('Stadtpark', 590, 66, 46, '#fff3d0', 700, 'center', 'Georgia, serif')
    for (let sign of [1, -1]) {
      const h = 590 - sign * 247,
        theta = open * 1.83
      const project = (d, z) => {
        const scale = 1 / (1 - d * Math.sin(theta) * 0.215)
        return [590 + (h - 590 + sign * d * 245 * Math.cos(theta)) * scale, 100 + (268 - z) * scale]
      }
      const rail = (a, z, b, y, col, w) => line(...project(a, z), ...project(b, y), col, w)
      path(
        [project(0, 0), project(1, 0), [project(1, 0)[0] + 45, project(1, 0)[1] + 12], [h + 36, 382]],
        '#3f46332e',
      )
      for (let d = 0; d <= 1.01; d += 0.125) {
        let ht = 122 + 41 * d * d
        rail(d, 6, d, ht, dark, d === 1 ? 13 : 7)
        oval(...project(d, ht), 6, 7, sun, 0, dark, 2)
        if (d < 1) rail(d, ht - 14, d + 0.125, 108 + 41 * (d + 0.125) ** 2, dark, 9)
      }
      for (let y of [9, 31, 91]) rail(0, y, 1, y, dark, 9)
      for (let j = 0; j < 4; j++) {
        let q = j * 0.25
        path(
          [project(q, 62), project(q + 0.125, 86), project(q + 0.25, 62), project(q + 0.125, 36), project(q, 62)],
          null,
          edge,
          5,
        )
      }
      rail(1, 11, 1, 162, edge, 5)
      oval(...project(0.91, 73), 10, 10, sun, 0, dark, 3)
    }
  }
  function play(n, t, m = 0) {
    drawers[n]((t * (stories.get(n)?.modes[m]?.duration || 5)) / 5, m)
  }
  function pane(x, y, w, h, fn, border = paper) {
    rect(x - 6, y - 6, w + 12, h + 12, border, 24)
    clip(x, y, w, h, 19, () => {
      group(x, y, w / 1200, () => {
        c.scale(1, (h / w) * 2)
        fn()
      })
    })
  }
  function thought(t, fn, real = 0) {
    if (real === 0) {
      wall(t)
      rug(306, 533, 0.94)
      houseWindow(840, 60, 260, 180, t)
      posture(1, 182, 541, 0.7)
    }
    let p = seg(t, 0.27, 0.77)
    for (let j = 0; j < 3; j++) pearl(289 + 31 * j, 158 - j * 22, (9 + j * 4) * p)
    if (p > 0)
      group(
        373,
        110,
        p,
        () => {
          pane(0, 0, 790, 395, fn)
          c.setLineDash([17, 16])
          rect(-9, -9, 808, 413, null, 26, teal, 6)
        },
        p,
      )
  }
  function room(t) {
    wall(t)
    shelf(0, 131, 10)
    shelf(0, 264, 10)
    houseWindow(792, 47, 330, 223, t)
    plant(1085, 517, 1, t)
    rug(542, 524, 1.1)
  }
  function face(name, x, y, size) {
    let im = sprites[name][0]
    c.drawImage(im, x - size / 2, y - size / 2, size, size)
  }
  function mia(x, t, flip = -1, y = 532) {
    kid(t > 1.4 && t < 2.9 ? 3 : 2, x, y, 0.85, flip)
  }
  function stroll(x, X, t, y = 527, k = 0.72, who = 'step', len = 3.6) {
    let u = clamp(t / len),
      a = x + (X - x) * u,
      f = X > x ? 1 : -1
    if ((u > 0 && u < 1) || who !== 'step') walker(a, y, Math.max(0, Math.min(len, t)), k, who, f)
    else posture(0, a, y, k, f)
    return a
  }
  function pathDay(t) {
    gardenBed(t)
    bench(855, 409, 0.8)
    plant(77, 512, 0.8, t)
  }
  function liv(x, t, flip = 1, y = 521, h = 462) {
    shadow(x, y, 110, 15)
    group(x, y, 1, () => {
      c.scale(flip, 1)
      actor('wave', Math.min(27, t * 7), 0, 0, h)
    })
  }
  function bounce(t, l = 274, r = 862) {
    let z = 0.5 - 0.5 * cos(t * 3.1),
      x = l + z * (r - l),
      h = Math.abs(sin(t * 6.2))
    shadow(x, 535, 56, 9)
    ball(x, 483 - h * 142, 52, t * 4)
  }
  function kitty(x, t, flip = 1) {
    shadow(x, 533, 119, 11)
    group(x, 535, 1, () => {
      c.scale(flip, 1)
      actor('cat', 42 + sin(t * 4) * 5, 0, 0, 290)
    })
  }
  function pup(x, y, t, k = 1, flip = 1, run = false) {
    shadow(x, y, 135 * k, 17 * k)
    group(x, y, k, () => {
      c.scale(flip, 1)
      let f = '#c87736',
        w = '#fff1cd',
        a = run ? sin(t * 14) : 0
      for (let j = 0; j < 4; j++) {
        let l = j < 2 ? -64 : 46,
          v = l + (j % 2 ? 1 : -1) * a * 39
        line(l, -66, v, -11, j % 2 ? f : '#8e4829', 29)
        oval(v + 7, -12, 21, 13, w)
      }
      line(-91, -86, -161 + 12 * sin(t * 11), -149 + 22 * sin(t * 11), f, 26)
      oval(-16, -86, 104, 51, f)
      oval(43, -86, 35, 46, w)
      line(32, -124, 98, -112, teal, 15)
      group(77, -156 + 4 * sin(t * 6), 1, () => {
        pearl(0, 0, 61, f)
        oval(-42, -1, 25, 60, '#874126', 0.22 * sin(t * 6))
        oval(45, 22, 46, 28, w)
        pearl(85, 10, 12, ink)
        pearl(20, -11, 10, ink)
        pearl(22, -15, 3)
        oval(57, 51, 10, 18, '#de756b')
        path(
          [
            [25, 27],
            [40, 48, 70, 37],
          ],
          null,
          ink,
          5,
        )
      })
    })
  }
  function identify(x, y, txt, t) {
    group(x, y, seg(t, 0, 0.45), () => cap(0, 0, txt, 38))
  }
  function screen(t, name = 'opa', other = 'mia') {
    room(t)
    posture(6, 213, 532, 0.7)
    let a = seg(t, 0, 1)
    group(596, 296, 0.81 + 0.19 * a, () => {
      rect(-174, -269, 348, 538, ink, 45)
      rect(-153, -238, 306, 420, '#d3efea', 25)
      if (a > 0.66) {
        face(name, 0, -35, 296)
        cap(0, 121, name[0].toUpperCase() + name.slice(1), 30)
      } else {
        for (let j = 0; j < 3; j++)
          oval(0, -30, 50 + mod(j * 43 + t * 130, 125), 50 + mod(j * 43 + t * 130, 125), null, 0, teal, 7)
      }
      pearl(0, 223, 32, a > 0.66 ? coral : teal)
      path(
        [
          [-21, 226],
          [-2, 206, 19, 226],
        ],
        null,
        cream,
        10,
      )
    })
    if (other === 'mia') mia(968, t)
    else liv(995, t, -1)
  }
  function cinema(t) {
    sunSky(t)
    rect(0, 409, 1200, 191, '#e2cbad')
    rect(666, 15, 580, 412, '#a14332')
    rect(786, 166, 309, 262, deep)
    rect(786 + seg(t, 2, 0.9) * 238, 166, 309 * (1 - seg(t, 2, 0.9)), 261, '#528e8d')
    rect(639, 39, 544, 122, cream, 11, gold, 12)
    label('K I N O', 914, 103, 76, red)
    for (let i = 0; i < 14; i++) pearl(657 + i * 39, 55, 7, i % 2 === Math.floor(t * 4) % 2 ? '#fff' : '#eaaf3e')
    for (let j of [1, 0]) {
      let p = clamp(t / (4.24 - j * 0.48)),
        a = seg(t, 4.12 - j * 0.47, 0.38)
      group(
        0,
        0,
        1,
        () =>
          stroll(
            197 + 191 * j,
            870 + 96 * j,
            t,
            537 - 109 * p - 22 * a,
            0.69 - 0.24 * p - 0.07 * a,
            j ? 'stride' : 'step',
            4.24 - j * 0.48,
          ),
        1 - a,
      )
    }
    let close = seg(t, 4.58, 0.4)
    if (close) rect(786, 166, 309 * close, 262, '#528e8d')
  }
  function bookLearn(t, m) {
    room(t)
    let p = seg(t, 0, 1.7)
    posture(1, 235, 536, 0.7)
    if (m) mia(974, t)
    rect(94, 378, 1011, 239, '#aa623c', 32)
    rect(64, 359, 1071, 59, '#d99455', 18)
    group(590, 398, 0.92, () => {
      for (let j of [-1, 1])
        group(0, 0, 1, () => {
          c.scale(j, 1)
          path(
            [
              [0, 0],
              [93, -36, 245, -18],
              [241, -233],
              [101, -257, 0, -213],
              [0, 0],
            ],
            paper,
            red,
            13,
          )
        })
      label('A a', -120, -152, 65, teal)
      label('Apfel', -120, -74, 48)
      apple(129, -130, 69, 0.15)
      group(
        0,
        0,
        1,
        () => {
          c.scale(cos(PI * p), 1)
          rect(0, -230, 238, 210, cream, 10)
          for (let j = 0; j < 4; j++) rect(26, -181 + 32 * j, 160, 8, '#aca085', 4)
        },
        1 - seg(t, 1.35, 0.4),
      )
    })
  }
  drawers[1] = (t, m) => {
    pathDay(t)
    liv(185, t)
    kitty(960, t, -1)
    bounce(t, 271, m ? 862 : 486)
    identify(168, 68, m ? 'wir' : 'ich', t)
    if (m) identify(965, 230, 'wir', t)
  }
  drawers[2] = bookLearn
  function sleepy(t, m) {
    room(t)
    rect(0, 0, W, H, '#24285155')
    group(344, 530, 1, () => posture(1, 0, 0, 0.69), 1, 0.083 * seg(t, 0.4, 2))
    if (m) kid(t > 1.2 ? 1 : 2, 834, 530, 0.86, -1, -0.12 * seg(t, 0.6, 2))
    for (let x of m ? [348, 834] : [348])
      for (let j = 0; j < 3; j++) {
        let u = mod(t * 0.38 + j / 3, 1)
        group(
          x + 80 + u * 72,
          (x > 500 ? 226 : 155) - 150 * u,
          0.63 + u * 0.4,
          () => label('Z', 0, 0, 54, cream),
          sin(u * PI),
          -0.25,
        )
      }
  }
  drawers[3] = sleepy
  drawers[4] = (t, m) => {
    play(120, t, 1)
    identify(607, 87, m ? 'du' : 'ich', t)
  }
  drawers[5] = (t, m) => (m ? thought(t, () => bookLearn(t, 0)) : bookLearn(t, 0))
  drawers[6] = (t, m) => (m ? thought(t, () => play(28, t, 0)) : play(28, t, 0))
  function waiting(t, m) {
    pathDay(t)
    rect(659, 151, 16, 281, ink)
    pearl(667, 134, 102, paper)
    oval(667, 134, 95, 95, null, 0, m ? red : teal, 16)
    clock(667, 134, 65, 8, t * 6)
    if (m) line(599, 70, 738, 207, red, 17)
    let x = stroll(135, 470, t, 530, 0.68, 'step', 1.6)
    if (t > 1.6 && m) {
      pathDay(t)
      rect(659, 151, 16, 281, ink)
      pearl(667, 134, 102, paper)
      clock(667, 134, 65, 8, t * 6)
      oval(667, 134, 95, 95, null, 0, red, 16)
      line(599, 70, 738, 207, red, 17)
      stroll(470, 1217, t - 1.6)
    }
  }
  drawers[7] = waiting
  drawers[8] = (t, m) => (m ? thought(t, () => screen(t)) : screen(t))
  function joinUs(t, m) {
    pathDay(t)
    liv(195, t)
    let p = clamp((t - 0.83) / 3)
    kid(p > 0 && p < 1 ? 4 + (Math.floor(p * 24) % 2) : 3, 874 - 456 * p, 532 - 6 * Math.abs(sin(p * 24)), 0.8, -1)
    if (m) stroll(1085, 644, t - 0.8, 510, 0.68, 'step', 3.2)
  }
  drawers[9] = joinUs
  drawers[10] = (t, m) => {
    room(t)
    liv(257, t)
    if (m) mia(855, t)
    else posture(0, 855, 533, 0.72, -1)
    identify(t < 1.65 ? 459 : 670, 114, t < 1.65 ? 'Wer?' : m ? 'Mia' : 'Lena', t < 1.65 ? t : t - 1.65)
  }
  drawers[11] = (t, m) => {
    if (!m) return joinUs(t, 0)
    pathDay(t)
    liv(196, t)
    mia(873, 0)
    cap(882, 104, 'Nein', 39, red)
  }
  drawers[12] = (t, m) => {
    cinema(t)
    if (m) clock(434, 109, 74, 17, 45 + t * 3)
  }
  function apples(t, n) {
    room(t)
    wood(418)
    for (let j = 0; j < n; j++) {
      let x = 600 + (j - (n - 1) / 2) * 267,
        u = clamp((t - 0.6 * j) / 1.52)
      shadow(x, 499, 115, 18)
      apple(x, 399 - 398 * (1 - u) ** 2 - 62 * Math.abs(sin(3 * PI * u)) * (1 - u), 105, (1 - u) * 1.5)
      if (u > 0.65) identify(x, 183, j + 1 + '', u * 2 - 1.3)
    }
  }
  drawers[14] = (t, m) => apples(t, m ? 3 : 1)
  drawers[15] = (t, m) => {
    pathDay(t)
    let u = clamp(t / 1.95)
    pup(57 + 400 * u + (m && t > 2 ? 133 * (1 - cos((t - 2) * 3.1)) : 0), 530, t, 1.37, 1, u < 1 || m)
    if (m) bounce(t, 661, 1021)
  }
  drawers[16] = (t, m) => {
    room(t)
    posture(1, 254, 542, 0.73)
    wood(425)
    let u = seg(t, 0, 1.75)
    oval(696, 360, 171, 152, null, 0, '#9a5c2c', 20)
    if (!m) apple(698, 312, 93, 0.16)
    path(
      [
        [450, 332],
        [473, 539, 909, 539, 937, 332],
      ],
      '#ca823b',
      ink,
      5,
    )
    for (let j = 0; j < 3; j++) line(474 + j * 27, 363 + 43 * j, 911 - j * 27, 363 + 43 * j, cream, 8)
    group(451, 331, 1, () => rect(-8, -23, 503, 27, '#915021', 13), 1, -u * 1.46)
    if (m && u > 0.9) cap(688, 249, '?', 50)
  }
  drawers[17] = (t, m) => {
    pathDay(t)
    pup(216, 529, t, 1.23)
    kitty(953, t, -1)
    let u = seg(t, 0.45, 2),
      a = m ? 894 : 325,
      b = m ? 325 : 894
    for (let j = 0; j < 13 * u; j++) pearl(a + ((b - a) * j) / 13, 329 - 67 * sin((j / 13) * PI), 7, teal)
    if (u > 0.85) ring(m ? 222 : 934, 397, 181, 150, t)
  }
  drawers[18] = (t, m) => giveBook(t, m, 'Was?', 'Wem?')
  drawers[19] = (t, m) => {
    room(t)
    posture(6, 253, 543, 0.69)
    mia(975, t)
    let x = 581 + (m ? 255 : -218) * seg(t, 0, 2)
    ball(x, 476, 54, x * 0.02)
    identify(259, 70, m ? 'dein' : 'mein', t)
  }
  drawers[20] = (t, m) => {
    if (m) play(24, t)
    else {
      pathDay(t)
      ball(353, 452, 84, 1, '#9a9777')
      ball(822, 452, 84, 0)
      for (let i = 0; i < 6; i++) star(822 + 117 * cos(i + t), 452 + 117 * sin(i + t), 11, cream)
    }
  }
  function helpK(t, m) {
    room(t)
    rect(34, 83, 340, 361, paper, 40, teal, 7)
    face('kato', 204, 276, 323)
    mia(966, m ? t : 0)
    let a = seg(t, 0.9, 2)
    if (!m) {
      for (let j = 0; j < a * 16; j++) pearl(381 + j * 30, 288 - 60 * sin(j / 5), 9 + 3 * sin(t * 6 - j), teal)
    } else {
      wood(425)
      let x = 441 + 409 * a
      arm(x - 201, 626, x - 57, 442, 39)
      book(x, 395, 0.89, -0.3 + 0.3 * a)
      grip(x - 51, 434, 1.52)
      cap(555, 174, 'A + B', 44)
      if (a > 0.9) checkMark(792, 200, 41)
    }
  }
  drawers[21] = helpK
  function dateTag(t, txt, x = 597, y = 109) {
    group(
      x,
      y,
      1,
      () => {
        rect(-124, -65, 248, 138, paper, 16, deep, 5)
        rect(-125, -66, 250, 34, coral, 9)
        for (let j of [-1, 1]) line(78 * j, -77, 78 * j, -47, deep, 12)
        label(txt, 0, 16, 38)
        let u = 1 - seg(t, 0, 1)
        if (u) rect(-120, -33, 240, 96 * u, cream, 8)
      },
      1,
      -0.04,
    )
  }
  function beforeNow(t, m) {
    if (m) rect(0, 0, W, H, '#a2652630')
    dateTag(t, m ? 'gestern' : 'heute', 194)
  }
  drawers[25] = (t, m) => {
    pathDay(t)
    stroll(987, 547, t)
    beforeNow(t, m)
  }
  drawers[26] = (t, m) => play(28, t, m)
  function meet(t) {
    pathDay(t)
    stroll(129, 493, t, 533, 0.72, 'step', 2.95)
    stroll(1091, 712, t, 531, 0.69, 'stride', 3.07)
  }
  drawers[32] = (t, m) => {
    meet(t)
    dateTag(t, m ? 'Montag' : 'Mai', 607, 76)
  }
  function facade(t, sign, u, x = 162) {
    sunSky(t)
    rect(0, 418, W, 182, '#e7c594')
    villageHouse(998, 420, 1.1, 2)
    rect(0, 0, 648, 434, '#e5a169')
    rect(x - 15, 112, 272, 339, '#ffedc8')
    rect(x, 125, 240, 317, deep)
    rect(x - 2, 125, (1 - u) * 240 + 2, 317, '#457c78')
    pearl(x + 213 * (1 - u), 278, 12, gold)
    rect(x - 62, 24, 351, 77, cream, 10)
    label(sign, x + 113, 62, 43)
  }
  function exitHouse(t, name, person = 'Lena', go = true) {
    let a = go ? seg(t, 0.18, 0.8) : 0,
      p = go ? clamp((t - 0.91) / 3.48) : 0,
      x = 269 + 575 * p,
      y = 435 + 105 * p
    facade(t, name, a)
    if (person === 'Lena') stroll(269, 844, t - 0.91, y, 0.48 + p * 0.23, 'step', 3.48)
    else {
      rect(0, 435, 1200, 166, '#dbc6ac')
      line(265, 475, 889, 475, teal, 12)
      for (let j of [265, 889]) pearl(j, 475, 26, ink)
      cap(899, 563, 'draußen', 34)
      y = 470
      let k = 0.78 + 0.22 * p
      group(x, y, k, () => {
        shadow(0, 0, 114, 11)
        rect(-144, -348, 288, 321, cream, 31, teal, 8)
        face(person, 0, -171, 262)
        cap(0, -52, 'Kato', 29)
      })
    }
  }
  drawers[33] = (t, m) => exitHouse(t, m ? 'Schule' : 'Haus 17')
  function parcel(x, y, t, k = 1, open = 0) {
    group(x, y, k, () => {
      rect(-120, -151, 240, 151, '#d75231', 13)
      rect(-25, -151, 50, 151, gold)
      group(
        0,
        -155 - open * 191,
        1,
        () => {
          rect(-136, -27, 272, 55, '#b63720', 11)
          rect(-26, -27, 52, 55, gold)
          for (let j of [-1, 1]) oval(j * 37, -47, 36, 18, null, -j * 0.45, gold, 14)
        },
        1,
        -open * 0.25,
      )
    })
  }
  drawers[34] = (t, m) => {
    room(t)
    posture(0, 227, 531, 0.68)
    mia(996, m ? t : 0)
    wood(464)
    let x = 575 + (m ? 1 : -1) * 305 * seg(t, 0, 2.6)
    parcel(x, 519, t, 0.84, seg(t, 3, 0.83))
    if (t > 3.4) star(x, 309, 46 * seg(t, 3.4, 0.7), gold)
  }
  function table(x, y) {
    for (let j of [-1, 1]) rect(x + j * 290 - 19, y, 38, 274, '#924126')
    rect(x - 365, y - 12, 730, 48, '#c17642', 14)
  }
  drawers[35] = (t, m) => {
    room(t)
    let x = 511
    table(601, 266)
    group(x, m ? 540 : 257, 0.79, () => group(0, -535, 1, () => kitty(0, t)))
    ball(882 - 210 * seg(t, 0, 2.27), m ? 508 : 218, 33, 7 * seg(t, 0, 2.27))
  }
  function spread(t, fn, gn, side = 0) {
    rect(0, 0, W, H, deep)
    for (let [j, cb] of [fn, gn].entries()) {
      let x = 12 + j * 596
      pane(
        x,
        36,
        581,
        525,
        () => {
          group(-214, 0, 1, () => {
            c.scale(1.42, 1)
            cb()
          })
        },
        side === j ? gold : paper,
      )
    }
  }
  function plates(t) {
    kitchen(t)
    mia(617, t)
    wood(367)
    for (let j = 0; j < 2; j++) {
      let x = 418 + j * 313,
        y = 459 - 130 * (1 - seg(t, j * 1.7, 1))
      shadow(x, 477, 122, 17)
      oval(x, y, 121, 51, paper, 0, teal, 9)
      oval(x, y, 82, 31, cream)
    }
  }
  drawers[44] = (t, m) => {
    spread(
      t,
      () => play(28, t, 0),
      () => {
        if (m) {
          screen(t)
          cap(602, 411, 'Pizza', 36)
        } else plates(t)
      },
      t < 2 ? 0 : 1,
    )
    cap(599, 82, m ? 'oder' : 'und', 37)
  }
  drawers[47] = (t, m) => {
    kitchen(t)
    wood(452)
    let p = seg(t, 0.3, 2.25)
    apple(298, 393, 113, 0.1)
    for (let j = 0; j < 5 * p; j++) pearl(478 + j * 44, 334, 11, teal)
    if (m) {
      path(
        [
          [739, 273],
          [926, 273],
          [829, 529],
        ],
        '#ce8345',
        ink,
        5,
      )
      for (let j = 0; j < 3; j++)
        pearl(825 + 74 * cos(j * 2), 238 + 47 * sin(j * 2) - 425 * (1 - seg(t, 1 + j * 0.42, 1.1)), 78, '#ffebaa')
    } else {
      rect(725, 244, 185, 278, '#dcfffcaa', 14, teal, 9)
      rect(737, 511 - 245 * p, 161, 245 * p, '#e99a24', 7)
      if (p < 1) line(812, 0, 812, 506 - 244 * p, gold, 18)
    }
  }
  drawers[48] = (t, m) => {
    room(t)
    posture(6, 408, 540, 0.72)
    let a = seg(t, 0.7, 0.6),
      on = m ? 1 - a : a
    line(673, 0, 673, 96, ink, 8)
    pearl(673, 108, 54, '#ffce79')
    rect(0, 0, W, H, 'rgba(11,17,54,' + 0.72 * (1 - on) + ')')
    group(
      673,
      142,
      1,
      () => {
        path(
          [
            [-37, -26],
            [37, -26],
            [316, 399],
            [-314, 399],
          ],
          '#ffffba55',
        )
        pearl(0, -37, 48, cream)
      },
      on,
    )
    rect(501, 211, 58, 83, paper, 10)
    rect(512, 224 + on * 26, 36, 32, teal, 4)
  }
  function newspaper(x, y, k, a = 0) {
    group(
      x,
      y,
      k,
      () => {
        rect(-140, -170, 280, 340, paper, 6, ink, 4)
        label('Zeitung', 0, -120, 54)
        rect(-121, -75, 110, 112, teal)
        for (let j = 0; j < 9; j++) line(j < 5 ? 7 : -112, -65 + 25 * j, 117, -65 + 25 * j, ink, 7)
      },
      1,
      a,
    )
  }
  drawers[49] = (t, m) => {
    if (m) {
      room(t)
      wood(426)
      newspaper(624, 662 - 361 * seg(t, 0, 2), 1.34, -0.13)
    } else {
      pathDay(t)
      butterfly(194 + 733 * seg(t, 0, 4.8), 253 + 114 * sin(t * 3), t, 2.5)
    }
  }
  drawers[13] = (t, m) => {
    screen(t, 'kato')
    if (m) identify(924, 88, 'anrufen', t - 1)
  }
  drawers[23] = (t, m) => {
    pathDay(t)
    face('kids', 256, 274, 384)
    kitty(861, t, -1)
    bounce(t, 369, 768)
    if (m) identify(287, 73, 'ihnen', t - 1)
  }
  drawers[29] = (t, m) => {
    cinema(t)
    beforeNow(t, m)
  }
  drawers[30] = (t, m) => {
    room(t)
    stroll(1021, 453, t)
    beforeNow(t, m)
  }
  drawers[31] = (t, m) => play(120, m ? t : Math.min(0.75, t), 0)
  drawers[38] = (t, m) => {
    atHarbour(t)
    rect(0, 477, W, 123, '#f8da9e')
    if (m) stroll(171, 498, t, 534, 0.66)
    else cap(589, 241, 'das Meer', 41)
  }
  drawers[39] = fromBern
  function dogPlay(t, m) {
    pathDay(t)
    if (m) posture(0, 159, 536, 0.72)
    pup(524 + 171 * sin(t * 3.1), 521, t, 0.86, 1, true)
    bounce(t, 554, 1081)
  }
  drawers[40] = dogPlay
  drawers[41] = (t, m) => {
    dogPlay(t, 0)
    if (m) {
      line(237, 339, 237, 521, teal, 9)
      for (let y of [339, 521]) line(212, y, 262, y, teal, 9)
      cap(225, 268, 'klein')
    }
  }
  drawers[46] = (t, m) => {
    play(120, t)
    group(912, 200, seg(t, m ? 1.7 : 0.1, 0.65), () => {
      rect(-128, -77, 256, 154, paper, 34)
      rect(-96, -32, 185, 27, '#dfd8be', 16)
      line(-85, -18, 56, -18, red, 12)
      label('39 °C', 0, 35, 41, red)
    })
  }
  function busStop(t, m = 1) {
    street(t, 0)
    rect(844, 145, 16, 329, ink)
    pearl(852, 125, 75, gold)
    oval(852, 125, 67, 67, null, 0, teal, 9)
    label('H', 852, 124, 88, teal)
    if (!m) clock(620, 137, 99, 11, t * 8)
    if (m) transitBus(-718 + 848 * (1 - (1 - clamp(t / 3.72)) ** 2), t, seg(t, 3.7, 0.78))
    posture(0, 974, 539, 0.68, -1)
  }
  function cloudsRain(t, r = 1) {
    rect(0, 0, W, H, '#183c5a60')
    for (let i = 0; i < 6; i++) cloud(87 + i * 225 + t * 7, 42, 1.71)
    if (r) drops(t, 183 * r)
  }
  function office(t, person = true) {
    wall(t)
    houseWindow(664, 73, 427, 251, t)
    clock(366, 124, 82, 9, t * 8)
    if (person) posture(6, 279, 550, 0.68)
    wood(406)
    rect(466, 207, 293, 191, ink, 15)
    rect(479, 219, 267, 160, '#fcf0cf', 7)
    for (let j = 0; j < 5; j++) rect(506, 246 + 25 * j, 178 * seg(t, j * 0.46, 0.5), 10, teal, 4)
    rect(442, 391, 338, 27, '#416064', 9)
    cup(996, 451, 1, 0.78, t)
  }
  function beachDream(t, m) {
    office(t)
    if (m && t > 0.5) thought(t - 0.5, () => play(38, t, 1), 1)
  }
  function trainIn(t, open = true) {
    station(t, 0)
    train(1564 - 951 * (1 - (1 - clamp(t / 3.1)) ** 2), open ? seg(t, 3.33, 1) : 0, t)
    platform(0)
    canopy(0)
  }
  function repair(t) {
    workshop(t)
    bicycle(t, clamp(t / 4.25))
  }
  function boxOpen(t, kind = 'ball') {
    room(t)
    wood(452)
    let p = seg(t, 1, 1.22)
    parcel(600, 511, t, 1.41, p)
    if (p > 0.5) {
      group(600, 282, seg(t, 1.7, 0.58), () => {
        if (kind === 'ball') ball(0, -10, 91, 0)
        else book(0, 0, 1.32)
        for (let j = 0; j < 6; j++) star(155 * cos(j + t), 139 * sin(j + t), 17, gold)
      })
    }
  }
  function objectBook(t, m) {
    room(t)
    let u = m ? seg(t, 0.32, 2.41) : 1,
      x = 230 + 266 * u,
      bx = 555 + 66 * u,
      y = 241 + 91 * u
    table(847, 389)
    if (m) {
      posture(6, x, 534, 0.74)
      apron(x, 534, 0.74)
      bx = x + 53 + 79 * u
      let release = seg(t, 2.94, 0.88),
        a = bx - 42 - 61 * release,
        b = y + 27 - 87 * release
      arm(x - 30, 254, a, b, 18)
      book(bx, y, 0.88)
      grip(a, b, 0.89)
    } else {
      book(628, 332, 0.88)
      if (t > 1) ring(629, 337, 122, 78, t)
    }
  }
  function viewPhoto(name, x, y, size) {
    rect(x - size * 0.5, y - size * 0.51, size, size, cream, 18, deep, 6)
    face(name, x, y, size * 0.93)
  }
  drawers[50] = (t, m) => {
    joinUs(t, 0)
    identify(422, 123, m ? 'Komm doch mit!' : 'Komm mit!', t)
  }
  drawers[51] = (t, m) => {
    room(t)
    wood(424)
    let k = 3.11 - (m ? 2.11 * seg(t, 1, 1.7) : 0)
    book(594, 470 - 55 * k, k, 0.04)
    if (!m && t > 1) ring(591, 306, 271, 211, t)
    if (m && t > 2.7) star(706, 335, 28 + 7 * sin(t * 5), gold)
  }
  drawers[43] = (t, m) => {
    kitchen(t)
    wood(441)
    for (let j = 0; j < 3; j++) {
      let r = [149, 82, 108][j],
        x = 225 + j * 373
      apple(x, 471 - r - 566 * (1 - seg(t, j * 0.26, 1.3)), r, 0)
      if (t > 2) {
        line(x - r, 471 - 2 * r, x + r, 471 - 2 * r, m && !j ? red : teal, 9)
        if (m && !j) star(x, 72, 43, coral)
      }
    }
  }
  drawers[52] = (t, m) => {
    if (!m) return cinema(t)
    facade(t, 'Kino', 0)
    stroll(776, 1253, t)
    dateTag(t, ['Mo', 'Di', 'Mi', 'Do', 'Fr'][Math.min(4, t | 0)], 695)
    checkMark(280, 262, 82, false)
  }
  drawers[53] = (t, m) => {
    facade(t, 'Post', seg(t, 2.5, 0.79))
    envelope(484, 106, 0.54, 0)
    let p = m ? clamp(t / 4.3) : 0
    stroll(1064, 281, p * 4.3, 540 - p * 104, 0.69 - p * 0.22, 'step', 4.3)
    if (!m) ring(283, 69, 179, 60, t)
  }
  drawers[54] = (t, m) => {
    room(t)
    mia(953, t)
    let p = seg(t, 0, 0.92)
    for (let i = 0; i < 3; i++) pearl(859 - 38 * i, 224 - i * 27, 10 + i * 4)
    if (p)
      pane(96, 119, 639 * p, 324 * p, () => {
        pathDay(t)
        stroll(388, 581, t)
      })
    beforeNow(t, m)
  }
  drawers[56] = (t, m) => {
    kitchen(t)
    wood(463)
    oval(599, 481, 414, 103, cream, 0, teal, 11)
    oval(599, 476, 298, 62, '#8acbcd')
    path(
      [
        [353, 385],
        [353, 77, 364, 113, 600, 113],
        [600, 171],
      ],
      null,
      '#4b7179',
      44,
    )
    for (let j = 0; j < 6; j++) line(572 + j * 11, 182, 572 + 12 * j, 484, '#88cfeecc', 10)
    for (let j of [-1, 1]) {
      let x = 600 + j * (42 + 28 * cos(t * 9)),
        y = 375 + j * 33 * sin(t * 8)
      arm(599 + j * 435, 552, x, y, 99)
      grip(x, y, 4.45, j)
    }
    for (let j = 0; j < 26; j++)
      pearl(514 + mod(j * 13, 164), 303 + mod(j * 35 + t * 56, 149), 5 + (j % 13), '#fff7eeba')
    if (!m) viewPhoto('mia', 954, 155, 210)
    if (m) cap(923, 127, 'die Hände', 41)
  }
  drawers[58] = busStop
  drawers[59] = (t, m) => {
    busStop(t)
    if (t > 2) identify(451, 75, m ? 'darauf' : 'auf den Bus', t - 2)
  }
  drawers[60] = beachDream
  drawers[61] = (t, m) => {
    play(57, Math.max(0, t - 0.18 * m), 1)
    if (m) cap(281, 78, 'Könnten Sie …?', 36)
  }
  drawers[64] = (t, m) => {
    pathDay(t)
    cloudsRain(t, 0)
    if (m)
      thought(
        t,
        () => {
          pathDay(t)
          cloudsRain(t)
          dateTag(t, 'morgen')
        },
        1,
      )
  }
  drawers[65] = (t, m) => {
    repair(t)
    if (!m) viewPhoto('kato', 162, 128, 196)
    else if (t > 2) ring(372, 388, 164, 166, t)
  }
  drawers[66] = (t, m) => {
    pathDay(t)
    posture(0, 162, 519, 0.64)
    kid(4 + (((t * 6) | 0) % 2), 545 + 168 * sin(t * 3.1), 532, 0.83, cos(t * 3.1) > 0 ? 1 : -1)
    bounce(t, 552, 1001)
    if (m) checkMark(328, 111, 51)
  }
  drawers[67] = objectBook
  drawers[68] = (t, m) => {
    room(t)
    viewPhoto('brother', 337, 252, 375)
    ball(1043 - 385 * seg(t, 0.1, 2.7), 436, 103, -5 * seg(t, 0.1, 2.7))
    if (t > 2.65) cap(319, 496, m ? 'meines Bruders' : 'von meinem Bruder')
  }
  drawers[69] = (t, m) => {
    room(t)
    viewPhoto('jonas', 351, 243, 353)
    wood(437)
    book(456, 437, 1.5, -0.1)
    face('bag', 883, 347, 394)
    if (m && t > 1.2) ring(889, 351, 198, 186, t)
    else if (!m) group(479, 344, 1, () => rect(0, 0, 121 * cos(t * 3), 115, cream, 5))
  }
  drawers[70] = (t, m) => {
    play(46, t, 1)
    viewPhoto('kids', 941, 418, 239)
    if (m) identify(664, 100, 'die Kranken', t - 1.55)
  }
  drawers[71] = (t, m) => {
    boxOpen(t)
    if (m) identify(964, 160, 'etwas Neues', t - 2)
  }
  drawers[72] = (t, m) => {
    trainIn(t)
    clock(786, 91, 76, 10, 50 + 2 * t)
    if (m) liv(228, t, 1, 565, 381)
  }
  function goingIn(t, m = 0) {
    facade(t, 'Haus 17', seg(t, 1.37, 1) - seg(t, 4.5, 0.5))
    for (let j = 0; j < 2; j++) {
      let p = clamp((t - 0.39) / (3.91 - 0.48 * j)),
        a = seg(t, 4.05 - 0.47 * j, 0.41)
      let x = 1001 - 166 * j,
        y = 546 - 19 * j,
        who = j ? 'stride' : 'step'
      group(
        0,
        0,
        1,
        () => stroll(x, 239 + j * 78, 3.91 * p, y - (y - 434) * p - 28 * a, 0.68 - 0.22 * p - 0.06 * a, who, 3.91),
        1 - a,
      )
    }
    if (!m) cloudsRain(t)
  }
  function workLate(t, m) {
    office(t)
    let p = seg(t, m ? 0.52 : 2, 2.4)
    group(
      0,
      0,
      1,
      () => {
        houseWindow(771, 73, 323, 231, t, true)
        clock(366, 124, 84, 19, 36)
      },
      p,
    )
    if (m) dateTag(t, 'bis 20 Uhr', 904, 181)
  }
  function koln(t, m) {
    if (t < 1.12) drawers[37](t * 1.39, 1)
    else destination(1.65 + (t - 1.12) * 1.4, 1, 'Köln')
    if (m) dateTag(t, 'morgen', 195)
  }
  function noTrip(t, m) {
    station(t, 0)
    train(659 - 3731 * seg(t, 0.3, 3.45), 0, t)
    platform(0)
    canopy(0)
    posture(0, 164, 545, 0.6)
    mia(373, 0, 1, 551)
    if (m && t > 1.8)
      thought(
        t - 1.8,
        () => {
          drawers[37](mod(t, 0.99), 1)
          mia(924, t)
        },
        1,
      )
  }
  function dinner(t) {
    kitchen(t)
    posture(6, 269, 501, 0.62)
    mia(931, t)
    wood(357)
    for (let x of [333, 866]) {
      oval(x, 445, 176, 68, cream, 0, teal, 12)
      for (let i = 0; i < 6; i++)
        if (i >= t * 2) pearl(x - 82 + 32 * i, 442 + 13 * sin(i * 3), 23, i % 2 ? coral : gold)
    }
  }
  function sequence(t, at, a, b) {
    if (t <= at - 0.27) return a((t * 5) / at)
    if (t >= at + 0.27) return b(((t - at) * 5) / (5 - at))
    a(Math.min(5, (t * 5) / at))
    clip(0, 0, 1200 * seg(t, at - 0.27, 0.54), 600, 0, () => b(Math.max(0, ((t - at) * 5) / (5 - at))))
  }
  function testSheet(t, ok = true) {
    office(t, false)
    group(
      603,
      305,
      0.96,
      () => {
        rect(-209, -270, 418, 540, paper, 17, teal, 6)
        label('Deutsch', 0, -207, 52)
        for (let j = 0; j < 4; j++) {
          rect(-168, -121 + j * 88, 212, 19, '#a1c2b7', 8)
          if (t > 0.42 + j * 0.58) checkMark(114, -111 + j * 88, 31, ok || j < 2)
        }
        if (t > 3) cap(0, 217, ok ? 'bestanden' : 'noch einmal', 36, ok ? teal : red)
      },
      1,
      -0.08,
    )
  }
  function piano(t, m) {
    wall(t)
    rect(0, 0, 1200, 600, '#9f493438')
    for (let x of [0, 1010])
      for (let j = 0; j < 4; j++) rect(x + j * 52, -24, 65, 486, j % 2 ? red : '#852e23', 29)
    kid(2, 576, 555, 0.94, 1)
    rect(219, 345, 773, 191, deep, 18)
    for (let j = 0; j < 16; j++) {
      let x = 245 + j * 45
      rect(
        x,
        350,
        43,
        104,
        j === 7 + Math.round(2 * sin(6 * t)) || j === 11 + Math.round(sin(8 * t)) ? gold : paper,
        4,
      )
      if (j % 7 !== 2 && j % 7 !== 6) rect(x + 30, 347, 21, 54, ink, 4)
    }
    for (let j = 0; j < 2; j++) {
      let x = 270 + 45 * (j ? 11 + Math.round(sin(8 * t)) : 7 + Math.round(2 * sin(6 * t)))
      arm(530 + j * 97, 309, x, 402, 21, true)
      grip(x, 402, 0.79, 1, true)
    }
    if (m) dateTag(t, 'gestern', 261)
  }
  drawers[73] = (t, m) => (m ? thought(t, () => play(28, t, 0)) : play(28, t, 0))
  drawers[74] = (t, m) => {
    repair(t)
    if (m) posture(6, 142, 519, 0.54)
  }
  drawers[75] = (t, m) => {
    play(120, t)
    if (m && t > 1.82) identify(486, 104, 'das', t - 1.82)
  }
  drawers[76] = (t, m) => {
    bookLearn(t, 1)
    if (t > 1.22) cap(280, 76, m ? 'mit der' : 'mit ihr')
  }
  drawers[77] = (t, m) => {
    let z = mod(t, 2.52)
    station(t, 0)
    platform(0)
    canopy(0)
    clock(411, 174, 91, 8, 30 + z * 7)
    cap(839, 197, '+ 20 min', 49, red)
    dateTag(z, t < 2.52 ? 'Montag' : 'Dienstag', 907, 96)
    if (m) {
      for (let j of [-1, 1]) {
        arm(530 + j * 301, 640, 530 + j * 205, 524, 66)
        rect(j < 0 ? 297 : 530, 322, 233, 240, paper, 16, red, 11)
        for (let r = 0; r < 6; r++) line(530 + j * 33, 363 + 31 * r, 530 + j * 185, 363 + 31 * r, ink, 5)
      }
      group(530, 443, 1, () => rect(0, -116, 223 * cos(t * 4), 229, cream, 6))
      for (let j of [-1, 1]) grip(530 + j * 225, 522, 2.1, j)
    }
  }
  drawers[78] = (t, m) =>
    m
      ? sequence(t, 2.22, dinner, (u) => {
          pathDay(u)
          stroll(156, 832, u)
          stroll(374, 1049, u, 509, 0.66, 'stride')
        })
      : dinner(t + 1.3)
  drawers[79] = (t, m) => {
    bookLearn(t, 0)
    if (m && t > 0.87) thought(t - 0.87, () => testSheet(t), 1)
  }
  drawers[82] = (t, m) => {
    play(485, t, 1)
    if (m)
      for (let j = 0; j < 64; j++) pearl(mod(213 * j - 94 * t + 1230, 1200), mod(j * 87 + t * 125, 517), 6, paper)
  }
  drawers[83] = (t, m) => {
    bookLearn(t, 1)
    dateTag(t, m && t > 2 ? 'heute' : '1. Mai', 628, 81)
    if (m) line(456, 154, 456 + 329 * seg(t, 0, 4), 154, teal, 9)
  }
  drawers[84] = (t, m) => {
    kitchen(t)
    wood(397)
    group(556, 493, 1.85, () => cup(0, 0, 0, 0.9, t))
    if (m) steam(584, 217, t, 1.65)
  }
  drawers[85] = (t, m) => {
    room(t)
    wood(283)
    group(
      614,
      368,
      1,
      () => {
        rect(-117, -209, 234, 416, deep, 38)
        rect(-98, -171, 196, 302, teal, 18)
        face('opa', 0, -56, 184)
        pearl(0, 84, 27, cream)
        pearl(0, 167, 21, coral)
      },
      1,
      0.07 * sin(34 * t),
    )
    for (let a of [-1, 1])
      for (let j = 0; j < 3; j++) {
        let x = 613 + a * (155 + 56 * j + mod(t * 99, 55))
        path(
          [
            [x, 301],
            [x + 55 * a, 370, x, 449],
          ],
          null,
          teal,
          13,
        )
      }
    if (m) cap(614, 71, 'klingelnd')
  }
  drawers[86] = workLate
  drawers[87] = (t, m) => {
    goingIn(t)
    if (m && t < 2) cap(961, 88, 'Warum?', 39)
  }
  drawers[88] = (t, m) => giveBook(t, m, 'es', 'ihm')
  drawers[89] = koln
  drawers[90] = piano
  drawers[91] = (t, m) =>
    m
      ? sequence(
          t,
          1.48,
          (u) => {
            busStop(u)
            checkMark(423, 261, 88, false)
          },
          (u) => play(154, u, 1),
        )
      : busStop(t)
  drawers[94] = (t, m) => (m ? beachDream(t, 1) : play(38, t, 1))
  drawers[95] = noTrip
  drawers[96] = (t, m) => {
    play(57, t, 1)
    if (t < 2.2) cap(243, 71, m ? 'Könntest du …?' : 'Öffnest du …?', 38)
  }
  function fileStudy(t, title = 'Antrag', action = true, stamp = 'geprüft') {
    wood(0)
    for (let a of [-1, 1]) {
      group(
        589 + a * 456,
        325,
        0.68,
        () => {
          rect(-190, -231, 380, 462, a < 0 ? '#326964' : '#a84e29', 21)
          rect(-144, -189, 288, 113, cream, 9)
          line(-109, -128, 108, -128, deep, 9)
        },
        1,
        0.23 * a,
      )
    }
    group(
      600,
      300,
      1,
      () => {
        rect(-219, -265, 446, 549, '#74422d66', 7)
        rect(-229, -273, 446, 549, paper, 7)
        label(title, 0, -204, 52)
        for (let i = 0; i < 6; i++) {
          let y = -132 + 45 * i
          rect(-167, y, 266 + 56 * sin(i * 37), 13, '#63878a', 5)
          if (action && t > 0.35 + i * 0.39) checkMark(164, y + 8, 17)
        }
        if (action && t > 2.95)
          group(
            21,
            181,
            1 + 1.4 * (1 - seg(t, 2.95, 0.44)),
            () => {
              rect(-133, -42, 266, 84, null, 11, teal, 8)
              label(stamp, 0, 0, 45, teal)
            },
            seg(t, 2.95, 0.33),
            -0.15,
          )
      },
      1,
      -0.09,
    )
    if (action)
      group(
        514 + 113 * sin(t * 7),
        143 + seg(t, 0.1, 2.81) * 246,
        1,
        () => {
          line(46, 51, 154, 149, ink, 41)
          line(58, 59, 149, 141, gold, 20)
          oval(0, 0, 85, 85, '#fffbe363', 0, ink, 15)
          oval(-35, -36, 26, 12, paper, -0.68)
        },
        1 - seg(t, 2.54, 0.52),
      )
    else {
      let x = 147 + 720 * seg(t, 0, 2.7)
      group(x, 0, 1, () => {
        line(-226, 0, -226, 600, '#ffe4ad4a', 77)
      })
    }
  }
  function construct(t) {
    footBridge(t)
    let p = seg(t, 0.25, 3.81),
      x = 214 + 775 * p
    clip(x, 302, 990 - x, 194, 0, () => river(t, 230))
    rect(111, 50, 48, 353, '#da8427')
    rect(46, 53, 995, 32, gold)
    rect(53, 84, 196, 54, '#a95428')
    for (let j = 0; j < 10; j++) line(139, 99 + j * 29, 107, 126 + j * 29, deep, 4)
    if (p < 1) {
      rect(x - 35, 39, 70, 55, ink, 9)
      line(x, 80, x, 230, ink, 7)
      for (let j of [-1, 1]) line(x, 226, x + j * 73, 319, deep, 6)
      rect(x - 86, 315, 172, 47, '#ad6034', 8)
    } else autoBody(181 + (t - 4.06) * 773, 409, 0.75, 0, t * 500, false)
  }
  function cafe(t, m) {
    facade(t, 'Café', m ? seg(t, 2.25, 0.91) : 0)
    clock(497, 228, 99, m ? 7 : 8, m ? Math.min(60, 52 + t * 3.6) : 0)
    table(1021, 385)
    tea(910, 368, t, 1.72)
    plant(696, 462, 0.66, t)
  }
  function departing(t, people = true) {
    station(t, 0)
    train(615 - 3680 * seg(t, 0.71, 3.48), 1 - seg(t, 0, 0.74), t)
    platform(0)
    canopy(0)
    if (people) {
      posture(0, 213, 536, 0.62)
      mia(463, 0, 1)
    }
  }
  function clockRush(t, m) {
    office(t)
    group(697, 351, m ? 0.78 : 1, () => {
      clock(0, 0, 213, 10, m ? t * 2 : t * 11)
      path(
        [
          [0, 0],
          [0, -207],
          [202, -32],
        ],
        m ? '#3ca78266' : '#cc371e55',
      )
    })
    if (m) {
      c.setLineDash([20, 13])
      rect(23, 21, 1154, 556, null, 30, teal, 9)
    }
  }
  function meeting(t, m) {
    cafe(t, 1)
    stroll(104, 442, t, 527, 0.64, 'step', 2.67)
    liv(633, t, -1, 531, 394)
    if (m) dateTag(t, 'gestern', 906)
  }
  function party(t, m) {
    pathDay(t)
    for (let i = 0; i < 10; i++) {
      let x = 91 + 113 * i,
        y = 65 + 68 * sin(i * 0.37)
      path(
        [
          [x - 59, y],
          [x + 59, y],
          [x, y + 95],
        ],
        i % 2 ? gold : coral,
      )
      line(x - 59, y, x + 59, y, deep, 8)
    }
    if (!m) meet(t)
    else {
      cloudsRain(t)
      if (t > 1.44) checkMark(598, 319, 111, false)
    }
  }
  drawers[97] = clockRush
  drawers[98] = (t, m) => {
    office(t, false)
    viewPhoto('jonas', 243, 245, 342)
    group(549, 118, seg(t, 0.2, 0.68), () => cap(0, 0, 'Chef' + (m ? '?' : ''), 47, m ? red : teal))
    for (let j = 0; j < 3; j++)
      oval(355, 291, 55 + 26 * j + mod(46 * t, 25), 55 + 26 * j + mod(46 * t, 25), null, 0, '#ffd56099', 6)
  }
  drawers[99] = (t, m) => {
    construct(t)
    cap(m ? 582 : 242, 158, m ? 'die Brücke' : 'eine Firma', 37)
  }
  drawers[100] = (t, m) => {
    fileStudy(t)
    if (t < 2.86) cap(m ? 963 : 196, 161, m ? 'Pflicht' : 'prüfen', 38, red)
  }
  drawers[105] = (t, m) => {
    workshop(t)
    bicycle(t, 0)
    thought(t, () => repair(t), 1)
    if (m) cap(231, 87, 'möglich', 41)
  }
  drawers[110] = (t, m) => (m ? goingInLibrary(t) : exitHouse(t, 'Bibliothek'))
  function goingInLibrary(t) {
    let p = clamp(t / 4.18),
      u = seg(t, 3.92, 0.44),
      door = seg(t, 2, 0.7) - seg(t, 4.36, 0.62)
    facade(t, 'Bibliothek', door)
    for (let j = 0; j < 3; j++) shelf(12, 136 + j * 110, 4)
    group(
      0,
      0,
      1,
      () => stroll(1053, 289, t, 539 - p * 106 - u * 17, 0.69 - p * 0.21 - u * 0.09, 'step', 4.18),
      1 - u,
    )
    if (t > 4.34) checkMark(529, 254, 52)
  }
  drawers[112] = cafe
  drawers[113] = (t, m) => {
    office(t, false)
    for (let i = 0; i < 5; i++) {
      let x = 201 + i * 199
      dateTag(t, ['So', 'Mo', 'Di', 'Mi', 'Do'][i], x, 294)
      if (t > i * 0.69 && (!i || m || i === 1)) checkMark(x, 408, 36, !!i)
    }
  }
  drawers[114] = (t, m) => {
    party(t, 1)
    if (m) cap(586, 102, 'wegen des Regens', 38)
  }
  drawers[122] = (t, m) => {
    busStop(t)
    if (m && t < 2.73) cap(440, 168, '?', 69)
  }
  drawers[123] = (t, m) => {
    trainIn(t)
    if (m) {
      posture(0, 179, 534, 0.63)
      mia(396, 0, 1)
    }
  }
  drawers[124] = (t, m) => {
    room(t)
    viewPhoto('kato', 208, 273, 313)
    thought(
      t,
      () => {
        atHarbour(t)
        river(t, 241)
        group(182 + 130 * t, 339 + 7 * sin(t * 4), 1, () => {
          path(
            [
              [-83, 0],
              [88, 0],
              [52, 32],
              [-48, 32],
            ],
            red,
          )
          line(0, 0, 0, -133, deep, 7)
          path(
            [
              [-9, -127],
              [-9, -13],
              [-85, -13],
            ],
            cream,
          )
        })
      },
      1,
    )
    if (m) cap(793, 536, 'vom Meer')
  }
  drawers[125] = (t, m) => departing(t, m)
  drawers[126] = workLate
  drawers[127] = meeting
  drawers[128] = (t, m) => {
    if (m) play(64, t, 1)
    else {
      office(t, false)
      pane(253, 73, 678, 339, () => {
        pathDay(t)
        cloudsRain(t)
      })
      cap(596, 471, 'Regenwarnung', 42, red)
    }
  }
  drawers[130] = (t, m) => {
    thought(t, () => play(37, t, 0))
    if (m) cap(664, 66, 'Wunsch')
  }
  drawers[133] = (t, m) => {
    play(74, t, 1)
    if (m && t > 3.92) checkMark(648, 150, 63)
  }
  drawers[134] = (t, m) => {
    screen(t, 'kato')
    if (m && t > 3.4) cap(592, 415, '00:42', 42)
  }
  drawers[136] = (t, m) => {
    play(49, t, 0)
    if (m) identify(581, 80, 'der', t - 1)
  }
  function nobody(t, m) {
    pathDay(t)
    if (!m) {
      let x = stroll(140, 643, t, 526, 0.69, 'step', 2)
      clock(835, 164, 93, 9, t * 9)
      if (t > 2) identify(x, 72, '?', t - 2)
    } else {
      ball(302 + 124 * t, 473, 46, 2.7 * t)
      clock(835, 164, 93, 9, t * 9)
    }
  }
  function missingBag(t, m) {
    room(t)
    bench(855, 509, 1.22)
    stroll(116, 447, t, 532, 0.71, 'step', 2.23)
    if (!m) face('bag', 848, 337, 268)
    else {
      group(0, 0, 1, () => face('bag', 848, 337, 268), 1 - seg(t, 0.09, 1.1))
      if (t > 1.26) {
        c.setLineDash([15, 11])
        oval(845, 322, 152, 130, null, 0, red, 9)
        identify(841, 310, '?', t - 1.26)
      }
    }
  }
  function booksRow(t, m) {
    wall(t)
    wood(428)
    for (let j = 0; j < 3; j++) {
      let r = [1.94, 1.5, 0.97][j],
        x = 244 + 355 * j
      book(x, 453 - 56 * r - 495 * (1 - seg(t, j * 0.43, 1.1)), r, 0)
      if (t > 2.27) {
        cap(x, 517, '' + (j + 1))
        if (j === 2 && m) ring(x, 390, 111, 89, t)
      }
    }
  }
  function reportRead(t, m) {
    room(t)
    mia(194, t, 1)
    liv(1058, t, -1)
    let p = m ? seg(t, 1.52, 1.45) : 0
    let x = 470 + p * 234
    path(
      [
        [x - 104, 352],
        [x + 82, 352],
        [p > 0.5 ? 947 : 299, 257],
      ],
      cream,
    )
    pane(x - 234, 125, 469, 234, () => play(120, t, 1))
    cap(x, 86, p > 0.5 ? 'sie habe' : 'ich habe')
  }
  function postPhone(t, m) {
    wood(0)
    let a = seg(t, 0.31, 2.05)
    group(854, 281, 1, () => {
      rect(-180, -238, 360, 513, deep, 42)
      rect(-154, -187, 308, 379, '#cae0db', 18)
      pearl(0, 231, 21, paper)
      if (a > 0.9) checkMark(88, 114, 35)
    })
    envelope(211 + 639 * a, 288 - 149 * sin(a * PI), 1.04 - 0.37 * a, -0.22 * (1 - a))
    if (m && a > 0.94) identify(330, 134, 'angekommen', t - 2.1)
  }
  function librarySearch(t, m) {
    room(t)
    for (let j = 0; j < 3; j++) {
      let x = 244 + 356 * j
      viewPhoto(['opa', 'jonas', 'kato'][j], x, 290, 265)
      if (j === 1) book(x + 82, 390, 0.73)
    }
    if (m) {
      let x = 241 + 702 * seg(t, 0, 2) - 353 * seg(t, 2, 1.48)
      line(x + 86, 388, x + 181, 506, ink, 43)
      oval(x, 274, 153, 155, '#fffbee22', 0, teal, 16)
      if (t > 3.6) checkMark(604, 491, 44)
    } else cap(593, 96, 'Student')
  }
  function ticket(t, m) {
    let u = seg(t, 0.22, 1.28)
    station(t, 0)
    train(805, 0, t)
    platform(0)
    canopy(0)
    rect(101, 115, 351, 461, deep, 34)
    rect(134, 149, 281, 155, cream, 14)
    label('Ticket', 274, 216, 68)
    rect(151, 365, 247, 32, '#0d2123', 12)
    rect(173, 380, 200, 130 * u, paper, 8)
    if (u > 0.8) {
      label('A → B', 275, 430, 37)
      for (let j = 0; j < 21; j++) line(192 + j * 8, 472, 192 + j * 8, 489, ink, 3 + (j % 4))
    }
    if (m) posture(0, 705, 541, 0.67, -1)
  }
  function reward(t, kidWins) {
    pathDay(t)
    let p = clamp(t / 3.36)
    if (kidWins) kid(4 + (((t * 7) | 0) % 2), 126 + 909 * p, 514 - 7 * Math.abs(sin(p * 24)), 0.86, 1)
    else stroll(126, 1035, t, 524, 0.66, 'jog', 3.36)
    rect(923, 72, 15, 461, deep)
    for (let a = 0; a < 10; a++) rect(888, 99 + a * 37, 36, 33, a % 2 ? paper : ink)
    if (p === 1) {
      star(821, 132, 87 * seg(t, 3.37, 0.5), gold)
      label('1', 821, 132, 51)
    }
  }
  drawers[137] = (t, m) => {
    pathDay(t)
    pup(56 + t * 201, 530, t, 1.21, 1, true)
    if (m && t > 1) cap(56 + t * 201, 184, 'ein Hund')
  }
  drawers[138] = (t, m) => {
    missingBag(t, 0)
    if (t > 1.8) cap(718, 139, m ? 'Lenas Tasche' : 'von Lena')
  }
  drawers[139] = (t, m) => {
    ticket(t, 0)
    viewPhoto('jonas', 1328 - 339 * seg(t, 0, 1.45), 241, 318)
    if (m) {
      posture(6, 579, 537, 0.67, -1)
      if (t > 1.35) checkMark(655, 135, 51)
    }
  }
  drawers[140] = librarySearch
  drawers[141] = (t, m) => {
    apples(t, 2)
    if (m && t > 2.04) ring(739, 398, 134, 130, t)
  }
  drawers[142] = nobody
  drawers[143] = (t, m) => {
    kitchen(t)
    wood(397)
    cup(221 + 197 * seg(t, 0, 1.9), 463, 0, 1, t)
    cup(976 - 197 * seg(t, 0, 1.9), 463, 1, 1, t)
    if (m && t > 1.9) ring(597, 378, 377, 158, t)
  }
  drawers[144] = (t, m) => {
    room(t)
    wood(427)
    tea(604, 462, t, 3.18)
    if (m) identify(954, 249, 'warm', t - 1.8)
  }
  drawers[146] = booksRow
  drawers[147] = postPhone
  drawers[149] = reportRead
  drawers[151] = (t, m) =>
    sequence(
      t,
      1.91,
      (u) => ticket(u, m),
      (u) => drawers[154](1.57 + u * 0.72, 1),
    )
  drawers[152] = (t, m) => {
    let p = clamp(t / 4.17)
    facade(t, 'Haus 17', 1)
    stroll(290, 927, t, 435 + 95 * p, 0.48 + 0.21 * p, 'step', 4.17)
    stroll(204, 686, t, 412 + 123 * p, 0.45 + 0.23 * p, 'stride', 4.17)
    cloudsRain(t)
    if (m) cap(824, 99, 'obwohl es regnet')
  }
  drawers[155] = (t, m) => {
    bookLearn(t, 0)
    dateTag(t, ['Mo', 'Di', 'Mi', 'Do', 'Fr'][Math.min(4, t | 0)], 899, 106)
    if (m && t > 1.71) ring(481, 323, 104, 49, t)
  }
  drawers[156] = (t, m) => (m ? thought(t, () => bookLearn(t, 0)) : bookLearn(t, 0))
  drawers[157] = (t, m) => {
    thought(t, () => reward(t, true))
    if (m) identify(773, 77, 'Mia', t - 1.6)
  }
  drawers[158] = (t, m) => {
    street(t, 0)
    transitBus(163 + 1059 * seg(t, 1.7, 3.1), t, 1 - seg(t, 0.6, 0.8))
    stroll(104, 1049, t, 562, 0.67, 'step', 4.65)
    if (m && t < 2) checkMark(471, 137, 55, false)
  }
  drawers[159] = (t, m) => {
    librarySearch(t, 1)
    if (m && t > 3.61) cap(605, 74, 'den ich kenne')
  }
  drawers[160] = (t, m) => {
    missingBag(t, 1)
    if (t > 2.48) cap(648, 96, m ? 'deren' : 'ihre')
  }
  drawers[161] = (t, m) => {
    sunSky(t)
    rect(0, 332, W, 268, '#90b75a')
    for (let i = 0; i < 6; i++) villageHouse(66 + i * 225, 373, 1.85, i)
    rect(0, 471, W, 87, '#f8d7a2')
    stroll(125, 692, t)
    if (m && t > 1.1) ring(726, 296, 114, 122, t)
  }
  function council(t, m, unanimous = true) {
    wall(t)
    houseWindow(388, 26, 419, 219, t)
    for (let j = 0; j < 3; j++) {
      let x = 250 + j * 350
      viewPhoto(['jonas', 'achieng', 'kato'][j], x, 249, 245)
    }
    wood(365)
    for (let j = 0; j < 3; j++) {
      let x = 250 + j * 350,
        a = seg(t, 0.18 + j * 0.74, 0.53),
        y = 532 - 128 * a
      rect(x - 72, y - 59, 144, 117, cream, 11, ink, 4)
      if (a > 0.23) checkMark(x, y, 41, unanimous || j < 2)
    }
    if (t > 2.61) identify(600, 72, unanimous ? '3 / 3' : '2 / 3', t - 2.61)
  }
  function shopping(t) {
    kitchen(t)
    wood(393)
    posture(6, 142, 524, 0.65)
    for (let j = 0; j < 3; j++) {
      let x = 412 + j * 292,
        y = 406 - 612 * (1 - seg(t, 0.15 + j * 0.99, 0.87))
      shadow(x, 493, 107, 16)
      if (!j) {
        oval(x, y, 116, 85, '#ba5e24')
        for (let a of [-1, 0, 1]) line(x + a * 49, y - 56, x + 26 + a * 49, y - 13, cream, 16)
      }
      if (j === 1) apple(x, y, 83, 0)
      if (j === 2) {
        path(
          [
            [x - 97, y - 28],
            [x + 29, y - 107],
            [x + 107, y - 28],
            [x + 107, y + 68],
            [x - 97, y + 68],
          ],
          gold,
          ink,
          4,
        )
        line(x - 94, y - 24, x + 102, y - 24, cream, 7)
        for (let i = 0; i < 3; i++) pearl(x + 58 * i - 52, y + 19, 16, '#d88b20')
      }
      if (t > 1 + j) checkMark(x, 540, 29)
    }
  }
  function enterRoom(t, m) {
    room(t)
    rect(617, 37, 448, 441, '#945331', 11)
    clip(638, 54, 406, 405, 4, () => {
      group(341, 12, 0.85, () => pathDay(t))
    })
    let a = m ? clamp((t - 0.87) / 3.78) : 0
    let doorOpen = seg(t, 0.04, 0.84)
    rect(638, 54, 406 * (1 - doorOpen), 405, '#386b67')
    if (doorOpen < 0.96) pearl(637 + 372 * (1 - doorOpen), 283, 11, gold)
    posture(6, 229, 542, 0.72)
    kid(a === 0 || a === 1 ? 2 : 4 + (((t * 6) | 0) % 2), 912 - 402 * a, 444 + 101 * a, 0.54 + 0.36 * a, -1)
    if (m) cap(416, 111, 'herein', 39)
  }
  function tableTop(t, m) {
    room(t)
    table(594, 344)
    book(456, 276, 1.03, 0)
    if (!m && t > 1) ring(595, 354, 395, 69, t)
    if (m) {
      let p = seg(t, 0.21, 1.92)
      group(
        745,
        -127 + p * 403,
        0.7,
        () => {
          c.scale(1, 0.47)
          newspaper(0, 0, 1)
        },
        1,
        0.05,
      )
      if (p === 1) ring(597, 358, 396, 64, t)
    }
  }
  function voteReport(t, m) {
    fileStudy(t, 'Bericht', true, 'gelesen')
    viewPhoto('kato', 180, 225, 240)
    if (m) {
      if (t > 1)
        group(1009, 231, seg(t, 1, 0.61), () => {
          rect(-148, -170, 296, 340, cream, 23)
          posture(0, 0, 141, 0.52, -1)
        })
    }
    if (t > 3.1) {
      checkMark(189, 430, 49)
      if (m) checkMark(1009, 430, 49)
    }
  }
  function blockBridge(t) {
    footBridge(t)
    autoBody(14 + 136 * seg(t, 0, 2), 417, 0.75, 0, t * 93, true)
    bridgeFront()
    for (let x of [322, 814]) rect(x, 319, 31, 192, ink)
    rect(272, 307, 603, 83, cream, 6)
    for (let j = 0; j < 8; j++) line(299 + 73 * j, 371, 325 + 73 * j, 326, red, 33)
    pearl(562, 209, 87, red)
    rect(505, 186, 114, 44, paper, 6)
  }
  function headline(t, fn, text) {
    wood(0)
    group(
      581,
      284,
      1,
      () => {
        rect(-497, -253, 1034, 551, paper, 9)
        label('Zeitung', -261, -185, 73)
        label(text, 192, -181, 43)
        line(-443, -126, 502, -126, deep, 5)
        pane(-454, -90, 708, 354, fn, ink)
        for (let j = 0; j < 11; j++) rect(288, -81 + 31 * j, 171, 12, '#839b99', 5)
      },
      1,
      -0.065 + 0.05 * seg(t, 0, 2.33),
    )
  }
  function almostTrain(t, m) {
    station(t, 0)
    train(721 - 3618 * seg(t, 0, 3.05), 0, t)
    platform(0)
    canopy(0)
    for (let i = 0; i < 2; i++) {
      let x = 1132 - i * 209 - 547 * clamp(t / 3.25)
      if (t < 3.25) walker(x, 561 - i * 42, t, 0.63, i ? 'jog' : 'stride', -1)
      else if (i) posture(1, x, 519, 0.63, -1)
      else walker(x, 561, 3.25, 0.63, 'stride', -1)
    }
    if (m && t > 3.2) clock(812, 164, 102, 9, 6)
  }
  drawers[162] = (t, m) => {
    play(143, t, 0)
    viewPhoto('jonas', 596, 129, 221)
    for (let j = 0; j < 2; j++) if (t > 1.6 + j * 0.82) checkMark(409 + j * 366, 217, 56, false)
  }
  drawers[163] = nobody
  drawers[164] = (t, m) => {
    room(t)
    wood(452)
    for (let j = 0; j < 3; j++) {
      let x = 238 + j * 362
      book(x, 339, 1.94)
      rect(x - 83, 265, 166, 144, paper, 7)
      if (!j) pup(x, 392, t, 0.47)
      else if (j === 1) actor('cat', 42, x, 395, 156)
      else butterfly(x, 344, t, 0.76)
      if (m && j === Math.floor(t * 1.3) % 3) ring(x, 335, 155, 127, t)
    }
  }
  drawers[165] = enterRoom
  drawers[166] = (t, m) => {
    pathDay(t)
    cloudsRain(t)
    dateTag(t, 'heute', m ? 199 : 899)
  }
  drawers[167] = (t, m) => {
    council(t, m, false)
    if (m && t > 3) cap(599, 518, 'Entscheidung')
  }
  drawers[169] = tableTop
  drawers[170] = (t, m) => {
    room(t)
    stroll(1182, 775, t, 532, 0.7, 'step', 2.09)
    liv(266, t)
    if (t > 1.44) identify(466, 113, m ? '?!' : '?', t - 1.44)
  }
  drawers[176] = shopping
  drawers[407] = voteReport
  drawers[408] = (t, m) => {
    giveBook(t, 0)
    if (m && t > 1.6) identify(810, 87, 'ein Buch', t - 1.6)
  }
  drawers[410] = (t, m) => {
    blockBridge(t)
    if (m) thought(t, () => play(414, t, 1), 1)
    else cap(597, 74, 'ungeprüft', 36, red)
  }
  drawers[412] = (t, m) => {
    play(1, t, 1)
    cloudsRain(t, m ? seg(t, 0.31, 1.51) : 1)
  }
  drawers[413] = almostTrain
  drawers[415] = (t, m) => headline(t, () => blockBridge(t), m ? 'Soll gesperrt sein' : 'Brücke gesperrt')
  drawers[417] = (t, m) => {
    play(57, t, 1)
    if (m && t > 2.6) checkMark(601, 270, 52)
  }
  drawers[418] = (t, m) => office(t, !m)
  drawers[419] = (t, m) => {
    fileStudy(t, 'Entwurf')
    if (!m) {
      rect(24, 62, 285, 454, cream, 26)
      mia(165, 0, 1, 481)
    }
  }
  drawers[426] = (t, m) => headline(t, () => council(t, m), 'Einigung')
  drawers[427] = (t, m) => {
    pathDay(t)
    face('kids', 199, 276, 323)
    let p = seg(t, 0, 1.35)
    for (let x of [524, 994]) line(x, 514, x, 514 - 417 * p, '#9c5628', 28)
    if (p === 1) {
      line(467, 97, 1057, 97, '#a1522d', 38)
      group(
        745,
        103,
        1,
        () => {
          for (let x of [-79, 79]) line(x, 0, x, 295, deep, 9)
          rect(-104, 289, 211, 31, coral, 13)
        },
        1,
        0.26 * sin(3 * t),
      )
    }
    if (m) cap(243, 82, 'der Kinder')
  }
  function money(t, m) {
    office(t, false)
    viewPhoto('jonas', 166, 192, 258)
    wood(378)
    rect(329, 78, 657, 241, paper, 15, deep, 7)
    label('Monatslohn', 650, 145, 48)
    line(428, 194, 887, 194, teal, 5)
    checkMark(658, 253, 44, false)
    for (let j = 0; j < 9; j++) {
      let a = seg(t, 0.63 + j * 0.24, 1.22),
        x = 243 + j * 81 + 1261 * a,
        y = 459 - 271 * sin(a * PI)
      oval(x, y, 43, 54, gold, 0, '#a26c29', 5)
      label('€', x, y, 38, ink)
    }
    if (t > 3.88) cap(608, 461, '0 €', 49, red)
  }
  function planView(t, m) {
    wood(0)
    rect(159, 48, 879, 506, '#236875', 23, paper, 7)
    for (let x = 205; x < 1023; x += 39) line(x, 61, x, 539, '#6babad', 1)
    for (let y = 78; y < 549; y += 39) line(167, y, 1026, y, '#6babad', 1)
    let points = [
      [289, 412],
      [401, 246],
      [590, 354],
      [795, 158],
      [937, 288],
    ]
    for (let j = 0; j < 4; j++) {
      let [x, y] = points[j],
        [a, b] = points[j + 1],
        p = seg(t, j * 0.6, 0.69)
      line(x, y, lerp(x, a, p), lerp(y, b, p), cream, 11)
      pearl(x, y, 20, coral)
    }
    if (t > 2.51) {
      pearl(937, 288, 23, gold)
      identify(634, 194, '?', t - 2.5)
    }
    if (m) cap(603, 485, 'Erklärung nötig', 37)
  }
  function trafficRoad(t, m) {
    sunSky(t)
    for (let j = 0; j < 8; j++) villageHouse(j * 169, 221, 1.3, j)
    for (let j = 0; j < 2; j++) {
      let y = 218 + j * 193
      rect(0, y, 1200, 190, '#657578')
      rect(0, y, 1200, 18, '#bdd38d')
      for (let k = 0; k < 12; k++) rect(116 * k, y + 107, 62, 9, paper)
      let n = j ? 2 : 5
      for (let k = 0; k < n; k++) {
        let x = mod(259 * t + (k * 1540) / n, 1540) - 156
        autoBody(x, y + 154, 0.71, 0, x, false)
      }
    }
    if (m && t > 1.4) cap(917, 155, 'am meisten', 41, teal)
  }
  function requestHelp(t, m) {
    room(t)
    posture(6, 228, 546, 0.71)
    viewPhoto('kato', 957, 244, 331)
    wood(427)
    book(489, 424, 1.14)
    book(661, 424, 1.14)
    let a = seg(t, 0.44, 1.51)
    for (let j = 0; j < a * 12; j++) pearl(312 + j * 37, 204 - 84 * sin((j * PI) / 12), 9, teal)
    if (t > 1.4) cap(573, 279, m ? 'er möge …' : 'Hilf mir!', 41)
    if (t > 3.13) identify(960, 460, '?', t - 3.13)
  }
  function delay(t, m) {
    blockBridge(t)
    clock(978, 141, 111, 10, t * 9)
    if (m && t > 2.54) identify(638, 90, '+ 30 min', t - 2.54)
  }
  function client(t, m) {
    room(t)
    viewPhoto('kato', 921, 268, 302)
    clock(530, 146, 95, 6, 47 + 2 * t)
    let p = clamp((t - 1) / 3.52)
    kid(p > 0 && p < 1 ? 4 + (((t * 7) | 0) % 2) : 3, 121 + 515 * p, 546, 0.82, 1)
    if (m && t > 1.73) cap(220 + 515 * p, 157, 'sie')
  }
  drawers[428] = (t, m) => {
    street(t, 0)
    rect(947, 147, 17, 332, ink)
    pearl(955, 119, 79, gold)
    label('H', 955, 120, 83)
    checkMark(953, 251, 53, false)
    stroll(336, 1016, t, 542, 0.65)
    stroll(144, 825, t, 526, 0.61, 'stride')
  }
  drawers[429] = (t, m) => {
    clockRush(t, 0)
    if (m && t > 1.3) cap(896, 133, 'Frist', 39, red)
  }
  drawers[430] = (t, m) => {
    bookLearn(Math.max(0, t - 2), 1)
    clock(925, 142, 104, 7, Math.min(60, 55 + t * 2.5))
    if (m && t > 2.5) cap(909, 300, '8 Uhr', 36)
  }
  drawers[431] = money
  drawers[432] = planView
  drawers[437] = (t, m) => {
    pathDay(t)
    liv(136, t)
    let p = clamp(t / 4.35)
    kid(4 + (((t * 7) | 0) % 2), 309 + 785 * p, 526 - 16 * Math.abs(sin(19 * p * PI)), 0.77, 1)
    if (m) cap(615, 81, 'Ich weiß, …')
  }
  drawers[439] = (t, m) => {
    station(t, 0)
    platform(0)
    canopy(0)
    posture(0, 161, 549, 0.61)
    thought(t, () => departing(t, false), 1)
    cap(828, 89, '?', 49)
  }
  drawers[441] = (t, m) => {
    kitchen(t)
    wood(405)
    let a = seg(t, 0.69, 1.24)
    let spill = seg(t, 1.37, 0.83)
    oval(790, 448, 235 * spill, 63 * spill, '#9f552d')
    if (spill > 0 && spill < 1)
      path(
        [
          [680, 401],
          [703, 409, 730, 453],
        ],
        null,
        '#894632',
        27,
      )
    group(502 + 55 * a, 450, 1, () => cup(0, 0, 1, 1 - a, t), 1, 1.4 * a)
    if (m && a === 1) identify(733, 139, 'Passiert!', t - 2)
  }
  drawers[443] = (t, m) => {
    room(t)
    posture(1, 203, 535, 0.72)
    thought(t, () => fileStudy(t, 'Bericht', true, 'gelesen'), 1)
    if (m) {
      for (let j = 0; j < 3; j++) if (t > 0.6 + 0.71 * j) checkMark(495 + 203 * j, 553, 33)
      cap(793, 76, 'jedes Detail', 36)
    } else cap(744, 69, '?', 54)
  }
  drawers[445] = (t, m) => {
    room(t)
    viewPhoto('jonas', 218, 253, 278)
    wood(458)
    let p = seg(t, 0.4, 1.11),
      u = seg(t, 1.59, 2.35)
    parcel(631, 512, t, 1, p)
    if (p > 0.6) {
      let x = 651 + 332 * u,
        y = 392 + 45 * u - 171 * sin(u * PI)
      let a = x + 61,
        b = y + 25
      arm(a + 119, 657, a + 42, b + 110, 65)
      arm(a + 42, b + 110, a, b, 51)
      book(x, y, 1.14)
      grip(a, b, 1.92, -1, false, -0.68)
    }
  }
  drawers[449] = (t, m) => {
    pathDay(t)
    liv(239, t)
    clock(514, 151, 95, 8, t * 6)
    stroll(699, 1229, t - 1.6, 509, 0.67, 'step', 3.7)
  }
  drawers[453] = (t, m) => {
    room(t)
    posture(0, 218, 512, 0.62)
    mia(954, 0)
    wood(394)
    for (let j of [-1, 1]) {
      let a = seg(t, j < 0 ? 0.22 : 1.31, 1.29),
        x = 602 + j * (93 + 247 * a)
      book(x, 425, 0.94, a * j * 0.13)
      if (j === 1) pearl(x, 426, 27, teal)
      if (a === 1) checkMark(x, 514, 35)
    }
    if (m) cap(604, 152, 'jeder', 42)
  }
  drawers[456] = (t, m) => {
    booksRow(t, 0)
    if (m) for (let j = 0; j < 3; j++) star(248 + j * 354, 151, 28 + 10 * sin(t * 6 + j), gold)
  }
  drawers[457] = trafficRoad
  drawers[461] = requestHelp
  drawers[463] = (t, m) => {
    room(t)
    clip(795, 48, 324, 221, 0, () => {
      rect(790, 48, 331, 226, '#25354966')
      for (let j = 0; j < 83; j++) {
        let x = 808 + mod(j * 33, 330),
          y = 38 + mod(j * 19 + t * 303, 238)
        line(x, y, x - 9, y + 26, '#c2eaff', 4)
      }
    })
    posture(0, 272, 542, 0.68)
    mia(638, 0)
    if (m) ring(952, 168, 193, 144, t)
  }
  drawers[465] = (t, m) => {
    screen(t, 'kato')
    if (t < 2.9) cap(335, 82, '?', 52)
  }
  drawers[466] = delay
  drawers[467] = (t, m) => {
    play(74, t, 1)
    if (m) dateTag(t, 'gestern', 876)
  }
  drawers[468] = client
  function memorial(t, m) {
    rect(0, 0, W, H, grad(0, H, '#112434', '#3f5261', '#ca7852'))
    wood(432)
    rect(0, 432, W, 168, '#441f2f99')
    for (let j = 0; j < 5; j++) {
      let x = 171 + j * 216,
        y = 481 - 27 * sin(j * 3),
        h = 140 + (j % 3) * 46,
        p = seg(t, j * 0.48, 0.48)
      shadow(x, y, 83, 12)
      rect(x - 46, y - h, 92, h, cream, 12)
      oval(x, y - h, 46, 13, '#d6b88c')
      line(x, y - h, x, y - h - 28, ink, 6)
      group(x, y - h - 27, p, () => {
        let a = sin(13 * t + j) * 7
        oval(0, -27, 78, 93, '#ffbf3625')
        path(
          [
            [0, 0],
            [-48, -8, 7, -54, a - 8, -89],
            [27, -48, 41, -12, 0, 0],
          ],
          gold,
        )
        oval(0, -28, 13, 26, paper, 0.1 * a)
      })
    }
    if (m) identify(595, 76, 'deren', t - 1.52)
  }
  function leaveTrain(t, m) {
    station(t, 0)
    let front = 1702 - 1112 * (1 - (1 - clamp(t / 1.94)) ** 2)
    train(front, seg(t, 1.9, 0.62), t)
    platform(0)
    canopy(0)
    for (let j of [1, 0]) {
      let a = clamp((t - 2.45 - j * 0.47) / 2.04)
      if (!a) continue
      let x = front + (j ? -1 : 1) * 311 * a,
        y = 393 + 141 * Math.min(1, 1.62 * a) - 18 * j
      group(
        0,
        0,
        1,
        () => stroll(front, front + (j ? -1 : 1) * 311, a * 2.04, y, 0.34 + 0.31 * a, j ? 'stride' : 'step', 2.04),
        seg(a, 0, 0.17),
      )
    }
    if (t > 1.94) cap(199, 156, m ? 'Ankunft' : 'angekommen', 37)
  }
  function workshopStart(t, m) {
    if (t < 2.31) {
      council(t * 1.42, m, true)
      return
    }
    sequence(
      t,
      2.57,
      (u) => council(3 + u * 0.1, m, true),
      (u) => construct(u),
    )
  }
  drawers[471] = memorial
  drawers[472] = (t, m) => {
    giveBook(t, 0)
    if (t > 2.81) {
      let u = seg(t, 2.81, 0.47)
      group(920, 152, u, () =>
        path(
          [
            [0, 39],
            [-86, -14, -26, -72, 0, -32],
            [25, -72, 86, -14, 0, 39],
          ],
          red,
        ),
      )
      if (m) cap(668, 82, 'wem → der', 38)
    }
  }
  drawers[475] = (t, m) => {
    if (m) play(37, t, 0)
    else {
      room(t)
      posture(1, 211, 537, 0.71)
      mia(994, t)
      group(612, 308, 1, () => {
        rect(-253, -191, 506, 382, '#9ec26c', 19, cream, 13)
        path(
          [
            [-250, -179],
            [250, -179],
            [250, -21],
            [152, -133, -51, 61, -250, -37],
          ],
          '#5daeb9',
        )
        for (let j = 0; j < 3; j++) {
          let x = j * 151 - 157
          line(0, 130, x, -12, cream, 5)
          if (j === ((t * 2) | 0) % 3) ring(x, -12, 38, 38, t)
          pearl(x, -12, 20, j === ((t * 2) | 0) % 3 ? red : teal)
        }
        cap(0, 90, '?', 43)
      })
    }
  }
  drawers[479] = (t, m) => {
    workshopStart(t, m)
    if (m && t > 2.75) cap(630, 126, 'in Gang')
  }
  drawers[482] = (t, m) => {
    sequence(
      t,
      2.6,
      (u) => fileStudy(u, 'Antrag'),
      (u) => council(u, m, false),
    )
    cap(95, 73, t < 2.6 ? '1' : '2', 40)
  }
  drawers[483] = (t, m) => {
    construct(t)
    dateTag(t, '2020', 889, 144)
    if (m && t > 4.1) checkMark(648, 201, 53)
  }
  drawers[484] = leaveTrain
  drawers[486] = (t, m) => {
    if (m) workshopStart(t, m)
    else {
      council(t, 0, false)
      if (t > 3) cap(600, 525, 'Kein Start', 36, red)
    }
  }
  drawers[487] = (t, m) =>
    sequence(
      t,
      2.49,
      (u) => {
        room(u)
        posture(6, 156, 518, 0.66)
        pane(310, 61, 805, 403, () => planView(u, 0))
      },
      (u) => council(u, m, true),
    )
  drawers[488] = (t, m) => {
    joinUs(t, 0)
    dateTag(t, 'morgen', 734, 105)
    if (t > 1.9) cap(407, 72, m ? 'Kommst du …?' : 'Kommste …?', 39)
  }
  function adjust(id, fn) {
    const source = drawers[id]
    drawers[id] = (t, m) => fn(t, m, source)
  }
  function fromBern(t, m) {
    let u = m ? seg(t, 0.9, 4.62) : 0,
      x = 561 - 3537 * u
    station(t, 0)
    train(x, 1 - seg(t, 0.08, 0.93), t)
    clip(x + 114, 187, 146, 114, 9, () => face('kato', x + 187, 251, 137))
    platform(0)
    canopy(0)
    rect(95, 261, 17, 279, deep)
    rect(45, 148, 293, 119, deep, 15, paper, 7)
    label('Bern', 193, 206, 62, paper)
    if (!m || t < 1.55) cap(x + 187, 102, 'Kato', 38)
    if (m && t > 1.6) {
      let a = seg(t, 1.6, 1)
      line(949, 506, 949 - 483 * a, 506, teal, 14)
      path(
        [
          [911 - 483 * a, 506],
          [969 - 483 * a, 465],
          [969 - 483 * a, 547],
        ],
        teal,
      )
    }
    if (!m) clock(1043, 112, 91, 7, t * 4)
  }
  adjust(4, (t, m, base) => {
    base(t, m)
    if (m) {
      group(955, 382, 0.47, () => {
        pearl(0, 0, 293, cream)
        clip(-265, -265, 530, 530, 246, () => posture(6, 0, 558, 1.19, -1))
      })
      for (let j = 0; j < 4; j++) pearl(764 + 20 * j, 143 + 28 * j, 11 - j, teal)
    }
  })
  adjust(21, (t, m, base) => {
    base(t, m)
    if (!m && t > 1.6) ring(965, 323, 142 * seg(t, 1.61, 0.92), 229 * seg(t, 1.61, 0.92), t)
  })
  adjust(32, (t, m, base) => {
    base(t, m)
    if (m) {
      for (let j = 0; j < 7; j++) {
        group(166 + j * 141, 529, seg(t, j * 0.16, 0.42), () =>
          cap(0, 0, ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'][j], 34, j ? '#586e68' : red),
        )
      }
    }
  })
  adjust(33, (t, m, base) => {
    let p = clamp((t - 0.91) / 3.48)
    facade(t, m ? 'Schule' : 'Haus 17', seg(t, 0.18, 0.8))
    if (m) {
      rect(462, 102, 148, 218, teal, 6, paper, 8)
      label('ABC', 536, 161, 49, cream)
      label('2 + 3', 536, 251, 46, cream)
    } else {
      houseWindow(473, 123, 134, 135, t)
      plant(570, 382, 0.53, t)
    }
    stroll(269, 844, t - 0.91, 435 + 105 * p, 0.48 + p * 0.23, 'step', 3.48)
  })
  adjust(31, (t, m, base) => {
    if (m) base(t, m)
    else {
      group(600, 302, 1 + 0.095 * seg(t, 0.2, 3), () => {
        c.translate(-600, -302)
        base(t, m)
      })
      for (let j = 0; j < 3; j++) {
        let u = mod(0.34 * t + j / 3, 1)
        group(576 + 91 * u, 219 - 157 * u, 0.8 + u, () => label('Z', 0, 0, 39, teal), sin(PI * u))
      }
    }
  })
  adjust(41, (t, m, base) => {
    if (!m) {
      base(t, 0)
      return
    }
    pathDay(t)
    bench(271, 492, 1.9)
    pup(620 + 161 * sin(t * 3.1), 521, t, 0.59, 1, true)
    bounce(t, 623, 991)
    cap(398, 277, 'klein', 37)
  })
  adjust(67, (t, m, base) => {
    if (m) return base(t, m)
    group(603, 357, 1 + 0.21 * seg(t, 0.15, 2.67), () => {
      c.translate(-603, -357)
      base(t, m)
    })
  })
  function steamingTea(t, m) {
    kitchen(t)
    wood(396)
    let p = seg(t, 0, 1.91)
    group(630, 452, 1.38, () => cup(0, 0, 0, p, t))
    if (p < 1)
      group(
        0,
        0,
        1,
        () => {
          let y = 144 - 186 * seg(t, 1.39, 0.53)
          arm(-35, 60, 167, y, 56)
          oval(206, y, 81, 68, null, 0, '#204c4e', 26)
          oval(337, y, 149, 111, '#347478')
          grip(130, y, 2.41, 1, false, 1.46)
          oval(337, y - 91, 104, 25, ink)
          pearl(337, y - 119, 21, gold)
          path(
            [
              [427, y - 31],
              [631, y - 71],
              [631, y - 34],
              [431, y + 48],
            ],
            '#347478',
          )
          if (t < 1.65)
            path(
              [
                [621, y - 48],
                [670, y - 6, 657, 409 - 177 * p],
              ],
              null,
              '#b26824',
              18,
            )
        },
        1 - seg(t, 1.66, 0.23),
      )
    if (m && t > 1.41) {
      steam(651, 256, t, 1.7)
      cap(900, 154, 'heiß', 42)
    }
  }
  drawers[84] = steamingTea
  adjust(144, (t, m, base) => {
    room(t)
    wood(427)
    let p = seg(t, 0.21, 1.76)
    tea(1094 - 491 * p, 459, t, 3.14)
    if (m) identify(968, 272, 'warm', t - 1.8)
  })
  adjust(97, (t, m, base) => {
    base(t, m)
    let p = seg(t, 0.1, m ? 8 : 2.5)
    rect(343, 549, 526, 37, cream, 13)
    rect(351, 556, (1 - p) * 509, 23, m ? teal : red, 11)
    if (!m && p === 1) cap(622, 491, 'Zeit vorbei', 34, red)
  })
  adjust(112, (t, m, base) => {
    base(t, m)
    if (!m) group(499, 227, 1 + 1.04 * seg(t, 0.41, 1.7), () => clock(0, 0, 101, 8, 0))
  })
  adjust(140, (t, m, base) => {
    base(t, m)
    if (!m) {
      for (let j of [0, 2])
        group(250 + 344 * j, 289, 1, () => rect(-167, -157, 326, 311, '#fcf4dd', 34), 0.93 * seg(t, 0.1, 1.19))
      ring(598, 287, 161, 159, t)
    }
  })
  adjust(149, (t, m, base) => {
    base(t, m)
    if (!m) {
      let p = seg(t, 1.3, 1.25)
      pane(238 - 122 * p, 128 - 31 * p, 468 + 413 * p, 234 + 206 * p, () => play(120, t, 1))
    }
  })
  adjust(155, (t, m, base) => {
    base(t, m)
    let n = Math.min(4, t | 0)
    if (n) {
      group(595, 397, 1, () => {
        for (let j of [-1, 1])
          path(
            [
              [1, 0],
              [j * 210, -21],
              [j * 212, -209],
              [j * 109, -216, 0, -191],
            ],
            paper,
            '#c5a787',
            5,
          )
        label(['', 'Buch', 'Ball', 'Tee', 'Apfel'][n], -106, -107, 46, teal)
        if (n === 1) book(108, -109, 1)
        if (n === 2) ball(108, -110, 74, t * 4)
        if (n === 3) tea(106, -64, t, 1.16)
        if (n === 4) apple(104, -114, 62, 0)
        if (m) line(-189, -65, -191 + 166 * seg(t, n, 0.62), -65, coral, 8)
      })
    }
  })
  adjust(162, (t, m, base) => {
    if (m) return base(t, m)
    room(t)
    viewPhoto('jonas', 589, 213, 259)
    wood(371)
    let p = seg(t, 0.41, 2.62)
    cup(411 - 630 * p, 483, 0, 1, t)
    cup(810 + 590 * p, 483, 1, 1, t)
    if (p === 1) identify(600, 438, 'nichts', t - 3)
  })
  adjust(164, (t, m, base) => {
    base(t, m)
    if (!m) identify(574, 108, 'Welches?', t - 0.6)
  })
  adjust(176, (t, m, base) => {
    base(t, m)
    if (m) {
      if (t > 1.12) identify(575, 413, ',', t - 1.12)
      if (t > 2.16) identify(849, 416, 'und', t - 2.16)
    }
  })
  adjust(426, (t, m, base) => {
    if (m) return base(t, m)
    council(t, 0)
    if (t > 2.6) group(601, 291, seg(t, 2.6, 1.12), () => newspaper(0, 0, 1.49, -0.15))
  })
  adjust(428, (t, m, base) => {
    base(t, m)
    if (!m && t < 2.47)
      group(
        781,
        254,
        0.66,
        () => {
          transitBus(-336, 0, 0)
          checkMark(12, 182, 191, false)
        },
        1 - seg(t, 1.66, 0.79),
      )
  })
  adjust(431, (t, m, base) => {
    base(t, m)
    if (!m) group(613, 439, seg(t, 0.94, 0.61), () => cap(0, 0, 'Wie viel?', 62, deep))
  })
  adjust(439, (t, m, base) => {
    base(t, m)
    if (!m && t > 0.7) group(829, 86, seg(t, 0.7, 0.4), () => cap(0, 0, 'wahrscheinlich', 39))
  })
  adjust(445, (t, m, base) => {
    base(t, m)
    if (m && t > 2.27) {
      let a = seg(t, 2.27, 1)
      path(
        [
          [669, 342],
          [757, 174, 904, 276],
        ],
        null,
        teal,
        10,
      )
      path(
        [
          [882, 236],
          [919, 288],
          [853, 282],
        ],
        teal,
      )
      group(765, 162, a, () => cap(0, 0, 'ent-', 39))
    }
  })
  adjust(449, (t, m, base) => {
    base(t, m)
    if (!m && t < 3.55) cap(509, 302, 'Warte nicht!', 38)
  })
  adjust(465, (t, m, base) => {
    if (m || t > 2.1) return base(t, m)
    room(t)
    posture(6, 278, 530, 0.67)
    identify(583, 175, 'Fragen?', t)
  })
  adjust(482, (t, m, base) => {
    base(t, m)
    if (m && t > 1.77 && t < 3.22)
      group(
        624,
        537,
        1,
        () => cap(0, 0, 'Prüfung abgeschlossen', 33, teal),
        seg(t, 1.77, 0.29) * (1 - seg(t, 2.87, 0.35)),
      )
  })
  adjust(487, (t, m, base) => {
    base(t, m)
    if (m && t < 2.47) {
      for (let i of [0, 1]) group(297 + i * 826, 464, seg(t, 0.33 + i, 0.39), () => cap(0, 0, ',', 51, coral))
    }
  })
  return (story, t, m) => drawScene(story.id, t, m)
}
