# Kids World v1.0.12 — Mobile UX Plus

Igra sadrži 12 svjetova i radi bez korisničkog računa, Cloud Savea i vanjskih API-ja. Grafika i postojeći format profila ostaju sačuvani. Podaci se spremaju na uređaju, u pregledniku i na adresi na kojoj je igra otvorena.

## Objavljivanje na GitHub Pages

**Cijeli paket:** raspakirajte `Kids_World_v1.0.12_GitHub_Pages.zip` u korijen stranice tako da `index.html`, `sw.js`, `art/` i `icons/` budu na istoj razini. Objavite cijeli sadržaj. Datoteka `.nojekyll` mora ostati u korijenu.

**Mala nadogradnja s v1.0.11:** prije zamjene preporučuje se u Postavkama igre izvesti JSON kopiju. Raspakirajte `Kids_World_v1.0.12_GitHub_Update.zip` preko postojećih datoteka v1.0.11, zadržavajući strukturu mapa. Ovaj ZIP sadrži samo nove i promijenjene datoteke. Objavite rezultat, otvorite igru jednom dok je mreža dostupna i, ako je ponuđeno, u Postavkama primijenite nadogradnju.

Nemojte mijenjati adresu stranice ako želite da postojeći lokalni napredak ostane automatski dostupan. Ako se adresa promijeni, izvezite podatke sa stare adrese i uvezite JSON na novoj.

## Mobile UX Plus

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
4. Testirati instalaciju bez interneta, pauzu/nastavak svih 12 igara, očuvanje podataka nakon nadogradnje, izvoz i uvoz JSON-a, različite veličine zaslona te ponašanje WebView predmemorije i lokalne pohrane na stvarnim Android uređajima.

Provjera u ovom izdanju obavljena je u pregledniku na računalu s različitim veličinama prozora i orijentacijama. Stvarni Android APK i test na fizičkom telefonu nisu izrađeni. Sljedeća planirana etapa prije APK-a je v1.0.13 — Final Release Candidate.
