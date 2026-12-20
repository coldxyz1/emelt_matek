=== TETEL 18
title: Vektorok, vektorműveletek. Vektorfelbontási tétel. Vektorok koordinátái. Skaláris szorzat.
--- vazlat
Vektor fogalma (irányított szakasz) → összeadás, kivonás, számmal szorzás és tulajdonságaik → felbontási tétel → bázis, koordináták → műveletek koordinátákkal → skaláris szorzat definíciója, tulajdonságai, koordinátás alakja → alkalmazások.
--- def Vektor
Irányított szakasz; két vektor egyenlő, ha hosszuk és irányuk megegyezik.
--- def Skaláris szorzat
$\mathbf a\cdot\mathbf b = |\mathbf a||\mathbf b|\cos\varphi$, ahol $\varphi$ a két vektor hajlásszöge.
--- tetel Vektorfelbontási tétel: ha $\mathbf a$ és $\mathbf b$ nem párhuzamos síkbeli vektorok, akkor a sík bármely $\mathbf v$ vektora egyértelműen felírható $\mathbf v = \alpha\mathbf a + \beta\mathbf b$ alakban.
proof:
Létezés: közös kezdőpontból felmérve $\mathbf v$ végpontján át húzzunk párhuzamosokat $\mathbf a$ és $\mathbf b$ egyenesével; a keletkező paralelogramma oldalai $\alpha\mathbf a$ és $\beta\mathbf b$, és a paralelogramma-szabály szerint összegük $\mathbf v$. Egyértelműség: ha $\alpha\mathbf a + \beta\mathbf b = \alpha'\mathbf a + \beta'\mathbf b$, akkor $(\alpha - \alpha')\mathbf a = (\beta' - \beta)\mathbf b$. Ha $\alpha \ne \alpha'$, akkor $\mathbf a$ párhuzamos lenne $\mathbf b$-vel – ellentmondás. Tehát $\alpha = \alpha'$ és $\beta = \beta'$.
--- tetel A skaláris szorzat koordinátákkal: $\mathbf a\cdot\mathbf b = a_1b_1 + a_2b_2$.
proof:
$\mathbf a = a_1\mathbf i + a_2\mathbf j$, $\mathbf b = b_1\mathbf i + b_2\mathbf j$. A skaláris szorzat disztributív, és $\mathbf i\cdot\mathbf i = \mathbf j\cdot\mathbf j = 1$, $\mathbf i\cdot\mathbf j = 0$ (merőleges egységvektorok). Kifejtve: $\mathbf a\cdot\mathbf b = a_1b_1\mathbf i^2 + (a_1b_2 + a_2b_1)\mathbf i\mathbf j + a_2b_2\mathbf j^2 = a_1b_1 + a_2b_2$.
--- tetel Ha $\mathbf v(v_1; v_2)$, akkor a $+90°$-kal elforgatott vektor $\mathbf v'(-v_2; v_1)$.
proof:
$|\mathbf v'| = \sqrt{v_2^2 + v_1^2} = |\mathbf v|$, és $\mathbf v\cdot\mathbf v' = -v_1v_2 + v_2v_1 = 0$, tehát merőlegesek és egyenlő hosszúak. Az irány pozitív (óramutatóval ellentétes): pl. $\mathbf i(1;0)$ képe $\mathbf j(0;1)$.
--- alk
- Fizika: erő, sebesség, elmozdulás; munka $W = \mathbf F\cdot\mathbf s$.
- Geometria: koszinusztétel bizonyítása, merőlegesség vizsgálata, szögszámítás koordinátákból.
--- tort
William Rowan Hamilton és Hermann Grassmann (XIX. sz.) – a vektoralgebra megalapozása; a „vektor" szó Hamiltontól származik.
--- feladat
Q: Adott $A(1;1)$, $B(4;5)$, $C(5;-2)$. Derékszögű-e az $ABC$ háromszög?
S: $\vec{AB} = (3;4)$, $\vec{AC} = (4;-3)$.
S: $\vec{AB}\cdot\vec{AC} = 12 - 12 = 0$, tehát $A$-nál derékszög van.

=== TETEL 19
title: Szakaszok és egyenesek a koordinátasíkon. Párhuzamos és merőleges egyenesek. Elsőfokú egyenlőtlenségek, egyenletrendszerek grafikus megoldása.
--- vazlat
Irányvektor, normálvektor, irányszög, meredekség → egyenes egyenletei (normálvektoros, irányvektoros, meredekséges) → párhuzamosság, merőlegesség feltételei → metszéspont → pont és egyenes távolsága → félsíkok, egyenlőtlenség-rendszer grafikus megoldása (lineáris programozás).
--- def Meredekség
Az egyenes irányszögének tangense: $m = \tg\alpha = \frac{v_2}{v_1}$ (ha $v_1 \ne 0$).
--- def Normálvektor
Az egyenesre merőleges, nullvektortól különböző vektor.
--- tetel A $P_0(x_0;y_0)$ ponton átmenő, $\mathbf n(A;B)$ normálvektorú egyenes egyenlete: $Ax + By = Ax_0 + By_0$.
proof:
$P(x;y)$ pontosan akkor van az egyenesen, ha $\vec{P_0P} = (x - x_0; y - y_0)$ merőleges $\mathbf n$-re (vagy nullvektor), azaz $\mathbf n\cdot\vec{P_0P} = 0$: $A(x - x_0) + B(y - y_0) = 0$, ami átrendezve a kívánt alak.
--- tetel Két (nem függőleges) egyenes pontosan akkor merőleges, ha $m_1m_2 = -1$.
proof:
Irányvektoraik $(1; m_1)$ és $(1; m_2)$. Merőlegesek $\iff$ skaláris szorzatuk 0: $1 + m_1m_2 = 0 \iff m_1m_2 = -1$.
--- tetel Az $A(a_1;a_2)$ és $B(b_1;b_2)$ szakasz felezőpontja $F\left(\frac{a_1+b_1}{2}; \frac{a_2+b_2}{2}\right)$; az $A$-hoz közelebbi harmadolópont $H\left(\frac{2a_1+b_1}{3}; \frac{2a_2+b_2}{3}\right)$.
proof:
Helyvektorokkal: $\mathbf f = \mathbf a + \frac12\vec{AB} = \mathbf a + \frac12(\mathbf b - \mathbf a) = \frac{\mathbf a + \mathbf b}{2}$. Hasonlóan $\mathbf h = \mathbf a + \frac13(\mathbf b - \mathbf a) = \frac{2\mathbf a + \mathbf b}{3}$. A koordináták a helyvektor koordinátái.
--- tetel Minden lineáris függvény grafikonja egyenes, de nem minden egyenes lineáris függvény grafikonja.
proof:
Az $f(x) = mx + b$ grafikonja az $y = mx + b$ egyenletű, $(0;b)$ ponton átmenő, $(1;m)$ irányvektorú egyenes. Az $x = c$ egyenes viszont nem függvénygrafikon, mert az $x = c$ helyhez végtelen sok $y$ tartozna.
--- alk
- Lineáris programozás: termelés optimalizálása korlátok mellett; egyenletes mozgás grafikonja; lineáris függvények.
--- tort
René Descartes (1637, *La Géométrie*) és Pierre de Fermat – a koordinátageometria megalapítói.
--- feladat
Q: Ábrázolja az $x \ge 0$, $y \ge 0$, $x + 2y \le 8$, $3x + y \le 9$ egyenlőtlenségrendszer megoldáshalmazát, és adja meg az $x + y$ maximumát!
S: A megoldáshalmaz egy négyszög, csúcsai $(0;0)$, $(3;0)$, $(2;3)$, $(0;4)$ (a $(2;3)$ a két egyenes metszéspontja).
S: A célfüggvény a csúcsokban: $0, 3, 5, 4$ → maximum $5$, a $(2;3)$ pontban.

=== TETEL 20
title: A kör és a parabola elemi úton és a koordinátasíkon. Kör és egyenes, parabola és egyenes kölcsönös helyzete. Másodfokú egyenlőtlenségek grafikus megoldása.
--- vazlat
Kör egyenlete (levezetés) → általános alakból középpont, sugár → kör és egyenes kölcsönös helyzete → érintő → parabola definíciója, tengelyponti egyenlete → másodfokú függvény grafikonja mint parabola → másodfokú egyenlőtlenségek grafikus megoldása.
--- def Parabola
Azon pontok halmaza a síkban, amelyek egy adott ponttól (fókusz) és egy rá nem illeszkedő egyenestől (vezéregyenes) egyenlő távolságra vannak.
--- def Kör érintője
Olyan egyenes, amelynek a körrel pontosan egy közös pontja van; merőleges az érintési pontba húzott sugárra.
--- def A parabola érintője
Az az egyenes, amelynek a parabolával egy közös pontja van, és nem párhuzamos a parabola tengelyével.
--- tetel A $K(u;v)$ középpontú, $r$ sugarú kör egyenlete: $(x-u)^2 + (y-v)^2 = r^2$.
proof:
$P(x;y)$ a körön van $\iff |KP| = r \iff \sqrt{(x-u)^2 + (y-v)^2} = r$. Mindkét oldal nemnegatív, így a négyzetre emelés ekvivalens átalakítás: $(x-u)^2 + (y-v)^2 = r^2$.
--- tetel A $F(0;\frac p2)$ fókuszú, $y = -\frac p2$ vezéregyenesű parabola egyenlete: $y = \frac{1}{2p}x^2$.
proof:
$P(x;y)$ távolsága a fókusztól $\sqrt{x^2 + \left(y - \frac p2\right)^2}$, a vezéregyenestől $\left|y + \frac p2\right|$. Ezek egyenlők; négyzetre emelve: $x^2 + y^2 - py + \frac{p^2}{4} = y^2 + py + \frac{p^2}{4}$, azaz $x^2 = 2py$, $y = \frac{1}{2p}x^2$.
--- tetel Kör és egyenes, illetve parabola és egyenes kölcsönös helyzete: a két egyenletből kapott másodfokú egyenlet diszkriminánsa szerint $D > 0$: két közös pont (metsző), $D = 0$: egy közös pont (érintő), $D < 0$: nincs közös pont.
proof:
A közös pontok koordinátái az egyenletrendszer megoldásai. Az egyenes egyenletéből az egyik változót kifejezve és behelyettesítve egy másodfokú egyenletet kapunk (a tengellyel párhuzamos egyenes esetét kivéve, az egyetlen metszéspontot ad), amelynek gyökei száma a diszkrimináns előjelétől függ; minden gyökhöz pontosan egy közös pont tartozik.
--- alk
- Parabolaantenna, reflektor (a fókuszba gyűjti / onnan párhuzamosan veri vissza a sugarakat), ferde hajítás pályája, hidak íve.
--- tort
Apollóniosz (i. e. III. sz.) írta le a kúpszeleteket; a „parabola" nevet is ő adta.
--- feladat
Q: Oldja meg grafikusan: $x^2 - 2x - 3 < 0$.
S: Az $y = x^2 - 2x - 3 = (x-1)^2 - 4$ parabola felfelé nyílik, zérushelyei $-1$ és $3$.
S: A parabola az $x$-tengely alatt van: $-1 < x < 3$.

=== TETEL 21
title: Térelemek távolsága és szöge. Térbeli alakzatok. Felszín- és térfogatszámítás.
--- vazlat
Térelemek kölcsönös helyzete → távolságok (pont–sík, kitérő egyenesek) → szögek (egyenes–sík, két sík, kitérő egyenesek) → testek osztályozása → felszín, térfogat képletei → Cavalieri-elv.
--- def Kitérő egyenesek szöge
Egy tetszőleges ponton át mindkettővel párhuzamosan húzott egyenesek szöge.
--- def Egyenes és sík szöge
Az egyenes és a síkra eső merőleges vetületének szöge (ha az egyenes merőleges a síkra: $90°$).
--- tetel A gúla térfogata $V = \frac{T_a m}{3}$.
proof:
Egy háromszög alapú hasáb felbontható három gúlára (tetraéderre), amelyek közül bármely kettőnek egyenlő területű alapja és egyenlő magassága van. A Cavalieri-elv szerint (egyenlő területű alap, egyenlő magasság ⇒ egyenlő térfogat) ezek térfogata egyenlő, így mindegyik a hasáb harmada: $\frac{T_am}{3}$. Tetszőleges gúla háromszög alapúakra bontható.
--- tetel A kúp palástjának területe $P = r\pi a$ ($a$ az alkotó).
proof:
A palást kiterítve $a$ sugarú körcikk, ívhossza az alapkör kerülete, $2r\pi$. A körcikk területe arányos az ívhosszal: $P = \dfrac{2r\pi}{2a\pi}\cdot a^2\pi = r\pi a$.
--- tetel A gömb térfogata $V = \dfrac{4r^3\pi}{3}$.
proof:
A gömb az $f(x) = \sqrt{r^2 - x^2}$ ($-r \le x \le r$) félkör $x$ tengely körüli megforgatásával keletkezik. Forgástest térfogata: $V = \pi\int_{-r}^{r}(r^2 - x^2)\,dx = \pi\left[r^2x - \frac{x^3}{3}\right]_{-r}^{r} = \pi\left(\frac{2r^3}{3} + \frac{2r^3}{3}\right) = \frac{4r^3\pi}{3}$.
--- tetel A csonkakúp térfogata $V = \dfrac{m\pi}{3}(R^2 + Rr + r^2)$.
proof:
Egészítsük ki kúppá: a kiegészítő kis kúp magassága $x$, a nagy kúpé $m + x$. Hasonlóság miatt $\frac{x}{m+x} = \frac rR$, ebből $x = \frac{mr}{R - r}$. $V = \frac{\pi}{3}\big(R^2(m + x) - r^2x\big) = \frac{\pi}{3}\big(R^2m + (R^2 - r^2)x\big) = \frac\pi3\big(R^2m + (R + r)mr\big) = \frac{m\pi}{3}(R^2 + Rr + r^2)$.
--- alk
- Építészet (tetőszerkezet szögei), csomagolástervezés, tartályok térfogata, földgömb (gömbfelszín).
--- tort
Arkhimédész bizonyította, hogy a gömb térfogata a köré írt henger térfogatának $\frac23$-a – ezt kérte a sírjára. Bonaventura Cavalieri (1635).
--- feladat
Q: Egy kocka élhossza 6 cm. Mekkora szöget zár be a testátló az alaplappal?
S: Alaplapátló $6\sqrt2$, testátló vetülete ez.
S: $\tg\varphi = \frac{6}{6\sqrt2} = \frac{1}{\sqrt2} \Rightarrow \varphi \approx 35{,}26°$.

=== TETEL 22
title: Területszámítás elemi úton és az integrálszámítás felhasználásával.
--- vazlat
Terület fogalma, tulajdonságai → sokszögek területe (téglalap → paralelogramma → háromszög → trapéz) → kör, körcikk → alsó és felső közelítő összegek → határozott integrál → Newton–Leibniz-tétel → görbék közötti terület.
--- def Határozott integrál
Ha $[a;b]$ minden felosztássorozatánál (a finomság 0-hoz tart) az alsó és felső közelítő összegek közös határértékhez tartanak, ez a határérték az $f$ függvény $[a;b]$-n vett határozott integrálja.
--- def Primitív függvény
$F$ az $f$ primitív függvénye egy intervallumon, ha ott $F'(x) = f(x)$.
--- tetel Háromszög területe: $T = \frac{ab\sin\gamma}{2}$.
proof:
A $b$ oldalhoz tartozó magasság $m_b = a\sin\gamma$ (a $BCD$ derékszögű háromszögből, ahol $D$ a magasság talppontja; tompa $\gamma$ esetén $\sin(180° - \gamma) = \sin\gamma$). Így $T = \frac{b\cdot m_b}{2} = \frac{ab\sin\gamma}{2}$.
--- tetel Newton–Leibniz-tétel: ha $f$ folytonos $[a;b]$-n és $F$ egy primitív függvénye, akkor $\int_a^b f(x)\,dx = F(b) - F(a)$.
proof:
(Vázlat.) Legyen $T(x) = \int_a^x f(t)\,dt$ a területfüggvény. $h > 0$-ra $\frac{T(x+h) - T(x)}{h}$ a $[x; x+h]$ intervallumon $f$ minimuma és maximuma közé esik; $h \to 0$ esetén a folytonosság miatt mindkettő $f(x)$-hez tart, így $T'(x) = f(x)$. Tehát $T$ primitív függvény, és $F = T + C$. Mivel $T(a) = 0$: $\int_a^b f = T(b) = F(b) - F(a)$.
--- tetel A háromszög területe $T = rs$ és $T = \dfrac{abc}{4R}$ ($r$ a beírt, $R$ a köré írt kör sugara, $s$ a félkerület).
proof:
$T = rs$: a beírt kör $O$ középpontját a csúcsokkal összekötve három háromszögre bontjuk, mindegyiknek magassága $r$: $T = \frac{ar}{2} + \frac{br}{2} + \frac{cr}{2} = r\cdot\frac{a+b+c}{2} = rs$. $T = \frac{abc}{4R}$: a szinusztétel szerint $\sin\gamma = \frac{c}{2R}$, így $T = \frac{ab\sin\gamma}{2} = \frac{ab}{2}\cdot\frac{c}{2R} = \frac{abc}{4R}$.
--- tetel Konvex négyszög területe $T = \dfrac{ef\sin\varphi}{2}$ ($e, f$ az átlók, $\varphi$ a szögük).
proof:
Az átlók metszéspontja négy háromszögre bontja a négyszöget, az átlódarabok $e_1, e_2$, illetve $f_1, f_2$, a szögek $\varphi$ és $180° - \varphi$ (szinuszuk egyenlő). $T = \frac{\sin\varphi}{2}(e_1f_1 + e_1f_2 + e_2f_1 + e_2f_2) = \frac{\sin\varphi}{2}(e_1 + e_2)(f_1 + f_2) = \frac{ef\sin\varphi}{2}$.
--- alk
- Fizika: megtett út = sebesség–idő grafikon alatti terület; munka; forgástestek térfogata $V = \pi\int_a^b f^2(x)\,dx$.
--- tort
Arkhimédész a parabolaszelet területét „kimerítési módszerrel" határozta meg; Newton és Leibniz kapcsolta össze a deriválással.
--- feladat
Q: Mekkora az $f(x) = \sqrt x$ grafikonja, az $x$-tengely és az $x = 4$ egyenes által határolt terület?
S: $\int_0^4 x^{\frac12}\,dx = \left[\frac23x^{\frac32}\right]_0^4 = \frac23\cdot 8 = \frac{16}{3}$.

=== TETEL 23
title: Kombinációk. Binomiális tétel, a Pascal-háromszög. A valószínűség kiszámításának kombinatorikus modellje. A hipergeometrikus eloszlás.
--- vazlat
Ismétlés nélküli és ismétléses kombináció → $\binom nk$ tulajdonságai → Pascal-háromszög → binomiális tétel → klasszikus valószínűségi modell → visszatevés nélküli mintavétel, hipergeometrikus eloszlás.
--- def Ismétlés nélküli kombináció
$n$ különböző elemből $k$ ($k \le n$) kiválasztása úgy, hogy a sorrend nem számít; száma $\binom nk = \frac{n!}{k!(n-k)!}$.
--- def Klasszikus valószínűség
Ha a kísérletnek véges sok, egyenlően valószínű kimenetele van: $P(A) = \frac{k}{n}$ (kedvező / összes).
--- tetel $\binom nk = \binom{n}{n-k}$.
proof:
Ha $n$ elemből kiválasztunk $k$-t, ezzel egyértelműen kiválasztjuk a kimaradó $n-k$ elemet is; így a $k$ elemű és az $n-k$ elemű részhalmazok kölcsönösen egyértelműen megfeleltethetők. (Képlettel: mindkettő $\frac{n!}{k!(n-k)!}$.)
--- tetel $\binom nk + \binom{n}{k+1} = \binom{n+1}{k+1}$ (Pascal-háromszög képzési szabálya).
proof:
$n+1$ elemből $k+1$-et kiválasztunk. Egy kitüntetett elem vagy benne van (a többi $k$-t a maradék $n$-ből: $\binom nk$ mód), vagy nincs (mind a $k+1$-et a maradék $n$-ből: $\binom{n}{k+1}$). Az esetek diszjunktak és lefednek mindent.
--- tetel Binomiális tétel: $(a + b)^n = \sum_{k=0}^n\binom nk a^{n-k}b^k$.
proof:
$(a+b)^n = (a+b)(a+b)\cdots(a+b)$. A kifejtésben minden tag úgy keletkezik, hogy minden tényezőből vagy $a$-t, vagy $b$-t választunk. Az $a^{n-k}b^k$ tag annyiszor fordul elő, ahányféleképpen kiválasztható az $n$ tényező közül az a $k$, amelyből $b$-t veszünk: $\binom nk$.
--- tetel $n$ különböző elem $k$-adosztályú ismétlés nélküli kombinációinak száma $\binom nk = \dfrac{n!}{k!(n-k)!}$.
proof:
A $k$-adosztályú ismétlés nélküli variációk száma $\frac{n!}{(n-k)!}$. Minden kiválasztott $k$ elemű részhalmaz $k!$-féle sorrendben szerepel a variációk között, így a sorrend nélküli kiválasztások száma $\frac{n!}{(n-k)!\,k!}$.
--- tetel Hipergeometrikus eloszlás: ha $N$ elemből $K$ megjelölt, és visszatevés nélkül $n$-et húzunk, akkor $P(X = k) = \dfrac{\binom Kk\binom{N-K}{n-k}}{\binom Nn}$; várható értéke $n\frac KN$.
proof:
Klasszikus modell: az összes kiválasztás $\binom Nn$, egyenlően valószínűek. Kedvező, ha a $K$ megjelöltből $k$-t ($\binom Kk$ mód) és a többi $N - K$ elemből $n - k$-t ($\binom{N-K}{n-k}$ mód) választunk; a szorzási szabály szerint ezek szorzata a kedvező esetek száma. (A várható értéket elég kimondani.)
--- alk
- Lottó esélyei, minőségellenőrzés (selejtes termékek mintában), kártyajátékok.
--- tort
Blaise Pascal (1654) és Pierre de Fermat levelezése a szerencsejátékokról – a valószínűségszámítás születése. A háromszöget Kínában (Jang Huj, XIII. sz.) már ismerték.
--- feladat
Q: Egy 32 lapos magyar kártyából 4 lapot húzunk. Mekkora a valószínűsége, hogy pontosan 2 piros lesz köztük (8 piros van)?
S: $P = \dfrac{\binom82\binom{24}{2}}{\binom{32}{4}} = \dfrac{28\cdot 276}{35\,960}$.
S: $= \dfrac{7728}{35\,960} \approx 0{,}215$.

=== TETEL 24
title: Permutációk, variációk. A binomiális eloszlás. A valószínűség kiszámításának geometriai modellje.
--- vazlat
Ismétlés nélküli és ismétléses permutáció → variációk → visszatevéses mintavétel, binomiális eloszlás, várható érték → geometriai valószínűség.
--- def Ismétlés nélküli permutáció
$n$ különböző elem egy sorba rendezése; száma $n!$.
--- def Binomiális eloszlás
$X$ binomiális eloszlású ($n$, $p$ paraméterekkel), ha $P(X = k) = \binom nk p^k(1-p)^{n-k}$, $k = 0, 1, \dots, n$.
--- tetel $n$ különböző elem permutációinak száma $n!$.
proof:
Teljes indukcióval: $n = 1$-re 1 sorrend van. Ha $k$ elem $k!$-féleképpen rendezhető, akkor $k+1$ elemnél az új elemet a $k$ elem bármely sorrendjébe $k+1$ helyre tehetjük (elejére, végére, bármely két elem közé), így $(k+1)\cdot k! = (k+1)!$ sorrend van.
--- tetel $n$ elem $k$-adosztályú ismétlés nélküli variációinak száma $\frac{n!}{(n-k)!}$.
proof:
Az első helyre $n$, a másodikra $n-1$, …, a $k$-adikra $n - k + 1$ elem közül választhatunk. A szorzási szabály szerint $n(n-1)\cdots(n-k+1) = \frac{n!}{(n-k)!}$.
--- tetel Binomiális eloszlásnál $P(X = k) = \binom nk p^k(1-p)^{n-k}$.
proof:
Egy adott sorozat, amelyben pontosan meghatározott $k$ helyen van siker és $n-k$ helyen kudarc, a kísérletek függetlensége miatt $p^k(1-p)^{n-k}$ valószínűségű. A $k$ sikeres hely $\binom nk$-féleképpen választható ki, ezek egymást kizáró események, így valószínűségeik összeadódnak.
--- tetel A binomiális eloszlás várható értéke $E(X) = np$, szórása $D(X) = \sqrt{np(1-p)}$.
proof:
(Kimondás elég.) Szemléletesen: $n$ független kísérletben mindegyik $p$ valószínűséggel sikeres, ezért átlagosan $np$ siker várható; $X$ felírható $n$ darab 0–1 értékű, $p$ várható értékű változó összegeként.
--- alk
- Sorbaállítás, rendszámok, PIN-kódok (ismétléses variáció: $10^4$), tesztek tippelése (binomiális), céltábla-találat (geometriai).
--- tort
Jakob Bernoulli (*Ars Conjectandi*, 1713) – a binomiális eloszlás és a nagy számok törvénye. Buffon tűproblémája (1777) – geometriai valószínűség, $\pi$ közelítése.
--- feladat
Q: Egy 10 kérdéses tesztben minden kérdésnél 4 válasz közül 1 helyes. Ha minden választ tippelünk, mekkora a valószínűsége, hogy pontosan 5 lesz helyes?
S: $n = 10$, $p = 0{,}25$: $P = \binom{10}{5}0{,}25^5\cdot 0{,}75^5$.
S: $= 252\cdot 0{,}000977\cdot 0{,}2373 \approx 0{,}0584$.

=== TETEL 25
title: Bizonyítási módszerek és bemutatásuk tételek bizonyításában.
--- vazlat
Tétel szerkezete (feltétel, állítás), megfordítás → direkt bizonyítás → indirekt bizonyítás → teljes indukció → skatulya-elv → konstrukció, ellenpélda (cáfolat) → logikai szita, kombinatorikus bizonyítás.
--- def Indirekt bizonyítás
Feltesszük az állítás tagadását, és ebből ellentmondásra jutunk; így a tagadás hamis, az állítás igaz.
--- def Teljes indukció
Ha egy állítás igaz $n = 1$-re, és bármely $k$-ra igaz voltából következik $k+1$-re is, akkor minden pozitív egészre igaz.
--- tetel (Direkt) Páratlan szám négyzete páratlan.
proof:
Legyen $n = 2k + 1$. Ekkor $n^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1$, ami páratlan.
--- tetel (Indirekt) A prímszámok száma végtelen.
proof:
Tegyük fel, hogy véges sok van: $p_1, \dots, p_n$. Az $N = p_1\cdots p_n + 1$ számnak van prímosztója, de egyik $p_i$ sem osztja (maradék 1). Ellentmondás.
--- tetel (Teljes indukció) $1 + 2 + \dots + n = \frac{n(n+1)}{2}$.
proof:
$n = 1$: $1 = \frac{1\cdot 2}{2}$ ✓. Ha $k$-ra igaz, akkor $1 + \dots + k + (k+1) = \frac{k(k+1)}{2} + (k+1) = \frac{(k+1)(k+2)}{2}$, ami a képlet $k+1$-re.
--- tetel (Skatulya-elv) Bármely 5 egész szám közül kiválasztható kettő, amelyek különbsége osztható 4-gyel.
proof:
4-gyel osztva 4-féle maradék lehet. 5 szám esetén két számnak ugyanaz a maradéka (skatulya-elv), különbségük osztható 4-gyel.
--- alk
- Ellenpélda: „minden $n^2 + n + 41$ prím" – hamis, $n = 40$-re $41^2$.
- Számítástechnika: algoritmusok helyességének bizonyítása (indukció, invariáns).
--- tort
Eukleidész *Elemek* – az axiomatikus felépítés mintája; a teljes indukciót Pascal és Jakob Bernoulli használta tudatosan.
--- feladat
Q: Bizonyítsa be, hogy $\sqrt3$ irracionális!
S: Indirekt: $\sqrt3 = \frac pq$, $\mathrm{lnko}(p,q) = 1$, ekkor $3q^2 = p^2$, így $3 \mid p$, $p = 3k$.
S: $3q^2 = 9k^2 \Rightarrow q^2 = 3k^2$, így $3 \mid q$. Ellentmondás (közös osztó 3).
