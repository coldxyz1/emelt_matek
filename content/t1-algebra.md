=== TYPE abszolut
title: Abszolútértékes egyenletek, egyenlőtlenségek
topic: algebra
gen: abs
--- mikor
Ha az ismeretlen $|\ldots|$ jelek között szerepel. Emelt szinten gyakran két abszolútérték, vagy abszolútérték + paraméter.
--- modszer
1. Keresd meg a **zérushelyeket** (ahol a belső kifejezés 0) – ezek osztják intervallumokra a számegyenest.
2. Minden intervallumon írd fel az egyenletet abszolútérték **nélkül** (előjel szerint).
3. Oldd meg intervallumonként, és **ellenőrizd, hogy a kapott gyök az adott intervallumba esik-e**.
4. Egyenlőtlenségnél az intervallumonkénti megoldásokat egyesítsd.
5. Alternatíva: $|A| = c \ (c \ge 0) \iff A = c \ \lor\ A = -c$; $\ |A| < c \iff -c < A < c$.
--- pelda
Q: Oldja meg a valós számok halmazán: $|x-2| + |x+1| = 7$.
S: Zérushelyek: $x = 2$ és $x = -1$. Három esetet vizsgálunk. ‖ 1 pont
S: Ha $x < -1$: $-(x-2) - (x+1) = 7 \Rightarrow -2x + 1 = 7 \Rightarrow x = -3$, ami megfelel ($-3 < -1$). ‖ 2 pont
S: Ha $-1 \le x < 2$: $-(x-2) + (x+1) = 3 = 7$, ellentmondás, itt nincs megoldás. ‖ 1 pont
S: Ha $x \ge 2$: $(x-2)+(x+1) = 7 \Rightarrow 2x - 1 = 7 \Rightarrow x = 4$, megfelel. ‖ 2 pont
S: Ellenőrzés behelyettesítéssel: $|{-5}|+|{-2}| = 7$ ✓, $|2|+|5| = 7$ ✓. **Megoldás: $x = -3$ vagy $x = 4$.** ‖ 1 pont
--- hibak
- Elfelejtett intervallum-ellenőrzés: a kapott „gyök" nem esik a vizsgált tartományba.
- Az egyik határpontot (pl. $x=-1$) egyik esetbe sem sorolod be.
- Egyenlőtlenségnél negatív számmal szorzás után nem fordítod meg a relációt.
--- gyak
Q: Oldja meg: $|2x-3| \le 5$.
A: $-1 \le x \le 4$
S: $-5 \le 2x - 3 \le 5$
S: $-2 \le 2x \le 8 \Rightarrow -1 \le x \le 4$.
Q: Oldja meg: $|x^2 - 4| = 3x$.
A: $x = 1$ vagy $x = 4$
S: Mivel a bal oldal $\ge 0$, kell $x \ge 0$.
S: $x^2 - 4 = 3x \Rightarrow x^2 - 3x - 4 = 0 \Rightarrow x = 4$ (vagy $-1$, de az negatív).
S: $x^2 - 4 = -3x \Rightarrow x^2 + 3x - 4 = 0 \Rightarrow x = 1$ (vagy $-4$, elvetjük).
S: Ellenőrzés: $x=4$: $12 = 12$ ✓; $x = 1$: $3 = 3$ ✓.

=== TYPE gyokos
title: Gyökös (irracionális) egyenletek
topic: algebra
gen: sqrt
--- mikor
Ha az ismeretlen gyökjel alatt van. A négyzetre emelés **nem ekvivalens átalakítás** – hamis gyök keletkezhet.
--- modszer
1. Írd fel a **kikötéseket**: gyök alatti kifejezés $\ge 0$, és ha $\sqrt{A} = B$, akkor $B \ge 0$.
2. Különítsd el a gyököt az egyik oldalon, majd emelj négyzetre.
3. Két gyöknél: egyet különíts el, emelj négyzetre, a maradék gyököt ismét különítsd el, emelj újra.
4. **Ellenőrizz behelyettesítéssel** (vagy a kikötésekkel) – ezt pontozzák!
--- pelda
Q: Oldja meg a valós számok halmazán: $\sqrt{x+5} = x - 1$.
S: Kikötés: $x + 5 \ge 0$ és $x - 1 \ge 0$, azaz $x \ge 1$. ‖ 1 pont
S: Négyzetre emelve: $x + 5 = x^2 - 2x + 1$. ‖ 1 pont
S: Rendezve: $x^2 - 3x - 4 = 0$, gyökei $x_1 = 4$, $x_2 = -1$. ‖ 2 pont
S: $x_2 = -1$ nem felel meg a kikötésnek (hamis gyök). Ellenőrzés: $x=4$: $\sqrt{9} = 3 = 4 - 1$ ✓. **Megoldás: $x = 4$.** ‖ 2 pont
--- hibak
- A jobb oldal nemnegativitását ($x-1 \ge 0$) elfelejted, így a hamis gyök bent marad.
- $(a-b)^2$ kifejtésénél kimarad a $-2ab$ tag.
- Ellenőrzés nélkül nem jár meg a teljes pontszám.
--- gyak
Q: Oldja meg: $\sqrt{2x+3} - \sqrt{x+1} = 1$.
A: $x = -1$ vagy $x = 3$
S: Kikötés: $x \ge -1$. Átrendezve: $\sqrt{2x+3} = 1 + \sqrt{x+1}$.
S: Négyzetre: $2x + 3 = 1 + 2\sqrt{x+1} + x + 1 \Rightarrow x + 1 = 2\sqrt{x+1}$.
S: Legyen $t = \sqrt{x+1} \ge 0$: $t^2 = 2t \Rightarrow t = 0$ vagy $t = 2$.
S: $t = 0 \Rightarrow x = -1$; $t = 2 \Rightarrow x = 3$. Ellenőrzés: $1 - 0 = 1$ ✓, $3 - 2 = 1$ ✓.

=== TYPE expon
title: Exponenciális egyenletek, egyenlőtlenségek
topic: algebra
gen: expo
--- mikor
Az ismeretlen a kitevőben van. Tipikus alakok: azonos alapra hozás, új ismeretlen ($a^x = t$), két különböző alap (logaritmálás).
--- modszer
1. Hozd **azonos alapra** a hatványokat ($4^x = 2^{2x}$, $\frac{1}{8} = 2^{-3}$, $\sqrt{2} = 2^{1/2}$).
2. Ha $a^{f(x)} = a^{g(x)}$ ($a > 0, a \ne 1$), akkor az exponenciális függvény szigorú monotonitása miatt $f(x) = g(x)$.
3. Ha $a^{2x}$ és $a^x$ is szerepel: $t = a^x > 0$ helyettesítés → másodfokú egyenlet; a negatív $t$-t elvetjük.
4. Egyenlőtlenségnél: ha az alap $> 1$, a reláció marad; ha $0 < a < 1$, **megfordul**.
--- pelda
Q: Oldja meg: $4^x - 3 \cdot 2^{x+1} + 8 = 0$.
S: $4^x = (2^x)^2$ és $2^{x+1} = 2 \cdot 2^x$. Legyen $t = 2^x$, ahol $t > 0$. ‖ 1 pont
S: $t^2 - 6t + 8 = 0$, innen $t_1 = 2$, $t_2 = 4$ (mindkettő pozitív). ‖ 2 pont
S: $2^x = 2 \Rightarrow x = 1$; $\ 2^x = 4 \Rightarrow x = 2$ (az exponenciális függvény kölcsönösen egyértelmű). ‖ 2 pont
S: Ellenőrzés: $x=1$: $4 - 12 + 8 = 0$ ✓; $x = 2$: $16 - 24 + 8 = 0$ ✓. ‖ 1 pont
--- hibak
- $2^{x+1}$-et $2^x + 1$-nek veszed (helyesen $2 \cdot 2^x$).
- $t \le 0$ értéket nem vetsz el.
- $0<a<1$ alapnál nem fordítod meg az egyenlőtlenséget.
--- gyak
Q: Oldja meg: $\left(\tfrac{1}{3}\right)^{x-1} > 9$.
A: $x < -1$
S: $9 = \left(\tfrac13\right)^{-2}$, így $\left(\tfrac13\right)^{x-1} > \left(\tfrac13\right)^{-2}$.
S: Az alap $0 < \frac13 < 1$, a függvény szigorúan csökkenő, ezért a reláció megfordul: $x - 1 < -2$, $x < -1$.
Q: Oldja meg: $3^{x} = 5^{x-1}$ (két tizedesjegyre).
A: $x \approx 3{,}15$
S: Mindkét oldal pozitív, vegyük a 10-es alapú logaritmusukat: $x\lg 3 = (x-1)\lg 5$.
S: $x\lg 5 - x\lg 3 = \lg 5 \Rightarrow x = \dfrac{\lg 5}{\lg 5 - \lg 3} \approx \dfrac{0{,}6990}{0{,}2218} \approx 3{,}15$.
S: Ellenőrzés: $3^{3,15} \approx 31{,}9$ és $5^{2,15} \approx 31{,}9$ ✓.

=== TYPE logaritmus
title: Logaritmusos egyenletek, egyenlőtlenségek
topic: algebra
gen: log
--- mikor
Az ismeretlen a logaritmus argumentumában (vagy alapjában) van. **Az értelmezési tartomány felírása kötelező, külön pontot ér.**
--- modszer
1. Kikötés: minden argumentum $> 0$; alap $> 0$ és $\ne 1$.
2. Azonosságok: $\log_a (xy) = \log_a x + \log_a y$, $\ \log_a \frac{x}{y} = \log_a x - \log_a y$, $\ \log_a x^k = k \log_a x$, $\ \log_a b = \dfrac{\log_c b}{\log_c a}$.
3. Hozd $\log_a A = \log_a B$ alakra → a log. függvény szigorú monotonitása miatt $A = B$. Vagy $\log_a A = c \Rightarrow A = a^c$.
4. Ellenőrizd a gyököket a kikötéssel.
5. Egyenlőtlenségnél: $a > 1$ esetén a reláció marad, $0 < a < 1$ esetén megfordul – és mindig metszd az értelmezési tartománnyal.
--- pelda
Q: Oldja meg a valós számok halmazán: $\log_2(x+3) + \log_2(x-1) = 5$.
S: Kikötés: $x + 3 > 0$ és $x - 1 > 0$, tehát $x > 1$. ‖ 1 pont
S: Azonosság szerint: $\log_2\big((x+3)(x-1)\big) = 5$. ‖ 1 pont
S: A logaritmus definíciója alapján $(x+3)(x-1) = 2^5 = 32$, azaz $x^2 + 2x - 35 = 0$. ‖ 2 pont
S: Gyökök: $x_1 = 5$, $x_2 = -7$. A $-7$ nem felel meg a kikötésnek. **Megoldás: $x = 5$.** Ellenőrzés: $\log_2 8 + \log_2 4 = 3 + 2 = 5$ ✓ ‖ 2 pont
--- hibak
- Az értelmezési tartomány hiánya (pontlevonás akkor is, ha a végeredmény jó).
- $\log(a+b)$-t $\log a + \log b$-nek bontod – ez hibás!
- $\log_a x^2 = 2\log_a x$ csak $x > 0$ esetén; általában $2\log_a |x|$.
--- gyak
Q: Oldja meg: $\log_{\frac12}(2x - 1) > -2$.
A: $\frac12 < x < \frac52$
S: Kikötés: $2x - 1 > 0 \Rightarrow x > \frac12$.
S: $-2 = \log_{\frac12} 4$. Az alap $< 1$, a függvény szigorúan csökkenő, így $2x - 1 < 4$, $x < \frac52$.
S: Az értelmezési tartománnyal metszve: $\frac12 < x < \frac52$.
Q: Oldja meg: $\log_3^2 x - 3\log_3 x + 2 = 0$.
A: $x = 3$ vagy $x = 9$
S: Kikötés $x > 0$; legyen $t = \log_3 x$: $t^2 - 3t + 2 = 0 \Rightarrow t = 1$ vagy $t = 2$.
S: $x = 3^1 = 3$ vagy $x = 3^2 = 9$; mindkettő pozitív.

=== TYPE trigegy
title: Trigonometrikus egyenletek
topic: algebra
gen: trig
--- mikor
Ismeretlen szögfüggvény argumentumában. A megoldás **végtelen sok** – a periódust ($k \in \mathbb{Z}$) mindig meg kell adni, vagy a megadott intervallumra szűkíteni.
--- modszer
1. Alakítsd egyetlen szögfüggvényre ($\sin^2 x + \cos^2 x = 1$, $\cos 2x = 1 - 2\sin^2 x$, $\sin 2x = 2\sin x\cos x$).
2. Ha másodfokú: új ismeretlen ($t = \sin x$, $|t| \le 1$ !).
3. Alapegyenletek: $\sin x = a \Rightarrow x = \arcsin a + 2k\pi$ vagy $x = \pi - \arcsin a + 2k\pi$; $\cos x = a \Rightarrow x = \pm\arccos a + 2k\pi$; $\tg x = a \Rightarrow x = \arctg a + k\pi$.
4. Osztás előtt vizsgáld meg, hogy a nevező lehet-e 0 (különben gyököt veszíthetsz).
5. Intervallum adott → sorold fel a konkrét gyököket.
--- pelda
Q: Oldja meg a $[0; 2\pi]$ intervallumon: $2\cos^2 x + 3\sin x - 3 = 0$.
S: $\cos^2 x = 1 - \sin^2 x$ helyettesítéssel: $2 - 2\sin^2 x + 3\sin x - 3 = 0$, azaz $2\sin^2 x - 3\sin x + 1 = 0$. ‖ 2 pont
S: $t = \sin x$, $t \in [-1;1]$: $2t^2 - 3t + 1 = 0 \Rightarrow t_1 = 1$, $t_2 = \frac12$. ‖ 2 pont
S: $\sin x = 1 \Rightarrow x = \frac{\pi}{2}$. ‖ 1 pont
S: $\sin x = \frac12 \Rightarrow x = \frac{\pi}{6}$ vagy $x = \frac{5\pi}{6}$. ‖ 2 pont
S: **Megoldások: $\frac{\pi}{6}$, $\frac{\pi}{2}$, $\frac{5\pi}{6}$.** (Ekvivalens átalakítások történtek, az ellenőrzés elhagyható, de ajánlott.) ‖ 1 pont
--- hibak
- $\sin x = \frac12$-nél csak az egyik gyököt adod meg (a $\pi - \alpha$ hiányzik).
- Fokban és radiánban keverve dolgozol.
- $|t| > 1$ megoldást nem vetsz el.
- $\sin x$-szel egyszerűsítesz, és elveszik a $\sin x = 0$ megoldás.
--- gyak
Q: Oldja meg a valós számok halmazán: $\sin 2x = \sin x$.
A: $x = k\pi$ vagy $x = \pm\frac{\pi}{3} + 2k\pi$
S: $2\sin x\cos x - \sin x = 0 \Rightarrow \sin x(2\cos x - 1) = 0$.
S: $\sin x = 0 \Rightarrow x = k\pi$.
S: $\cos x = \frac12 \Rightarrow x = \pm\frac{\pi}{3} + 2k\pi$, $k \in \mathbb{Z}$.
Q: Oldja meg: $\tg x = \sqrt{3}$, ha $x \in [0; 2\pi]$.
A: $x = \frac{\pi}{3}$ vagy $x = \frac{4\pi}{3}$
S: $x = \frac{\pi}{3} + k\pi$; az intervallumba $k = 0$ és $k = 1$ esik.

=== TYPE masodfokparam
title: Paraméteres másodfokú egyenletek, Viète-formulák
topic: algebra
gen: viete
--- mikor
„Milyen $p$ értékre van az egyenletnek két különböző valós gyöke / egy gyöke / a gyökök négyzetösszege …?" Emelt szinten szinte minden évben előkerül.
--- modszer
1. **Vizsgáld meg az $a = 0$ esetet külön** (akkor nem másodfokú, hanem elsőfokú!).
2. Diszkrimináns: $D = b^2 - 4ac$. Két különböző valós gyök: $D > 0$; egy (kettős) gyök: $D = 0$; nincs valós gyök: $D < 0$.
3. Viète-formulák: $x_1 + x_2 = -\frac{b}{a}$, $\ x_1 x_2 = \frac{c}{a}$.
4. Gyakori átírások: $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1x_2$; $\ \frac{1}{x_1} + \frac{1}{x_2} = \frac{x_1 + x_2}{x_1x_2}$.
5. Gyökök előjele: mindkettő pozitív $\iff D \ge 0,\ x_1x_2 > 0,\ x_1+x_2 > 0$.
6. Ha Viètét használod, ne felejtsd el ellenőrizni, hogy $D \ge 0$ (valós gyökök léteznek).
--- pelda
Q: Mely $p$ valós paraméter esetén lesz az $x^2 - (p+1)x + p = 0$ egyenlet két valós gyökének négyzetösszege 10?
S: Az egyenlet minden $p$-re másodfokú. $D = (p+1)^2 - 4p = (p-1)^2 \ge 0$, így mindig vannak valós gyökök. ‖ 2 pont
S: Viète: $x_1 + x_2 = p + 1$, $\ x_1x_2 = p$. ‖ 1 pont
S: $x_1^2 + x_2^2 = (x_1+x_2)^2 - 2x_1x_2 = (p+1)^2 - 2p = p^2 + 1$. ‖ 2 pont
S: $p^2 + 1 = 10 \Rightarrow p = 3$ vagy $p = -3$. ‖ 1 pont
S: Ellenőrzés: $p = 3$: gyökök $1$ és $3$, $1 + 9 = 10$ ✓. $p = -3$: $x^2 + 2x - 3 = 0$, gyökök $1, -3$: $1 + 9 = 10$ ✓. ‖ 1 pont
--- hibak
- Az $a = 0$ eset kihagyása, amikor a főegyüttható paramétert tartalmaz.
- Viète alkalmazása úgy, hogy nem ellenőrzöd a valós gyökök létezését.
- „Két gyök" vs. „két különböző gyök": $D \ge 0$ vagy $D > 0$?
--- gyak
Q: Mely $m$ értékre van a $(m-1)x^2 + 4x + 1 = 0$ egyenletnek pontosan egy valós megoldása?
A: $m = 1$ vagy $m = 5$
S: $m = 1$: $4x + 1 = 0$, pontosan egy megoldás ($x = -\frac14$). ✓
S: $m \ne 1$: másodfokú, egy gyök $\iff D = 16 - 4(m-1) = 0 \iff m = 5$.
S: Tehát $m = 1$ vagy $m = 5$.

=== TYPE egyenlotlen
title: Másodfokú és törtes egyenlőtlenségek (előjelvizsgálat)
topic: algebra
gen: ineq
--- mikor
$ax^2 + bx + c > 0$ típusú, vagy $\frac{f(x)}{g(x)} \ge 0$ alakú egyenlőtlenség.
--- modszer
1. Rendezd 0-ra az egyik oldalt. Törtnél **ne szorozz be a nevezővel** (előjele ismeretlen)! Hozz közös nevezőre.
2. Keresd meg a számláló és nevező zérushelyeit.
3. Másodfokúnál: parabola állása ($a$ előjele) + zérushelyek → leolvasás. Törtnél: **előjeltáblázat**.
4. A nevező zérushelye sosem tartozik a megoldáshoz.
--- pelda
Q: Oldja meg: $\dfrac{x+3}{x-2} \le 2$.
S: Átrendezve: $\dfrac{x+3}{x-2} - 2 \le 0 \Rightarrow \dfrac{x + 3 - 2x + 4}{x-2} \le 0 \Rightarrow \dfrac{7 - x}{x - 2} \le 0$. ‖ 2 pont
S: Zérushelyek: számláló $x = 7$, nevező $x = 2$ ($x \ne 2$). ‖ 1 pont
S: Előjeltábla: $x < 2$: $\frac{+}{-} < 0$ ✓; $\ 2 < x < 7$: $\frac{+}{+} > 0$; $\ x > 7$: $\frac{-}{+} < 0$ ✓; $x = 7$: $0$ ✓. ‖ 2 pont
S: **Megoldás: $x < 2$ vagy $x \ge 7$**, azaz $]-\infty; 2[\ \cup\ [7; \infty[$. ‖ 1 pont
--- hibak
- A nevezővel való beszorzás (ha az negatív, megfordul a reláció).
- A nevező zérushelyét bevonod a megoldásba.
- $x^2 > 9$-ből csak $x > 3$-at írsz (hiányzik $x < -3$).
--- gyak
Q: Oldja meg: $-2x^2 + 5x + 3 \ge 0$.
A: $-\frac12 \le x \le 3$
S: Zérushelyek: $-2x^2 + 5x + 3 = 0 \Rightarrow x = 3$ vagy $x = -\frac12$.
S: A parabola lefelé nyílik ($a = -2 < 0$), a zérushelyek között nemnegatív: $-\frac12 \le x \le 3$.

=== TYPE egyenletrendszer
title: Egyenletrendszerek (nemlineáris is)
topic: algebra
--- mikor
Két ismeretlen, két egyenlet; gyakran szöveges feladatból. Emelt szinten: egyik egyenlet másodfokú, vagy szimmetrikus rendszer.
--- modszer
1. **Behelyettesítő módszer**: egyik változót kifejezed, beírod a másikba.
2. **Egyenlő együtthatók**: egyenletek összeadása/kivonása.
3. Szimmetrikus rendszer ($x + y$, $xy$ szerepel): $u = x + y$, $v = xy$, majd $x, y$ a $t^2 - ut + v = 0$ gyökei.
4. Szöveges feladatnál: változók jelentésének rögzítése, a feltételek (pozitív, egész) ellenőrzése, **szöveges válasz**.
--- pelda
Q: Oldja meg: $x + y = 7$, $\ x^2 + y^2 = 25$.
S: $x^2 + y^2 = (x+y)^2 - 2xy \Rightarrow 25 = 49 - 2xy \Rightarrow xy = 12$. ‖ 2 pont
S: $x$ és $y$ a $t^2 - 7t + 12 = 0$ egyenlet gyökei: $t = 3$ vagy $t = 4$. ‖ 2 pont
S: **Megoldások: $(x;y) = (3;4)$ vagy $(4;3)$.** Ellenőrzés: $9 + 16 = 25$ ✓ ‖ 1 pont
--- gyak
Q: Oldja meg: $y = x^2 - 3$, $\ y = 2x$.
A: $(3;6)$ és $(-1;-2)$
S: $x^2 - 3 = 2x \Rightarrow x^2 - 2x - 3 = 0 \Rightarrow x = 3$ vagy $x = -1$.
S: $y = 2x$: $(3;6)$, $(-1;-2)$.

=== TYPE szamelmelet
title: Számelmélet: oszthatóság, maradékok, osztók száma
topic: algebra
gen: divisors
--- mikor
„Bizonyítsa be, hogy $n^3 - n$ osztható 6-tal", „Hány pozitív osztója van…", „Milyen maradékot ad…", lnko/lkkt szöveges feladatban.
--- modszer
1. **Prímtényezős felbontás**: $n = p_1^{a_1}\cdots p_k^{a_k}$. Osztók száma: $d(n) = (a_1+1)(a_2+1)\cdots(a_k+1)$.
2. lnko: közös prímek a kisebb kitevőn; lkkt: minden prím a nagyobb kitevőn. $\ \mathrm{lnko}(a,b)\cdot\mathrm{lkkt}(a,b) = ab$.
3. Oszthatóság bizonyítása: szorzattá alakítás (pl. $n^3 - n = (n-1)n(n+1)$, három egymást követő szám), vagy **maradékos osztás szerinti esetszétválasztás** ($n = 3k, 3k+1, 3k+2$).
4. Oszthatósági szabályok: 3 és 9 – számjegyösszeg; 4 – utolsó két jegy; 8 – utolsó három jegy; 11 – váltakozó jegyösszeg.
5. Összetett szám oszthatósága: $6 \mid n \iff 2 \mid n$ és $3 \mid n$ (relatív prím tényezők!).
--- pelda
Q: Bizonyítsa be, hogy minden egész $n$ esetén $n^3 - n$ osztható 6-tal.
S: Szorzattá alakítunk: $n^3 - n = n(n^2 - 1) = (n-1)\,n\,(n+1)$. ‖ 1 pont
S: Ez három egymást követő egész szorzata. Közülük legalább egy páros, így a szorzat osztható 2-vel. ‖ 1 pont
S: Három egymást követő egész közül pontosan egy osztható 3-mal, így a szorzat osztható 3-mal. ‖ 1 pont
S: Mivel $2$ és $3$ relatív prímek, a szorzat osztható $2\cdot 3 = 6$-tal. $\blacksquare$ ‖ 1 pont
--- hibak
- „Osztható 2-vel és 4-gyel, ezért 8-cal" – hibás, mert 2 és 4 nem relatív prímek.
- Osztók számánál a kitevőkhöz nem adsz 1-et.
- Néhány $n$ kipróbálása nem bizonyítás!
--- gyak
Q: Hány pozitív osztója van a 720-nak?
A: 30
S: $720 = 2^4 \cdot 3^2 \cdot 5$.
S: $d(720) = (4+1)(2+1)(1+1) = 30$.
Q: Milyen maradékot ad 7-tel osztva $3^{100}$?
A: 4
S: $3^1 \equiv 3$, $3^2 \equiv 2$, $3^3 \equiv 6$, $3^4 \equiv 4$, $3^5 \equiv 5$, $3^6 \equiv 1 \pmod 7$.
S: $100 = 6\cdot 16 + 4$, így $3^{100} = (3^6)^{16}\cdot 3^4 \equiv 1 \cdot 4 = 4$.

=== TYPE indukcio
title: Teljes indukciós bizonyítás
topic: algebra
--- mikor
„Bizonyítsa be, hogy minden pozitív egész $n$-re …" – összegképletek, oszthatóság, egyenlőtlenségek.
--- modszer
1. **Kezdőlépés**: igazold az állítást $n = 1$-re (vagy a legkisebb $n$-re).
2. **Indukciós feltevés**: tegyük fel, hogy $n = k$-ra igaz.
3. **Indukciós lépés**: bizonyítsd $n = k+1$-re, **felhasználva** a feltevést.
4. Konklúzió: a teljes indukció elve alapján minden $n$-re igaz.
--- pelda
Q: Bizonyítsa be, hogy minden pozitív egész $n$-re $1 + 3 + 5 + \dots + (2n-1) = n^2$.
S: $n = 1$: bal oldal $1$, jobb oldal $1^2 = 1$. Igaz. ‖ 1 pont
S: Feltevés: valamely $k$-ra $1 + 3 + \dots + (2k-1) = k^2$. ‖ 1 pont
S: $n = k+1$: $\underbrace{1 + 3 + \dots + (2k-1)}_{=k^2} + (2k+1) = k^2 + 2k + 1 = (k+1)^2$. ‖ 2 pont
S: Tehát ha $k$-ra igaz, akkor $k+1$-re is, és $n=1$-re igaz, így a teljes indukció elve szerint minden pozitív egészre igaz. $\blacksquare$ ‖ 1 pont
--- hibak
- A kezdőlépés elhagyása.
- Az indukciós lépésben nem használod a feltevést (akkor az nem indukció).
- A $k+1$-edik tag hibás felírása (pl. $2k-1$ helyett $2(k+1)-1 = 2k+1$).
--- gyak
Q: Bizonyítsa be, hogy $6 \mid 7^n - 1$ minden pozitív egész $n$-re.
A: Indukcióval
S: $n=1$: $7 - 1 = 6$ ✓.
S: Feltevés: $7^k - 1 = 6m$.
S: $7^{k+1} - 1 = 7\cdot 7^k - 1 = 7(7^k - 1) + 6 = 7\cdot 6m + 6 = 6(7m+1)$, osztható 6-tal. $\blacksquare$

=== TYPE kozepek
title: Közepek közötti egyenlőtlenség, algebrai szélsőérték
topic: algebra
--- mikor
„Határozza meg $x + \frac{1}{x}$ minimumát ($x>0$)", „Melyik téglalapnak a legnagyobb a területe adott kerület mellett?" – derivált nélkül is.
--- modszer
1. Számtani és mértani közép: $a, b \ge 0$ esetén $\dfrac{a+b}{2} \ge \sqrt{ab}$, egyenlőség $\iff a = b$.
2. Teljes négyzetté alakítás: $ax^2 + bx + c = a\left(x + \frac{b}{2a}\right)^2 + c - \frac{b^2}{4a}$ → csúcspont.
3. $n$ pozitív számra: $H \le G \le A \le Q$, ahol $H = \dfrac{n}{\frac1{x_1} + \dots + \frac1{x_n}}$, $G = \sqrt[n]{x_1\cdots x_n}$, $A = \dfrac{x_1 + \dots + x_n}{n}$, $Q = \sqrt{\dfrac{x_1^2 + \dots + x_n^2}{n}}$; egyenlőség csak akkor, ha minden szám egyenlő.
4. Mindig nézd meg, **felvétetik-e** az egyenlőség (különben az nem szélsőérték, csak korlát).
--- pelda
Q: Bizonyítsa be, hogy $x > 0$ esetén $x + \dfrac{4}{x} \ge 4$. Mikor áll fenn egyenlőség?
S: $x > 0$ és $\frac4x > 0$, alkalmazható a számtani–mértani közép egyenlőtlenség: $\dfrac{x + \frac4x}{2} \ge \sqrt{x \cdot \frac4x} = 2$. ‖ 2 pont
S: Szorozva 2-vel: $x + \frac4x \ge 4$. ‖ 1 pont
S: Egyenlőség $\iff x = \frac4x \iff x^2 = 4 \iff x = 2$ (mert $x>0$). ‖ 1 pont
--- gyak
Q: Adott 40 m kerítéssel egy fal mellé (a falnál nem kell kerítés) téglalap alakú kertet kerítünk. Mekkora a maximális terület?
A: 200 m²
S: Legyen a falra merőleges oldal $x$, a párhuzamos $40 - 2x$ ($0 < x < 20$).
S: $T(x) = x(40 - 2x) = -2x^2 + 40x = -2(x - 10)^2 + 200$.
S: Maximum $x = 10$-nél: $T = 200$ m² (oldalak 10 m és 20 m).

=== TYPE logika
title: Matematikai logika, halmazok, logikai szita
topic: algebra
gen: sieve
--- mikor
Igaz–hamis állítások, tagadás, „szükséges / elégséges", Venn-diagramos szöveges feladatok.
--- modszer
1. Tagadás: $\neg(A \land B) = \neg A \lor \neg B$; $\ \neg(A \lor B) = \neg A \land \neg B$ (De Morgan). „Minden… igaz" tagadása: „Van olyan…, amelyre nem igaz."
2. Implikáció $A \Rightarrow B$ csak akkor hamis, ha $A$ igaz és $B$ hamis. Megfordítás: $B \Rightarrow A$; kontrapozíció: $\neg B \Rightarrow \neg A$ (ez ekvivalens az eredetivel!).
3. $A \Rightarrow B$ esetén: $A$ **elégséges** feltétele $B$-nek, $B$ **szükséges** feltétele $A$-nak.
4. Logikai szita: $|A \cup B| = |A| + |B| - |A \cap B|$; $\ |A \cup B \cup C| = |A|+|B|+|C| - |A\cap B| - |A \cap C| - |B \cap C| + |A \cap B \cap C|$.
5. Venn-diagramot **belülről kifelé** töltsd ki (a hármas metszettől indulva).
--- pelda
Q: Egy 30 fős osztályban 18-an tanulnak angolt, 14-en németet, 5-en egyiket sem. Hányan tanulják mindkét nyelvet?
S: Legalább egy nyelvet tanul: $30 - 5 = 25$ fő. ‖ 1 pont
S: Logikai szita: $|A \cup N| = |A| + |N| - |A \cap N| \Rightarrow 25 = 18 + 14 - |A\cap N|$. ‖ 1 pont
S: $|A \cap N| = 7$. **7 tanuló tanulja mindkét nyelvet.** ‖ 1 pont
--- hibak
- „Ha esik, vizes az út" megfordítását ekvivalensnek tekinted az eredetivel.
- „Nem minden" tagadását „egyik sem"-nek írod.
--- gyak
Q: Tagadja: „Minden páros szám osztható 4-gyel."
A: Van olyan páros szám, amely nem osztható 4-gyel.
S: „Minden $x$-re $P(x)$" tagadása: „Létezik $x$, amelyre $\neg P(x)$". (Ez a tagadás igaz, pl. 6.)
Q: Igaz-e: „Ha egy négyszög négyzet, akkor rombusz." Mondja ki a megfordítását és döntse el, igaz-e!
A: Eredeti igaz, megfordítás hamis
S: Minden négyzet rombusz (oldalai egyenlők) – igaz.
S: Megfordítás: „Ha rombusz, akkor négyzet." Hamis: pl. a nem derékszögű rombusz.

=== TYPE skatulya
title: Skatulya-elv, kombinatorikus bizonyítások
topic: algebra
--- mikor
„Bizonyítsa be, hogy van két olyan…", „Legalább hányat kell kihúzni, hogy biztosan…".
--- modszer
1. Skatulya-elv: ha $n$ skatulyába $n+1$ tárgyat teszünk, valamelyikbe legalább 2 kerül. Általánosan: $kn + 1$ tárgynál valamelyikbe legalább $k+1$.
2. Határozd meg, mik a „skatulyák" (pl. maradékosztályok, színek).
3. „Biztosan" kérdésnél a **legrosszabb esetet** vizsgáld.
--- pelda
Q: Egy dobozban 10 piros, 8 kék és 5 zöld golyó van. Legalább hány golyót kell vakon kihúzni, hogy biztosan legyen közöttük 3 azonos színű?
S: Legrosszabb eset: minden színből 2-t húzunk, ez $3 \cdot 2 = 6$ golyó, és még nincs 3 azonos színű. ‖ 1 pont
S: A 7. golyó valamelyik színből a harmadik lesz (skatulya-elv: 3 szín, 7 golyó $> 3\cdot 2$). ‖ 1 pont
S: **Legalább 7 golyót kell húzni.** ‖ 1 pont
--- gyak
Q: Bizonyítsa be, hogy bármely 6 egész szám között van kettő, amelyek különbsége osztható 5-tel.
A: Skatulya-elvvel
S: 5-tel osztva 5-féle maradék lehet (0–4): ez az 5 skatulya.
S: 6 szám esetén két számnak azonos a maradéka, így különbségük osztható 5-tel. $\blacksquare$
