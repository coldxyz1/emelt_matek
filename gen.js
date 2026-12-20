/* Véletlen feladatgenerátorok – minden generátor {q, ans, ordered?, fmt, steps:[[szöveg, pont]]} objektumot ad.
   A számok úgy vannak választva, hogy a végeredmény „szép" legyen, ahogy az érettségin. */
(function () {
  const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const nz = (a, b) => { let v; do { v = R(a, b); } while (v === 0); return v; };
  const hu = (x, d = 2) => {
    if (Number.isInteger(x)) return String(x).replace('-', '−');
    return (+x.toFixed(d)).toString().replace('.', '{,}').replace('-', '−');
  };
  const sgn = (v) => (v < 0 ? '- ' + Math.abs(v) : '+ ' + v);
  const term = (c, x, first) => { // c*x szép kiírása
    if (c === 0) return '';
    const a = Math.abs(c), s = c < 0 ? '-' : (first ? '' : '+');
    const k = a === 1 && x ? '' : a;
    return ` ${s} ${k}${x}`;
  };
  const poly = (cs) => { // [[c,'x^2'],[c,'x'],[c,'']]
    let s = '', first = true;
    for (const [c, x] of cs) { if (c === 0) continue; s += term(c, x, first); first = false; }
    return (s || '0').trim().replace(/^\+ /, '');
  };
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  const frac = (p, q) => { if (q < 0) { p = -p; q = -q; } const g = gcd(p, q) || 1; p /= g; q /= g; return q === 1 ? `${p}` : `${p < 0 ? '-' : ''}\\frac{${Math.abs(p)}}{${q}}`; };
  const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));
  const C = (n, k) => (k < 0 || k > n ? 0 : Math.round(fact(n) / (fact(k) * fact(n - k))));
  const C2 = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return Math.round(r); };
  const deg = (r) => (r * 180) / Math.PI;

  const G = {};

  G.abs = () => {
    const a = nz(-7, 7), b = R(1, 9);
    if (Math.random() < 0.5) {
      return { q: `Oldja meg a valós számok halmazán: $|x ${sgn(-a)}| = ${b}$.`, ans: [a - b, a + b], fmt: 'a megoldásokat pontosvesszővel: x1; x2',
        steps: [[`$|A| = ${b}$ pontosan akkor, ha $A = ${b}$ vagy $A = -${b}$.`, '1 pont'],
          [`$x ${sgn(-a)} = ${b} \\Rightarrow x = ${a + b}$`, '1 pont'], [`$x ${sgn(-a)} = -${b} \\Rightarrow x = ${a - b}$`, '1 pont'],
          [`Ellenőrzés: $|${a + b} ${sgn(-a)}| = ${b}$ ✓, $|${a - b} ${sgn(-a)}| = ${b}$ ✓`, '']] };
    }
    return { q: `Oldja meg: $|x ${sgn(-a)}| < ${b}$. Adja meg a megoldáshalmaz (nyílt intervallum) két végpontját!`, ans: [a - b, a + b], fmt: 'bal végpont; jobb végpont', ordered: true,
      steps: [[`$|A| < ${b} \\iff -${b} < A < ${b}$`, '1 pont'], [`$-${b} < x ${sgn(-a)} < ${b}$`, '1 pont'],
        [`$${a - b} < x < ${a + b}$, azaz $]${a - b}; ${a + b}[$.`, '1 pont']] };
  };

  G.sqrt = () => {
    for (;;) {
      const d = R(-3, 4), r = R(Math.max(d + 1, 1), d + 7), c = (r - d) ** 2 - r;
      const other = 2 * d + 1 - r;
      const valid = [r];
      const okOther = other !== r && other + c >= 0 && other - d >= 0;
      if (okOther) valid.push(other);
      const lhs = `\\sqrt{${poly([[1, 'x'], [c, '']])}}`, rhs = poly([[1, 'x'], [-d, '']]);
      const B = -(2 * d + 1), K = d * d - c;
      return { q: `Oldja meg a valós számok halmazán: $${lhs} = ${rhs}$.`, ans: valid, fmt: 'a megoldás(ok), pontosvesszővel elválasztva',
        steps: [[`Kikötés: $${poly([[1, 'x'], [c, '']])} \\ge 0$ és $${rhs} \\ge 0$, azaz $x \\ge ${Math.max(-c, d)}$.`, '1 pont'],
          [`Négyzetre emelve: $${poly([[1, 'x'], [c, '']])} = (${rhs})^2$.`, '1 pont'],
          [`Rendezve: $${poly([[1, 'x^2'], [B, 'x'], [K, '']])} = 0$, gyökök: $${r}$ és $${other}$.`, '2 pont'],
          [okOther ? `Mindkét gyök megfelel a kikötésnek (ellenőrzés behelyettesítéssel ✓).` : `A(z) $${other}$ nem felel meg a kikötésnek (hamis gyök). Megoldás: $x = ${r}$.`, '2 pont']] };
    }
  };

  G.expo = () => {
    const a = pick([2, 3]);
    let p = R(0, 3), q; do { q = R(0, 3); } while (q === p);
    const neg = Math.random() < 0.35;
    const t1 = a ** p, t2 = neg ? -R(1, 5) : a ** q;
    if (t1 + t2 === 0) return G.expo();
    const s = t1 + t2, m = t1 * t2;
    const ans = neg ? [p] : [p, q];
    return { q: `Oldja meg: $${a * a}^x ${sgn(-s)} \\cdot ${a}^x ${sgn(m)} = 0$.`.replace('+ 0 \\cdot', '+ 0\\cdot'), ans, fmt: 'x értéke(i), pontosvesszővel',
      steps: [[`$${a * a}^x = (${a}^x)^2$; legyen $t = ${a}^x > 0$.`, '1 pont'], [`$t^2 ${sgn(-s)}t ${sgn(m)} = 0 \\Rightarrow t_1 = ${t1},\\ t_2 = ${t2}$.`, '2 pont'],
        [`$${a}^x = ${t1} \\Rightarrow x = ${p}$.`, '1 pont'],
        [neg ? `$${a}^x = ${t2}$ nem lehetséges, mert $${a}^x > 0$.` : `$${a}^x = ${t2} \\Rightarrow x = ${q}$.`, '1 pont']] };
  };

  G.log = () => {
    const a = pick([2, 3]), k = a === 2 ? R(3, 6) : R(2, 3), N = a ** k;
    const divs = []; for (let u = 1; u <= N; u++) if (N % u === 0) divs.push(u);
    const u = pick(divs), v = N / u, r = R(1, 9), b = u - r, c = v - r;
    const other = -(b + c) - r;
    return { q: `Oldja meg: $\\log_{${a}}(${poly([[1, 'x'], [b, '']])}) + \\log_{${a}}(${poly([[1, 'x'], [c, '']])}) = ${k}$.`, ans: [r], fmt: 'x értéke',
      steps: [[`Kikötés: $x > ${Math.max(-b, -c)}$.`, '1 pont'], [`Azonosság: $\\log_{${a}}\\big((${poly([[1, 'x'], [b, '']])})(${poly([[1, 'x'], [c, '']])})\\big) = ${k}$`, '1 pont'],
        [`A logaritmus definíciója szerint a szorzat $${a}^{${k}} = ${N}$: $${poly([[1, 'x^2'], [b + c, 'x'], [b * c - N, '']])} = 0$.`, '2 pont'],
        [`Gyökök: $${r}$ és $${other}$; a(z) $${other}$ nem felel meg a kikötésnek. Megoldás: $x = ${r}$.`, '2 pont']] };
  };

  G.trig = () => {
    const vals = [[0, '0'], [0.5, '\\frac12'], [-0.5, '-\\frac12'], [Math.SQRT1_2, '\\frac{\\sqrt2}{2}'], [-Math.SQRT1_2, '-\\frac{\\sqrt2}{2}'], [Math.sqrt(3) / 2, '\\frac{\\sqrt3}{2}'], [-Math.sqrt(3) / 2, '-\\frac{\\sqrt3}{2}'], [1, '1'], [-1, '-1']];
    const [v, tex] = pick(vals), f = pick(['sin', 'cos']);
    const sols = [];
    for (let d = 0; d < 360; d += 15) { const x = Math[f]((d * Math.PI) / 180); if (Math.abs(x - v) < 1e-9) sols.push(d); }
    const base = Math.round(deg(f === 'sin' ? Math.asin(v) : Math.acos(v)));
    return { q: `Oldja meg a $[0°; 360°[$ intervallumon: $\\${f} x = ${tex}$. (Fokban adja meg!)`, ans: sols, fmt: 'a megoldások fokban, pontosvesszővel',
      steps: [[`$\\arc${f}\\left(${tex}\\right) = ${base}°$.`, '1 pont'],
        [f === 'sin' ? `$\\sin x = \\sin(180° - x)$, ezért a másik alapmegoldás $180° - (${base}°)$; majd $360°$-os periódussal az intervallumba hozzuk.` : `$\\cos x = \\cos(-x)$, ezért a másik alapmegoldás $-(${base}°)$, azaz $360° - ${base}°$.`, '2 pont'],
        [`Megoldások: ${sols.map((s) => `$${s}°$`).join(', ')}.`, '1 pont']] };
  };

  G.viete = () => {
    const r1 = nz(-6, 6), r2 = nz(-6, 6), s = r1 + r2, p = r1 * r2;
    const ask = pick(['sq', 'inv']);
    if (ask === 'inv') {
      return { q: `Az $${poly([[1, 'x^2'], [-s, 'x'], [p, '']])} = 0$ egyenlet gyökei $x_1, x_2$. Az egyenlet megoldása nélkül számítsa ki: $\\dfrac{1}{x_1} + \\dfrac{1}{x_2}$.`, ans: [s / p], fmt: 'szám (tört is lehet, pl. 3/4)',
        steps: [[`Viète: $x_1 + x_2 = ${s}$, $x_1x_2 = ${p}$ (és $D \\ge 0$, valós gyökök vannak).`, '2 pont'], [`$\\dfrac1{x_1} + \\dfrac1{x_2} = \\dfrac{x_1 + x_2}{x_1x_2} = ${frac(s, p)}$.`, '2 pont']] };
    }
    return { q: `Az $${poly([[1, 'x^2'], [-s, 'x'], [p, '']])} = 0$ egyenlet gyökei $x_1, x_2$. Az egyenlet megoldása nélkül számítsa ki: $x_1^2 + x_2^2$.`, ans: [s * s - 2 * p], fmt: 'szám',
      steps: [[`Viète: $x_1 + x_2 = ${s}$, $x_1x_2 = ${p}$.`, '2 pont'], [`$x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2 = ${s * s} ${sgn(-2 * p)} = ${s * s - 2 * p}$.`, '2 pont']] };
  };

  G.ineq = () => {
    let a = R(-6, 5), b; do { b = R(-5, 7); } while (b <= a);
    const lt = Math.random() < 0.5;
    return { q: `Oldja meg: $${poly([[1, 'x^2'], [-(a + b), 'x'], [a * b, '']])} ${lt ? '<' : '>'} 0$. Adja meg a zérushelyeket növekvő sorrendben, és írja le a megoldáshalmazt!`, ans: [a, b], ordered: true, fmt: 'kisebb zérushely; nagyobb zérushely',
      steps: [[`Zérushelyek: $(x ${sgn(-a)})(x ${sgn(-b)}) = 0 \\Rightarrow x = ${a}$, $x = ${b}$.`, '2 pont'], ['A parabola felfelé nyílik (főegyüttható pozitív).', '1 pont'],
        [lt ? `Negatív a zérushelyek között: $${a} < x < ${b}$.` : `Pozitív a zérushelyeken kívül: $x < ${a}$ vagy $x > ${b}$.`, '1 pont']] };
  };

  G.divisors = () => {
    const e = [R(0, 4), R(0, 3), R(0, 2), R(0, 1)];
    if (e.every((x) => x === 0)) e[0] = 3;
    const ps = [2, 3, 5, 7], n = ps.reduce((acc, p, i) => acc * p ** e[i], 1);
    const fx = ps.map((p, i) => (e[i] ? (e[i] > 1 ? `${p}^{${e[i]}}` : `${p}`) : null)).filter(Boolean).join(' \\cdot ');
    const d = e.reduce((acc, x) => acc * (x + 1), 1);
    return { q: `Hány pozitív osztója van a(z) $${n}$ számnak?`, ans: [d], fmt: 'egész szám',
      steps: [[`Prímtényezős felbontás: $${n} = ${fx}$.`, '1 pont'], [`Osztók száma: a kitevőket 1-gyel növelve összeszorozzuk: $${e.filter((x) => x).map((x) => `(${x}+1)`).join('\\cdot')} = ${d}$.`, '2 pont']] };
  };

  G.sieve = () => {
    const both = R(2, 9), a = both + R(3, 12), b = both + R(3, 12), none = R(0, 8), N = a + b - both + none;
    return { q: `Egy ${N} fős csoportban ${a}-an járnak úszni, ${b}-en teniszezni, ${none}-en egyiket sem csinálják. Hányan űzik mindkét sportot?`, ans: [both], fmt: 'fő',
      steps: [[`Legalább az egyiket csinálja: $${N} - ${none} = ${N - none}$.`, '1 pont'], [`$|U \\cup T| = |U| + |T| - |U \\cap T| \\Rightarrow ${N - none} = ${a} + ${b} - |U\\cap T|$.`, '1 pont'], [`$|U \\cap T| = ${both}$ fő.`, '1 pont']] };
  };

  G.cubic = () => {
    let p, q; do { p = R(-4, 3); q = R(-3, 5); } while (q <= p || (p + q) % 2 !== 0);
    const b = (-3 * (p + q)) / 2, c = 3 * p * q, d = R(-9, 9);
    const f = (x) => x ** 3 + b * x * x + c * x + d;
    return { q: `Hol van helyi szélsőértéke az $f(x) = ${poly([[1, 'x^3'], [b, 'x^2'], [c, 'x'], [d, '']])}$ függvénynek? Melyik a maximum, melyik a minimum?`, ans: [p, q], ordered: true, fmt: 'maximumhely; minimumhely',
      steps: [[`$f'(x) = ${poly([[3, 'x^2'], [2 * b, 'x'], [c, '']])} = 3(x ${sgn(-p)})(x ${sgn(-q)})$.`, '2 pont'], [`$f'(x) = 0 \\iff x = ${p}$ vagy $x = ${q}$.`, '1 pont'],
        [`$x < ${p}$: $f' > 0$ (nő); $${p} < x < ${q}$: $f' < 0$ (csökken); $x > ${q}$: $f' > 0$ (nő).`, '2 pont'],
        [`Helyi maximum: $x = ${p}$, $f(${p}) = ${f(p)}$; helyi minimum: $x = ${q}$, $f(${q}) = ${f(q)}$.`, '2 pont']] };
  };

  G.tangent = () => {
    const a = nz(-3, 3), b = R(-6, 6), c = R(-8, 8), x0 = nz(-3, 3);
    const y0 = a * x0 * x0 + b * x0 + c, m = 2 * a * x0 + b, k = y0 - m * x0;
    return { q: `Írja fel az $f(x) = ${poly([[a, 'x^2'], [b, 'x'], [c, '']])}$ grafikonjához az $x_0 = ${x0}$ pontban húzott érintő egyenletét $y = mx + b$ alakban!`, ans: [m, k], ordered: true, fmt: 'm; b',
      steps: [[`Érintési pont: $f(${x0}) = ${y0}$, $P(${x0}; ${y0})$.`, '1 pont'], [`$f'(x) = ${poly([[2 * a, 'x'], [b, '']])}$, $m = f'(${x0}) = ${m}$.`, '1 pont'],
        [`$y - (${y0}) = ${m}(x - (${x0}))$, azaz $y = ${poly([[m, 'x'], [k, '']])}$.`, '1 pont']] };
  };

  G.integral = () => {
    const s = R(2, 6), k = pick([1, 1, 2]);
    // terület: f(x) = -k x^2 + k s x és az x tengely
    const area = (k * s ** 3) / 6;
    return { q: `Mekkora az $f(x) = ${poly([[-k, 'x^2'], [k * s, 'x']])}$ függvény grafikonja és az $x$ tengely által közrezárt terület?`, ans: [area], fmt: 'szám (tizedes tört vagy tört)',
      steps: [[`Zérushelyek: $${-k}x(x - ${s}) = 0 \\Rightarrow x = 0$ vagy $x = ${s}$; köztük $f \\ge 0$.`, '2 pont'],
        [`$T = \\int_0^{${s}} (${poly([[-k, 'x^2'], [k * s, 'x']])})\\,dx = \\left[${frac(-k, 3)}x^3 + ${frac(k * s, 2)}x^2\\right]_0^{${s}}$`, '2 pont'],
        [`$= ${frac(-k * s ** 3, 3)} + ${frac(k * s ** 3, 2)} = ${frac(k * s ** 3, 6)} \\approx ${hu(area)}$ területegység.`, '2 pont']] };
  };

  G.seq = () => {
    if (Math.random() < 0.5) {
      const a1 = R(-10, 10), d = nz(-5, 6), m = R(2, 5), n = m + R(3, 6), k = R(10, 25);
      const am = a1 + (m - 1) * d, an = a1 + (n - 1) * d, ak = a1 + (k - 1) * d, S = ((a1 + ak) * k) / 2;
      return { q: `Egy számtani sorozat ${m}. tagja $${am}$, ${n}. tagja $${an}$. Mennyi az első ${k} tag összege?`, ans: [S], fmt: 'szám',
        steps: [[`$a_{${n}} - a_{${m}} = ${n - m}d \\Rightarrow ${an - am} = ${n - m}d \\Rightarrow d = ${d}$.`, '2 pont'], [`$a_1 = a_{${m}} - ${m - 1}d = ${a1}$.`, '1 pont'],
          [`$a_{${k}} = ${a1} + ${k - 1}\\cdot(${d}) = ${ak}$; $S_{${k}} = \\dfrac{(${a1} + ${ak})\\cdot ${k}}{2} = ${S}$.`, '2 pont']] };
    }
    const a1 = nz(-4, 5), q = pick([2, 3, -2]), n = R(5, 8), a2 = a1 * q, a4 = a1 * q ** 3;
    const S = (a1 * (q ** n - 1)) / (q - 1);
    return { q: `Egy mértani sorozat 2. tagja $${a2}$, 4. tagja $${a4}$, és a kvóciens ${q > 0 ? 'pozitív' : 'negatív'}. Mennyi az első ${n} tag összege?`, ans: [S], fmt: 'szám',
      steps: [[`$q^2 = \\dfrac{a_4}{a_2} = ${q * q}$, és $q ${q > 0 ? '> 0' : '< 0'}$, így $q = ${q}$, $a_1 = ${a1}$.`, '2 pont'],
        [`$S_{${n}} = a_1\\dfrac{q^{${n}} - 1}{q - 1} = ${a1}\\cdot\\dfrac{(${q})^{${n}} - 1}{${q - 1}} = ${S}$.`, '2 pont']] };
  };

  G.interest = () => {
    const P = R(2, 9) * 100000, p = pick([3, 4, 5, 6, 7, 8]), mult = pick([1.3, 1.5, 1.8, 2]);
    const T = P * mult, n = Math.ceil(Math.log(mult) / Math.log(1 + p / 100));
    const nn = Math.log(mult) / Math.log(1 + p / 100);
    return { q: `Egy ${P.toLocaleString('hu-HU')} Ft-os betétre évi ${p}%-os kamatos kamatot fizetnek. Legkevesebb hány év alatt éri el az összeg a ${T.toLocaleString('hu-HU')} Ft-ot?`, ans: [n], fmt: 'év (egész)',
      steps: [[`$${P}\\cdot ${hu(1 + p / 100, 2)}^n \\ge ${T} \\Rightarrow ${hu(1 + p / 100, 2)}^n \\ge ${hu(mult, 1)}$.`, '1 pont'],
        [`Logaritmálva: $n \\ge \\dfrac{\\lg ${hu(mult, 1)}}{\\lg ${hu(1 + p / 100, 2)}} \\approx ${hu(nn, 2)}$.`, '2 pont'], [`Egész évekre felfelé kerekítve: **${n} év**.`, '1 pont']] };
  };

  G.limit = () => {
    const p = R(1, 5), r = R(1, 3), q = R(-5, 6), s = R(1, 6);
    if (q * r - p * s === 0) return G.limit();
    const L = p / r, num = Math.abs(q * r - p * s), eps = 0.01;
    // |a_n - L| = num / (r (r n + s)) < eps
    const X = (num / (r * eps) - s) / r;
    if (Math.abs(X - Math.round(X)) < 1e-6) return G.limit();
    const N = Math.floor(X) + 1;
    return { q: `Legyen $a_n = \\dfrac{${poly([[p, 'n'], [q, '']])}}{${poly([[r, 'n'], [s, '']])}}$. Mi a sorozat határértéke ($A$), és hányadik tagtól kezdve kisebb $|a_n - A|$ a $0{,}01$-nél?`, ans: [L, Math.max(N, 1)], ordered: true, fmt: 'határérték; küszöbindex',
      steps: [[`Számlálót és nevezőt $n$-nel osztva: $A = ${frac(p, r)}$.`, '1 pont'], [`$a_n - A = \\dfrac{${q * r - p * s}}{${r}(${poly([[r, 'n'], [s, '']])})}$.`, '2 pont'],
        [`$\\dfrac{${num}}{${r}(${poly([[r, 'n'], [s, '']])})} < 0{,}01 \\Rightarrow n > ${hu((num / (r * eps) - s) / r, 2)}$, tehát a(z) ${Math.max(N, 1)}. tagtól.`, '2 pont']] };
  };

  G.cosine = () => {
    const a = R(3, 14), b = R(3, 14), g = pick([30, 45, 60, 75, 100, 120, 135, 150, R(35, 140)]);
    const c = Math.sqrt(a * a + b * b - 2 * a * b * Math.cos((g * Math.PI) / 180));
    return { q: `Egy háromszög két oldala $${a}$ cm és $${b}$ cm, az általuk közbezárt szög $${g}°$. Mekkora a harmadik oldal? (2 tizedesjegyre)`, ans: [+c.toFixed(2)], tol: 0.011, fmt: 'cm, két tizedesjegyre',
      steps: [['Két oldal és a közbezárt szög adott → koszinusztétel.', '1 pont'], [`$c^2 = ${a}^2 + ${b}^2 - 2\\cdot ${a}\\cdot ${b}\\cdot\\cos ${g}° \\approx ${hu(c * c, 2)}$`, '2 pont'], [`$c \\approx ${hu(c, 2)}$ cm.`, '1 pont']] };
  };

  G.line = () => {
    const x1 = R(-5, 5), y1 = R(-5, 5), m = nz(-4, 4), k = nz(1, 3) * pick([1, -1]);
    const x2 = x1 + k, y2 = y1 + m * k, b = y1 - m * x1;
    return { q: `Írja fel az $A(${x1}; ${y1})$ és $B(${x2}; ${y2})$ pontokon átmenő egyenes egyenletét $y = mx + b$ alakban!`, ans: [m, b], ordered: true, fmt: 'm; b',
      steps: [[`Irányvektor: $\\vec{AB} = (${x2 - x1}; ${y2 - y1})$, meredekség $m = \\dfrac{${y2 - y1}}{${x2 - x1}} = ${m}$.`, '2 pont'], [`$y - (${y1}) = ${m}(x - (${x1}))$`, '1 pont'], [`$y = ${poly([[m, 'x'], [b, '']])}$.`, '1 pont']] };
  };

  G.circle = () => {
    const u = R(-6, 6), v = R(-6, 6), r = R(1, 9), D = -2 * u, E = -2 * v, F = u * u + v * v - r * r;
    const sq = (w, c) => (c ? `(${w} ${sgn(-c)})^2` : `${w}^2`);
    return { q: `Adja meg az $${poly([[1, 'x^2'], [1, 'y^2'], [D, 'x'], [E, 'y'], [F, '']])} = 0$ kör középpontját és sugarát!`, ans: [u, v, r], ordered: true, fmt: 'u; v; r  (K(u;v), sugár r)',
      steps: [[`Teljes négyzetté alakítás: $${sq('x', u)} - ${u * u} + ${sq('y', v)} - ${v * v} ${F ? sgn(F) : ''} = 0$.`, '2 pont'], [`$${sq('x', u)} + ${sq('y', v)} = ${r * r}$.`, '1 pont'], [`$K(${u}; ${v})$, $r = ${r}$.`, '1 pont']] };
  };

  G.vector = () => {
    let a1, a2, b1, b2;
    do { a1 = R(-6, 6); a2 = R(-6, 6); b1 = R(-6, 6); b2 = R(-6, 6); } while (!(a1 || a2) || !(b1 || b2));
    const dot = a1 * b1 + a2 * b2, la = Math.hypot(a1, a2), lb = Math.hypot(b1, b2);
    const ang = deg(Math.acos(Math.max(-1, Math.min(1, dot / (la * lb)))));
    return { q: `Mekkora szöget zár be az $\\mathbf a(${a1}; ${a2})$ és a $\\mathbf b(${b1}; ${b2})$ vektor? (fokban, 2 tizedesjegyre)`, ans: [+ang.toFixed(2)], tol: 0.011, fmt: 'fok',
      steps: [[`$\\mathbf a\\cdot\\mathbf b = ${a1}\\cdot${b1} + ${a2}\\cdot${b2} = ${dot}$`, '1 pont'], [`$|\\mathbf a| = \\sqrt{${a1 * a1 + a2 * a2}} \\approx ${hu(la, 3)}$, $|\\mathbf b| = \\sqrt{${b1 * b1 + b2 * b2}} \\approx ${hu(lb, 3)}$`, '1 pont'],
        [`$\\cos\\varphi = \\dfrac{${dot}}{|\\mathbf a||\\mathbf b|} \\approx ${hu(dot / (la * lb), 4)} \\Rightarrow \\varphi \\approx ${hu(ang, 2)}°$`, '1 pont']] };
  };

  G.solid = () => {
    const t = pick(['kup', 'gula', 'gomb']);
    if (t === 'kup') {
      const r = R(2, 9), m = R(3, 12), a = Math.hypot(r, m), V = (r * r * Math.PI * m) / 3, A = r * r * Math.PI + r * Math.PI * a;
      return { q: `Egy egyenes körkúp alapkörének sugara $${r}$ cm, magassága $${m}$ cm. Mekkora a felszíne? (2 tizedesjegyre)`, ans: [+A.toFixed(2)], tol: 0.02, fmt: 'cm²',
        steps: [[`Alkotó (Pitagorasz): $a = \\sqrt{${r}^2 + ${m}^2} \\approx ${hu(a, 3)}$ cm.`, '2 pont'], [`$A = r^2\\pi + r\\pi a = ${r * r}\\pi + ${r}\\pi\\cdot ${hu(a, 3)}$`, '1 pont'], [`$A \\approx ${hu(A, 2)}$ cm² (térfogata $\\approx ${hu(V, 2)}$ cm³).`, '1 pont']] };
    }
    if (t === 'gula') {
      const a = R(2, 10), e = Math.ceil((a * Math.SQRT2) / 2) + R(1, 6), h = Math.sqrt(e * e - (a * a) / 2), V = (a * a * h) / 3;
      return { q: `Egy négyzet alapú szabályos gúla alapéle $${a}$ cm, oldaléle $${e}$ cm. Mekkora a térfogata? (2 tizedesjegyre)`, ans: [+V.toFixed(2)], tol: 0.02, fmt: 'cm³',
        steps: [[`Az alaplap átlójának fele: $\\dfrac{${a}\\sqrt2}{2} \\approx ${hu((a * Math.SQRT2) / 2, 3)}$ cm.`, '1 pont'], [`Magasság: $m = \\sqrt{${e}^2 - \\frac{${a * a}}{2}} \\approx ${hu(h, 3)}$ cm.`, '2 pont'], [`$V = \\dfrac{${a * a}\\cdot m}{3} \\approx ${hu(V, 2)}$ cm³.`, '1 pont']] };
    }
    const A = R(50, 900), r = Math.sqrt(A / (4 * Math.PI)), V = (4 * r ** 3 * Math.PI) / 3;
    return { q: `Egy gömb felszíne $${A}$ cm². Mekkora a térfogata? (2 tizedesjegyre)`, ans: [+V.toFixed(2)], tol: 0.05, fmt: 'cm³',
      steps: [[`$4r^2\\pi = ${A} \\Rightarrow r = \\sqrt{\\dfrac{${A}}{4\\pi}} \\approx ${hu(r, 4)}$ cm.`, '2 pont'], [`$V = \\dfrac{4r^3\\pi}{3} \\approx ${hu(V, 2)}$ cm³.`, '1 pont']] };
  };

  G.combi = () => {
    const t = pick(['biz', 'tisztseg', 'pin', 'blokk']);
    if (t === 'biz') { const n = R(8, 16), k = R(2, 5); return { q: `Egy ${n} fős osztályból ${k} fős bizottságot választunk. Hányféleképpen tehetjük meg?`, ans: [C2(n, k)], fmt: 'egész szám', steps: [['A sorrend nem számít, ismétlés nincs → kombináció.', '1 pont'], [`$\\binom{${n}}{${k}} = ${C2(n, k)}$`, '1 pont']] }; }
    if (t === 'tisztseg') { const n = R(8, 20), k = R(2, 4); const v = fact(n) / fact(n - k); return { q: `Egy ${n} tagú klubban ${k} különböző tisztséget (pl. elnök, titkár…) osztanak ki, egy ember legfeljebb egyet kaphat. Hányféleképpen?`, ans: [v], fmt: 'egész szám', steps: [['A sorrend számít (különböző tisztségek), ismétlés nincs → ismétlés nélküli variáció.', '1 pont'], [`$${Array.from({ length: k }, (_, i) => n - i).join('\\cdot')} = ${v}$`, '1 pont']] }; }
    if (t === 'pin') { const k = R(3, 6); const tot = 10 ** k, dist = fact(10) / fact(10 - k); return { q: `Hány olyan ${k} jegyű PIN-kód van (0 is lehet az első jegy), amelyben van legalább két azonos számjegy?`, ans: [tot - dist], fmt: 'egész szám', steps: [[`Összes kód: $10^{${k}} = ${tot}$.`, '1 pont'], [`Csupa különböző jegy: $${Array.from({ length: k }, (_, i) => 10 - i).join('\\cdot')} = ${dist}$.`, '1 pont'], [`Komplementer: $${tot} - ${dist} = ${tot - dist}$.`, '1 pont']] }; }
    const n = R(5, 9); const v = 2 * fact(n - 1);
    return { q: `${n} ember áll sorba. Hányféleképpen tehetik meg, ha Anna és Bence egymás mellett áll?`, ans: [v], fmt: 'egész szám', steps: [['Annát és Bencét egy „blokknak" tekintjük.', '1 pont'], [`A blokk és a többi ${n - 2} ember: $${n - 1}!$ sorrend.`, '1 pont'], [`A blokkon belül 2 sorrend: $2\\cdot ${n - 1}! = ${v}$.`, '1 pont']] };
  };

  G.graph = () => {
    const t = pick(['teljes', 'atlo', 'fok']);
    if (t === 'teljes') { const n = R(5, 20); return { q: `Egy ${n} fős társaságban mindenki mindenkivel egyszer kezet fog. Hány kézfogás történik?`, ans: [(n * (n - 1)) / 2], fmt: 'egész szám', steps: [[`Teljes gráf $${n}$ csúccsal.`, '1 pont'], [`$\\binom{${n}}{2} = \\dfrac{${n}\\cdot ${n - 1}}{2} = ${(n * (n - 1)) / 2}$`, '1 pont']] }; }
    if (t === 'atlo') { const n = R(5, 24); return { q: `Hány átlója van egy konvex ${n}-szögnek?`, ans: [(n * (n - 3)) / 2], fmt: 'egész szám', steps: [[`Minden csúcsból $${n} - 3$ átló indul.`, '1 pont'], [`$\\dfrac{${n}\\cdot ${n - 3}}{2} = ${(n * (n - 3)) / 2}$ (minden átlót kétszer számoltunk).`, '1 pont']] }; }
    const n = R(6, 10), degs = new Array(n).fill(0); let s = 0;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (Math.random() < 0.45) { degs[i]++; degs[j]++; s += 2; }
    if (!s) { degs[0] = 1; degs[1] = 1; s = 2; }
    return { q: `Egy ${n} csúcsú gráf fokszámai: $${degs.join(', ')}$. Hány éle van?`, ans: [s / 2], fmt: 'egész szám', steps: [[`Fokszámok összege: $${s}$.`, '1 pont'], [`Az élek száma a fokszámösszeg fele: $${s / 2}$.`, '1 pont']] };
  };

  G.prob = () => {
    if (Math.random() < 0.5) {
      const s = R(2, 12), k = 6 - Math.abs(7 - s);
      return { q: `Két szabályos dobókockával dobunk. Mekkora valószínűséggel lesz a dobott számok összege ${s}? (4 tizedesjegyre)`, ans: [+(k / 36).toFixed(4)], tol: 0.0006, fmt: 'valószínűség (pl. 0,1389 vagy 5/36)',
        steps: [['Összes eset (megkülönböztetett kockák): $36$.', '1 pont'], [`Kedvező esetek száma: $${k}$.`, '1 pont'], [`$P = ${frac(k, 36)} \\approx ${hu(k / 36, 4)}$`, '1 pont']] };
    }
    const n = R(2, 8), P = 1 - (5 / 6) ** n;
    return { q: `Egy szabályos kockával ${n}-szor dobunk. Mekkora a valószínűsége, hogy legalább egyszer hatost dobunk? (4 tizedesjegyre)`, ans: [+P.toFixed(4)], tol: 0.0006, fmt: 'valószínűség',
      steps: [['„Legalább egyszer" → komplementer: egyszer sem hatos.', '1 pont'], [`$P(\\text{egyszer sem}) = \\left(\\frac56\\right)^{${n}}$`, '1 pont'], [`$P = 1 - \\left(\\frac56\\right)^{${n}} \\approx ${hu(P, 4)}$`, '1 pont']] };
  };

  G.binom = () => {
    const n = R(4, 12), p = pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6]), k = R(0, Math.min(n, 5));
    const P = C(n, k) * p ** k * (1 - p) ** (n - k);
    return { q: `Egy kísérletben a siker valószínűsége $${hu(p, 2)}$. A kísérletet egymástól függetlenül ${n}-szer végezzük el. Mekkora valószínűséggel lesz pontosan ${k} sikeres? (4 tizedesjegyre)`, ans: [+P.toFixed(4)], tol: 0.0006, fmt: 'valószínűség',
      steps: [[`Binomiális eloszlás: $n = ${n}$, $p = ${hu(p, 2)}$.`, '1 pont'], [`$P(X = ${k}) = \\binom{${n}}{${k}}\\cdot ${hu(p, 2)}^{${k}}\\cdot ${hu(1 - p, 2)}^{${n - k}}$`, '2 pont'], [`$= ${C(n, k)}\\cdot\\ldots \\approx ${hu(P, 4)}$`, '1 pont']] };
  };

  G.hyper = () => {
    const N = R(10, 20), K = R(3, Math.floor(N / 2)), n = R(3, Math.min(6, N - 2)), k = R(0, Math.min(K, n));
    const P = (C2(K, k) * C2(N - K, n - k)) / C2(N, n);
    return { q: `Egy dobozban ${N} termék van, ebből ${K} hibás. Visszatevés nélkül kiveszünk ${n}-et. Mekkora a valószínűsége, hogy pontosan ${k} hibás lesz köztük? (4 tizedesjegyre)`, ans: [+P.toFixed(4)], tol: 0.0006, fmt: 'valószínűség',
      steps: [[`Összes eset: $\\binom{${N}}{${n}} = ${C2(N, n)}$.`, '1 pont'], [`Kedvező: $\\binom{${K}}{${k}}\\binom{${N - K}}{${n - k}} = ${C2(K, k)}\\cdot ${C2(N - K, n - k)} = ${C2(K, k) * C2(N - K, n - k)}$.`, '2 pont'], [`$P \\approx ${hu(P, 4)}$`, '1 pont']] };
  };

  G.stats = () => {
    const n = pick([5, 6, 7, 8]), xs = Array.from({ length: n }, () => R(1, 12)).sort((a, b) => a - b);
    const mean = xs.reduce((a, b) => a + b, 0) / n;
    const med = n % 2 ? xs[(n - 1) / 2] : (xs[n / 2 - 1] + xs[n / 2]) / 2;
    const sd = Math.sqrt(xs.reduce((a, x) => a + (x - mean) ** 2, 0) / n);
    const shuffled = xs.slice().sort(() => Math.random() - 0.5);
    return { q: `Adatok: $${shuffled.join(';\\ ')}$. Adja meg az átlagot, a mediánt és a szórást! (2 tizedesjegyre)`, ans: [+mean.toFixed(2), med, +sd.toFixed(2)], ordered: true, tol: 0.011, fmt: 'átlag; medián; szórás',
      steps: [[`Rendezve: $${xs.join(';\\ ')}$.`, '1 pont'], [`Átlag: $\\dfrac{${xs.reduce((a, b) => a + b, 0)}}{${n}} \\approx ${hu(mean, 2)}$.`, '1 pont'], [`Medián: $${hu(med, 2)}$.`, '1 pont'],
        [`Szórás: $\\sqrt{\\dfrac{\\sum (x_i - \\bar x)^2}{${n}}} \\approx ${hu(sd, 2)}$.`, '2 pont']] };
  };

  // Válasz ellenőrzése: számok (tizedesvessző, tört, gyök nélkül) halmazként vagy sorrendben
  function parseNums(s) {
    s = s.replace(/−/g, '-').replace(/\s+/g, ' ').trim();
    const parts = s.split(/;|\bvagy\b|\bés\b|\|/i).map((p) => p.trim()).filter(Boolean);
    const out = [];
    for (let p of parts) {
      p = p.replace(/^[a-zA-Z]\s*[_\d]*\s*=\s*/, '').replace(/[°%]|cm³|cm²|cm|fő|év|ft/gi, '').trim();
      p = p.replace(/(\d),(\d)/g, '$1.$2');
      const m = p.match(/^(-?\d+(?:\.\d+)?)\s*\/\s*(-?\d+(?:\.\d+)?)$/);
      if (m) { out.push(+m[1] / +m[2]); continue; }
      const v = parseFloat(p);
      if (!isNaN(v) && /^-?\d/.test(p)) out.push(v);
      else return null;
    }
    return out;
  }
  function check(task, input) {
    const got = parseNums(input);
    if (!got || !got.length) return { ok: false, msg: 'Nem értem a választ. Számokat írj, pontosvesszővel elválasztva (tizedesvessző és tört is jó).' };
    const want = task.ans.slice();
    if (got.length !== want.length) return { ok: false, msg: `${want.length} értéket vártam, ${got.length}-t kaptam.` };
    const tol = task.tol || 0.005;
    const eq = (a, b) => Math.abs(a - b) <= Math.max(tol, Math.abs(b) * 1e-6);
    if (task.ordered) return { ok: got.every((g, i) => eq(g, want[i])) };
    const used = new Array(want.length).fill(false);
    const ok = got.every((g) => { const i = want.findIndex((w, j) => !used[j] && eq(g, w)); if (i < 0) return false; used[i] = true; return true; });
    return { ok };
  }

  window.GEN = G;
  window.GENCHECK = check;
})();
