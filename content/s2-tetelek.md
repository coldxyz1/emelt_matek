=== TETEL 10
title: Mértani sorozat, az első n tag összege, végtelen mértani sor. Kamatszámítás, gyűjtőjáradék, törlesztőrészlet. Exponenciális folyamatok a társadalomban és a természetben.
--- vazlat
Mértani sorozat definíciója → $a_n$, $S_n$ képlet bizonyítással → végtelen mértani sor → kamatos kamat, gyűjtőjáradék, törlesztés → exponenciális növekedés és csökkenés.
--- def Mértani sorozat
Olyan sorozat, amelynek első tagja nem 0, és bármely tagjának az azt megelőzőhöz viszonyított hányadosa állandó ($q$, kvóciens).
--- def Végtelen mértani sor összege
A részletösszegek sorozatának határértéke; $|q| < 1$ esetén $S = \frac{a_1}{1 - q}$.
--- def Gyűjtőjáradék, törlesztőrészlet
Gyűjtőjáradék: rendszeres, azonos összegű befizetés kamatozó számlára. Törlesztőrészlet: egy felvett hitel azonos részletekben, rendszeres időközönként történő visszafizetésének egy részlete.
--- tetel $a_n = a_1q^{n-1}$.
proof:
Teljes indukcióval: $n = 1$: $a_1 = a_1 q^0$. Ha $a_k = a_1q^{k-1}$, akkor $a_{k+1} = a_k q = a_1q^k$.
--- tetel $S_n = a_1\dfrac{q^n - 1}{q - 1}$, ha $q \ne 1$.
proof:
$S_n = a_1 + a_1q + \dots + a_1q^{n-1}$. Szorozzuk $q$-val: $qS_n = a_1q + a_1q^2 + \dots + a_1q^n$. A kettőt kivonva a közös tagok kiesnek: $qS_n - S_n = a_1q^n - a_1$, azaz $S_n(q - 1) = a_1(q^n - 1)$. $q \ne 1$ esetén osztva kapjuk a képletet. ($q = 1$ esetén $S_n = na_1$.)
--- tetel Végtelen mértani sor: $|q| < 1$ esetén $a_1 + a_1q + a_1q^2 + \dots = \dfrac{a_1}{1 - q}$.
proof:
A részletösszeg $S_n = a_1\dfrac{1 - q^n}{1 - q}$. Ha $|q| < 1$, akkor $q^n \to 0$, így $S_n \to \dfrac{a_1}{1 - q}$. A sor összege a részletösszegek határértéke. ($|q| \ge 1$ és $a_1 \ne 0$ esetén a sor divergens.)
--- tetel Törlesztőrészlet: $H$ forint hitelt $n$ egyenlő, évente (időszakonként) a végén fizetett részletben, $q = 1 + \frac{p}{100}$ kamattényezővel visszafizetve a részlet $t = H\dfrac{q^n(q - 1)}{q^n - 1}$.
proof:
$n$ időszak után a tartozás felkamatozott értéke $Hq^n$. A befizetett részletek felkamatozott értékei: az elsőé $tq^{n-1}$, …, az utolsóé $t$; összegük mértani sor: $t\dfrac{q^n - 1}{q - 1}$. A hitel akkor van visszafizetve, ha a kettő egyenlő: $Hq^n = t\dfrac{q^n - 1}{q - 1}$, ebből a képlet.
--- alk
- Kamatos kamat: $t_n = t_0(1 + p/100)^n$; hitelek, megtakarítás, értékcsökkenés.
- Népességnövekedés, baktériumtenyészet, radioaktív bomlás, hűlés; zenei hangköz (oktáv = frekvenciakétszerezés).
--- tort
A sakktábla legendája: $1 + 2 + 4 + \dots + 2^{63} = 2^{64} - 1$ búzaszem. Zénón paradoxonja (Akhilleusz és a teknős) feloldása a végtelen mértani sor.
--- feladat
Q: Évente az év elején 100 000 Ft-ot teszünk be 5%-os kamatra. Mennyi pénzünk lesz a 10. év végén?
S: $S = 100\,000\cdot 1{,}05\cdot\dfrac{1{,}05^{10} - 1}{0{,}05}$.
S: $\approx 100\,000\cdot 1{,}05\cdot 12{,}5779 \approx 1\,320\,679$ Ft.

=== TETEL 11
title: A differenciálhányados fogalma, deriválási szabályok. A differenciálszámítás alkalmazásai (érintő, függvényvizsgálat, szélsőérték-feladatok).
--- vazlat
Differenciahányados (szelő meredeksége) → differenciálhányados (érintő meredeksége, pillanatnyi sebesség) → alapfüggvények deriváltja → szabályok (összeg, szorzat, hányados, összetett) → monotonitás, szélsőérték, konvexitás → optimalizálás.
--- def Differenciálhányados
$f'(x_0) = \lim\limits_{h \to 0}\dfrac{f(x_0 + h) - f(x_0)}{h}$, ha ez a határérték létezik és véges.
--- def Helyi maximum
$f$-nek $x_0$-ban helyi maximuma van, ha $x_0$-nak van olyan környezete, amelyben $f(x) \le f(x_0)$.
--- tetel $(x^2)' = 2x$.
proof:
$\dfrac{(x+h)^2 - x^2}{h} = \dfrac{2xh + h^2}{h} = 2x + h \to 2x$, ha $h \to 0$.
--- tetel Szorzat deriváltja: $(fg)' = f'g + fg'$.
proof:
$\dfrac{f(x+h)g(x+h) - f(x)g(x)}{h} = \dfrac{f(x+h) - f(x)}{h}g(x+h) + f(x)\dfrac{g(x+h) - g(x)}{h}$ (hozzáadtuk és levontuk az $f(x)g(x+h)$ tagot). $h \to 0$ esetén az első tényező $f'(x)$-hez, $g(x+h)$ $g(x)$-hez tart (a differenciálható függvény folytonos), a második tag $f(x)g'(x)$-hez.
--- tetel Ha $f$ differenciálható $x_0$-ban és ott helyi szélsőértéke van, akkor $f'(x_0) = 0$.
proof:
Helyi maximum esetén $x_0$ közelében $f(x_0 + h) - f(x_0) \le 0$. $h > 0$-ra a differenciahányados $\le 0$, így a jobb oldali határérték $\le 0$; $h < 0$-ra $\ge 0$, a bal oldali határérték $\ge 0$. Mivel $f'(x_0)$ létezik, a két egyoldali határérték egyenlő, így $f'(x_0) = 0$. (A megfordítás nem igaz: $x^3$, $x_0 = 0$.)
--- tetel $(x^n)' = nx^{n-1}$ minden pozitív egész $n$-re.
proof:
Teljes indukcióval. $n = 1$: $(x)' = 1$, mert $\frac{(x+h) - x}{h} = 1$. Ha $(x^k)' = kx^{k-1}$, akkor a szorzat deriválási szabálya szerint $(x^{k+1})' = (x^k\cdot x)' = kx^{k-1}\cdot x + x^k\cdot 1 = (k+1)x^k$.
--- alk
- Fizika: sebesség = út deriváltja, gyorsulás = sebesség deriváltja.
- Optimalizálás: legkisebb anyagfelhasználás, maximális profit, legrövidebb idő.
--- tort
Newton (fluxió) és Leibniz (a $\frac{dy}{dx}$ jelölés) a XVII. században egymástól függetlenül dolgozták ki.
--- feladat
Q: Deriválja: $f(x) = (2x + 1)^3$ és $g(x) = \dfrac{x}{x^2 + 1}$.
S: $f'(x) = 3(2x + 1)^2\cdot 2 = 6(2x+1)^2$ (összetett függvény).
S: $g'(x) = \dfrac{1\cdot(x^2+1) - x\cdot 2x}{(x^2 + 1)^2} = \dfrac{1 - x^2}{(x^2+1)^2}$.

=== TETEL 12
title: Derékszögű háromszögekre vonatkozó tételek. A hegyesszögek szögfüggvényei. Összefüggések a hegyesszögek szögfüggvényei között. A szögfüggvények általánosítása.
--- vazlat
Pitagorasz-tétel és megfordítása → Thalész-tétel → magasságtétel, befogótétel → hegyesszögek szögfüggvényei → összefüggések ($\sin^2 + \cos^2 = 1$, pótszögek) → nevezetes szögek értékei.
--- def Szinusz, koszinusz (hegyesszögre)
Derékszögű háromszögben: $\sin\alpha = \frac{\text{szemközti befogó}}{\text{átfogó}}$, $\cos\alpha = \frac{\text{szomszédos befogó}}{\text{átfogó}}$, $\tg\alpha = \frac{\text{szemközti}}{\text{szomszédos}}$.
--- def A szögfüggvények általánosítása
Az egységkörön az $(1;0)$ pontba mutató egységvektort az origó körül $\alpha$ szöggel elforgatva kapott vektor koordinátái: $(\cos\alpha; \sin\alpha)$. Ha $\cos\alpha \ne 0$: $\tg\alpha = \frac{\sin\alpha}{\cos\alpha}$; ha $\sin\alpha \ne 0$: $\ctg\alpha = \frac{\cos\alpha}{\sin\alpha}$.
--- tetel Pitagorasz-tétel: derékszögű háromszögben $a^2 + b^2 = c^2$.
proof:
Vegyünk egy $a + b$ oldalú négyzetet, és helyezzünk el benne kétféleképpen 4 db, az adott háromszöggel egybevágó derékszögű háromszöget. Első elrendezésben a maradék terület egy $c$ oldalú négyzet (szögei $90°$-osak, mert $\alpha + \beta = 90°$): $c^2$. Második elrendezésben két négyzet marad: $a^2 + b^2$. A nagy négyzet területéből ugyanannyit vontunk le, így $a^2 + b^2 = c^2$.
--- tetel Magasságtétel: $m^2 = pq$; befogótétel: $a^2 = cp$.
proof:
Az átfogóhoz tartozó magasság a háromszöget két, az eredetihez hasonló háromszögre bontja (szögeik egyenlők: $90°$, $\alpha$, $\beta$). A két kis háromszög hasonlóságából: $\frac{m}{p} = \frac{q}{m} \Rightarrow m^2 = pq$. Az eredeti és az $a$ befogót tartalmazó kis háromszög hasonlóságából: $\frac{a}{c} = \frac{p}{a} \Rightarrow a^2 = cp$.
--- tetel $\sin^2\alpha + \cos^2\alpha = 1$ (hegyesszögre).
proof:
$\sin^2\alpha + \cos^2\alpha = \frac{a^2}{c^2} + \frac{b^2}{c^2} = \frac{a^2 + b^2}{c^2} = 1$ a Pitagorasz-tétel szerint.
--- tetel Thalész tétele: a kör átmérője fölötti kerületi szög derékszög.
proof:
$O$ középponttal $OA = OB = OC$, így az $AOC$ és $BOC$ háromszög egyenlő szárú, alapon fekvő szögeik $\alpha$, illetve $\beta$. Az $ABC$ háromszög szögösszege: $\alpha + \beta + (\alpha + \beta) = 180°$, ezért $\angle ACB = \alpha + \beta = 90°$.
--- tetel Derékszögű háromszögben a beírt kör sugara $r = \dfrac{a + b - c}{2}$.
proof:
A beírt kör a befogókat érintő pontjai és a derékszögű csúcs egy $r$ oldalú négyzetet alkot, így a derékszögű csúcsból húzott érintőszakaszok hossza $r$. A hegyesszögű csúcsokból húzott érintőszakaszok $a - r$ és $b - r$, ezek az átfogón összeadódnak (külső pontból húzott érintőszakaszok egyenlők): $c = (a - r) + (b - r)$, ebből $r = \frac{a + b - c}{2}$.
--- alk
- Távolságmérés, magasságmérés (torony, fa), lejtő meredeksége, GPS, építészet (derékszög kitűzése 3-4-5 kötéllel).
--- tort
Pitagorasz (i. e. VI. sz.); a tételt a babiloniak és az egyiptomiak már ismerték; több száz bizonyítása ismert (pl. James Garfield amerikai elnöké).
--- feladat
Q: Egy 12 m magas torony csúcsát a talajon álló megfigyelő $35°$-os emelkedési szögben látja. Milyen messze áll a toronytól?
S: $\tg 35° = \frac{12}{d} \Rightarrow d = \frac{12}{\tg 35°}$.
S: $d \approx \frac{12}{0{,}7002} \approx 17{,}14$ m.

=== TETEL 13
title: Háromszögek nevezetes vonalai, pontjai és körei.
--- vazlat
Oldalfelező merőlegesek → köré írt kör; szögfelezők → beírt kör; magasságvonalak → magasságpont; súlyvonalak → súlypont (2:1); középvonalak; Euler-egyenes.
--- def Súlyvonal
A háromszög csúcsát a szemközti oldal felezőpontjával összekötő szakasz.
--- def Középvonal
Két oldal felezőpontját összekötő szakasz.
--- tetel A háromszög oldalfelező merőlegesei egy pontban metszik egymást, amely a köré írt kör középpontja.
proof:
Az $AB$ és $BC$ felezőmerőlegese metszi egymást (nem párhuzamosak), legyen $O$. $O$ az $AB$ felezőmerőlegesén van, így $OA = OB$; a $BC$-én van, így $OB = OC$. Tehát $OA = OC$, vagyis $O$ az $AC$ felezőmerőlegesén is rajta van. $O$ mindhárom csúcstól egyenlő távolságra van: a köré írt kör középpontja.
--- tetel A középvonal párhuzamos a harmadik oldallal, és fele olyan hosszú.
proof:
Legyen $F$ az $AC$, $G$ a $BC$ felezőpontja. A $C$ középpontú, $\frac12$ arányú középpontos hasonlóság $A$-t $F$-be, $B$-t $G$-be viszi, így $AB$ képe $FG$: párhuzamos vele és fele olyan hosszú. (Vektorokkal: $\vec{FG} = \frac12\vec{CB} - \frac12\vec{CA} = \frac12\vec{AB}$.)
--- tetel A súlyvonalak egy pontban metszik egymást, és ez a pont a súlyvonalakat 2:1 arányban osztja.
proof:
Vektorokkal: a csúcsok helyvektorai $\mathbf a, \mathbf b, \mathbf c$. Az $A$-ból induló súlyvonal $2:1$ arányú osztópontja: $\dfrac{\mathbf a + 2\cdot\frac{\mathbf b + \mathbf c}{2}}{3} = \dfrac{\mathbf a + \mathbf b + \mathbf c}{3}$. Ez a kifejezés szimmetrikus, tehát a másik két súlyvonal $2:1$ arányú osztópontja is ugyanez a pont.
--- tetel A háromszög belső szögfelezői egy pontban metszik egymást; ez a pont a beírt kör középpontja.
proof:
A szögfelező azon pontok halmaza a szögtartományban, amelyek a szög két szárától egyenlő távolságra vannak. Az $A$-nál és $B$-nél lévő szögfelező metszéspontja $O$: $O$ egyenlő távolságra van $AB$-től és $AC$-től, valamint $AB$-től és $BC$-től, tehát $AC$-től és $BC$-től is, így a $C$-nél lévő szögfelezőn is rajta van. Az $O$ középpontú, ezzel a közös távolsággal mint sugárral rajzolt kör mindhárom oldalt érinti.
--- tetel A háromszög magasságvonalai egy pontban metszik egymást.
proof:
Húzzunk a háromszög minden csúcsán át párhuzamost a szemközti oldallal; ezek egy nagyobb $A'B'C'$ háromszöget alkotnak, amelyben az eredeti csúcsok az oldalfelező pontok (a keletkező paralelogrammák miatt, pl. $C'B = AC = BA'$). Az eredeti háromszög magasságvonalai merőlegesek az eredeti oldalakra, így a velük párhuzamos nagy háromszög oldalaira is, és az oldalfelező pontokon mennek át: ezek a nagy háromszög oldalfelező merőlegesei, amelyek egy pontban metszik egymást.
--- alk
- Súlypont a fizikában (háromszöglap egyensúlya), köré írt kör: három településtől egyenlő távolságra lévő pont (pl. tűzoltóság helye).
--- tort
Leonhard Euler (1765) bizonyította, hogy a magasságpont, a súlypont és a köré írt kör középpontja egy egyenesen van (Euler-egyenes); Feuerbach-kör (kilenc pont köre).
--- feladat
Q: Adott $A(0;0)$, $B(6;0)$, $C(2;6)$. Adja meg a súlypontot!
S: $S\left(\frac{0 + 6 + 2}{3}; \frac{0 + 0 + 6}{3}\right) = S\left(\frac83; 2\right)$.

=== TETEL 14
title: Összefüggések az általános háromszögek oldalai között, szögei között, oldalai és szögei között.
--- vazlat
Háromszög-egyenlőtlenség → belső szögek összege, külső szög → nagyobb oldallal szemben nagyobb szög → szinusztétel → koszinusztétel → területképletek, Héron.
--- def Háromszög külső szöge
Egy belső szög mellékszöge.
--- tetel A háromszög belső szögeinek összege $180°$.
proof:
Húzzunk $C$-n át párhuzamost $AB$-vel. A keletkező szögek közül az $A$-nál és $B$-nél lévő szögekkel váltószögek egyenlők ($\alpha$ és $\beta$), ezek $\gamma$-val együtt egyenesszöget alkotnak: $\alpha + \beta + \gamma = 180°$.
--- tetel Szinusztétel: $\dfrac{a}{\sin\alpha} = \dfrac{b}{\sin\beta}$.
proof:
Húzzuk be a $C$-ből induló $m_c$ magasságot. Hegyesszögű esetben a két derékszögű háromszögből $m_c = b\sin\alpha$ és $m_c = a\sin\beta$. (Tompaszögnél $\sin(180° - \beta) = \sin\beta$ miatt ugyanez adódik.) Így $b\sin\alpha = a\sin\beta$, azaz $\frac{a}{\sin\alpha} = \frac{b}{\sin\beta}$.
--- tetel Koszinusztétel: $c^2 = a^2 + b^2 - 2ab\cos\gamma$.
proof:
Vektorokkal: $\vec{AB} = \mathbf{b'} - \mathbf{a'}$, ahol $\mathbf{a'} = \vec{CA}$, $\mathbf{b'} = \vec{CB}$. Ekkor $c^2 = |\mathbf{b'} - \mathbf{a'}|^2 = |\mathbf{b'}|^2 + |\mathbf{a'}|^2 - 2\mathbf{a'}\cdot\mathbf{b'} = a^2 + b^2 - 2ab\cos\gamma$ (a skaláris szorzat definíciója szerint).
--- tetel Háromszög-egyenlőtlenség: bármely két oldal összege nagyobb a harmadiknál; nagyobb oldallal szemben nagyobb szög van.
proof:
A második állítás: legyen $b > a$. Mérjük fel $C$-ből a $CA$ oldalra a $CD = a$ szakaszt; a $BCD$ háromszög egyenlő szárú, $\angle CDB = \angle CBD$. $\angle CBA > \angle CBD = \angle CDB$, és $\angle CDB$ az $ABD$ háromszög külső szöge, így nagyobb $\alpha$-nál. Tehát $\beta > \alpha$. (Az első állítást elegendő kimondani.)
--- alk
- Földmérés (háromszögelés), navigáció, erők eredője a fizikában.
--- tort
Al-Kasi (XV. sz.) használta a koszinusztételt; franciául ma is „théorème d'Al-Kashi". Háromszögelés: Snellius (1615).
--- feladat
Q: Egy háromszög oldalai 5, 7, 8. Mekkora a 7-es oldallal szemközti szög?
S: $49 = 25 + 64 - 80\cos\beta \Rightarrow \cos\beta = \frac{40}{80} = \frac12$.
S: $\beta = 60°$.

=== TETEL 15
title: Egybevágósági transzformációk, alakzatok egybevágósága. Szimmetria. Hasonlósági transzformációk. Hasonló síkidomok kerülete, területe, hasonló testek felszíne, térfogata. A hasonlóság alkalmazásai síkgeometriai tételek bizonyításában.
--- vazlat
Geometriai transzformáció → egybevágóságok (tengelyes, középpontos tükrözés, eltolás, forgatás) és tulajdonságaik → középpontos hasonlóság → hasonlóság → háromszögek hasonlóságának alapesetei → kerület, terület, térfogat aránya → alkalmazások.
--- def Középpontos hasonlóság
Adott $O$ pont és $\lambda \ne 0$ szám; $P$ képe az a $P'$, amelyre $\vec{OP'} = \lambda\vec{OP}$.
--- def Hasonlóság
Középpontos hasonlóság és egybevágósági transzformáció egymásutánja.
--- def Szimmetria
Egy alakzat tengelyesen (középpontosan, forgásszimmetrikus), ha van olyan tengelyes tükrözés (középpontos tükrözés, nem $360°$ többszörösével való forgatás), amely az alakzatot önmagába viszi.
--- def Egybevágóság
Két alakzat egybevágó, ha van olyan egybevágósági (távolságtartó) transzformáció, amely az egyiket a másikba viszi.
--- tetel Hasonló síkidomok területének aránya a hasonlóság arányának négyzete.
proof:
Háromszögekre: ha $a' = \lambda a$ és $m_a' = \lambda m_a$, akkor $T' = \frac{a'm_a'}{2} = \lambda^2 T$. Sokszögek háromszögekre bonthatók, és a megfelelő háromszögek hasonlóak ugyanazzal az aránnyal, így a területek aránya is $\lambda^2$. (Görbe vonalú síkidomokra határátmenettel.)
--- tetel Hasonló testek térfogatának aránya $\lambda^3$.
proof:
Gúlára: $V' = \frac{T_a' m'}{3} = \frac{\lambda^2T_a\cdot\lambda m}{3} = \lambda^3V$. Poliéderek gúlákra bonthatók, így általában is igaz.
--- tetel A szögfelezőtétel: a belső szögfelező a szemközti oldalt a szomszédos oldalak arányában osztja.
proof:
Legyen $f$ a $C$-nél lévő szögfelező, metszéspontja $AB$-vel $D$. Húzzunk $B$-n át párhuzamost $f$-fel; ez $AC$ meghosszabbítását $E$-ben metszi. Egyállású és váltószögek miatt a $BCE$ háromszögben $E$-nél és $B$-nél is $\frac\gamma2$ van, így $CE = CB = a$. A párhuzamos szelők tétele szerint $\frac{AD}{DB} = \frac{AC}{CE} = \frac{b}{a}$.
--- alk
- Térképek méretaránya, makettek, fényképnagyítás, festékmennyiség (terület $\lambda^2$), szobor anyagszükséglete ($\lambda^3$).
--- tort
Thalész (i. e. VI. sz.) a piramis magasságát árnyékhossz alapján hasonlósággal határozta meg.
--- feladat
Q: Egy térkép méretaránya $1 : 25\,000$. Egy tó a térképen $8$ cm². Mekkora a valóságban?
S: Területarány: $25\,000^2 = 6{,}25\cdot10^8$.
S: $8\cdot 6{,}25\cdot10^8 = 5\cdot10^9$ cm² $= 500\,000$ m² $= 0{,}5$ km².

=== TETEL 16
title: Konvex sokszögek tulajdonságai. Szabályos sokszögek. Gráfok.
--- vazlat
Konvex sokszög → belső és külső szögek összege, átlók száma → szabályos sokszögek, beírt és köré írt kör → gráf, séta, út, kör → fokszám-tétel, két azonos fokú csúcs (skatulya-elv) → teljes gráf, komplementer gráf, izomorfia → fa és tulajdonságai → kapcsolat: a sokszög oldalai és átlói együtt egy teljes gráf élei.
--- def Konvex sokszög
Olyan sokszög, amelynek bármely két pontját összekötő szakasz a sokszöghöz tartozik.
--- def Gráf
Pontok (csúcsok) és ezek közül bizonyosakat összekötő élek halmaza. Egyszerű gráf: nincs hurokél és többszörös él.
--- def Komplementer gráf, izomorf gráfok
Egy egyszerű gráf komplementere ugyanazon csúcsokon az a gráf, amelyben két csúcs pontosan akkor szomszédos, ha az eredetiben nem. Két gráf izomorf, ha csúcsaik között van olyan kölcsönösen egyértelmű megfeleltetés, amely a szomszédságot megtartja.
--- def Séta, út, kör, fa
Séta: csúcsok és élek váltakozó sorozata, amelyben minden él az előtte és utána álló csúcsot köti össze. Út: olyan séta, amelyben nincs ismétlődő csúcs. Kör: zárt séta, amelyben a kezdő- és végpontot kivéve nincs ismétlődő csúcs. Fa: összefüggő, körmentes gráf.
--- tetel Konvex $n$-szög belső szögeinek összege $(n-2)\cdot 180°$.
proof:
Egy csúcsból behúzva az összes átlót ($n - 3$ db), a sokszöget $n - 2$ háromszögre bontjuk, amelyek szögei együtt kiadják a sokszög belső szögeit. Mindegyik háromszög szögösszege $180°$, így az összeg $(n-2)\cdot180°$.
--- tetel Konvex $n$-szög átlóinak száma $\dfrac{n(n-3)}{2}$.
proof:
Minden csúcsból $n - 3$ átló indul (önmagához és a két szomszédjához nem). Ez $n(n-3)$, de így minden átlót kétszer számoltunk (mindkét végpontjánál), ezért az átlók száma $\frac{n(n-3)}{2}$.
--- tetel Egy gráfban a fokszámok összege az élek számának kétszerese.
proof:
Minden él pontosan két csúcs fokszámához ad 1-et (a két végpontjáéhoz), így minden él kétszer számít a fokszámösszegben. Következmény: a páratlan fokú csúcsok száma páros.
--- tetel Bármely legalább 2 csúcsú egyszerű gráfban van két azonos fokszámú csúcs.
proof:
Legyen a csúcsok száma $n \ge 2$. Egy csúcs foka $0, 1, \ldots, n-1$ lehet, ez $n$ érték. A $0$ és az $n-1$ fokszám egyszerre nem fordulhat elő: egy $n-1$ fokú csúcs minden más csúccsal össze van kötve, így nem lehet izolált csúcs. Tehát a fokszámok legfeljebb $n - 1$ különböző értéket vesznek fel, de $n$ csúcs van. A skatulya-elv szerint két csúcs fokszáma egyenlő.
--- tetel Az $n$ csúcsú fának $n - 1$ éle van.
proof:
Teljes indukcióval. $n = 1$: 0 él. Egy legalább 2 csúcsú fában van elsőfokú csúcs (egy leghosszabb út végpontja ilyen, különben kör vagy hosszabb út lenne). Elhagyva ezt a csúcsot és az élét, $n-1$ csúcsú fát kapunk, amelynek a feltevés szerint $n-2$ éle van; így az eredetinek $n-1$.
--- alk
- Gráfok: úthálózat, közösségi háló, áramkör, ütemezés; a königsbergi hidak problémája.
- Szabályos sokszögek: méhsejt (hatszög), csempézés (3, 4, 6 szög), szerkeszthetőség.
--- tort
Euler (1736): a königsbergi hét híd problémája – a gráfelmélet kezdete. Gauss 19 évesen megszerkesztette a szabályos 17-szöget.
--- feladat
Q: Hány oldalú az a konvex sokszög, amelynek 35 átlója van?
S: $\frac{n(n-3)}{2} = 35 \Rightarrow n^2 - 3n - 70 = 0$.
S: $n = 10$ (a $-7$ nem megoldás). Tízszög.

=== TETEL 17
title: A kör és részei. Kerületi szög, középponti szög, látószög. Húrnégyszögek, érintőnégyszögek.
--- vazlat
Kör, húr, szelő, érintő, körív, körcikk, körszelet → kerület, terület, ívhossz → kerületi és középponti szögek tétele → látókörív → Thalész-tétel mint speciális eset → húrnégyszögek tétele → érintőnégyszögek tétele.
--- def Kerületi szög
Olyan szög, amelynek csúcsa a körvonalon van, szárai húrok (vagy egyik szára érintő).
--- def Húrnégyszög
Olyan négyszög, amelynek csúcsai egy körön vannak.
--- tetel Kerületi és középponti szögek tétele: az ugyanahhoz az ívhez tartozó középponti szög a kerületi szög kétszerese.
proof:
Arra az esetre, amikor a kör $O$ középpontja a kerületi szög egyik szárán van ($AC$ átmérő, a kerületi szög $\angle ACB = \alpha$): az $OBC$ háromszög egyenlő szárú ($OB = OC = r$), így $\angle OBC = \alpha$. Az $AOB$ középponti szög az $OBC$ háromszög külső szöge, tehát $2\alpha$. Az általános esetben a $C$-n átmenő átmérővel két ilyen szögre bontjuk a kerületi szöget, és összeadjuk (vagy kivonjuk) őket.
--- tetel Húrnégyszögek tétele: húrnégyszög szemközti szögeinek összege $180°$.
proof:
A szemközti $\alpha$ és $\gamma$ szögek kerületi szögek, a hozzájuk tartozó ívek együtt a teljes kört adják. A megfelelő középponti szögek $2\alpha$ és $2\gamma$, összegük $360°$, így $\alpha + \gamma = 180°$.
--- tetel Érintőnégyszögben a szemközti oldalak összege egyenlő.
proof:
Külső pontból a körhöz húzott két érintőszakasz egyenlő hosszú (egybevágó derékszögű háromszögek). Az érintési pontok minden oldalt két részre osztanak; minden csúcsnál a két szomszédos rész egyenlő ($x, y, z, w$). Ekkor $a + c = (x + y) + (z + w)$ és $b + d = (y + z) + (w + x)$, a kettő egyenlő.
--- alk
- Látószög: honnan látszik egy színpad adott szögben, focikapu „legjobb" lövési helye; kerék, fogaskerék; $\pi$ közelítése.
--- tort
Arkhimédész a kör kerületét 96-szögekkel közelítette: $3\frac{10}{71} < \pi < 3\frac17$.
--- feladat
Q: Egy kör egy pontjából húzott két húr $40°$-os szöget zár be. Mekkora a szög szárai által közrefogott ívhez tartozó középponti szög?
S: Kerületi szög $40°$, a középponti szög ennek kétszerese: $80°$.
