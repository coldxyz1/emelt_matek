=== TYPE kombinatorika
title: Permutáció, variáció, kombináció – leszámlálás
topic: kombi
gen: combi
--- mikor
„Hányféleképpen…?" Kérdezd meg magadtól: **számít-e a sorrend?** és **lehet-e ismétlés?**
--- modszer
1. Ismétlés nélküli permutáció ($n$ elem sorba): $n!$. Ismétléses: $\dfrac{n!}{k_1!k_2!\cdots k_r!}$.
2. Variáció ($n$-ből $k$, sorrend számít): ismétlés nélkül $\dfrac{n!}{(n-k)!}$; ismétléssel $n^k$.
3. Kombináció ($n$-ből $k$, sorrend nem számít): $\binom{n}{k} = \dfrac{n!}{k!(n-k)!}$; ismétléses: $\binom{n+k-1}{k}$.
4. **Szorzási szabály** (és…és) vs. **összeadási szabály** (vagy…vagy, diszjunkt esetek).
5. „Legalább egy" → komplementer: összes − egy sem.
6. Megszorítások: kezeld először a kötött elemeket (pl. „ketten egymás mellett" → egy blokknak tekintve, majd $\cdot 2!$).
--- pelda
Q: Egy 12 fős csoportból 4 fős küldöttséget választunk, amelyben van egy vezető. Hányféleképpen lehetséges? És ha Anna és Béla nem lehetnek együtt a küldöttségben?
S: Vezető: 12-féle, a maradék 3 tag: $\binom{11}{3} = 165$; összesen $12\cdot 165 = 1980$. ‖ 2 pont
S: Komplementer: Anna és Béla is benne van. Ekkor a másik 2 tag: $\binom{10}{2} = 45$, a vezető a 4 tag közül bármelyik: $4\cdot 45 = 180$. ‖ 2 pont
S: Megfelelő: $1980 - 180 = 1800$. ‖ 1 pont
--- hibak
- Kombinációt használsz, ahol számít a sorrend (pl. tisztségek).
- Esetek átfedése (dupla számolás) az összeadási szabálynál.
- „Legalább egy"-nél direkt számolás, és kimarad egy eset.
--- gyak
Q: Hány különböző „szó" rakható ki a MATEMATIKA betűiből (minden betűt felhasználva)?
A: 151 200
S: 10 betű: M×2, A×3, T×2, E, I, K.
S: $\dfrac{10!}{2!\,3!\,2!} = \dfrac{3\,628\,800}{24} = 151\,200$.
Q: Hány olyan négyjegyű szám van, amelynek jegyei különbözők?
A: 4536
S: Első jegy: 9-féle (nem 0), majd $9, 8, 7$ lehetőség: $9\cdot 9\cdot 8\cdot 7 = 4536$.

=== TYPE binomtetel
title: Binomiális tétel, Pascal-háromszög
topic: kombi
--- mikor
$(a+b)^n$ kifejtése, adott tag együtthatója, konstans tag, $\binom{n}{k}$ tulajdonságai.
--- modszer
1. $(a + b)^n = \sum_{k=0}^{n} \binom{n}{k} a^{n-k} b^k$.
2. A $(k+1)$-edik tag: $T_{k+1} = \binom{n}{k}a^{n-k}b^k$.
3. Tulajdonságok: $\binom{n}{k} = \binom{n}{n-k}$; $\binom{n}{k} + \binom{n}{k+1} = \binom{n+1}{k+1}$; $\sum_k \binom nk = 2^n$.
--- pelda
Q: Mi a konstans tag az $\left(x^2 + \dfrac{2}{x}\right)^6$ kifejtésében?
S: Általános tag: $\binom6k (x^2)^{6-k}\left(\frac2x\right)^k = \binom6k 2^k x^{12 - 3k}$. ‖ 2 pont
S: Konstans: $12 - 3k = 0 \Rightarrow k = 4$. ‖ 1 pont
S: $\binom64\cdot 2^4 = 15\cdot 16 = 240$. ‖ 1 pont
--- gyak
Q: Mennyi az $x^3$ együtthatója $(2x - 1)^5$ kifejtésében?
A: 80
S: $\binom{5}{k}(2x)^{5-k}(-1)^k$; $x^3$: $k = 2$.
S: $\binom52\cdot 2^3\cdot(-1)^2 = 10\cdot 8 = 80$.

=== TYPE graf
title: Gráfok
topic: kombi
gen: graph
--- mikor
Kézfogások, mérkőzések, ismeretségek, úthálózat; „Van-e olyan gráf…", fák, Euler-vonal.
--- modszer
1. Fokszámok összege = $2\cdot$élek száma ⇒ **páratlan fokú csúcsok száma páros**.
2. Teljes gráf ($n$ csúcs): $\binom{n}{2} = \frac{n(n-1)}{2}$ él.
3. Fa: összefüggő, körmentes; $n$ csúcsú fának $n-1$ éle van.
4. Euler-vonal (minden élen pontosan egyszer): összefüggő gráfban zárt Euler-vonal $\iff$ minden fok páros; nyílt $\iff$ pontosan 2 páratlan fokú csúcs.
5. Létezési kérdésnél: vagy **konstruálj** példát, vagy **mutasd meg**, hogy ellentmondásra vezet (pl. páratlan fokszámösszeg, $n$ csúcsnál a fokszám legfeljebb $n-1$, egyszerre 0 és $n-1$ fokú csúcs nem lehet).
6. **Komplementer gráf** (2024-től emelt követelmény): ugyanazok a csúcsok, és pontosan azok az élek, amelyek az eredetiben nincsenek. Fokszám a komplementerben: $(n - 1) - d$; a két gráf éleinek száma együtt $inom n2$.
7. **Izomorf gráfok**: azonos csúcs- és élszám, azonos fokszámsorozat szükséges (de nem elégséges) feltétel. Az izomorfiát a csúcsok megfeleltetésével igazold, a nem izomorfiát egy eltérő tulajdonsággal (pl. van-e háromszög, kör, izolált csúcs).
8. Bármely legalább 2 csúcsú egyszerű gráfban van két azonos fokú csúcs (skatulya-elv) – ezt bizonyítani is tudnod kell.
--- pelda
Q: Létezik-e olyan 6 csúcsú egyszerű gráf, amelyben a fokszámok: $5, 5, 4, 3, 2, 1$?
S: A fokszámok összege $20$, páros – ez alapján nem zárható ki. ‖ 1 pont
S: A két 5-ödfokú csúcs minden más csúcshoz kapcsolódik. Így az 1-es fokú csúcsnak legalább 2 szomszédja lenne. ‖ 2 pont
S: Ellentmondás, **ilyen gráf nem létezik.** ‖ 1 pont
--- gyak
Q: Egy 8 csapatos körmérkőzéses bajnokságban mindenki mindenkivel egyszer játszik. Hány mérkőzés van összesen?
A: 28
S: Teljes gráf éleinek száma: $\binom82 = \frac{8\cdot 7}{2} = 28$.
Q: Egy 7 csúcsú egyszerű gráf fokszámai: $1, 2, 2, 3, 3, 4, 5$. Hány éle van a komplementerének, és mik annak a fokszámai?
A: 11 él; fokszámok $5, 4, 4, 3, 3, 2, 1$
S: Az eredeti gráf éleinek száma: $\frac{1 + 2 + 2 + 3 + 3 + 4 + 5}{2} = 10$.
S: A 7 csúcsú teljes gráfnak $\binom72 = 21$ éle van, így a komplementernek $21 - 10 = 11$.
S: Minden csúcs fokszáma a komplementerben $6 - d$: $5, 4, 4, 3, 3, 2, 1$ (összegük $22 = 2\cdot 11$ ✓).
Q: Egy 10 fős társaságban mindenki megmondja, hány ismerőse van a társaságban (az ismeretség kölcsönös). Bizonyítsa be, hogy van két ember, akik ugyanannyit mondanak!
A: Skatulya-elvvel
S: Gráf: csúcsok az emberek, élek az ismeretségek. Egy fokszám $0, 1, \ldots, 9$ lehet (10 érték).
S: A 0 és a 9 egyszerre nem lehet: aki mindenkit ismer, annak ismerője a 0 fokú ember is volna.
S: Így legfeljebb 9 különböző érték van 10 emberre – a skatulya-elv szerint két ember fokszáma egyenlő. $\blacksquare$

=== TYPE klasszikus
title: Klasszikus valószínűség, komplementer, függetlenség
topic: kombi
gen: prob
--- mikor
Kockadobás, kártyahúzás, sorsolás – véges sok, egyenlően valószínű kimenetel.
--- modszer
1. $P(A) = \dfrac{\text{kedvező esetek}}{\text{összes eset}}$. Mindig **ugyanazzal a modellel** számold a kettőt (sorrend számít vagy nem).
2. Komplementer: $P(\bar A) = 1 - P(A)$ – „legalább egy" esetén szinte mindig ez a gyorsabb.
3. $P(A \cup B) = P(A) + P(B) - P(A\cap B)$.
4. Független események: $P(A \cap B) = P(A)P(B)$.
5. Feltételes valószínűség: $P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$.
--- pelda
Q: Két szabályos dobókockával dobunk. Mekkora a valószínűsége, hogy a dobott számok összege 8, illetve hogy legalább az egyik kockán 6-os van?
S: Összes eset: $6\cdot 6 = 36$ (a két kocka megkülönböztethető). ‖ 1 pont
S: Összeg 8: $(2,6),(3,5),(4,4),(5,3),(6,2)$ – 5 eset; $P = \frac{5}{36} \approx 0{,}139$. ‖ 2 pont
S: Komplementer: egyiken sincs 6-os: $\frac{25}{36}$; így $P = 1 - \frac{25}{36} = \frac{11}{36} \approx 0{,}306$. ‖ 2 pont
--- hibak
- A két kockát megkülönböztethetetlennek veszed, és a $(3,5)$-öt egyszer számolod, de az összes esetet 36-nak.
- Nem független eseményeknél is összeszorzod a valószínűségeket.
--- gyak
Q: Egy urnában 5 piros és 3 fehér golyó van. Kettőt húzunk visszatevés nélkül. Mekkora a valószínűsége, hogy a második golyó piros, feltéve hogy az első fehér?
A: $\frac57$
S: Az első fehér után 7 golyó marad, ebből 5 piros: $\frac57$.

=== TYPE binomialis
title: Binomiális eloszlás (visszatevéses mintavétel)
topic: kombi
gen: binom
--- mikor
$n$ független kísérlet, mindegyikben ugyanakkora $p$ a „siker" valószínűsége: „pontosan $k$-szor", „legalább $k$-szor".
--- modszer
1. $P(X = k) = \binom{n}{k}p^k(1-p)^{n-k}$.
2. Várható érték: $E(X) = np$; szórás: $D(X) = \sqrt{np(1-p)}$.
3. „Legalább 1": $1 - (1-p)^n$. „Legfeljebb 2": $P(0) + P(1) + P(2)$.
4. Visszatevéses húzás = binomiális; visszatevés nélküli = hipergeometrikus.
--- pelda
Q: Egy szabályos kockával 5-ször dobunk. Mekkora a valószínűsége, hogy pontosan kétszer dobunk hatost? És hogy legalább egyszer?
S: $n = 5$, $p = \frac16$, binomiális eloszlás. ‖ 1 pont
S: $P(X = 2) = \binom52\left(\frac16\right)^2\left(\frac56\right)^3 = 10\cdot\frac{1}{36}\cdot\frac{125}{216} = \frac{1250}{7776} \approx 0{,}161$. ‖ 2 pont
S: $P(X \ge 1) = 1 - \left(\frac56\right)^5 = 1 - \frac{3125}{7776} \approx 0{,}598$. ‖ 2 pont
--- gyak
Q: Egy gyártósoron a termékek 4%-a selejt. Véletlenszerűen (visszatevéssel) kiválasztunk 10 terméket. Mekkora a valószínűsége, hogy legfeljebb 1 selejtes?
A: $\approx 0{,}942$
S: $P(0) = 0{,}96^{10} \approx 0{,}6648$.
S: $P(1) = 10\cdot 0{,}04\cdot 0{,}96^9 \approx 0{,}2770$.
S: Összesen $\approx 0{,}9418$.

=== TYPE hipergeo
title: Hipergeometrikus eloszlás (visszatevés nélküli mintavétel)
topic: kombi
gen: hyper
--- mikor
$N$ elemből $K$ „jó", visszatevés nélkül húzunk $n$-et: pontosan $k$ jó – lottó, minőségellenőrzés.
--- modszer
1. $P(X = k) = \dfrac{\binom{K}{k}\binom{N-K}{n-k}}{\binom{N}{n}}$.
2. Várható érték: $E(X) = n\cdot\dfrac{K}{N}$.
--- pelda
Q: Az ötös lottón (90 számból 5-öt húznak) mekkora valószínűséggel lesz pontosan 3 találatunk egy szelvénnyel?
S: Összes eset: $\binom{90}{5} = 43\,949\,268$. ‖ 1 pont
S: Kedvező: 3-at az 5 kihúzottból, 2-t a 85 nem kihúzottból: $\binom53\binom{85}{2} = 10\cdot 3570 = 35\,700$. ‖ 2 pont
S: $P = \dfrac{35\,700}{43\,949\,268} \approx 0{,}000812$. ‖ 1 pont
--- gyak
Q: 10 termékből 3 hibás. Kiveszünk 4-et (visszatevés nélkül). Mekkora a valószínűsége, hogy pontosan 1 hibás van köztük?
A: $\frac12$
S: $\dfrac{\binom31\binom73}{\binom{10}{4}} = \dfrac{3\cdot 35}{210} = \dfrac{105}{210} = 0{,}5$.

=== TYPE geomval
title: Geometriai valószínűség
topic: kombi
--- mikor
Véletlenszerűen választott pont egy szakaszon / síkidomban; „találkozási" feladat.
--- modszer
1. $P = \dfrac{\text{kedvező tartomány mértéke}}{\text{teljes tartomány mértéke}}$ (hossz, terület vagy térfogat).
2. Két változós feladatnál ($x, y$ független, egyenletes) ábrázold a koordinátasíkon a négyzetet és a kedvező tartományt.
--- pelda
Q: Egy 10 cm oldalú négyzetbe véletlenszerűen pontot választunk. Mekkora a valószínűsége, hogy a pont a négyzet középpontjától 3 cm-nél kisebb távolságra van?
S: Kedvező tartomány: 3 cm sugarú kör (teljesen a négyzetben van), területe $9\pi$. ‖ 1 pont
S: $P = \dfrac{9\pi}{100} \approx 0{,}283$. ‖ 1 pont
--- gyak
Q: Anna és Béla 12 és 13 óra között véletlenszerűen érkezik egy találkozóra, és mindketten 20 percet várnak. Mekkora a valószínűsége, hogy találkoznak?
A: $\frac59$
S: $x, y \in [0; 60]$ perc, találkoznak ha $|x - y| \le 20$.
S: A nem kedvező két derékszögű háromszög összterülete $2\cdot\frac{40^2}{2} = 1600$; $P = 1 - \frac{1600}{3600} = \frac59 \approx 0{,}556$.

=== TYPE varhato
title: Valószínűségi változó, várható érték, szórás
topic: kombi
--- mikor
„Mennyi a nyeremény várható értéke?", „Megéri-e játszani?", eloszlás táblázatba foglalása.
--- modszer
1. Írd fel az eloszlást: a felvett értékek és valószínűségeik (összegük 1 – ellenőrizd!).
2. $E(X) = \sum x_i p_i$.
3. $D^2(X) = \sum (x_i - E(X))^2 p_i = E(X^2) - E(X)^2$; $\ D(X) = \sqrt{D^2(X)}$.
4. „Igazságos" játék: a nyereség várható értéke 0.
--- pelda
Q: Egy játékban 300 Ft a részvétel. Két kockával dobunk; ha az összeg 12, 3000 Ft-ot, ha 11, 1000 Ft-ot kapunk, egyébként semmit. Mennyi a nyereség várható értéke?
S: $P(12) = \frac1{36}$, $P(11) = \frac2{36}$, $P(\text{egyéb}) = \frac{33}{36}$. ‖ 1 pont
S: Nyereség: $2700$, $700$, $-300$ Ft. ‖ 1 pont
S: $E = 2700\cdot\frac1{36} + 700\cdot\frac2{36} - 300\cdot\frac{33}{36} = \frac{2700 + 1400 - 9900}{36} = -\frac{5800}{36} \approx -161$ Ft. ‖ 2 pont
S: **Játékonként átlagosan kb. 161 Ft-ot veszítünk – nem érdemes játszani.** ‖ 1 pont
--- gyak
Q: Egy pénzérmét háromszor feldobunk, $X$ a fejek száma. Adja meg $E(X)$-et és $D(X)$-et!
A: $E = 1{,}5$, $D \approx 0{,}866$
S: Binomiális, $n = 3$, $p = \frac12$: $E = 1{,}5$.
S: $D = \sqrt{3\cdot\frac12\cdot\frac12} = \frac{\sqrt3}{2} \approx 0{,}866$.

=== TYPE statisztika
title: Leíró statisztika: átlag, medián, módusz, szórás
topic: kombi
gen: stats
--- mikor
Adatsor jellemzése, gyakorisági táblázat, „hogyan változik az átlag/szórás, ha…", hiányzó adat meghatározása, doboz-ábra.
--- modszer
1. Átlag: $\bar x = \frac{\sum x_i}{n}$; súlyozott: $\frac{\sum x_i k_i}{\sum k_i}$.
2. Medián: **rendezett** sorban a középső (páros $n$: a két középső átlaga).
3. Módusz: a leggyakoribb érték.
4. Szórás: $\sigma = \sqrt{\dfrac{\sum (x_i - \bar x)^2}{n}}$.
5. Terjedelem: max − min. Kvartilisek: az alsó/felső fél mediánja (doboz-ábra: min, $Q_1$, medián, $Q_3$, max); interkvartilis terjedelem $Q_3 - Q_1$.
6. Átlagos abszolút eltérés: $\dfrac{\sum |x_i - \bar x|}{n}$ (2024-től emelt szinten is kérik).
7. Ha minden adathoz $c$-t adunk: az átlag $c$-vel nő, a szórás nem változik. $c$-szeresére: átlag és szórás is $|c|$-szeresére.
8. **Doboz-ábrák összehasonlítása** és **középérték választása indoklással**: kiugró adatoknál (pl. jövedelmek) a medián jobban jellemez, mint az átlag; a szóródást a doboz szélessége ($Q_3 - Q_1$) mutatja. A következtetést mindig mondatban írd le.
--- pelda
Q: Adatok: $2, 4, 4, 5, 7, 8$. Határozza meg az átlagot, mediánt, móduszt, szórást!
S: Átlag: $\frac{30}{6} = 5$. ‖ 1 pont
S: Medián: $\frac{4 + 5}{2} = 4{,}5$; módusz: $4$. ‖ 1 pont
S: Eltérésnégyzetek: $9, 1, 1, 0, 4, 9$, összegük $24$. ‖ 1 pont
S: $\sigma = \sqrt{\frac{24}{6}} = 2$. ‖ 1 pont
--- gyak
Q: Adatok: $3, 5, 6, 7, 8, 9, 10, 12, 30$. Adja meg a kvartiliseket, és döntse el, hogy az átlag vagy a medián jellemzi jobban az adatsort!
A: $Q_1 = 5{,}5$; medián $8$; $Q_3 = 11$; a medián
S: Rendezett, 9 adat; medián az 5.: $8$.
S: Alsó fél $3, 5, 6, 7$: $Q_1 = \frac{5 + 6}{2} = 5{,}5$; felső fél $9, 10, 12, 30$: $Q_3 = \frac{10 + 12}{2} = 11$.
S: Átlag: $\frac{90}{9} = 10$, ami a 30-as kiugró adat miatt a legtöbb adatnál nagyobb; a medián (8) jobban jellemzi az adatsort.
Q: Öt szám átlaga 12. Ha az egyiket elhagyjuk, a maradék átlaga 10. Melyik számot hagytuk el?
A: 20
S: Összeg $5\cdot 12 = 60$; maradék összeg $4\cdot 10 = 40$; az elhagyott $60 - 40 = 20$.
