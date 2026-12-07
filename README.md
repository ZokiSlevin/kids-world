## v1.0.38 – Visual Final Polish

- Reviewed the visual presentation of all 48 main covers. Six replaced at higher native resolution: Falling Blocks, Robot Workshop, Star Switches, Sudoku World, Code Quest and English Quest. Other covers, including all alternative themes, retained. Illustrations are promotional concepts and not validated puzzle diagrams.
- Refined shared dark-theme cards, category accents, vector navigation and category icons, home banner contrast, typography, reward states, dialogs, mobile header and touch targets. Existing gameplay and profile data format unchanged.
- On compact mobile screens, version badge is hidden to keep main controls accessible; version remains visible in the More menu.
- Offline asset list unchanged; hashes refreshed. No network service or external font dependency added.
- Some remaining covers have lower native resolution; no artificial upscaling. This release does not certify physical Android or PWA operation.

## v1.0.37.4 – Visual Universe (Phase 5: Logic Universe)

- Refreshed all twelve logic game main covers, keeping the existing filenames, game IDs and game rules.
- Original generated gallery artwork separated into individual text-free WebP covers (native crop resolution, without enlargement). These are illustrative scenes, not gameplay screenshots; some depicted boards are stylized.
- Focal points and setup banner proportions refined for the logic category. Existing artwork in the other three categories and themed banners are unchanged.
- 42/42 planned main cover replacements complete; six original covers retained. Higher-resolution art and detailed mechanic fidelity remain candidates for Visual Final Polish.
- Offline manifest: 295 URLs, including the manifest itself.

## v1.0.37.3 – Visual Universe (Phase 4: Creative Universe)

- Eight refreshed main covers: Fruit Catch, Dino World, Jump Adventure, Mini Golf World, Builder World, Little Chef, Train World and Comic Studio. Aquarium, Rocket Dash, Magic Paint and Turbo Racing retain their original covers.
- Original text-free 3D-style generated artwork, cropped at native resolution and optimized locally as WebP. No changes to game rules, saved progress, rewards, audio or existing themed banners.
- Responsive crop refinements for the wide train and comic illustrations, preserving the train engine and comic page in narrow frames.
- Total redesigned main covers: 30 of 42 planned, with six retained; 12 logic covers remain.
- Offline manifest: 295 URLs, including the manifest itself.

## v1.0.37.2 – Visual Universe (Phase 3: Learning Universe)

- Ten refreshed main covers: Maze Adventure, Puzzle Mania, Math Adventure, Music and Dance, Word Adventure, World Explorer, Code Quest, English Quest, Science Lab and Nature Explorer. Balloons and Memory retain their original covers.
- Six new panoramic illustrations at native ~885 px width; four cropped from a previous illustration gallery at native ~445 px width, with no upscaling. The latter four are candidates for high-resolution replacement during Visual Final Polish.
- The new Puzzle Mania main cover is used by default for profiles without a chosen picture; existing explicit themed choices remain unchanged. Other alternate banners remain intact.
- Local WebP, HR/EN compatible, no changes to game rules, saved progress, rewards or audio.
- Offline manifest: 295 URLs, including the manifest itself.
- Total redesigned main covers: 22 of 42 planned, with six retained; 20 covers remain.

## v1.0.37.1 – Visual Universe (Phase 2)

- Six additional original 3D-style arcade illustrations: Pinball Universe, Box Puzzle World, Pong Arena, Space Defender, Tower Builder and Air Hockey World.
- All 12 Arcade & Classics main covers now use the refreshed art style. The 36 non-arcade covers and all alternate themed banners remain unchanged (six retained concepts; 30 further covers to redesign).
- Existing responsive artwork layout retained. In narrow catalog/setup frames, Pong uses contain rather than a center crop so both paddles remain visible.
- Local optimized WebP, original pixel dimensions, no text overlays or external dependencies. No changes to gameplay, profiles, rewards, audio or saved data.
- Offline manifest: 295 URLs, including the manifest itself.

## v1.0.37 – Visual Universe (Phase 1)

- Six new original 3D-style arcade illustrations: Brick Breaker, Bubble Pop, Snake, Blast Maze, Crossing Adventure and Gem Match.
- Responsive artwork aspect ratios for the game catalog, 2.75:1 on desktop, 2.25:1 on small desktop and 2:1 on mobile. Existing personalized covers, game setup layout and progress are preserved.
- The remaining 42 main cover files are unchanged, including the six originals identified for retention. 36 further illustrations remain in the full redesign scope.
- No gameplay, profile format, rewards, audio or new external dependencies.
- All six images are local optimized WebP, with no text overlays baked into artwork.
- Offline manifest: 295 URLs, including the manifest itself.

## v1.0.36 – Arcade Integration

- 8 regions, 16 expeditions, 48 stations and 16 collectible treasures. The original 12 expeditions and their rewards remain unchanged.
- Six trophy display stands, and an additional crown for all 16 expeditions.
- Local single-player arcade checkpoints for all 12 arcade titles: Adventure, Classic, Endless and Relax, including matching Smart Learning/Expedition context. One checkpoint per game and profile. Save in pause or exit dialog, automatic snapshots during play. Resuming begins paused. Local duels and the level editor are not checkpoint modes. Starting a new game may replace the old checkpoint; completing or discarding a game clears it.
- Checkpoints are included in profile JSON backups. Sudden OS termination may lose the latest unsaved actions.
- Improved Snake food placement and endless speed progression, bounded Box Puzzle undo history and pointer cancellation handling; corrected the Family Edition HTML report game count.
- Offline manifest: 295 URLs, including the manifest itself.

# Kids World v1.0.35 - Ultimate Arcade

- 48 games, 12 per category. Space Defender, Tower Builder and Air Hockey World, each with 60 seeded challenges and three difficulty settings.
- Space Defender: moving crystals, shield, automatic or manual energy beam. Tower Builder: moving blocks, overlap, perfect alignment and attempts. Air Hockey: moving strikers, friction, goal openings, computer opponent and same-device duel.
- HR/EN, Smart Learning, Guided Play, mission rewards, profile stats, souvenirs, Family Edition and offline assets. Existing expeditions and old medal conditions remain unchanged.
- Adventure, Classic, Endless and Relax; local duel available in Air Hockey. Finished campaign stages and records are saved; unfinished arcade rounds are not resumed after closing.
- Export a JSON backup before overlaying the v1.0.34 Update. Add three new WebP covers to art/. No new runtime dependencies or online services.

## Previous release notes

# Kids World v1.0.34 - Arcade Challenge

- 45 games total, including nine Arcade & Classics games.
- Pinball Universe: 60 seeded table challenges, six themes, bumper collisions, flippers, keyboard and touch.
- Box Puzzle World: 60 solvable 8 × 8 crate-pushing puzzles, undo, restart, hint, keyboard and swipe controls.
- Pong Arena: 60 single-player challenges and same-device two-player mode. Local duel does not clear campaign stages.
- HR/EN, Smart Learning, Guided Play, mission rewards, profile stats, souvenirs, Family Edition and offline assets. Existing expeditions and old medal conditions remain unchanged.
- Each game includes Adventure, Classic, Endless and Relax (Box Puzzle has no move/time limits in any mode). Finished stages and records are saved; unfinished arcade rounds are not resumed after closing.
- Export a JSON backup before overlaying the v1.0.33 Update. Add three new WebP covers to art/. No new runtime dependencies or online services.

## Previous release notes

# Kids World v1.0.33 - Classic Adventures

- 42 games total, including six Arcade & Classics games.
- Blast Maze: 60 crystal mazes, removable magical obstacles, hint, keyboard and touch movement.
- Crossing Adventure: 60 road and river crossings, moving lanes and floating platforms; safe retries.
- Gem Match World: 60 match-three boards, cascades, combination bonus, hint and automatic reshuffle.
- HR/EN, Smart Learning, Guided Play, mission rewards, profile stats, souvenirs, Family Edition and offline assets. Existing expeditions and rewards remain unchanged.
- Each game includes Adventure, Classic, Endless and Relax. Completed campaign stages and records are saved; unfinished arcade rounds are not resumed after closing.
- Export a JSON backup before overlaying the v1.0.32 Update. Add three new WebP covers to art/. No new runtime dependencies or online services.

## Previous release notes

# Kids World v1.0.32 - Retro Arcade

- Fourth category: Arcade & Classics (39 games total).
- Brick Breaker World: 100 layouts, 10 themed worlds, power-ups and three custom level slots.
- Bubble Pop World: 60 layouts, colour matching, rainbow bubbles and stone obstacles.
- Snake Adventure: 60 challenges, fruit, obstacles and portals.
- Croatian and English interface, local profiles, Smart Learning, Guided Play, missions and souvenirs.
- Existing Connected Universe expeditions and earned treasures remain unchanged.
- Export a JSON backup before updating from v1.0.31.1. Overlay the Update ZIP in the repository root, including the three new files under art/. No external services or dependencies.

## Previous release notes

# Kids World v1.0.31.1 - Bilingual Edition

Expanded HR/EN localization. The Croatian source and saved profile format are retained.

- Language selector in header and settings; language stored separately from progress.
- Local catalogue: 5180 entries, including variable templates. No external translator.
- New English Word Adventure content and English Quest definitions, with existing English audio.
- Expanded translation of game settings, tutorials, educational content, reports and dynamic messages.
- Source and representative UI checks do not certify every possible game state or professional translation quality. Croatian place names and Croatian-mode language data are preserved intentionally.
- Offline package: 274 resources (273 hashed entries and the manifest).
- Export a JSON backup before updating. This package can overlay v1.0.30.1 or v1.0.31 Preview.

## Previous release notes


# Kids World v1.0.30.1 — Navigation Polish

- Ujednačen gumb Natrag u zaglavlju igara i logičkih vodiča: lokalna SVG strelica, čitljiv natpis, najmanje 44 × 44 CSS px, stanja hover, focus i active. Na uskim zaslonima i niskom vodoravnom prikazu ostaje ikona s pristupačnim nazivom.
- Postojeća funkcija povratka, kontrole igara i format lokalnih podataka nisu mijenjani.
- Nadogradnja s v1.0.30: izvezi JSON sigurnosnu kopiju i učitaj Update paket. Offline paket: 271 resurs.

---

# Kids World v1.0.30 — Final Polish

- Svih 36 igara zadržano; nema novih igara, medija, ovisnosti ni promjene formata profila.
- Igre: pretraživanje naziva, opisa i hrvatskih pojmova (s dijakritikom ili bez), filtar triju kategorija, broj rezultata i zadržavanje upita te položaja popisa pri povratku.
- Magic Paint: svih 16 brzih boja prikazano u prilagodljivim redovima, bez bočnog izlaska kontrola iz vidljivog prostora. Na vrlo uskom zaslonu paleta zauzima više visine.
- Pauza: pozadina ne prima fokus ni interakciju, fokus se vraća nakon nastavka; skrivena kartica ne nastavlja igru. Kampanjske mozgalice ne otvaraju rezultat dok su pauzirane. Guided Play koristi stvarni odabrani Smart Learning plan, zaustavlja demonstraciju u skrivenoj kartici; otvara se samo pripadajući način postavki.
- Spremanje: neuspjela izrada ili promjena profila vraća prethodno stanje; novi profil inicijalizira postojeće Dino/Connected podatke prije spremanja. Manje nepotrebnih izmjena zaglavlja pri osvježavanju.
- Offline: ponovno preuzimanje iste verzije dostupno ako nedostaju ili su oštećeni resursi; prvo se provjerava privremena predmemorija, zatim obnavlja aktivna. Dubinska provjera 271 resursa (270 SHA-256 zapisa i manifest). Druga otvorena kartica dobiva obavijest o novom aktivnom workeru. Za popravak je potreban internet; igranje s kompletnim paketom ne zahtijeva internet.
- Testovi: 36 igara na 4 veličine zaslona u zadanim Slobodno i Smart Learning postavkama, reprezentativne funkcionalne regresije, izvoz/uvoz JSON-a i simulirani Cache API. Ne predstavlja potpuno odigravanje svih razina, test stvarne PWA instalacije, IndexedDB-a ili fizičkog Android/iOS uređaja.
- Prije nadogradnje izvezi JSON sigurnosnu kopiju. Učitaj samo datoteke Update paketa ako si na v1.0.29; dubinski provjeri offline paket nakon objave.

---

# Kids World v1.0.29 — Adventure & Simulation

- Turbo Racing: tri nova kružna oblika (Rally dolina, Šumski zavoj, Planinski okrug) uz pet starih; nove dionice makadama, zemlje i trave s razlikama u ubrzanju, kočenju, maksimalnoj brzini i prianjanju, uz postojeće vremenske uvjete. Obojene dionice na stazi i preglednom tlocrtu, oznake i pokazatelj trenutačne podloge. Novi oblici dostupni u slobodnim kružnim utrkama, driftu i garažnom treningu; stari oblici i njihovi rekordi ostaju. Simulacija je 2D i nije realni model pneumatika.
- Little Chef: nakon točnog redoslijeda slijedi virtualna priprema svih 24 recepta s različitim potezima za rezanje, miješanje, ulijevanje, zagrijavanje, oblikovanje i dodavanje. Radna površina reagira na povlačenje ili dodir, a velik gumb služi kao alternativa. Napredak se sprema nakon svakog poteza; prekinuta gesta ne broji se. Stari zapis usred recepta učitava se, stari dovršeni recepti ostaju. Postojeće tri faze bodovanja zadržane; priprema ne daje zasebne bodove. Priprema je stilizirana simulacija, ne uputa za kuhanje.
- Little Detective: istraživanje u ilustriranim prostorijama s interaktivnim predmetima za sve 36 slučajeva. Četiri vizualna istražna kutka; klik na predmet otvara isti stvarni dokaz kao dosadašnja kartica. Bilježnica, pomoć, osoba i jedinstvena rješenja ostaju. Nije promijenjen izvorni tekst slučajeva; scene predstavljaju prostor za istraživanje dokaza, ne točnu lokaciju događaja.
- Dino World: tri male zajedničke aktivnosti (Dodaj lopticu, Skrivača, Tragovi u vrtu) dostupne u vrtu i igraonici nakon izlijeganja, kad je dino budan i kod kuće. Broj dovršetaka pamti se po dinosauru i lokalnom profilu. Nema odbrojavanja, novih zvjezdica, XP-a ili izravne potrošnje energije; postojeći sustav potreba i odmora i dalje radi. Aktivnosti u tijeku ne spremaju se, ali dnevnik dovršenih igara ostaje; reset ljubimca resetira i njegov dnevnik.
- Ažurirani Guided Play vodiči za četiri igre (uključujući drift). Svih 36 igara, postojeći profili i napredak, radionice iz Creative Freedom i prethodne nadogradnje ostaju. Bez vanjskih ovisnosti ili novih medija. 271 offline resurs. Prije nadogradnje izvezi JSON sigurnosnu kopiju i učitaj samo datoteke Update paketa ako si na v1.0.28.

---

# Kids World v1.0.28 — Creative Freedom

- Tangram World: povlačenje iz zbirke na zadanu siluetu u klasičnim slagalicama. Nova radionica Slobodno slaganje sa svih sedam dijelova, slobodnim položajima, zakretanjem za 90°, zrcaljenjem paralelograma, finim pomicanjem, poništavanjem/ponavljanjem, tri imenovana projekta i PNG izvozom. Slobodno platno dopušta preklapanje, nema bodovanja ni provjere siluete.
- Marble Machine: tri imenovana vlastita stroja, mreža 7 × 8, rampe ↙ ↓ ↘, kameni blokovi, kristali i odabir ulaza/izlaza jedne kuglice. Pokreni, zaustavi, promatraj put i ispravi dizajn. Originalnih 36 zadataka ostaje. Radionica je logička simulacija po redovima, ne potpuna fizika.
- Train World: tri imenovane mreže 8 × 8 s automatskim povezivanjem susjednih tračnica, granama, postajama i izborom polazišta/cilja. Vlak bira najkraću povezanu rutu, javlja koliko je postaja posjetio. Nepovezana ruta ima jasnu povratnu poruku. Izvornih 30 ruta ostaje.
- Builder World: šest trajnih parcela (prve tri ostaju), 10 novih elemenata dostupnih bez otključavanja, filter podloga/građevina/otključanih elemenata i izvoz trenutnog prikaza u PNG. Postojeća mreža 12 × 12, misije i uvjeti otključavanja starih elemenata ostaju.
- Comic Studio: položaj glavnog i drugog lika, rekvizita i govornog oblačića/teksta uređuje se povlačenjem po platnu ili strelicama. Položaji se spremaju zasebno po kadru, kopija kadra je neovisna, vraćanje početnih položaja dostupno. Stari stripovi bez novih polja imaju dosadašnje položaje. PNG uključuje uređeni raspored.
- Tri nova Guided Play vodiča; ažurirane upute za Builder i Comic. Radionice dostupne u Slobodno, odvojene od klasičnih kampanja, Smart Learninga i ekspedicija. Bez novih bodova, zvjezdica ili nagrada za slobodne radionice; podaci u postojećem lokalnom profilu i JSON sigurnosnoj kopiji. Pokreti mišem/dodirom, tipkovnica i kontrolne tipke. Animacija stroja i vlaka miruje na pauzi, nema animacijske petlje dok se ne pokrene.
- Svih 36 igara, postojeći sadržaj, svih 60 MP3 zapisa i prethodni napredak zadržani. 271 offline resurs. Nema novih vanjskih ovisnosti.
- Prije nadogradnje izvezi JSON sigurnosnu kopiju. Učitaj samo datoteke Update paketa ako si na v1.0.27.

---

# Kids World v1.0.27 — Advanced Learning

- Math Adventure: odabir, samostalni unos cijelog broja ili kombinirani zadaci. Velika dodirna brojčana tipkovnica, fizička tipkovnica i Enter. Netočan ili nevaljani unos ne mijenja zadatak; točan odgovor automatski nastavlja nakon 1,4 sekunde aktivnog vremena. Interaktivni sat, bojanje razlomka i prepoznavanje oblika zadržavaju svoje kontrole. Rekordi pisanja su odvojeni od starog načina.
- English Quest: svih 12 lekcija (60 izraza) u izvornom načinu, samostalnom pisanju prijevoda i slušanju/diktatu. Lokalni MP3 zapisi. Provjera tolerira velika/mala slova, razmake i završnu interpunkciju; ne prihvaća pogrešno napisane riječi. Pomoć daje prvo slovo, broj slova ili riječi. Odvojene nedovršene sesije prema načinu, zajednički ukupni napredak po lekciji; rezultati novih načina imaju zasebne oznake.
- Smart Learning: matematika na razinama 1–2 odabir, 3 kombinirano, 4–5 pisanje za brojčane zadatke. English Quest 1–2 odabir/slaganje, 3–4 pisanje, 5 diktat. Sve postojeće razine i profili ostaju.
- Music and Dance: opcionalni notni zapis u trima glazbenim vježbama, violinski ključ i visine C4–C5, istaknuta sljedeća nota i praćenje reprodukcije. Zadržani SO i TI, postojeći instrumenti i teorija. Prikaz jednakih trajanja nota nije napredni uređivač partitura.
- Ažurirana četiri pokazna vodiča za nove načine unosa. Bez novih ovisnosti ili medijskih datoteka. Sačuvano svih 36 igara, prethodni napredak i 270 offline resursa.
- Prije nadogradnje izvezi JSON sigurnosnu kopiju. Učitaj samo datoteke Update paketa ako si na v1.0.26.4.

---

# Kids World v1.0.26.4 — Learning & Playability

- Math Adventure: automatski nastavak 1,4 sekunde nakon točnog odgovora u svim vrstama zadataka, bez dodatnog klika. Netočan odgovor zadržava zadatak. Pauza zaustavlja odbrojavanje. Složeni interaktivni zadaci zadržavaju potvrdu odgovora.
- World Explorer: nizinski, brežuljkasti, gorski i primorski zavičaj; po 12 novih pitanja, objašnjenja i ilustracija područja. Slobodno i Smart Learning podržavaju nove teme; postojeći redoslijed kampanje je očuvan.
- Code Quest: nakon uspjeha prikazuje Python ekvivalent stvarno složenih naredbi, uključujući petlje i uvjete, te cjelovit samostalan primjer s pomoćnim funkcijama. Python se ne izvršava u aplikaciji.
- Science Lab: animirane demonstracije svih 12 vrsta pokusa, objašnjenje nakon demonstracije, ponavljanje bez dodatnih bodova, pauza i smanjeno kretanje.
- Mini Golf World: izravan udarac pri otpuštanju prsta ili miša na terenu; prekid dodira ne puca. Klizači i gumb ostaju kao alternativa. Vodič je usklađen.
- Dodatno: fokus tipkovnice, prečaci za odabir odgovora u Word Adventureu i World Exploreru, Sudoku navigacija bez preskakanja retka, očuvanje fokusa, opis sukoba i bilješki; Traffic Escape sigurniji prekid povlačenja i poruka pri blokiranom smjeru.
- Zadržano svih 36 igara, lokalna pohrana i prethodni napredak. Prije nadogradnje izvezi JSON sigurnosnu kopiju. Offline paket: 270 resursa, bez novih vanjskih ovisnosti.

---

# Kids World v1.0.26.3 — Guided Play

- Svih 36 igara: isti pristup „Kako se igra?”, pokazni primjeri s animiranim pokazivačem, ponavljanje i neobvezna samostalna vježba. Vodiči prikazuju pojednostavljene situacije i ne mijenjaju rezultat, valute ni spremljeni sadržaj.
- 79 varijanti vodiča; 129 koraka, uključujući posebne mini demonstracije za golf, Tangram, Sudoku, Crystal Beam, Marble Machine, Traffic Escape i druge igre. Animacija se ne pokreće sama kad je uključeno smanjeno kretanje.
- Jasne kartice Smart Learning i Slobodno; prikazuje se samo odabrana skupina postavki. Slobodno uključuje klasičnu igru i postojeće avanture. Dino World ima isti izbor.
- Vodič se prvi put prikazuje prije pokretanja odabrane varijante. Potvrdi „Ne prikazuj više automatski za ovu igru” i završi ili preskoči vodič. Ručni pristup ostaje u postavkama igre, na gumbu ? i u pauzi. Vodiči se spremaju zasebno po profilu; staro stanje nije obrisano.
- Bez novih vanjskih ovisnosti ili multimedijskih datoteka. Offline paket: 270 resursa. Izvezi JSON sigurnosnu kopiju i zamijeni datoteke iz Update ZIP-a u korijenu verzije 1.0.26.2.

---

# Kids World v1.0.26.2 — Mini Golf & Music

- Mini Golf World: dodirni ili povuci bilo gdje po terenu da podesiš smjer i snagu, zatim pritisni Udari. Strelica i postotak vidljivi su na terenu. Opcionalno koristi praćku (povuci unatrag i pusti) ili klizače.
- Prerađeno je svih 50 terena (10 tipova u 5 svjetova): zavoji, slalom, okrugli odbojnici, prolazi, različite lokalne podloge i vodene prepreke. U vodi se loptica vraća na mjesto zadnjeg udarca, a udarac se broji. Pomoć označava prolaz, ne zadanu snagu. Stari zapisi i medalje ostaju; novi rekordi terena čuvaju se zasebno.
- Music and Dance: oznake DO, RE, MI, FA, SO, LA, TI, DO↑ u studiju, glazbenoj školi, vježbama i teoriji. Frekvencije i postojeće skladbe nisu mijenjane.
- Bez novih igara ili resursa. Izvezi JSON sigurnosnu kopiju i zamijeni datoteke iz Update ZIP-a u korijenu verzije 1.0.26.1. Provjeri dubinski offline paket (270/270 resursa).

---

# Kids World v1.0.26.1 — Compact Navigation

Manja nadogradnja na Family Edition v1.0.26. Početna i Igre prikazuju kartice igara bez velikih navigacijskih bannera. Na računalu su prečaci u grupiranom lijevom izborniku, na mobitelu pod Više. Posebne misije imaju izravan pristup albumu; postojeći prikaz nagrada ostaje dostupan. Nema izmjena spremljenih podataka, nagrada ni pravila igara.

## Nadogradnja

Izvezi JSON sigurnosnu kopiju. Raspakiraj `Kids_World_v1.0.26.1_GitHub_Update.zip` u postojeći repozitorij v1.0.26 i zamijeni istoimene datoteke. Zadrži istu adresu. Primijeni nadogradnju i dubinski provjeri offline paket (270/270 resursa). Na mobitelu provjeri izbornik Više i pokretanje igre.

---

# Kids World v1.0.26 — Family Edition

Zadržano je svih 36 igara, postojeći profili, Smart Learning, Connected Universe, Personal World, zvjezdice i lokalni napredak. Family Edition uvodi prošireni Roditeljski kutak, dobrovoljni tjedni plan i 12 obiteljskih aktivnosti bez ekrana. Nema računa, oblaka, oglasa ili obveznog vremena igranja.

## Nadogradnja s v1.0.25

1. Izvezi JSON sigurnosnu kopiju napretka svih profila iz Postavki. Ne objavljuj osobne podatke na GitHubu.
2. Raspakiraj `Kids_World_v1.0.26_GitHub_Update.zip` u postojeći repozitorij: zamijeni istoimene datoteke i dodaj novu `family-edition.js`. Ne briši mape `art/`, `audio/` i `icons/`.
3. Ako imaš stariju verziju, koristi kompletan `Kids_World_v1.0.26_GitHub_Pages.zip`. Zadrži istu adresu GitHub Pagesa i putanju radi postojeće lokalne pohrane.
4. Primijeni nadogradnju i dubinski provjeri offline paket (270/270 resursa). Nakon toga provjeri instaliranu aplikaciju u zrakoplovnom načinu, uključujući zatvaranje i ponovno pokretanje, profile i zvuk.

## Obitelj i učenje

- **Pregled:** odaberi profil i razdoblje od posljednjih 7 ili 30 dana, odnosno ukupno. Prikazuju se aktivno vrijeme, aktivni dani s datiranim zapisima, broj istraženih igara, dovršene partije, raspodjela po kategorijama i usporedba s prethodnim jednakim razdobljem. Prijedlozi daju prednost igrama koje su manje korištene u zadnjih 30 dana; nisu procjena znanja. Stari rezultati bez datuma nisu naknadno raspoređeni po danima.
- **Izvještaj:** lokalni HTML za odabrani profil i razdoblje možeš otvoriti u pregledniku, ispisati ili spremiti kao PDF opcijom ispisa. Postojeći CSV izvoz ostaje dostupan. Izvještaji nisu školske ocjene niti usporedba djece.
- **Tjedni plan:** odaberi 3, 5 ili 7 različitih igara, usmjerenje i prijedlog, a svaku igru možeš zamijeniti. Plan je za kalendarski tjedan od ponedjeljka do nedjelje. Zadatak se priznaje jednom za odabranu igru nakon valjane Smart Learning vježbe ili potvrđenog vođenog kreativnog zadatka, ne samim pokretanjem. Uređivanje plana zadržava već zabilježene aktivnosti tog tjedna. Novi tjedan počinje bez obveznog plana. Prikazuje se do 12 prethodnih tjedana, a u pohrani se čuva do 104 tjedna.
- **Obiteljski izazovi:** 12 aktivnosti izvan ekrana. Odrasla osoba može potvrditi sudjelovanje jednog ili više lokalnih profila i po potrebi poništiti potvrdu za odabrani profil. Potvrde su jednokratne po aktivnosti i profilu, bez XP-a, zvjezdica, rokova ili rangiranja.
- **Moj tjedni plan:** djetetu dostupan s početne stranice, Mojeg svijeta i Smart Learninga. Može pokrenuti planiranu vježbu vlastitim tempom ili nastaviti slobodno igranje.

Novi podatci spremljeni su u opcionalni objekt `familyPlus` postojećeg profila, bez promjene ključa pohrane. Ulaze u JSON sigurnosnu kopiju. Reset pojedine igre ne briše potvrđene aktivnosti tjednog plana ni obiteljske potvrde. Roditeljski kutak nije zaključan PIN-om; nije sustav roditeljske kontrole uređaja.

---

## Prethodne verzije

# Kids World v1.0.25 — Personal World

Svih 36 igara, Smart Learning, Connected Universe, prethodni napredak, avatar, trgovine, ekspedicije i lokalni profili ostaju dostupni. Novi osobni svijet koristi postojeće zvjezdice i blaga, bez interneta, računa, reklama i pravog novca.

## Nadogradnja s v1.0.24

1. Izvezi JSON sigurnosnu kopiju napretka svih profila iz Postavki. Ne objavljuj osobnu sigurnosnu kopiju na GitHubu.
2. Raspakiraj `Kids_World_v1.0.25_GitHub_Update.zip` i zamijeni istoimene datoteke te dodaj `personal.js` u korijen postojećeg repozitorija. Mape `art/`, `audio/` i `icons/` ne mijenjaju se. Nemoj brisati druge datoteke.
3. Ako imaš stariju verziju, koristi kompletan `Kids_World_v1.0.25_GitHub_Pages.zip`. Zadrži istu adresu i putanju GitHub Pagesa radi postojeće lokalne pohrane.
4. Primijeni nadogradnju i dubinski provjeri offline paket (269/269 resursa). Nakon toga testiraj instaliranu aplikaciju u zrakoplovnom načinu, uključujući zatvaranje i ponovno pokretanje, profile i zvuk.

## Personal World

- Na Početnoj, u Mojem svijetu, Nagradama i Mapi svjetova postoji pristup osobnom otoku. Šest kartica: Otok, Kućica, Trofeji, Suveniri, Trgovina, Avatar.
- 15 unaprijed definiranih mjesta: šest na otoku, šest u kućici i tri postolja za blaga. Šest početnih predmeta su besplatni i već postavljeni. Odaberi mjesto, zatim predmet iz inventara; možeš premjestiti ili ukloniti predmet bez dodatnog troška. Predmet se može postaviti samo na jedno mjesto i u odgovarajuće područje. Otok ima vlastiti naziv do 24 znaka. Vrati početni raspored briše samo raspored i vraća početne predmete; inventar, tema, avatar, blaga i zvjezdice ostaju.
- 18 dekoracija u trgovini (devet za otok i devet za kućicu, 8–24 zvjezdice). Četiri teme: Zelena livada (besplatna), Tropski zaljev (22 zvjezdice), Zlatni zalazak (26 zvjezdica), Zvjezdana noć (500 XP, bez trošenja XP-a). Kupljena tema i dekoracija ostaju u inventaru. Kupnja se izričito potvrđuje; nema dvostruke naplate, nema prodaje ni slučajnih nagrada.
- 36 jedinstvenih suvenira, po jedan iz svake igre: otključavaju se zabilježenom odigranom igrom, dovršenom Smart Learning vježbom ili osvojenim ekspedicijskim pečatom. Besplatno se preuzimaju u kartici Suveniri. Uvažava se i prethodno zabilježeni napredak. Suveniri već preuzeti ostaju nakon pojedinačnog reseta igre; nepreuzeti suvenir ponovno zahtijeva uvjet ako se jedini dokaz napretka resetira. Za suvenire se ne dodjeljuju dodatne zvjezdice ni XP.
- Svih 12 postojećih ekspedicijskih blaga može se pregledati u albumu i izložiti na tri postolja, bez ponovne dodjele XP-a ili zvjezdica; postojeće preuzimanje nagrada ostaje na Mapi svjetova.
- Osam opcija avatara (uključujući Bez dodatka): kapa, mašna i cvijet besplatni; šešir na 200 XP, medalja nakon 12 preuzetih suvenira, zvjezdani ukras nakon šest ekspedicija i kruna nakon svih 12 ekspedicija. Staro lice, pozadina, okvir i ukras ostaju i mogu se uređivati u postojećem editoru avatara.
- Podaci su dio postojećeg profila, u opcionalnom objektu `personalWorld`. Starije kopije rade bez obvezne migracije i bez promjene novčanika. Inventar i raspored ulaze u JSON kopiju. U slučaju neuspjeha lokalnog spremanja promjena i potrošene zvjezdice vraćaju se u memoriji na prethodno stanje. Roditeljski kutak prikazuje suvenire, blaga i broj uređenih mjesta za odabrani profil. Nema vremenskih rokova ili gubitka uređenja zbog neigranja.

## Provjera

- Model: 18 kupnji dekoracija, 36 preuzimanja suvenira, 12 ekspedicijskih blaga, premještanje i uklanjanje svih 60 početnih/kupljivih/igračkih predmeta, četiri teme, osam opcija avatara, odbijanje neispravnog mjesta, dvostrukih kupnji i nedovoljnih zvjezdica; normalizacija neispravnog stanja, JSON i odvajanje profila.
- Chromium: svih šest kartica na 320/390/1440 px, bez vodoravnog prelijevanja dokumenta; stvarni dodir za kupnju i raspored, postojeći editor avatara, stara JSON kopija, uvoz nove kopije, reset jedne igre, dva profila, roditeljski prikaz, stvarno dovršen vođeni Dino zadatak i preuzimanje suvenira, simulirani neuspjeh spremanja i vraćanje kupnje. Regresijski pokrenuto svih 36 igara iz Connected Universea uz provjeru izlaza bez neopravdane dodjele pečata. Dodatno odigran detektivski slučaj i provjereno otključavanje priče, ekspedicijska nagrada i album. Nema JS iznimaka u tim testovima. Nisu ponovljene sve razine.
- Simulirani Service Worker/Cache API: 269/269, dubinska provjera, offline navigacija i MP3 rasponi; odbijene četiri neispravne nadogradnje. Stvarni instalirani PWA, IndexedDB i fizički uređaji još nisu provjereni. Test preglednika učitava stvarni HTML/CSS/JS izravno u dokument uz simuliranu lokalnu pohranu. Nije izrađen APK niti izvršena objava.

---

## Prethodne verzije (povijesne upute)

# Kids World v1.0.24 — Connected Universe

Svih 36 igara, postojeći Connected World, Smart Learning, klasične kampanje, trgovine, kolekcije, profili i napredak ostaju dostupni. Novi način igranja potpuno je lokalni i dobrovoljan.

## Nadogradnja s v1.0.23

1. Izvezi JSON sigurnosnu kopiju napretka svih profila iz Postavki. Ne objavljuj osobnu sigurnosnu kopiju na GitHubu.
2. Raspakiraj `Kids_World_v1.0.24_GitHub_Update.zip` i zamijeni istoimene datoteke te dodaj `expeditions.js` u korijen postojećeg repozitorija. Mape `art/`, `audio/` i `icons/` ne mijenjaju se. Nemoj brisati druge datoteke.
3. Ako imaš stariju verziju, koristi kompletan `Kids_World_v1.0.24_GitHub_Pages.zip`. Zadrži istu adresu i putanju GitHub Pagesa radi postojeće lokalne pohrane.
4. Primijeni nadogradnju i dubinski provjeri offline paket (268/268 resursa). Nakon toga testiraj instaliranu aplikaciju u zrakoplovnom načinu, uključujući zatvaranje i ponovno pokretanje, profile i zvuk.

## Connected Universe

- Mapa svjetova dostupna je na Početnoj, u Igrama, Mojem svijetu, Nagradama i Napretku. Ima šest tematskih područja i 12 ekspedicija s po tri postaje. Svaka od 36 igara pojavljuje se točno jednom. Ekspedicije se mogu započeti u bilo kojem redoslijedu; postaje unutar ekspedicije slijede redom.
- Postaja pokreće postojeću Smart Learning vježbu s preporučenim područjem i trenutačnom težinom aktivnog profila. Pečat se dodjeljuje samo ako postoji valjan rezultat dovršene vježbe ili, u igrama koje mjere ostvarenje cilja, najmanje 60% cilja. Četiri vođena zadatka potvrđuje dijete; nema ocjenjivanja kreativnog rada. Otvaranje ili nedovršeni izlazak ne daje pečat. Uobičajena Smart Learning evidencija i nagrade ostaju.
- Završetak tri postaje otključava blago u albumu i omogućuje jednokratno preuzimanje 60 XP i 12 zvjezdica. Ukupno 12 blaga, šest priča nakon obje ekspedicije u području i završna stranica Čuvar povezanih svjetova nakon svih 12 ekspedicija. Ukupna dodatna nagrada ako se preuzmu sve: 720 XP i 144 zvjezdice. Slobodno igranje nikada nije zaključano.
- Napredak i preuzete nagrade spremaju se u novi opcionalni objekt `expeditions` unutar postojećeg lokalnog profila i JSON kopije. Nema retroaktivnog dodjeljivanja pečata starim igrama. Pojedinačni reset igre zadržava povijesne ekspedicijske pečate, blaga i preuzete nagrade. Roditeljski kutak prikazuje ukupne ekspedicijske rezultate za odabrani profil; ne filtriraju se prema datumu. Nema vremenskih rokova, rangiranja ni obaveznog dnevnog igranja.
- Zadržane su stare povezane misije (njihov se izvorni opseg ne mijenja), trgovine i avatar; osvježeni su zastarjeli opisi ukupnog broja igara.

## Provjera

- Model: 36 postaja, 12 jednokratnih nagrada, šest priča, završna stranica; provjerene neispravne i ponovljene postaje, prerano i dvostruko preuzimanje, neispravni uvezeni podaci i odvojeni profili.
- Chromium: svih 36 stvarnih igara pokrenuto iz odgovarajućih postaja uz pripremljene testne zapise; izlazak bez rezultata ne dodjeljuje pečat. Odigrana cijela ekspedicija English Quest → Little Chef → Little Detective, stvarni napredak između postaja i preuzimanje nagrade; dodatno potvrđen vođeni Dino zadatak. Testirani album, otključavanje priče, uvoz JSON-a, reset igre, profili, roditeljski kutak i prikazi na 320/390/1440 px. Nema JS iznimaka u tim testovima. Nisu odigrane sve razine niti svih 36 ekspedicijskih postaja do završetka.
- Simulirani Service Worker/Cache API: 268/268, dubinska provjera, offline navigacija i MP3 rasponi; odbijene četiri neispravne nadogradnje. Stvarni instalirani PWA, IndexedDB i fizički uređaji još nisu provjereni. Test preglednika učitava stvarni HTML/CSS/JS izravno u dokument uz simuliranu lokalnu pohranu. Nije izrađen APK niti izvršena objava.

---

## Prethodne verzije (povijesne upute)

# Kids World v1.0.23 — Smart Learning Universe

Sve 36 igre ostaju dostupne. Smart Learning je dobrovoljan, radi lokalno i odvojeno po profilu, bez interneta, računa, AI servisa ili novih ovisnosti.

## Nadogradnja s v1.0.22

1. Izvezi JSON sigurnosnu kopiju napretka svih profila iz Postavki. Ne objavljuj osobnu sigurnosnu kopiju na GitHubu.
2. Raspakiraj `Kids_World_v1.0.23_GitHub_Update.zip` i zamijeni istoimene datoteke u korijenu postojećeg repozitorija. Mape `art/`, `audio/` i `icons/` ne mijenjaju se. Nemoj brisati druge datoteke.
3. Ako imaš stariju verziju, koristi kompletan `Kids_World_v1.0.23_GitHub_Pages.zip`. Zadrži istu adresu i putanju GitHub Pagesa radi postojeće lokalne pohrane.
4. Primijeni nadogradnju i dubinski provjeri offline paket (267/267 resursa). Nakon toga testiraj instaliranu aplikaciju u zrakoplovnom načinu, uključujući zatvaranje i ponovno pokretanje, profile i zvuk.

## Smart Learning Universe

- Početna, Igre i Napredak vode u Moj plan učenja. Tri preporuke odabiru manje vježbane igre iz svake kategorije. Svih 36 igara može se pokrenuti iz plana. Odabir je dobrovoljan; nema obaveznih dnevnih zadataka.
- 32 igre koriste prilagodljive parametre: veličina ploče, broj zadataka, brzina, broj redova ili cilj, izbor staze/lekcije/mozgalice. Postoji 78 područja ukupno (74 prilagodljiva i 4 vođena), svako s pet razina. Klasična kampanja logičkih igara poštuje postojeće zaključane razine.
- Postojeći podaci Smart Learninga iz devet ranije podržanih igara zadržavaju se. Dvije usporedive vježbe s pokazateljem najmanje 80% povećavaju razinu; dvije ispod 55% je smanjuju, uz granice 1–5. Mjerilo ovisi o igri (prvi samostalni pokušaj, pomoć, potezi, cilj, udarci itd.). Fruit Catch i Builder World napreduju na osnovi dovršenih misija; nemaju automatsko snižavanje na temelju pogrešaka. Prekinuta igra bez valjanih podataka ne snižava razinu. Završetak arkadne igre zbog gubitka svih života ili kraja partije jest rezultat. Pokazatelj nije školska ocjena.
- Akvarij, Magic Paint, Dino World i Comic Studio imaju vođene zadatke koje dijete samo potvrđuje. Dvije potvrde na razini vode do sljedećeg zadatka; nema postotka ili vrednovanja kreativnog rada. Potvrda je jednokratna po sesiji.
- U postavkama Smart Learninga može se ručno prilagoditi razina područja bez brisanja rezultata. Smart Learning ne mijenja ručne postavke; uobičajeni napredak igre, nagrade i zapisi riješenih razina i dalje se evidentiraju. Postojeći model pohrane i JSON sigurnosna kopija ostaju kompatibilni.
- Roditeljski kutak prikazuje sva područja, razine, broj vježbi i posljednji usporedivi pokazatelj po profilu. Vođeni zadaci nemaju ocjenu. Podaci Smart Learninga su ukupni, neovisno o datumskoj statistici roditeljskog kutka.

## Provjera

- Model: 390 kombinacija područja i razina; 74 provjere napredovanja i nedovršenog izlaska, 72 provjere automatskog snižavanja, četiri vođena područja.
- Chromium: svih 36 igara pokrenuto iz novog plana, potvrde četiri vođena zadatka, prikaz plana na 320/390/1440 px, dva stvarno riješena detektivska slučaja i prelazak na višu razinu, ručni odabir težine, dva profila, uvoz starog Smart Learning zapisa, reset jedne igre. Nema JS iznimaka u tim testovima. Nije odigrana svaka razina svake igre.
- Simulirani Service Worker/Cache API: 267/267, dubinska provjera, offline navigacija i MP3 rasponi; odbijene četiri neispravne nadogradnje. Stvarni instalirani PWA, IndexedDB i fizički uređaji još nisu provjereni. Test preglednika učitava stvarni HTML/CSS/JS izravno u dokument uz simuliranu lokalnu pohranu. Nije izrađen APK niti izvršena objava.

---

## Prethodne verzije (povijesne upute)

# Kids World v1.0.22 — Quality & Performance

36 igara, po 12 u svakoj kategoriji. Ova verzija optimizira postojeće igre, bez dodavanja novih i bez promjene formata lokalnih podataka.

## Nadogradnja s v1.0.21

1. Izvezi JSON sigurnosnu kopiju napretka svih profila iz Postavki. Ne objavljuj osobnu sigurnosnu kopiju na GitHubu.
2. Raspakiraj `Kids_World_v1.0.22_GitHub_Update.zip` i zamijeni istoimene datoteke u korijenu postojećeg repozitorija. Mape `art/`, `audio/` i `icons/` ne mijenjaju se. Nemoj brisati druge datoteke.
3. Ako imaš stariju verziju od v1.0.21, koristi kompletan `Kids_World_v1.0.22_GitHub_Pages.zip`. Zadrži istu adresu i putanju GitHub Pagesa radi postojeće lokalne pohrane.
4. Otvori aplikaciju na mreži, primijeni ponuđenu nadogradnju, potvrdi oznaku v1.0.22 i u Postavkama pokreni dubinsku provjeru offline paketa (267/267 resursa). Instalirani PWA zatvori, uključi zrakoplovni način i ponovno pokreni aplikaciju; provjeri igre, audio u English Questu, profile i pohranu nakon zatvaranja.

## Što je promijenjeno

- Ispravljeno mjerenje aktivnog vremena u roditeljskoj i pojedinačnoj statistici, bez uračunavanja pauze. Povijesni zapisi nisu preračunati.
- Manje nepotrebnih izmjena DOM-a: HUD i status lokalne pohrane osvježavaju se samo pri promjeni; naslovnice 36 igara učitavaju se odgođeno. Zajednička animacijska petlja ograničava ažuriranja na najviše približno 60 Hz; Dino Life ažurira svoj model približno 10 Hz. Statične zagonetke bez animacije koriste sat aktivnog vremena umjesto prazne animacijske petlje.
- Prilagođene dodirne kontrole, posebno Kocke u padu, Magic Paint, Sudoku World, English Quest i druge igre. Paleta boja Magic Painta ima dva reda s vodoravnim pomicanjem. Guste ploče zagonetki zadržavaju svoj raspored.
- Service worker prije aktivacije provjerava verziju, popis, duljinu i SHA-256 sadržaja offline resursa. Neispravan novi paket odbija se, a njegova nepotpuna predmemorija briše. Nema novih mrežnih ovisnosti.

## Provjera

- Chromium: svih 36 igara otvorilo je prvi vodič i pokrenulo stvarnu igru; 320 × 720, 390 × 844 i 1440 × 900 px; provjera pauze, nastavka i završavanja sesije. Nema vodoravnog prelijevanja dokumenta niti JavaScript iznimaka u tim testovima. Za svih 36 dodatno su provjerene odabrane interakcije u igrama; nije odigrana svaka razina i svaki način igre.
- 12 igara Brain Challenge, Knowledge Universe, Creative Universe i Master Logic: opsežnije regresije, uključujući dovršavanje zagonetki, spremanje i nastavak, izvoz stripa, audio dekodiranje, uvoz JSON-a, napredak i reset.
- Simulirani Service Worker/Cache API: 267/267 resursa, offline navigacija, MP3 rasponi bajtova, odbijanje oštećenog sadržaja i pogrešnog manifesta. Stvarna HTTP navigacija u testnom pregledniku bila je blokirana, pa nisu testirani stvarni PWA install, IndexedDB i offline pokretanje na fizičkom uređaju. Test pohrane koristi simulirani localStorage. Mjerenja performansi su laboratorijska, ne predstavljaju ukupno ubrzanje aplikacije ili uštedu baterije.
- Nije izrađen APK niti je izvršena objava na GitHubu.

---

## Prethodne verzije (povijesne upute)

# Kids World v1.0.19 — Knowledge Universe

30 igara u tri kategorije: 12 u Uči i istražuj, 9 u Zabava i kreativnost, 9 u Mozgalice i logika. 36 novih tematskih lekcija s ukupno 180 aktivnosti. Aplikacija je i dalje lokalna, bez računa, Cloud Savea, oglasa ili vanjskih API-ja.

## Nadogradnja s v1.0.18

1. Izvezite JSON sigurnosnu kopiju napretka iz Postavki.
2. Raspakirajte `Kids_World_v1.0.19_GitHub_Update.zip`. U postojeću mapu `art/` prenesite tri nove naslovne ilustracije, a novu mapu `audio/` sa svih 60 MP3 zapisa prenesite u korijen repozitorija. Sve ostale datoteke iz korijena ZIP-a učitajte u korijen repozitorija i zamijenite istoimene datoteke. Nemojte brisati druge datoteke.
3. Ako imate stariju verziju ili želite cijeli projekt, raspakirajte `Kids_World_v1.0.19_GitHub_Pages.zip` u korijen. `index.html`, `sw.js`, `art/`, `audio/`, `icons/` i `.nojekyll` trebaju ostati na istoj razini.
4. Zadržite istu GitHub Pages adresu radi lokalnih podataka. Primijenite ponuđenu nadogradnju dok ste spojeni na internet. U Postavkama pokrenite dubinsku provjeru offline paketa (255 resursa). Nakon uspješne provjere isključite mrežu i pokrenite sve tri nove igre, uključujući zvučnik u English Questu.

## Knowledge Universe

- **English Quest**: 12 lekcija po pet zadataka, 40 riječi i 20 fraza/rečenica; prijevod HR–EN, EN–HR, slaganje slova i rečenica, rječnik svake lekcije te 60 lokalnih MP3 zapisa sintetiziranog britanskog engleskog izgovora (eSpeak). Audio se aktivira dodirom/klikom. Uključuje mogućnost proučavanja pojmova. Nema prepoznavanja govora ni ocjenjivanja izgovora.
- **Science Lab**: 12 laboratorija po pet izazova; plivanje/tonjenje, ravnoteža, sjene, magneti, voda i temperatura, boje svjetlosti, rampe, zvuk, strujni krug, biljke, trenje i provođenje topline. Odabir predviđanja, prikaz virtualnog rezultata i objašnjenje. Prikazi su pojednostavljeni i nisu slobodne fizikalne simulacije niti upute za izvođenje pokusa uživo.
- **Nature Explorer**: 12 ekspedicija po pet aktivnosti: šuma, more, livada, polarni krajevi, pustinja, slatka voda, planine, tropi, skupine životinja, životni ciklusi, hranidbeni lanci i zaštita prirode. 60 jedinstvenih kartica osobnog dnevnika; kartice se otključavaju točnim odgovorima.
- Tri interaktivna vodiča (šest koraka), pomoć, ponavljanje, odabir teme, beskrajna avantura (ponavlja tematske lekcije nakon 12.), automatsko lokalno spremanje nakon odabira/poteza, osobni rekordi, 9 novih nagradnih misija i 4 medalje. Pojedinačni reset, roditeljska statistika i JSON kopije obuhvaćaju nove igre; prethodni podaci i nagrade ostaju kompatibilni.
- Offline paket sadrži 255 resursa, uključujući 60 MP3 datoteka. Dodana je obrada zahtjeva za raspon bajtova u predmemoriranim MP3 datotekama za mobilne medijske reproduktore. Ilustracije naslovnica izrađene su za Kids World; sličice unutar zadataka koriste lokalne sistemske emoji glifove.

## Provjera v1.0.19

- 180/180 aktivnosti: programska provjera odgovora, redoslijeda, spremanja, 60 laboratorijskih modela, 60 audio datoteka i 60 jedinstvenih kartica prirode.
- Chromium s izravno učitanim HTML/JS: 30 igara registrirano, otvaranje priprema svih 27 ranijih igara; dovršavanje engleskih lekcija i rečenica, pogrešan odgovor i nastavak, demonstracije svih 12 tipova Science Laba, Nature Explorer dnevnik i životni ciklusi, uvoz JSON kopije, napredak beskrajne avanture, roditeljska statistika, nagrade, pojedinačni reset, mobilni i desktop prikaz. Nema JavaScript pogrešaka u provedenim testovima. Nije izvršena potpuna regresija svih starih igara.
- Svih 60 MP3 zapisa dekodirano je u Chromium AudioContextu iz stvarnih datoteka dostavljenih kao data URL u testu. Simulirani Cache API: dubinska provjera 255/255, offline navigacija i MP3 rasponi bajtova. Lokalna/testna HTTP navigacija blokirana je u pregledniku ovog okruženja; stvarna instalacija PWA, IndexedDB i offline igranje na fizičkom uređaju ostaju za provjeru nakon objave.
- Nije izrađen APK niti je izvršena objava na GitHubu.

---

## Prethodne verzije (povijesne upute)

### Kids World v1.0.18 — Brain Challenge

27 igara u tri kategorije. 140 novih zagonetki, potpuno lokalno igranje, bez računa, Cloud Savea, oglasa ili vanjskih API-ja. Zadržani su svi postojeći sadržaji i format lokalnog spremanja.

## Nadogradnja

1. Izvezite JSON sigurnosnu kopiju napretka iz Postavki prije objave.
2. Ako je objavljena verzija v1.0.17, raspakirajte `Kids_World_v1.0.18_GitHub_Update.zip` i prenesite sve njegove datoteke u odgovarajuće mape postojećeg GitHub Pages repozitorija. Datoteke u `art/` ostaju u `art/`, a datoteka u `art/banners/` ostaje u `art/banners/`. Zamijenite istoimene datoteke; ne brišite ostale.
3. Ako želite cijeli projekt ili imate stariju verziju, koristite `Kids_World_v1.0.18_GitHub_Pages.zip`. `index.html`, `sw.js`, `art/`, `icons/` i `.nojekyll` trebaju biti u korijenu.
4. Zadržite istu GitHub Pages adresu da preglednik nastavi koristiti postojeću lokalnu pohranu. Nakon objave otvorite aplikaciju dok ste spojeni na internet, primijenite ponuđenu nadogradnju, provjerite oznaku v1.0.18 i u Postavkama pokrenite dubinsku provjeru offline paketa (189 resursa). Nakon uspješne provjere isključite mrežu i otvorite novu igru.

## Brain Challenge

- **Crystal Beam**: 40 razina, jedna do tri obojene zrake, ogledala, kristali i stijene. Dodir ili klik zakreće ogledalo; pomoć zakreće jedno ogledalo prema poznatom rješenju.
- **Sudoku World**: 60 jedinstveno rješivih ploča, po 20 za 4 × 4, 6 × 6 i 9 × 9. Prikaz brojeva ili simbola, označavanje sukoba, bilješke, gumica i pomoć. Tipkovnica: brojevi, strelice i Backspace.
- **Traffic Escape**: 40 prometnih ploča 6 × 6, s optimalnim brojem kliznih poteza od 2 do 19. Odabir vozila i odredišta, povlačenje ili strelice. Pomoć predlaže sljedeći potez, ako postoji pronađeno rješenje iz trenutačnog stanja.
- Dva interaktivna koraka vodiča za svaku igru, odabir razine, nastavak avanture, poništavanje poteza unutar sesije, vraćanje na početak. Napredak i nedovršeno stanje spremaju se po profilu nakon svakog poteza. Vodiči su bez bodova.
- Devet novih nagradnih misija, posebne Brain medalje i medalja za 27 svjetova; roditeljska statistika i pojedinačni reset prošireni su novim igrama. Postojeće nagrade ostaju.
- Offline manifest ažuriran je na 189 resursa. Sačuvan je izvorni Unicode naziv slike akvarija `art/banners/aquarium-Noć.webp`; manifest i ZIP koriste isti naziv.

## Provjera v1.0.18

- Svih 40 Crystal Beam razina provjereno je tragom svjetlosne zrake; početna stanja nisu već riješena.
- Svih 60 Sudoku ploča provjereno je neovisnim brojanjem rješenja; svaka ima točno jedno rješenje.
- Svih 40 Traffic Escape ploča riješeno je pretragom legalnih poteza; postignuti su deklarirani optimalni brojevi poteza.
- Chromium, izravno učitani HTML/JS: pokretanje 27 igara (24 stare provjerene do postavki/vodiča), prve razine novih igara, pomoć, bilješke, poništavanje, nastavak nakon simuliranog ponovnog učitavanja, roditeljska statistika, nagrade, pojedinačni reset, kompatibilnost primjera starih podataka i mobilni/desktop prikaz. Nije bilo JavaScript pogrešaka u provedenim testovima. Nije provedeno potpuno ponovno funkcionalno testiranje svih starih igara.
- Lokalni HTTP i file URL blokirani su u testnom pregledniku. Stvarna PWA instalacija, IndexedDB i offline navigacija na uređaju nisu potvrđeni. Provjera resursa i simulacija Cache API-ja služe za provjeru koda offline paketa; dubinsku provjeru treba izvršiti nakon objave na GitHub Pages.
- Nije izrađen APK; nije izvršena objava na GitHubu.

---

## Povijest verzija

### Kids World v1.0.17 — Adventure Universe

24 igre u tri kategorije. Potpuno lokalno igranje, bez računa, Cloud Savea ili vanjskih API-ja. Sačuvani su postojeći podaci i ilustracije.

## Objavljivanje na GitHub Pages

**Cijeli paket:** raspakirajte `Kids_World_v1.0.17_GitHub_Pages.zip` u korijen repozitorija. `index.html`, `sw.js`, `art/` i `icons/` trebaju biti na istoj razini. `.nojekyll` mora ostati u korijenu.

**Nadogradnja s v1.0.16:** najprije izvezite JSON sigurnosnu kopiju. U postojeću mapu `art/` učitajte tri nove ilustracije iz istoimene mape unutar ZIP-a (`jump.webp`, `golf.webp`, `builder.webp`). Zatim učitajte sve datoteke iz korijena `Kids_World_v1.0.17_GitHub_Update.zip` u korijen repozitorija. Ne mijenjajte postojeću adresu. Nakon objave primijenite nadogradnju i dubinski provjerite offline paket (183 resursa).

## Adventure Universe

- Jump Adventure: 50 deterministički generiranih platformskih razina u pet svjetova; tri težine i tri lika. Obavezni i bonus dragulji, kontrolne točke, prepreke i neke pomične platforme. Vodoravni klizač i skok na mobitelu, tipkovnica na računalu. Rekordi po razini i težini. Nema zasebnih skrivenih soba u ovom izdanju.
- Mini Golf World: 50 terena u pet svjetova, tri težine, odbijanje od prepreka i četiri vrste trenja podloge (trava, pijesak, led, mokro). Povlačenje prstom ili mišem, uz alternativne klizače za snagu i smjer. Pojedinačni teren, kup od pet terena i lokalno naizmjenično igranje dvoje djece na istom uređaju. Lokalni način za dvoje ne upisuje pojedinačni rekord; nije mrežna igra.
- Builder World: izometrijska ploča 12 × 12 s tri imenovane parcele, pet tema, 18 građevnih elemenata, postupno otključavanje, brisanje, poništavanje i vraćanje, povećavanje do 200% i pomicanje povećane ploče. Slobodna gradnja automatski sprema promjene. Zasebna ploča za graditeljske misije ne prepisuje slobodne parcele.
- Sve tri igre uključuju zasebne vodiče (četiri varijante, deset koraka), rekorde/napredak, roditeljsku statistiku, reset igre, JSON kopiju i devet novih misija. Kampanjske razine mogu se birati; beskrajna avantura koristi ponovno igranje nakon prvih 50 razina. Nedovršena partija skakanja ili golfa ne sprema se kao aktivna sesija.
- Sve tri naslovne ilustracije nove su i lokalne; prethodne ilustracije nisu mijenjane. U ovom izdanju nema mrežnog igranja, skrivenih prostorija u Jump Adventureu ni teleportera i pokretnih prepreka u golfu.

**Testiranje v1.0.17:** 150/150 kombinacija platformskih razina i težina dovršeno simulacijom upravljanja kroz kontroler; 150/150 golf kombinacija provjereno simuliranjem fizike udaraca. Chromium: prva razina, dodirne kontrole, dovršavanje golf terena, lokalni način za dvoje, ubrzana simulacija kupa od pet terena, gradnja, misija, povećavanje ploče, spremanje i reset, 4 vodiča/10 koraka, 12 kombinacija mobilnog/desktop prikaza te pokretanje 21 stare igre. Izravno učitani HTML/JS i simulirana lokalna pohrana; stvarni IndexedDB, instalacija PWA i offline rad na fizičkom uređaju nisu potvrđeni. Nije izrađen APK.

## Discovery Universe

- Word Adventure: šest područja — slaganje riječi, slovo koje nedostaje, slogovi, rečenice prema predlošku, vrste riječi i pravopis. 90 ilustriranih pojmova; slogovi i pravopis iz kuriranog lokalnog skupa.
- World Explorer: osam područja — hrvatski gradovi, sjedišta svih županija i Grada Zagreba, prirodna blaga, odabrane države Europe i svijeta, glavni gradovi, zastave i kontinenti. Karta je shematska (Natural Earth low resolution); hrvatska prirodna blaga prikazana su približnim točkama, a granice županija nisu uključene. 57 zastava je pohranjeno lokalno. Putovnica pamti jedinstvene pečate po području.
- Code Quest: tri područja — slijed naredbi, petlje s 2–5 ponavljanja i uvjet ako/inače. Naredbe se mogu premještati, brisati i pokretati od početka. Izazovi zahtijevaju skupljanje kristala i dolazak do cilja.
- Klasična vježba ima 5, 8 ili 10 zadataka, pet težina i opcionalnu pomoć. Nema odbrojavanja. Sve tri igre uključuju beskrajnu avanturu, Smart Learning, interaktivne vodiče, zasebne rekorde, reset, roditeljsku statistiku i 9 novih misija.
- Nema automatskog spremanja nezavršene partije. Geografski pečati spremaju se nakon uspješnog odgovora.
- Karte: Natural Earth (public domain, https://www.naturalearthdata.com/). Zastave i sličice pojmova: rasterizirani Noto Emoji glifovi; atribucija i licenca u `THIRD_PARTY_DISCOVERY.txt`. Tri naslovne ilustracije su originalne za Kids World.

## Napomena o testiranju

Programske provjere generatora i Smart Learninga te Chromium s izravno učitanim sadržajem i simuliranim lokalnim spremanjem. Lokalni URL blokiran je u testnom pregledniku pa stvarna instalacija servisnog radnika, IndexedDB i offline pokretanje na fizičkom mobitelu ostaju za korisničku provjeru.

## Novo u v1.0.15 — How to Play · All Games

- Preostalih 12 igara ima interaktivne vodiče prije prvog pokretanja: ukupno 40 varijanti i 65 koraka, uključujući zasebne upute za Galaxy Explorer, Turbo Circuit, parkiranje, drift, garažu, Dino Universe, interaktivni sat, razlomke i ostale načine. Šest vodiča mozgalica ostaje nepromijenjeno.
- Oznaka dovršenog ili preskočenog vodiča sprema se zasebno u postavke igre svakog profila. Zatvaranje vodiča križićem ne označava ga pregledanim. Za Smart Learning i beskrajnu avanturu vodič se otvara pri prvom susretu s igrom, bez prekidanja svake nove automatski odabrane vježbe. Klasični načini imaju vlastite oznake. Reset pojedine igre briše i njezine oznake vodiča.
- Gumb Kako se igra? dostupan je pri pripremi igre, u izborniku pauze te izravno u Dino domu. Praktični primjeri rade izolirano od stvarnih igara: nema XP-a, trošenja valuta, upisivanja rekorda, promjene ljubimca ili crteža. Prikazane mini-vježbe upravljanja služe učenju smjerova i pravila, a ne simulaciji pune fizike.
- Vodiči rade s dodirom i mišem; određene vježbe imaju i alternativne gumbe. Navigacija je stalno vidljiva u podnožju novih vodiča. Nema mrežnih zahtjeva za novi modul.
- Testiranje: u Chromiumu je provjereno dovršavanje vodiča kroz stvarne pripreme svih 12 igara, uključujući joystick dodirom, sat dodirom, crtanje mišem, reset primjera, ponovno otvaranje i preskakanje/zatvaranje vodiča. Svih 40 varijanti i 65 koraka dodatno je provjereno programskim aktiviranjem stvarnih DOM kontrola na 320 px. Četiri prioritetna vodiča provjerena su i na 390 × 844, 844 × 390 i 1366 × 768; šest postojećih logičkih vodiča provjereno je pokretanjem i preskakanjem iz pripreme. Nije bilo JavaScript grešaka u navedenim testovima. Testno okruženje blokira localhost u Chromiumu, stoga je upotrijebljen izravno učitani HTML/JS s simuliranom lokalnom pohranom. Offline paket provjeren je usporedbom resursa i hash vrijednosti, ali nije potvrđena stvarna PWA instalacija/nadogradnja na fizičkom uređaju.

## Novo u v1.0.14 — Logic Universe Plus

- Svih šest logičkih igara ima kratki vodič prije prvog pokretanja igre na pojedinom profilu. Vodiči imaju 1–3 koraka, uključujući praktične primjere. Pokreću se i za stare profile koji još nisu vidjeli novi vodič. Mogu se preskočiti i ponovno otvoriti iz pripreme igre (Kako se igra?). Vježbe ne mijenjaju XP, zvjezdice, rekorde ni kampanju. Reset pojedine igre briše i oznaku o pregledanom vodiču.
- Robotova radionica: na uređajima s primarnim dodirnim pokazivačem bez hovera skrivene su strelice. Klizanje i dodir susjednog polja ostaju; na računalu i dalje rade strelice i tipkovnica.
- Skrivena slika: vodič s tri praktična koraka, jasnije odvojeni brojevi skupina, oznake trenutačnog retka i stupca, podudaranje tragova (zeleno), brojač podudarnih redaka/stupaca, alat Obriši i dodatna pomoć unutar igre. Zeleno označava podudaranje pojedinačnih tragova s trenutnim obojenim poljima, ne jamstvo da je cijela slika ispravna.
- Zvjezdani prekidači: praktični primjeri dodira sredine i kuta, prikaz križa, obrubi zvijezda promijenjenih u zadnjem potezu te brojač upaljenih zvijezda. Zaključane zvijezde objašnjene su u vodiču i označene kad ih razina sadrži.
- Sve postojeće razine, nagrade, rekordi, logika generiranja i ilustracije zadržane su. Vodiči rade lokalno i ne zahtijevaju internet, račun ili vanjske usluge.

**Testiranje v1.0.14:** 91 ciljana provjera u Chromiumu, uključujući dovršavanje svih šest vodiča, preskakanje i ponovno otvaranje, pohranu oznake vodiča, pokretanje novih igara, prvi završetak Skrivenih slika i Zvjezdanih prekidača, dodirno kretanje robota i desktop strelice, širine 320/390/844/1366 px, bez JavaScript grešaka u tim provjerama. Korišten je izravno učitani HTML/JS i simulirana pohrana jer Chromium ovdje blokira navigaciju na localhost. Stvarna PWA instalacija/nadogradnja i rad bez mreže na fizičkom uređaju nisu provjereni. Model svih 150 kampanjskih razina nepromijenjen je u odnosu na prethodnu verziju.

## Logic Universe — Mozgalice i logika

Treća sekcija donosi šest igara. Svih pet mirnih igara imaju 30 unaprijed deterministički generiranih razina i pet skupina težine; nema vremenskog ograničenja. Kocke u padu imaju 20 brzinskih razina, tri težine, četiri misije (8, 16, 24 i 40 redova) i beskrajni način.

- Čarobna crta: povlačenje prstom ili mišem preko susjednih točaka. Pomoć provjerava postoji li Eulerova staza za preostale segmente. Poništi potez ili započni trenutačnu razinu iznova.
- Robotova radionica: dodir susjednog polja, klizanje, tipkovnica ili strelice. Kutije se samo guraju. Razina je generirana iz riješenog položaja i provjerene povratne putanje; kasnije dolaze prekidači i vrata. Pomoć slijedi poznati put, a ako se s njega skrene, preporučuje poništavanje.
- Vodeni put: dodir cijevi okreće je za 90 stupnjeva. Svi ciljevi i svi dijelovi moraju biti spojeni, bez curenja. Kasnije se pojavljuju račvanja i drugi cilj.
- Skrivena slika: brojčani tragovi uz stupce i retke, bojanje ili oznaka praznog polja, dodir i klizanje. Svaka razina ima jedinstveno rješenje. Pomoć navodi redak ili stupac kad je stanje polja moguće izvesti iz njegovih tragova, inače se oslanja na jedinstveno rješenje svih tragova.
- Zvjezdani prekidači: dodir mijenja polje i četiri ortogonalna susjeda. Na višim razinama zaključane zvijezde mogu se promijeniti samo preko susjeda. Pomoć rješava trenutačno stanje metodom linearnog sustava nad GF(2).
- Kocke u padu: klizanje i dodir, gumbi ili tipkovnica. Na raspolaganju su pregled sljedećeg oblika i sjena položaja na dnu. Brzina raste svakih osam redova ili 60 sekundi aktivne igre (uzima se viša od dvije brzinske razine), do najviše 20. Pauza zaustavlja vrijeme i padanje.

Dovršene razine, rekordi i misije spremaju se po profilu u postojeći JSON zapis. Trenutačna nezavršena partija nije trajno spremljena. Reset u Postavkama briše napredak samo odabrane igre, a gumb Ispočetka u igri vraća samo trenutačni pokušaj. Stare nagrade zadržavaju ranije uvjete; za novu sekciju dodano je 18 zasebnih misija i dodatne medalje. Ni jedna nova igra ne koristi mrežni servis.

Ako nadograđujete verziju stariju od v1.0.13, upotrijebite kompletni paket jer je v1.0.13 uvela šest novih WEBP ilustracija. Za nadogradnju s v1.0.13 te ilustracije nije potrebno ponovno učitavati.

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


## v1.0.20 – Creative Universe

- 33 igre (12 Uči i istražuj, 12 Zabava i kreativnost, 9 Mozgalice i logika).
- Little Chef: 24 virtualna recepta s po 3 izazova (namirnice, redoslijed, posuda); kartica recepta i pomoć. Nije vodič za stvarno kuhanje.
- Train World: 30 zajamčeno rješivih ruta, mreže 5×5, 6×6, 7×7, 1–3 postaje, ograničen broj tračnica, prepreke, poništavanje i pomoć, animacija vožnje nakon uspješne izgradnje.
- Comic Studio: 12 tematskih stripova + 3 slobodna albuma, 2–6 kadrova (3–6 tematski), 8 pozadina, 9 likova, 5 raspoloženja/poza, 10 rekvizita, dijalog/misao/pripovijedanje, lokalna galerija, PNG izvoz.
- Tri interaktivna vodiča, beskrajne avanture (ponavljanje tematskih sadržaja), 9 nagradnih misija i 5 medalja.
- Sprema nedovršene recepte, rute i stripove po profilu, kompatibilno s JSON sigurnosnim kopijama i resetom pojedine igre. Nema novih računa ni vanjskih ovisnosti.
- Nadogradnja iz v1.0.19: izvezi JSON kopiju, učitaj nove WebP ilustracije u `art/`, ostale datoteke u korijen postojećeg repozitorija. Nemoj brisati audio/ ni postojeće resurse. Potvrdi nadogradnju te provjeri integritet offline paketa (261 resurs).


## v1.0.21 – Master Logic

- 36 igara (12 Uči i istražuj, 12 Zabava i kreativnost, 12 Mozgalice i logika).
- Tangram World: 36 geometrijskih silueta bez preklapanja, 3–7 dijelova; na naprednim razinama svih sedam klasičnih tangram dijelova. Odabir dijela i mjesta, rotacija za 90°, zrcaljenje paralelograma, pomoć, opcionalne unutarnje crte i poništavanje poteza. Figure su geometrijski mozaici, a postavljanje se vrši na unaprijed zadana mjesta.
- Marble Machine: 36 provjereno rješivih strojeva, 5×5, 6×7, 7×9; promjenjive/fiksne rampe, kamenje, kristali i 1–2 obojena izlaza. Diskretna simulacija spuštanja po redovima (nije puni fizikalni simulator). Kuglice putuju jedna za drugom. Pomoć i poništavanje.
- Little Detective: 36 malih nenasilnih slučajeva, 3–5 osoba, 3–4 kartice dokaza, usporedba podataka, bilješke s precrtavanjem, provjera zaključka i pomoć.
- Tri interaktivna vodiča, beskrajne avanture (ponavljanje 36 razina), 9 nagradnih misija i 6 medalja. Nedovršene igre, razine, roditeljska statistika, JSON sigurnosne kopije i pojedinačni reset po profilu. Bez računa, cloud savea i vanjskih ovisnosti.
- Nadogradnja iz v1.0.20: izvezi JSON kopiju, učitaj nove WebP ilustracije u `art/`, ostale datoteke u korijen postojećeg repozitorija. Nemoj brisati audio/ ni postojeće resurse. Potvrdi nadogradnju te provjeri integritet offline paketa (267 resursa).
