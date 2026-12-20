=== TYPE fuggvenyvizsgalat
title: Függvényvizsgálat deriválttal
topic: analizis
gen: cubic
--- mikor
„Vizsgálja meg az $f(x) = \ldots$ függvényt monotonitás és szélsőérték szempontjából", „Hol konvex?", „Ábrázolja". Szinte minden emelt feladatsorban.
--- modszer
1. Értelmezési tartomány.
2. Zérushelyek (ha kérik / ábrázoláshoz kell).
3. $f'(x)$ kiszámítása, $f'(x) = 0$ megoldása (stacionárius pontok).
4. **Táblázat**: intervallumonként $f'$ előjele → monoton nő ($f' > 0$) / csökken ($f' < 0$); előjelváltás helye: szélsőérték (+→−: maximum, −→+: minimum).
5. $f''(x)$: $f'' > 0$ konvex, $f'' < 0$ konkáv, előjelváltás: inflexiós pont.
6. Szélsőértékek helye **és** értéke ($f(x_0)$ kiszámítása). Határértékek a végtelenben (ha kell).
--- pelda
Q: Vizsgálja meg az $f(x) = x^3 - 3x^2 - 9x + 5$ ($x \in \mathbb{R}$) függvényt monotonitás, szélsőérték és konvexitás szempontjából!
S: $f'(x) = 3x^2 - 6x - 9 = 3(x^2 - 2x - 3) = 3(x-3)(x+1)$. ‖ 1 pont
S: $f'(x) = 0 \iff x = -1$ vagy $x = 3$. ‖ 1 pont
S: Táblázat: $x < -1$: $f' > 0$, $f$ szigorúan nő; $-1 < x < 3$: $f' < 0$, szigorúan csökken; $x > 3$: $f' > 0$, szigorúan nő. ‖ 2 pont
S: Helyi maximum: $x = -1$, értéke $f(-1) = -1 - 3 + 9 + 5 = 10$. Helyi minimum: $x = 3$, értéke $f(3) = 27 - 27 - 27 + 5 = -22$. ‖ 2 pont
S: $f''(x) = 6x - 6$; $x < 1$: konkáv, $x > 1$: konvex, $x = 1$ inflexiós pont ($f(1) = -6$). ‖ 2 pont
--- hibak
- Csak az $f'(x) = 0$ helyet adod meg, az előjelváltást nem vizsgálod (pl. $x^3$-nál $f'(0)=0$, de nincs szélsőérték).
- A szélsőérték **értékét** nem számolod ki.
- „Helyi" és „abszolút" szélsőérték összekeverése zárt intervallumon (ott a végpontokat is meg kell nézni!).
--- gyak
Q: Hol szigorúan monoton csökkenő az $f(x) = x \cdot e^{-x}$ függvény?
A: $x > 1$
S: Szorzat deriválása: $f'(x) = e^{-x} + x\cdot(-e^{-x}) = e^{-x}(1 - x)$.
S: $e^{-x} > 0$ mindig, így $f'(x) < 0 \iff x > 1$. Tehát $]1; \infty[$-en szigorúan csökken.
Q: Határozza meg az $f(x) = x^3 - 12x$ függvény legnagyobb és legkisebb értékét a $[-3; 5]$ intervallumon!
A: max 65, min −16
S: $f'(x) = 3x^2 - 12 = 0 \Rightarrow x = \pm 2$ (mindkettő az intervallumban).
S: Értékek: $f(-3) = 9$, $f(-2) = 16$, $f(2) = -16$, $f(5) = 65$.
S: Abszolút maximum: 65 ($x=5$, végpont!), abszolút minimum: $-16$ ($x=2$).

=== TYPE optimalizalas
title: Szélsőérték-feladatok a gyakorlatból (optimalizálás)
topic: analizis
--- mikor
„Mekkora legyen a doboz magassága, hogy a térfogata maximális legyen?", „Melyik az a henger, amelynek adott térfogat mellett a legkisebb a felszíne?" Tipikus II. részes 16 pontos feladat.
--- modszer
1. Változó bevezetése + **értelmezési tartomány** (pl. $0 < x < 10$).
2. A célfüggvény felírása **egy** változóval (a feltételből fejezd ki a többit).
3. Deriválás, $f'(x) = 0$.
4. **Igazold**, hogy szélsőérték (előjelváltás vagy $f''$), és hogy maximum/minimum.
5. Számold ki a kért mennyiséget, mértékegységgel, szöveges válasszal.
--- pelda
Q: Egy $24 \text{ cm} \times 24 \text{ cm}$-es kartonlap sarkaiból egybevágó négyzeteket vágunk ki, majd a széleket felhajtva fedél nélküli dobozt készítünk. Mekkora legyen a kivágott négyzet oldala, hogy a doboz térfogata maximális legyen?
S: Legyen a kivágott négyzet oldala $x$ cm, ahol $0 < x < 12$. A doboz alapja $(24-2x)$ cm oldalú négyzet, magassága $x$. ‖ 2 pont
S: $V(x) = x(24 - 2x)^2 = 4x^3 - 96x^2 + 576x$. ‖ 2 pont
S: $V'(x) = 12x^2 - 192x + 576 = 12(x^2 - 16x + 48) = 12(x-4)(x-12)$. ‖ 2 pont
S: A $]0;12[$ intervallumon $V'(x) = 0 \iff x = 4$. ‖ 1 pont
S: $0 < x < 4$: $V' > 0$ (nő); $4 < x < 12$: $V' < 0$ (csökken) → $x = 4$-ben maximum van. ‖ 2 pont
S: $V(4) = 4 \cdot 16^2 = 1024$ cm³. **A kivágott négyzet oldala 4 cm legyen, ekkor a térfogat 1024 cm³.** ‖ 1 pont
--- hibak
- Az értelmezési tartomány hiánya, ezért a „rossz" gyököt ($x = 12$) is elfogadod.
- Nem igazolod, hogy a stacionárius pont valóban maximum.
- A célfüggvény két változóval marad.
--- gyak
Q: Egy henger alakú, felül zárt konzervdoboz térfogata $1$ liter ($1000$ cm³). Mekkora alapkör-sugár esetén minimális az anyagszükséglet (a felszín)?
A: $r \approx 5{,}42$ cm
S: $V = r^2\pi m = 1000 \Rightarrow m = \dfrac{1000}{r^2\pi}$, $r > 0$.
S: $A(r) = 2r^2\pi + 2r\pi m = 2r^2\pi + \dfrac{2000}{r}$.
S: $A'(r) = 4r\pi - \dfrac{2000}{r^2} = 0 \Rightarrow r^3 = \dfrac{500}{\pi} \Rightarrow r = \sqrt[3]{500/\pi} \approx 5{,}42$ cm.
S: $A''(r) = 4\pi + \frac{4000}{r^3} > 0$, tehát minimum. Ekkor $m = 2r \approx 10{,}84$ cm.

=== TYPE erinto
title: Érintő egyenlete
topic: analizis
gen: tangent
--- mikor
„Írja fel az $f$ függvény grafikonjának $x_0$ abszcisszájú pontjához húzott érintőjének egyenletét", vagy „adott meredekségű érintő".
--- modszer
1. Érintési pont: $P(x_0; f(x_0))$.
2. Meredekség: $m = f'(x_0)$ (a derivált geometriai jelentése).
3. Egyenlet: $y - f(x_0) = f'(x_0)(x - x_0)$.
4. Adott meredekségnél: oldd meg az $f'(x) = m$ egyenletet. Párhuzamos egyenesnek ugyanaz a meredeksége; merőlegesnél $m_1 m_2 = -1$.
--- pelda
Q: Írja fel az $f(x) = x^2 - 4x + 1$ függvény grafikonjához az $x_0 = 3$ pontban húzott érintő egyenletét!
S: $f(3) = 9 - 12 + 1 = -2$, az érintési pont $P(3; -2)$. ‖ 1 pont
S: $f'(x) = 2x - 4$, így $m = f'(3) = 2$. ‖ 1 pont
S: $y - (-2) = 2(x - 3) \Rightarrow$ **$y = 2x - 8$**. ‖ 1 pont
--- gyak
Q: Az $f(x) = x^3$ grafikonjának mely pontjaiban párhuzamos az érintő az $y = 12x$ egyenessel?
A: $(2;8)$ és $(-2;-8)$
S: $f'(x) = 3x^2 = 12 \Rightarrow x = \pm 2$.
S: Pontok: $(2; 8)$ és $(-2; -8)$.

=== TYPE integral
title: Határozott integrál, területszámítás
topic: analizis
gen: integral
--- mikor
„Mekkora a görbe és az $x$ tengely által közrezárt terület?", „Számítsa ki a két görbe közötti területet".
--- modszer
1. Határok: metszéspontok ($f(x) = 0$ vagy $f(x) = g(x)$).
2. Primitív függvény: $\int x^n\,dx = \frac{x^{n+1}}{n+1} + C$ ($n \ne -1$), $\int \frac1x dx = \ln|x| + C$, $\int e^x dx = e^x + C$, $\int \sin x\,dx = -\cos x + C$, $\int \cos x\,dx = \sin x + C$.
3. Newton–Leibniz: $\int_a^b f(x)\,dx = F(b) - F(a)$.
4. **Ha a függvény az $x$-tengely alatt van, az integrál negatív** – a terület az abszolútértéke. Előjelváltásnál bontsd részekre!
5. Két görbe között: $T = \int_a^b \big(f(x) - g(x)\big)dx$, ahol $f \ge g$ az $[a;b]$-n.
--- pelda
Q: Mekkora az $f(x) = -x^2 + 4x$ és a $g(x) = x$ függvények grafikonja által közrezárt terület?
S: Metszéspontok: $-x^2 + 4x = x \Rightarrow x^2 - 3x = 0 \Rightarrow x = 0$ vagy $x = 3$. ‖ 2 pont
S: A $[0;3]$-on $f(x) \ge g(x)$ (pl. $x = 1$: $3 \ge 1$). ‖ 1 pont
S: $T = \int_0^3 (-x^2 + 3x)\,dx = \left[-\dfrac{x^3}{3} + \dfrac{3x^2}{2}\right]_0^3$. ‖ 2 pont
S: $= -9 + \dfrac{27}{2} - 0 = 4{,}5$. **A terület 4,5 területegység.** ‖ 1 pont
--- hibak
- Előjelváltó függvénynél egyben integrálsz, így a részek kioltják egymást.
- $\int_a^b$ helyett $F(a) - F(b)$-t számolsz.
- A „melyik van felül" vizsgálat hiánya.
--- gyak
Q: Számítsa ki: $\int_1^e \dfrac{2}{x}\,dx$.
A: 2
S: $\left[2\ln x\right]_1^e = 2\ln e - 2\ln 1 = 2 - 0 = 2$.
Q: Mekkora az $f(x) = x^2 - 4$ grafikonja és az $x$-tengely által közrezárt terület?
A: $\frac{32}{3}$
S: Zérushelyek: $x = \pm 2$; a $[-2;2]$-n $f \le 0$.
S: $\int_{-2}^2 (x^2 - 4)\,dx = \left[\frac{x^3}{3} - 4x\right]_{-2}^2 = \left(\frac83 - 8\right) - \left(-\frac83 + 8\right) = -\frac{32}{3}$.
S: A terület az abszolútérték: $\frac{32}{3} \approx 10{,}67$.

=== TYPE sorozatok
title: Számtani és mértani sorozatok (vegyes feladatok)
topic: analizis
gen: seq
--- mikor
„Egy számtani sorozat 3. tagja …, összege …", „Három szám számtani sorozatot alkot, ha …, mértani sorozatot alkot". Gyakran a kettő kombinációja.
--- modszer
1. Számtani: $a_n = a_1 + (n-1)d$, $\ S_n = \dfrac{a_1 + a_n}{2}\cdot n = \dfrac{2a_1 + (n-1)d}{2}\cdot n$.
2. Mértani: $a_n = a_1 q^{n-1}$, $\ S_n = a_1\dfrac{q^n - 1}{q - 1}$ ($q \ne 1$); $q = 1$ esetén $S_n = na_1$.
3. Három szám: számtani, ha $2b = a + c$; mértani, ha $b^2 = ac$.
4. Írd fel az adatokat $a_1$ és $d$ (vagy $q$) segítségével → egyenletrendszer.
5. Végtelen mértani sor: $|q| < 1$ esetén $S = \dfrac{a_1}{1-q}$.
--- pelda
Q: Egy számtani sorozat első három tagjának összege 15. Ha az első taghoz 1-et, a másodikhoz 4-et, a harmadikhoz 19-et adunk, egy mértani sorozat egymást követő tagjait kapjuk. Határozza meg a számtani sorozatot!
S: A tagok: $5 - d$, $5$, $5 + d$ (összegük $15$, így a középső tag $5$). ‖ 2 pont
S: Az új tagok: $6 - d$, $9$, $24 + d$. Mértani sorozat: $9^2 = (6-d)(24+d)$. ‖ 2 pont
S: $81 = 144 - 18d - d^2 \Rightarrow d^2 + 18d - 63 = 0 \Rightarrow d = 3$ vagy $d = -21$. ‖ 2 pont
S: $d = 3$: sorozat $2, 5, 8, \ldots$ (mértani: $3, 9, 27$, $q = 3$ ✓). $d = -21$: $26, 5, -16, \ldots$ (mértani: $27, 9, 3$, $q = \frac13$ ✓). ‖ 2 pont
S: **Két megoldás: $a_1 = 2, d = 3$, illetve $a_1 = 26, d = -21$.** ‖ 1 pont
--- hibak
- A szimmetrikus felírás ($a - d, a, a + d$) kihagyása → bonyolult rendszer.
- Csak az egyik megoldást adod meg.
- $S_n$ képletben $q^n$ helyett $q^{n-1}$.
--- gyak
Q: Egy mértani sorozat második tagja 6, ötödik tagja 162. Mennyi az első 6 tag összege?
A: 728
S: $a_5 = a_2 q^3 \Rightarrow 162 = 6q^3 \Rightarrow q^3 = 27 \Rightarrow q = 3$, $a_1 = 2$.
S: $S_6 = 2\cdot\dfrac{3^6 - 1}{3 - 1} = 3^6 - 1 = 728$.

=== TYPE kamat
title: Kamatos kamat, exponenciális növekedés és csökkenés
topic: analizis
gen: interest
--- mikor
Betét, hitel, népességnövekedés, radioaktív bomlás, értékcsökkenés – „hány év múlva éri el…".
--- modszer
1. Kamatos kamat: $t_n = t_0\left(1 + \frac{p}{100}\right)^n$; csökkenés: $t_0\left(1 - \frac{p}{100}\right)^n$.
2. „Hány év múlva" → logaritmus: $n = \dfrac{\lg(t_n / t_0)}{\lg(1 + p/100)}$, majd **egészre kerekítés a szöveg szerint** (felfelé!).
3. Felezési idő: $m(t) = m_0 \cdot 2^{-t/T}$.
4. Gyűjtőjáradék (évente $a$ befizetés, év elején): $S = a q \dfrac{q^n - 1}{q - 1}$, ahol $q = 1 + \frac{p}{100}$.
5. Törlesztőrészlet ($H$ hitel, $n$ részlet, időszak végén fizetve): $t = H\dfrac{q^n(q - 1)}{q^n - 1}$. Levezetés: a hitel felkamatozott értéke $Hq^n$ egyenlő a részletek felkamatozott értékeinek összegével (mértani sor).
6. Exponenciális folyamat általában: $f(t) = a\cdot b^t$; ha két adat ismert, a hányadosukból $b$, majd $a$ meghatározható.
--- pelda
Q: Egy betétre évi 4%-os kamatot fizetnek. Hány év alatt nő az 500 000 Ft-os betét legalább 700 000 Ft-ra?
S: $500\,000 \cdot 1{,}04^n \ge 700\,000 \Rightarrow 1{,}04^n \ge 1{,}4$. ‖ 1 pont
S: Mindkét oldal pozitív, a 10-es alapú logaritmus szigorúan nő: $n \lg 1{,}04 \ge \lg 1{,}4$. ‖ 1 pont
S: $n \ge \dfrac{\lg 1{,}4}{\lg 1{,}04} \approx \dfrac{0{,}1461}{0{,}01703} \approx 8{,}58$. ‖ 1 pont
S: **9 év múlva** lesz először legalább 700 000 Ft (8 év után még csak $\approx 684\,284$ Ft). ‖ 1 pont
--- gyak
Q: 2 000 000 Ft hitelt veszünk fel évi 6%-os kamatra, amelyet 5 egyenlő, év végén fizetett részletben törlesztünk. Mekkora egy részlet?
A: $\approx 474\,793$ Ft
S: $q = 1{,}06$, $n = 5$: $t = H\dfrac{q^n(q-1)}{q^n - 1}$.
S: $1{,}06^5 \approx 1{,}338226$; $t = 2\,000\,000\cdot\dfrac{1{,}338226\cdot 0{,}06}{0{,}338226} \approx 474\,793$ Ft.
Q: Egy radioaktív izotóp felezési ideje 8 nap. Hány nap alatt csökken a mennyisége az eredeti 10%-ára?
A: $\approx 26{,}6$ nap
S: $2^{-t/8} = 0{,}1 \Rightarrow -\frac{t}{8}\lg 2 = \lg 0{,}1 = -1$.
S: $t = \dfrac{8}{\lg 2} \approx \dfrac{8}{0{,}301} \approx 26{,}6$ nap.

=== TYPE hatarertek
title: Sorozatok határértéke, monotonitás, korlátosság
topic: analizis
gen: limit
--- mikor
„Monoton-e a sorozat?", „Korlátos-e?", „Számítsa ki a határértékét", „Hányadik tagtól kisebb a tagok eltérése a határértéktől $0{,}01$-nél?"
--- modszer
1. Monotonitás: vizsgáld $a_{n+1} - a_n$ előjelét (vagy pozitív tagokra $a_{n+1}/a_n$ viszonyát 1-hez).
2. Korlátosság: adj meg alsó és felső korlátot (pl. $a_n = 2 - \frac{1}{n}$: $1 \le a_n < 2$).
3. Törtek határértéke: oszd a számlálót és a nevezőt **$n$ legmagasabb hatványával**.
4. Nevezetes: $\frac{1}{n} \to 0$; $q^n \to 0$ ha $|q| < 1$; $\left(1 + \frac1n\right)^n \to e$.
5. Küszöbindex: $|a_n - A| < \varepsilon$ megoldása $n$-re.
--- pelda
Q: Legyen $a_n = \dfrac{3n + 1}{n + 2}$. Mutassa meg, hogy a sorozat szigorúan monoton nő, korlátos, és határozza meg a határértékét!
S: $a_n = \dfrac{3(n+2) - 5}{n+2} = 3 - \dfrac{5}{n+2}$. ‖ 1 pont
S: Ha $n$ nő, $\frac{5}{n+2}$ csökken, így $a_n$ szigorúan nő. ‖ 2 pont
S: Korlátok: $a_1 = \frac43 \le a_n < 3$ (mert $\frac{5}{n+2} > 0$). ‖ 1 pont
S: $\lim a_n = 3 - 0 = 3$ (mivel $\frac{5}{n+2} \to 0$). ‖ 1 pont
--- gyak
Q: Hányadik tagtól kezdve tér el az $a_n = \dfrac{2n}{n+1}$ sorozat tagja a határértéktől kevesebb, mint $0{,}01$-gyel?
A: $n \ge 200$
S: $\lim a_n = 2$, és $|a_n - 2| = \left|\dfrac{-2}{n+1}\right| = \dfrac{2}{n+1}$.
S: $\dfrac{2}{n+1} < 0{,}01 \Rightarrow n + 1 > 200 \Rightarrow n > 199$, tehát a 200. tagtól.

=== TYPE fuggvenytrans
title: Függvénytulajdonságok, transzformációk, hatványfüggvények, inverz függvény
topic: analizis
--- mikor
„Ábrázolja: $f(x) = 2\sqrt{x+3} - 1$", „Adja meg az értékkészletét", „Van-e inverze, ha igen, adja meg".
--- modszer
1. $f(x + a)$: eltolás $-a$-val az $x$ tengely mentén; $f(x) + b$: eltolás $b$-vel $y$ irányban.
2. $c \cdot f(x)$: nyújtás $y$ irányban; $f(cx)$: zsugorítás $x$ irányban $\frac1c$-szeresére; $-f(x)$: tükrözés $x$ tengelyre; $f(-x)$: tükrözés $y$ tengelyre.
3. Sorrend: belülről kifelé ($x$-es transzformációk), majd kívülről (az $y$ irányúak).
4. Hatványfüggvények ($x^n$, 2024-től emelt követelmény): páros $n$-re páros függvény, $]-\infty;0]$-n csökken, $[0;\infty[$-en nő, minimuma 0; páratlan $n$-re páratlan, szigorúan nő, értékkészlete $\mathbb R$. Negatív kitevőnél ($x^{-1}$, $x^{-2}$) a 0 nincs az értelmezési tartományban.
5. Inverz: csak kölcsönösen egyértelmű függvénynek van. Lépések: $y = f(x)$ → fejezd ki $x$-et → cseréld $x \leftrightarrow y$; $D_{f^{-1}} = R_f$. Grafikonja az $y = x$ egyenesre tükrözött kép.
--- pelda
Q: Adja meg az $f(x) = 2\sqrt{x+3} - 1$ ($x \ge -3$) függvény értékkészletét és inverzét!
S: $\sqrt{x+3} \ge 0$, így $f(x) \ge -1$; $R_f = [-1; \infty[$. ‖ 1 pont
S: Szigorúan nő, tehát kölcsönösen egyértelmű, létezik inverze. ‖ 1 pont
S: $y = 2\sqrt{x+3} - 1 \Rightarrow \sqrt{x+3} = \frac{y+1}{2} \Rightarrow x = \frac{(y+1)^2}{4} - 3$. ‖ 1 pont
S: **$f^{-1}(x) = \dfrac{(x+1)^2}{4} - 3$, $\ x \ge -1$.** ‖ 1 pont
--- gyak
Q: Az $f(x) = x^2$ függvény grafikonját hogyan kapjuk meg a $g(x) = (x-2)^2 + 3$ grafikonjává?
A: $(2;3)$ vektorral eltolás
S: $x$ irányban $+2$-vel, $y$ irányban $+3$-mal toljuk el; a csúcspont $(2;3)$.
