# Kids World v1.0.13 — Logic Universe

Igra sadrži 18 svjetova i radi bez korisničkog računa, Cloud Savea i vanjskih API-ja. Grafika i postojeći format profila ostaju sačuvani. Podaci se spremaju na uređaju, u pregledniku i na adresi na kojoj je igra otvorena.

## Objavljivanje na GitHub Pages

**Cijeli paket:** raspakirajte `Kids_World_v1.0.13_GitHub_Pages.zip` u korijen stranice tako da `index.html`, `sw.js`, `art/` i `icons/` budu na istoj razini. Objavite cijeli sadržaj. Datoteka `.nojekyll` mora ostati u korijenu.

**Mala nadogradnja s v1.0.12:** prije zamjene preporučuje se u Postavkama igre izvesti JSON kopiju. Raspakirajte `Kids_World_v1.0.13_GitHub_Update.zip` preko postojećih datoteka v1.0.12, zadržavajući strukturu mapa. Ovaj ZIP sadrži samo nove i promijenjene datoteke. Objavite rezultat, otvorite igru jednom dok je mreža dostupna i, ako je ponuđeno, u Postavkama primijenite nadogradnju.

Nemojte mijenjati adresu stranice ako želite da postojeći lokalni napredak ostane automatski dostupan. Ako se adresa promijeni, izvezite podatke sa stare adrese i uvezite JSON na novoj.

## Logic Universe — Mozgalice i logika

Treća sekcija donosi šest igara. Svih pet mirnih igara imaju 30 unaprijed deterministički generiranih razina i pet skupina težine; nema vremenskog ograničenja. Kocke u padu imaju 20 brzinskih razina, tri težine, četiri misije (8, 16, 24 i 40 redova) i beskrajni način.

- Čarobna crta: povlačenje prstom ili mišem preko susjednih točaka. Pomoć provjerava postoji li Eulerova staza za preostale segmente. Poništi potez ili započni trenutačnu razinu iznova.
- Robotova radionica: dodir susjednog polja, klizanje, tipkovnica ili strelice. Kutije se samo guraju. Razina je generirana iz riješenog položaja i provjerene povratne putanje; kasnije dolaze prekidači i vrata. Pomoć slijedi poznati put, a ako se s njega skrene, preporučuje poništavanje.
- Vodeni put: dodir cijevi okreće je za 90 stupnjeva. Svi ciljevi i svi dijelovi moraju biti spojeni, bez curenja. Kasnije se pojavljuju račvanja i drugi cilj.
- Skrivena slika: brojčani tragovi uz stupce i retke, bojanje ili oznaka praznog polja, dodir i klizanje. Svaka razina ima jedinstveno rješenje. Pomoć navodi redak ili stupac kad je stanje polja moguće izvesti iz njegovih tragova, inače se oslanja na jedinstveno rješenje svih tragova.
- Zvjezdani prekidači: dodir mijenja polje i četiri ortogonalna susjeda. Na višim razinama zaključane zvijezde mogu se promijeniti samo preko susjeda. Pomoć rješava trenutačno stanje metodom linearnog sustava nad GF(2).
- Kocke u padu: klizanje i dodir, gumbi ili tipkovnica. Na raspolaganju su pregled sljedećeg oblika i sjena položaja na dnu. Brzina raste svakih osam redova ili 60 sekundi aktivne igre (uzima se viša od dvije brzinske razine), do najviše 20. Pauza zaustavlja vrijeme i padanje.

Dovršene razine, rekordi i misije spremaju se po profilu u postojeći JSON zapis. Trenutačna nezavršena partija nije trajno spremljena. Reset u Postavkama briše napredak samo odabrane igre, a gumb Ispočetka u igri vraća samo trenutačni pokušaj. Stare nagrade zadržavaju ranije uvjete; za novu sekciju dodano je 18 zasebnih misija i dodatne medalje. Ni jedna nova igra ne koristi mrežni servis.

Za nadogradnju preko GitHub web-sučelja najprije učitajte šest novih WEBP ilustracija u postojeću mapu `art/`, a zatim ostale datoteke iz malog ZIP-a u korijen repozitorija. Time se sprječava objava novog service workera prije nego što su nove ilustracije dostupne.

## Provjere v1.0.13

- Node.js: potvrđeno 150 različitih i rješivih kampanjskih razina (30 po igri), uključujući jedinstvenost svih 30 skrivenih slika, 12 razina s vratima i 12 vodovodnih mreža s dva cilja. Provjereni su 20 brzinskih stupnjeva za svaku od tri težine, rotacija svih sedam oblika, uklanjanje cijelog reda i izolacija profila.
- Chromium: potvrđeni su prikaz 18 kartica, otvaranje treće kategorije, dovršavanje prve razine svih pet kampanja, kontinuirani touch u Čarobnoj crti, tap u Skrivenoj slici, pauza, upravljanje i spremanje Kocaka u padu, integracije s Postavkama, Napretkom, Roditeljskim kutkom, nagradama i Mojim svijetom, reset jedne igre, pokretanje svih 12 starih igara i uvoz sigurnosne kopije s dva profila. Korišten je izravno učitani HTML/JS uz simuliranu lokalnu pohranu jer testni Chromium blokira localhost URL.
- Potvrđena je prisutnost i sadržaj svih offline resursa putem lokalnog HTTP servera i SHA-256. Stvarna instalacija PWA, offline hladno pokretanje, pohrana na fizičkom mobitelu, balans svih 30 razina u svakoj igri i ručno dovršavanje svih četiriju misija Kocaka u padu ostaju za korisničko testiranje. Ovo nije Android APK.

## Mobile UX Plus (naslijeđeno iz v1.0.12)

- Tijekom aktivnog igranja na mobitelu sučelje uklanja gornju traku i daje više mjesta igri. Tipka za cijeli zaslon nalazi se uz zvuk, pauzu i završetak, pa je dostupna i dok je igra otvorena.
- Glavne tipke imaju veće površine za dodir. Donja navigacija zadržava prostor za sigurnu zonu uređaja. Raspored aktivne igre skraćuje praznine i pomoćne elemente na manjim zaslonima.
- U niskom vodoravnom prikazu Baloni WOW stavljaju pitanje i kontrole uz platno, tako da se sve može vidjeti bez početnog pomicanja. U ostalim igrama sažeti su gornji pokazatelji; sadržaj nekih igara može i dalje zahtijevati okomito pomicanje.
- Promjena orijentacije prilagođava raspored bez ponovnog pokretanja igre. Postojeća ilustrirana grafika i pravila igara nisu zamijenjeni.

## Offline provjera

1. Prvi put otvorite objavljenu stranicu putem HTTPS-a dok je mreža dostupna. Pričekajte da se pripreme offline datoteke. Obično je potrebno ponovno otvaranje stranice kako bi nova offline verzija preuzela nadzor.
2. U **Postavke → Instalacija i offline igranje** odaberite **Provjeri cijeli offline paket**. Potvrda navodi broj datoteka te provjeru veličine i SHA-256 sadržaja. Sam status mreže nije potvrda da je paket potpun.
3. Instalirajte web-aplikaciju ako preglednik nudi tu mogućnost. Zatvorite je, uključite zrakoplovni način i ponovno je otvorite preko ikone. Isprobajte nekoliko igara i ponovno otvaranje aplikacije.

Bez prvog preuzimanja GitHub Pages verzija ne može raditi offline. Potpun samostalni APK mora sadržavati ove datoteke unutar APK-a, što je priprema za zaseban Android korak.

## Napredak i sigurnosne kopije

- Zadržan je ključ `kids-world-v01` i format podataka v1, pa se profili i postojeći napredak v1.0.11 čitaju bez migracije ili brisanja. Svaka igra zadržava vlastiti reset u Postavkama.
- Glavni zapis je u `localStorage`; dodatna lokalna kopija i prethodna verzija zapisa su u `IndexedDB` istog preglednika. Kada glavni zapis nestane ili nije ispravan, aplikacija nudi oporavak ako je pronašla valjanu lokalnu kopiju. Pri sukobu s drugom karticom spremanje se zaustavlja kako ne bi prepisalo novije podatke.
- **Izvezi podatke** preuzima JSON svih profila. Čuvajte ga izvan preglednika. **Uvezi podatke** prvo provjerava datoteku, traži potvrdu te zamjenjuje trenutne podatke samo ako spremanje uspije. JSON može sadržavati imena profila i napredak; nemojte ga javno objavljivati.
- Pregled zauzeća u Postavkama procjenjuje veličinu podataka svake igre i zajedničkog zapisa; zasebno prikazuje procjenu ukupne pohrane aplikacije koju daje preglednik. To nisu mjere radne memorije.

**Ograničenja:** brisanje svih podataka stranice, privatno pregledavanje, promjena adrese ili uklanjanje aplikacije mogu ukloniti i glavni zapis i lokalne kopije. Preglednik može izbrisati offline predmemoriju ili odbiti trajnu pohranu. Zato je izvezena JSON datoteka jedina kopija koju korisnik može sačuvati izvan preglednika. Izvoz i uvoz ovise o mogućnostima preglednika za preuzimanje i odabir datoteke.

## Naslijeđene optimizacije iz v1.0.11

Pauza zaustavlja animacijsku petlju i timer aktivne igre, a izlazak oslobađa povezane resurse. Obiteljsko vrijeme se zapisuje rjeđe, uz spremanje pri pauzi i izlasku. Magic Paint ne iscrtava nepromijenjeno platno u svakom kadru, koristi manje sličice galerije i oslobađa pomoćna platna pri izlasku. Uređaj i preglednik ipak određuju stvarnu brzinu i potrošnju memorije.

## Priprema za samostalni Android APK v1.1

Ovaj ZIP **nije APK**. U budućem Android projektu treba:

1. Ugraditi kompletan sadržaj paketa u `assets` APK-a i otvoriti ga kroz sigurnu lokalnu HTTPS adresu putem Android `WebViewAssetLoader` ili ekvivalentnog lokalnog poslužitelja. Ne oslanjati se na GitHub Pages za pokretanje.
2. Uključiti JavaScript, DOM pohranu i podršku za odabir/preuzimanje JSON datoteka. Zadržati isti lokalni origin između nadogradnji APK-a da bi napredak ostao na uređaju.
3. Ne tražiti Android dozvolu za internet i ne ugrađivati analitiku, prijavu ni mrežne SDK-ove. Provjeriti da sve slike, skripte i ikone dolaze iz ugrađenih datoteka.
4. Testirati instalaciju bez interneta, pauzu/nastavak svih 18 igara, očuvanje podataka nakon nadogradnje, izvoz i uvoz JSON-a, različite veličine zaslona te ponašanje WebView predmemorije i lokalne pohrane na stvarnim Android uređajima.

Provjera u ovom izdanju obavljena je u pregledniku na računalu s različitim veličinama prozora i orijentacijama. Stvarni Android APK i test na fizičkom telefonu nisu izrađeni. Sljedeća planirana etapa prije APK-a je zaseban Final Release Candidate.
