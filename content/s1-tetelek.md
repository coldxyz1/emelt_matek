=== TETEL 1
title: Halmazok, halmazműveletek. Nevezetes ponthalmazok a síkban és a térben.
--- vazlat
Halmaz alapfogalom → részhalmaz, üres halmaz → műveletek (unió, metszet, különbség, komplementer) és tulajdonságaik → De Morgan → számosság, logikai szita → nevezetes ponthalmazok (kör, gömb, felezőmerőleges, szögfelező, parabola…).
--- def Részhalmaz
$A \subseteq B$, ha $A$ minden eleme $B$-nek is eleme. Valódi részhalmaz: $A \subseteq B$ és $A \ne B$.
--- def Halmazműveletek
Unió: $A \cup B = \{x \mid x \in A \lor x \in B\}$. Metszet: $A \cap B = \{x \mid x \in A \land x \in B\}$. Különbség: $A \setminus B = \{x \mid x \in A \land x \notin B\}$. Komplementer (alaphalmaz $H$): $\bar A = H \setminus A$.
--- def Kör, gömb
A kör azon pontok halmaza a síkban, amelyek egy adott ponttól (középpont) adott távolságra (sugár) vannak. A gömb ugyanez a térben.
--- tetel Az $n$ elemű halmaz részhalmazainak száma $2^n$.
Minden részhalmaz megadható úgy, hogy az $n$ elem mindegyikéről eldöntjük: benne van-e (2 lehetőség).
proof:
Az elemeket sorra véve mindegyikről két döntés lehetséges (beválasztjuk / nem), és ezek a döntések függetlenek. A szorzási szabály szerint a lehetőségek száma $2\cdot 2\cdots 2 = 2^n$. Különböző döntéssorozatok különböző részhalmazt adnak, és minden részhalmaz előáll – tehát a részhalmazok száma $2^n$. (Másképp: $\binom n0 + \binom n1 + \dots + \binom nn = (1+1)^n = 2^n$ a binomiális tétel szerint.)
--- tetel De Morgan-azonosság: $\overline{A \cup B} = \bar A \cap \bar B$.
proof:
$x \in \overline{A\cup B} \iff x \notin A \cup B \iff x \notin A \land x \notin B \iff x \in \bar A \land x \in \bar B \iff x \in \bar A \cap \bar B$. Mivel mindkét irányú tartalmazás teljesül, a két halmaz egyenlő.
--- tetel A szakasz felezőmerőlegese azon pontok halmaza, amelyek a szakasz végpontjaitól egyenlő távolságra vannak.
proof:
Ha $P$ a felezőmerőlegesen van ($F$ a felezőpont): az $APF$ és $BPF$ háromszög egybevágó (két oldal: $AF = BF$, $PF$ közös, közbezárt szög $90°$), így $PA = PB$. Megfordítva: ha $PA = PB$, az $APB$ háromszög egyenlő szárú, a $P$-ből húzott súlyvonal egyben magasság, tehát $P$ rajta van $AB$ felezőmerőlegesén.
--- alk
- Számhalmazok kapcsolata ($\mathbb{N} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R}$), egyenletek megoldáshalmaza, értelmezési tartomány.
- Logikai szita szöveges feladatokban; adatbázis-lekérdezések (AND, OR).
- Ponthalmazok: háromszög köré írt köre (felezőmerőlegesek), beírt köre (szögfelezők), szerkesztések.
--- tort
Georg Cantor (1845–1918) alapozta meg a halmazelméletet; John Venn (1834–1923) nevéhez fűződik a Venn-diagram.
--- feladat
Q: Egy 32 fős osztályban 20-an kosaraznak, 15-en fociznak, 9-en mindkettőt. Hányan nem sportolnak a kettő közül egyiket sem?
S: $|K \cup F| = 20 + 15 - 9 = 26$.
S: Egyiket sem: $32 - 26 = 6$ fő.

=== TETEL 2
title: Racionális és irracionális számok. Műveletek a racionális és irracionális számok halmazán. Közönséges törtek és tizedes törtek. Halmazok számossága.
--- vazlat
Számkörbővítés ($\mathbb N \to \mathbb Z \to \mathbb Q \to \mathbb R$) → racionális szám, tizedes tört alakja → irracionális számok, $\sqrt2$ irracionalitása → műveleti zártság → számosság: véges, megszámlálhatóan végtelen ($\mathbb Q$), kontinuum ($\mathbb R$).
--- def Racionális szám
Felírható $\frac{p}{q}$ alakban, ahol $p \in \mathbb{Z}$, $q \in \mathbb{Z}^+$.
--- def Irracionális szám
Olyan valós szám, amely nem racionális (tizedes tört alakja végtelen, nem szakaszos).
--- def Azonos számosság
Két halmaz azonos számosságú, ha elemeik között kölcsönösen egyértelmű megfeleltetés létesíthető.
--- tetel $\sqrt{2}$ irracionális.
proof:
Indirekt: tegyük fel, hogy $\sqrt2 = \frac pq$, ahol $p, q$ pozitív egészek, relatív prímek (a tört tovább nem egyszerűsíthető). Négyzetre emelve $2q^2 = p^2$, így $p^2$ páros, ezért $p$ is páros: $p = 2k$. Ekkor $2q^2 = 4k^2$, $q^2 = 2k^2$, tehát $q$ is páros. Így $p$ és $q$ közös osztója a 2 – ellentmondás. Tehát $\sqrt2$ irracionális.
--- tetel Minden racionális szám tizedes tört alakja véges vagy végtelen szakaszos.
proof:
$\frac pq$ tizedes tört alakját maradékos osztással kapjuk. Minden lépésben a maradék $0, 1, \ldots, q-1$ valamelyike. Ha a maradék 0, a tört véges. Ha sosem 0, legfeljebb $q-1$ lépésen belül egy maradék ismétlődik (skatulya-elv), és onnantól az osztás ugyanúgy folytatódik: a jegyek szakaszosan ismétlődnek.
--- tetel A racionális számok halmaza megszámlálhatóan végtelen.
proof:
A pozitív törteket táblázatba rendezzük ($i$-edik sor, $j$-edik oszlop: $\frac ij$), és átlósan haladva (Cantor-féle átlós eljárás), a már szerepelt értékeket kihagyva, sorszámot rendelünk mindegyikhez. Így minden pozitív racionális szám sorra kerül; a 0-t és a negatívokat váltakozva beillesztve $\mathbb Q$ elemei sorozatba rendezhetők, azaz $\mathbb Q$ számossága megegyezik $\mathbb N$-ével.
--- alk
- Közelítő értékek, kerekítés; $\pi$, $e$, $\sqrt2$ a geometriában (négyzet átlója).
- Szakaszos tizedes tört átírása törtté: $0{,}\dot{3}\dot{6} = \frac{36}{99} = \frac{4}{11}$ (mértani sor összege).
--- tort
A püthagoreusok (i. e. V. sz.) fedezték fel az összemérhetetlen szakaszokat; Cantor bizonyította, hogy $\mathbb R$ nem megszámlálható.
--- feladat
Q: Írja fel közönséges tört alakban: $1{,}2\dot{7}$.
S: $x = 1{,}2777\ldots$, $10x = 12{,}777\ldots$, $100x = 127{,}777\ldots$
S: $100x - 10x = 115 \Rightarrow x = \frac{115}{90} = \frac{23}{18}$.

=== TETEL 3
title: Oszthatóság, maradékos osztás, prímszámok, számrendszerek. A számelmélet alaptétele.
--- vazlat
Osztó, többszörös → maradékos osztás → prím, összetett → számelmélet alaptétele → prímek száma végtelen → lnko, lkkt → oszthatósági szabályok → számrendszerek, átváltás.
--- def Osztó
$a \mid b$ ($a$ osztója $b$-nek), ha létezik $c \in \mathbb Z$, hogy $b = ac$.
--- def Prímszám
Olyan pozitív egész, amelynek pontosan két pozitív osztója van (1 és önmaga).
--- def Relatív prím
Két egész szám relatív prím, ha legnagyobb közös osztójuk 1.
--- tetel A prímszámok száma végtelen.
proof:
Indirekt: tegyük fel, hogy véges sok prím van: $p_1, p_2, \ldots, p_n$. Tekintsük az $N = p_1p_2\cdots p_n + 1$ számot. $N > 1$, tehát van prímosztója, ami a feltevés szerint valamelyik $p_i$. De $p_i \mid p_1\cdots p_n$ és $p_i \mid N$, így $p_i \mid N - p_1\cdots p_n = 1$, ami lehetetlen. Ellentmondás, tehát végtelen sok prím van. (Eukleidész)
--- tetel A számelmélet alaptétele: minden 1-nél nagyobb egész felbontható prímszámok szorzatára, és ez a felbontás a tényezők sorrendjétől eltekintve egyértelmű.
proof:
Létezés (vázlat): ha $n$ prím, kész; ha összetett, $n = ab$, $1 < a, b < n$, és ezeket tovább bontjuk; a tényezők csökkennek, így véges sok lépésben prímekhez jutunk. (Az egyértelműség bizonyítását nem kéri a követelmény, de kimondandó.)
--- tetel Egy szám pontosan akkor osztható 3-mal (9-cel), ha számjegyeinek összege osztható 3-mal (9-cel).
proof:
Legyen $n = a_k10^k + \dots + a_1 10 + a_0$. Mivel $10^i - 1 = 99\ldots9$ osztható 9-cel, $n = (a_k + \dots + a_0) + a_k(10^k - 1) + \dots + a_1(10 - 1)$. A második rész osztható 9-cel (így 3-mal is), ezért $n$ és a jegyösszeg 9-cel (3-mal) osztva ugyanazt a maradékot adja.
--- alk
- Törtek egyszerűsítése (lnko), közös nevező (lkkt), titkosítás (RSA – nagy prímek szorzata).
- Számrendszerek: kettes rendszer a számítógépben, 16-os a színkódokban.
--- tort
Eukleidész (i. e. 300 k.): prímek végtelensége, euklideszi algoritmus. Eratoszthenész szitája.
--- feladat
Q: Írja fel a $2026$-ot kettes számrendszerben!
S: $2026 = 1024 + 512 + 256 + 128 + 64 + 32 + 8 + 2$.
S: $2026_{10} = 11111101010_2$.

=== TETEL 4
title: A matematikai logika elemei. Logikai műveletek. Állítás és megfordítása. Szükséges és elégséges feltétel.
--- vazlat
Állítás, igazságérték → negáció, konjunkció, diszjunkció, implikáció, ekvivalencia (igazságtáblák) → kvantorok, tagadásuk → tétel és megfordítása → szükséges és elégséges feltétel → kapcsolat a halmazműveletekkel.
--- def Implikáció
$A \Rightarrow B$ („ha $A$, akkor $B$") csak akkor hamis, ha $A$ igaz és $B$ hamis.
--- def Szükséges és elégséges feltétel
Ha $A \Rightarrow B$ igaz, akkor $A$ elégséges feltétele $B$-nek, $B$ szükséges feltétele $A$-nak. Ha $A \Leftrightarrow B$, akkor szükséges és elégséges.
--- tetel De Morgan-azonosságok: $\neg(A \land B) \equiv \neg A \lor \neg B$ és $\neg(A \lor B) \equiv \neg A \land \neg B$.
proof:
Igazságtáblával: a négy lehetséges $(A, B)$ igazságérték-párra ($ii, ih, hi, hh$) mindkét oldal értéke rendre $h, i, i, i$ (első azonosság), illetve $h, h, h, i$ (második) – minden esetben megegyeznek.
--- tetel Az implikáció egyenértékű a kontrapozíciójával: $(A \Rightarrow B) \equiv (\neg B \Rightarrow \neg A)$.
proof:
$A \Rightarrow B$ hamis $\iff A$ igaz és $B$ hamis. $\neg B \Rightarrow \neg A$ hamis $\iff \neg B$ igaz és $\neg A$ hamis $\iff B$ hamis és $A$ igaz. A két feltétel azonos, így az igazságtáblák megegyeznek. (Ezen alapul az indirekt bizonyítás egyik formája.)
--- alk
- Tételek és megfordításaik: Pitagorasz-tétel és megfordítása, Thalész-tétel és megfordítása.
- Logikai áramkörök (ÉS, VAGY, NEM kapuk), programozás (if-feltételek), adatbázis-keresés.
--- tort
Arisztotelész (i. e. IV. sz.): a formális logika megalapozója; George Boole (1815–1864): a logika algebrai tárgyalása.
--- feladat
Q: Igaz-e: „Egy négyszög akkor és csak akkor paralelogramma, ha átlói felezik egymást"? Fogalmazza meg két implikációként!
S: „Ha paralelogramma, akkor az átlók felezik egymást" – igaz.
S: „Ha az átlók felezik egymást, akkor paralelogramma" – igaz. Tehát az ekvivalencia igaz: szükséges és elégséges feltétel.

=== TETEL 5
title: Hatványozás, az $n$-edik gyök, hatványfüggvények és a négyzetgyökfüggvény.
--- vazlat
Pozitív egész kitevő → azonosságok → 0, negatív egész, racionális kitevő (permanencia elv) → $n$-edik gyök, azonosságok → hatványfüggvények ($x^2, x^3, x^{-1}$), $\sqrt x$ jellemzése.
--- def Hatvány
$a^n = a\cdot a\cdots a$ ($n$ tényező, $n \in \mathbb Z^+$); $a^0 = 1$ ($a \ne 0$); $a^{-n} = \frac{1}{a^n}$ ($a \ne 0$); $a^{p/q} = \sqrt[q]{a^p}$ ($a > 0$, $q \ge 2$).
--- def $n$-edik gyök
Páros $n$-re $\sqrt[n]{a}$ ($a \ge 0$) az a nemnegatív szám, amelynek $n$-edik hatványa $a$. Páratlan $n$-re az az egyetlen valós szám, amelynek $n$-edik hatványa $a$.
--- tetel Azonos alapú hatványok szorzata: $a^n\cdot a^m = a^{n+m}$ ($n, m \in \mathbb Z^+$).
proof:
$a^n a^m = \underbrace{a\cdots a}_{n}\cdot\underbrace{a\cdots a}_{m} = \underbrace{a\cdots a}_{n+m} = a^{n+m}$ a szorzás asszociativitása miatt.
--- tetel $\sqrt[n]{a}\cdot\sqrt[n]{b} = \sqrt[n]{ab}$ ($a, b \ge 0$).
proof:
A bal oldal nemnegatív, és $n$-edik hatványa $\left(\sqrt[n]a\sqrt[n]b\right)^n = \left(\sqrt[n]a\right)^n\left(\sqrt[n]b\right)^n = ab$ (szorzat hatványozása). Mivel $\sqrt[n]{ab}$ az egyetlen nemnegatív szám, amelynek $n$-edik hatványa $ab$, a két oldal egyenlő.
--- alk
- Normálalak (csillagászat, atomfizika: $6\cdot10^{23}$).
- Hasonló testek térfogataránya ($\lambda^3$), terület ($\lambda^2$); képletek átrendezése.
--- tort
Nicolas Chuquet (XV. sz.) használt először negatív kitevőt; a $\sqrt{\ }$ jel Christoph Rudolff (1525) nevéhez kötődik.
--- feladat
Q: Hozza egyszerűbb alakra ($a > 0$): $\dfrac{a^{\frac23}\cdot\sqrt{a}}{\sqrt[3]{a^{-1}}}$.
S: $= a^{\frac23 + \frac12 - (-\frac13)} = a^{\frac46 + \frac36 + \frac26} = a^{\frac32} = a\sqrt a$.

=== TETEL 6
title: A logaritmus. Az exponenciális és a logaritmusfüggvény. Az inverz függvény.
--- vazlat
Exponenciális függvény jellemzése → logaritmus definíciója → azonosságok bizonyítással → áttérés más alapra → logaritmusfüggvény mint az exponenciális inverze → alkalmazások.
--- def Logaritmus
$\log_a b$ ($a > 0$, $a \ne 1$, $b > 0$) az a kitevő, amelyre $a$-t emelve $b$-t kapjuk: $a^{\log_a b} = b$.
--- def Inverz függvény
Ha $f$ kölcsönösen egyértelmű, inverze az a $g$ függvény, amelyre $D_g = R_f$ és $g(f(x)) = x$ minden $x \in D_f$-re.
--- tetel $\log_a(xy) = \log_a x + \log_a y$ ($x, y > 0$).
proof:
A definíció szerint $x = a^{\log_a x}$ és $y = a^{\log_a y}$. Ezért $xy = a^{\log_a x}\cdot a^{\log_a y} = a^{\log_a x + \log_a y}$. Másrészt $xy = a^{\log_a(xy)}$. Az exponenciális függvény kölcsönösen egyértelmű, így a kitevők egyenlők: $\log_a(xy) = \log_a x + \log_a y$.
--- tetel $\log_a x^k = k\log_a x$ ($x > 0$, $k \in \mathbb R$).
proof:
$x^k = \left(a^{\log_a x}\right)^k = a^{k\log_a x}$, másrészt $x^k = a^{\log_a x^k}$. A kitevők egyenlők.
--- tetel Áttérés más alapra: $\log_a b = \dfrac{\log_c b}{\log_c a}$.
proof:
$b = a^{\log_a b}$. Vegyük mindkét oldal $c$ alapú logaritmusát: $\log_c b = \log_c a^{\log_a b} = \log_a b\cdot\log_c a$. Mivel $a \ne 1$, $\log_c a \ne 0$, oszthatunk vele.
--- alk
- Hangerősség (decibel), földrengés (Richter-skála), pH-érték, kamatos kamatnál az idő kiszámítása, radioaktív bomlás.
--- tort
John Napier (1614) és Jost Bürgi vezette be; Henry Briggs készítette az első 10-es alapú logaritmustáblát. A logarléc évszázadokig a mérnökök számológépe volt.
--- feladat
Q: Oldja meg: $\lg x + \lg(x - 3) = 1$.
S: Kikötés: $x > 3$. $\lg(x(x-3)) = 1 \Rightarrow x^2 - 3x - 10 = 0$.
S: $x = 5$ vagy $x = -2$; csak $x = 5$ felel meg.

=== TETEL 7
title: Másodfokú egyenletek és egyenlőtlenségek. Másodfokúra visszavezethető egyenletek. Ekvivalens átalakítások, hamis gyök, gyökvesztés.
--- vazlat
Általános alak → megoldóképlet levezetése → diszkrimináns → gyöktényezős alak, Viète-formulák → másodfokú egyenlőtlenség → visszavezethető egyenletek (magasabb fokú, gyökös, exponenciális) → ekvivalencia.
--- def Másodfokú egyenlet
$ax^2 + bx + c = 0$ alakra hozható egyenlet, ahol $a \ne 0$.
--- def Ekvivalens átalakítás
Olyan átalakítás, amely nem változtatja meg az egyenlet megoldáshalmazát (az alaphalmazon).
--- tetel Megoldóképlet: $x_{1,2} = \dfrac{-b \pm\sqrt{b^2 - 4ac}}{2a}$, ha $b^2 - 4ac \ge 0$.
proof:
Teljes négyzetté alakítás: $a\left(x^2 + \frac ba x\right) + c = 0 \Rightarrow a\left[\left(x + \frac{b}{2a}\right)^2 - \frac{b^2}{4a^2}\right] + c = 0$. Átrendezve ($a \ne 0$): $\left(x + \frac{b}{2a}\right)^2 = \dfrac{b^2 - 4ac}{4a^2}$. Ha $D = b^2 - 4ac \ge 0$: $x + \frac{b}{2a} = \pm\dfrac{\sqrt D}{2a}$, ebből a képlet. Ha $D < 0$, a jobb oldal negatív, nincs valós megoldás.
--- tetel Viète-formulák: $x_1 + x_2 = -\frac ba$, $x_1x_2 = \frac ca$.
proof:
A megoldóképletből: $x_1 + x_2 = \dfrac{-b + \sqrt D - b - \sqrt D}{2a} = -\dfrac ba$; $\ x_1x_2 = \dfrac{(-b)^2 - D}{4a^2} = \dfrac{b^2 - b^2 + 4ac}{4a^2} = \dfrac ca$.
--- alk
- Hajítás pályája, téglalap területe adott kerület mellett, szöveges feladatok; másodfokú függvény szélsőértéke.
--- tort
Babiloni agyagtáblák (i. e. 2000) már tartalmaztak másodfokú feladatokat; al-Hvárizmi (IX. sz.) rendszerezte a megoldásukat.
--- feladat
Q: Oldja meg: $x^4 - 5x^2 + 4 = 0$.
S: $t = x^2 \ge 0$: $t^2 - 5t + 4 = 0 \Rightarrow t = 1$ vagy $t = 4$.
S: $x = \pm 1$, $x = \pm 2$.

=== TETEL 8
title: Leíró statisztika. Adatok ábrázolása, diagramok. Nevezetes középértékek, a szóródás mérőszámai.
--- vazlat
Adat, minta, gyakoriság, relatív gyakoriság → ábrázolás (oszlop-, kör-, doboz-diagram, hisztogram) → átlag, medián, módusz → terjedelem, szórás, kvartilisek → középértékek közötti egyenlőtlenség.
--- def Szórás
$n$ adat ($x_1, \dots, x_n$, átlag $\bar x$) szórása: $\sigma = \sqrt{\dfrac{(x_1 - \bar x)^2 + \dots + (x_n - \bar x)^2}{n}}$.
--- def Medián
A nagyság szerint rendezett adatsor középső eleme (páros számú adatnál a két középső átlaga).
--- tetel Két nemnegatív szám számtani közepe nem kisebb a mértani közepüknél: $\dfrac{a+b}{2} \ge \sqrt{ab}$; egyenlőség $\iff a = b$.
proof:
$\left(\sqrt a - \sqrt b\right)^2 \ge 0 \Rightarrow a - 2\sqrt{ab} + b \ge 0 \Rightarrow \frac{a+b}{2} \ge \sqrt{ab}$. Egyenlőség pontosan akkor, ha $\sqrt a = \sqrt b$, azaz $a = b$. (Geometriai bizonyítás: Thalész-körben a magasság $\sqrt{ab}$, a sugár $\frac{a+b}{2}$.)
--- tetel A $f(x) = \sum_{i=1}^{n}(x_i - x)^2$ kifejezés az átlagnál, $x = \bar x$-nál minimális.
proof:
$f(x) = nx^2 - 2x\sum x_i + \sum x_i^2$ másodfokú, pozitív főegyütthatójú függvény; minimumhelye $x = \dfrac{2\sum x_i}{2n} = \bar x$.
--- alk
- Közvélemény-kutatás, osztályzatok, sportstatisztika; a medián kevésbé érzékeny a kiugró adatokra (pl. jövedelmek).
--- tort
John Graunt (1662) londoni halálozási táblái; Florence Nightingale kördiagramjai (1858).
--- feladat
Q: Hogyan változik az átlag és a szórás, ha minden adatot 3-szorosára növelünk, majd 2-t hozzáadunk?
S: Átlag: $3\bar x + 2$.
S: Szórás: $3\sigma$ (az eltolás nem változtat rajta).

=== TETEL 9
title: Függvénytani alapfogalmak, függvénytulajdonságok, határérték, folytonosság. A számtani sorozat.
--- vazlat
Függvény, értelmezési tartomány, értékkészlet → monotonitás, szélsőérték, paritás, periodicitás, korlátosság → sorozat mint függvény → számtani sorozat, $a_n$ és $S_n$ képlete → határérték, folytonosság.
--- def Függvény
Az $A$ halmaz minden eleméhez a $B$ halmaz pontosan egy elemét rendelő hozzárendelés.
--- def Számtani sorozat
Olyan sorozat, amelyben bármely tag és az azt megelőző tag különbsége állandó ($d$, differencia).
--- def Sorozat határértéke
Az $(a_n)$ sorozat határértéke $A$, ha bármely $\varepsilon > 0$ esetén létezik $N$, hogy $n > N$ esetén $|a_n - A| < \varepsilon$.
--- tetel A számtani sorozat $n$-edik tagja: $a_n = a_1 + (n-1)d$.
proof:
Teljes indukcióval: $n = 1$-re $a_1 = a_1$. Ha $a_k = a_1 + (k-1)d$, akkor $a_{k+1} = a_k + d = a_1 + kd$, ami a képlet $n = k+1$ esetén.
--- tetel Az első $n$ tag összege: $S_n = \dfrac{(a_1 + a_n)n}{2}$.
proof:
Írjuk fel az összeget kétszer, egyszer növekvő, egyszer csökkenő sorrendben: $S_n = a_1 + a_2 + \dots + a_n$ és $S_n = a_n + a_{n-1} + \dots + a_1$. Az egymás alatti tagok összege mindig $a_1 + a_n$ (mert $a_{1+i} + a_{n-i} = a_1 + id + a_n - id$). Összeadva $2S_n = n(a_1 + a_n)$. (Gauss ötlete.)
--- alk
- Lineáris folyamatok (egyenletes növekedés, törlesztés), színházi széksorok, fizikai: egyenletesen gyorsuló mozgás megtett útjai.
--- tort
A legenda szerint a kisiskolás Carl Friedrich Gauss pillanatok alatt összeadta a számokat 1-től 100-ig (5050).
--- feladat
Q: Egy számtani sorozat 4. tagja 10, a 10. tagja 28. Mennyi az első 20 tag összege?
S: $6d = 18 \Rightarrow d = 3$, $a_1 = 1$.
S: $a_{20} = 58$, $S_{20} = \frac{(1 + 58)\cdot 20}{2} = 590$.
