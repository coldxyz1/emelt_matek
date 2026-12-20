=== TYPE szinkoszinusz
title: Szinusztétel, koszinusztétel, háromszög-megoldás
topic: geometria
gen: cosine
--- mikor
Általános (nem derékszögű) háromszög ismeretlen oldalai/szögei, területe; telek, hajó, torony „szöveges" feladatok.
--- modszer
1. **Koszinusztétel**: $c^2 = a^2 + b^2 - 2ab\cos\gamma$ – ha két oldal + közbezárt szög, vagy három oldal adott.
2. **Szinusztétel**: $\dfrac{a}{\sin\alpha} = \dfrac{b}{\sin\beta} = \dfrac{c}{\sin\gamma} = 2R$ – ha egy oldal és a szemközti szög ismert.
3. **Figyelj!** $\sin\alpha = k$-ból két szög adódhat ($\alpha$ és $180° - \alpha$) – ellenőrizd, melyik lehetséges (nagyobb oldallal szemben nagyobb szög, szögösszeg).
4. Terület: $T = \dfrac{ab\sin\gamma}{2}$, Héron: $T = \sqrt{s(s-a)(s-b)(s-c)}$.
5. Készíts ábrát, jelöld az adatokat!
--- pelda
Q: Egy háromszög két oldala $8$ cm és $5$ cm, az általuk közbezárt szög $60°$. Mekkora a harmadik oldal, a területe és a legnagyobb szöge?
S: Koszinusztétel: $c^2 = 8^2 + 5^2 - 2\cdot 8\cdot 5\cdot\cos 60° = 64 + 25 - 40 = 49$, $c = 7$ cm. ‖ 2 pont
S: Terület: $T = \dfrac{8\cdot 5\cdot\sin 60°}{2} = 10\sqrt{3} \approx 17{,}32$ cm². ‖ 2 pont
S: A legnagyobb szög a $8$ cm-es oldallal szemben van: $64 = 25 + 49 - 70\cos\alpha$. ‖ 1 pont
S: $\cos\alpha = \dfrac{10}{70} = \dfrac17 \Rightarrow \alpha \approx 81{,}79°$. ‖ 1 pont
--- hibak
- Szinusztétellel nagy szöget számolsz, és elveszíted a tompaszögű megoldást (ezért legnagyobb szögre inkább koszinusztétel!).
- A számológép radián módban van.
- A szögek összegének (180°) ellenőrzése elmarad.
--- gyak
Q: Egy háromszögben $a = 10$, $\alpha = 30°$, $b = 16$. Hány ilyen háromszög van? Adja meg $\beta$-t!
A: Kettő: $\beta \approx 53{,}13°$ vagy $\beta \approx 126{,}87°$
S: Szinusztétel: $\sin\beta = \dfrac{16\sin 30°}{10} = 0{,}8$.
S: $\beta_1 \approx 53{,}13°$, $\beta_2 \approx 126{,}87°$.
S: Mindkettőre $\alpha + \beta < 180°$, és $b > a$ miatt $\beta > \alpha$ is teljesül, tehát két háromszög létezik.

=== TYPE trigazonossag
title: Trigonometrikus azonosságok, addíciós tételek
topic: geometria
--- mikor
Kifejezések egyszerűsítése, pontos érték számítása ($\cos 75°$), azonosság bizonyítása, egyenletek előkészítése.
--- modszer
1. $\sin^2\alpha + \cos^2\alpha = 1$; $\ \tg\alpha = \dfrac{\sin\alpha}{\cos\alpha}$.
2. Addíció: $\sin(\alpha \pm \beta) = \sin\alpha\cos\beta \pm \cos\alpha\sin\beta$; $\ \cos(\alpha \pm \beta) = \cos\alpha\cos\beta \mp \sin\alpha\sin\beta$.
3. Kétszeres szög: $\sin 2\alpha = 2\sin\alpha\cos\alpha$; $\ \cos 2\alpha = \cos^2\alpha - \sin^2\alpha = 1 - 2\sin^2\alpha = 2\cos^2\alpha - 1$.
4. Azonosság bizonyítása: egyik oldalból indulj, és alakítsd át a másikba (ne kezeld egyenletként!). Add meg, mely $\alpha$-ra értelmezett.
--- pelda
Q: Számítsa ki $\cos 75°$ pontos értékét!
S: $75° = 45° + 30°$. ‖ 1 pont
S: $\cos 75° = \cos 45°\cos 30° - \sin 45°\sin 30° = \dfrac{\sqrt2}{2}\cdot\dfrac{\sqrt3}{2} - \dfrac{\sqrt2}{2}\cdot\dfrac12$. ‖ 1 pont
S: $= \dfrac{\sqrt6 - \sqrt2}{4} \approx 0{,}2588$. ‖ 1 pont
--- gyak
Q: Tudjuk, hogy $\sin\alpha = \frac35$ és $\alpha$ tompaszög. Mennyi $\sin 2\alpha$?
A: $-\frac{24}{25}$
S: $\cos^2\alpha = 1 - \frac{9}{25} = \frac{16}{25}$, tompaszög miatt $\cos\alpha = -\frac45$.
S: $\sin 2\alpha = 2\cdot\frac35\cdot\left(-\frac45\right) = -\frac{24}{25}$.

=== TYPE hasonlosag
title: Hasonlóság, szögfelezőtétel, magasság- és befogótétel
topic: geometria
--- mikor
Arányos szakaszok, párhuzamos szelők, derékszögű háromszögben az átfogóhoz tartozó magasság, szögfelező által kettévágott oldal.
--- modszer
1. Hasonló háromszögek: szögeik páronként egyenlők; oldalak aránya $\lambda$, **területek aránya $\lambda^2$, térfogatok aránya $\lambda^3$**.
2. Szögfelezőtétel: a belső szögfelező a szemközti oldalt a szomszédos oldalak arányában osztja: $\dfrac{AD}{DB} = \dfrac{AC}{BC}$.
3. Magasságtétel: $m^2 = pq$; befogótétel: $a^2 = cp$, $b^2 = cq$ ($p, q$ az átfogó szeletei).
4. Párhuzamos szelők tétele: a szögszárakon keletkező szakaszok aránya egyenlő.
5. Hasonlóság igazolásához **mondd meg**, mely szögek egyenlők és miért.
--- pelda
Q: Egy derékszögű háromszög átfogóhoz tartozó magassága az átfogót $4$ cm és $9$ cm hosszú szakaszokra osztja. Mekkorák a befogók és a terület?
S: Magasságtétel: $m = \sqrt{4\cdot 9} = 6$ cm. ‖ 1 pont
S: $c = 13$ cm; befogótétel: $a = \sqrt{13\cdot 9} = 3\sqrt{13} \approx 10{,}82$ cm, $b = \sqrt{13\cdot 4} = 2\sqrt{13} \approx 7{,}21$ cm. ‖ 2 pont
S: $T = \dfrac{c\cdot m}{2} = \dfrac{13\cdot 6}{2} = 39$ cm². ‖ 1 pont
--- gyak
Q: Egy háromszög oldalai $AB = 12$, $AC = 9$, $BC = 6$. A $C$ csúcsnál lévő szögfelező az $AB$ oldalt $D$-ben metszi. Mekkora $AD$?
A: $AD = 7{,}2$
S: $\dfrac{AD}{DB} = \dfrac{AC}{BC} = \dfrac{9}{6} = \dfrac32$.
S: $AD = \dfrac{3}{5}\cdot 12 = 7{,}2$, $DB = 4{,}8$.
Q: Egy kúpot az alaplappal párhuzamos síkkal a magasság felénél elvágunk. Hányad része a levágott kis kúp térfogata az eredetinek?
A: $\frac18$
S: A kis kúp hasonló az eredetihez, $\lambda = \frac12$; térfogatarány $\lambda^3 = \frac18$.

=== TYPE kor
title: Kör: kerületi szög, Thalész, húr- és érintőnégyszög
topic: geometria
--- mikor
Körbe írt sokszögek szögei, érintők, húrok hossza, látószög-feladatok.
--- modszer
1. Kerületi és középponti szög tétele: azonos íven a középponti szög a kerületi kétszerese. Azonos ívhez tartozó kerületi szögek egyenlők.
2. Thalész: az átmérő fölötti kerületi szög derékszög.
3. Húrnégyszög $\iff$ szemközti szögek összege $180°$.
4. Érintőnégyszög $\iff$ szemközti oldalak összege egyenlő ($a + c = b + d$).
5. Érintő merőleges az érintési pontba húzott sugárra; külső pontból húzott érintőszakaszok egyenlők.
6. Húr hossza: $h = 2r\sin\frac{\varphi}{2}$ (ahol $\varphi$ a középponti szög).
--- pelda
Q: Egy $ABCD$ húrnégyszögben $\angle A = 75°$, $\angle B = 110°$. Mekkora $\angle C$ és $\angle D$?
S: Húrnégyszögben a szemközti szögek összege $180°$. ‖ 1 pont
S: $\angle C = 180° - 75° = 105°$, $\ \angle D = 180° - 110° = 70°$. ‖ 1 pont
--- gyak
Q: Egy 10 cm sugarú körben egy húrhoz tartozó középponti szög $120°$. Mekkora a húr és a kisebbik körszelet területe?
A: $h = 10\sqrt3 \approx 17{,}32$ cm, $T \approx 61{,}42$ cm²
S: $h = 2\cdot 10\cdot\sin 60° = 10\sqrt3$.
S: Körcikk: $\frac{120}{360}\cdot 100\pi \approx 104{,}72$; háromszög: $\frac{10\cdot 10\cdot \sin 120°}{2} \approx 43{,}30$.
S: Körszelet: $104{,}72 - 43{,}30 \approx 61{,}42$ cm².

=== TYPE egyenes
title: Koordinátageometria: egyenesek, távolság, metszéspont
topic: geometria
gen: line
--- mikor
Egyenes egyenlete két pontból / pontból és irányból, metszéspont, merőleges, pont–egyenes távolság, háromszög nevezetes vonalai.
--- modszer
1. Irányvektor $\mathbf{v}(v_1; v_2)$, normálvektor $\mathbf{n}(A; B)$, $\mathbf{n} \perp \mathbf{v}$.
2. Normálvektoros egyenlet: $A x + B y = A x_0 + B y_0$. Meredekséges: $y = mx + b$, $m = \frac{v_2}{v_1}$.
3. Párhuzamos: azonos normálvektor; merőleges: $m_1 m_2 = -1$, illetve egyik normálvektora a másik irányvektora.
4. Metszéspont: egyenletrendszer.
5. Pont és egyenes távolsága: $d = \dfrac{|Ax_0 + By_0 + C|}{\sqrt{A^2 + B^2}}$ (vagy merőleges egyenes + metszéspont + két pont távolsága).
6. Felezőpont: $F\left(\frac{x_1 + x_2}{2}; \frac{y_1 + y_2}{2}\right)$; súlypont: koordináták számtani közepe.
--- pelda
Q: Adott $A(1; 2)$, $B(5; 4)$. Írja fel az $AB$ szakasz felezőmerőlegesének egyenletét!
S: Felezőpont: $F(3; 3)$. ‖ 1 pont
S: $\vec{AB} = (4; 2)$, ez a felezőmerőleges normálvektora (egyszerűsítve $(2;1)$). ‖ 1 pont
S: $2x + y = 2\cdot 3 + 3 \Rightarrow$ **$2x + y = 9$**. ‖ 1 pont
--- gyak
Q: Mekkora a $P(3; -1)$ pont távolsága a $3x - 4y + 2 = 0$ egyenestől?
A: 3
S: $d = \dfrac{|3\cdot 3 - 4\cdot(-1) + 2|}{\sqrt{9 + 16}} = \dfrac{15}{5} = 3$.

=== TYPE korkoord
title: A kör egyenlete, kör és egyenes, érintő
topic: geometria
gen: circle
--- mikor
Kör középpontjának és sugarának meghatározása, kör és egyenes metszéspontja, érintő egyenlete adott pontban.
--- modszer
1. Kör egyenlete: $(x-u)^2 + (y-v)^2 = r^2$.
2. Általános alakból: teljes négyzetté alakítás. Kör, ha a jobb oldal $> 0$.
3. Kör és egyenes: helyettesítés → másodfokú egyenlet; $D > 0$: metsző, $D = 0$: érintő, $D < 0$: kitérő (nincs közös pont).
4. Érintő a kör $P$ pontjában: normálvektora $\vec{KP}$.
5. Kör–egyenes távolság: ha $d(K, e) = r$, érinti.
--- pelda
Q: Adja meg az $x^2 + y^2 - 6x + 4y - 12 = 0$ kör középpontját és sugarát, és írja fel a kör $P(6; 2)$ pontjában húzott érintő egyenletét!
S: Teljes négyzetté alakítva: $(x-3)^2 - 9 + (y+2)^2 - 4 - 12 = 0 \Rightarrow (x-3)^2 + (y+2)^2 = 25$. ‖ 2 pont
S: $K(3; -2)$, $r = 5$. $P$ a körön van: $9 + 16 = 25$ ✓. ‖ 1 pont
S: Érintő normálvektora $\vec{KP} = (3; 4)$. ‖ 1 pont
S: $3x + 4y = 3\cdot 6 + 4\cdot 2 = 26$, azaz **$3x + 4y = 26$**. ‖ 1 pont
--- gyak
Q: Hány közös pontja van az $x^2 + y^2 = 10$ körnek és az $y = x + 2$ egyenesnek? Adja meg őket!
A: Kettő: $(1;3)$ és $(-3;-1)$
S: $x^2 + (x+2)^2 = 10 \Rightarrow 2x^2 + 4x - 6 = 0 \Rightarrow x^2 + 2x - 3 = 0$.
S: $x = 1$ vagy $x = -3$, így $(1;3)$ és $(-3;-1)$.

=== TYPE parabola
title: A parabola egyenlete, fókusz, vezéregyenes
topic: geometria
--- mikor
„Írja fel annak a parabolának az egyenletét, amelynek fókusza…", parabola és egyenes közös pontjai, másodfokú egyenlőtlenség grafikus megoldása.
--- modszer
1. Definíció: a sík azon pontjainak halmaza, amelyek egy ponttól (fókusz) és egy egyenestől (vezéregyenes) egyenlő távolságra vannak; $p$ a paraméter (fókusz–vezéregyenes távolság).
2. Tengelypontos alak (tengely párhuzamos $y$-nal): $y - v = \dfrac{1}{2p}(x - u)^2$, csúcs $(u;v)$, fókusz $\left(u; v + \frac p2\right)$, vezéregyenes $y = v - \frac p2$.
3. $y = ax^2 + bx + c$ alakból: teljes négyzetté alakítás, $a = \frac{1}{2p}$.
--- pelda
Q: Adja meg az $y = \frac14 x^2 - x + 3$ parabola csúcsát, fókuszát és vezéregyenesét!
S: $y = \frac14(x^2 - 4x) + 3 = \frac14(x-2)^2 + 2$; csúcs $C(2; 2)$. ‖ 2 pont
S: $\frac{1}{2p} = \frac14 \Rightarrow p = 2$. ‖ 1 pont
S: Fókusz $F(2; 3)$, vezéregyenes $y = 1$. ‖ 2 pont
--- gyak
Q: Írja fel annak a parabolának az egyenletét, amelynek fókusza $F(0; 2)$ és vezéregyenese $y = -2$!
A: $y = \frac18 x^2$
S: $P(x;y)$ távolsága $F$-től és a vezéregyenestől egyenlő: $\sqrt{x^2 + (y-2)^2} = |y + 2|$.
S: Négyzetre emelve: $x^2 + y^2 - 4y + 4 = y^2 + 4y + 4 \Rightarrow x^2 = 8y$, $y = \frac18 x^2$.

=== TYPE vektor
title: Vektorok, skaláris szorzat, szögszámítás
topic: geometria
gen: vector
--- mikor
Két vektor szöge, merőlegesség, vetület, háromszög szögei koordinátákból, térbeli szögek vektorokkal.
--- modszer
1. $\mathbf{a}\cdot\mathbf{b} = |\mathbf{a}||\mathbf{b}|\cos\varphi = a_1b_1 + a_2b_2 \ (+ a_3b_3)$.
2. $\cos\varphi = \dfrac{\mathbf{a}\cdot\mathbf{b}}{|\mathbf{a}||\mathbf{b}|}$; $|\mathbf{a}| = \sqrt{a_1^2 + a_2^2}$.
3. Merőleges $\iff \mathbf{a}\cdot\mathbf{b} = 0$ (nem nullvektorokra).
4. Szakasz osztópontja $m:n$ arányban: $\mathbf{p} = \dfrac{n\mathbf{a} + m\mathbf{b}}{m+n}$.
--- pelda
Q: Mekkora szöget zár be az $\mathbf{a}(3; 4)$ és $\mathbf{b}(5; -12)$ vektor?
S: $\mathbf{a}\cdot\mathbf{b} = 15 - 48 = -33$. ‖ 1 pont
S: $|\mathbf{a}| = 5$, $|\mathbf{b}| = 13$. ‖ 1 pont
S: $\cos\varphi = \dfrac{-33}{65} \approx -0{,}5077 \Rightarrow \varphi \approx 120{,}51°$. ‖ 1 pont
--- gyak
Q: Milyen $t$ esetén merőleges egymásra az $\mathbf{a}(2; t)$ és $\mathbf{b}(t-3; 4)$ vektor?
A: $t = 1$
S: $2(t-3) + 4t = 0 \Rightarrow 6t - 6 = 0 \Rightarrow t = 1$.

=== TYPE ter
title: Térgeometria: testek felszíne, térfogata, térelemek szöge
topic: geometria
gen: solid
--- mikor
Gúla, kúp, csonkagúla, csonkakúp, gömb; „mekkora szöget zár be az oldalél az alaplappal?", „mekkora a két kitérő egyenes távolsága?". Szinte minden feladatsorban van legalább egy.
--- modszer
1. **Készíts ábrát**, és keress benne **derékszögű háromszöget** (magasság, oldalmagasság, alapél fele, alaplap középpontjától mért távolság).
2. Képletek: hasáb $V = T_a m$; gúla $V = \frac{T_a m}{3}$; kúp $V = \frac{r^2\pi m}{3}$, $A = r^2\pi + r\pi a$; gömb $V = \frac{4r^3\pi}{3}$, $A = 4r^2\pi$; csonkakúp $V = \frac{m\pi}{3}(R^2 + Rr + r^2)$.
3. Egyenes és sík szöge: az egyenes és a síkra eső merőleges vetületének szöge.
4. Két sík szöge: a metszésvonalra mindkét síkban állított merőlegesek szöge.
5. Kitérő egyenesek távolsága: a normáltranszverzális hossza (vagy egyikkel párhuzamos sík távolsága a másiktól).
--- pelda
Q: Egy négyzet alapú szabályos gúla alapéle $6$ cm, oldaléle $5$ cm. Mekkora a magassága, térfogata, és az oldallapok alaplappal bezárt szöge?
S: Az alaplap átlójának fele: $\frac{6\sqrt2}{2} = 3\sqrt2$. Magasság: $m = \sqrt{5^2 - (3\sqrt2)^2} = \sqrt{25 - 18} = \sqrt7 \approx 2{,}65$ cm. ‖ 2 pont
S: $V = \dfrac{36\cdot\sqrt7}{3} = 12\sqrt7 \approx 31{,}75$ cm³. ‖ 1 pont
S: Oldallap és alaplap szöge: az oldalmagasság talppontja az alapél felezőpontja, ennek távolsága a középponttól $3$ cm. ‖ 1 pont
S: $\tg\varphi = \dfrac{m}{3} = \dfrac{\sqrt7}{3} \Rightarrow \varphi \approx 41{,}41°$. ‖ 1 pont
--- hibak
- A térfogatképletben elmarad a $\frac13$.
- Az oldalél és az oldalmagasság összekeverése.
- Rossz derékszögű háromszögben számolsz (pl. a fél alapélt használod az átlófél helyett).
--- gyak
Q: Egy kúp alapkörének sugara 6 cm, alkotója 10 cm. Mekkora a térfogata és a palástjának kiterített középponti szöge?
A: $V = 96\pi \approx 301{,}6$ cm³, $216°$
S: $m = \sqrt{100 - 36} = 8$ cm; $V = \frac{36\pi\cdot 8}{3} = 96\pi$.
S: A palást $a = 10$ sugarú körcikk, ívhossza $2r\pi = 12\pi$; $\frac{\varphi}{360°} = \frac{12\pi}{20\pi}$, $\varphi = 216°$.

=== TYPE terulet
title: Területképletek, beírt és köré írt kör sugara
topic: geometria
--- mikor
Háromszög, trapéz, sokszögek területe; beírt/köré írt kör sugara; „mekkora a háromszög körülírt körének sugara?"
--- modszer
1. Háromszög: $T = \frac{a m_a}{2} = \frac{ab\sin\gamma}{2} = \sqrt{s(s-a)(s-b)(s-c)} = rs = \frac{abc}{4R}$.
2. Beírt kör sugara: $r = \frac{T}{s}$; köré írt: $R = \frac{abc}{4T}$, illetve $\frac{a}{\sin\alpha} = 2R$.
3. Trapéz: $T = \frac{(a+c)m}{2}$; deltoid, rombusz: $T = \frac{ef}{2}$; négyszög általában: $T = \frac{ef\sin\varphi}{2}$.
4. Szabályos $n$-szög: $n$ egybevágó egyenlő szárú háromszögre bontható: $T = \frac{n}{2}R^2\sin\frac{360°}{n}$.
--- pelda
Q: Egy háromszög oldalai $13$, $14$, $15$ cm. Mekkora a területe, a beírt és a köré írt kör sugara?
S: $s = 21$; Héron: $T = \sqrt{21\cdot 8\cdot 7\cdot 6} = \sqrt{7056} = 84$ cm². ‖ 2 pont
S: $r = \frac{T}{s} = \frac{84}{21} = 4$ cm. ‖ 1 pont
S: $R = \frac{abc}{4T} = \frac{13\cdot 14\cdot 15}{336} = \frac{2730}{336} = 8{,}125$ cm. ‖ 1 pont
--- gyak
Q: Mekkora a 4 cm sugarú körbe írt szabályos hatszög területe?
A: $24\sqrt3 \approx 41{,}57$ cm²
S: 6 db 4 cm oldalú szabályos háromszög: $6\cdot\frac{16\sqrt3}{4} = 24\sqrt3$.
