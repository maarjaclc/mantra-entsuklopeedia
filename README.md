# Mantra entsüklopeedia

Staatiline veebileht (ilma buildita): `index.html`, `jumalused.html`, `styles.css`,
`script.js` (ainult loogika) ning andmefailid `data-1.js` … `data-260.js`
(mantrad osadena) ning `data-videos-1.js`, `data-videos-2.js` ja `data-videos-3.js`
(kontrollitud videod osadena).
Ava `index.html` brauseris või avalda kaust tervikuna (nt Vercel / GitHub Pages).

## Failistruktuur ja avaldamine

Andmed on jagatud väikesteks failideks (iga fail alla ~750 KB), sest üks
hiigelfail kasvas üle avaldamisvahendi mahupiiri (HTTP 413). `index.html`
laadib failid järjekorras `data-1.js` … `data-260.js`,
`data-videos-1.js`, `data-videos-2.js`, `data-videos-3.js` ja
viimasena `script.js`, mis ühendab osad (`window.MANTRA_PARTS`,
`window.VIDEO_PARTS`) üheks kogumikuks. `jumalused.html` on eraldi leht
jumalatest ja jumalannadest, kellele mantrad on pühendatud.

Tulevased lained: iga uus laine lisab **uue** `data-N.js` faili (järgmine
number, alla ~750 KB; vajadusel mitu) ja lisab selle `index.html`
laadimisjärjekorda enne videofaile — olemasolevaid andmefaile
ei kasvatata. Uued videod lähevad viimasesse videofaili
(`data-videos-3.js`); kui see kasvab üle ~750 KB, lisatakse
`data-videos-4.js` jne osa ja see pannakse `index.html`
laadimisjärjekorda. Avaldamisel saadetakse korraga ainult muudetud/uued failid
(mitte kogu kausta), et päring jääks mahupiirist allapoole; esimesel
jagatud struktuuri avaldamisel saadetakse andmefailid mitmes osas ja
`index.html` + `script.js` viimasena, et leht töötaks kogu ülemineku aja.

## Sisu

Kolmesaja neljateistkümnendas laines on kokku **11161 mantrat** — 1000+ siht on ületatud (57 esimesest + 31 teisest + 34 kolmandast + 40 neljandast + 32 viiendast + 37 kuuendast + 38 seitsmendast + 36 kaheksandast + 36 üheksandast + 33 kümnendast + 37 üheteistkümnendast + 36 kaheteistkümnendast + 36 kolmeteistkümnendast + 36 neljateistkümnendast + 39 viieteistkümnendast + 36 kuueteistkümnendast + 36 seitsmeteistkümnendast + 36 kaheksateistkümnendast + 36 üheksateistkümnendast + 38 kahekümnendast + 38 kahekümne esimesest + 33 kahekümne teisest + 37 kahekümne kolmandast + 39 kahekümne neljandast + 33 kahekümne viiendast + 32 kahekümne kuuendast + 34 kahekümne seitsmendast + 32 kahekümne kaheksandast + 32 kahekümne üheksandast + 32 kolmekümnendast + 33 kolmekümne esimesest + 34 kolmekümne teisest + 32 kolmekümne kolmandast + 32 kolmekümne neljandast + 32 kolmekümne viiendast + 32 kolmekümne kuuendast + 32 kolmekümne seitsmendast + 32 kolmekümne kaheksandast + 32 kolmekümne üheksandast + 32 neljakümnendast + 32 neljakümne esimesest + 32 neljakümne teisest + 32 neljakümne kolmandast + 32 neljakümne neljandast + 32 neljakümne viiendast + 32 neljakümne kuuendast + 32 neljakümne seitsmendast + 32 neljakümne kaheksandast + 32 neljakümne üheksandast + 32 viiekümnendast + 32 viiekümne esimesest + 32 viiekümne teisest + 32 viiekümne kolmandast + 32 viiekümne neljandast + 32 viiekümne viiendast + 32 viiekümne kuuendast + 32 viiekümne seitsmendast + 32 viiekümne kaheksandast + 32 viiekümne üheksandast + 32 kuuekümnendast + 32 kuuekümne esimesest + 32 kuuekümne teisest + 32 kuuekümne kolmandast + 32 kuuekümne neljandast + 32 kuuekümne viiendast + 32 kuuekümne kuuendast + 32 kuuekümne seitsmendast + 35 kuuekümne kaheksandast + 36 kuuekümne üheksandast + 36 seitsmekümnendast + 36 seitsmekümne esimesest + 36 seitsmekümne teisest + 36 seitsmekümne kolmandast + 36 seitsmekümne neljandast + 36 seitsmekümne viiendast + 36 seitsmekümne kuuendast + 36 seitsmekümne seitsmendast + 36 seitsmekümne kaheksandast + 36 seitsmekümne üheksandast + 36 kaheksakümnendast + 36 kaheksakümne esimesest + 36 kaheksakümne teisest + 36 kaheksakümne kolmandast + 36 kaheksakümne neljandast + 36 kaheksakümne viiendast + 36 kaheksakümne kuuendast + 36 kaheksakümne seitsmendast + 36 kaheksakümne kaheksandast + 36 kaheksakümne üheksandast + 36 üheksakümnendast + 36 üheksakümne esimesest + 36 üheksakümne teisest + 36 üheksakümne kolmandast + 36 üheksakümne neljandast + 36 üheksakümne viiendast + 36 üheksakümne kuuendast + 36 üheksakümne seitsmendast + 36 üheksakümne kaheksandast + 36 üheksakümne üheksandast + 36 sajandast + 36 saja esimesest + 36 saja teisest + 36 saja kolmandast + 36 saja neljandast + 36 saja viiendast + 37 saja kuuendast + 36 saja seitsmendast + 36 saja kaheksandast + 36 saja üheksandast + 36 saja kümnendast + 36 saja üheteistkümnendast + 36 saja kaheteistkümnendast + 36 saja kolmeteistkümnendast + 36 saja neljateistkümnendast + 36 saja viieteistkümnendast + 36 saja kuueteistkümnendast + 36 saja seitsmeteistkümnendast + 36 saja kaheksateistkümnendast + 36 saja üheksateistkümnendast + 36 saja kahekümnendast + 36 saja kahekümne esimesest + 36 saja kahekümne teisest + 36 saja kahekümne kolmandast + 36 saja kahekümne neljandast + 36 saja kahekümne viiendast + 36 saja kahekümne kuuendast + 36 saja kahekümne seitsmendast + 36 saja kahekümne kaheksandast + 36 saja kahekümne üheksandast + 36 saja kolmekümnendast + 36 saja kolmekümne esimesest + 36 saja kolmekümne teisest + 36 saja kolmekümne kolmandast + 36 saja kolmekümne neljandast + 36 saja kolmekümne viiendast + 36 saja kolmekümne kuuendast + 36 saja kolmekümne seitsmendast + 36 saja kolmekümne kaheksandast + 36 saja kolmekümne üheksandast + 36 saja neljakümnendast + 36 saja neljakümne esimesest + 36 saja neljakümne teisest + 36 saja neljakümne kolmandast + 36 saja neljakümne neljandast + 36 saja neljakümne viiendast + 36 saja neljakümne kuuendast + 36 saja neljakümne seitsmendast + 36 saja neljakümne kaheksandast + 36 saja neljakümne üheksandast + 36 saja viiekümnendast + 36 saja viiekümne esimesest + 36 saja viiekümne teisest + 36 saja viiekümne kolmandast + 36 saja viiekümne neljandast + 36 saja viiekümne viiendast + 36 saja viiekümne kuuendast + 36 saja viiekümne seitsmendast + 36 saja viiekümne kaheksandast + 36 saja viiekümne üheksandast + 36 saja kuuekümnendast + 36 saja kuuekümne esimesest + 36 saja kuuekümne teisest + 36 saja kuuekümne kolmandast + 36 saja kuuekümne neljandast + 36 saja kuuekümne viiendast + 36 saja kuuekümne kuuendast + 36 saja kuuekümne seitsmendast + 36 saja kuuekümne kaheksandast + 36 saja kuuekümne üheksandast + 36 saja seitsmekümnendast + 36 saja seitsmekümne esimesest + 36 saja seitsmekümne teisest + 36 saja seitsmekümne kolmandast + 36 saja seitsmekümne neljandast + 36 saja seitsmekümne viiendast + 36 saja seitsmekümne kuuendast + 36 saja seitsmekümne seitsmendast + 36 saja seitsmekümne kaheksandast + 36 saja seitsmekümne üheksandast + 36 saja kaheksakümnendast + 36 saja kaheksakümne esimesest + 36 saja kaheksakümne teisest + 36 saja kaheksakümne kolmandast + 36 saja kaheksakümne neljandast + 36 saja kaheksakümne viiendast + 36 saja kaheksakümne kuuendast + 36 saja kaheksakümne seitsmendast + 36 saja kaheksakümne kaheksandast + 36 saja kaheksakümne üheksandast + 36 saja üheksakümnendast + 36 saja üheksakümne esimesest + 36 saja üheksakümne teisest + 36 saja üheksakümne kolmandast + 36 saja üheksakümne neljandast + 36 saja üheksakümne viiendast + 36 saja üheksakümne kuuendast + 36 saja üheksakümne seitsmendast + 36 saja üheksakümne kaheksandast + 36 saja üheksakümne üheksandast + 36 kahesajandast + 36 kahesaja esimesest + 36 kahesaja teisest + 36 kahesaja kolmandast + 36 kahesaja neljandast + 36 kahesaja viiendast + 36 kahesaja kuuendast + 36 kahesaja seitsmendast + 36 kahesaja kaheksandast + 36 kahesaja üheksandast + 36 kahesaja kümnendast + 36 kahesaja üheteistkümnendast + 36 kahesaja kaheteistkümnendast + 36 kahesaja kolmeteistkümnendast + 36 kahesaja neljateistkümnendast + 36 kahesaja viieteistkümnendast + 36 kahesaja kuueteistkümnendast + 36 kahesaja seitsmeteistkümnendast + 36 kahesaja kaheksateistkümnendast + 36 kahesaja üheksateistkümnendast + 36 kahesaja kahekümnendast + 36 kahesaja kahekümne esimesest + 36 kahesaja kahekümne teisest + 36 kahesaja kahekümne kolmandast + 36 kahesaja kahekümne neljandast + 36 kahesaja kahekümne viiendast + 36 kahesaja kahekümne kuuendast + 36 kahesaja kahekümne seitsmendast + 36 kahesaja kahekümne kaheksandast + 36 kahesaja kahekümne üheksandast + 36 kahesaja kolmekümnendast + 36 kahesaja kolmekümne esimesest + 36 kahesaja kolmekümne teisest + 36 kahesaja kolmekümne kolmandast + 36 kahesaja kolmekümne neljandast + 36 kahesaja kolmekümne viiendast + 36 kahesaja kolmekümne kuuendast + 36 kahesaja kolmekümne seitsmendast + 36 kahesaja kolmekümne kaheksandast + 36 kahesaja kolmekümne üheksandast + 36 kahesaja neljakümnendast + 36 kahesaja neljakümne esimesest + 36 kahesaja neljakümne teisest + 36 kahesaja neljakümne kolmandast + 36 kahesaja neljakümne neljandast + 36 kahesaja neljakümne viiendast + 36 kahesaja neljakümne kuuendast + 36 kahesaja neljakümne seitsmendast + 36 kahesaja neljakümne kaheksandast + 36 kahesaja neljakümne üheksandast + 36 kahesaja viiekümnendast + 36 kahesaja viiekümne esimesest + 36 kahesaja viiekümne teisest + 36 kahesaja viiekümne kolmandast + 36 kahesaja viiekümne neljandast + 36 kahesaja viiekümne viiendast + 36 kahesaja viiekümne kuuendast + 36 kahesaja viiekümne seitsmendast + 36 kahesaja viiekümne kaheksandast + 36 kahesaja viiekümne üheksandast + 36 kahesaja kuuekümnendast + 36 kahesaja kuuekümne esimesest + 36 kahesaja kuuekümne teisest + 36 kahesaja kuuekümne kolmandast + 36 kahesaja kuuekümne neljandast + 36 kahesaja kuuekümne viiendast + 36 kahesaja kuuekümne kuuendast + 36 kahesaja kuuekümne seitsmendast + 36 kahesaja kuuekümne kaheksandast + 36 kahesaja kuuekümne üheksandast + 36 kahesaja seitsmekümnendast + 36 kahesaja seitsmekümne esimesest + 36 kahesaja seitsmekümne teisest + 36 kahesaja seitsmekümne kolmandast + 36 kahesaja seitsmekümne neljandast + 36 kahesaja seitsmekümne viiendast + 36 kahesaja seitsmekümne kuuendast + 36 kahesaja seitsmekümne seitsmendast + 36 kahesaja seitsmekümne kaheksandast + 36 kahesaja seitsmekümne üheksandast + 36 kahesaja kaheksakümnendast + 36 kahesaja kaheksakümne esimesest + 36 kahesaja kaheksakümne teisest + 36 kahesaja kaheksakümne kolmandast + 36 kahesaja kaheksakümne neljandast + 36 kahesaja kaheksakümne viiendast + 36 kahesaja kaheksakümne kuuendast + 36 kahesaja kaheksakümne seitsmendast + 36 kahesaja kaheksakümne kaheksandast + 36 kahesaja kaheksakümne üheksandast + 36 kahesaja üheksakümnendast + 36 kahesaja üheksakümne esimesest + 36 kahesaja üheksakümne teisest + 36 kahesaja üheksakümne kolmandast + 36 kahesaja üheksakümne neljandast + 36 kahesaja üheksakümne viiendast + 36 kahesaja üheksakümne kuuendast + 36 kahesaja üheksakümne seitsmendast + 36 kahesaja üheksakümne kaheksandast + 36 kahesaja üheksakümne üheksandast + 36 kolmesajandast + 36 kolmesaja esimesest + 36 kolmesaja teisest + 36 kolmesaja kolmandast + 36 kolmesaja neljandast + 36 kolmesaja viiendast + 36 kolmesaja kuuendast + 36 kolmesaja seitsmendast + 36 kolmesaja kaheksandast + 36 kolmesaja üheksandast + 36 kolmesaja kümnendast + 36 kolmesaja üheteistkümnendast + 36 kolmesaja kaheteistkümnendast + 36 kolmesaja kolmeteistkümnendast + 36 kolmesaja neljateistkümnendast lainest;
pikaajaline siht on **1000+ mantrat** — neid on kokku tuhat või rohkemgi), igaühe juures:

- algupärane kiri (devanaagari ja piirkondlikud kirjad), transliteratsioon, hääldus silp-silbilt eesti kõla järgi
- sõna-sõnaline tähendus ja kogu tõlge
- põhjalik seletus, **mõju** (traditsiooni ja lauljate kogemuse keeles) ja **milleks kasutada**
- kuidas laulda/korrata (9/27/108, hingamine, hommik/õhtu), lugu ja päritolu
- muusika: kontrollitud lauluga videol on kaardil manustatud mängija
  (youtube-nocookie, iframe laetakse alles klikil, esitaja/pealkiri ja algallika link nähtavad);
  ülejäänutel on „Kuula laule muusikaga“ otsingulink ja `video` väli ootab täitmist
- allikalink (Wikipedia otsing mantra nimega)

Rühmad: jumalannad (Durga, Lakshmi, Saraswati, Kali, Tara,
Tripura Sundari, Chamunda, Devi, Shakti, Prithivi, Ganga), Shiva, Vishnu/Krishna/Rama,
Ganesha, Hanuman, Navagraha planeedimantrad (Surya, Chandra, Mangala, Budha, Guru,
Shukra, Shani, Rahu, Ketu), rahu- ja õnnistusmantrad (upanišadid), guru-mantrad,
elemendid (Agni, Vayu, Varuna), kaastunde mantrad (Mani, Tara, Amitabha, Südamesuutra),
Kartikeya, Dattatreya, Indra. Teine laine lisas Dasha Mahavidya ülejäänud jumalannad
(Bhuvaneshvari, Bhairavi, Chinnamasta, Dhumavati, Bagalamukhi, Matangi, Kamala,
Lalita/Tripura Sundari) ja kümne nime salmi, Gayatri variandid (Durga, Lakshmi,
Saraswati, Rudra/Shiva, Vishnu, Krishna, Ganesha, Hanuman), Shiva lisad
(Om Hreem Namah Shivaya, Karpur Gauram, Om Namo Bhagavate Rudraya),
Vishnu/Krishna lisad (Achyutam Keshavam, Achyutaya–Anantaya–Govindaya),
Annapurna, Kubera, Surya lisa (Om Ghrini Suryaya), elemendid (Samudra, Akasha),
õnnistusmantrad (Sarvesham Svastir Bhavatu, Om Sarve Bhavantu Sukhinah) ning
hommiku- ja õhtupalved (Karagre Vasate Lakshmi, Shubham Karoti / Deepa Jyoti).

Kolmas laine lisas pikemad laulud ja stotrad algussalmiga (Mahishasura Mardini,
Lingashtakam, Hanuman/Durga/Lakshmi/Ganesh Chalisa algused, Saraswati Vandana,
Shiva Tandava algus — täistekst kõlab laulus/allikas), jumalannade vormid
(Parvati/Uma/Gauri, Santoshi Mata, Vaishno Devi, Renuka, Sita, Radha, Rukmini,
Satyabhama), Vishnu avataarad ja jumalad (Narasimha, Hayagriva, Dhanvantari,
Garuda, Matsya, Kurma, Varaha, Vamana, Parashurama) ning Kartikeya/Murugan,
Ayyappa, Brahma, Vishvakarma, Kala Bhairava, Dakshinamurti, Nataraja,
Brahmaarpanam toidupalve ja Vastu kodu mantra. Lehe päises on edusammunäitaja
„3024 / 1000+ mantrat kogutud" (arv uuendub lehel dünaamiliselt andmetest) koos ribaga.

Neljas laine lisas Navadurga üheksa vormi (Shailaputri … Siddhidatri) ja
Ashta Lakshmi kaheksa vormi (Adi … Vidya Lakshmi), Veda/pühad hümnid
algussalmiga (Purusha, Sri, Devi ja Vishnu Suktam, Rudram Namakam, Narayana
Suktam), Dashavatara ülejäänud (Buddha, Kalki), Aditya Hridayam alguse,
Surya Namaskar 12 nime, Yamuna ja Tulsi mantrad, nädalapäevade mantrad
(Somvara … Ravivara), Sapta Rishi, esivanemate (Pitru), jõgede (Sapta Nadi)
ja puu austamise mantra.

Viies laine lisas kõik 27 nakshatra ehk kuumaja mantrat (Ashwini kuni
Revati, igaühel kuumaja lugu, valitsev jumalus, sümbol, valitsev planeet ja
milleks kuulata) ning Dhruva (Põhjanael), Agastya, Savitri, Sandhya
(koidu ja eha palve) ja Kuu (Om Som Somaya Namah) mantrad.

Kuues laine lisas 12 Dwadasha Jyotirlinga mantrat (Somnath kuni
Grishneshwar, igaühel koha lugu), 12 rashi ehk tähtkuju mantrat (Mesha kuni
Meena; mängijas kõlab tähtkuju valitseva planeedi mantra lähedase vormina,
pealkirjas ausalt märgitud), 5 Shakti Peetha jumalannat (Kamakhya, Kalighat
Kali, Jwalamukhi, Vindhyavasini, Ambaji) ja 8 Ashta Bhairava vormi
(Asitanga kuni Samhara).

Seitsmes laine lisas 7 Sapta Matrika emajumalannat (Brahmi, Maheshwari,
Kaumari, Vaishnavi, Varahi, Indrani, Chamunda), 10 piirkondlikku jumalannat
(Meenakshi, Kamakshi, Vishalakshi, Padmavati, Mariamman, Tulja Bhavani,
Saptashrungi, Mahalaxmi Ambabai, Ekvira, Yellamma), elemendid (Jala, Agni ja
Pancha Bhoota viie elemendi seemnehääled; Prithvi, Vayu ja Akasha olid juba
olemas), kõik 15 Nitya Devi tithi-jumalannat (Kameshvari kuni Chitra;
mängijaks Khadgamala kogumiklaul, Tvarital oma Gayatri salvestus) ning
Sahasranama tuhande nime laulude algused (Vishnu, Lalita, Shiva — algussalm
kaardil, täistekst laulus/allikas).

Kaheksas laine lisas Devi Mahatmyami osad algussalmiga (Argala, Keelaka,
Devi Kavacham, Tantroktam Ratri Suktam, Aparajita ja Siddha Kunjika
Stotram), Shiva vormid (Ardhanarishvara, Gangadhara, Chandrashekhara,
Tripurantaka, Pashupati, Mahadeva), Krishna vormid (Bala Krishna,
Venugopala, Vitthala/Panduranga, Jagannath, Srinathji, Guruvayurappan,
Damodara, Madhusudana, Keshava), Rama vormid (Kodandarama, Pattabhirama)
ning pühad paigad (Vrindavan, Badrinath, Dwarka, Puri, Ayodhya, Mathura,
Haridwar, Kanchipuram, Kashi, Rishikesh, Prayagraj Triveni, Gaya Vishnupad,
Pushkar). Tehniliselt näidatakse kaarte nüüd 60 kaupa ja „Näita rohkem
mantrasid“ nupp toob järgmised, et leht mobiilis kiiresti avaneks; otsing,
filtrid, lemmikud ja päeva mantra töötavad endiselt kogu kogumiku peal.

Üheksas laine lisas upanišadide shanti-mantrad ja algussalmid (Om Apyayantu,
Om Vang Me Manasi, Om Sham No Mitrah, Om Sham Na Indragni, Isha Vasya,
Katha Uttishthata Jagrata, Mundaka algus, Taittiriya Shikshavalli,
Satyameva Jayate, Sarvam Khalvidam Brahma), neli mahavakya ehk suurt lauset
(Aham Brahmasmi, Tat Tvam Asi, Prajnanam Brahma, Ayam Atma Brahma),
Veda hümnid algussalmiga (Madhu, Agni Rigveda 1.1, Ushas, Ratri Rigveda
10.127, Bhumi Atharvavedast, Varuna, Indra, Manyu, Samjnana ühtsuse hümn,
Hiranyagarbha ja Nasadiya loomishümn) ning elusituatsioonide mantrad
(Shiva Sankalpa kavatsus ja uus algus, Svasti Pantham teekond, Kula Devata
kodu ja perekond, Ayushman Bhava õnnistussõna, esivanemate Svadha
mälestuspakkumine, Medha Suktam õppimine, Annam Brahma toidu tänu,
Parjanya vihm, Nidra uni, Samudra Vasane hommikune maaema tervitus ja
Markandeya). Senised shanti-mantrad (Om Sahana Vavatu, Om Purnamadah,
Asato Ma Sadgamaya, Om Bhadram Karnebhih, Om Shanti, Om Dyauh Shanti)
olid juba varasemates lainetes olemas, seega duplikaate ei tehtud.

Kümnes laine lisas Adi Shankara ja tema koolkonna stotrad algussalmiga
(Bhaja Govindam, Nirvana Shatakam, Soundarya Lahari algus, Kanakadhara,
Annapurna Stotram, Dakshinamurti Stotram, Shiva Panchakshara Stotram,
Bilvashtakam, Vaidyanatha Ashtakam, Guru Ashtakam, Manisha Panchakam,
Totakashtakam ja Kashi Vishwanatha Stotram — täistekst kõlab
laulus/allikas) ning pühade mantrad püha loo, aja ja tavaga (Navratri,
Diwali, Dhanteras, Maha Shivaratri, Janmashtami, Ram Navami, Hanuman
Jayanti, Ganesh Chaturthi, Vasant Panchami, Guru Purnima, Raksha Bandhan,
Makar Sankranti, Pongal, Onam, Holi, Karva Chauth, Teej, Chhath, Ekadashi
ja Pradosha). Kõigil 33 uuel mantral on manustatud laulumängija.

Üheteistkümnes laine lisas Bhagavad Gita tuntud salmid mantrakaartidena
(2.47 Karmanye Vadhikaraste, 2.20 Na Jayate Mriyate, 4.7–4.8 Yada Yada Hi
Dharmasya, 6.5 Uddhared Atmanatmanam, 9.22 Ananyash Chintayanto, 9.26
Patram Pushpam, 12.13 Advesta Sarvabhutanam, 18.66 Sarva Dharman
Parityajya, 2.14 Matra Sparshas, 3.35 Shreyan Svadharma, Gita Dhyanam algus
ja Gita Mahatmyam algus) ning lisaks 12 Gita salmi (2.38, 2.50, 3.21, 4.34,
6.19, 9.34, 10.20, 12.15, 15.7, 16.1, 17.23 Om Tat Sat ja 18.78 viimane
salm); Ramayana/Mahabharata salmid ja stotrad (Rama Raksha Stotram algus,
Sundara Kanda algus, Vishnu Sahasranama Phala Shruti, Bhishma Stavaraja,
Shiva Mahimna Stotram algus, Durga Saptashati algussalmid, Devi Aparadha
Kshamapana, Ramayana algus Tapa Svadhyaya ja Mahabharata algus Narayanam
Namaskritya; Aditya Hridayam oli juba neljandas laines olemas, duplikaati ei
tehtud) ning elusituatsioonid (Nidra Devi salm une eel, hommiku tänu Aditya
Vandana, andestuse mantra Karacharana Kritam ja julgus otsuse eel Chamunda
Navarna mantra). Gita salmide mängijad on enamasti peatükkide laulmise
kogumikud, kus salm kõlab peatükis — pealkiri ütleb selle ausalt välja;
Sundara Kanda mängijas kõlab Tulsidase hindi keelne Sunderkand ja Bhishma
Stavaraja mängijas Bhishma ülistus Bhagavatami traditsioonist, mõlemad
lähedase vormina ausalt nimetatud. Ramayana ja Mahabharata algussalmidele
kontrollitud laulumängijat ei leitud, need jäid kuulamislingiga.

Kaheteistkümnes laine lisas 16 Ashtottara 108 nime laulu kaartidena
algusnimedega (Durga, Lakshmi, Shiva, Vishnu, Ganesha, Hanuman, Krishna,
Rama, Saraswati, Kali, Lalita, Surya, Kartikeya, Ayyappa, Narasimha,
Hayagriva — kaardil on algusnimed, kõik 108 nime kõlavad laulus, nimekirjad
erinevad traditsiooniti veidi), 7 chakra seemnehäält igaüks oma kaardina
(Muladhara Lam, Svadhishthana Vam, Manipura Ram, Anahata Yam, Vishuddha Ham,
Ajna Om, Sahasrara Om ja vaikus; mängijas kõlab kõigi seitsme juhendatud
laulmine muusikaga, iga kaardi pealkirjas on selle hääle ajamärk ja lõpus
vaikus), Gayatri 24 silbi jumalannade ülevaatekaardi (Devi Bhagavatami
24 shakti nime järjekorras, mängijas Gayatri laulmine silpide kaasa
lugemiseks) ja 12 Dwadasha Aditya päikesevormi (Dhata, Mitra, Aryaman,
Rudra, Varuna, Surya, Bhaga, Vivasvan, Pushan, Savitar, Tvashtar, Vishnu;
Dhata, Varuna, Vivasvan ja Tvashtar mängijas kõlab kogumiklaul teise
traditsioonilise nimekirjaga ajamärgiga ja AI abiga loodud hääle/muusika
ausalt nimetatuna, Rudra mängijas lähedane Shiva/Rudra vorm, Pushan
Surya Namaskara 12 nime kogumikus, Savitar Gayatri laulmises).

Kolmeteistkümnes laine lisas 20 pühaku- ja bhakti laulu kaartidena
(Mirabai Payoji Maine Ram Ratan Dhan Payo, Tulsidas Shri Ramachandra
Kripalu, Surdas Maiya Mori, Kabir Jhini Jhini Bini Chadariya, Ravidas
Prabhu Ji Tum Chandan, Tukaram Sundar Te Dhyan, Namdev Amrutahuni Goda,
Chaitanya Shikshashtakam algussalm, Vallabhacharya Madhurashtakam ja
Yamunashtakam, Narsinh Mehta Vaishnav Jan To, Jayadeva Gita Govinda algus,
Bilvamangala Krishna Karnamritam algussalm, Andal Tiruppavai algussalm,
Tyagaraja Endaro Mahanubhavulu, Dikshitar Vatapi Ganapatim, Swathi
Thirunal Bhavayami Raghuramam, Purandaradasa Bhagyada Lakshmi,
Annamacharya Brahmam Okate ja Samarth Ramdas Sukhakarta Dukhaharta) ning
16 piirkondliku traditsiooni kaarti (Bengali Durga Puja Ya Chandi,
Dakshineswar Bhavatarini Kali, Samayapuram Mariamman, Murugan Kandha
Sashti Kavasam, Kerala Kodungallur Bhagavathy, Mahur Renuka Mata, Jejuri
Khandoba, Gujarat Bahuchara Mata ja Shamlaji Krishna, Odisha Maa Mangala
Kakatpur, Assam Nilachal Kamakhya Ambubachi, Nepal Taleju Bhawani ja
Kumari Devi, Bali Tri Sandhya, Karnataka Kollur Mookambika ning Andhra
Srisailam Bhramaramba). Ausalt on pealkirjas ja kaardil märgitud Surdase
kordusvorm, Kabiri lähedane variant, Ravidase elav bhajan, Yamunashtakami
mängijas kõlav Yamuna mantra, Purandaradasa tänapäevane karnataklik
versioon, Annamacharya a cappella koorilaul ilma pillideta, Bhavatarini
lähedane Ramprasadi Shyama Sangeet filmiversioon, Kodungalluri AI abiga
loodud muusika/produktsioon, Renuka lähedane Saundatti/Yellamma mantra jaap, Khandoba uus
originaalne stuti, Kumari tänapäevane newari laul traditsioonist ja
Mookambika mantra jaap nimedega. Bilvamangala Krishna Karnamritam,
Shamlaji Krishna, Taleju Bhawani ja Bali Tri Sandhya jäid kuulamislingiga,
sest kontrollitud laulumängijat ei leitud.

Neljateistkümnes laine lisas Pancha Kanya viis naist ülevaate ja igaühe
kaardina (Ahalya, Draupadi, Kunti, Tara — Vali naine, Mandodari), Ashta
Dikpala kaheksa ilmakaare valvurit ülevaate ja suundade kaupa (Indra ida,
Agni kagu, Yama lõuna, Nirriti edel, Varuna lääs, Vayu loe, Kubera põhi,
Ishana kirre), Sapta Sindhu seitsme jõe salmi ning Godavari, Narmada,
Sindhu, Kaveri ja Saraswati jõe kaardid (Ganga ja Yamuna olid juba olemas),
Ashta Siddhi kaheksa võimet ülevaate ja osadena (Anima, Mahima, Laghima,
Garima, Prapti, Prakamya, Ishitva, Vashitva), Navagraha Stotrami
algussalmiga, Pancha Mahabhuta viie elemendi gayatrid, Prithvi Mata
maaema salmi, Rahu ja Ketu Gayatri (seemnemantrad olid juba olemas) ning
Guru/Brihaspati 108 nime laulu. Ausalt on pealkirjas märgitud Kunti
Stuti, Yama Ashtakam, Ishana palve ja Hanumani Ashtasiddhi lähedased
vormid, Agni/Varuna/Vayu gayatri lähedased vormid, Nadi Stuti kogumiklaul
Sindhu, Kaveri ja Saraswati kaartidel, Pancha Mahabhuta ja Navagraha
Gayatri kogumikud ning Godavari bhajani AI abiga loodud muusika. Pancha
Kanya ülevaade ja neli naist (Kunti välja arvatud), Dikpala ülevaade ja
Nirriti ning kaheksa siddhi üksikkaarti jäid kuulamislingiga, sest
kontrollitud laulumängijat ei leitud; lisaks sai senine Om Brim
Brihaspataye Namaha kaart mängija.

Viieteistkümnes laine lisas Sri Vidya ja jumalanna sügavamad vormid
avalikest allikatest ülevaadetena (Sri Vidya, Panchadashi ja Shodashi
üldine ülesehitus traditsiooni piiri austades, Navarna mantra variandid,
Durga 32 nime täieliku nimekirjaga, Lalita Trishati, Khadgamala algus,
Sri Chakra ülevaade, Tripura Sundari, Rajarajeshwari ja Bala
Tripurasundari), Vishnu 24 Keshava nime ülevaatekaardi koos kõigi 24
nimega ning puuduolevad üksikkaardid (Madhava, Govinda, Trivikrama,
Sridhara, Hrishikesha, Padmanabha, Sankarshana, Pradyumna, Aniruddha,
Purushottama, Adhokshaja, Achyuta, Janardana, Upendra, Hari; mängijaks
24 nime kogumiklaul, kus iga nimi reas kõlab, pealkirjas ausalt märgitud)
ning Shiva vormide täienduse (Pashupatinath Kathmandus eraldi kohakaardina,
Shambhu, Neelakantha, Mahakala aja isandana, Vishveshvara, Kapaleshvara,
Virupaksha, Jambukeshvara, Arunachaleshvara, Kalahastishvara, Gokarna,
Lingaraja). Panchadashi ülevaade, Kapaleshvara ja Lingaraja jäid
kuulamislingiga, sest kontrollitud laulumängijat ei leitud.

Kuueteistkümnes laine lisas jooga ja hingamise mantrad (seotud
:maarja :hiiekivi vahelduva ninasõrmehingamise ja mantra laulmisega):
hingamine (Ham Sa luige hingamine, Ajapa Japa, Nadi Shodhana vahelduv
ninasõrmehingamine, pranayama ülevaade, Ujjayi ookeani hingamine, Bhramari
mesilase sumin, Kapalabhati, Bhastrika, Sheetali jahutav hingamine,
Kumbhaka hinge hoidmine tunde järgi, Ida/Pingala/Sushumna kolm kanalit,
Omkaar pika Om-i laulmine; So Ham, Om Mani Padme Hum, Asato Ma koos
kõigi kolme Pavamana reaga, Lokah Samastah ja Om Shanti olid juba olemas,
duplikaate ei tehtud), jooga tekstid (Patanjali tervitus Yogena Chittasya,
Yoga Sutra salmid 1.1 Atha Yoga, 1.2 Yogas Chitta Vritti Nirodha, 1.3 Tada
Drashtuh, 2.46 Sthira Sukham, 1.33 Maitri Karuna Mudita, Ishvara
Pranidhana, 1.12 Abhyasa ja Vairagya, Hatha Yoga Pradipika ja Gheranda
Samhita algused, Yoga Nidra, Kundalini ja Adi Shakti) ning guru ja rahu
(Guru Brahma Gurur Vishnu, Akhanda Mandalakaram, Twameva Mata, Om Gurave
Namah, Guru Gayatri, Om Namo Gurudevaya, Dakshinamurti vaikiv õpetaja,
Om Vajra Guru Padma Siddhi Hum, Sat Nam, Wahe Guru, Shanti Patha
ülevaade, Dhyana Mulam Guru Stotrami algus). Ausalt on pealkirjas märgitud
Soham pöördvorm Ham Sa ja Ajapa kaartidel, juhendatud kogumik Nadi
Shodhana kaardil, Udgith Om pranayama kaardil, peatüki- ja muusikalised
kogumikud Yoga Sutra kaartidel, juhendatud lõdvestus Yoga Nidra kaardil
(mitte mantra-laul), pikem lähedane vorm Om Gurave Namah kaardil, Ong Namo
lähedane vorm, Dakshinamurti kogumik, tiibeti vorm ja AI abiga loodud
muusika Vajra Guru kaardil ning hommikupalvete kogumik Shanti Patha
kaardil. Ujjayi, Kapalabhati, Bhastrika, Sheetali, Kumbhaka, Hatha Yoga
Pradipika ja Gheranda Samhita algused, Guru Gayatri ning Dhyana Mulam
jäid kuulamislingiga, sest kontrollitud laulumängijat ei leitud —
hingamisharjutusi juhendatakse, mitte ei laulda.

Seitsmeteistkümnes laine lisas Ramayana ja Mahabharata tegelased:
Ramayana (Lakshmana, Bharata, Shatrughna, Hanumani vormid Panchamukhi,
Sankat Mochan Ashtak ja Bajrang Baan, Sugriva, Vibhishana, Jatayu,
Shabari, paadimees Kevat, Valmiki, Dasharatha, Kaushalya, Kaikeyi,
Sumitra, Urmila, Mandavi, Shrutakirti, Angada, Jambavan) ja Mahabharata
(Bhishma nime mantra — Bhishma Stavaraja oli juba olemas, Arjuna, Karna,
Gandhari, Yudhishthira, Bhima, Nakula ja Sahadeva Pandava Gita salmidega,
Vidura, Sanjaya, Vyasa vandana, Subhadra Jagannathi mantras, Uttara,
Abhimanyu, Krishna Parthasarathy vankrijuhina). Ausalt on pealkirjas
märgitud lähedased vormid ja kogumikud (Lakshmana Ram Raksha salm,
Sugriva chaupai, Sankat Mochan kogumik ajamärgiga 39:15, kolme ema
kogumik Sumitra kaardil, nelja paari pulmalaulud Mandavi ja Shrutakirti
kaartidel, Jambavani ja Hanumani dialoog, Arjuna ahastuse bhajan,
Yudhishthira Durga-hümn ja Bhima-Hanumani laul Pandava Gita salmide
kõrval, Jagannathi trio Subhadra kaardil, Rani Sati bhajan Uttara
kaardil). Shatrughna, Vibhishana, Gandhari, Nakula, Sahadeva ja Sanjaya
jäid kuulamislingiga, sest kontrollitud laulumängijat ei leitud —
tegelastele ei ole tuntud lauldud mantrat, kaartidel on nime
kummardusvorm või Pandava Gita salm.

Kaheksateistkümnes laine lisas Puranade lood ja salmid kaartidena:
18 Mahapurana ülevaate Madvayam mälusalmiga ja 18 Upapurana ülevaate
Kurma Purana nimekirjaga (nimekirjade erinevused ausalt märgitud),
Bhagavata Purana algussalmi Janmady Asya Yatah, Krishna lilad
(Gopala, Govardhana, Kaliya Mardana, Rasa Lila), üksikute Puranade
ülevaated ja algused (Vishnu, Shiva, Devi Bhagavata, Markandeya,
Skanda, Agni, Padma, Brahma Vaivarta Radha, Narada, Garuda, Kurma,
Matsya, Varaha, Vamana, Brahma, Bhavishya, Linga ja Brahmanda) ning
Bhagavata lood (Dashama Skandha ülevaade, Krishna Janma Nandotsava,
Makhan Chor, Venu Gita, Gopi Gita, Uddhava Gita, Prahlada ja
Narasimha, Sudama, Rukmini kiri, Akrura ja Ajamila). Ausalt on
mängija pealkirjas märgitud kogumikud ja lähedased vormid (Krishna
108 nime Gopala kaardil, Dashavatara kogumik Varaha kaardil, Krishna
bhajanite kogumik Dashama Skandha kaardil, nime väe episood Ajamila
kaardil ning üksikute Puranade asemel sama jumaluse või samast
raamatust pärit stotra/bhajani salvestused). 18 Mahapurana ülevaade,
18 Upapurana ülevaade ja Krishna Janma jäid kuulamislingiga, sest
kontrollitud inimhäälega laulumängijat ei leitud — Krishna Janma
täpse pealkirjaga leitud variant oli AI-märgega ja seda ei kasutatud.


Üheksateistkümnes laine lisas 51 Shakti Peetha ülevaate ja Sati ning
Daksha yajna loo, rohkem peetha jumalannasid kohakaartidena (Hinglaj
Balochistanis, Tara Tarini Odishas, Dakshina Kalika Kalighatis,
Bhadrakali Kurukshetras, Mangal Chandika Harsiddhi Ujjainis, Tripura
Sundari Matabari peetha, Bhairavi ja peethade nimekirjade erinevused
ausalt märgituna, Mahalakshmi Kolhapuri Ambabai, Savitri Pushkaris,
Gayatri Manibandh Pushkaris, Indrakshi Nagapooshani Nainativul, Manasa
Devi Haridwaris, Chintpurni, Kangra Vajreshwari, Chamunda Kangras,
Mansa Devi Panchkulas, Jwala Devi leegid Kangras, Naina Devi, Sheetla
Mata Gurugramis, Kalkaji ja Yogmaya Delhis, Chhatarpur Katyayani,
Vaishno Devi Katra koobas, Kheer Bhawani Kashmiris, Sharika Devi
Srinagaris, Rajrappa Chinnamasta, Dewas Chamunda Tekri, Maihar Sharda
Mata) ning kuue sampradaya ülevaated (Shaiva, Vaishnava, Shakta,
Smarta, Ganapatya, Saura). Ausalt on mängija pealkirjas märgitud
kogumikud ja lähedased vormid (51 peetha laul, Sati loo bhajan
jutustusega, Bengali Shyama Sangeet Kalighati kaardil, garhwali
Bhadrakali bhajan, Lalita karnaatiline laul Matabari kaardil, Bhairavi
a cappella vandana pillideta, garhwali Jogmaya bhajan Yogmaya kaardil,
Kashmiri aarti-bhajan Sharika kaardil, Bhaja Govindam Smarta kaardil).
Savitri Pushkaris, Indrakshi Nagapooshani, Kheer Bhawani ja Dewas
Chamunda jäid kuulamislingiga, sest kontrollitud laulumängijat ei
leitud — ID-sid ei mõeldud välja.

Kahekümnes laine lisas neli Vedat ülevaadete ja salmidena (Rigveda
Agnim Ile, Samaveda laulude Veda ja Agna A Yahi, Yajurveda talituste
Veda, Shukla Yajurveda Vajasaneyi, Atharvaveda igapäevaelu Veda, Kala
Suktam aja hümn ja Sham No Devi rahumantrad), Veda shakha harude ja
suulise edasiandmise ülevaate, Brahmana tekstid (Shatapatha ja
Aitareya, Charaiveti), Aranyaka metsa raamatud (Taittiriya Aranyaka),
108 Upanishadi ja kümne peamise upanišadi ülevaated ning rohkem
upanišade (Mandukya, Prashna, Kena, Aitareya, Chandogya algus,
Brihadaranyaka algus, Shvetashvatara, Kaivalya, Jabala, Narayana,
Mahanarayana, Amritabindu), Vedanga kuue osa ülevaate ja iga osa oma
kaardi (Shiksha, Kalpa, Vyakarana Maheshvara sutrad, Nirukta,
Chhandas, Jyotisha) ning Rigveda Soma Pavamana ja Vach Sukta.
Ausalt on mängija pealkirjas märgitud kogumikud ja lähedased vormid
(Samaveda Kauthuma katkendid, Yajurveda ghana patha kogumik
ajamärgiga, Bhagya Suktam ghana patha shakha näitena, Taittiriya
Aranyaka Ravi Shankari salvestuses, Shvetashvatara katkend, Narayana
Upanishad Veda laulmise kogumikus ajamärgiga, Pavamana homam).
Veda ja upanišadide retsitatsiooni kontrollitud laulusalvestusi on
vähe, seepärast jäi 25 uut kaarti kuulamislingiga — ID-sid ei mõeldud
välja ja loenguid ei esitatud lauluna. Lisaks täideti kahe varasema
kaardi mängija: Taittiriya Shikshavalli ja Devi Suktam.

Kahekümne esimene laine lisas elusituatsioonide mantrad igaüks oma
kaardina: reisikaitse (Sarva Mangala), kodu kaitse (Griha Devi), töö
algus (Siddhi Vinayaka), õppimine (Medha Dakshinamurti), eksam
(Hayagriva), uni (Anantashayana), hommik (Pratah Smaranam), õhtu
(Sandhya Devi), tänulikkus (Annada), andestus (Kshama Prarthana),
julgus (Jayanti Mangala Kali), kaitse (Sudarshana Gayatri), küllus
(Shreem Hreem Kleem Mahalakshmi), armastus (Kamadeva Gayatri), pere
(Uma Maheshvara), lapsed (Santana Gopala), vanemad (Matru Devo
Bhava), loodus (Aranyani), vihm (Parjanya salm), saak (Kshetrapala),
vesi (Apo Hi Shtha), tuli kodus (Vaishvanara), lävepakk
(Dvarapalaka), uus algus (Om Ganeshaya Namah), lahkumine (Mangalam
Bhavatu), lein (Antaryami), sünnipäev (Chiranjeevi Hanuman), abielu
(Samrajni pulmasalm), sõprus (Saha Navavatu), rahu kodus
(Vasudhaiva Kutumbakam), ema (Ya Devi Matri Rupena), rõõm (Ananda),
kannatlikkus (Kshanti), vabadus (Moksha), mets (Vanaspati), loomad
(Gomata), mägi (Himalaya) ja muusika (Nada Brahma). Ausalt on
mängija pealkirjas märgitud kogumikud (Shikshavalli retsitatsioon
vanemate kaardil, Bhairava 108 nime saagi kaardil, Mangalacharan
kogumik tule kaardil, Tantroktam Devi Suktam ema kaardil) ja
lähedased vormid (Mahalakshmi kodu õnnistus, Siddhi Vinayak laul,
Dakshinamurti ja Hayagriva stotrad, lamav Vishnu, Gayatri Sandhya
südamena, Annapurna tänulaul, Sudarshana Ashtakam, Uma Maheshwara
Stotram, Aranyani Suktam, Om Shree Ganeshay Namah, Sarveshaam
Mangalam, Hanuman Moola Mantra, muusikalised pulmamantrad, Om
Anandaya, Mahamrityunjaya moksha mantrana, Gau Mata bhajan, Nada
Brahma laulmine). Kuus uut kaarti jäid kuulamislingiga (vesi Apo Hi
Shtha — leitud salvestus oli AI abiga loodud muusikaga ja teise
salmiga, lävepakk, lein, kannatlikkus, mets ja mägi), sest
kontrollitud laulumängijat ei leitud — ID-sid ei mõeldud välja.

Kahekümne teine laine lisas looduse ja pühad kaaslased igaüks oma
kaardina: pühad puud ja taimed (Bilva, Ashvattha/Peepal, Banyan/Vata,
Neem, Lotos/Padma, Rudraksha, Sandlipuu/Chandana, Kadamba, Parijata,
Kalpavriksha soovipuu ja Shami) ning pühad kaaslased ehk vahana loomad
ja linnud (Nandi, Airavata, Kamadhenu, Hamsa luik, Mayura paabulind,
Mushaka hiir, Simha lõvi, Vyaghra tiiger, Sarpa madu, Kurma kilpkonn,
Matsya kala, Varaha metssiga, Vrishabha pull Vrishabha Gayatriga,
Ashva hobune, Gaja elevant, Mriga hirv, Kapota tuvi, Kokila kägu,
Shuka papagoi, Uluka öökull, Kaka vares ja Makara). Kurma, Matsya,
Varaha ja Simha kaardid on ausalt eristatud varasematest avataara- ja
jumalakaartidest. Ausalt on mängija pealkirjas märgitud kogumikud
(Matsya Dashavatara kogumikus),
lähedased vormid (lootose kannada laul, Lingashtakam sandlipasta
salmiga, soovipuu bengali laul, Hamsa ja Uluka lühivideod, Ayyappa
laul tiigri kaardil, Kurma avataara laul, Nandi 108 nime Vrishabha
kaardil, Ganga Stotram makara kaardil, Hayagriva stotram Ashva
kaardil, Dakshinamurti stotram Mriga kaardil, Kama Gayatri Kokila
kaardil, Meenakshi Pancharatnam Shuka kaardil, Mahalakshmi Ashtakam
Uluka kaardil) ja rahvalikud laulud (Vat Savitri
maithili ja Neemi bhojpuri laul ei ole sanskriti mantrad).
Seitse uut kaarti jäid kuulamislingiga (Ashvattha, Rudraksha —
leitud salvestus oli AI toega, Parijata, Shami — leitud salvestus oli
AI häälega, Airavata, Kapota ja Kaka — Shani laul oli uus ja AI
staatus kinnitamata),
sest kontrollitud laulumängijat ei leitud — ID-sid ei mõeldud välja.

Kahekümne kolmas laine lisas muusika ja raga traditsiooni igaüks oma
kaardina: Nada helivoo ja Raga ülevaated, seitse swarat (Sa Shadja,
Ri Rishabha, Ga Gandhara, Ma Madhyama, Pa Panchama, Dha Dhaivata,
Ni Nishada) ning 28 pilli (tanpura, veena, mridangam, bansuri,
shankha, ghanta, damaru, ektara, kartal, harmonium, tabla, sitar,
sarod, santoor, pakhawaj, dholak, manjira, khartal, rabab, taus,
rudra veena, chitravina, nagaswaram, tavil, ghatam, kanjira, morsing
ja jal tarang). Ausalt on mängija pealkirjas märgitud kogumikud
(seitse swarat jagavad kolme kontrollitud sargam-harjutuse salvestust,
shankha aartide kogumik shankha puhumisega alates 19:10) ja lähedased
vormid (ghanta ja damaru kõlavad laulu sõnades, ektara Parvathy Bauli
intervjuu lõpus, santoor Kashmiri laulus). Kaks uut kaarti jäid
kuulamislingiga (manjira — ainus manjirat nimetav salvestus oli
AI-kahtlusega ja esitajateta; jal tarang — leitud kontrollitud
salvestus oli instrumentaalne ja lauluga variandid AI-häälega), sest
kontrollitud laulumängijat ei leitud — ID-sid ei mõeldud välja.

Kahekümne neljas laine lisas Navaratna üheksa kalliskivi ülevaate ja iga
kivi oma kaardina koos planeediga (Manikya rubiin Suryale, Mukta pärl
Chandrale, Pravala korall Mangalale, Marakata smaragd Budhale, Pushparaga
kollane safiir Gurule, Vajra teemant Shukrale, Neelam sinine safiir
Shanile, Gomeda hessonit Rahule, Vaidurya kassissilm Ketule), kuus ritu
aastaaega ülevaate ja igaüks oma kaardina (Vasanta, Grishma, Varsha,
Sharad, Hemanta, Shishira), kaksteist masat ehk kuud ülevaate ja igaüks
oma kaardina (Chaitra kuni Phalguna, igaühel ritu, nakshatra ja püha) ning
varna värvid ülevaate ja igaüks oma kaardina (Shveta, Rakta, Peeta, Neela,
Harita, Shyama, Aruna, Kapila). Ausalt on mängija pealkirjas märgitud
lähedased vormid (kalliskividel kõlab nende graha mantra, aastaaegadel ja
kuudel selle aja püha laul, värvidel selle värvi jumaluse või püha laul)
ja kogumikud (Ketu Gayatri Navagraha gayatrite kogumikus, kuude ülevaates
Aalha baramasa kaheteistkümne kuu rahvalaul). Üks uus kaart jäi
kuulamislingiga (ritu kuue aastaaja ülevaade — kontrollitud kuue
aastaaja laulu ei leitud), sest kontrollitud laulumängijat ei leitud —
ID-sid ei mõeldud välja.

Kahekümne viies laine lisas mudrad käte keeles igaüks oma kaardina
(Jnana, Chin, Anjali/Namaskar, Abhaya, Varada, Dhyana, Bhumisparsha,
Vitarka, Karana, Shuni, Surya/Ravi, Prana, Apana, Vayu, Akasha, Ganesha,
Kalesvara, Hakini, Kubera, Yoni, Lingam, Pushpaputa, Matangi, Garuda,
Bhairava, Rudra, Shakti, Adi, Brahma, Vishnu, Shiva mudra — igaühel käte
asend sõnadega lahti seletatud), yantra püha geomeetria ülevaate
(Sri Yantra, bindu, kolmnurgad ja lootoslehed) ning pühade arvude
ülevaate (108 mala ring ja 1008 üheksa ringi / tuhande nime täius).
Mudratel endil eraldi lauldud nime­mantra puudub, seepärast kõlab
mängijas ausalt pealkirjas märgitud lähedane vorm: selle jumaluse,
elemendi või hinguse laul, mille kõrvale käemärk kuulamisel hoitakse
(Matangi ja Kubera kaardil kõlab jumalanna/jumala enda mantra, pühade
arvude kaardil Om Namah Shivaya 1008 korda). Kõigil 33 uuel kaardil on
kontrollitud mängija; uusi kuulamislingiga kaarte ei lisandunud.

Kahekümne kuues laine lisas asanad sanskriti nimede ja lugudega igaüks
oma kaardina (Tadasana mägi, Vrikshasana puu, Trikonasana kolmnurk,
Virabhadrasana sõdalane, Bhujangasana kobra, Dhanurasana vibu,
Matsyasana kala, Sarvangasana küünal, Halasana ader,
Paschimottanasana lääne venitus, Ardha Matsyendrasana poolkeerd,
Shavasana surnu asend, Padmasana lootos, Siddhasana täiuslik asend,
Vajrasana teemant, Simhasana lõvi, Gomukhasana lehma nägu,
Baddha Konasana liblikas, Janu Sirsasana pea põlve juurde,
Marjaryasana kass, Bitilasana lehm, Adho Mukha Svanasana allavaatav
koer, Utkatasana tool, Garudasana kotkas, Natarajasana tantsija,
Bakasana kurg, Shirshasana pea peal, Chakrasana ratas,
Setu Bandhasana sild, Salabhasana rohutirts, Kurmasana kilpkonn ja
Supta Virasana lamav kangelane — igaühel asendi kirjeldus sõnadega).
Asanatel endil eraldi lauldud nime­mantra puudub, seepärast kõlab
mängijas ausalt pealkirjas märgitud lähedane vorm või kogumik: selle
jumaluse, elemendi või seemnehääle laul, mille kõrvale asendit
kuulamisel hoitakse või kujutletakse (Garuda, Nataraja ja Kurma
kaardil kõlab jumaluse enda laul). Kõigil 32 uuel kaardil on
kontrollitud mängija; uusi kuulamislingiga kaarte ei lisandunud.

Kahekümne seitsmes laine lisas pühad mäed ja paigad igaüks oma
kaardina (Kailash, Meru, Vindhya, Satpura, Aravalli, Nilgiri,
Sahyadri, Mahendra, Malaya, Gandhamadana, Mandara, Mainaka,
Krauncha, Govardhana, Arunachala, Girnar, Shatrunjaya, Parasnath,
Rajagriha, Vaishali, Sarnath, Bodh Gaya, Kushinagar, Lumbini,
Shravasti, Kapilavastu, Nalanda, Vikramashila, Takshashila,
Ujjain Mahakal, Omkareshwar saar, Maheshwar, Orchha ja
Chitrakoot — igaühel paiga lugu, mantra ja kuulamisjuhis).
Mängijas kõlab paiga enda laul või pealkirjas ausalt märgitud
lähedane vorm/kogumik (nt Meru kaardil Lalita Sahasranama,
Mainaka kaardil Sundarkandi kogumik, Shravasti kaardil kolme
suutra kogumik). Krauncha ja Kushinagari kindlat laulu ei
leidnud — need jäid kuulamislingiga, ID-sid ei mõeldud välja.

Kahekümne kaheksas laine lisas pühad jõed igaüks oma kaardina
(Brahmaputra, Krishna jõgi, Bhima, Tungabhadra, Pennar, Vaigai,
Tamraparni, Palar, Sharavati, Netravati, Periyar, Bharathapuzha,
Pamba, Sabarmati, Mahi, Tapi, Betwa, Ken, Son, Damodar, Hooghly,
Teesta, Gandaki, Kosi, Ghaghara, Chambal, Luni, Banas,
Vishwamitri, Shetrunji, Bhadar ja Falgu — igaühel jõe lugu,
mantra ja kuulamisjuhis). Selle lainega ületati 1000 mantra piir:
kokku 1018 / 1000+. Mängijas kõlab jõe enda laul või pealkirjas
ausalt märgitud lähedane vorm/kogumik (nt Sharavati kaardil
Karnataka hümn, kus jõgi nimetatakse, Netravati ja Kosi kaardil
kogumik ajakoodiga, Falgu kaardil Vishnu aarti; Damodari
salvestus on AI abiga tehtud ja pealkirjas ausalt nimetatud).
Pennari, Keni, Banase ja Bhadari kindlat laulu ei leidnud —
need jäid kuulamislingiga, ID-sid ei mõeldud välja.

Kahekümne üheksas laine lisas aarti-laulud igaüks oma kaardina
(Om Jai Jagdish Hare, Jai Ganesh Deva, Om Jai Shiv Omkara,
Jai Ambe Gauri, Jai Lakshmi Mata, Jai Saraswati Mata,
Aarti Kunj Bihari, Jai Hanuman Gyan Gun Sagar, Om Jai Surya Bhagwan,
Jai Kali Mata, Jai Durga Mata, Jai Parvati Mata, Om Jai Gange Mata,
Om Jai Yamuna Mata, Jai Jai Tulsi Mata, Jai Santoshi Mata,
Om Jai Vaishno Mata, Radha Rani Ki Aarti, Sita Ram Jai Sita Ram,
Jai Krishna Aarti, Aarti Keeje Raghuvarji Ki, Narasimha Aarti,
Varaha Roopam, Hari Vaman, Om Jai Parashudhari, Gautam Buddha Aarti,
Chalo Kalki Dham, Matsya Avatar, Kurma Avatar,
Sri Krishna Balaram Kirtan, Jai Jagannath ja Yei Oh Vitthale —
igaühel aarti lugu, sõnade tähendus, mõju, kasutus ja kuulamisjuhis).
Mängijas kõlab aarti enda laul või pealkirjas ausalt märgitud
lähedane vorm (nt Saraswati ja Vitthala kaardil marathikeelne aarti,
Durga kaardil Jai Ambe Gauri, Krishna kaardil Aarti Kunj Bihari,
Varaha kaardil filmilaul, Kalki ja Vamana kaardil bhajan,
Balarama kaardil Krishna-Balarama kirtan). Surya, Buddha ja Matsya
kindlat nimetatud lauljaga salvestust ei leidnud (Buddha oma oli
AI abiga tehtud) — need jäid kuulamislingiga, ID-sid ei mõeldud välja.

Kolmekümnes laine lisas bhajan ja kirtan klassika ning sikhide laulud
igaüks oma kaardina (Hare Rama, Raghupati Raghav Raja Ram,
Vaishnava Jana To, Payoji Maine Ram Ratan, Ram Ram Jai Raja Ram,
Govinda Bolo Hari Gopal Bolo, Gopala Bolo, Jai Radha Madhav,
Radhe Radhe, Shyam Teri Bansi Pukare, Hari Om Tat Sat, Om Tat Sat,
Satyam Shivam Sundaram, Shivoham, Omkar, Ek Onkar, Ik Onkar Satnam,
Mool Mantar, Japji Sahib, Anand Sahib, Sukhmani Sahib, Chaupai Sahib,
Rehras Sahib, Kirtan Sohila, Ardas, Waheguru Simran, Dhan Guru Nanak,
Satnam Waheguru, Nanak Naam Jahaz Hai, Deh Shiva Bar Mohe,
Jo Bole So Nihal ja Mirabai Mere To Giridhar Gopal — Hare Krishna
maha-mantra oli kogumikus juba olemas, igaühel laulu lugu, sõnade
tähendus, mõju, kasutus ja kuulamisjuhis; sikhide kaartidel on
gurmukhi kiri). Mängijas kõlab laulu enda salvestus või pealkirjas
ausalt märgitud kogumik/lähedane vorm (Govinda Bolo kogumikus umbes
35:44 kohal, Radhe Radhe Radha-Krishna kirtani kogumik, Omkar
„Om Jai Shiv Omkara“ aarti, Jo Bole So Nihal filmi tiitellaul —
jaikara ise on hüüd). Gopala Bolo, Om Tat Sat ja Ardase kindlat
nimetatud lauljaga salvestust ei leidnud — need jäid kuulamislingiga,
ID-sid ei mõeldud välja.

Kolmekümne esimene laine lisas džainismi mantrad ja kõik 24
tirthankarat igaüks oma kaardina (Navkar mantra, Mangalam Bhagwan
Veero, Jain Gayatri, viis Panch Parameshthi rida eraldi kaartidena —
Arihant, Siddha, Acharya, Upadhyaya, Sadhu —, Om Hreem Namo
Arihantanam ning tirthankarad Rishabhanathast Mahavirani, igaühel
sümbol, värv, lugu, sõnade tähendus, mõju, kasutus ja
kuulamisjuhis; nimekirjast puudunud Abhinandananatha lisati, et 24
oleks täis). Mängijas kõlab mantra või tirthankara enda laul või
pealkirjas ausalt märgitud lähedane vorm/kogumik (viie rea ja Hreem
kaardil Navkar mantra, kus rida kõlab; Ajitanatha, Abhinandananatha,
Sumatinatha, Padmaprabha ja Suparshvanatha kaardil lauldud elulugu
ehk katha; Shitalanatha, Shreyansanatha, Vimalanatha, Anantanatha,
Dharmanatha, Kunthunatha, Aranatha, Mallinatha ja Naminatha kaardil
24 tirthankara vandana kogumik, kus nende salm kõlab; Munisuvrata
kaardil mantra kordamine). Mangalam Bhagwan Veero ja Jain Gayatri
kindlat inimhäälega laulu ei leidnud — need jäid kuulamislingiga,
ID-sid ei mõeldud välja; AI-häälega variandid jäeti kõrvale.

Kolmekümne teine laine lisas budismi mantrad ja õpetajad igaüks oma
kaardina (Roheline, Valge, Punane, Sinine/Ekajata ja Kollane Tara —
Om Tare mantra kaart oli juba olemas, need on Tara värvilised kujud;
Om Muni Muni Mahamuni, Shakyamuni kolm varjupaika, Amitabha
Om Ami Deva Hrih, tuhatkäteline Avalokiteshvara/Chenrezig,
Manjushri, Vajrapani, Prajnaparamita, Südamesuutra, Teemantsuutra
algus, Nam Myoho Renge Kyo, Nichiren, Kannon, Jizo, Fudo Myoo,
Benzaiten, Daikokuten, Ebisu, Bishamonten, Hotei, Daruma, zen Mu,
Bodhidharma, Huineng, Dogen, Nagarjuna, Tsongkhapa Migtsema,
Vajrasattva, Maitreya ja Ksitigarbha; Om Ah Hum ja Gate Gate olid
juba olemas). Mängijas kõlab mantra enda laul või pealkirjas ausalt
märgitud lähedane vorm/kogumik (Seitsme Õnnejumala medley
Benzaiteni, Daikokuteni, Ebisu, Bishamonteni ja Hotei osadega
ajatemplitega; Kannon hiina häälduses Guanyinina; Daruma ja
Bodhidharma Shaolini suutra laulmine; zen Mu kõrval Südamesuutra
zen-laulmine; Dogen kõrval Hakuini Zazeni laul; Nagarjuna kõrval
Ye Dharma sõltuva tekkimise mantra; Vajrapani Vajra Armor
lähedane vorm; Teemantsuutra lühendatud ingliskeelne tervik).
Punase ja Kollase Tara, Manjushri ja Prajnaparamita salvestuse
hääle päritolu jäi kinnitamata ja on pealkirjas ausalt märgitud;
AI-häälega täpne Vajrapani variant jäeti kõrvale. Huinengi salmi
kindlat inimhäälega laulu ei leidnud — see jäi kuulamislingiga,
ID-d ei mõeldud välja.

Kolmekümne kolmas laine lisas Tiibeti Boni ja Himaalaja igaüks oma
kaardina (Om Ma Tri Mu Ye Sa Le Du, Boni ülevaade, Tonpa Shenrab,
Zhang Zhung, Boni üheksa teed, Dzogchen, Ati Yoga, Trekcho, Togal,
Rigpa, Bardo Thodol, Phowa, Chod, Machig Labdron, Yeshe Tsogyal,
Mandarava, Shakyadevi, Kalasiddhi, Tashi Khyidren, Longchenpa,
Jigme Lingpa, Dudjom Rinpoche, Dilgo Khyentse, Karmapa Khyenno,
Kurukulla, Simhamukha, Vajrayogini, Hevajra, Chakrasamvara,
Kalachakra, Yamantaka ja Palden Lhamo). Mängijas kõlab mantra enda
laul või pealkirjas ausalt märgitud lähedane vorm (Tonpa Shenrabi
kõrval Ma Tri mantra; Dzogcheni, Ati Yoga ja Rigpa kõrval Vajra
laul; Phowa kõrval Amitabha mantra; Machig Labdroni kõrval Chodi
laul; Kurukulla kõrval punase Tara vorm; Vajrayogini kõrval
kaheksa kiitust; Dilgo Khyentse kõrval seitsmerealine palve;
Bardo Thodoli kõrval Songs from the Bardo kogumik, osalt kõneldud
ja osalt lauldud;
Jigme Lingpa enda Sampa Nyur Drupma palve, esitaja kinnitamata).
Kalachakra salvestuse hääl on inimese oma ja instrumentaaltaust
AI abiga, Dudjom Rinpoche palve pildid AI abiga ja hääle päritolu
kinnitamata, Dilgo Khyentse salvestuse hääle päritolu
kinnitamata — kõik pealkirjas ausalt märgitud. Boni ülevaate,
Zhang Zhungi, üheksa tee, Trekcho, Togali, Mandarava,
Shakyadevi, Kalasiddhi, Tashi Khyidreni ja Hevajra kindlat
inimhäälega laulu ei leidnud — need jäid kuulamislingiga, ID-sid
ei mõeldud välja; AI-häälega variandid jäeti kõrvale.

Kolmekümne neljas laine lisas piirkondlikud traditsioonid igaüks oma
kaardina (Assami Bihu, Bodo Bathou, Manipuri Raas, Odia Jagannath
bhajan, Konkani bhajan, Tulu Paddana, Kodava ainmane, Badaga Hethai,
Toda, Gond Bada Dev, Santhal Baha, Bhil Bhagoria, Warli, Maithil
vivah geet, Bhojpuri Chhath geet, Awadhi Ram bhajan, Bundeli rai,
Bagheli geet, Chhattisgarhi Pandwani, Marwari maand, Mewari bhajan,
Haryanvi ragni, Dogri bhajan, Kashmiri leela, Garhwali jagar,
Kumaoni jhora, Nepali Deusi Bhailo, Newari dapha, Tamang selo,
Sherpa Mani Rimdu, Lepcha mun ja Bhutia Losar). Mängijas kõlab
traditsiooni enda laul või pealkirjas ausalt märgitud lähedane vorm
või kogumik (Manipuri Raasi kõrval Bishnupriya Manipuri Maha Raas,
Kodava kõrval Puthari lõikuslaul, Bhili kõrval timli pulmalaul,
Warli kõrval tarpa-mix aadivasi laul, Awadhi kõrval hindi Ram
bhajan, Marwari kõrval Rajasthani rahvaviisi fusioon, Lepcha ja
Bhutia kõrval lähedane vorm; Bodo kõrval Bathou kogumik).
Tulu Paddana, Toda ja Sherpa Mani Rimdu kindlat inimhäälega laulu
ei leidnud — need jäid kuulamislingiga, ID-sid ei mõeldud välja;
AI-häälega variandid jäeti kõrvale.

Kolmekümne viies laine lisas tuhande nime laulud osade kaupa ja
stotrad igaüks oma kaardina (Vishnu ja Lalita Sahasranama esimene
osa ning Shiva Sahasranama nimede rida üldkaartidest ausalt
eristatuna; Durga, Lakshmi, Saraswati, Ganesha, Hanuman, Krishna,
Rama, Kali, Tara, Tripura, Bhairava, Kartikeya ja Ayyappa tuhat
nime; Navagraha planeetide Surya, Chandra, Mangala, Budha, Guru,
Shukra, Shani, Rahu ja Ketu tuhat nime ning Navagraha kogumik;
Rudra, Chandi, Devi, Gayatri, Omkara ja Narasimha tuhat nime).
Mängijas kõlab täispikk tuhande nime laul või pealkirjas ausalt
märgitud lähedane vorm või kogumik (nt Saraswati, Tara, Ketu,
Navagraha ja Chandi kõrval 108 nime laul; Rama kõrval „Shri Rama
Rameti“; Kali kõrval Bhadrakali sahasranama; Bhairava kõrval Kaal
Bhairavi 100 nime; Durga, Lakshmi, Ganesha ja Ayyappa kõrval
kogumik). Kartikeya, Shukra ja Omkara kindlat inimhäälega laulu
ei leidnud — need jäid kuulamislingiga, ID-sid ei mõeldud välja;
AI-häälega variandid jäeti kõrvale.

Kolmekümne kuues laine lisas kavacham kaitserüü palved igaüks oma
kaardina (Narayana, Shiva, Ganesha, Hanuman, Lakshmi, Saraswati,
Kali ja Tara; Tripura, Bhairava, Kartikeya, Ayyappa, Surya,
Chandra, Mangala ja Budha; Guru ehk Brihaspati, Shukra, Shani,
Rahu, Ketu, Navagraha, Rudra ja Chandi; Gayatri, Omkara,
Narasimha, Rama, Krishna, Durga Kubjika Tantra variant, Vishnu
ja Devi Varaha Purana redaktsioon — viimased kaks ausalt
eristatuna olemasolevatest Devi ja Durga kaartidest ning Chandi
Saptashati Devi Kavachamina oma nime all). Mängijas kõlab
kavachami enda laul või pealkirjas ausalt märgitud lähedane vorm
või kogumik (Hanumani kõrval tantriline Panchamukhi vorm,
Lakshmi kõrval kogumik umbes 27:42 kohalt, Ayyappa kõrval
tamilikeelne albumisalvestus, Kali kõrval kiire esitus, mille
tekstivariant võib erineda, Rama kõrval Rama Raksha Stotram,
Devi Varaha redaktsiooni kõrval üldsalvestus, mille redaktsioon
on kontrollimata). Omkara kaardil on aus märkus, et
eraldiseisvat kanoonilist teksti ei leitud, ja salm on Bhagavad
Gita Om-salm. Narayana, Tara, Tripura, Bhairava, Kartikeya,
Surya, Chandra, Mangala, Budha, Shukra, Shani, Rahu, Ketu,
Navagraha, Rudra, Gayatri, Omkara, Krishna, Durga variandi ja
Vishnu kindlat inimhäälega muusikasalvestust ei leitud — need
jäid kuulamislingiga, ID-sid ei mõeldud välja; AI-häälega
variandid jäeti kõrvale.

Kolmekümne seitsmes laine lisas chalisa nelikümmend salmi laulud
igaüks oma kaardina (Durga, Shiva, Ganesha, Lakshmi, Saraswati,
Kali, Krishna ja Rama; Vishnu, Surya, Chandra, Shani, Bhairava,
Kartikeya, Ayyappa ja Tara; Tripura, Gayatri, Narasimha, Parvati,
Sita, Radha, Tulsi ja Ganga; Yamuna, Santoshi, Vaishno,
Baglamukhi, Dhumavati, Matangi, Kamala ja Chhinnamasta).
Durga, Lakshmi ja Ganesha uued kaardid vaatavad kogu neljakümne
salmi teekonda ja on ausalt eristatud kolmandas laines lisatud
alguse kaartidest. Mitme jumaluse puhul (nt Tripura, Chandra,
Kartikeya, Ayyappa, Tara, Dhumavati, Matangi, Kamala) on kaardil
ausalt öeldud, et üht kindlat vana eraldiseisvat chalisat ei ole
laialt tuntud. Mängijas kõlab chalisa enda laul või pealkirjas
ausalt märgitud kogumik või lähedane vorm (nt Saraswati ja
Krishna kogumikus, Surya telugukeelne, Kartikeya tamilikeelne
Muruga laul, Ayyappa telugu kogumik, Tara bengalikeelne laul,
Yamuna kõrval Yamunashtak, Vaishno kõrval aarti, Kamala kõrval
Lakshmi Chalisa). Chandra, Shani, Tripura, Narasimha, Parvati,
Sita, Baglamukhi, Dhumavati, Matangi ja Chhinnamasta kindlat
inimhäälega laulu ei leidnud — need jäid kuulamislingiga, ID-sid
ei mõeldud välja; AI-häälega variandid jäeti kõrvale.

Kolmekümne kaheksas laine lisas ashtakam kaheksa salmi hümnid
igaüks oma kaardina (Shiva, Ganesha, Lakshmi, Saraswati, Kali,
Krishna, Rama ja Vishnu; Surya, Chandra, Shani, Bhairava,
Kartikeya, Ayyappa, Tara ja Tripura; Gayatri, Narasimha, Parvati,
Sita, Radha, Tulsi, Ganga ja Yamuna; Santoshi, Vaishno,
Baglamukhi, Dhumavati, Matangi, Kamala, Chhinnamasta ja Durga).
Olemasolevatest ashtakamitest (Lingashtakam, Bilvashtakam,
Vaidyanatha, Guru, Totaka, Madhurashtakam, Vallabhacharya
Yamunashtakam) on uued kaardid ausalt eristatud; mitme puhul on
kaardil öeldud, et üht kindlat vana eraldiseisvat ashtakami ei
ole laialt tuntud või nimi liigub mitme redaktsiooni vahel.
Mängijas kõlab ashtakami enda laul või pealkirjas ausalt märgitud
kogumik/lähedane vorm (nt Kartikeya kogumik, Ayyappa kõrval
Harivarasanam, Gayatri ja Radha teine redaktsioon, Santoshi
kogumik, Vaishno kõrval aarti). Ganesha, Saraswati, Vishnu,
Surya, Chandra, Shani, Tara, Parvati, Sita, Tulsi, Ganga,
Yamuna, Dhumavati, Matangi, Kamala ja Chhinnamasta kindlat
inimhäälega laulu ei leidnud — need jäid kuulamislingiga, ID-sid
ei mõeldud välja; AI-häälega variandid jäeti kõrvale.

Kolmekümne üheksas laine lisas suprabhatam hommikused
äratuslaulud igaüks oma kaardina (Shiva, Ganesha, Lakshmi,
Saraswati, Kali, Krishna, Rama ja Vishnu; Surya, Durga, Hanuman,
Ayyappa, Kartikeya, Parvati, Ganga ja Tulsi; Gayatri, Narasimha,
Bhairava, Shani, Chandra, Tara, Tripura ja Radha; Sita, Yamuna,
Santoshi, Vaishno, Baglamukhi, Matangi, Kamala ja Chhinnamasta).
Suprabhatam on templi hommikune äratuslaul — „hea koidik“,
refrääniga „tava suprabhātam“ („sinu jaoks olgu hea koidik“).
Mitme jumaluse puhul on kaardil ausalt öeldud, et üht kindlat
vana eraldiseisvat suprabhatami ei tunta laialt ja kasutatud on
tuntud hommikupalve algust; Vishnu kaart on ausalt Venkatesa
Suprabhatam kui Vishnu vorm. Mängijas kõlab suprabhatami enda
laul või pealkirjas ausalt märgitud kogumik/lähedane vorm (nt
Shiva tamilikeelne kogumik, Durga 108 nime samast
hommikualbumist, Parvati ja Tripura kõrval Tripurasundari laul,
Ganga Sahasranama, Tulsi hommikune bhajan, Gayatri mantra laul,
Bhairava kõrval Kalabhairava Ashtakam, Shani tamilikeelne
kogumik, Tara bengali Shyama laul, Radha Kripa Kataksh, Sita
bhajan, Yamunashtak, Santoshi aarti-kogumik, Vaishno ja
Baglamukhi aarti, Matangi kõrval Shyamala Dandakam, Kamala
kõrval Mahalakshmi Suprabhatam). Kali, Krishna, Rama,
Narasimha, Chandra ja Chhinnamasta kindlat inimhäälega laulu ei
leidnud — need jäid kuulamislingiga, ID-sid ei mõeldud välja;
AI-häälega variandid jäeti kõrvale.

Neljakümnes laine lisas dhyana mõtisklussalmid iga jumaluse
kuju ette kujutamiseks, igaüks oma kaardina (Shiva, Ganesha,
Lakshmi, Saraswati, Kali, Krishna, Rama ja Vishnu; Surya,
Durga, Hanuman, Ayyappa, Kartikeya, Parvati, Ganga ja Tulsi;
Gayatri, Narasimha, Bhairava, Shani, Chandra, Tara, Tripura ja
Radha; Sita, Yamuna, Santoshi, Vaishno, Baglamukhi, Matangi,
Kamala ja Chhinnamasta). Dhyana salm kirjeldab jumaluse kuju —
värvi, riietust, käsi, esemeid ja istet või sõidulooma —, et
kuulaja saaks kuju salmi kuulates silme ette kujutada. Mitme
jumaluse puhul on kaardil ausalt öeldud, millise tuntud salmi
või kogumiku algust kasutatakse. Mängijas kõlab salmi enda laul
või pealkirjas ausalt märgitud kogumik/lähedane vorm (nt Shiva
kõrval Karpura Gauram samast kogumikust, Krishna kõrval Kasturi
Tilakam, Rama ja Sita kõrval Ram Raksha Stotra, Surya, Shani ja
Chandra Navagraha kogumikus, Tripura kõrval Lalita
Sahasranamam, Radha kõrval Radha Kripa Kataksha, Santoshi
aarti-kogumik, Kamala kõrval Mahalakshmi Ashtakam). Lakshmi,
Kali, Durga, Hanuman, Ganga, Tulsi, Gayatri, Tara, Baglamukhi
ja Chhinnamasta kindlat inimhäälega laulu ei leidnud — need
jäid kuulamislingiga, ID-sid ei mõeldud välja; AI-häälega
variandid jäeti kõrvale.

Neljakümne esimene laine lisas vandana tervitus- ja
kummarduslaulud, igaüks oma kaardina (Shiva, Ganesha, Lakshmi,
Saraswati, Kali, Krishna, Rama ja Vishnu; Surya, Durga,
Hanuman, Ayyappa, Kartikeya, Parvati, Ganga ja Tulsi; Gayatri,
Narasimha, Bhairava, Shani, Chandra, Tara, Tripura ja Radha;
Sita, Yamuna, Santoshi, Vaishno, Baglamukhi, Matangi, Kamala
ja Chhinnamasta). Vandana on tervitus ja kummardus: laulja
tervitab jumalust nime ja kuju järgi enne palvet. Saraswati
kaart on teise salmiga (Namaste Sharade Devi) kui olemasolev
Ya Kundendu vandana ja see on kaardil ausalt öeldud. Mitme
jumaluse puhul on kaardil ausalt öeldud, et üht kindlat vana
eraldiseisvat vandana-teost ei ole laialt tuntud ja kasutatud
on tuntud tervitussalmi. Mängijas kõlab tervituslaulu enda
laul või pealkirjas ausalt märgitud kogumik/lähedane vorm
(nt Shiva laulude kogumik, Lakshmi kõrval Mahalakshmi
Ashtakam, Santoshi aarti-kogumik alates 45:05, Hanuman
kogumik Vandana 38:50 kohalt). Shani, Chandra ja Matangi
kindlat inimhäälega laulu ei leidnud — need jäid
kuulamislingiga, ID-sid ei mõeldud välja; AI-häälega
variandid jäeti kõrvale.

Neljakümne teine laine lisas stuti ülistushümnid, igaüks oma
kaardina (Shiva, Ganesha, Lakshmi, Saraswati, Kali, Krishna,
Rama ja Vishnu; Surya, Durga, Hanuman, Ayyappa, Kartikeya,
Parvati, Ganga ja Tulsi; Gayatri, Narasimha, Bhairava, Shani,
Chandra, Tara, Tripura ja Radha; Sita, Yamuna, Santoshi,
Vaishno, Baglamukhi, Matangi, Kamala ja Chhinnamasta). Stuti
on ülistushümn: jumalust kiidetakse nime, kuju ja loo järgi.
Mitme jumaluse puhul on kaardil ausalt öeldud, et üht kindlat
vana eraldiseisvat stuti-teost ei ole laialt tuntud ja kasutatud
on tuntud ülistussalmi (nt Shiva Panchakshara, Vakratunda
Mahakaya, Mahalakshmi Ashtakam, Ya Kundendu, Achyutam
Keshavam, Shri Ramachandra Kripalu, Shantakaram
Bhujagashayanam, Yamunashtak, Harivarasanam, Subrahmanya
Bhujangam, Ganga Stotram, Tripura Sundari Ashtakam). Mängijas
kõlab stuti enda laul või pealkirjas ausalt märgitud
kogumik/lähedane vorm (nt Surya Ashtakam, Hanuman Anjaneya
Stuti, Ayyappa Harivarasanam, Parvati Uma Maheshwara Stotram,
Tulsi kogumik, Gayatri Stotram, Tara bengalikeelne ülistus,
Tripura Sundaryashtakam, Janaki Stuti, Yamunashtak, Santoshi
aarti-kogumik alates 45:05, Vaishno aarti, Baglamukhi ja
Kamala bhajan, Chhinnamasta nepali bhajan). Ganga, Shani,
Chandra ja Matangi kindlat inimhäälega laulu ei leidnud — need
jäid kuulamislingiga, ID-sid ei mõeldud välja; AI-häälega
variandid jäeti kõrvale.

Neljakümne kolmas laine lisas namavali nimepärjad, igaüks oma
kaardina (Shiva, Ganesha, Lakshmi, Saraswati, Kali, Krishna,
Rama ja Vishnu; Surya, Durga, Hanuman, Ayyappa, Kartikeya,
Parvati, Ganga ja Tulsi; Gayatri, Narasimha, Bhairava, Shani,
Chandra, Tara, Tripura ja Radha; Sita, Yamuna, Santoshi,
Vaishno, Baglamukhi, Matangi, Kamala ja Chhinnamasta).
Namavali on nimepärg: jumalust austatakse nimekaupa, tavaliselt
108 nime vormis „Om … Namah“ (ashtottara), nii et iga nimi on
üks pärl pärjas ja üks samm palves. Mitme jumaluse puhul on
kaardil ausalt öeldud, et eraldiseisvat ühtset namavalit laialt
ei tunta ja kasutatakse ashtottara nimekirja või lähedast vormi
(nt Yamuna, Santoshi ja Vaishno nimekirjad laenavad Durga ja
Parvati nimesid; Bhairava pärg on Kalabhairava oma, Tripura oma
Shodashi/Lalita oma). Mängijas kõlab 108 nime laulmine või
pealkirjas ausalt märgitud lähedane vorm (nt Ganesha, Kali,
Krishna ja Vishnu sahasranama tuhande nime laul, Yamunashtak,
Santoshi ja Vaishno aarti). Lakshmi kindlat nimelise
inimhäälega salvestust ei leidnud — see jäi kuulamislingiga,
ID-d ei mõeldud välja; AI-häälega variandid jäeti kõrvale.

Neljakümne neljas laine lisas mangalam õnnistavad lõpulaulud,
igaüks oma kaardina (Shiva, Ganesha, Lakshmi, Saraswati, Kali,
Krishna, Rama ja Vishnu; Surya, Durga, Hanuman, Ayyappa,
Kartikeya, Parvati, Ganga ja Tulsi; Gayatri, Narasimha,
Bhairava, Shani, Chandra, Tara, Tripura ja Radha; Sita, Yamuna,
Santoshi, Vaishno, Baglamukhi, Matangi, Kamala ja
Chhinnamasta). Mangalam on õnnistav lõpulaul: palvuse, bhajani
või kontserdi lõpus soovitakse jumalusele ja kõigile kuulajatele
õnne, nii et viimane sõna on alati hea soov. Mitme jumaluse
puhul on kaardil ausalt öeldud, et eraldiseisvat vana
mangalam-teost laialt ei tunta ja kasutatud on tuntud
õnnistussalmi või lähedast vormi (nt Devi Mangalam kirtani
read, Sarva Mangala Mangalye, Harivarasanam Ayyappa
õhtulauluna, Yamunashtak, Santoshi rahvatraditsioon).
Mängijas kõlab mangalami enda laul või pealkirjas ausalt
märgitud kogumik/lähedane vorm. Ganesha, Lakshmi ja Matangi
kindlat inimhäälega laulu ei leidnud — need jäid
kuulamislingiga, ID-sid ei mõeldud välja; AI-häälega variandid
jäeti kõrvale.

Neljakümne viies laine lisas prarthana palvelaulud, igaüks oma
kaardina (Shiva, Ganesha, Lakshmi, Saraswati, Kali, Krishna,
Rama ja Vishnu; Surya, Durga, Hanuman, Ayyappa, Kartikeya,
Parvati, Ganga ja Tulsi; Gayatri, Narasimha, Bhairava, Shani,
Chandra, Tara, Tripura ja Radha; Sita, Yamuna, Santoshi,
Vaishno, Baglamukhi, Matangi, Kamala ja Chhinnamasta).
Prarthana on palvelaul: laulja pöördub jumaluse poole otse,
paludes valgust, kaitset, rahu või lähedust, nagu räägiks
ema või sõbraga. Mitme jumaluse puhul on kaardil ausalt
öeldud, et üht kindlat vana eraldiseisvat prarthana-teost
selle nime all laialt ei tunta ja kasutatud on tuntud
palvelsalmi (nt Shiva Karacharanakritam, Ganesha Vakratunda,
Saraswati Ya Kundendu, Rama Tulsidasi Shri Ramachandra
Kripalu, Radha Narottama Dasa Prarthana-kogu laul).
Mängijas kõlab prarthana enda laul või pealkirjas ausalt
märgitud kogumik/lähedane vorm. Matangi kindlat
inimhäälega laulu ei leidnud — see jäi kuulamislingiga,
ID-d ei mõeldud välja; AI-häälega variandid jäeti kõrvale.

Neljakümne kuues laine lisas kirtan nime laulmised, igaüks oma
kaardina (Shiva, Ganesha, Lakshmi, Saraswati, Kali, Krishna,
Rama ja Vishnu; Surya, Durga, Hanuman, Ayyappa, Kartikeya,
Parvati, Ganga ja Tulsi; Gayatri, Narasimha, Bhairava, Shani,
Chandra, Tara, Tripura ja Radha; Sita, Yamuna, Santoshi,
Vaishno, Baglamukhi, Matangi, Kamala ja Chhinnamasta).
Kirtan on nime laulmine üheskoos: eeslaulja laulab refrääni
ja ring vastab, rütm kasvab ja nimi kannab kõiki korraga.
Täpne elav kirtan kõlab nt Shiva (Krishna Das), Krishna
(Sacinandana Swami), Durga (Natesh), Hanuman (Janin Devi),
Radha (Hari Goswami), Sita (Radhika Das) ja Yamuna kaartidel;
mitmel kaardil on mängija pealkirjas ausalt märgitud
lähedaseks vormiks või kogumikuks (aarti, bhajan, kriti,
sahasranama, mantra kordamine). Tulsi, Chandra ja Matangi
kindlat inimhäälega laulu ei leidnud — need jäid
kuulamislingiga, ID-sid ei mõeldud välja; AI-häälega
variandid jäeti kõrvale.

Neljakümne seitsmes laine lisas bhajan pühendumislaulud,
igaüks oma kaardina (Shiva, Ganesha, Lakshmi, Saraswati,
Kali, Krishna, Rama ja Vishnu; Surya, Durga, Hanuman,
Ayyappa, Kartikeya, Parvati, Ganga ja Tulsi; Gayatri,
Narasimha, Bhairava, Shani, Chandra, Tara, Tripura ja
Radha; Sita, Yamuna, Santoshi, Vaishno, Baglamukhi,
Matangi, Kamala ja Chhinnamasta). Bhajan on jutustav
pühendumislaul: soololaulja harmooniumi ja tabla saatel
laulab salmid, mis räägivad jumaluse lugu ja laulja
tunnet — erinevalt kirtanist, kus ring kordab nime.
Kõigil 32 uuel kaardil on kontrollitud mängija nimetatud
inimlauljaga (nt Anup Jalota, Anuradha Paudwal, Hariharan,
Udit Narayan, Narendra Chanchal, Sooryagayathri);
lähedased vormid on pealkirjas ausalt märgitud (Vishnu
aarti Om Jai Jagdish Hare, Durga Amritwani, Santoshi
kogumik, Kamala odia Lakshmi bhajan, mis ei ole Mahavidya
Kamala salvestus). Ükski uus kaart ei jäänud lingita;
AI-häälega variandid jäeti kõrvale.

Neljakümne kaheksas laine lisas dhun refräänilaulud,
igaüks oma kaardina (Shiva, Ganesha, Lakshmi,
Saraswati, Kali, Krishna, Rama ja Vishnu; Surya,
Durga, Hanuman, Ayyappa, Kartikeya, Parvati, Ganga
ja Tulsi; Gayatri, Narasimha, Bhairava, Shani,
Chandra, Tara, Tripura ja Radha; Sita, Yamuna,
Santoshi, Vaishno, Baglamukhi, Matangi, Kamala ja
Chhinnamasta). Dhun on lühikese refrääni kordamise
voog harmooniumi, tabla ja manjiirade saatel —
eeslaulja ja ring vastavad üksteisele ja tempo võib
kasvada; erinevalt bhajanist ei jutusta salmid lugu
ja erinevalt kirtanist on keskmes refrään ise.
29 uuel kaardil on kontrollitud mängija nimetatud
inimlauljaga (nt Anuradha Paudwal, Jagjit Singh,
Deva Premal, Hariharan, Mahendra Kapoor, Jubin
Nautiyal, Lakhbir Singh Lakkha, Usha Mangeshkar);
lähedased vormid ja kogumikud on pealkirjas ausalt
märgitud (aarti-refräänid, bhajanid, mantra
kordamine, Kamala odia Lakshmi bhajan, mis ei ole
Mahavidya Kamala salvestus). Surya, Chandra ja
Matangi kindlat inimhäälega laulu ei leidnud — need
jäid kuulamislingiga, ID-sid ei mõeldud välja;
AI-häälega variandid jäeti kõrvale.

Neljakümne üheksas laine lisas sankeertanam üheskoos
laulmised, igaüks oma kaardina (Shiva, Ganesha, Lakshmi,
Saraswati, Kali, Krishna, Rama ja Vishnu; Surya, Durga,
Hanuman, Ayyappa, Kartikeya, Parvati, Ganga ja Tulsi;
Gayatri, Narasimha, Bhairava, Shani, Chandra, Tara,
Tripura ja Radha; Sita, Yamuna, Santoshi, Vaishno,
Baglamukhi, Matangi, Kamala ja Chhinnamasta).
Sankeertanam on nime ja kiituse ühine voog: eeslaulja
annab rea ette ja ring vastab, nii et keegi ei kanna
laulu üksi; kirtan, bhajan ja dhun on lähedased vormid
samast perekonnast ja piirid on ausalt pehmed. Mitme
jumaluse puhul ei ole üht vana eraldi sankeertanam-teost
ja kasutatud on tuntud ühislaulmise refrääni (nt
Ayyappa Swamiye Saranam, Kartikeya Arohara, Krishna
Hare Krishna, Radha Radhe Radhe, Vaishno Jai Mata Di);
Durga kaardil on seos :maarja :hiiekivi enda
Om Dum Durgayei Namah mantraga, Kamala kaart eristab
Mahavidya Kamala ja odia Kamala Maa, Chhinnamasta kuju
on selgitatud rahulikult sümbolina. 31 uuel kaardil on
kontrollitud mängija nimetatud inimlauljaga (nt
Anandmurti Gurumaa, Krishna Das, Shankar Mahadevan,
Pujya Bhaishri Rameshbhai Oza, Manjapra Mohan);
lähedased vormid ja kogumikud on pealkirjas ausalt
märgitud. Chandra kindlat nimetatud inimhäälega laulu
ei leidnud — see jäi kuulamislingiga, ID-sid ei mõeldud
välja; AI-häälega variandid jäeti kõrvale.

Viiekümnes laine lisas pada pühendusvärsid, igaüks
oma kaardina (Shiva, Ganesha, Lakshmi, Saraswati, Kali,
Krishna, Rama ja Vishnu; Surya, Durga, Hanuman, Ayyappa,
Kartikeya, Parvati, Ganga ja Tulsi; Gayatri, Narasimha,
Bhairava, Shani, Chandra, Tara, Tripura ja Radha; Sita,
Yamuna, Santoshi, Vaishno, Baglamukhi, Matangi, Kamala
ja Chhinnamasta). Pada on bhakti-pühakute lühike
pühendusvärss või -laul, kus laulja pöördub jumaluse
poole isikliku tundega; Mirabai, Surdas, Tulsidas,
Annamacharya, Ramprasad, Purandara Dasa ja teised on
selle vormi tuntud hääled. Mitme jumaluse puhul ei ole
üht vana eraldi pada-teost selle nime all ja kasutatud
on tuntud pühendusvärssi või refrääni, kaardil ausalt
öeldud; Rama kaart kasutab Tulsidase Vinaya Patrika
pada, Narasimha kaart Purandara Dasa kannada
devaranamat, Kali kaart Ramprasadi bengali padasid ja
Vishnu kaart Annamacharya telugu sankirtanat. Durga
kaardil on seos :maarja :hiiekivi enda Om Dum Durgayei
Namah mantraga, Kamala kaart eristab Mahavidya Kamala
ja odia Kamala Maa, Chhinnamasta kuju on selgitatud
rahulikult sümbolina. 30 uuel kaardil on kontrollitud
mängija nimetatud inimlauljaga (nt M. S. Subbulakshmi,
Jagjit Singh, Hariharan, Anuradha Paudwal, Shankar
Mahadevan, S. P. Balasubrahmanyam); lähedased vormid ja
kogumikud on pealkirjas ausalt märgitud. Chandra ja
Matangi kindlat nimetatud inimhäälega laulu ei leidnud
— need jäid kuulamislingiga, ID-sid ei mõeldud välja;
AI-häälega variandid jäeti kõrvale.

Laulumängijad viiekümnenda laine järel: **1493
manustatud mängijat** ja **232 mantrat kuulamislingiga**
(senised 230 pluss 2 uut lingiga kaarti viiekümnendast
lainest; 30 uuel mantral on kontrollitud mängija).

Viiekümne esimene laine lisas abhang marathi
pühakulaulud, igaüks oma kaardina (Shiva, Ganesha,
Lakshmi, Saraswati, Kali, Krishna, Rama ja Vishnu;
Surya, Durga, Hanuman, Ayyappa, Kartikeya, Parvati,
Ganga ja Tulsi; Gayatri, Narasimha, Bhairava, Shani,
Chandra, Tara, Tripura ja Radha; Sita, Yamuna,
Santoshi, Vaishno, Baglamukhi, Matangi, Kamala ja
Chhinnamasta). Abhang on Varkari traditsiooni marathi
pühakulaul — Tukaram, Namdev, Dnyaneshwar ja teised
pühakud laulsid lihtsas rahvakeeles tee peal
Pandharpuri poole, karttaalid ja mridang saatmas.
Tõelised vanad abhangid on Krishna (Tukarami „Rajas
Sukumar“, Pt. Bhimsen Joshi), Rama (Ramdasi „Aarambhi
Vandin“, kogumikus alates 00:00:05), Vishnu/Vitthal
(Tukarami „Sundar Te Dhyan“, Lata Mangeshkar,
kogumikus alates 00:00:05) ja Hanuman (Tukarami
„Sharan Sharan Hanumanta“, elav kirtan). Ülejäänutel
ei ole eraldi vana abhangi selle jumaluse poole ja
kasutatud on lähedast vormi — marathi aarti, bhajan,
povada, gavlani või sama jumaluse laulu teises keeles
—, kaardil ja mängija pealkirjas ausalt öeldud. Durga
kaardil on seos :maarja :hiiekivi enda Om Dum
Durgayei Namah mantraga, Kamala kaart eristab
Mahavidya Kamala ja Kolhapuri Mahalakshmi,
Chhinnamasta kuju on selgitatud rahulikult sümbolina.
29 uuel kaardil on kontrollitud mängija nimetatud
inimlauljaga; Chandra, Radha ja Matangi kindlat
nimetatud inimhäälega täispikka salvestust ei leitud
— need jäid kuulamislingiga, ID-sid ei mõeldud välja;
AI-häälega ja nimetamata variandid jäeti kõrvale.

Viiekümne teine laine lisas ovi naiste
jahvatuslaulud, igaüks oma kaardina (Shiva,
Ganesha, Lakshmi, Saraswati, Kali, Krishna, Rama
ja Vishnu; Surya, Durga, Hanuman, Ayyappa,
Kartikeya, Parvati, Ganga ja Tulsi; Gayatri,
Narasimha, Bhairava, Shani, Chandra, Tara, Tripura
ja Radha; Sita, Yamuna, Santoshi, Vaishno,
Baglamukhi, Matangi, Kamala ja Chhinnamasta). Ovi
on Maharashtra naiste lühike laul jatya
jahvatuskivi taga — kivi pöörlemise ja käevõrude
kõlina rütmis lauldi kodust, pulmadest, perest ja
jumalustest; ovi kõlab ka pulmades ja kodustel
pühadel. Tõelised naiste ovi- ja sugulasvormid on
Ganesha pulma-ovi (Vijaya Maid kutsub Ganaraya
pulma), Saraswati (Bahinabai Chaudhari „minu ema
Saraswati õpetab mulle kõnet“, mängijas tema
„Man vadhay vadhay“ ovi), Krishna (Janabai
„jahvatades ja tampides laulan sinust, Lõpmatu“,
mängijas Anjanabai ovi Vitthalist) ja Vishnu/
Vitthal (Chokhamela abhang). Ülejäänutel ei ole
eraldi vana ovi-teost selle jumaluse poole ja
kasutatud on lähedast vormi — aarti, bhajan,
gavlan, pulmalaul, rahvalaul või mantra —, kaardil
ja mängija pealkirjas ausalt öeldud. Durga kaardil
on seos :maarja :hiiekivi enda Om Dum Durgayei
Namah mantraga, Kamala kaart eristab Mahavidya
Kamala ja Odisha Kamala Maa, Chhinnamasta kuju on
selgitatud rahulikult sümbolina. 28 uuel kaardil
on kontrollitud mängija nimetatud inimlauljaga;
Shiva, Radha, Matangi ja Kamala kindlat nimetatud
inimhäälega salvestust ei leitud — need jäid
kuulamislingiga, ID-sid ei mõeldud välja;
AI-häälega ja nimetamata variandid jäeti kõrvale.

Viiekümne kolmas laine lisas gavlani
piimamüüjate laulud, igaüks oma kaardina (Shiva,
Ganesha, Lakshmi, Saraswati, Kali, Krishna, Rama
ja Vishnu; Surya, Durga, Hanuman, Ayyappa,
Kartikeya, Parvati, Ganga ja Tulsi; Gayatri,
Narasimha, Bhairava, Shani, Chandra, Tara, Tripura
ja Radha; Sita, Yamuna, Santoshi, Vaishno,
Baglamukhi, Matangi, Kamala ja Chhinnamasta).
Gavlani on Maharashtra piimamüüjate ja
karjusnaiste laul: naised kannavad piima- ja
kohupiimanõusid, laulavad teel Krishna/Vithoba
ja Radha poole mängulise palve ja aasimisega,
Pandharpuri Wari palverännaku ja pühakute nagu
Eknath traditsioonis. Ehtsad gavlani-laulud on
Krishna (Shri Vinod Naik „Majha Krishna Dekhila
Ka") ja Radha (Asawari Bodhankar Joshi „Radha
Gaulan Karite Manthan") kaartidel. Ülejäänutel
ei ole eraldi vana gavlani-teost selle jumaluse
poole laialt tuntud ja kasutatud on tuntud
refrääni või lähedast aarti/bhajani vormi —
kaardil ja mängija pealkirjas ausalt öeldud.
Durga kaardil on seos :maarja :hiiekivi enda
Om Dum Durgayei Namah mantraga, Kamala kaart
eristab Mahavidya Kamala ja odia Kamala Maa,
Chhinnamasta kuju on selgitatud rahulikult
sümbolina. 31 uuel kaardil on kontrollitud
mängija nimetatud inimlauljaga; Matangi kindlat
nimetatud inimhäälega salvestust ei leitud —
see jäi kuulamislingiga, ID-d ei mõeldud välja;
AI-häälega ja nimetamata variandid jäeti kõrvale.

Viiekümne neljas laine lisas bharud
allegoorilised rahvalaulud, igaüks oma kaardina
(Shiva, Ganesha, Lakshmi, Saraswati, Kali,
Krishna, Rama ja Vishnu; Surya, Durga, Hanuman,
Ayyappa, Kartikeya, Parvati, Ganga ja Tulsi;
Gayatri, Narasimha, Bhairava, Shani, Chandra,
Tara, Tripura ja Radha; Sita, Yamuna, Santoshi,
Vaishno, Baglamukhi, Matangi, Kamala ja
Chhinnamasta). Bharud on Maharashtra Varkari
traditsiooni allegooriline laul, mille pühak
Eknath rahva keelde vormis: laulja võtab tegelase
kuju (kerjus, ennustaja, köietantsija, madu) ja
iga igapäevane kujund kannab vaimset tähendust.
Tõeline Eknathi bharud on Krishna kaardil
(„Vinchu Chavla", Shahir Sable) ja Vishnu kaardi
tekstis („Joshi", ennustaja). Ülejäänutel ei ole
eraldi vana bharudi selle jumaluse poole laialt
tuntud ja kasutatud on tuntud refrääni või
lähedast aarti/bhajani vormi — kaardil ja
mängija pealkirjas ausalt öeldud. Durga kaardil
on seos :maarja :hiiekivi enda Om Dum Durgayei
Namah mantraga, Kamala kaart eristab Mahavidya
Kamala ja odia Kamala Maa, Chhinnamasta kuju on
selgitatud rahulikult sümbolina. 29 uuel kaardil
on kontrollitud mängija nimetatud inimlauljaga;
Surya, Ganga ja Chandra kindlat nimetatud
inimhäälega salvestust ei leitud — need jäid
kuulamislingiga, ID-sid ei mõeldud välja;
AI-häälega ja nimetamata variandid jäeti kõrvale.

Viiekümne viies laine lisas povada
kangelasballaadid, igaüks oma kaardina
(Shiva, Ganesha, Lakshmi, Saraswati, Kali,
Krishna, Rama ja Vishnu; Surya, Durga, Hanuman,
Ayyappa, Kartikeya, Parvati, Ganga ja Tulsi;
Gayatri, Narasimha, Bhairava, Shani, Chandra,
Tara, Tripura ja Radha; Sita, Yamuna, Santoshi,
Vaishno, Baglamukhi, Matangi, Kamala ja
Chhinnamasta). Povada on Maharashtra shahiri
poeetide kangelasballaad: laulja jutustab
daf-trummi ja tuntune saatel Shivaji ja Maratha
kangelaste tegudest ning kuulajaskond vastab
refrääniga. Tõeline marathi povada on Vaishno
kaardil („Mata Vaishno Devicha Mahima (Povada)",
Shivsahir Vijay Tanpure). Ülejäänutel ei ole
eraldi vana povadat selle jumaluse poole laialt
tuntud ja kasutatud on tuntud refrääni või
lähedast aarti/bhajani vormi — kaardil ja
mängija pealkirjas ausalt öeldud. Durga kaardil
on seos :maarja :hiiekivi enda Om Dum Durgayei
Namah mantraga, Kamala kaart eristab Mahavidya
Kamala ja odia Kamala Maa, Chhinnamasta kuju on
selgitatud rahulikult sümbolina. 30 uuel kaardil
on kontrollitud mängija nimetatud inimlauljaga;
Chandra ja Matangi kindlat nimetatud
inimhäälega salvestust ei leitud — need jäid
kuulamislingiga, ID-sid ei mõeldud välja;
AI-häälega ja nimetamata variandid jäeti kõrvale.

Viiekümne kuues laine lisas lavani
tantsulaulud, igaüks oma kaardina
(Shiva, Ganesha, Lakshmi, Saraswati, Kali,
Krishna, Rama ja Vishnu; Surya, Durga, Hanuman,
Ayyappa, Kartikeya, Parvati, Ganga ja Tulsi;
Gayatri, Narasimha, Bhairava, Shani, Chandra,
Tara, Tripura ja Radha; Sita, Yamuna, Santoshi,
Vaishno, Baglamukhi, Matangi, Kamala ja
Chhinnamasta). Lavani on Maharashtra shahiri
poeetide tantsulaul tamasha rahvateatris:
naistantsija üheksa jardi saris (nauvari),
dholki trummi, lezimi ja manjira saatel, kiire
rütmi ja refrääniga; sõna seostatakse
"lavanya" ehk ilu ja graatsiaga ning laulus
põimuvad shringara (armastus ja ilu) ja
pühendumus. Tõeline lavani on Kartikeya
kaardil Khandoba teemal („Tujhya Usala Lagal
Kolha", Sulochana Chavani lavani elavas
esituses Bramhananda Patankar; Khandoba on
ausalt eristatud Maharashtra kohaliku Shiva
vormina). Ülejäänutel ei ole eraldi vana
lavanit selle jumaluse poole laialt tuntud ja
kasutatud on tuntud refrääni või lähedast
aarti/bhajani vormi — kaardil ja mängija
pealkirjas ausalt öeldud. Durga kaardil on
seos :maarja :hiiekivi enda Om Dum Durgayei
Namah mantraga, Kamala kaart eristab Mahavidya
Kamala ja odia Kamala Maa, Chhinnamasta kuju on
selgitatud rahulikult sümbolina. 31 uuel kaardil
on kontrollitud mängija nimetatud inimlauljaga;
Matangi kindlat nimetatud inimhäälega
salvestust ei leitud — see jäi kuulamislingiga,
ID-sid ei mõeldud välja; AI-häälega ja
nimetamata variandid jäeti kõrvale.

Viiekümne seitsmes laine lisas gondhal
öörituaali laulud, igaüks oma kaardina
(Shiva, Ganesha, Lakshmi, Saraswati, Kali,
Krishna, Rama ja Vishnu; Surya, Durga, Hanuman,
Ayyappa, Kartikeya, Parvati, Ganga ja Tulsi;
Gayatri, Narasimha, Bhairava, Shani, Chandra,
Tara, Tripura ja Radha; Sita, Yamuna, Santoshi,
Vaishno, Baglamukhi, Matangi, Kamala ja
Chhinnamasta). Gondhal on Maharashtra öörituaal
jumalannale (Tulja Bhavani/Ambabai, Renuka/
Yellamma, Mahalaxmi), mida peetakse pulma,
tõotuse täitumise, lapse sünni või Navaratri
järel: gondhali lauljad jutustavad ja laulavad
Devi lugusid terve öö sambali, tuntune ja
manjira saatel õlilampide valguses, kuulajad
vastavad refrääniga. Tõeline gondhal kõlab
Durga ja Kali kaardil („Gondhali Gondhali Aamhi
Ambeche", Asha Bhosle jt), Parvati kaardil
(„Ambabai Lad Lad Ye G", Shahir Ramanand Ugale)
ja Shiva kaardil Martandi/Jejuri gondhalina
(Sushant Pawar). Ülejäänutel ei ole eraldi vana
gondhalit selle jumaluse poole laialt tuntud ja
kasutatud on tuntud refrääni või lähedast
aarti/bhajani vormi — kaardil ja mängija
pealkirjas ausalt öeldud. Durga kaardil on seos
:maarja :hiiekivi enda Om Dum Durgayei Namah
mantraga, Kamala kaart eristab Mahavidya Kamala
ja odia Kamala Maa, Chhinnamasta kuju on
selgitatud rahulikult sümbolina. 30 uuel kaardil
on kontrollitud mängija nimetatud inimlauljaga;
Radha ja Matangi kindlat nimetatud inimhäälega
salvestust ei leitud — need jäid kuulamislingiga,
ID-sid ei mõeldud välja; AI-häälega ja
nimetamata variandid jäeti kõrvale.

Laulumängijad viiekümne seitsmenda laine järel: **1701
manustatud mängijat** ja **248 mantrat kuulamislingiga**
(senised 246 pluss 2 uut lingiga kaarti viiekümne
seitsmendast lainest; 30 uuel mantral on kontrollitud
mängija).

Viiekümne kaheksas laine lisas jogwa
jumalanna almuselaulud, igaüks oma kaardina
(Shiva, Ganesha, Lakshmi, Saraswati, Kali,
Krishna, Rama ja Vishnu; Surya, Durga, Hanuman,
Ayyappa, Kartikeya, Parvati, Ganga ja Tulsi;
Gayatri, Narasimha, Bhairava, Shani, Chandra,
Tara, Tripura ja Radha; Sita, Yamuna, Santoshi,
Vaishno, Baglamukhi, Matangi, Kamala ja
Chhinnamasta). Jogwa on Maharashtra ja Karnataka
piiri jumalanna — eriti Renuka/Yellamma,
Ambabai/Tulja Bhavani ja Mahalaxmi — almuselaul:
jogti naised ja pühendunud käivad ukselt uksele
jumalanna nimel jogwat palumas, kaasas paradi
korv kurkumi, kumkumi, neemilehtede ja
kauritegudega; laul on palve, tänu ja õnnistus
tuntune, sambali ja manjira rütmis. Tõeline jogwa
kõlab Durga kaardil („Ambabai cha jogwa",
Geeta Dutt). Ülejäänutel ei ole eraldi vana
jogwat selle jumaluse poole laialt tuntud ja
kasutatud on tuntud refrääni või lähedast
aarti/bhajani vormi — kaardil ja mängija
pealkirjas ausalt öeldud. Durga kaardil on seos
:maarja :hiiekivi enda Om Dum Durgayei Namah
mantraga, Kamala kaart eristab Mahavidya Kamala
ja odia Kamala Maa, Chhinnamasta kuju on
selgitatud rahulikult sümbolina. Kõigil 32 uuel
kaardil on kontrollitud mängija nimetatud
inimlauljaga; AI-häälega ja nimetamata variandid
jäeti kõrvale, ID-sid ei mõeldud välja.

Viiekümne üheksas laine lisas vasudev
koidulaulud, igaüks oma kaardina
(Shiva, Ganesha, Lakshmi, Saraswati, Kali,
Krishna, Rama ja Vishnu; Surya, Durga, Hanuman,
Ayyappa, Kartikeya, Parvati, Ganga ja Tulsi;
Gayatri, Narasimha, Bhairava, Shani, Chandra,
Tara, Tripura ja Radha; Sita, Yamuna, Santoshi,
Vaishno, Baglamukhi, Matangi, Kamala ja
Chhinnamasta). Vasudev on Maharashtra
koidulaulja: rändav laulja paabulinnusulgedest
koonilise mütsi, tuntune ja karttaalidega tuleb
varahommikul uksede ette, laulab Krishna ja
Vitthala lugusid ning saab tänuks andami;
refrään „Vasudev ala ho“ tähendab „Vasudev on
tulnud“. Tõeline vasudev kõlab Krishna kaardil
(„Vasudev Ala Ho“, Jaywant Kulkarni,
lühivideo). Ülejäänutel ei ole eraldi vana
vasudevi selle jumaluse poole laialt tuntud ja
kasutatud on lähedast koidu- või
pühendumislaulu (suprabhatam, hommikubhajan,
aarti, kriti) — kaardil ja mängija pealkirjas
ausalt öeldud; Ayyappa Harivarasanam on
ausalt märgitud õhtuse hällilauluna. Durga
kaardil on seos :maarja :hiiekivi enda Om Dum
Durgayei Namah mantraga, Kamala kaart eristab
Mahavidya Kamala ja odia Kamala Maa,
Chhinnamasta kuju on selgitatud rahulikult
sümbolina. Tulsi, Chandra ja Matangi jäid
kuulamislingiga, sest kindlat nimetatud
inimlauljaga salvestust ei leitud; AI-häälega ja
nimetamata variandid jäeti kõrvale, ID-sid ei
mõeldud välja.

Kuuekümnes laine lisas pingla
ennustajalaulud, igaüks oma kaardina
(Shiva, Ganesha, Lakshmi, Saraswati, Kali,
Krishna, Rama ja Vishnu; Surya, Durga, Hanuman,
Ayyappa, Kartikeya, Parvati, Ganga ja Tulsi;
Gayatri, Narasimha, Bhairava, Shani, Chandra,
Tara, Tripura ja Radha; Sita, Yamuna, Santoshi,
Vaishno, Baglamukhi, Matangi, Kamala ja
Chhinnamasta). Pingla on Maharashtra rändav
ennustaja-jutlustaja, kes tuleb enne koitu ukse
ette, kaelas kaurite kee, kaasas jumaluse
kujutis, keerutab daur-trummi „dugdug", laulab
jumalate laule ja ütleb endeid ning õnnistusi;
tuntud refrään Eknathi bharudist on „Pingla
mahadwari boli bolto dekha" — „Pingla seisab
suure ukse ees, kuula tema sõna". Pinglaid
peetakse päikesevankri juhi Aruna esindajateks,
seepärast tulevad nad enne päikesetõusu.
Eraldi vana pingla-laulu ühegi selle jumaluse
poole laialt tuntud ei ole ja kasutatud on
lähedast bhajani, aarti või kirtani vormi —
kaardil ja mängija pealkirjas ausalt öeldud.
Durga kaardil on seos :maarja :hiiekivi enda
Om Dum Durgayei Namah mantraga, Kamala kaart
eristab Mahavidya Kamala ja odia Kamala Maa,
Chhinnamasta kuju on selgitatud rahulikult
sümbolina. Kõigil 32 uuel kaardil on
kontrollitud mängija nimetatud inimlauljaga;
AI-häälega ja nimetamata variandid jäeti
kõrvale, ID-sid ei mõeldud välja.

Kuuekümne esimene laine lisas potraj
jumalanna teenija laulud, igaüks oma kaardina
(Shiva, Ganesha, Lakshmi, Saraswati, Kali,
Krishna, Rama ja Vishnu; Surya, Durga, Hanuman,
Ayyappa, Kartikeya, Parvati, Ganga ja Tulsi;
Gayatri, Narasimha, Bhairava, Shani, Chandra,
Tara, Tripura ja Radha; Sita, Yamuna, Santoshi,
Vaishno, Baglamukhi, Matangi, Kamala ja
Chhinnamasta). Potraj on Maharashtra rahvatraditsiooni
jumalanna Mariaai ehk Mariamma ja Yellamma ehk
Renuka teenija, kes rändab külast külla kurkumikollases,
kaurivõrude ja kellukestega, lööb trummi, tantsib
asud-piitsa plaksudes ja laulab jumalanna lugusid
majade ukse ees; piitsa kirjeldatakse kaartidel
rahulikult rituaalse tava märgina, mitte eeskujuna.
Durga kaardil on tõeline potraji laulude kogumik
ja seos :maarja :hiiekivi enda Om Dum Durgayei
Namah mantraga; teistel kaartidel on mängija
lähedane vorm pealkirjas ausalt öeldud, sest eraldi
vana laialt tuntud potraj-laulu iga jumaluse kohta
ei leitud. Kamala kaart eristab Mahavidya Kamala
ja odia Kamala Maa, Chhinnamasta kuju on
selgitatud rahulikult sümbolina. Matangi kaart
jäi kuulamislingiga, sest kindlat nimetatud
inimhäälega salvestust ei leitud; AI-häälega ja
nimetamata variandid jäeti kõrvale, ID-sid ei
mõeldud välja.

Kuuekümne teine laine lisas aradhana
jumalateenistuslaulud iga jumaluse poole
(Shiva … Chhinnamasta Aradhana, uues failis
`data-8.js`): aradhana kui jumaluse teenimine
laulu, lillede, vee, tule, kellukese ja
annetustega. Mängijad on pealkirjas ausalt
„Lähedane vorm: …“ (aarti/bhajan/hümn nimetatud
inimlauljaga), v.a Santoshi, Vaishno ja
Baglamukhi tõelised aarti-teenistuslaulud.
Durga kaart seob :maarja :hiiekivi enda
Om Dum Durgayei Namah mantra teenistuse
raamiga; Kamala kaart eristab Mahavidya
Kamala ja odia Kamala Maa; Chhinnamasta kuju
on selgitatud rahulikult sümbolina. Matangi
kaart jäi kuulamislingiga, sest kindlat
nimetatud inimhäälega salvestust ei leitud;
AI-häälega ja nimetamata variandid jäeti
kõrvale, ID-sid ei mõeldud välja.

Kuuekümne kolmas laine lisas upasana
pühendumislaulud iga jumaluse poole
(Shiva … Chhinnamasta Upasana, uues failis
`data-9.js`): upasana kui „lähedal istumine“ —
pühendunu istub jumaluse lähedal, kuulab ja
kordab nime, kuni lähedus muutub südame asjaks.
Tõelised upasana salvestused on Shiva
(„Shiv Shakti Upasna“, Chaand Mathur), Durga
(Devi Namavali Pandit Jasraji albumilt „Devi
Upasana“) ja Hanuman („Hanuman Lala Mere Pyare
Lala“ albumilt „Hanuman Upasana“); teistel on
mängija lähedane vorm pealkirjas ausalt öeldud,
sest eraldi vana laialt tuntud upasana-laulu
nimetatud inimlauljaga ei leitud. Durga kaart
seob :maarja :hiiekivi enda Om Dum Durgayei
Namah mantra lähedal istumisega; Kamala kaart
eristab Mahavidya Kamala ja odia Kamala Maa
(mängija on odia bhajan, pealkirjas öeldud);
Chhinnamasta kuju on selgitatud rahulikult
sümbolina; Chandra mängija on lühivideo,
pealkirjas märgitud. Kõigil 32 uuel kaardil on
kontrollitud mängija; AI-häälega ja nimetamata
variandid jäeti kõrvale, ID-sid ei mõeldud välja.

Kuuekümne neljas laine lisas bhakti armastuse- ja
pühendumislaulud iga jumaluse poole
(Shiva … Chhinnamasta Bhakti, uues failis
`data-10.js`): bhakti kui armastav pühendumine,
üheksa bhakti vormi (Navadha Bhakti) ja armastus
üle rituaali. Durga kaart seob laulu :maarja
:hiiekivi enda Om Dum Durgayei Namah mantraga;
Kamala kaart eristab Mahavidya Kamala ja odia
Kamala Maa (mängija on odia bhajan, pealkirjas
öeldud); Chhinnamasta kuju on selgitatud
rahulikult ego lahtilaskmise sümbolina.
Lähedased vormid on pealkirjas ausalt märgitud
(Kali, Vishnu, Gayatri, Chandra, Matangi, Kamala);
kõigil 32 uuel kaardil on kontrollitud mängija
nimetatud inimlauljaga; AI-häälega ja nimetamata
variandid jäeti kõrvale, ID-sid ei mõeldud välja.

Kuuekümne viies laine lisas seva teenimislaulud iga
jumaluse poole (Shiva … Chhinnamasta Seva, uues
failis `data-11.js`): seva kui isetu teenimine
jumaluse ja inimeste heaks, Hanuman seva
eeskujuna, dasya bhakti vormina, teenimine ilma
tasu ootamata. Durga kaart seob laulu :maarja
:hiiekivi enda Om Dum Durgayei Namah mantraga;
Kamala kaart eristab Mahavidya Kamala ja odia
Kamala Maa (mängija on odia bhajan, pealkirjas
öeldud); Chhinnamasta kuju on selgitatud
rahulikult ego lahtilaskmise sümbolina. Tõeline
seva-laul on Kali „Mangal Ki Seva Sun Meri Deva“
(Narendra Chanchal); ülejäänud mängijad on
lähedased vormid (aarti/bhajan) ja pealkirjas
ausalt märgitud, kaartidel on öeldud, et eraldi
vana laialt tuntud seva-laulu selle jumaluse
poole ei ole teada. Kartikeya, Chandra ja
Matangi jäid kuulamislingiga; AI-häälega ja
nimetamata variandid jäeti kõrvale, ID-sid ei
mõeldud välja.

Kuuekümne kuues laine lisas puja austamislaulud iga
jumaluse poole (Shiva … Chhinnamasta Puja, uues
failis `data-12.js`): puja kui jumaluse kutsumine ja
austamine vee, lillede, tule/lambi, viiruki, toidu,
kellukese ja lauluga, aarti puja osana, kodune ja
templi puja. Durga kaart seob puja :maarja
:hiiekivi enda Om Dum Durgayei Namah mantraga;
Kamala kaart eristab Mahavidya Kamala ja odia
Kamala Maa (mängija on odia bhajan, pealkirjas
öeldud); Chhinnamasta kuju on selgitatud
rahulikult ego lahtilaskmise sümbolina. Tõeline
puja-laul on Surya Chhath puja laul „Uga Ho
Surujdev Bhel Bhinsarva“ (Anuradha Paudwal);
ülejäänud mängijad on lähedased vormid
(aarti/bhajan/mantra-kordamine) ja pealkirjas
ausalt märgitud, kaartidel on öeldud, et eraldi
vana laialt tuntud puja-laulu selle jumaluse
poole ei ole teada. Tulsi, Chandra ja Matangi
jäid kuulamislingiga; AI-häälega ja nimetamata
variandid jäeti kõrvale, ID-sid ei mõeldud välja.

Kuuekümne seitsmes laine lisas yajna tuleohvri
laulud iga jumaluse poole (Shiva … Chhinnamasta
Yajna, uues failis `data-13.js`): yajna/havan kui
püha tuli Agni kaudu pakkumine — ghee, samagri,
mantra ja „svaha“, tuli sõnumitoojana jumalustele,
kodu ja templi havan-kund. Durga kaart seob yajna
:maarja :hiiekivi enda Om Dum Durgayei Namah
mantraga; Kamala kaart eristab Mahavidya Kamala
ja odia Kamala Maa (odia laulu Mahavidya pähe ei
pandud, kaart jäi kuulamislingiga); Chhinnamasta
kuju on selgitatud rahulikult ego lahtilaskmise
sümbolina. Baglamukhi, Matangi ja Chhinnamasta
kaardid on tõelised havani mantrad svaha-ga ning
mitmed teised on havan-mantra lähedased vormid;
ülejäänud mängijad on lähedased vormid
(aarti/bhajan/mantra) ja pealkirjas ausalt
märgitud, kaartidel on öeldud, et eraldi vana
laialt tuntud yajna-laulu selle jumaluse poole ei
ole teada. Narasimha, Chandra, Matangi ja Kamala
jäid kuulamislingiga; AI-häälega ja nimetamata
variandid jäeti kõrvale, ID-sid ei mõeldud välja.

Kuuekümne kaheksas laine lisas Mongoolia mantrad
ja palved (uues failis `data-14.js`): Um Maani
Badme Hum, Nogoon ja Tsagaan Dara Ekh, Janraiseg,
Manjushiri, Ochirvaani, Manla ja Ayush; Bogd
Zonkhavi Migtsema, Bogdo Gegeen, Zanabazar, Gombo,
Ökhin Tenger, Erleg Nomun Khan, Maidar ja
Düinkhor; Tamdrin, Dorje Sempa, Jigjed, Hevajra,
Demchig, Guhyasamaja, Naropa ja Marpa; Milarepa
ja Atisha Mongoolia levikus ning Tengri taevaisa,
Etugen ema-maa, ovoo püha künka, morin khuur
hobusepilli, urtiin duu pika laulu, khöömei
kõrilaulu, ger-jurta õnnistuse, stepi ja hobuse
ning Tsagaan Sar valge kuu uusaasta palved.
Mongoolia vorm ja ajalugu on kaartide sisu, Tiibeti
kaarte ei dubleeritud. Tõelised mongoolia laulud:
Batzorig Vaanchig (Tengri, morin khuur, khöömei,
hobuse laul), ovoo laul, urtiin duu, Tsagaan Sar
laul ja Bogdo Gegeeni laul; ülejäänud mängijad on
lähedased vormid ja pealkirjas ausalt märgitud.
Janraiseg, Manjushiri, Ochirvaani, Manla, Ayush,
Zanabazar, Erleg Nomun Khan, Maidar, Hevajra,
Demchig, Guhyasamaja, Naropa ja Atisha jäid
kuulamislingiga; AI-häälega ja nimetamata
variandid jäeti kõrvale, ID-sid ei mõeldud välja.

Kuuekümne üheksas laine lisas Tiibeti täienduse
(uues failis `data-15.js`): palved (Seitsmerealine
palve Guru Rinpochele, Varjupaik, Bodhichitta,
Neli mõõtmatut, Teenete pühendamine, Tara 21
kiitust, Ushnisha Vijaya, Namgyalma, Sitapatra),
kaitsjad ja naisõpetajad (Cundi, Marichi, Ekajati
kaitsjana Sinise Tara kaardist eristatuna, Rahula,
Nechung, Begtse, Viis pika elu õde, Niguma,
Sukhasiddhi), õpetajad ja pühad paigad (Rechungpa,
Gampopa, Sakya Pandita, Manasarovar, Jokhang,
Potala, Samye, Tashilhunpo, Sera) ning kloostrid,
pühad ja tavad (Drepung, Ganden, Tiibeti Losar
Bhutia Losarist eristatuna, Saga Dawa, võilambi
palve, palvelipud lungta, mani-kivid, kora
ringkäik ja Guru Rinpoche elu olemasoleva mantra
kaardi kõrvale). Mängijas kõlab palve või paiga
enda laul või pealkirjas ausalt märgitud lähedane
vorm nimetatud esitajaga (nt Ani Choying Drolma,
Gyuto mungad, Tashi Lhunpo kloostri mungad,
Khen Rinpoche Sherab Yeshi). Bodhichitta, Teenete
pühendamine, Rahula, Viis pika elu õde, Niguma,
Sukhasiddhi, Samye, Drepung, Ganden ja kora jäid
kuulamislingiga; AI-häälega ja nimetamata
variandid jäeti kõrvale, ID-sid ei mõeldud välja.

Seitsmekümnes laine lisas Nepali ja Himaalaja
mantrad, palved ja pühad paigad (uues failis
`data-16.js`): jumalannad ja templid (Dakshinkali,
Manakamana, Bhairabi, Ajima, Harati, Sankhu
Vajrayogini olemasolevast Vajrayogini kaardist
eristatuna, Pathibhara), pühad paigad (Muktinath,
Boudhanath, Swayambhunath, Janakpur ja Sita
koha looga, Gosaikunda, Langtang, Sagarmatha,
Annapurna mäestik jumalanna Annapurnast
eristatuna, Machhapuchhre, Phewa järv, Bagmati
jõgi, Namo Buddha, Pharpingi Guru Rinpoche
koobas, Maratika, Yolmo, Changunarayan,
Budhanilkantha, Halesi Mahadev, Barahakshetra),
pühad (Indra Jatra, Dashain, Tihar püha ise
deusi-bhailo kaardist eristatuna, Rato ja Seto
Machhindranath) ning rahvaste laulud (Tharu,
Gurung, Magar, Rai/Limbu, Maithili). Mängijas
kõlab paiga, püha või rahva enda laul või
pealkirjas ausalt märgitud lähedane vorm
nimetatud esitajaga (nt Ani Choying Drolma,
Fatteman Rajbhandari, Nepathya ja Amrit Gurung,
Pamela Jain, Dechen Shak-Dagsay, Anuradha
Paudwal). Muktinath, Annapurna mäestik, Indra
Jatra, Rato Machhindranath, Seto
Machhindranath, Ajima, Harati, Sankhu
Vajrayogini ja Maratika jäid kuulamislingiga;
AI-häälega ja nimetamata variandid jäeti
kõrvale, ID-sid ei mõeldud välja.

Seitsmekümne esimene laine lisas Bhutani mantrad,
palved ja pühad paigad (uues failis `data-17.js`):
pühad paigad (Paro Taktsang, Kyichu Lhakhang,
Punakha, Tashichho ja Trongsa dzong, Buddha
Dordenma, Dochula 108 tšortenit, Chimi Lhakhang,
Jambay, Kurjey ja Tamzhing Lhakhang, Gangtey,
Haa org, Chele La, Mebar Tsho, Chorten Kora,
Ura ja Phobjikha org), õpetajad ja kaitsjad
(Zhabdrung, Pema Lingpa, Dorji Lingpa,
Bernagchen Mahakala, Yeshe Gonpo, Tandin
Hayagriva, Dorje Drolo, Guru Tshengye, Drukpa
Kagyu ülevaade), pühad (Paro ja Thimphu Tshechu,
Punakha Drubchen, Mewang tuleõnnistus) ning
laul ja kunst (Druk Tsendhen hümn, Zorig Chusum
kolmteist kunsti, Boedra, Zhungdra ja Rigsar).
Mängijas kõlab paiga, püha või traditsiooni enda
laul või pealkirjas ausalt märgitud lähedane vorm
nimetatud esitajaga. Zhabdrung, Pema Lingpa,
Yeshe Gonpo, Thimphu Tshechu, Punakha Drubchen,
Zorig Chusum, Haa org, Chele La, Mebar Tsho ja
Phobjikha kurg jäid kuulamislingiga, sest
kontrollitud lauluga videot ei leitud — ID-sid ei
mõeldud välja.

Seitsmekümne teine laine lisas Sikkimi ja
Darjeelingi mantrad, palved ja pühad paigad
(uues failis `data-18.js`): kloostrid (Rumtek,
Pemayangtse, Tashiding, Enchey, Dubdi, Ralang,
Phodong, Labrang, Lingdum, Ghoom, Bhutia Bustee,
Kalimpongi Thongsa ja Durpin), pühad järved ja
paigad (Khecheopalri, Tsomgo, Gurudongmar,
Kangchenjunga, Tiger Hill, Mirik, Kurseong,
Sandakphu, Teesta ja Rangit jõgi, Darjeelingi
Mahakal tempel ja teeistanduse laul), pühad
(Pang Lhabsol, Saga Dawa, Losoong, Dashain ja
Tihar Sikkimis varasematest kaartidest
eristatuna) ning rahvaste laulud (Bhutia,
Lepcha, Sikkimi nepali, Limbu, Rai, Tamang).
Mängijas kõlab paiga, püha või rahva enda laul
või pealkirjas ausalt märgitud lähedane vorm
nimetatud esitajaga. Kangchenjunga ja Sandakphu
jäid kuulamislingiga, sest kontrollitud lauluga
videot ei leitud — ID-sid ei mõeldud välja.

Seitsmekümne kolmas laine lisas Ladakhi ja
Himaalaja lääneosa mantrad, palved ja pühad
paigad (uues failis `data-19.js`): kloostrid
(Hemis festivaliga, Thiksey, Diskit, Alchi,
Lamayuru, Spituk, Stakna, Matho, Chemrey,
Takthok, Phugtal, Karsha, Stongde, Sani,
Likir, Rizong, Phyang ja Basgo), järved, orud
ja kurud (Pangong Tso, Tso Moriri, Nubra org,
Khardung La, Chang La, Sindhu jõgi Ladakhis
varasemast Sindhu kaardist eristatuna, Zanskar
ja Padum), linnad ja paleed (Leh, Stok, Shey),
Mulbekhi Maitreya, rahvaste laulud (Ladakhi,
Brokpa, Changpa) ning pühad (aprkoosiõite
festival, Ladakhi Losar varasematest Losari
kaartidest eristatuna, Dosmoche). Mängijas
kõlab paiga, püha või rahva enda laul või
pealkirjas ausalt märgitud lähedane vorm
nimetatud esitajaga. Stakna, Chemrey, Shey,
Sani ja Basgo jäid kuulamislingiga, sest
kontrollitud lauluga videot ei leitud — ID-sid
ei mõeldud välja.

Seitsmekümne neljas laine lisas Arunachali,
Assami ja Kirde-India mantrad, palved ja pühad
paigad (uues failis `data-20.js`): Arunachal
(Tawang, Bomdila ja Dirang Monpa rahvaga, Ziro
org ja Apatani laul, Pasighat ja Siang, Mechuka,
Anini ja Dibang, Namsai Kuldne Pagood, Parshuram
Kund, Malinithan, Itafort, Bhismaknagar), Assam
(Majuli saar ning Auniati, Kamalabari ja Dakhinpat
satra, Sivasagar Shiva Dol, Rang Ghar, Charaideo
maidamid, Kaziranga, Manas, Pobitora, Subansiri
ja Lohiti jõgi) ning rahvad ja pühad (Sankardev
ja Ekasarana, Borgeet, Sattriya, Mising Ali Ai
Ligang, Karbi laul, Rabha Baikho, Tai-Ahom laul,
Meitei Lai Haraoba, Naga Hornbill, Mizo Chapchar
Kut, Khasi laul, Garo Wangala). Varasematest
Kamakhya, Bihu, Brahmaputra, Bodo Bathou ja
Manipuri Raasi kaartidest on uued ausalt koha või
teema järgi eristatud. Mängijas kõlab paiga, püha
või rahva enda laul või pealkirjas ausalt märgitud
lähedane vorm nimetatud esitajaga. Namsai Kuldne
Pagood, Bhismaknagar, Kaziranga, Pobitora,
Subansiri, Lohit ja Meitei Lai Haraoba jäid
kuulamislingiga, sest kontrollitud inimhäälega
laulu ei leitud — ID-sid ei mõeldud välja ja
AI-häälega variandid jäeti kõrvale.

Seitsmekümne viies laine lisas Myanmari ja Tai
mantrad, palved ja pühad paigad (uues failis
`data-21.js`): Myanmar (Shwedagon, Kyaiktiyo
Kuldne Kivi, Bagani Ananda, Shwezigon, Mandalay
mägi, Kuthodaw, Mahamuni, U Beini sild, Inle
järv ja Phaung Daw Oo, Kakku, Hpa-An ja Saddani
koobas, Minguni kell, Popa mägi ja 37 nat-vaimu,
Thingyan, Thadingyut, Tazaungdaing, Waso ja
Kathina, Shani, Kareni, Moni ja Kachini laul)
ning Tai (Wat Pho, Wat Arun, Wat Phra Kaew ja
Smaragd-Buddha, Wat Saket Kuldmägi, Wat Traimit
Kuld-Buddha, Ayutthaya Wat Mahathat, Doi Suthep,
Wat Chedi Luang, Wat Phra That Phanom, Phra
Pathom Chedi, Sukhothai Wat Mahathat, Songkran,
Loy Krathong ja Yi Peng, Isani mor lam).
Mängijas kõlab paiga, püha või rahva enda laul
või pealkirjas ausalt märgitud lähedane vorm või
kogumik nimetatud esitajaga. Tazaungdaing, Wat
Traimit, Wat Chedi Luang ja Phra Pathom Chedi
jäid kuulamislingiga, sest kontrollitud
inimhäälega laulu ei leitud — ID-sid ei mõeldud
välja ja AI-häälega variandid jäeti kõrvale.

Seitsmekümne kaheksas laine lisas Filipiinide,
Singapuri ja Brunei mantrad, palved ja pühad
paigad (uues failis `data-24.js`): Filipiinid
(Quiapo Must Naatsaretlane, Cebu Santo Niño ja
Sinulog, Manaoagi, Peñafrancia, Baclarani ja
Antipolo Emand, Banahaw, Maria Makiling, Mayon
ja Daragang Magayon, Banaue ja Ifugao hudhud,
kundiman, harana, tinikling, singkil, Maranao
kulintang, Ati-Atihan, Dinagyang, Kadayawan,
Panagbenga, Flores de Mayo ja Santacruzan,
Simbang Gabi, ilocano laul, cebuano balak, Apo
mägi), Singapur (Sri Mariamman, Sri
Veeramakaliamman, Buddha hamba reliikvia,
Thian Hock Keng ja Mazu, Kwan Im Thong Hood
Cho, Sultan mošee Kampong Glamis, Merlion,
Pulau Ubin, näljaste vaimude kuu ja getai,
Chingay) ning Brunei (Omar Ali Saifuddieni
mošee, Kampong Ayer). Mängijas kõlab paiga,
püha või rahva enda laul või pealkirjas ausalt
märgitud lähedane vorm või kogumik nimetatud
esitajaga. Banahaw, singkil ja Panagbenga jäid
kuulamislingiga, sest kontrollitud inimhäälega
laulu ei leitud — ID-sid ei mõeldud välja ja
AI-häälega variandid jäeti kõrvale.

Kaheksakümnes laine lisas Jaapani ja Korea mantrad,
palved ja pühad paigad (uues failis `data-26.js`):
Jaapani pühad paigad (Ise Jingu, Izumo Taisha,
Fushimi Inari, Todaiji ja Daibutsu Naras,
Kiyomizu-dera Kyotos, Kinkaku-ji, Itsukushima
Miyajimas, Nikko Toshogu, Koyasan ja Kukai, Hiei
mägi ja Enryaku-ji, Kumano Kodo ja Nachi, Fujisan;
olemasolevatest Kannon, Jizo, Fudo Myoo ja teistest
jaapani budistlikest kaartidest ausalt eristatuna),
Jaapani pühad ja kunstid (Gion matsuri ja Yasaka
jinja, Nebuta Aomoris, Awa odori, Bon odori ja Obon,
Shogatsu ja Hatsumode, Setsubun, Kagura, Noh,
Shomyo, Okinawa sanshin ja eisa, Ainu kamuy yukar,
Shikoku 88 templit palverännak) ning Korea
(Bulguksa, Seokguram, Haeinsa ja Tripitaka Koreana,
Haedong Yonggungsa Busanis, Gyeongbokgung ja
Gwanghwamun, Jongmyo esivanemate pühamu, Andong
Hahoe küla, Hallasan ja Jeju haenyeo, Seollal,
Chuseok, Arirang, Pansori ja samulnori). Mängijas
kõlab paiga, püha või rahva enda laul või pealkirjas
ausalt märgitud lähedane vorm või kogumik nimetatud
esitajaga. Fushimi Inari, Todaiji, Kiyomizu-dera,
Kinkaku-ji, Nikko Toshogu, Hiei Enryaku-ji,
Seokguram, Haeinsa, Gyeongbokgung ja Andong Hahoe
jäid kuulamislingiga, sest kontrollitud inimhäälega
laulu ei leitud — ID-sid ei mõeldud välja ja
AI-häälega variandid jäeti kõrvale.

Kaheksakümne esimene laine lisas Kesk-Aasia ja
Siiditee mantrad, palved ja pühad paigad (uues
failis `data-27.js`): Usbekistan ja Siiditee linnad
(Samarkand Registan, Shah-i-Zinda, Gur-e-Amir,
Ulugbek observatoorium, Bukhara Poi Kalon,
Lyabi-Hauz ja Chor Minor, Khiva Itchan Kala,
Tashkent Khast Imam ja Kukeldash, Margilan siid
ja Fergana org, Rishtan keraamika, Shahrisabz,
Chorsu basaar), Kõrgõzstan ja Kasahstan (Manas
eepos ja manaschi, Issyk-Kul, Song-Kul ja boz ui
jurta, Tien Shan ja Ala-Archa, Burana torn, Tash
Rabat, Osh ja Sulaiman-Too, komuz laul, Khoja
Ahmed Yasavi mausoleum, Charyn kanjon, Tamgaly
petroglüüfid, dombra, kui ja Nauryz) ning
Tadžikistan ja Türkmenistan (Pamir ja Pamir
Highway, Wakhan org, Iskanderkul ja Fan mäed,
Penjikent ja Sarazm, Dushanbe ja Hisor kindlus,
shashmaqam ja falak, Merv, Nisa, Darvaza
gaasikraater ausalt looduse tulena, akhal-teke
hobune ja alabai, bagshy laulik ja dutar, haly
vaip ja Novruz). Olemasolevatest Mongoolia,
Tiibeti ja Hiina kaartidest ausalt eristatuna.
Mängijas kõlab paiga, püha või rahva enda laul
või pealkirjas ausalt märgitud lähedane vorm või
kogumik nimetatud esitajaga. Song-Kul, Tien Shan,
Burana, Tash Rabat, Charyn ja Tamgaly jäid
kuulamislingiga, sest kontrollitud inimhäälega
laulu ei leitud — ID-sid ei mõeldud välja ja
AI-häälega variandid jäeti kõrvale.

Laulumängijad kaheksakümne esimese laine järel:
**2385 manustatud mängijat** ja **387 mantrat
kuulamislingiga** (senised 381 pluss 6 uut lingiga
kaarti kaheksakümne esimesest lainest; 30 uuel
mantral on kontrollitud mängija).

Kaheksakümne teine laine lisas Iraani, Afganistani
ja Pakistani mantrad, palved ja pühad paigad (uues
failis `data-28.js`): Iraan (Persepolis,
Naqsh-e Jahan Isfahanis, Yazdi tuletempel,
Mashhad ja Imam Reza, Shiraz ja Hafez, Nasir
al-Mulki roosa mošee, Damavand, Tabriz ja Sinine
mošee, setar, Nowruz, Yalda öö, Chaharshanbe
Suri), Afganistan (Kabul ja Baburi aed, Bamiyani
org ausalt tühjade niššidega, Band-e Amir, Herat,
Mazar-i-Sharif, Balkh, Panjshiri org, Badakhshan,
Ghazni, Kandahar, rubab, attan) ning Pakistan
(Lahore ja Badshahi mošee, Shalimari aiad, Data
Darbar, Multan, Sehwan Sharif ja Lal Shahbaz
Qalandar, Bhit Shah ja Shah Abdul Latif,
Islamabad ja Faisali mošee, Taxila, Swati org,
Hunza org, qawwali, Bulleh Shah). Olemasolevatest
Sindhu ja Hinglaj Mata kaartidest ausalt
eristatuna. Mängijas kõlab paiga, püha või rahva
enda laul või pealkirjas ausalt märgitud lähedane
vorm nimetatud esitajaga; Hafezi salvestuse hääle
päritolu on kinnitamata ja pealkirjas ausalt
märgitud. Persepolis, Yazdi tuletempel, Mashhad,
Nasir al-Mulk, Nowruz, Band-e Amir,
Mazar-i-Sharif, Balkh, Ghazni, Kandahar,
Shalimari aiad, Data Darbar, Faisali mošee,
Taxila ja Swati org jäid kuulamislingiga, sest
kontrollitud inimhäälega laulu ei leitud — ID-sid
ei mõeldud välja ja AI-häälega variandid jäeti
kõrvale.

Laulumängijad kaheksakümne teise laine järel:
**2406 manustatud mängijat** ja **402 mantrat
kuulamislingiga** (senised 387 pluss 15 uut lingiga
kaarti kaheksakümne teisest lainest; 21 uuel
mantral on kontrollitud mängija).

Kaheksakümne viies laine lisas Kreeka, Balkani ja Aadria mantrad,
palved ja pühad paigad (uues failis `data-31.js`): Kreeka (Ateena
Akropolis ausalt iidse paigana, Delphi oraakel, Olympia, Meteora,
Kreeta ja Knossos, Santorini, Lesbos ja Sappho, Patmos, rebetiko ja
bouzouki, Kreeta lyra ja mantinada, syrtos ja kalamatianos, nisiotika
saarelaulud), Albaania, Montenegro, Horvaatia ja Bosnia (Berat,
Gjirokastër, Albaania iso-polüfoonia, Kotor, Durmitor ja Tara,
Ostrog klooster, Dubrovnik, Split ja Diocletianuse palee, Plitvice
ja Krka, klapa laul, Sarajevo Baščaršija, Mostar ja sevdalinka) ning
Serbia, Põhja-Makedoonia, Bulgaaria ja Rumeenia (Belgrad ja
Kalemegdan, Studenica, Guča ja kolo, Ohridi järv, Matka kanjon ja
Skopje, gaida ja tapan, Plovdiv, Rila klooster, Kazanlaki Rooside
org, Bulgaaria gaida ja horo, Transylvania ja Sighișoara, doina).
Mängijas kõlab paiga, laulja või rahva enda laul muusika ja
inimhäälega või pealkirjas ausalt märgitud lähedane vorm; ID-d on
kontrollitud täpsetest otsingutulemuste URL-idest ja helifaile
lehele ei kopeerita. ateena-akropolis, delphi-oraakel,
matka-kanjon-skopje ja kazanlak-rooside-org jäid kuulamislingiga,
sest kindlat inimhäälega laulu ei leitud — ID-sid ei mõeldud välja
ja AI-häälega variandid jäeti kõrvale. Teemakausta silt parandati
kujule „Ebaõigluse kaitse“ (script.js ja README).

Laulumängijad kaheksakümne viienda laine järel:
**2508 manustatud mängijat** ja **408 mantrat
kuulamislingiga** (senised 404 pluss 4 uut lingiga
kaarti kaheksakümne viiendast lainest; 32 uuel
mantral on kontrollitud mängija).

Kaheksakümne kuues laine lisas Itaalia, Hispaania ja Portugali
mantrad, palved ja pühad paigad (uues failis `data-32.js`): Itaalia
(Rooma Colosseum ja Forum ausalt iidse paigana, Firenze Duomo ja
Toscana, Veneetsia Canal Grande ja gondlilaul, Dolomiidid, Cinque
Terre, Amalfi ja Capri, Pompeii ausalt ja Vesuvius, Sitsiilia ja
Etna, Sardiinia launeddas ja canto a tenore, tarantella ja pizzica,
Matera ja Alberobello trulli, Ravenna mosaiigid), Hispaania (Madrid
ja Toledo, Santiago de Compostela ja Camino, Bilbao ja Baski maa,
Barcelona Sagrada Familia ja Park Güell, sardana, Valencia ja
huerta, Granada Alhambra, Córdoba Mezquita ausalt, Sevilla ja
flamenco, cante jondo ja bulería, Galicia gaita ja muiñeira,
Tenerife Teide ja Kanaari saared) ning Portugal (Lissabon Alfama ja
fado, guitarra portuguesa, Sintra, Coimbra, Porto ja Douro jõgi,
Douro org, Algarve ja Lagos, Évora ja Alentejo cante, Madeira ja
Funchal, Assoorid ja Sete Cidades, corridinho ja vira, adufe ja
cavaquinho). Mängijas kõlab paiga, laulja või rahva enda laul
muusika ja inimhäälega või pealkirjas ausalt märgitud lähedane vorm;
ID-d on kontrollitud täpsetest otsingutulemuste URL-idest ja
helifaile lehele ei kopeerita. matera-alberobello,
ravenna-mosaiigid, valencia-hispaania, sintra-portugal ja
corridinho-vira jäid kuulamislingiga, sest kindlat inimhäälega
laulu ei leitud — ID-sid ei mõeldud välja ja AI-häälega variandid
jäeti kõrvale. Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Laulumängijad kaheksakümne kuuenda laine järel:
**2539 manustatud mängijat** ja **413 mantrat
kuulamislingiga** (senised 408 pluss 5 uut lingiga
kaarti kaheksakümne kuuendast lainest; 31 uuel
mantral on kontrollitud mängija).

Kaheksakümne seitsmes laine lisas Prantsusmaa, Belgia, Hollandi ja
Luksemburgi mantrad, palved ja pühad paigad (uues failis `data-33.js`):
Prantsusmaa (Pariis Eiffeli torni ja Seine'iga, Notre-Dame ausalt iidse
pühakojana, Montmartre ja Sacré-Cœur, Loire'i lossid, Mont Saint-Michel,
Bretagne ja Saint-Malo bombarde/biniou traditsiooniga, Carnac kivid ausalt
iidsete kividena, Bordeaux ja Dordogne, Toulouse roosa linn, Carcassonne,
Provence ja Avignon, Marseille ja Nice, Korsika paghjella, Lyon ja
Bourgogne, Alsace ja Strasbourg, Champagne ja Reims, Lille ja Pikardia,
Auvergne ja Puy de Dôme, La Rochelle ja Île de Ré, Biarritz ja Baski maa,
Püreneed Gavarnie'ga ja Lourdes ausalt, Alpid Chamonix' ja Mont Blanciga,
chanson française ja Edith Piaf, musette akordion), Belgia (Brüssel
Grand-Place ja Jacques Brel, Bruges ja Gent kanalitega, Antwerpen ja
Leuven, Ardennes ja Dinant, Binche karneval), Holland (Amsterdami kanalid,
Kinderdijki tuulikud, Giethoorn ja Volendam, Fryslân ja Groningen,
Maastricht ja Limburg, Keukenhofi tulbid draaiorgeli ja kariljoniga) ning
Luksemburg (Luksemburg linn, Vianden, Mullerthal, Echternach ausalt).
Mängijas kõlab paiga, laulja või rahva enda laul muusika ja inimhäälega
või pealkirjas ausalt märgitud lähedane vorm/kogumik; ID-d on kontrollitud
täpsetest otsingutulemuste URL-idest ja helifaile lehele ei kopeerita.
alpid-chamonix, musette-akordion ja binche-karneval jäid kuulamislingiga,
sest kindlat inimhäälega laulu ei leitud — ID-sid ei mõeldud välja ja
AI-häälega variandid jäeti kõrvale. Uutes kaartides on õige vorm
„ebaõigluse kaitse“.

Laulumängijad kaheksakümne seitsmenda laine järel:
**2572 manustatud mängijat** ja **416 mantrat
kuulamislingiga** (senised 413 pluss 3 uut lingiga
kaarti kaheksakümne seitsmendast lainest; 33 uuel
mantral on kontrollitud mängija).

Kaheksakümne kaheksas laine lisas Saksamaa, Austria, Šveitsi ja
Liechtensteini mantrad, palved ja pühad paigad (uues failis `data-34.js`):
Saksamaa põhja- ja keskosa (Berliin Brandenburgi värava ja Spree'ga,
Potsdam Sanssouci, Dresden Frauenkirche ja Elbe, Leipzig ja Bach, Weimar
Goethe ja Schilleriga, Hamburg Elbe sadama ja Speicherstadtiga, Lübeck
Holstentor, Bremen linnamuusikud, Rügen kriidikaljud, Harz Brocken ja
Goslar, Quedlinburg ja Wernigerode, Sächsische Schweiz Bastei), Saksamaa
lõuna- ja lääneosa (München Marienplatz, Neuschwanstein ja Füssen,
Garmisch ja Zugspitze, Berchtesgaden ja Königssee, Rothenburg ob der
Tauber, Heidelberg loss ja Neckar, Freiburg ja Schwarzwald käokelliga,
Ulm toomkirik, Konstanz ja Bodensee Lindau'ga, Köln toomkirik ja Rein,
Bonn ja Beethoven, Lorelei Rein ja Bacharach) ning Austria, Šveits ja
Liechtenstein (Viin Stephansdomi, Schönbrunni ja valsiga, Salzburg ja
Mozart, Hallstatt ja Salzkammergut, Innsbruck ja Tirol, Grossglockner,
Graz Schlossberg, Wachau Kremsi ja Melkiga ausalt, Zürich ja Limmat,
Luzern Kapellbrücke ja Pilatus, Interlaken Jungfrau ja Lauterbrunnen,
Zermatt ja Matterhorn, Vaduz Liechtensteinis alphorni ja jodeliga).
Selle lainega ületati 3000 mantra piir: kokku 3024 mantrat. Mängijas
kõlab paiga, laulja või rahva enda laul muusika ja inimhäälega või
pealkirjas ausalt märgitud lähedane vorm/kogumik; ID-d on kontrollitud
täpsetest otsingutulemuste URL-idest ja helifaile lehele ei kopeerita.
Kõigil 36 uuel kaardil on kontrollitud mängija; uusi kuulamislingiga
kaarte ei lisandunud. Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Laulumängijad kaheksakümne kaheksanda laine järel:
**2608 manustatud mängijat** ja **416 mantrat
kuulamislingiga** (samad 416 kui kaheksakümne seitsmenda laine järel;
kõigil 36 uuel mantral on kontrollitud mängija).

Kaheksakümne üheksas laine lisas Põhjamaade mantrad, palved ja pühad
paigad (uues failis `data-35.js`): Taani ja Norra (Kopenhaagen Nyhavniga,
Helsingør Kronborgiga ausalt kuulamislingiga, Odense Anderseni kodulauluga,
Skagen kahe mere kokkusaamisega, Bornholm päikesesaarena, Jellingi
ruunikivid ausalt, Bergen Bryggeni ja Nystemteniga, Geiranger ja
Sognefjord, Lofoten, Tromsø virmalistega, Trondheim Nidarosiga,
hardingfele ja kveding), Rootsi ja Soome (Stockholm Gamla Staniga, Visby
ja Gotland, Dalarna Mora ja dalahästiga, Abisko virmalised joiguga,
nyckelharpa ja polska, kulning karjakutse, Helsinki Suomenlinnaga, Saimaa
ja Savonlinna, Koli ja Karjala, Rovaniemi ja Lappi ausalt, kantele,
runolaulu ja Kalevala) ning Island, Fääri saared ja Gröönimaa ausalt
(Reykjavík Hallgrímskirkjaga, Þingvellir Geysiri ja Gullfossiga,
Seljalandsfoss ja Skógafoss, Reynisfjara must rand, Jökulsárlón ja
Vatnajökull, Akureyri ja Mývatn, Kirkjufell ja Snæfellsnes, rímur ja
tvísöngur, Tórshavn, Múlafossur, kvæði ringtants, Nuuk ja Ilulissat).
Mängijas kõlab paiga, laulja või rahva enda laul muusika ja inimhäälega
või pealkirjas ausalt märgitud lähedane vorm/kogumik; ID-d on kontrollitud
täpsetest otsingutulemuste URL-idest ja helifaile lehele ei kopeerita.
helsingor-kronborg jäi kuulamislingiga, sest kindlat inimhäälega laulu ei
leitud — ID-sid ei mõeldud välja ja AI-häälega variandid jäeti kõrvale.
Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Laulumängijad kaheksakümne üheksanda laine järel:
**2643 manustatud mängijat** ja **417 mantrat
kuulamislingiga** (35 uuel kaardil on kontrollitud mängija,
helsingor-kronborg jäi kuulamislingiga).

Üheksakümnes laine lisas Baltimaade ja Eesti mantrad, palved ja pühad
paigad (uues failis `data-36.js`): Eesti põhja ja ida (Tallinn vanalinnaga,
Toompea ja Kadriorg, Keila ja Jägala juga, Lahemaa ja Käsmu, Rakvere linnus,
Narva linnus ausalt piiripaigana, Jõhvi Toila ja Ontika pank, Kuremäe
Pühtitsa ausalt, Peipsi järv, Tartu Emajõega, Otepää Pühajärvega, Haanja
Suure Munamäega), Eesti lõuna, lääs, saared ja traditsioonid (Setomaa leelo,
Viljandi lossimäed, Pärnu rand, Kihnu ja Ruhnu, Saaremaa Kuressaarega,
Kaali kraater ausalt iidse kraatrina, Hiiumaa Kõpu tuletorniga, Muhu ja
Vormsi, Matsalu ja Haapsalu, regilaul, kannel ja torupill, laulupidu ja
jaanipäev) ning Läti ja Leedu (Riia vanalinn Daugavaga, Sigulda Gauja
oruga, Liepāja ja Ventspils, Kuldīga Ventas rumba, Latgale Aglona ausalt,
kokle ja Jāņi, Vilnius Gediminase torniga, Trakai loss järve ääres, Nida
Kura säärel, Šiauliai Ristimägi ausalt, sutartinės ja kanklės, Joninės ja
Rasos). Mängijas kõlab paiga, laulja või rahva enda laul muusika ja
inimhäälega või pealkirjas ausalt märgitud lähedane vorm/kogumik; ID-d on
kontrollitud täpsetest otsingutulemuste URL-idest ja helifaile lehele ei
kopeerita. 11 uut kaarti jäi kuulamislingiga (toompea-kadriorg,
keila-jagala-juga, lahemaa-kasmu, otepaa-puhajarv, kihnu-ruhno,
saaremaa-kuressaare, kaali-kraater, hiiumaa-kopu, muhu-vormsi,
laulupidu-jaanipaev, trakai-loss), sest kindlat inimhäälega laulu ei
leitud — ID-sid ei mõeldud välja ja AI-häälega variandid jäeti kõrvale.
Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Laulumängijad üheksakümnenda laine järel:
**2668 manustatud mängijat** ja **428 mantrat
kuulamislingiga** (25 uuel kaardil on kontrollitud mängija,
11 uut kaarti jäi kuulamislingiga).

Üheksakümne esimene laine lisas Poola, Tšehhi, Slovakkia ja Ungari
mantrad, palved ja pühad paigad (uues failis `data-37.js`): Poola
(Varssavi vanalinn Wisłaga, Kraków Waweliga, Wieliczka soolakaevandus,
Gdańsk merega, Toruń ja Poznań, Wrocław ja Łódź, Zakopane Tatra ja
Morskie Okoga, Bieszczady ja Pieniny Dunajeciga, Częstochowa Jasna Góra
ausalt palverännupaigana, Malborki loss ja Masuuria järved, Białowieża
mets piisoniga ausalt, polonez, mazurka, krakowiak, dudy ja cymbały),
Tšehhi ja Slovakkia (Praha Karli sild Vltavaga, Praha loss, Vyšehrad ja
orloj, Kutná Hora ja Karlštejn, Český Krumlov, Karlovy Vary ja Plzeň,
Olomouc, Brno ja Morava, Krkonoše, Šumava ja Adršpach, dudy ja cimbál,
Bratislava Doonauga ja Devín, Kõrg-Tatra Štrbské Plesoga, Spiši loss,
Levoča, Banská Štiavnica ja Košice, fujara, Terchová ja Jánošík) ning
Ungari ja lisad (Budapest Doonau ja Buda lossiga, Szentendre, Visegrád ja
Esztergom, Eger ja Tokaj, Hortobágy puszta, Szeged Tisza ja paprikaga,
Pécs, Győr ja Sopron, Balaton Tihanyga, Hollókő ja Kalocsa, csárdás ja
verbunkos, cimbalom ja tárogató, Lublin, Zamość ja Kazimierz Dolny,
Nitra, Trenčín, Žilina ja Slovenský raj). Mängijas kõlab paiga, laulja
või rahva enda laul muusika ja inimhäälega või pealkirjas ausalt
märgitud lähedane vorm/kogumik; ID-d on kontrollitud täpsetest
otsingutulemuste URL-idest ja helifaile lehele ei kopeerita. Kõigil
36 uuel kaardil on kontrollitud mängija; uusi kuulamislingiga kaarte
ei lisandunud — AI-häälega variandid jäeti kõrvale. Uutes kaartides on
õige vorm „ebaõigluse kaitse“.

Laulumängijad üheksakümne esimese laine järel:
**2704 manustatud mängijat** ja **428 mantrat
kuulamislingiga** (kõigil 36 uuel kaardil on kontrollitud mängija).

Üheksakümne teine laine lisas Ukraina, Valgevene ja Moldova mantrad,
palved ja pühad paigad (uues failis `data-38.js`): Ukraina paigad
(Kiiev Dnipro, Andriivskõi uzviz ja Podiliga, Sofija katedraal ja
Kiiev-Petšersk ausalt iidsete pühakodadena, Lviv vanalinn, Odesa meri
Potjomkini treppidega, Harkiv ja Dnipro linn, Zaporižžja Hortõtsja
saarega, Poltava ja Tšernihiv, Kamjanets-Podilskõi loss, Tšernivtsi
ülikool ja Užhorod, Karpaadid Hoverla, Jaremče ja Vorohhtaga, Šatski
järved ja Sofijivka Umanis, Kaniv Ševtšenko mäe ja Perejaslaviga),
Ukraina traditsioon ja Valgevene paigad (bandura ja kobzar dumyga,
trembita, sopilka, tsymbaly ja lira, vesnianky ja haivky kevadlaulud,
koliadky ja shchedrivky, kupala ja rusalky laulud ausalt
rahvatraditsioonina, vesillia pulmalaulud, Minsk Svislatšiga, Hrodna
Nemani ja Brestiga, Vitebsk Dvina ja Chagalliga ausalt ning Mahiljou,
Polatsk Niasviži ja Miri lossidega, Pinsk Polesia ja Homel Sozhiga,
Belovežskaja puštša Braslavi järvede ja Narachiga) ning Valgevene
traditsioon ja Moldova (tsymbaly, duda, lira ja zhaleika, Kupalle,
kaliady ja viasnianki, Slutski vööd Lida ja Navahrudakiga, Chișinău,
Orheiul Vechi ausalt Saharna ja Tipovaga Dnisteri kaldal, Soroca
Dnisteriga, Bălți ja Ungheni Prutiga, Cahul ja Comrat Gagauusiaga
ausalt rahulikult, Cricova ja Mileștii Mici veinikelder ausalt,
Codrii mets Pădurea Domnească ja Țaul pargiga, doina cobza, nai,
fluier ja tarafiga, hora, sârba, călușari ja cimpoi). Sõja teemat on
käsitletud rahulikult ja inimlikult, poliitilise loosungita — laulud on
rahva ja maa kohta. Mängijas kõlab paiga, laulja või rahva enda laul
muusika ja inimhäälega või pealkirjas ausalt märgitud lähedane
vorm/kogumik (nt Pesniary „Belovežskaja puštša“ vene keeles ausalt
märgituna, Kupalinka tantsuversioon); ID-d on kontrollitud täpsetest
otsingutulemuste URL-idest ja helifaile lehele ei kopeerita. 6 uut
kaarti jäi kuulamislingiga (trembita-sopilka, polatsk-niasvizh-mir,
slutsk-vood-lida, soroca-dnister, cricova-moldova, codrii-mets), sest
kindlat inimhäälega laulu ei leitud — ID-sid ei mõeldud välja ja
AI-häälega variandid jäeti kõrvale. Uutes kaartides on õige vorm
„ebaõigluse kaitse“.

Laulumängijad üheksakümne teise laine järel:
**2734 manustatud mängijat** ja **434 mantrat
kuulamislingiga** (30 uuel kaardil on kontrollitud mängija,
6 uut kaarti jäi kuulamislingiga).

Üheksakümne kolmas laine lisas Venemaa rahvaste laulud ja paigad
(uues failis `data-39.js`): Moskva ja Kesk-Venemaa (Moskva jõgi,
Arbat ja Zamoskvorechye Okudžava Arbati lauluga, Kolomenskoye ja
Tsaritsyno, Peterburi Neeva ja Talvepalee ausalt, Peterhof
purskkaevudega, Tsarskoje Selo ja Pavlovsk, Veliki Novgorod Ilmeni
ja Volhoviga, Pihkva, Izborsk ja Petseri ausalt rahulikult, Tver
Volgal, Jaroslavl ja Kostroma, Suzdal ja Vladimir, Murom Oka ja Ilja
Murometsi bõliinaga, Tula samovari ja piparkookidega), Volga, Uural,
Siber ja Kaug-Ida (Kaasan Volga ja Kazankaga tatari lauluga,
Svijažsk ja Bolgar ausalt, Tšeboksarõ ja Joškar-Ola tšuvaši ja mari
lauluga, Vladivostok Jaapani merega, Jekaterinburg Isetiga, Ufa
Belaja ja baškiiri lauluga, Tobolsk Irtõšiga, Novosibirsk Obiga,
Barnaul Altai ja Katuniga, Krasnojarsk Jenisseiga, Irkutsk Angara ja
Baikaliga, Jakutsk Leena ja sahha lauluga) ning põhi, lõuna, pillid
ja rahvapühad (Murmansk Koola ja virmalistega, Arhangelsk
Põhja-Dvina ja pomoridega, Kiži Oneega ja Laadogaga ausalt,
Krasnodar Kubanil ja Rostov Donil kasakalauluga rahulikult, Astrahan
Volga delta ja lootosega, Derbent Kaspia merega ausalt, balalaika ja
domra, gusli ja bõliina, bajaan, garmon ja žaleika, tšastuški, vene
romanss, horovod ja hällilaul, maslenitsa, Ivan Kupala ja troitsa).
Rahva ja maa laulud on rahulikud, poliitilise loosungita. Mängijas
kõlab paiga, laulja või rahva enda laul muusika ja inimhäälega või
pealkirjas ausalt märgitud lähedane vorm/kogumik (nt „Podmoskovnõje
vetšera“ Kolomenskoye kaardil, Sadko varjaagi laul Novgorodi kaardil,
Zõkina „Tetšjot Volga“ Svijažski ja Astrahani kaartidel, soome
virmaliste laul Murmanski kaardil, Ivan Kupala kontserdikogumik
Jaroslavli/Kostroma ja maslenitsa kaartidel); kinnitamata hääl on
pealkirjas märgitud. ID-d on kontrollitud täpsetest otsingutulemuste
URL-idest ja helifaile lehele ei kopeerita. 5 uut kaarti jäi
kuulamislingiga (peterhof-purskkaevud, suzdal-vladimir, murom-oka,
ufa-belaja, tobolsk-irtys), sest kindlat inimhäälega laulu ei
leitud — ID-sid ei mõeldud välja ja AI-häälega variandid jäeti
kõrvale. Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Üheksakümne neljas laine lisas Ühendkuningriigi ja Iirimaa laulud ja
paigad (uues failis `data-40.js`): Inglismaa (London Thamesi,
Westminsteri ja Toweriga ausalt, Stonehenge ausalt iidsete kividena,
Bath ja Bristol, Cornwall Land's Endi ja Tintageliga ausalt
legendina, Doveri kaljud ja Brighton, York ja Durham ausalt, Lake
District Windermere'iga, Liverpool Merseyga, Nottingham Sherwoodi
ja Robin Hoodiga ausalt legendina, Stratford ja Cotswolds,
Canterbury ja Winchester ausalt, Lindisfarne, Bamburgh ja
Hadrianuse müür ausalt), Šotimaa ja Wales (Edinburgh Royal Mile'iga,
Glasgow Clyde'iga, Skye ja Hebriidid, Orkney ja Shetland, Loch Ness
ja Inverness ausalt rahulikult, Ben Nevis ja Glencoe ausalt
rahulikult, Loch Lomond ja Trossachs, torupill, ceilidh, waulking-
laulud ja puirt a beul, Cardiff ja Swansea, Snowdonia Yr Wyddfaga,
Conwy, Caernarfon ja Harlech ausalt, eisteddfod, telyn ja plygain)
ing Iirimaa (Dublin Liffeyga, Galway, Connemara ja Aran saared, Cork
Lee'ga, Limerick Shannoni ja Killarney järvedega, Kilkenny ja
Waterford, Glendalough ausalt iidse kohana, Newgrange ja Boyne ausalt
iidse kohana ning Tara legendina, Sligo Benbulbeni ja Donegaliga,
Belfast Lagani ja Derry Foyle'iga ausalt rahulikult, Giant's
Causeway ja Mourne mäed, Cliffs of Moher, Burren, Dingle ja Ring of
Kerry, uilleann pipes, bodhrán, sean-nós ja céilí). Mängijas kõlab
paiga, laulja või rahva enda laul muusika ja inimhäälega või
pealkirjas ausalt märgitud lähedane vorm/kogumik; kinnitamata hääl on
pealkirjas märgitud. ID-d on kontrollitud täpsetest otsingutulemuste
URL-idest ja helifaile lehele ei kopeerita. 6 uut kaarti jäi
kuulamislingiga (london-thames, stonehenge-salisbury, nottingham-sherwood, lindisfarne-hadrianuse-muur, loch-ness-inverness, ben-nevis-glencoe), sest kindlat inimhäälega laulu ei
leitud — ID-sid ei mõeldud välja ja AI-häälega variandid jäeti
kõrvale. Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Laulumängijad üheksakümne neljanda laine järel:
**2795 manustatud mängijat** ja **445 mantrat
kuulamislingiga** (30 uuel kaardil on kontrollitud mängija,
6 uut kaarti jäi kuulamislingiga).

Üheksakümne viies laine lisas Aafrika põhja ja lääne laulud ja
paigad (uues failis `data-41.js`): Põhja-Aafrika (Marrakech ja
Atlas, Fes ja Chefchaouen, Essaouira ja gnawa, Sahara, Merzouga ja
Erg Chebbi, Algiers kasbah ausalt ja chaabi, Oran ja raï, Ghardaïa
M'zab ja Hoggar tuareegid ausalt, Tunis, Sidi Bou Said ja malouf,
Carthage ja Kairouan ausalt iidsete kohtadena, Aswan ja Nuubia
laulud, Khartoum ja Omdurman ausalt rahulikult Niiluste ühinemise
juures, Chinguetti ja Mauritaania ausalt), Sahel (Dakar, mbalax ja
sabar trummid, Saint-Louis ja Casamance Senegali jõe ääres, Gorée
saar ausalt rahulikult orjuse mälestusega, Bamako ja Nigeri jõgi,
Djenné ja Timbuktu ausalt, Dogon ja Bandiagara ausalt, kora,
balafon, ngoni ja Wassoulou laulud, Ouagadougou, Bobo-Dioulasso ja
balafon, Niamey, Agadez ja tuareegi tende ausalt, N'Djamena, Chari
jõgi ja Ennedi ausalt rahulikult, Banjul, Gambia jõgi ja kora,
Conakry, Fouta Djallon ja balafon) ning Guinea rannik (Bissau,
Bijagose saared ja gumbe ausalt, Freetown ja Bunce saar ausalt
rahulikult, Monrovia ja Robertsport ausalt rahulikult, Abidjan
laguun ja zouglou, Korhogo senufo ja Man mäed ausalt, Accra ja
highlife, Kumasi, asante, adowa ja fontomfrom trummid ausalt, Cape
Coast ja Elmina ausalt rahulikult orjuse mälestusega, Volta järv ja
Kakumi mets, Lomé ja Kpalimé, Cotonou ja Ganvié, Ouidah, Abomey ja
vodun ausalt rahulikult traditsioonina). Mängijas kõlab paiga,
laulja või rahva enda laul muusika ja inimhäälega või pealkirjas
ausalt märgitud lähedane vorm/kogumik; ID-d on kontrollitud
täpsetest otsingutulemuste URL-idest ja helifaile lehele ei
kopeerita. Kõigil 36 uuel kaardil on kontrollitud mängija, uusi
kuulamislingiga kaarte ei lisandunud — AI-häälega variandid jäeti
kõrvale. Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Üheksakümne kuues laine lisas Aafrika kesk- ja idaosa laulud ja
paigad (uues failis `data-42.js`): Nigeeria, Kamerun ja
Kesk-Aafrika (Lagos laguun, Ibadan ja Abeokuta Olumo kaljuga,
Ile-Ife ja Osogbo Osuni püha mets ausalt traditsioonina, Benin City
ausalt ja Onitsha Nigeri ääres, Abuja ja Kano hausa lauludega
ausalt, Jos ja Plateau, afrobeat, juju, fuji ja apala ausalt,
yoruba dùndún, bàtá ja shekere, Douala Wouri ääres makossaga,
Yaoundé ja Bamenda bikutsi ja bend-skiniga, Buea ja Kameruni mägi
Limbe ja Kribi rannikuga, Bangui Ubangi ääres ausalt rahulikult ja
aka rahva laulud ausalt), Kongo, Gabon, Angola ja Etioopia
(Brazzaville ja Kinshasa Kongo jõe ääres rumbaga, Lubumbashi ja
Katanga ausalt rahulikult, Goma ja Kivu järv ausalt rahulikult,
rumba, soukous ja ndombolo ausalt, Libreville ja Ogooué jõgi
bwitiga ausalt rahulikult traditsioonina, Luanda semba ja
kizombaga ausalt, Huambo, Lubango ja Tundavala, Addis Abeba
tizitaga, Lalibela ja Gondar ausalt iidsete kohtadena, Axum ja
Harar ausalt iidsete kohtadena, Bahir Dar, Tana järv ja Sinine
Niilus masenqo ja krariga) ning Aafrika sarv ja ida (Asmara ja
Massawa Punase mere ääres ausalt rahulikult guaylaga, Mogadishu
ausalt rahulikult dhaanto ja buraanbur naiste lauludega ausalt,
Nairobi ja Mombasa India ookeani ääres, Kisumu ja Victoria järv
ohanglaga, Lamu ausalt taarabiga, Kampala, Jinja ja Niiluse
allikas ausalt kadongo kamuga, Fort Portal ja Rwenzori mäed
adungu ja akogoga, Kigali intore ja inangaga ausalt, Bujumbura
Tanganyika järve ääres ausalt rahulikult Burundi trummidega
ausalt, Dar es Salaam bongo flavaga ausalt rahulikult, Moshi ja
Kilimanjaro Arusha Meruga, Zanzibar Stone Town ausalt taarabiga
ausalt). Mängijas kõlab paiga, laulja või rahva enda laul muusika
ja inimhäälega või pealkirjas ausalt märgitud lähedane
vorm/kogumik; ID-d on kontrollitud täpsetest otsingutulemuste
URL-idest ja helifaile lehele ei kopeerita. yoruba-trummid,
goma-kivu, kampala-jinja, rwenzori-fort-portal ja kigali-intore
jäid kuulamislingiga, sest kindlat inimhäälega laulu ei leitud —
ID-sid ei mõeldud välja ja AI-häälega variandid jäeti kõrvale.
Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Üheksakümne kaheksas laine lisas Põhja-Ameerika ida ja Kanada
laulud ja paigad (uues failis `data-44.js`): USA ida (New York ja
Hudson ausalt, Boston ja Charlesi jõgi, Philadelphia ja Schuylkill,
Baltimore ja Chesapeake'i laht, Washington ja Potomac ausalt
rahulikult, Richmond ja Jamesi jõgi, Charleston ja Savannah ausalt
rahulikult, Atlanta ja Chattahoochee, Nashville, Cumberland ja
country ausalt, Memphis, Mississippi ja blues ausalt, New Orleans,
Mississippi ja jazz ausalt, Pittsburgh kolme jõe ääres), USA keskosa
ja Suured järved (Detroit ausalt rahulikult ja Motown, Chicago,
Michigani järv ja blues, Minneapolis ja Mississippi ülemjooks,
Duluth ja Superiori järv, St. Louis ja Mississippi, Kansas City ja
Missouri jõgi, Louisville, Ohio jõgi ja Kentucky bluegrass,
Cleveland ja Erie järv, Buffalo ja Niagara juga ausalt, Portland
Maine'is ja Casco laht, Bangor ja Penobscoti jõgi ausalt Penobscot
rahva kodujõena austusega, Burlington ja Champlaini järv) ning
Kanada (Toronto ja Ontario järv, Ottawa ja Ottawa jõgi ausalt
Algonquin rahva maana austusega, Montreal ja Saint Lawrence'i jõgi
Quebec chansoniga, Québeci linn ausalt, Halifax ja Atlandi
merelaulud Acadian traditsiooniga ausalt, St. John's ja Newfoundland
ausalt, Winnipeg, Red ja Assiniboine Métis jig'iga ausalt, Calgary,
Bow jõgi ja Banff ausalt, Vancouver, Fraser ja Vaikne ookean,
Whitehorse ja Yukoni jõgi ausalt Kwanlin Dün ja Ta'an Kwäch'än
rahvaste maana austusega, Iqaluit, Baffini saar ja Inuit katajjaq
ausalt rahulikult austusega, Niagara juga ausalt). Põlisrahvad on
nimetatud nende oma nimedega austusega. Mängijas kõlab paiga,
laulja või rahva enda laul muusika ja inimhäälega või pealkirjas
ausalt märgitud lähedane vorm/kogumik; ID-d on kontrollitud
täpsetest otsingutulemuste URL-idest ja helifaile lehele ei
kopeerita. cleveland-erie, buffalo-niagara, portland-maine,
winnipeg-red-assiniboine ja niagara-juga jäid kuulamislingiga, sest
kindlat inimhäälega laulu ei leitud — ID-sid ei mõeldud välja ja
AI-häälega variandid jäeti kõrvale.
Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Laulumängijad üheksakümne kaheksanda laine järel:
**2924 manustatud mängijat** ja **460 mantrat
kuulamislingiga** (senised 455 pluss 5 uut lingiga kaarti
üheksakümne kaheksandast lainest; 31 uuel kaardil on kontrollitud
mängija).

Üheksakümne üheksas laine lisas Põhja-Ameerika lääne ning Alaska
ja Hawaii laulud ja paigad (uues failis `data-45.js`): Vaikse
ookeani rannik ja California (Seattle ja Puget Sound ausalt,
Spokane jõgi ja juga ausalt, Portland ja Willamette jõgi,
San Francisco laht ausalt, Oakland ausalt rahulikult, Sacramento
jõgi ja delta ausalt, Los Angeles ausalt rahulikult, San Diego laht
ausalt, Santa Barbara rannik ausalt, Monterey laht ausalt,
Las Vegas ausalt rahulikult, Reno ja Truckee jõgi ausalt), edela
kõrb ja Kaljumäestik (Phoenix ja Salt River ausalt, Tucson ja
Santa Cruz jõgi ausalt, Flagstaff ja San Francisco Peaks ausalt
püha mäena, Grand Canyon ja Colorado jõgi ausalt, Monument Valley
ausalt Navajo/Diné maana austusega, Albuquerque ja Rio Grande
ausalt, Santa Fe ausalt, Denver ja South Platte jõgi, Boulder ja
Flatirons kaljud, Salt Lake City ja Suur Soolajärv ausalt, Moab ja
Arches punased kaared ausalt, Zion ja Bryce kanjonid ausalt) ning
põhjaosariigid, Alaska ja Hawaii (Boise jõgi ausalt, Billings ja
Yellowstone jõgi, Jackson ja Teton mäed ausalt, Rapid City ja
Black Hills ausalt Lakota maana austusega, Anchorage ja Cook Inlet
ausalt Dena'ina maana austusega, Fairbanks ja Tanana jõgi ausalt
virmalistega, Juneau ja Gastineau kanal ausalt Lingít maana
austusega, Nome ja Beringi meri ausalt Iñupiaq ja Yup'ik maana
austusega, Honolulu ausalt, Maui ja Haleakalā ausalt, Kaua'i ja
Waimea kanjon ausalt, Hawaii mele, hula kahiko, slack-key kitarr
ja ukulele ausalt traditsioonina). Põlisrahvad on nimetatud nende
oma nimedega austusega. Mängijas kõlab paiga, laulja või rahva
enda laul muusika ja inimhäälega või pealkirjas ausalt märgitud
lähedane vorm/kogumik; ID-d on kontrollitud täpsetest
otsingutulemuste URL-idest ja helifaile lehele ei kopeerita.
zion-bryce jäi kuulamislingiga, sest kindlat inimhäälega laulu ei
leitud — ID-sid ei mõeldud välja ja AI-häälega variandid jäeti
kõrvale.
Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Laulumängijad üheksakümne üheksanda laine järel:
**2959 manustatud mängijat** ja **461 mantrat
kuulamislingiga** (senised 460 pluss 1 uus lingiga kaart
üheksakümne üheksandast lainest; 35 uuel kaardil on kontrollitud
mängija).

Sajas laine lisas Mehhiko, Kesk-Ameerika ja Kariibi mere saarte
laulud ja paigad (uues failis `data-46.js`) — sada lainet on koos,
ilma liialduseta: kogumik kasvab edasi, kuni :maarja ütleb stopp.
Mehhiko (México linn ausalt, Xochimilco ausalt, Teotihuacan ausalt
iidse kohana, Puebla, Oaxaca ausalt Zapotec ja Mixtec maana,
Veracruz ja son jarocho, Mérida Yucatán ausalt Maya maana,
Chichén Itzá ja Uxmal ausalt iidsete Maya kohtadena, Guadalajara
ja mariachi ausalt, Morelia ja Purépecha pirekua ausalt, Pátzcuaro
järv ausalt, Monterrey ja norteño), Lõuna-Mehhiko ja Kesk-Ameerika
(San Cristóbal ja Chiapas ausalt, Palenque ausalt iidse Maya
kohana, Chiapas marimba, Antigua Guatemala ausalt, Atitláni järv
ausalt Tz'utujil ja Kaqchikel maana, Tikal ja Petén ausalt,
Livingston ja Garifuna rahvas ausalt, Dangriga ja Garifuna punta
ausalt, Copán ausalt iidse Maya kohana, León ja Granada
Nicaraguas, Limón ja Afro-Kariibi calypso ausalt, Panama ja
tamborito ausalt) ning Kariibi mere saared (Havana ausalt,
Santiago de Cuba ja son cubano, Kingston ja reggae ausalt
rahulikult, ska ja rocksteady, Port-au-Prince ja kompa ausalt
rahulikult, Santo Domingo ja merengue ausalt, Dominikaani bachata
ausalt, San Juan ja bomba/plena ausalt, Nassau ja junkanoo
ausalt, Port of Spain ja calypso/steelpan ausalt, Guadeloupe ja
gwoka ausalt, Willemstad ja tumba ausalt). Põlisrahvad ja rahvad
on nimetatud nende oma nimedega austusega. Mängijas kõlab paiga,
laulja või rahva enda laul muusika ja inimhäälega või pealkirjas
ausalt märgitud lähedane vorm/kogumik; ID-d on kontrollitud
täpsetest otsingutulemuste URL-idest ja helifaile lehele ei
kopeerita. xochimilco, teotihuacan, chichen-itza-uxmal, patzcuaro,
palenque, marimba-chiapas, tikal-peten ja copan-honduras jäid
kuulamislingiga, sest kindlat inimhäälega laulu ei leitud —
ID-sid ei mõeldud välja ja AI-häälega variandid jäeti kõrvale.
Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Laulumängijad sajanda laine järel:
**2987 manustatud mängijat** ja **469 mantrat
kuulamislingiga** (senised 461 pluss 8 uut lingiga kaarti
sajandast lainest; 28 uuel kaardil on kontrollitud
mängija).

Saja teine laine lisas Brasiilia ning Guyana, Suriname ja
Prantsuse Guajaana laulud ja paigad (uues failis `data-48.js`):
Brasiilia linnad (São Paulo ausalt, Rio de Janeiro ausalt,
Salvador Bahia ausalt Afro-Brasiilia austusega, Brasília ausalt,
Fortaleza, Belo Horizonte, Manaus Amazonas ausalt, Curitiba,
Recife ja frevo, Goiânia ja sertanejo ausalt, Belém ja carimbó
ausalt, Porto Alegre ja gaúcho ausalt), Brasiilia põhja- ja
kirdeosa ning paigad (São Luís ja bumba meu boi ausalt, Maceió,
Natal, Campo Grande, João Pessoa, Aracaju ja forró, Cuiabá ja
Pantanali värav ausalt, Florianópolis, Macapá ja Amazonas suue
ausalt, Foz do Iguaçu juga ausalt Guarani maana austusega,
Ouro Preto ausalt, Lençóis Maranhenses ausalt) ning traditsioonid
ja Guyana/Suriname (samba ausalt Afro-Brasiilia austusega, bossa
nova ausalt, forró ja baião ausalt, maracatu ja afoxé/ijexá ausalt
Afro-Brasiilia austusega, capoeira ja berimbau ausalt rahulikult
traditsioonina, congada ja jongo ausalt Afro-Brasiilia austusega,
Georgetown Guyana ausalt, Kaieteur juga ausalt Patamona maana
austusega, Rupununi savann ausalt Makushi ja Wapishana maana
austusega, Paramaribo Suriname ausalt, kaseko ja kawina ausalt
Afro-Suriname austusega, Cayenne Prantsuse Guajaana ausalt).
Põlisrahvad ja Afro-Brasiilia ning Afro-Suriname rahvas on
nimetatud nende oma nimedega austusega. Mängijas kõlab paiga,
laulja või rahva enda laul muusika ja inimhäälega või pealkirjas
ausalt märgitud lähedane vorm/kogumik; kinnitamata hääl on
pealkirjas ausalt märgitud; ID-d on kontrollitud täpsetest
otsingutulemuste URL-idest ja helifaile lehele ei kopeerita.
Kõigil 36 uuel kaardil on kontrollitud mängija, uusi
kuulamislingiga kaarte ei lisandunud.
Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Laulumängijad saja teise laine järel:
**3058 manustatud mängijat** ja **470 mantrat
kuulamislingiga** (senised 470, uusi lingiga kaarte ei
lisandunud; kõigil 36 uuel kaardil on kontrollitud mängija).

Saja kolmas laine lisas Okeaania laulud ja paigad — Austraalia,
Uus-Meremaa ja Vaikse ookeani saared (uues failis `data-49.js`):
Austraalia (Sydney ausalt Gadigal maana, Melbourne ausalt
Wurundjeri ja Boonwurrung maana, Brisbane ausalt Turrbal ja
Jagera maana, Perth ausalt Whadjuk Noongar maana, Adelaide
ausalt Kaurna maana, Hobart ausalt palawa maana, Canberra
ausalt Ngunnawal maana, Darwin ausalt Larrakia maana, Alice
Springs ausalt Arrernte maana, Uluru ausalt Anangu maana
rahulikult, Cairns ausalt Gimuy Walubarra Yidinji maana,
yidaki ausalt Yolŋu rahva pillina rahulikult traditsioonina),
Uus-Meremaa (Auckland ausalt Tāmaki Makaurau, Wellington ausalt
Te Whanganui-a-Tara, Christchurch ausalt Ōtautahi, Rotorua
ausalt Te Arawa maana, Hamilton ausalt Waikato-Tainui maana,
Dunedin ausalt Ōtepoti, Whanganui jõgi ausalt Te Awa Tupua,
Queenstown ja Wakatipu järv ausalt, waiata ausalt
traditsioonina, haka ausalt rahulikult traditsioonina,
kapa haka ausalt, taonga pūoro ausalt) ning Vaikse ookeani
saared (Suva Fiji ausalt iTaukei maana, Apia Samoa ausalt,
Nuku'alofa Tonga ausalt lakalakaga, Port Vila Vanuatu ausalt,
Honiara Saalomoni Saared ausalt, Port Moresby ausalt
Motu-Koitabu maana, Sepiki jõgi ausalt sing-singiga rahulikult,
Nouméa ausalt Kanak maana kanekaga, Papeete Tahiti ausalt
Mā'ohi maana himenega, Rarotonga Cooki saared ausalt, Tarawa
Kiribati ausalt, Hagåtña Guam ausalt Chamorro maana).
Põlisrahvad on nimetatud nende oma nimedega austusega, mitte
kostüümidena. Mängijas kõlab paiga, laulja või rahva enda laul
muusika ja inimhäälega või pealkirjas ausalt märgitud lähedane
vorm/kogumik; ID-d on kontrollitud täpsetest otsingutulemuste
URL-idest ja helifaile lehele ei kopeerita. cairns-gimuy jäi
kuulamislingiga, sest kindlat inimhäälega laulu ei leitud —
ID-sid ei mõeldud välja ja AI-häälega variandid jäeti kõrvale.
Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Saja neljas laine läks tagasi sanskriti sügavusse — Devi ja
jumalannade uued vormid ja palved (uues failis `data-50.js`):
Devi tekstid (Durga Saptashati madhyama charitra, Devi Mahatmyam
prathama charitra, Argala Stotrami teine salm, Keelaka teine osa,
Tantroktam Devi Suktam, Devi Atharvashirsha, Lalita Trishati
Kakara nimed, Lalita Sahasranamami teine osa, Saundarya Lahari
esimene salm, Annapurna Ashtakam, Meenakshi Pancharatnam, Andal
Thiruppavai teine salm), Krishna ja Mahabharata naised (Devaki,
Yashoda, Draupadi Govinda palve, Kunti Stuti, Gandhari, Jambavati,
Hidimba ausalt, Anasuya, Gargi, Maitreyi, Lopamudra, Savitri) ja
Ramayana naised (Sita Ashoka aias, Mandodari palve, Tara, Kaikeyi
ausalt rahulikult, Kausalya, Shurpanakha ausalt rahulikult,
Trijata, Sarama, Shabari, Anasuya, Urmila, Sita maa sülle
legendina). Olemasolevate kaartide kõrvale võetud teised vormid on
pealkirjas ausalt märgitud, duplikaate ei ole. Uutes kaartides on
õige vorm „ebaõigluse kaitse“.

Laulumängijad saja neljanda laine järel:
**3121 manustatud mängijat** ja **479 mantrat
kuulamislingiga** (senised 471 pluss 8 uut lingiga kaarti
saja neljandast lainest; 28 uuel kaardil on kontrollitud
mängija).

Saja kaheksas laine jätkas templite, pühade linnade ja
palverännakuteedega Indias sügavamalt (uues failis `data-54.js`):
Varanasi ja Ayodhya (Manikarnika ja Harishchandra ghat ausalt
rahulikult leina ja vabanemisena, Assi ja Dashashwamedh ghat,
Annapurna ja Kal Bhairav Kashis, Tulsi Manas, Durga Kund, Bharat
Mata, Akshayavat Prayagrajis, Hanuman Garhi ja Kanak Bhawan
Ayodhyas), Braj ja Rajasthan (Banke Bihari ja Prem Mandir
Vrindavanis, Govardhan parikrama, Barsana, Nandgaon, Gokul Raman
Reti, Bet Dwarka, Girnar, Palitana Shatrunjaya, Dilwara Mount
Abus ja Ranakpur džaini templitena ausalt, Nathdwara Shrinathji
kohakaardina) ning Haridwar ja Himaalaja (Eklingji, Karni Mata
Deshnokis ausalt rahulikult, Har Ki Pauri, Chandi Devi, Triveni
Ghat ja Neelkanth Mahadev Rishikeshis, Devprayag, Panch Prayag,
Panch Kedar, Tungnath, Char Dham yatra ja Ajmer Sharif ausalt
rahulikult qawwali traditsiooniga). Legendid on märgistatud
legendina; duplikaate ei ole. Uutes kaartides on õige vorm
„ebaõigluse kaitse“.

Laulumängijad saja kaheksanda laine järel:
**3251 manustatud mängijat** ja **494 mantrat
kuulamislingiga** (senised 491 pluss 3 uut lingiga kaarti
saja kaheksandast lainest — akshayavat-prayagraj,
devprayag-sangam ja panch-prayag; 33 uuel kaardil on
kontrollitud mängija).

Saja üheksas laine jätkas Lõuna-India templite, pühade linnade ja
traditsioonidega sügavamalt (uues failis `data-56.js`): Tamil Nadu
(Madurai Meenakshi tempel, Kanchipurami templid, Chidambaram
Nataraja, Thanjavur Brihadeeswarar, Srirangam Ranganatha,
Rameswaram Ramanathaswamy, Kanyakumari Bhagavathy, Suchindram
Thanumalayan, Tiruchendur, Palani, Swamimalai ja Thiruthani
Murugan), Murugani kuues maja ja Andhra ning Kerala algus
(Pazhamudircholai, Arupadai Veedu ülevaade, Tirumala
Venkateswara, Tirumala Brahmotsavam, Ahobilam Narasimha,
Simhachalam Varaha Narasimha, Srikalahasti Shiva, Girivalam
Arunachala ümber, Thirunallar Shani, Navagraha templite
ülevaade, Attukal Pongala, Chottanikkara Bhagavathy) ning Kerala
ja Karnataka (Parassinikadavu Muthappan ausalt rahulikult, Udupi
Krishna, Dharmasthala Manjunatha, Kukke Subramanya, Sringeri
Sharada, Horanadu Annapoorneshwari, Kateel Durga, Gokarna
Mahabaleshwar, Murudeshwar Shiva, Hampi Virupaksha, Mysore
Chamundeshwari, Shravanabelagola Gommateshwara džaini paigana
ausalt). Kohakaardid on olemasolevatest jumalusemantratest
ausalt eristatud, legend on märgistatud legendina ja algkiri on
tamili, telugu, malajalami või kannada kirjas; duplikaate ei
ole. Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Laulumängijad saja üheksanda laine järel:
**3278 manustatud mängijat** ja **503 mantrat
kuulamislingiga** (senised 494 pluss 9 uut lingiga kaarti
saja üheksandast lainest — thanjavur-brihadeeswarar,
srirangam-ranganatha, suchindram-thanumalayan, palani-murugan,
thiruthani-murugan, simhachalam-varaha-narasimha,
attukal-pongala, gokarna-mahabaleshwar ja murudeshwar-shiva;
27 uuel kaardil on kontrollitud mängija).

Saja kümnes laine jätkas Ida- ja Lääne-India templite, pühade linnade
ja traditsioonidega sügavamalt (uues failis `data-56.js`): Ida-India
(Kalighati ja Dakshineswari Kali templid Kolkata kandis, Tarapith,
Kamakhya Nilachali mäel ja Umananda saar Guwahatis, Puri
Jagannathi tempel ja Rath Yatra vankripidu, Konarki päikesetempel,
Lingaraj ning Mukteshwar ja Rajarani Bhubaneswaris, Ganga Sagar,
Shantiniketan ja baul-lauljad), Maharashtra ja Goa (Siddhivinayak
ja Mumbadevi Mumbais, Elephanta koopad ausalt vanade
koobastemplite na, Dagdusheth Ganapati Punes, Alandi
Dnyaneshwar, Dehu Tukaram, Pandharpur Vitthal, Tuljapur Tulja
Bhavani, Saptashrungi Vani, Nashik Panchavati, Ellora Kailasa
kaljutempel ausalt, Shanta Durga Goas) ning Gujarat (Akshardham
Gandhinagar ausalt uuema templina, Dwarka Gomti ghat, Somnath
Triveni, Ambaji Gabbar, Pavagadh Mahakali, Dakor Ranchhodrai,
Modhera päikesetempel, Rani ki Vav astmikkaev Patanis, Lothal ja
Dholavira ausalt vanade linnadena, Vadodara, Junagadh Girnari
jalamil). Kohakaardid on olemasolevatest jumalusemantratest
ausalt eristatud, legend on märgistatud legendina ja algkiri on
bengali, odia, assami, marathi, konkani või gujarati kirjas
devanaagari hääldusabiga; duplikaate ei ole. Uutes kaartides on
õige vorm „ebaõigluse kaitse“.

Laulumängijad saja kümnenda laine järel:
**3311 manustatud mängijat** ja **506 mantrat
kuulamislingiga** (senised 503 pluss 3 uut lingiga kaarti
saja kümnendast lainest — lingaraj-bhubaneswar,
mukteshwar-rajarani-bhubaneswar ja ganga-sagar;
33 uuel kaardil on kontrollitud mängija).

Saja üheteistkümnes laine jätkas festivalide ja pühadega aastaringis
sügavamalt (uues failis `data-57.js`): talv ja kevad (Lohri
Punjabi talvetuli, Magh Bihu ehk Bhogali Assami saagipidu
ausalt eristatuna üldisest Bihu kaardist, Uttarayan Gujarati
tuulelohede püha, Holika Dahan ausalt rahulikult Prahlada
looga legendina, Rang Panchami, Chaitra Navratri kevadine
üheksa ööd eristatuna sügisesest Navratri kaardist), kevad ja
suvi (Mahavir Jayanti džainide püha, Buddha Purnima, Akshaya
Tritiya, Ganga Dussehra, Nirjala Ekadashi paast traditsiooni
kirjeldusena ilma soovituseta, Vat Purnima naiste viigipuu
püha Savitri looga legendina), suvi ja sügis (Nag Panchami
madude püha, Pitru Paksha esivanemate kaks nädalat ausalt
rahulikult, Mahalaya Devi saabumise hommik, Sharad Purnima),
sügis ja Diwali aeg (Naraka Chaturdashi ausalt eristatuna
Diwali Lakshmi kaardist, Govardhan Puja, Bhai Dooj, Kartik
Purnima, Dev Deepavali Varanasis), talv (Vaikuntha Ekadashi
taevavärava päev eristatuna ekadashi üldkaardist, Dhanurmas
koidueelsed laulud kogu kuu tavana, Thiruvathirai), Lõuna-India
pühad (Panguni Uthiram jumalate pulmad, Meenakshi Kalyanam
Madurais), suured kogunemised (Kumbh Mela, Magh Mela
Prayagrajis, Pushkar Mela ja Sonepur Mela ausalt rahulikult)
ning Ida-India rahva- ja aadivasi pühad rahvaste oma nimedega
(Raja Parba Odisha naiste ja maa püha, Nuakhai uue riisi püha,
Karma Parab, Sarhul, Sohrai, Tusu Parab). Legend on
märgistatud legendina, algkiri on devanaagari või piirkondlikus
kirjas hääldusabiga; duplikaate ei ole. Uutes kaartides on
õige vorm „ebaõigluse kaitse“.

Laulumängijad saja üheteistkümnenda laine järel:
**3344 manustatud mängijat** ja **509 mantrat
kuulamislingiga** (senised 506 pluss 3 uut lingiga kaarti
saja üheteistkümnendast lainest — nag-panchami,
sharad-purnima ja naraka-chaturdashi;
33 uuel kaardil on kontrollitud mängija).

Saja kaheteistkümnes laine jätkas looduse, jõgede, mägede, metsade ja
järvedega sügavamalt (uues failis `data-58.js`): jõed (Sutlej, Beas
ehk Vipasha, Ravi ehk Iravati, Chenab ehk Chandrabhaga, Jhelum ehk
Vitasta, Mahanadi, Subarnarekha, Mandovi ja Zuari Goas), pühad mäed
(Amarnathi koobas ausalt rahulikult jäälingami loodusnähtusega,
Trikuta mägi Vaishno Devi kohana eristatuna olemasolevatest Vaishno
kaartidest, Ida-Ghatid), mäed ja orud (Annamalai, Kardemoni mäed,
Araku org, Lambasingi, Chikmagalur, Coorg ehk Kodagu Talacauveryga,
Wayanad, Munnar, Thekkady ja Periyar), metsad (Sundarbans Bonbibi
traditsiooniga, Gir Aasia lõvidega ausalt rahulikult, Ranthambore,
Bandhavgarh ja Kanha, Pench ja Tadoba, Jim Corbett, Dudhwa ja
Namdapha) ning järved (Loktak ja Keibul Lamjao sangai hirvega ausalt,
Pulicat, Vembanad, Dal ja Wular ausalt rahulikult, Nainital, Pichola
Udaipuris, Pushkar järv eristatuna teistest Pushkari kaartidest).
Legend on märgistatud legendina, algkiri ausalt piirkondlikus kirjas
hääldusabiga, rahvad oma nimedega; duplikaate ei ole. Uutes kaartides
on õige vorm „ebaõigluse kaitse“.

Laulumängijad saja kaheteistkümnenda laine järel:
**3367 manustatud mängijat** ja **522 mantrat
kuulamislingiga** (senised 509 pluss 13 uut lingiga kaarti
saja kaheteistkümnendast lainest — sutlej-jogi, beas-jogi, jhelum-jogi, mahanadi-jogi, mandovi-jogi, zuari-jogi, amarnath-koobas, chikmagalur, wayanad, munnar, thekkady-periyar, ranthambore, pulicat-jarv;
23 uuel kaardil on kontrollitud mängija).


Saja kolmeteistkümnes laine jätkas naiste, emade, tüdrukute ja
naisenergiaga traditsioonis sügavamalt (uues failis `data-59.js`):
Shakti jõud (Adi Shakti algema eristatuna olemasolevast Kundalini
kaardist, Ichcha, Jnana ja Kriya Shakti), emajumalannad ja yoginid
(Ashta Matrika kaheksa emajumalannat nimekirjade erinevusega ausalt,
Chausath Yogini 64 yogini ringtemplid Hirapuris, Bhedaghatis ja
Ranipur-Jharialis, Dakini taeva tantsija hindu ja budistliku
tähendusega eristatuna), keskuste jumalannad (Shakini, Hakini
eristatuna mudra kaardist, Kakini, Rakini, Lakini; Lalita Sahasranama
süsteemi erinevad kohad ausalt märgitud), Veeda naislaulikud ja
targad naised (Arundhati oma tee täht, Sulabha vaidlus Janakaga,
Romasha, Ghosha, Apala, Vishvavara, Yami — hümnid traditsioonis
neile omistatud ausalt märgitud; Gargi, Maitreyi, Lopamudra ja
Anasuya olid juba olemas), taevatantsijad (Urvashi, Menaka
Shakuntala emana naist süüdistamata, Rambha, Tilottama) ja seitsme
targa naised ülevaatena, Mahabharata naised (Madri, Satyavati
Matsyagandha, Shikhandi ausalt väärikalt, Ulupi, Chitrangada
Ulupist eristatuna), Krishna naised ja sakhid (Kalindi, Mitravinda,
Nagnajiti ehk Satya Satyabhamast eristatuna, Bhadra, Lakshmana
mitte Rama vennana, Ashta Sakhi Radha kaheksa sõbrannat) ning
Lalla Ded ehk Lal Ded, Kašmiiri naisluuletaja ja müstik, algkiri
kašmiiri keeles ausalt. Legend on märgistatud legendina, naised on
keskel väärikalt; duplikaate ei ole. Uutes kaartides on õige vorm
„ebaõigluse kaitse“.

Laulumängijad saja kolmeteistkümnenda laine järel:
**3397 manustatud mängijat** ja **528 mantrat
kuulamislingiga** (senised 522 pluss 6 uut lingiga kaarti
saja kolmeteistkümnendast lainest — ashta-matrika-ulevaade,
chausath-yogini-templid, sulabha-janaka, vishvavara-atreya,
yami-vaivasvati, lalla-ded-kashmir;
30 uuel kaardil on kontrollitud mängija).

Saja neljateistkümnes laine jätkas eluolukordade ja igapäevaeluga
sügavamalt (uues failis `data-60.js`): kodu ja pere (uue kodu lävi
Vastu Devaga eristatuna olemasolevatest Vastu ja kodu kaitse
kaartidest, ukse avamine ja võtme keeramine, lambi süütamine kodus
Shubham Karoti salmiga, vee toomine koju, toidu valmistamine
Annadaga, külalise vastuvõtt Atithi Devo Bhava, lapse hommik
Balakrishnaga, lapse uni ja hällilaul Krishnam Vande salmiga, ema
laul lapsele, isa õnnistus Pita Dharmah salmiga, vanaema lugu
Narayanam Namaskritya algusega, õe ja venna side Subhadra ja
Krishnaga), teekond, loodus, hommik ja õhtu (teekonna algus
Pushaniga, sõidul rahulikult Bhadram Karnebhih salmiga, laevasõit
ja mere äär Varuna Gayatriga, mägitee Parvatiga, metsatee Vana
Durgaga, vihmas kõndimine Meghaga, tuules seismine Vayu
Gayatriga, lumevaikus Shambhuga, koidu vaatamine Ushasega,
päikeseloojang Bhaskaraga, kuu tõus Chandra Gayatriga, tähtede
vaatamine ja öövaikus nakshatraga) ning töö, raha ja küllus,
ebaõigluse kaitse, lein ja uus algus (töö ja käte töö
Vishvakarmaga, kirjutamine Ganesha kirjutajana, lugemine ja
õppimine Saraswati raamatuga, eksami rahulikkus ausalt ilma
lubaduseta, raha vastuvõtmine tänuga Lakshmi ja Kuberaga, raha
andmine ja jagamine dana vaimus, võla vabanemine Rinavimochana
traditsiooni keeles ilma lubaduseta, ebaõigluse vastu sõna
Kaliga, tõe rääkimine Satyam Vada salmiga, kohtu ja ameti ees
rahulikkus Dharmaga ausalt ilma lubaduseta, leina öö ja lahkunu
mälestamine esivanemate nimega, uue alguse hommik ja vana
vabastamine Suryaga). Olemasolevatest lähedastest kaartidest on
uued ausalt eristatud; duplikaate ei ole. Uutes kaartides on õige
vorm „ebaõigluse kaitse“.

Laulumängijad saja neljateistkümnenda laine järel:
**3423 manustatud mängijat** ja **538 mantrat
kuulamislingiga** (senised 528 pluss 10 uut lingiga kaarti
saja neljateistkümnendast lainest — uue-kodu-lavi-vastu-deva,
ukse-avamine-dvara-devata, lapse-hommik-balakrishna,
vanaema-lugu-katha-narayanam, oe-venna-side-subhadra-krishna,
laevareis-varuna-gayatri, kuu-tous-chandra-gayatri,
vola-vabanemine-rinavimochana, toe-rakimine-satyam-vada,
kohtu-ameti-ees-dharma-rahulikkus;
26 uuel kaardil on kontrollitud mängija).

Saja viieteistkümnes laine jätkas hingamise, vaikuse ja sisemise
teega sügavamalt (uues failis `data-61.js`): hingamine ja lukud
(anuloma viloma eristatuna nadi shodhanast, sheetkari, surya ja
chandra bhedana, ida, pingala ja sushumna, antara, bahya ja kevala
kumbhaka ausalt ilma sundimiseta, mula, uddiyana, jalandhara ja
maha bandha ausalt ainult kogenud õpetaja juures), sisemine tee
(pratyahara, dharana, dhyana eristatuna jumaluste dhyana
kaartidest, samadhi, antar mouna ausalt hilisema harjutusena,
mauna, viveka, mumukshutva, shat sampat kuue varandusega —
shama, dama, uparati, titiksha, shraddha, samadhana — ning
titiksha eristatuna kshanti kaardist, shraddha Rigveda salmiga ja
samadhana) ning Vedanta ja olekud (atma vichara, neti neti,
sarvam khalvidam brahma, ekam sat, satyam jnanam anantam, sat
chit ananda ausalt hilisema valemina, turiya, jagrat, svapna,
sushupti, avastha traya Mandukya järgi ja chit). Olemasolevatest
lähedastest kaartidest on uued ausalt eristatud; duplikaate ei ole.
Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Laulumängijad saja viieteistkümnenda laine järel:
**3455 manustatud mängijat** ja **542 mantrat
kuulamislingiga** (senised 538 pluss 4 uut lingiga kaarti
saja viieteistkümnendast lainest — kevala-kumbhaka, maha-bandha,
pratyahara-meeled-sisse, antar-mouna-sisemine-vaikus;
32 uuel kaardil on kontrollitud mängija).

Saja kuueteistkümnes laine jätkas Veda hümnide ja upanishadide
salmidega sügavamalt (uues failis `data-62.js`): Rigveda jumalused
(Mitra ja Varuna paarina, Daksha Adityana, Aditi emana, Diti ausalt,
Kashyapa, Marutid, Vayu hümn, Apas veed, Sarama ja Panid,
Vishvamitra ja jõed, Aksha Sukta täringulaul ausalt, Manduka Sukta
konnad), Atharvaveda hümnid ja nägijad (Aranyani metsa hääl,
Prithivi Sukta, Skambha, Ucchishta, Vratya, Brahmachari, Yama
ausalt, Shraddha Sukta, Vasishtha, Bharadvaja, Atri ja Gritsamada
hümnid) ning nägijad ja upanishadid (Vamadeva, Kanva, Angiras ja
Bhrigu hümnid, Kaushitaki ja Maitri upanishad, Taittiriya
Anandavalli, Chandogya Shandilya-vidya, Brihadaranyaka
Madhu-vidya, Katha Nachiketa tuli, Mundaka kaks lindu, Kena yaksha
lugu). Olemasolevatest lähedastest kaartidest on uued ausalt
eristatud; duplikaate ei ole. Uutes kaartides on õige vorm
„ebaõigluse kaitse“.

Laulumängijad saja kuueteistkümnenda laine järel:
**3465 manustatud mängijat** ja **568 mantrat
kuulamislingiga** (senised 542 pluss 26 uut lingiga kaarti
saja kuueteistkümnendast lainest; 10 uuel kaardil on kontrollitud
mängija — kindlat inimhäälega laulu ei leitud ülejäänutele,
AI-hääled jäeti kõrvale).

Saja seitsmeteistkümnes laine lisas Bhagavad Gita, Ramayana ja
Mahabharata salme sügavamalt (uues failis `data-63.js`): Gita
karma yoga ja nishkama karma, sthitaprajna, loka sangraha,
jnana yoga, dhyana yoga, bhakti yoga, vishvarupa ausalt, kala,
kshetra-kshetrajna, guna traya, purushottama ja daivasura
sampad ausalt koos shraddha traya'ga; Ramayana seitse kandat
(Bala, Ayodhya, Aranya, Kishkindha, Sundara, Yuddha ja Uttara
ausalt Sita looga väärikalt); Mahabharata parvad Adist
Svargarohanani (Sabha Draupadi ebaõiglus ausalt väärikalt,
Udyoga rahukatsed, Sauptika ja Mausala ausalt rahulikult,
Stri lein väärikalt, Shanti rahu, Anushasana dana ja ahimsa,
Ashvamedhika koos Ashramavasikaga, Mahaprasthanika ja
Svargarohana legendina) ning Harivamsha. Duplikaate ei ole,
olemasolevatest lähedastest kaartidest on uued ausalt eristatud.
Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Laulumängijad saja seitsmeteistkümnenda laine järel:
**3489 manustatud mängijat** ja **580 mantrat
kuulamislingiga** (senised 568 pluss 12 uut lingiga kaarti
saja seitsmeteistkümnendast lainest; 24 uuel kaardil on
kontrollitud mängija — kindlat inimhäälega laulu ei leitud
ülejäänutele, AI-hääled jäeti kõrvale).

Saja kaheksateistkümnes laine lisas puranasid ja upapuranasid
sügavamalt (uues failis `data-64.js`): Mahapurana lood
(Brahma Gautami Ganga, Padma Tulsi/Vrinda ausalt, Vishnu Dhruva,
Shiva Arunachala, Bhagavata Gajendra, Narada Rukmangada ja
Ekadashi, Markandeya Madalasa hällilaul, Agni deepa dana,
Bhavishya Samba ja Surya ausalt, Brahmavaivarta Prakriti Devi,
Linga Pashupata yoga, Varaha Nachiketa, Skanda Kashi Khanda,
Vamana Bali dana, Kurma Ishvara Gita, Matsya manvantara,
Garuda Preta Khanda ausalt rahulikult, Brahmanda Lalita
Mahatmya), upapuranad (Sanatkumara, Narasimha, Brihannaradiya,
Shiva Rahasya, Durvasa ausalt, Kapila, Varuna, Kalika Kamakhya,
Maheshvara, Samba Surya, Saura, Parashara) ning teised puranad
(Devi Bhagavata Himalaya Devi, Kalki ausalt tulevikuloona,
Mudgala, Ganesha Krida Khanda, Vishnudharmottara, Brihaddharma).
Üldülevaate kaartidest on uued lood ausalt eristatud, legend ja
tekst on eristatud, duplikaate ei ole. Uutes kaartides on õige
vorm „ebaõigluse kaitse“.

Laulumängijad saja kaheksateistkümnenda laine järel:
**3517 manustatud mängijat** ja **588 mantrat
kuulamislingiga** (senised 580 pluss 8 uut lingiga kaarti
saja kaheksateistkümnendast lainest — padma-purana-tulsi-vrinda-ausalt,
varaha-purana-nachiketa, vamana-purana-bali-dana,
garuda-purana-preta-khanda-ausalt, sanatkumara-upapurana,
durvasa-upapurana-ausalt, kapila-upapurana ja varuna-upapurana;
28 uuel kaardil on kontrollitud mängija — kindlat inimhäälega
laulu ei leitud ülejäänutele, AI-hääled jäeti kõrvale).

Saja üheksateistkümnes laine lisas tantrad, agama ja Sri Vidya
sügavamalt ausalt (uues failis `data-65.js`): Tantra ja Agama
ülevaated ausalt, Shaiva Siddhanta, Kashmiri shaivism ja Trika,
Spanda, Pratyabhijna, Kaula ausalt rahulikult, Krama, Kularnava,
Mahanirvana, Rudrayamala, Brahmayamala, Todala ja Meru tantrad,
Lakshmi Tantra, Pancharatra samhitad (Ahirbudhnya, Jayakhya,
Paushkara, Sattvata, Parameshvara, Narada Pancharatra), Gopala
Tapani, Krishna Upanishad ausalt, Tripura Tapani, Tripura, Devi,
Kali ausalt, Tara, Sarasvati Rahasya, Saubhagya Lakshmi ja
Bhavana upanishadid, Sri Chakra Navavarana ja osad (Bhupura,
Bindu), Bala Tripurasundari lugu, Rajarajeshvari ja Tripura
Bhairavi Sri Vidyas. Salajasi initsiatsiooni detaile ei ole välja
mõeldud ega õpetatud; kaartides on ausalt kirjas, et osa
õpetusest antakse õpetajalt. Uutes kaartides on õige vorm
„ebaõigluse kaitse“.

Laulumängijad saja üheksateistkümnenda laine järel:
**3540 manustatud mängijat** ja **601 mantrat
kuulamislingiga** (senised 588 pluss 13 uut lingiga kaarti
saja üheksateistkümnendast lainest — spanda-karika, pratyabhijna,
kaula-traditsioon-ausalt, krama-traditsioon, kularnava-tantra,
mahanirvana-tantra, rudrayamala-tantra, brahmayamala-tantra,
todala-tantra, jayakhya-samhita, paushkara-samhita,
sattvata-samhita ja parameshvara-samhita; 23 uuel kaardil on
kontrollitud mängija — kindlat inimhäälega laulu ei leitud
ülejäänutele, AI-hääled jäeti kõrvale).

Saja kahekümnes laine lisas budistlikud mantrad ja dharanid
sügavamalt (uues failis `data-66.js`): dharani ülevaade,
Ushnisha Vijaya, Mahapratisara, Maha Mayuri, Maha
Sahasrapramardani, Maha Sitavati ja Maha Mantranusarini
dharanid, Pancharaksha viis kaitset, Vajravarahi, Guhyasamaja
(Mongoolia kaardist eristatuna), Mahakala budistliku kaitsjana
(Shiva Mahakala ja Bernagcheni kaartidest eristatuna) ja Dorje
Shugden ausalt neutraalselt, vaidlused ausalt kirjas ja poolt
võtmata; budistlik Hayagriva (Vishnu Hayagriva kaartidest
eristatuna), Amitayus, Bhaisajyaguru sinine valgus nimetusena
traditsioonis ilma lubadusteta, Samantabhadra, Akshobhya,
Ratnasambhava, Amoghasiddhi ja Vairocana ning Avatamsaka,
Gandavyuha Sudhana teekonnaga, Lankavatara ja Vimalakirti
suutrad; Surangama suutra ausalt päritoluvaidlusega,
Nilakantha dharani, Karandavyuha ja Sukhavativyuha suutrad,
Bhadracari Samantabhadra tõotus, seitsme osa palve, kolm
varjupaika, neli mõõdamatut, Metta suutra, Anapanasati
hingamine, Satipatthana neli alust ja kuus paramitat.
Olemasolevatest kaartidest on uued ausalt eristatud; salajasi
initsiatsiooni detaile ei õpetata. Uutes kaartides on õige vorm
„ebaõigluse kaitse“.

Laulumängijad saja kahekümnenda laine järel:
**3568 manustatud mängijat** ja **609 mantrat
kuulamislingiga** (senised 601 pluss 8 uut lingiga kaarti
saja kahekümnendast lainest — maha-sahasrapramardani-dharani,
maha-sitavati-dharani, maha-mantranusarini-dharani,
pancharaksha-viis-kaitset, amitayus-pika-elu-buddha,
samantabhadra-budistlik, lankavatara-suutra ja
vimalakirti-suutra; 28 uuel kaardil on kontrollitud mängija —
kindlat inimhäälega laulu ei leitud ülejäänutele, AI-hääled
jäeti kõrvale).

Saja kahekümne esimene laine lisas džainismi, sikhismi ja
zoroastrismi sügavamalt ausalt (uues failis `data-67.js`):
džainismist Logassa ehk Chauvisattho, viis tõotust igaüks oma
kaardina (ahimsa, satya, asteya, brahmacharya, aparigraha),
anekantavada ja syadvada mitme vaate õpetus, jiva ja ajiva,
samvara ja nirjara, samayika ja pratikramana, Paryushana püha
ja Das Lakshan Dharma kümme voorust (Navkar, viis
Parameshthi rida ja kõik 24 tirthankarat olid juba olemas);
sikhismist gurud Angadist Gobind Singhini igaüks oma kaardina
(Guru Nanak, Mool Mantar, Japji, Anand ja Sukhmani Sahib olid
juba olemas), Guru Granth Sahib igavese guruna, Khalsa ja
Panj Pyare ning langar ja seva; zoroastrismist Ahura Mazda ja
asha, kuus Amesha Spentat ning Vohu Manah, Asha Vahishta,
Spenta Armaiti, Haurvatat ja Ameretat oma kaartidena, Anahita
ja Aban Yasht, Mithra ja Mehr Yasht, Sraosha, fravashid,
Ahunavar ja Ashem Vohu palved ning Zarathustra Gathad
(Nowruz oli juba olemas). Algkiri on devanagari, gurmukhi või
avesta kirjas; märtrilood ja paastumine on kirjutatud
rahulikult traditsioonina, ajalugu ja legend ausalt
eristatuna. Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Laulumängijad saja kahekümne esimese laine järel:
**3583 manustatud mängijat** ja **630 mantrat
kuulamislingiga** (senised 609 pluss 21 uut lingiga kaarti
saja kahekümne esimesest lainest — logassa-chauvisattho,
jain-ahimsa-vrata, jain-satya-vrata, jain-asteya-vrata,
jain-brahmacharya-vrata, jain-aparigraha-vrata,
anekantavada-syadvada, jiva-ajiva-jain, samvara-nirjara-jain,
guru-hargobind, guru-har-rai, khalsa-panj-pyare, langar-seva,
vohu-manah, asha-vahishta, spenta-armaiti,
haurvatat-ameretat, anahita-aban-yasht, mithra-mehr-yasht,
sraosha-yasht ja fravashi; 15 uuel kaardil on kontrollitud
mängija — kindlat inimhäälega laulu ei leitud ülejäänutele,
AI-hääled jäeti kõrvale).

Saja kahekümne teine laine lisas sufi, bahai ja teised maailma
palvetraditsioonid ausalt (uues failis `data-68.js`): sufismist
dhikri ülevaate, Allah Hu, La ilaha illallah, Subhanallah ja
Alhamdulillah, Astaghfirullah, Hasbunallah ning nimed Ya Latif,
Ya Rahman ja Ya Rahim, Ya Salam, Ya Nur, Ya Hayyu Ya Qayyum ja
Ya Wadud; õpetajad Rabia al-Adawiyya, Hafiz, Ibn Arabi,
al-Ghazali ja Abdul Qadir Gilani, ordud Chishti, Naqshbandi ja
Mevlevi sema ning Bektashi ja Alevi semah (qawwali, Rumi Konya
sema ja Ajmer Sharif olid juba olemas, duplikaate ei tehtud);
bahai usust Bahaullah, Peidetud sõnad ja Allah-u-Abha; teistest
traditsioonidest jeziidid, mandaealased, rastafari, Candomblé,
Umbanda, Santería ehk Regla de Ocha, Vodou, Wicca ja
druidism ning Balti omad: leedu Romuva, läti Dievturība ja
eesti maausk hiiemetsa, allika ja ohvrikiviga. Traditsioonid on
kirjutatud rahulikult rahvaste oma nimedega, ajalugu ja legend
ausalt eristatuna, poliitiliste loosungiteta. Uutes kaartides
on õige vorm „ebaõigluse kaitse“.

Laulumängijad saja kahekümne teise laine järel:
**3609 manustatud mängijat** ja **640 mantrat
kuulamislingiga** (senised 630 pluss 10 uut lingiga kaarti
saja kahekümne teisest lainest — astaghfirullah, hasbunallah,
ya-latif, ya-rahman-ya-rahim, ya-salam, ya-nur, ya-wadud,
rabia-al-adawiyya, al-ghazali ja mandaean-ausalt; 26 uuel
kaardil on kontrollitud mängija — kindlat inimhäälega laulu
ei leitud ülejäänutele, AI-hääled jäeti kõrvale).

Saja kahekümne kolmas laine lisas kristlikud, juudi ja islami
palved ning laulud ausalt sügavamalt (uues failis `data-69.js`):
kristlusest Jeesuse palve, Kyrie eleison, Gloria, Sanctus,
Agnus Dei, Te Deum, Magnificat, Ave Maria, Salve Regina,
Veni Creator Spiritus, Stabat Mater ja Taizé Ubi caritas;
juudi traditsioonist Shema Yisrael, Amidah, Kaddish, Aleinu,
Adon Olam, Modeh Ani, Mah Tovu, Hallel, shabbat-laulud,
Havdalah, Kol Nidre ja niguni ülevaade; islamist Al-Fatiha,
Ayat al-Kursi, Al-Ikhlas, Al-Falaq, An-Nas, Ya-Sin,
Ar-Rahman, Al-Mulk, salawat, nasheedi ülevaade, adhan ja dua
ülevaade (dhikri fraasid olid juba saja kahekümne teises
laines olemas, duplikaate ei tehtud). Algkiri on vastavalt
ladina, kreeka, heebrea või araabia kirjas; traditsioonid on
kirjutatud rahulikult ja ausalt, ajalugu ja legend eristatuna,
poliitiliste loosungiteta. Uutes kaartides on õige vorm
„ebaõigluse kaitse“.

Laulumängijad saja kahekümne kolmanda laine järel:
**3643 manustatud mängijat** ja **642 mantrat
kuulamislingiga** (senised 640 pluss 2 uut lingiga kaarti
saja kahekümne kolmandast lainest — amidah ja hallel;
34 uuel kaardil on kontrollitud mängija — kindlat
inimhäälega laulu ei leitud ülejäänutele, AI-hääled jäeti
kõrvale; Koraani kaartidel kõlab ausalt märgitud
recitatsioon).



Saja kahekümne neljas laine lisas India piirkonnad sügavamalt,
mida veel ei olnud (uues failis `data-70.js`): Kashmirist
Sharada Peeth, Himachalist Bijli Mahadev Kullus, Uttarakhandist
Jageshwar, Haryanast Kurukshetra Brahma Sarovar, Punjabist
Anandpur Sahib, Delhist Lootose tempel, Uttar Pradeshist
Ayodhya Saryu aarti, Biharist Mithila Janaki Mandir,
Jharkhandist Maluti templid, Lääne-Bengalist Belur Math,
Odishast Dhauli Shanti Stupa, Chhattisgarhist Danteshwari
Dantewadas, Madhya Pradeshist Sanchi stuupa, Rajasthanist
Salasar Balaji, Gujaratist Ranni Kutch, Maharashtrast Shani
Shingnapur, Goast Mangueshi tempel, Karnatakast Badami koopad,
Keralast Sabarimala Ayyappa, Tamil Nadust Kapaleeshwarar
Mylapore'is, Andhra Pradeshist Lepakshi Veerabhadra,
Telanganast Yadadri Lakshmi Narasimha, Assamist Barpeta satra,
Sikkimist Samdruptse, Arunachalist Dongi org, Nagalandist
Khonoma ja naga morung, Manipurist Govindajee tempel,
Mizoramist cheraw bambustants, Tripurast Unakoti,
Meghalayast Mawphlangi püha mets ja elavad juuresillad,
Andamanist Cellular Jail ausalt rahulikult, Lakshadweepist
Kavaratti, Ladakhist Shanti Stupa Lehis ja Jammust Raghunath
tempel. Kohalikud jumalannad ja jumalad, templid, jõed, mäed,
pühad ja rahvalaulud on kirjutatud rahvaste oma nimedega,
ajalugu ja legend ausalt eristatuna; olemasolevate
piirkonnakaartidega duplikaate ei tehtud. Uutes kaartides on
õige vorm „ebaõigluse kaitse“.

Saja kahekümne viies laine lisas Nepali, Bhutani, Tiibeti ja
Himaalaja sügavamalt, mida veel ei olnud (uues failis `data-71.js`):
Nepalist Mustang ja Lo Manthang, Manangi org, Dolpo ja Shey
Phoksundo järv, Rara järv Mugus, Tilicho järv, Khaptad,
Panch Pokhari, Dudh Kunda Solus, Api mägi Darchulas, Makalu,
Dhaulagiri ja Manaslu; Bhutanist Tamshing Lhakhang Bumthangis,
Wangdue Phodrang Dzong, Trashigang Dzong, Mongari, Zhemgangi,
Dagana, Tsirangi, Samtse ja Chhukha orud, Gasa Dzong, Laya küla
ja Lunana org; Tiibetist ja Himaalajast Norbulingka Lhasas,
Namtso ja Yamdroki järved, Gyantse Kumbum, Shigatse linn,
Rongbuki klooster, Tingri org, Tsurphu, Mindrollingi ja
Palpungi kloostrid ning Cho Oyu ja Shishapangma mäed.
Rahvad on kirjutatud oma nimedega, ajalugu ja legend ausalt
eristatuna; olemasolevate Himaalaja kaartidega duplikaate ei
tehtud. Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Saja kahekümne kuues laine lisas Kagu-Aasia sügavamalt, mida veel
ei olnud (uues failis `data-72.js`): Myanmarist Irrawaddy jõgi,
Mrauk U, Sagaingi mäed ja Chini mäed; Taist Chao Phraya jõgi,
Phi Ta Khon, Bun Bang Fai ning Asalha ja Khao Phansa; Laosest
That Ing Hang, Bolaveni platoo ja Tad Fane, Nam Song ja Mekongi
jõgi; Kambodžast Chol Chnam Thmay, Koh Ker, Phnom Kulen ja
Sambor Prei Kuk; Vietnamist Ha Longi laht, Phong Nha koopad,
Po Nagar ja Mekongi delta Can Tho; Indoneesiast Sumba Pasola,
Banda saared, Baliemi org ja Mentawai saared; Malaisiast Hari
Raya, Mulu koopad, Langkawi ja Pongal; Filipiinidelt Moriones,
Pahiyas, Bohol Sokolaadimäed ja Batanes; Singapurist Deepavali,
Bruneist Ulu Temburong ning Timor Lestest Cristo Rei ja Ramelau
mägi. Rahvad on kirjutatud oma nimedega, ajalugu ja legend ausalt
eristatuna; olemasolevate Kagu-Aasia kaartidega duplikaate ei
tehtud. Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Saja kahekümne seitsmes laine lisas Ida-Aasia sügavamalt, mida veel
ei olnud (uues failis `data-73.js`): Hiinast Song Shan, põhja ja
lõuna Heng Shan, Maijishan koopad, Dazu kiviraid, Leshani suur
Buddha, Yangtze ja Huang He jõed, Qinghai järv, Xihu Läänejärv,
Qingming ja Chongyang; Jaapanist Dewa Sanzan, Kinkaku-ji ja
Ryoan-ji Kyotos, Dazaifu Tenmangu, Sumiyoshi Taisha, Kashima ja
Atsuta Jingu, Suwa Taisha, Togakushi, Zenko-ji, Eiheiji ning
Arashiyama ja Tenryu-ji; Koreast Gyeongju, Tongdosa, Songgwangsa,
Beopjusa, Hwaeomsa, Jogyesa ja Seoraksan; Mongooliast Gobi kõrb,
Khövsgöl järv ning Erdene Zuu ja Orkhoni org; Taiwanist Yushan
ning Hong Kongi Tian Tan Buddha ja Macao A-Ma tempel koos.
Rahvad on kirjutatud oma nimedega, ajalugu ja legend ausalt
eristatuna; olemasolevate Ida-Aasia kaartidega duplikaate ei
tehtud. Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Saja kahekümne kaheksas laine lisas Kesk-Aasia, Iraani, Afganistani
ja Pakistani sügavamalt, mida veel ei olnud (uues failis
`data-74.js`): Kasahstanist Almatõ, Astana ja Ishim, Balhaši järv,
Araali meri ausalt, Taraz ja Šõmkent; Kirgistanist Biškek, Tian
Shan, Karakol ja Narõn; Tadžikistanist Hudžand ja Panji jõgi;
Türkmenistanist Köneürgenç ja Ašgabat; jõgedest Sõr-Darja,
Amu-Darja ja Zeravšan ning Fergana org; Iraanist Teheran, Qom,
Kerman ja Zagrodse mäed; Afganistanist Helmandi ja Kabuli jõed
ning Hindu Kush; Pakistanist Karakoram ja K2, Nanga Parbat,
Rakaposhi, Chitral, Gilgit ja Skardu, Karachi, Peshawar, Quetta
ja Belutšistan, Gwadar ja Makran, Thari ja Cholistani kõrb.
Rahvad on kirjutatud oma nimedega, ajalugu ja legend ausalt
eristatuna; olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Saja kahekümne üheksas laine lisas Araabia maailma, Türgi,
Kaukasuse ja Musta mere sügavamalt, mida veel ei olnud (uues
failis `data-75.js`): Araabia maailmast Sanaa, Muscat, Doha,
Baghdad, Erbil, Damaskus, Amman, Beirut, Jeruusalemm ausalt,
Kairo, Luxor ja Marrakech; Türgist Ankara, Izmir, Bursa,
Antalya, Trabzon, Mardin, Pamukkale, Efesos, Trooja ausalt,
Bosporus, Ararat mägi ja Şanlıurfa; Kaukasusest Tbilisi,
Mtskheta, Kazbegi, Svaneti, Jerevan, Geghard, Sevani järv,
Bakuu, Şəki, Dagestan ning Must meri ja Kaspia meri.
Rahvad on kirjutatud oma nimedega, ajalugu ja legend ausalt
eristatuna; olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Saja kolmekümnes laine lisas Euroopa sügavamalt, mida veel ei
olnud (uues failis `data-76.js`): Kreekast Thessaloniki ja
Olympuse mägi; Albaaniast Tirana ja Shkodra; Montenegrost
Podgorica ja Cetinje; Kosovo ausalt ja Pristina; Põhja-
Makedooniast Bitola; Bulgaariast Sofia ja Veliko Tarnovo;
Rumeeniast Bukarest ja Brașov; Slovakkiast Košice; Ungarist
Debrecen; Šveitsist Genf; Saksamaalt Berliin ja München;
Hollandist Rotterdam; Belgiast Brüssel; Luxembourg;
Prantsusmaalt Pariis; Hispaaniast Sevilla; Itaaliast Rooma ja
Veneetsia; Taanist Aarhus; Norrast Oslo; Rootsist Göteborg;
Soomest Turku ja Tampere; Ahvenamaalt Mariehamn; Eestist
Osmussaar, Vaindloo ausalt ja Võhandu jõgi; Lätist
Daugavpils; Leedust Kaunas ja Klaipėda.
Rahvad on kirjutatud oma nimedega, ajalugu ja legend ausalt
eristatuna; olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Saja kolmekümne esimene laine lisas Aafrika sügavamalt, mida veel ei
olnud (uues failis `data-77.js`): jõed Sinine Niilus/Abbay, Valge
Niilus/Bahr al-Jabal, Atbara, Omo, Awash, Jubba ja Shebelle, Benue,
Kasai, Lualaba, Kunene, Limpopo, Orange/Gariep, Vaal, Kafue ja
Ruvuma; järved Turkana, Tanganyika, Malawi/Nyasa ja Kivu; mäed
Elgon, Kenya/Kirinyaga, Rwenzori/Margherita, Virunga vulkaanid,
Simien, Toubkal/Atlas, Tibesti/Emi Koussi ja Nimba; Tugela juga,
Luangwa org ja Kalahari kõrb; rahvad maasai, oromo, dinka, luba,
herero ja himba ning san rahvad.
Rahvad on kirjutatud oma nimedega, ajalugu ja legend ausalt
eristatuna; olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Saja kolmekümne teine laine lisas Ameerika sügavamalt, mida veel ei
olnud (uues failis `data-78.js`): Põhja-Ameerika jõed ja järved
Mackenzie/Deh Cho, Suur Orjajärv/Tu Nedhé, Suur Karujärv/Sahtú,
Athabasca, Saskatchewan/Kisiskatchewan, Nelson/Kischi Sipi,
Winnipeg järv, Columbia/Nch'i-Wana, Snake/Pikúunen, Missouri ja
Yukon ning Denali mägi; rahvad oma nimedega Diné, Lakota,
Tsalagi, Haudenosaunee, Anishinaabe, Nêhiyaw, Yup'ik, Tlingit,
Haida, Nimiipuu, Hopi ja Rarámuri; Kesk- ja Lõuna-Ameerika jõed
Usumacinta, Magdalena, Orinoco, Putumayo, Napo, Marañón, Ucayali,
Madre de Dios, Paraná, São Francisco ja Xingu ning Aconcagua mägi.
Rahvad on kirjutatud oma nimedega, ajalugu ja legend ausalt
eristatuna; olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Saja kolmekümne kolmas laine lisas Okeaania sügavamalt, mida veel ei
olnud (uues failis `data-79.js`): Austraaliast Kakadu ja
Bininj/Mungguy, Daintree ja Eastern Kuku Yalanji, Suur Vallrahu ja
rannikurahvad, Murray jõgi ja Ngarrindjeri, takayna/Tarkine ja
palawa, Kimberley ja Wunambal Gaambera, Pilbara ja
Ngarluma/Yindjibarndi ning Torresi väina saared; Aotearoast
Tongariro ja Ngāti Tūwharetoa, Aoraki ja Ngāi Tahu, Te Urewera ja
Tūhoe ning Rēkohu/Chatham ja Moriori ausalt; Melaneesiast ja
Mikroneesiast Mount Hagen sing-sing, Trobriand/Kiriwina ja
Kilivila, Uus-Britannia ja Tolai, Bougainville ausalt, Vanua Levu
ja iTaukei, Rotuma, Tanna kastom ausalt, Malaita ja Kwara'ae,
Palau/Belau, Yap rai kiviraha, Pohnpei Nan Madol ja Bikini atoll
ausalt; Polüneesiast Savai'i, Vava'u, Niue, Tokelau, Aitutaki,
Mo'orea, Bora Bora, Raiatea Taputapuātea, Nuku Hiva, Hiva Oa,
Rangiroa ja Moruroa ausalt.
Rahvad on kirjutatud oma nimedega, ajalugu ja legend ausalt
eristatuna; olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Saja kolmekümne neljas laine lisas sanskriti sügavamalt Devi ja
jumalannade uued vormid ja palved ning pühad jõed, mida veel ei
olnud (uues failis `data-80.js`): jumalannad Jagaddhatri,
Shakambhari, Bhramari, Kaushiki, Aparajita, Mangala Chandika,
Sarvamangala, Shivaduti, Akilandeshwari, Abhirami, Sharada Devi
Sringeris, Ugra Tara, Neela Saraswati, Raksha Kali, Bhudevi,
Sridevi, Neeladevi ja Arundhati; jõed Sarada, Varaha, Gosthani,
Champavathi, Bahuda, Mahendratanaya, Langulya, Wainganga, Wardha,
Penganga, Manjira, Ghataprabha, Malaprabha, Vedavati, Hemavati,
Kabini, Bhavani ja Kollidam. Ajalugu ja legend on ausalt
eristatud, olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Saja kolmekümne viies laine lisas Shiva, Vishnu ja nende vormide
uued palved ja lood, mida veel ei olnud (uues failis
`data-81.js`): Shiva vormid ja lood Virabhadra ja Daksha yajna,
Kamadeva põletamine, Markandeya päästmine, Atmalinga Gokarnas,
Sharabha, Nandi, Bhringi, Panchamukha, Ekadasha Rudra, Pancha
Bhuta lingad, Gangadhara ja Parvati tapas; Vishnu sümbolid ja
lood Garuda, Ananta Shesha, Sudarshana ketas, Panchajanya karp,
Kaumodaki nui, Sharanga vibu, Nandaka mõõk, Kaustubha
kalliskivi, Vaijayanti pärg, Gajendra päästmine, Ambarisha ja
Durvasa ning Rantideva; Ramayana tegelased Ravana ausalt, Atikaya,
Prahasta, Khara ja Dushana, Maricha kuldsest hirvest, Tataka,
Kabandha, Sampati, Trijata, Guha, Anjana ning Lava ja Kusha.
Ajalugu ja legend on ausalt eristatud, olemasolevate kaartidega
duplikaate ei tehtud. Uutes kaartides on õige vorm „ebaõigluse
kaitse“.

Saja kolmekümne kuues laine lisas Krishna, Rama, Mahabharata ja
Ramayana uued lood ja palved, mida veel ei olnud (uues failis
`data-82.js`): Krishna lood Keshi, Vyomasura, Aristasura, Chanura
ja Mushtika Mathura areenil ausalt, Shishupala, Dantavakra,
Paundraka vale Vasudeva ausalt, Salva ja Saubha lendav linn,
Ugrasena, Sandipani õpetaja, Muchukunda ja Kalayavana ning
Dvaraka linn; Ramayana lood Sita svayamvara ja Shiva vibu,
Parashurama ja Rama kohtumine, Atri ja Anusuya, Viradha,
Sharabhanga, Sutikshna ja Agastya, Jatayu võitlus Ravanaga,
Hanuman otsib Sitad Lankal, Ashoka salu, Lanka põlemine ausalt,
Rama sild üle mere ning Sita tuleproov ausalt ebaõiglusena;
Mahabharata lood Shantanu ja Ganga, Devavrata tõotus, Draupadi
svayamvara, Indraprastha, Yudhishthira rajasuya, täringumäng ja
Draupadi alandamine ausalt, Kichaka ja Draupadi ausalt, Karna ja
Kunti kohtumine, Ghatotkacha ja Karna, Eklavya ja Drona ausalt,
Khandava metsa põlemine ausalt ning Mahaprasthana ja
Yudhishthira koer. Ajalugu ja legend on ausalt eristatud,
olemasolevate kaartidega duplikaate ei tehtud. Uutes kaartides
on õige vorm „ebaõigluse kaitse“.

Saja kolmekümne seitsmes laine lisas pühakud, luuletajad ja
lauljad — bhakti pühakute uued lood ja laulud, mida veel ei
olnud (uues failis `data-83.js`): Maharashtra ja Põhja-India
pühakud Eknath, Jnaneshwar Pasaydan palvega (olemasolevast
Alandi kohakaardist ausalt eristatuna), Gorakhnath,
Matsyendranath, Dadu Dayal, Swami Haridas, Sahajo Bai, Daya
Bai, Sen Bhagat, Dhanna Bhagat, Soyarabai ja Gora Kumbhar;
Savata Mali, Narhari Sonar, Premanand Bhatt, Jalaram Bapa,
Gangasati, Kamalakanta, Bamakhepa, Salabega, Bhima Bhoi ning
alvarid Poigai, Bhutath ja Pey; alvarid Thirumalisai,
Thondaradippodi ja Thiruppan, Karaikkal Ammaiyar, Devara
Dasimayya, Sripadaraja, Vijaya Dasa, Syama Sastri, Papanasam
Sivan, Gopalakrishna Bharati, Bhadrachala Ramadas ja
Melpathur Narayana Bhattathiri Narayaneeyamiga. Naised ja
mehed eri piirkondadest, rahvad ja kastid oma nimedega,
kasti ebaõiglus rahulikult välja öelduna, ajalugu ja legend
ausalt eristatud, olemasolevate kaartidega duplikaate ei
tehtud. Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Saja kolmekümne kaheksas laine lisas templid, pühad linnad ja
palverännuteed Indias sügavamalt, mida veel ei olnud (uues
failis `data-84.js`): Põhja-India Yamunotri, Gangotri,
Hemkund Sahib, Panch Kedari üksiktemplid Rudranath,
Kalpeshwar ja Madhyamaheshwar (olemasolevast Panch Kedari
ülevaatekaardist ausalt eristatuna), Kasar Devi Almoras,
Dhari Devi, Surkanda Devi, Kunjapuri Devi, Baijnath
Uttarakhandis ja Chandrabadni Devi; Lääne- ja Kesk-India
Khatu Shyam Ji, Jeen Mata, Tanot Mata, Ramdevra, Mehndipur
Balaji, Kaila Devi, Sawariya Seth, Gogamedi, Shri Mahavirji,
Charbhuja, Galta Ji ja Datia Pitambara Peeth; Lõuna-India
Kanipakam Varasiddhi Vinayaka, Vijayawada Kanaka Durga,
Mangalagiri Panakala Narasimha, Bhadrachalam Sita
Ramachandra, Basara Gnana Saraswathi, Vemulawada
Rajarajeshwara, Kaleshwaram, Jogulamba Alampur, Warangal
Bhadrakali, Hanamkonda Tuhande samba tempel, Ramappa tempel
ja Annavaram Satyanarayana. Ajalugu ja legend on ausalt
eristatud, raskem ajalugu rahulikult, rahvad oma nimedega,
olemasolevate kaartidega duplikaate ei tehtud. Uutes
kaartides on õige vorm „ebaõigluse kaitse“.

Saja kolmekümne üheksas laine lisas Lõuna-India templid,
pühad linnad ja traditsioonid sügavamalt, mida veel ei olnud
(uues failis `data-85.js`): Tamil Nadu Srivilliputhur Andal
(Andal Tiruppavai kaardist ausalt eristatuna kohakaardina),
Thiruvannamalai Arunachaleswarar (Arunachala mäe ja Girivalami
kaartidest eristatuna templina), Thiruparankundram Murugan,
Alagar Koil Kallazhagar, Sankaranarayanar Koil, Nellaiappar
Thirunelvelis, Courtallam Kutralanathar, Papanasam Agasthiyar
(Papanasam Sivan helilooja kaardist eristatuna), Nagaraja
Nagercoilis, Thiruvattar Adikesava, Kumbakonam Sarangapani ja
Thiruvarur Thyagaraja; Kerala Padmanabhaswamy
Thiruvananthapuramis (varakambri lugu rahulikult ja ausalt,
avamata kambri lood legendina), Varkala Janardhana,
Ambalapuzha Krishna, Haripad Subrahmanya, Chettikulangara
Bhagavathy, Mannarasala Nagaraja, Thiruvalla Srivallabha,
Chengannur Mahadeva, Aranmula Parthasarathy, Pandalam
Ayyappa (Sabarimalast eristatuna lapsepõlvekoduna), Kalady
Shankara ja Thrissur Vadakkunnathan; Mantralayam Raghavendra
(mantra kaardist eristatuna kohakaardina), Kanchipuram
Varadaraja ja Ekambareswarar, Thiruvanaikaval Jambukeshwarar,
Thiruvaiyaru Panchanadeeswarar, Nagapattinam Soundararaja,
Velankanni Maarja pühamu kristliku palverännupaigana ausalt
ja austusega, Thiruchengode Ardhanareeswarar, Namakkal
Anjaneyar, Kodumudi Magudeswarar, Karur Pasupatheswarar ja
Vaikom Mahadeva (Vaikom satyagraha ja kasti ebaõiglus
rahulikult välja öelduna). Ajalugu ja legend on ausalt
eristatud, raskem ajalugu rahulikult, rahvad oma nimedega,
olemasolevate kaartidega duplikaate ei tehtud. Uutes
kaartides on õige vorm „ebaõigluse kaitse“.

Saja neljakümne esimene laine lisas pühad ja pühad päevad
läbi aasta sügavamalt, mida veel ei olnud (uues failis
`data-87.js`): uusaastapühad Gudi Padwa, Ugadi, Vishu,
Baisakhi, Pohela Boishakh ja Puthandu; Jagannathi
Ratha Yatra, Snana Yatra, Bahuda Yatra ja Hera Panchami
ning Sitalasasthi ja Raja Parba Odishas; Tulsi Vivah,
Dev Uthani ja Devshayani Ekadashi, Sankashti Chaturthi,
Radha Ashtami, Vijaya Dashami, Jagadhatri, Manasa ja
Vishwakarma Puja, Thaipusam, Aadi Perukku,
Varalakshmi Vratam, Mahalaya Amavasya, Hartalika Teej
ja Jitiya; ning Gajan ja Ambubachi Mela, Misingi
Ali Ai Ligang, Garo ehk A'chiki Wangala, Pnari
Behdienkhlam, Mizo Chapchar Kut, Bhutani Drukpa
Tshechi, Labh Pancham ja Santhali Bandna. Ajalugu ja
legend on ausalt eristatud, raskem ajalugu rahulikult,
rahvad oma nimedega, olemasolevate kaartidega
duplikaate ei tehtud. Uutes kaartides on õige vorm
„ebaõigluse kaitse“.

Saja neljakümne teine laine lisas looduse, jõed, mäed,
metsad ja järved sügavamalt, mida veel ei olnud (uues
failis `data-88.js`): järved Chilika, Bhimtal, Roopkund
ausalt, Kedartal, Satopanth, Deoria Tal, Renuka, Prashar,
Chandra Tal, Suraj Tal, Dodital ja Nachiketa Tal; metsad
ja rahvuspargid Bhitarkanika, Gir, Bandhavgarh, Kanha,
Tadoba, Nagarhole, Bandipur, Silent Valley, Eravikulam,
Namdapha, Manas ja Simlipal; Himaalaja mäed ja liustikud
Nanda Devi, Trisul, Chaukhamba, Neelkanth Garhwalis,
Kamet, Dunagiri, Changabang, Shivling, Pindari liustik,
Gangotri liustik Gaumukhiga (Gangotri templist ausalt
eristatuna), Milam liustik ja Sunderdhunga. Ajalugu ja
legend on ausalt eristatud, raskem ajalugu rahulikult,
rahvad oma nimedega, olemasolevate kaartidega duplikaate
ei tehtud. Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Saja neljakümne kolmas laine lisas naised, emad, tüdrukud ja
naisenergia traditsioonis sügavamalt, mida veel ei olnud (uues
failis `data-89.js`): naisluuletajad ja õpetajad Akka Mahadevi,
Avvaiyar, Ubhaya Bharati ja Mata Amritanandamayi; kuningannad ja
naised ajaloos Lakshmibai Jhansist, Ahilyabai Holkar, Jijabai,
Savitribai Phule, Rani Durgavati, Kittur Chennamma, Velu Nachiyar
ja Jhalkaribai; tüdrukute, naiste ja emade pühad Kanya Puja,
Bathukamma, Bonalu, Gangamma Jatara, Gangaur, Madhushravani,
Khudurukuni Osha ja Kumar Purnima; pere õnnistused Simantonnayana,
Jatakarma, Annaprashana ja Grihalakshmi; naisenergia ja vanad
naised Prakriti, Vak Ambhrini, Vishpala, Mudgalani, Indrani/Sachi,
Sinivali, Ila, Devahuti, Kadru ja Vinata, Surasa ning ausalt
Surpanakha ja Manthara. Ajalugu ja legend on ausalt eristatud,
raskem ajalugu rahulikult, rahvad oma nimedega, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides on õige vorm
„ebaõigluse kaitse“.

Saja neljakümne neljas laine lisas eluolukorrad ja igapäevaelu
sügavamalt, mida veel ei olnud (uues failis `data-90.js`): elu
etapid ja pere — lapse nimepanek Namakarana, esimene juukselõikus
Mundan tavana, esimeste tähtede õppimine Vidyarambha, püha niit
Upanayana koos ausa märkusega ajaloolisest piirangust, pulma
seitse sammu Saptapadi, pereelu Grihastha, metsa etapp
Vanaprastha, lahtiütlemine Sannyasa, esivanemate vesi Pitru
Tarpana, õnnistuspäev Punyaha, viimane hüvastijätt Antyeshti ja
ärkamine enne koitu Brahma Muhurta; töö, raha ja aus elu — aus
kauplemine Vyapara, säästmine Dhana Sanchaya, mõõdukas
kulutamine Vyaya, tööinimese väärikus Shramika, teenimine
Sevaka, juhi vastutus Netritva, kogukonna koosolek Sabha,
tunnistaja tõde Sakshi, vanne Shapatha, rahu tegemine Sandhi,
võõrsil elamine Pravasa ja kannatlik ootamine Pratiksha;
sisemine elu ja tunded — rahulolu Santosha, viha jahutamine
Krodha, ahnuse lahtilaskmine Lobha, kiindumuse pehmendamine
Moha, uhkuse pehmendamine Ahankara, kadeduse vabastamine
Irshya, hirmu öö Bhaya, pettumus Nirasha, lootus Asha,
lahkusolek Viyoga, taaskohtumine Milana ja vaikuse päev Mauna.
Ajalugu ja legend on ausalt eristatud, raskem ajalugu rahulikult,
olemasolevate kaartidega duplikaate ei tehtud. Uutes kaartides on
õige vorm „ebaõigluse kaitse“.

Saja neljakümne viies laine lisas hingamise, vaikuse ja sisemise
tee sügavamalt, mida veel ei olnud (uues failis `data-91.js`):
viis praanat ja naadid — praana, apaana, samaana, udaana ja
vyaana eluhingused Prashna upanishadi õpetuses, ida kuu tee,
pingala päikese tee, sushumna keskmine vaikne tee ning gandhari,
hastijihva, saraswati ja shankhini naadid nimekirjade
erinevust ausalt märkides; viis koshat ja sisemine meel —
annamaya, praanamaya, manomaya, vijnanamaya ja aanandamaya
kihid Taittiriya upanishadist (ausalt: ka õndsuse kiht on
kiht, mitte lõpp), antahkarana nelja osaga, manas, buddhi,
chitta ja ahamkara sisemise meele osana ning sattva ja rajas
omadused; omadused, hingamise rütmid ja pilgu vaikus — tamas
puhkuse ja une vajadusena, dirgha kolmeosaline täishhingamine,
sama vritti võrdne rütm, vishama vritti erinev rütm, sahita
kumbhaka ausalt kogenud õpetajaga, trataka, shambhavi ja
shanmukhi mudrad, nasikagra ja bhrumadhya pilgud, samyama ning
nirbija samadhi seemneta vaikus. Ajalugu ja legend on ausalt
eristatud, olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Saja neljakümne kuues laine lisas Veda hümnid ja Upanishadide
salmid sügavamalt, mida veel ei olnud (uues failis `data-92.js`):
Rigveda hümnid — Keshin pikajuukseline tuule rändaja,
Indra ja Vritra vete vabastamine, Vishnu kolm sammu,
Agni Jatavedas, Ashvinid koidiku kaksikud, Ribhud osavad
vennad, Dyava-Prithivi taevas ja maa, Rodasi, Danastuti
andmise kiitus, Suparna kaunistiibne, Rakshas-hümn Agni
kaitseks ausalt vägivalda ülistamata ja Surya hümn;
Yajurveda, Samaveda ja Atharvaveda — Sri Rudram Chamakam
Namakamist ausalt eristatuna, Agnihotra hommikune tuleohver,
Darsha-Purnamasa kuuohvrid, Soma yajna ülevaade, Brihat ja
Vamadevya samanid, Rohita punase päikese hümn, Ayus pika elu
palve ilma lubadusteta, unehümn, Dyavaprithivi maa ja taeva
paar, Vaishvanara vidya ja Abhaya hirmutuse palve, salajasi
talitusdetaile õpetamata; Upanishadide salmid ja lood —
Satyakama Jabala tõe rääkimine, Raikva vankri all, Shvetaketu
ja sool vees, Bhrigu Varuni, Nachiketa kolm soovi, Mundaka
Om vibu ja nool, Katha keha vanker, Isha lahtiütlemine,
Shvetashvatara ämblikuvõrk, Katha hea ja meeldiv, Mundaka
kaks teadmist ning Indra ja Virochana peegelpilt. Ajalugu ja
legend on ausalt eristatud, olemasolevate kaartidega
duplikaate ei tehtud (Maitreyi, Gargi, Kena Yaksha ja Apala
olid juba olemas, asendati uute nurkadega). Uutes kaartides
on õige vorm „ebaõigluse kaitse“.

Saja neljakümne seitsmes laine lisas Bhagavad Gita, Ramayana
ja Mahabharata salmid ja stseenid sügavamalt, mida veel ei
olnud (uues failis `data-93.js`): Gita salmid 2.11, 2.23,
2.41, 3.27, 4.11, 5.10, 6.6, 6.35, 7.7, 8.7, 10.41 ja
13.27; Ramayana stseenid — Vishvamitra ja Tataka ausalt,
Ahalya vabanemine, Shiva vibu murdmine, Rama tõotus metsa
minna, Bharata ja padukad, Chitrakooti erakla, Panchavati
ja Shurpanakha ausalt, Sita röövimine, Hanuman annab Sitale
sõrmuse, ookeani ületus ja Setu sild, Mandodari nõu
Ravanale ning Rama kroonimine; Mahabharata stseenid —
Yayati, Devayani ja Sharmishtha ausalt, Dushyanta ja
Shakuntala, Nala ja Damayanti, Savitri ja Satyavan, Vidura
niti, Kunti ja Karna sünni saladus ausalt, Draupadi
tõotus, Arjuna Brihannala tantsuõpetajana, Krishna
vishvarupa saalis, Bhishma noolevoodil, Draupadi ja Krishna
sõprus ning Yudhishthira valitsemine pärast sõda. Ajalugu
ja legend on ausalt eristatud, ebaõiglus rahulikult välja
öeldud, olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Saja neljakümne kaheksas laine lisas Puranad ja Upapuranad
sügavamalt, mida veel ei olnud (uues failis `data-94.js`):
Bhagavata lood — Jada Bharata ja Rahugana, Chitraketu ja
Narada, Vritrasura ja Indra ning Mohini amrita jagamine;
Vishnu Purana — Khatvanga ja Sagara pojad Bhagirathaga;
Markandeya Purana — Harishchandra ausalt ja Alarka; Brahma
Purana Indradyumna ja Jagannath; Padma Purana Shankhachuda
ja Tulsi ausalt; Shiva Purana — linga algus Brahma ja
Vishnu vaidlusest ning Ganesha sünd ausalt; Devi Bhagavata
Devi Gita ja Janaka; Brahmavaivarta Ganesha sünd ja Shani
pilk; Skanda Purana Prabhasa Somnath, Reva Narmada ja
Avantya Ujjain; Agni Purana templi ehituse traditsioon
ülevaatena; Garuda Purana Yama ja dharma ausalt; Narada
Purana Mohini Ekadashi; Bhavishya Purana Konark; Kurma
Purana Vyasa Gita; Matsya Purana Savitri; Kalika Purana
Shiva ja Parvati pulm; Upapuranad — Adi, Bhargava, Devi,
Mahabhagavata, Shiva Dharma, Shiva Dharmottara, Nandi,
Ekamra Bhubaneswar, Nilamata Kashmir, Pashupati Kathmandu,
Kriyayoga Sara ja Vasishtha. Ajalugu ja legend on ausalt
eristatud, ebaõiglus rahulikult välja öeldud, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides on õige
vorm „ebaõigluse kaitse“.

Saja neljakümne üheksas laine lisas Tantrad, Agama ja Sri Vidya
sügavamalt ausalt, mida veel ei olnud (uues failis `data-95.js`):
Shaiva tantra ja aagama — Vijñāna Bhairava Tantra 112 dhāraṇā
ülevaatena, Shiva Sutrad ja Vasugupta, Tantraloka ja
Abhinavagupta, Malini Vijayottara, Svacchanda ja Netra Tantra
ning Shaiva Siddhanta aagamad Mrigendra, Raurava, Kamika,
Karana, Suprabheda ja Ajita; Shakta ja Sri Vidya — kõne neli
tasandit Parā kuni Vaikharī, Mātṛkā tähed jumalannadena
(Sapta Matrikast eristatuna), Kadi, Hadi ja Sadi vidya liinid
ülevaatena, Kalikula ja Shrikula, Kubjika ja Gandharva Tantra,
Prapanchasara, Sharada Tilaka, Nityashodashikarnava, Yogini
Hridaya, Tripura Rahasya ja Bhaskararaya; Vaishnava aagama ja
mõisted — Vaikhanasa Agama, Pancharatra vyuha, Ishvara, Padma
(Padma Puranast eristatuna), Sanatkumara, Vishvaksena ja
Hayashirsha samhitad ning diksha, nyasa, mantra shastra
(bija, kilaka, argala), dakshinachara ja vamachara ning
panchamakara ausalt ja rahulikult. Salajasi pühitsusdetaile ei
õpetata ega mõelda välja — kaart ütleb ausalt, et osa
õpetusest antakse õpetaja käest ja kuulub traditsiooni enda
juurde; siin on avalik ülevaade, ajalugu ja kuulamine.
Ajalugu ja legend on ausalt eristatud, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides on õige
vorm „ebaõigluse kaitse“.

Saja viiekümnes laine lisas budistlikud mantrad ja dharanid
sügavamalt, mida veel ei olnud (uues failis `data-96.js`):
dharanid, jumalannad ja bodhisattvad — Vasudhara, Marici,
Parnasabari, Janguli, Grahamatrika, Hariti ausalt,
Akashagarbha, Mahasthamaprapta, Candraprabha, Suryaprabha,
Bhrikuti ja Amoghapasha Avalokiteshvara (tuhatkätelisest
Chenrezigist ja Nilakanthast eristatuna); suutrad ja õpetajad —
Lalitavistara, Suvarnaprabhasa, Astasahasrika Prajnaparamita,
Mahaparinirvana suutra, Ullambana, Shantideva ja
Bodhicaryavatara, Asanga ja Vasubandhu, Chandrakirti, Aryadeva,
Kamalashila, Dharmakirti ning Tilopa ja Saraha (Marpa ja Naropa
olid juba Mongoolia kaartidena olemas, seega asendati need
Kamalashila ja Dharmakirtiga); teekond, harjutus ja sümbolid —
neli aadlikku tõde, aadlik kaheksaosaline tee,
pratityasamutpada, viis skandhat, kolm tunnust, seitse
virgumistegurit, kümme bhumit, trikaya, ashtamangala, lojong ja
tonglen, mahamudra ülevaade ning ngondro ülevaade. Salajasi
pühitsusdetaile ei õpetata ega mõelda välja — kaart ütleb
ausalt, et osa õpetusest antakse õpetaja käest ja kuulub
traditsiooni enda juurde; siin on avalik ülevaade, ajalugu ja
kuulamine. Ajalugu ja legend on ausalt eristatud,
olemasolevate kaartidega duplikaate ei tehtud. Uutes kaartides
on õige vorm „ebaõigluse kaitse“.

Saja viiekümne esimene laine lisas jainismi, sikhismi ja
zoroastrismi sügavamalt ausalt, mida veel ei olnud (uues
failis `data-97.js`): jainism — Uvasaggaharam Parshvanatha
kaitsehümn, Bhaktamar stotra, Kalyan Mandir stotra, Micchami
Dukkadam andestuse sõnad, Samvatsari aasta suur andestuspäev,
Kayotsarga, Sallekhana ausalt ja rahulikult (vaidlused ausalt,
kaart teadmiseks, mitte järeletegemiseks), Shikharji,
Digambara ja Shvetambara ausalt (naiste vabanemise erinevus
ebaõiglusena välja öeldud), jain munkade ja nunnade elu, jain
toit ja ahimsa köögis ning Trishala, Mahavira ema; sikhism —
Asa di Var, Jaap Sahib, Tav Prasad Savaiye, Salok Mahalla 9,
Raagmala ja aus vaidlus selle üle, Harmandir Sahib
Kuldtempel, Akal Takht, kolm sammast (Naam japo, kirat karo,
vand chakko), Sarbat da bhala, Khanda ja Nishan Sahib, Panj
Kakar viis K-d ausalt ülevaatena ning sikh'i naised Mata
Khivi ja Mai Bhago; zoroastrism — Humata, Hukhta, Hvarshta,
Yenghe Hatam, Kem Na Mazda, Hormazd Yasht, Tir Yasht ja
Tishtrya vihma täht, Bahram Yasht ja Verethragna, Ashi Yasht,
Atar püha tuli ja Yazd Atash Behram, Sudreh ja Kusti,
Gahambar pühad, Sadeh tulepüha ning Saoshyant ja
Frashokereti maailma uuenemine. Salajasi pühitsusdetaile ei
õpetata ega mõelda välja — kaart ütleb ausalt, et osa
õpetusest antakse õpetaja käest ja kuulub traditsiooni enda
juurde; siin on avalik ülevaade, ajalugu ja kuulamine.
Ajalugu ja legend on ausalt eristatud, rahvad oma nimedega,
olemasolevate kaartidega duplikaate ei tehtud (Navkar,
Palitana, Paryushana, Anandpur Sahib, Hemkund Sahib ja Nowruz
olid juba olemas). Uutes kaartides on õige vorm „ebaõigluse
kaitse“.

Saja viiekümne teine laine lisas sufi, Bahai ja teised maailma
palvetraditsioonid ausalt sügavamalt, mida veel ei olnud (uues
failis `data-98.js`): sufi pühakud ja luuletajad — Shams
Tabrizi, Yunus Emre, Attari Lindude konverents, Mansur
al-Hallaj ja Ana al-Haqq ausalt (hukkamine ebaõiglusena välja
öeldud), Bayazid Bastami, Junayd Bagdadist, Hasan al-Basri,
Ibrahim ibn Adham, Fatima Nishapurist, Sultan Bahu, Sachal
Sarmast ja Waris Shahi Heer; sufi ordud ja kuulamine —
Suhrawardi, Shadhili, Rifa'i, Khalwati ja Jerrahi ord ning
qawwali ja sama kuulamine Mevlevi sema'st eristatuna; Bahai —
Báb ausalt (tagakiusamine ja hukkamine rahulikult),
'Abdu'l-Bahá, Kitáb-i-Aqdas, Kitáb-i-Íqán, Seitsme oru,
Ridváni püha, Bahai Naw-Rúz pärsia Nowruzist eristatuna,
Ayyám-i-Há, üheksateistkümne päeva püha, Mashriqu'l-Adhkár,
raskuste kõrvaldaja palve ja Ahmadi tahvel; teised
traditsioonid — Cao Đài ja Hòa Hảo Vietnamist (tagakiusamise
ajalugu rahulikult), Tenrikyo ja Konkōkyō Jaapanist
(Nakayama Miki naisõpetajana ausalt), kveekerite vaikne
palvus ja shakerite laulud (naised ja mehed võrdselt ausalt).
Salajasi pühitsusdetaile ei õpetata ega mõelda välja — kaart
ütleb ausalt, et osa õpetusest antakse õpetaja käest ja
kuulub traditsiooni enda juurde; siin on avalik ülevaade,
ajalugu ja kuulamine. Ajalugu ja legend on ausalt eristatud,
rahvad oma nimedega, olemasolevate kaartidega duplikaate ei
tehtud (Rumi, Bulleh Shah, Shah Abdul Latif, Chishti,
Naqshbandi, Mevlevi sema, Bektashi semah, Bahá'u'lláh,
Peidetud sõnad ja Alláh-u-Abhá olid juba olemas). Uutes
kaartides on õige vorm „ebaõigluse kaitse“.

Saja viiekümne kolmas laine lisas kristlikud, juudi ja islami
palved ja laulud ausalt sügavamalt, mida veel ei olnud (uues
failis `data-99.js`): kristlikud — Meie Isa palve ehk Pater
Noster, Psalm 23 ja Psalm 121, Õndsakskiitmised, Benedictus,
Nunc Dimittis, Trisagion, Assisi Fransiscuse Päikeselaul,
Hildegard von Bingeni laulud, Amazing Grace ausalt (John
Newtoni orjalaeva-kapteni minevik, kahetsus ja orjanduse
ebaõiglus välja öeldud), Wade in the Water orjastatud
inimeste spirituaalina (legendid ausalt eristatud) ja Taizé
Nada te turbe Ubi caritas kaardist eristatuna; juudi —
Lecha Dodi Shabati laulude kaardist eristatuna, Kiddush,
Birkat Hamazon, Shehecheyanu, Birkat Kohanim, Psalm 150,
Mi Sheberach, Avinu Malkeinu, Oseh Shalom, Ma'oz Tzur,
Dayenu ja Hava Nagila; islami — Asma ul-Husna 99 kaunist
nime, Qasida Burda, Tala al-Badru Alayna legend ausalt,
Talbiyah, Laylat al-Qadr, Yunuse palve, Ayyubi
kannatlikkus, Maryam Koraanis lugupidavalt kristlikust
traditsioonist eristatuna, Bilal ibn Rabah (orjanduse
ebaõiglus välja öeldud), Khadija, dua vanemate eest ja
Al-Kahf. Koraani ettelugemine on ausalt ettelugemisena
märgitud. Ajalugu ja legend on ausalt eristatud, rahvad oma
nimedega, olemasolevate kaartidega duplikaate ei tehtud
(Jeesuse palve, Kyrie, Gloria, Sanctus, Agnus Dei, Te Deum,
Magnificat, Ave Maria, Salve Regina, Shema, Amidah, Kaddish,
Hallel, Adhan, Al-Fatiha ja teised varasemad olid juba
olemas). Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Saja viiekümne neljas laine lisas India piirkonnad
sügavamalt igaüks oma kaardina: põhja ja lääne —
Kullu Dussehra, Masroori kaljutemplid, Spiti Key klooster,
Jyotisar Kurukshetras, Patiala Kali Devi, Jodhpur
Mehrangarh ja Chamunda, Jaipur Govind Dev Ji, Udaipur
Jagdish, Bikaner Junagarh, Vrindavan Govind Dev, Mathura
Vishram Ghat ja Lucknow Bada Imambara; kesk- ja ida-India —
Patna Sahib Takht, Deoghar Baidyanath, Khajuraho templid,
Indore Khajrana Ganesh, Bhojpur Shiva tempel, Bhedaghat
Marble Rocks, Gwalior kindlus, Rajim Rajiv Lochan,
Bamleshwari Dongargarh, Cuttack Chandi, Rourkela Hanuman
Vatika ja Kanpur Bithoor; kirre, lõuna ja saared — Dzükou
org Nagalandis, Aizawl Mizoramis, Neermahal Tripuras,
Shillong ja Sohra Meghalayas, Nartiang Durga, Dibrugarh ja
Tezpur Mahabhairav Assamis, Auroville Matrimandir, Manakula
Vinayagar Puducherrys, Nicobari saared ja Minicoy
Lakshadweepis. Ajalugu ja legend on ausalt eristatud,
rahvad oma nimedega, raskem ajalugu rahulikult,
olemasolevate kaartidega duplikaate ei tehtud. Uutes
kaartides on õige vorm „ebaõigluse kaitse“.

Saja viiekümne viies laine lisas Nepali, Bhutani, Tiibeti ja
Himaalaja sügavamalt igaüks oma kaardina (uues failis
`data-101.js`): Nepal — Bhaktapur Nyatapola ja Bisket Jatra,
Patan Krishna Mandir Rato Machhindranathi kaardist eristatuna,
Kirtipur ja Bagh Bhairav (1768 vastupanu ja ninade lõikamise
ebaõiglus rahulikult), Gorkha Durbar ja Gorakhnathi koobas,
Kapilvastu ja Tilaurakot Lumbini kaardist eristatuna, Devghat
Kali Gandaki ja Trishuli kohtumisel, Kali Gandaki
shaligram-kivid Gandaki jõe kaardist eristatuna, Kagbeni
Ülem-Mustangi väravana, Namche Bazaar ja Tengboche klooster,
Gokyo järved, Kangchenjunga Nepali poolelt Sikkimi ja
Pathibhara kaartidest eristatuna ning Sinja org ja Karnali;
Bhutan — Paro Rinpung Dzong, Jakar Dzong Bumthangis, Lhuentse
Dzong ja Kurto kishuthara kudujate naistega, Pemagatshel,
Samdrup Jongkhar, Sarpang ja Gelephu (teadlikkuse linna plaan
ausalt plaanina, mitte lubadusena), Thimphu mälestustšorten,
Drametse Ngacham maskitants, Tangi org Bumthangis, Drukgyal
Dzong, Simtokha Dzong ja vibulaskmine rahvussporti ja
lauludega; Tiibet ja Himaalaja — Milarepa koobas ja laulud,
Marpa Lhodrakis Dagmemaga, Atisha ja Kadampa Retingi
kloostriga, Sakya klooster, Drikung Thil klooster (phowa
ainult ülevaatena, salajasi detaile õpetamata), Menri Boni
klooster Tsangis, Kailashi kora ja Dolma La kuru, Tholing ja
Guge kuningriik Tsaparangiga, Lhasa Barkhori ring,
Yumbulagang ja Yarlungi org, Changthangi kõrgmaa drokpa
rändkarjastega ning punane panda ehk habre Ida-Himaalajas.
Ajalugu ja legend on ausalt eristatud, rahvad oma nimedega,
raskem ajalugu rahulikult, olemasolevate kaartidega
duplikaate ei tehtud. Uutes kaartides on õige vorm
„ebaõigluse kaitse“.

Saja viiekümne kuues laine lisas Kagu-Aasia sügavamalt
igaüks oma kaardina (uues failis `data-102.js`): Myanmar ja
Tai — Pyay ja Sri Ksetra Pyu linn, Mrauk U Rakhine
kuningriik (raske ajalugu rahulikult), Bago Shwemawdaw ja
Mon rahvas, Mawlamyine Kyaikthanlan ja Thanlwin jõgi,
Loikaw ja Kayah/Karenni rahvas, Taunggyi ja Pa-O rahvas
Tazaungdaingi kaardist eristatuna, Chiang Rai Wat Rong
Khun valge tempel ausalt tänapäevase kunstina, Wat Phra
That Lampang Luang ja Lanna, Phitsanulok Wat Yai ja Phra
Phuttha Chinnarat, Nakhon Si Thammarat Wat Phra Mahathat,
Mae Hong Son Wat Chong Kham ja Shan/Tai Yai rahvas ning
Nan ja Wat Phumin seinamaalingud; Laos, Kambodža ja
Vietnam — Savannakhet ja That Ing Hang, Vang Vieng ja
Nam Song jõgi, Pakse ja Wat Luang Wat Phou Champasaki
kaardist eristatuna, Kampot ja Bokori mägi (raske ajalugu
rahulikult), Koh Rong saared, Kampong Cham ja Mekongi
delfiinid ausalt, Sa Pa ja Fansipan Hmong/Dao rahvastega,
Hà Giang ja Đồng Văn karstikõrgmaa, Phong Nha koopad,
Đà Lạt ja Lang Biang K'Ho rahvaga, Cần Thơ ujuv turg ja
Phú Quốc saar; Indoneesia, Malaisia ja Filipiinid —
Lombok ja Rinjani Sasak rahvaga, Komodo ja Flores
Manggarai rahvaga, Kelimutu kolmevärvilised järved Lio
rahvaga, Raja Ampat, Tanjung Puting ja Sekonyeri jõgi,
Aceh ja Baiturrahmani mošee (tsunami ajalugu rahulikult),
Kuching ja Sarawaki jõgi, Niah koopad ja Penan rahvas
ausalt, Ipoh koobatemplid Perakis, Vigan ja Calle
Crisologo Ilocano rahvaga, Sagada rippuvad kirstud
Kankanaey rahvaga ausalt ning Puerto Princesa
maa-alune jõgi Palawanil Tagbanua rahvaga. Ajalugu ja
legend on ausalt eristatud, rahvad oma nimedega, raskem
ajalugu rahulikult, salajasi tseremooniadetaile ei
õpetata, olemasolevate kaartidega duplikaate ei tehtud
(Bolaveni platoo, Sumba Pasola ja Batanes olid juba
olemas, asendati uute nurkadega). Uutes kaartides on
õige vorm „ebaõigluse kaitse“.

Saja viiekümne seitsmes laine lisas Ida-Aasia sügavamalt
igaüks oma kaardina (uues failis `data-103.js`): Hiina —
Beijingi Tiantan Taevatempel, Qufu Konfutsiuse tempel,
Huangshan Kollased mäed, Zhangjiajie, Guilin ja Li jõgi,
Dujiangyan niisutussüsteem, Xi'an Suure Metsahane pagood,
Pingyao vanalinn, Fujiani tulou ja Hakka rahvas, Dali ja
Bai rahvas, Lijiang ja Naxi rahvas ning Turpan ja uiguuri
rahvas ausalt (raske tänapäeva ajalugu rahulikult); Jaapan —
Asakusa Senso-ji, Meiji Jingu mets, Kamakura Suur Buddha,
Matsushima laht, Himeji loss, Hiroshima rahupark ja
Nagasaki ausalt ja rahulikult, Takayama festival,
Shirakawa-go gassho majad, Yakushima mets, Dogo onsen
ning Akan järv ja Ainu kotan (Ainu rahvas oma nimega,
ajalugu ausalt); Korea, Mongoolia ja Taiwan —
Changdeokgung ja Salajane aed, Suwon Hwaseong, Jeonju
hanok küla, Gangneung Danoje, Buyeo ja Baekje, Ulleungdo
saar, Gandantegchinlen klooster, Terelji org, Altai ja
kasahhi kotkakütid ausalt, Taipei Longshan tempel,
Päikese ja Kuu järv ja Thao rahvas ning Taroko kuristik
ja Truku rahvas ausalt. Ajalugu ja legend on ausalt
eristatud, rahvad oma nimedega, raskem ajalugu rahulikult,
salajasi tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides on õige
vorm „ebaõigluse kaitse“.

Saja viiekümne kaheksas laine lisas Kesk-Aasia, Iraani,
Afganistani ja Pakistani sügavamalt igaüks oma kaardina
(uues failis `data-104.js`): Kesk-Aasia — Turkestan ja
Khoja Ahmed Yasawi mausoleum, Otrar ja Al-Farabi, Kolsai
järved, Song-Köl järv ja kirgiisi karjased, Sary-Chelek
järv, Arslanbob pähklimets, Yangykala kanjon, Mangystau
ja Bozzhyra, Altyn-Emel ja laulev liiv (ausalt: heli
seletused erinevad), Uzgeni minarett, Yaghnobi org ja
yaghnobi rahvas ning Gonur Depe; Iraan — Kashan ja Fin
aed, Abyanehi küla, Masulehi astmeküla, Golestani palee
Teheranis, Choqa Zanbili ziggurat, Bisotuni raidkiri,
Takht-e Soleyman, Alamuti org ausalt, Hormuzi saar, Luti
kõrb ja kalutid, Anzali laguun ning Shushtari ajalooline
veesüsteem; Afganistan ja Pakistan — Nuristan ja
nuristani rahvad ausalt, Jami minarett Ghoris, Istalifi
savinõud, Makli nekropol Thattas, Rohtasi kindlus, Katas
Raji templid, Derawari kindlus, Kalashi orud ja kalashi
rahvas ausalt, Fairy Meadows ja Nanga Parbat, Deosai
tasandik, Mohenjo-daro ning Astola saar. Ajalugu ja
legend on ausalt eristatud, rahvad oma nimedega, raskem
ajalugu rahulikult, salajasi tseremooniadetaile ei
õpetata, olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Saja viiekümne üheksas laine lisas Araabia maailma, Türgi,
Kaukaasia ja Musta mere sügavamalt igaüks oma kaardina
(uues failis `data-105.js`): Araabia maailm — Shibam
Hadramawtis, Marib ja Saba kuningriik, Bahla kindlus,
Musandam ja Khasab, Zubarah, Manama ja Bahreini
pärlipüük ausalt, Failaka saar, Sharjah, Liwa oaas,
Diriyah, Farasani saared ning Basra ja Shatt al-Arab;
Türgi ja Must meri — Aphrodisias, Aspendos, Perge,
Sinop, Samsun, Amasya, Tokat, Sivas, Erzurum, Kars ja
Ani varemed ausalt, Gaziantep ja Zeugma ning Harran;
Kaukaasia — Batumi, Kutaisi, Uplistsikhe, Vardzia,
Signagi, Borjomi, Davit Gareja, Gyumri, Dilijan,
Noravank, Tatev ning Khinalug ja khinalugi rahvas.
Ajalugu ja legend on ausalt eristatud, rahvad oma
nimedega, raskem ajalugu rahulikult, salajasi
tseremooniadetaile ei õpetata, olemasolevate kaartidega
duplikaate ei tehtud. Uutes kaartides on õige vorm
„ebaõigluse kaitse“.

Saja kuuekümnes laine lisas Euroopa sügavamalt igaüks oma
kaardina (uues failis `data-107.js`): Lõuna ja Balkan —
Ioannina, Kerkyra ehk Korfu, Rhodos, Mystras Sparta kohal,
Nessebar, Koprivshtitsa, Sibiu, Maramureș, Doonau delta,
Novi Sad, Zagreb ning Ljubljana; Kesk- ja Lääne-Euroopa —
Bledi järv, Piran, Valletta, Paphos, Napoli, Bologna,
Verona, Siena, Salamanca, Mallorca, Braga ning Nantes;
Põhja ja lääs — Dijon, Utrecht, Bern, Lugano ja Ticino,
Frankfurt, Nürnberg, Regensburg Doonau ääres, Uppsala,
Malmö, Oulu, Oxford ning Donegal. Ajalugu ja legend on
ausalt eristatud, rahvad oma nimedega, raskem ajalugu
rahulikult, salajasi tseremooniadetaile ei õpetata,
olemasolevate kaartidega duplikaate ei tehtud. Uutes
kaartides on õige vorm „ebaõigluse kaitse“.

Saja kuuekümne esimene laine lisas Aafrika sügavamalt igaüks oma
kaardina (uues failis `data-107.js`): Põhja ja lääs — Tangier ja
Tetouan, Meknes ja Volubilis, Aït Benhaddou ja Draa org, Constantine
ja Cirta, Djerba saar, Tripoli ja Leptis Magna, Saqqara ja Memphis,
Port Sudan ja Punane meri, Nouakchott ja Arguin, Kayes ja Senegal
jõgi, Kankan ja Milo jõgi ning Tamale ja Dagbon; Kesk ja ida —
Malabo ja Bioko, São Tomé ja Príncipe, Pointe-Noire ja Kouilou,
Kisangani ja Kongo jõgi, Bukavu ja Kivu, Benguela ja Catumbela,
Mekelle ja Tigray, Juba ja Valge Niilus, Garissa ja Tana jõgi,
Mwanza ja Victoria järv, Mbeya ja Rungwe ning Dodoma ja gogo rahvas;
Lõuna ja saared — Chipata ja ngoni, Mzuzu ja tumbuka, Nampula ja
makhuwa, Mutare ja Manicaland, Francistown, Kasane ja Chobe jõgi,
Keetmanshoop ja nama rahvas, Pretoria ja Tshwane, Bloemfontein ja
Mangaung, Gqeberha, Toamasina ja betsimisaraka ning Antsirabe.
Ajalugu ja legend on ausalt eristatud, rahvad oma nimedega, raskem
ajalugu rahulikult, salajasi tseremooniadetaile ei õpetata,
olemasolevate kaartidega duplikaate ei tehtud. Uutes kaartides on
õige vorm „ebaõigluse kaitse“.

Saja kuuekümne teine laine lisas Ameerika sügavamalt igaüks oma
kaardina (uues failis `data-108.js`): Põhja-Ameerika — Victoria,
Kelowna ja Okanagan Syilx rahvaga, Churchill, Thunder Bay, Charlottetown
ja Mi'kmaq rahvas, Fredericton ja Wolastoq, Houston ja Buffalo Bayou,
Austin, San Antonio tejano muusikaga, Milwaukee, Miami ning Utqiaġvik
Iñupiat rahvaga; Mehhiko, Kesk-Ameerika ja Kariibid — Tijuana, Zacatecas,
Querétaro Otomí rahvaga, Acapulco, Tulum, Quetzaltenango ehk Xelajú,
San Salvador Pipil rahvaga, Tegucigalpa Lenca rahvaga, San José, Colón
Afro-Panama congo traditsiooniga, Camagüey ning Bridgetown ja Barbados;
Lõuna-Ameerika — Medellín, Villavicencio ja Llanose joropo, Galápagose
saared, Esmeraldas Afro-Ecuadori marimbaga, Trujillo marinera,
Chachapoyas ja Kuélap, Potosí ja Cerro Rico ausalt, Chiloé saar,
Rapa Nui ausalt, Córdoba cuarteto muusikaga, Corrientes chamaméga ning
Puerto Madryn ja Patagoonia. Ajalugu ja legend on ausalt eristatud,
rahvad oma nimedega, raskem ajalugu rahulikult, salajasi
tseremooniadetaile ei õpetata, olemasolevate kaartidega duplikaate ei
tehtud. Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Saja kuuekümne kolmas laine lisas Okeaania sügavamalt igaüks oma
kaardina (uues failis `data-109.js`): Austraalia — Gold Coast
Yugambeh rahvaga, Newcastle Awabakal rahvaga, Wollongong Dharawal
rahvaga, Geelong Wadawurrung rahvaga, Bendigo Dja Dja Wurrung
rahvaga, Toowoomba Giabal rahvaga, Townsville Wulgurukaba rahvaga,
Broome Yawuru rahvaga, Katherine Jawoyn rahvaga, Port Lincoln
Barngarla rahvaga, Launceston kanamaluka ääres ning Fremantle ehk
Walyalup Perthist ausalt eristatuna; Uus-Meremaa ja lääs — Napier
ehk Ahuriri, Tauranga Moana, New Plymouth ehk Ngāmotu, Whangarei
Te Tai Tokerau, Invercargill ehk Waihōpai, Nelson ehk Whakatū,
Gisborne ehk Tairāwhiti, Whakatane Mataatua maaga, Lautoka, Nadi
ja Kadavu Fijil Suvast eristatuna ning Espiritu Santo Vanuatul
Port Vilast eristatuna; Paapua, Mikroneesia ja Polüneesia — Gizo
Saalomoni saartel Honiarast eristatuna, Lae, Goroka ja Madang
Paapua Uus-Guineas, Majuro Marshalli saartel, Funafuti Tuvalul,
Nauru ja Yaren fosfaadikaevandamise ajaloo ausa käsitlusega,
Kiritimati Kiribatil Tarawast eristatuna, Chuuk, Saipan Mariaanidel
Guamist eristatuna, Huahine Tahitist eristatuna ning Uvea ehk
Wallis. Ajalugu ja legend on ausalt eristatud, rahvad oma
nimedega, raskem ajalugu rahulikult, salajasi tseremooniadetaile
ei õpetata, olemasolevate kaartidega duplikaate ei tehtud. Uutes
kaartides on õige vorm „ebaõigluse kaitse“.

Saja kuuekümne neljas laine lisas sanskriti sügavamalt — Devi ja
jumalannade uued vormid ja palved igaüks oma kaardina (uues failis
`data-110.js`): lääs ja põhi — Ashapura Maa Kutchis, Khodiyar Maa,
Meladi Maa, Chamunda Maa Chotilas, Sundha Mata, Gadkalika Devi
Ujjainis, Jogeshwari Devi Mumbais, Kalubai Mandhardevi, Yamai Devi
Aundhis, Maa Purnagiri Tanakpuris, Haat Kalika Gangolihatis ning
Bawe Wali Mata Jammus; lõuna — Banashankari Devi Badamis,
Rajarajeshwari Polalis, Kadampuzha Bhagavathy,
Thirumandhamkunnu Bhagavathy, Paramekkavu Bhagavathy Thrissuris,
Karumariamman Thiruverkadus, Bannari Amman, Masani Amman
Pollachis, Peddamma Thalli Hyderabadis, Ujjaini Mahakali
Secunderabadis, Pochamma Devi ning Navadurga Madkais Goas; ida ja
kesk — Bargabhima Devi Tamlukis, Kankalitala Devi,
Kiriteshwari Devi Murshidabadis, Sarvamangala Devi Bardhamanis,
Sankata Devi Varanasis, Tamreswari Devi Sadiyas, Tripureshwari
Udaipuris, Maa Hingula Talcheris, Kichakeswari Khichingis, Maa
Chandrahasini Chandrapuris, Mahamaya Devi Ratanpuris ning
Dhakeshwari Devi Dhakas. Ajalugu ja legend on ausalt eristatud,
rahvad oma nimedega, raskem ajalugu rahulikult, salajasi
tseremooniadetaile ei õpetata, olemasolevate kaartidega duplikaate
ei tehtud. Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Saja kuuekümne viies laine lisas Shiva, Vishnu ja nende vormide
uued palved ja lood igaüks oma kaardina (uues failis
`data-111.js`): Shiva vormid — Somaskanda, Bhikshatana,
Kalyanasundara, Ekapada, Aghora, Tatpurusha, Sadyojata, Vamadeva
(eristatud Vamadeva hümnide kaardist), Ishana (eristatud
ilmakaare valvuri kaardist), Vrishabharudha, Kankalamurti ning
Sukhasana; Shiva palved ja lood ning Vishnu vormid ja lood —
Shiva Aparadha Kshamapana, Shiva Shadakshara Stotram,
Tulsidase Rudrashtakam, Shiva ja Arjuna Pashupatastra lugu,
Shiva ja Bhagiratha Ganga laskumine, Shiva ja Parvati Kailasa
kodu, Vaikuntha Chaturmurti, Yoga Narasimha, Vishnu Matsya ja
Manu paat, Vishnu Varaha ja Hiranyaksha, Vishnu Narasimha ja
Prahlada kaitse (ebaõiglus ausalt, vägivalda ei ülistata) ning
Vishnu Parashurama ja Kartavirya lugu ausalt; Vishnu palved ja
lood — Vishnu Shatpadi Stotram, Jagannatha Ashtakam, Vedanta
Desika Sri Stuti, Dayashatakam, Garuda Dandakam, Raghuveera
Gadyam, Kamasikashtakam, Devanayaka Panchashat, Bhagavad
Dhyana Sopanam, Balarama Haladhara, Vishnu ja Lakshmi
ilmumine piimaookeanist (eristatud Kurma kaardist) ning
Varadaraja Panchashat (eristatud Kanchipurami kohakaardist).
Ajalugu ja legend on ausalt eristatud, rahvad oma nimedega,
raskem ajalugu rahulikult, salajasi tseremooniadetaile ei
õpetata, olemasolevate kaartidega duplikaate ei tehtud. Uutes
kaartides on õige vorm „ebaõigluse kaitse“.

Saja kuuekümne kuues laine lisas Krishna, Rama, Mahabharata ja
Ramayana uued lood ja palved igaüks oma kaardina (uues failis
`data-112.js`): Krishna — Nanda päästmine Varuna juurest,
Sudarshana Vidyadhara vabastamine, Shankhachuda ja gopide kaitse,
Aniruddha ja Usha, Pradyumna ja Shambara, Balarama ja Rukmi
täringumäng ausalt, rahuettepanek Hastinapuras, viimane vestlus
Karnaga ausalt, Gandhari lein ja needus ausalt, jahimees Jara ja
andestus ausalt, Ashvatthama ja Parikshiti päästmine ausalt ning
Barbarika legendina; Rama ja Ramayana — Shravana Kumara ausalt,
Putrakameshti, Sumantra tühi vanker, Bharadvaja kohtumine,
Jayanta vares ausalt, Jatayu matused, Sugriva kroonimine,
Vibhishana kroonimine, Pushpaka vimaana, Kaikeyi andestus,
Hanumani kohtumine Kishkindhas ning Hanumani igavene teenistus;
Mahabharata — Arjuna ja Babhruvahana ausalt, Bhima ja Kirmira
ausalt, Draupadi ja Satyabhama vestlus, Duryodhana ja Bhanumati
legendina, Dushasana ausalt, Drona ja Drupada katkine sõprus
ausalt, Arjuna ja Jayadratha ausalt, Kripa Acharya ausalt,
Yudhishthira ja Yaksha küsimused, Yudhishthira ja Nahusha
ausalt, Astika ja madude päästmine ning Iravan ausalt ja
legendina. Ajalugu ja legend on ausalt eristatud, rahvad oma
nimedega, raskem ajalugu ja ebaõiglus rahulikult, vägivalda ei
ülistata, salajasi tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides on õige vorm
„ebaõigluse kaitse“.

Saja kuuekümne seitsmes laine lisas pühakud, luuletajad ja
lauljad — bhakti pühakute uued lood ja laulud igaüks oma
kaardina (uues failis `data-113.js`): Nimbarka, Vishnuswami,
Ramananda, Advaita Acharya, Rupa Goswami, Sanatana Goswami,
Jiva Goswami, Haridasa Thakura, Narottama Dasa, Shyamananda,
Srinivasa Acharya ja Vidyapati; Chandidas, Kumbhandas,
Krishnadas, Govind Swami, Chhitswami, Nanddas, Hit Harivansh,
Hariram Vyas, Malukdas, Sundardas, Rajjab ja Charandas;
Garibdas, Dasopant, Mukundraj, Changdev, Visoba Khechar,
Nivrittinath, Niloba, Vallalar ehk Ramalinga, Thayumanavar,
Pattinathar, Thirumoolar ja Manikkavacakar. Ajalugu ja legend
on ausalt eristatud, rahvad oma nimedega, raskem ajalugu ja
kasti ebaõiglus rahulikult, salajasi tseremooniadetaile ei
õpetata, olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Saja kuuekümne kaheksas laine lisas templid, pühad linnad ja
palverännuteed Indias sügavamalt igaüks oma kaardina (uues
failis `data-114.js`): Martand ja Avantipora Kashmiris,
Manikaran, Paonta Sahib, Trilokpur, Bhimakali Sarahanis,
Hatkoti, Shoolini Solanis, Sthaneshwar Thanesaris, Pehowa,
Kalinjar ja Pawapuri Jal Mandir; Taranga, Becharaji, Umiya
Unjhas, Stambheshwar, Nishkalank Koliyakis, Bhalka Tirtha,
Kirti Mandir Porbandaris, Polo metsa templid, Khedbrahma,
Siddhpur Bindu Sarovar, Vadnagar Hatkeshwar ja Dabhoi Kalika;
Kundalpur, Champapuri, Gridhrakuta, Venuvana ja Brahmakund
Rajgiris, Amarkantak, Belur Chennakeshava, Halebidu
Hoysaleswara, Somnathapura Keshava, Moodabidri basadid,
Karkala Gomateshwara ja Melukote Cheluvanarayana. Ajalugu ja
legend on ausalt eristatud, rahvad oma nimedega, raskem
ajalugu rahulikult, salajasi tseremooniadetaile ei õpetata,
olemasolevate kaartidega duplikaate ei tehtud. Uutes
kaartides on õige vorm „ebaõigluse kaitse“.

Saja kuuekümne üheksas laine lisas Lõuna-India templid, pühad
linnad ja traditsioonid sügavamalt igaüks oma kaardina (uues
failis `data-115.js`): Thirukadaiyur Amritaghateswarar,
Vaitheeswaran Koil, Thirunageswaram, Thiruvengadu,
Keezhperumpallam, Kanjanur, Thingalur, Alangudi ja Suryanar
Koil Navagraha templitena, Thiruvinnagar Uppiliappan,
Mannargudi Rajagopalaswamy ja Thirukoshtiyur Sowmya Narayana
Tamil Nadus; Ettumanoor, Thirunakkara, Thriprayar,
Thiruvilwamala, Thirunavaya, Kottiyoor ja Thiruvangad Keralas
ning Nanjangud, Aihole, Pattadakal, Mahakuta ja Banavasi
Karnatakas; Mahanandi, Yaganti, Kadiri, Ontimitta,
Draksharamam, Amaravati, Kotappakonda, Antarvedi, Penugonda,
Biccavolu, Mopidevi ja Dharmapuri Andhra Pradeshis ja
Telanganas. Ajalugu ja legend on ausalt eristatud, rahvad oma
nimedega, raskem ajalugu rahulikult, salajasi
tseremooniadetaile ei õpetata, olemasolevate kaartidega
duplikaate ei tehtud. Uutes kaartides on õige vorm
„ebaõigluse kaitse“.

Saja seitsmekümnes laine lisas Ida- ja Lääne-India templid,
pühad linnad ja traditsioonid sügavamalt igaüks oma kaardina
(uues failis `data-116.js`): Kalijai Chilika järvel, Tarini
Ghatagaonis ja Bhattarika Badambas Odishas, Sitamarhi Janaki
Biharis ning Bishnupuri terrakotatemplid, Gour ja Malda,
Nalateshwari, Attahas, Kshirgrami Yogadhya, Bahula, Ujani
Mangalchandi ja Ratnavali Lääne-Bengalis; Ashtavinayak kaheksa
Ganesha templit Maharashtras (Morgaon, Siddhatek, Pali, Mahad,
Theur, Lenyadri, Ozar ja Ranjangaon), Mahalakshmi ja Banganga
Mumbais, Kanheri koopad ja Ganpatipule; Narayan Sarovar, Vadtal
ja Gadhada Gujaratis, Nageshi, Ramnathi, Kamakshi, Chandreshwar
ja Mallikarjun Goas, Osian Sachiya Mata ja Kiradu Rajasthanis
ning Dewas Chamunda ja Mamleshwar Madhya Pradeshis. Ajalugu ja
legend on ausalt eristatud, rahvad oma nimedega, raskem
ajalugu rahulikult, salajasi tseremooniadetaile ei õpetata,
olemasolevate kaartidega duplikaate ei tehtud. Uutes kaartides
on õige vorm „ebaõigluse kaitse“.

Saja seitsmekümne esimene laine lisas pühad ja pühad päevad
läbi aasta sügavamalt igaüks oma kaardina (uues failis
`data-117.js`): Sheetala Ashtami, Ahoi Ashtami, Kajari Teej,
Phulera Dooj, Barsana Lathmar Holi, Phool Walon Ki Sair,
Kanwar Yatra, Ashadi Ekadashi Wari, Pola, Narali Purnima,
Datta Jayanti ja Mysore Dasara; Bengaluru Karaga, Kambala,
Thrissur Pooram, Makaravilakku, Kodungallur Bharani,
Karthigai Deepam, Skanda Sashti, Vaikasi Visakam, Aadi
Pooram, Avani Avittam, Tirupati Brahmotsavam ja Medaram
Sammakka-Sarakka; Bastar Dussehra, Hareli, Bohag ja Kati
Bihu, Jonbeel Mela, Hornbill festival, Nongkrem, Dree,
Solung, Gai Jatra, Yomari Punhi ja Esala Perahera. Ajalugu
ja legend on ausalt eristatud, rahvad oma nimedega, raskem
ajalugu rahulikult, salajasi tseremooniadetaile ei õpetata,
olemasolevate kaartidega duplikaate ei tehtud. Uutes
kaartides on õige vorm „ebaõigluse kaitse“.

Saja üheksakümne neljas laine lisas sanskriti Devi ja
jumalannad sügavamalt igaüks oma kaardina (uues failis
`data-140.js`): Navadurga üheksa vormi ükshaaval —
Shailaputri, Brahmacharini, Chandraghanta, Kushmanda,
Skandamata, Katyayani, Kalaratri, Mahagauri ja
Siddhidatri — ning Ashtalakshmi, Vindhyavasini ja
Shitala; piirkondlikud emajumalannad Shakumbhari,
Bijasan, Marikamba, Kannaki Amman, Bageshwari,
Panthoibi, Bolla Kali, Dewri Mata, Thawe Mata,
Pateshwari, Guhyeshwari ja Jeshoreshwari; ning Devi
elusituatsioonides ja aasta ringis — Sindoor Khela,
Dhunuchi Naach, Haldi Kumkum, Mangala Gauri ja Vat
Savitri, läve ja kodu Lakshmi (Griha Pravesh, Kolam,
Alpana, Aipan, Rangoli), Ellaiamman piirijumalanna ja
Shashthi emajumalanna. Rahvad on kirjutatud oma
nimedega, ajalugu ja legend ausalt eristatud, raskem
ajalugu ja ebaõiglus rahulikult, vägivalda ei
ülistata, salajasi tseremooniadetaile ei õpetata,
olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Saja üheksakümne viies laine lisas Shiva ja Vishnu
sügavamalt igaüks oma kaardina (uues failis
`data-141.js`): Shiva vormid ja kohad — Pinaki,
Trilochana, Umapati, Chandramouli, Someshwara,
Sadashiva, Kapali, Shatarudriya ülevaade, kaheteistkümne
Jyotirlinga ülevaade, Kailasanathar Kanchipuramis,
Sundareswarar Madurais ja Parli Vaijnath; Vishnu ja
Krishna — Alamelu Mangapuram Padmavati, Triplicane
Parthasarathy, Chaturvyuha, Shaligrama Gandakist,
Srivatsa, Shridhara, Balabhadra, Satyanarayana vrata
ülevaade, Samba, Gitopadesha Kurukshetras, Goloka ja
Vaikuntha; ning pühad, märgid ja tavad — Shravan
Somvar, Tripundra, Trishul, Vasuki, Tulasi Vivaha,
Prabodhini Ekadashi, Masik Shivaratri, Dahi Handi,
Annakut, Dev Deepawali Varanasis, Soma Pradosha ja
Shiva ja Vishnu üksteise austamise ülevaade. Rahvad on
kirjutatud oma nimedega, ajalugu ja legend ausalt
eristatud, raskem ajalugu ja ebaõiglus rahulikult,
vägivalda ei ülistata, salajasi tseremooniadetaile ei
õpetata, olemasolevate kaartidega duplikaate ei
tehtud. Uutes kaartides on õige vorm „ebaõigluse
kaitse“.

Saja üheksakümne kuues laine lisas Krishna, Rama ja
eeposed sügavamalt igaüks oma kaardina (uues failis
`data-142.js`): Krishna — Bakasura, Vatsasura, Sharnga
vibu, Syamantaka kalliskivi, Jambavati, Rohini
Balarama ema, Revati, Satyaki, Kritavarma,
Panchajanya karp, Kaumodaki nui ja mor mukut
paabulinnu sulg; Rama ja Ramayana — Tamasa jõgi,
Shringaverapura Guha juures, Pampa järv Shabari
juures, Rishyamuka, Malyavan, Suvela ja Trikuta
mäed Lankal ning Khara ja Dushana, Nikumbha,
Trishira, Makaraksha ja Vajradamshtra ausalt;
eeposed ja Mahabharata — Devayani ja Kacha,
Ghatotkacha, Pandu Kunti ja Madriga, Hidimba,
Babruvahana, Dhrishtadyumna, Kripa, Shalya, Vikarna,
Yuyutsu, Parikshit ning Janamejaya ja Astika.
Rahvad on kirjutatud oma nimedega, ajalugu ja legend
ausalt eristatud, raskem ajalugu ja ebaõiglus
rahulikult, vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides on
õige vorm „ebaõigluse kaitse“.

Saja üheksakümne seitsmes laine lisas pühakud,
luuletajad ja lauljad (bhakti) sügavamalt igaüks oma
kaardina (uues failis `data-143.js`): põhjapoolne
bhakti — Raskhan, Rahimi dohad, Ghananand,
Parmanand Das, Roop Goswami, Raghunath Das Goswami,
Shrinivas Acharya, Bhaktivinod Thakur, Dariya Sahib,
Paltoo Sahib, Tansen ja Baiju Bawra; Maharashtra,
lõuna ja Karnataka — Banka, Manik Prabhu,
Gondavalekar Maharaj, Tukdoji Maharaj, Gadge Maharaj,
Tayumanavar, Thiruvalluvar, Subramania Bharati,
Oothukkadu Venkata Kavi, Vyasaraya, Kanakadasa ja
M. S. Subbulakshmi; ida, lääs ja sufi laul —
Govindadas, Jnanadas, Lalon Fakir, Hason Raja,
Madhavdev, Banamali, Bhalan, Dasi Jeevan, Toral ja
Jesal, Habba Khatoon, Begum Akhtar ja Nusrat Fateh
Ali Khan. Rahvad on kirjutatud oma nimedega, ajalugu
ja legend ausalt eristatud, raskem ajalugu ja
ebaõiglus rahulikult, vägivalda ei ülistata,
salajasi tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides on
õige vorm „ebaõigluse kaitse“.

Saja üheksakümne üheksas laine lisas Lõuna-India
templid sügavamalt igaüks oma kaardina (uues failis
`data-145.js`): Tamil Nadu — Darasuram
Airavatesvara, Gangaikonda Cholapuram
Brihadeeswara (Thanjavurist ausalt eristatuna),
Sirkazhi Sattanathar, Thiruvellarai Pundarikakshan,
Thirukkurungudi Nambi, Thirumayam Sathyamoorthy,
Tenkasi Kasi Viswanathar, Thiruvidanthai Nithya
Kalyana Perumal, Thiruneermalai Neervanna Perumal,
Thiruvallur Veeraraghava, Thiruvottiyur Vadivudai
Amman ja Thirukazhukundram Vedagiriswarar; Kerala
ja Andhra — Lokanarkavu Bhagavathy, Thiruvallam
Parasurama, Ambalappuzha Krishna, Kidangoor
Subrahmanya, Peruvanam Mahadeva, Thrippunithura
Poornathrayeesa, Thiruvanchikulam Mahadeva,
Thiruvairanikulam Mahadeva, Vontimitta
Kodandarama, Tadipatri Chintala Venkataramana,
Kapila Theertham ja Govindaraja Tirupatis;
Karnataka — Srirangapatna Ranganathaswamy,
Melkote Cheluvanarayana, Male Mahadeshwara soliga
rahva mäel, Shivagange Gangadhareshwara,
Devarayanadurga Yoga Narasimha, Ikkeri
Aghoreshwara, Keladi Rameshwara, Balligavi
Kedareshwara, Doddagaddavalli Lakshmi Devi,
Lakkundi Kasivisvesvara, Gadag Trikuteshwara ja
Murudeshwara Shiva mere ääres. Rahvad on kirjutatud
oma nimedega, ajalugu ja legend ausalt eristatud,
raskem ajalugu ja ebaõiglus rahulikult, vägivalda
ei ülistata, salajasi tseremooniadetaile ei õpetata,
olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Kahesajas laine lisas Ida- ja Lääne-India templid
sügavamalt igaüks oma kaardina (uues failis
`data-146.js`): ida — Kalna 108 Shiva templit,
Chandannagari Jagaddhatri, Antpuri Radha Govinda,
Guptipara Brindaban Chandra, Panchalingeswar,
Basistha Guwahatis, Kangla Imphalis, Hanseshwari
Bansberias, Nilamadhab Kantilos, Lalitgiri, Devi
Dol Sivasagaris ja Lainingthou Sanamahi;
Maharashtra ja Goa piiriala — Harihareshwar,
Marleshwar, Kunkeshwar, Redi Ganpati, Titwala
Ganpati, Bhuleshwar, Narayanpur Datta, Shegaon
Gajanan Maharaj, Lonar Daitya Sudan, Koradi
Mahalaxmi, Deekshabhoomi Nagpuris ja Anandwan;
Gujarat ja Rajasthan — Kumbhariya ja Shankheshwar
Jain templid, Mahudi Ghantakarna, Sarangpur
Hanuman, Khodaldham, Rani Sati Jhunjhunus,
Mehandipur Balaji, Galtaji Jaipur, Baroli templid,
Nagda Sas Bahu, Nakoda Jain ja Kolayat Kapil.
Rahvad on kirjutatud oma nimedega, ajalugu ja legend
ausalt eristatud, raskem ajalugu ja ebaõiglus
rahulikult, vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides on
õige vorm „ebaõigluse kaitse“.

Kahesaja kaheteistkümnes laine lisas sufismi ja
bahai sügavamalt igaüks oma kaardina (uues failis
`data-158.js`): sufi õpetajad, luuletajad ja
tekst — Abu Sa'id ibn Abi'l-Khayr, Ayn al-Qudat
Hamadani, Ruzbihan Baqli, Ibn al-Farid ja Taiyya,
Fakhruddin Iraqi ja Lama'at, Mahmud Shabistari
ja Gulshan-i Raz, Aisha al-Ba'uniyya,
Sayyida Nafisa Kairos, Shah Hussain ja Madho Lal,
Lal Shahbaz Qalandar Sehwanis, Sarmad Kashani
ja Dara Shikoh Majma-ul-Bahrain; sufi ordud,
tavad ja muusika — Ahmad Yasawi ja Yasawiyya
(mausoleumi kohakaardist eristatuna), Haci Bayram
Veli ja Bayramiyya, Ibrahim al-Desuqi ja
Burhaniyya, Ahmad al-Badawi ja Badawiyya Tantas,
Senusi ordu Liibuas, Darqawiyya Marokos,
Nimatullahi ordu, suhba kaaslaste tee, adab,
futuwwa, khanqah, zawiya ja tekke ning gnawa
muusika Marokos (Essaouira kohakaardist
eristatuna, orjuse ajalugu rahulikult ja ausalt);
bahai — Mulla Husayn, Quddus, Munirih Khanum,
Agnes Alexander, Ruhiyyih Khanum, Karmeli
tahvel, Tarkuse tahvel, kohustuslikud palved
ülevaatena, konsultatsioon, Huququllah, Akka
vanglalinn (Bahji kohakaardist eristatuna) ja
Ashgabat esimese palvemajana. Mängija on 18
uuel kaardil kontrollitud inimhäälega
salvestusena, lähedased vormid ja kogumikud
pealkirjas ausalt märgituna; ülejäänud 18 jäid
kuulamislingiga, sest kindlat inimhäälega
lauldud salvestust ei leitud — ID-sid ei mõeldud
välja. Ajalugu ja legend on ausalt eristatud,
rahvad oma nimedega, raskem ajalugu ja
ebaõiglus rahulikult, vägivalda ei ülistata,
salajasi tseremooniadetaile ei õpetata,
olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse
kaitse“.

Kahesaja üheteistkümnes laine lisas džainismi,
sikhismi ja zarathustraluse sügavamalt igaüks oma
kaardina (uues failis `data-157.js`): džainism —
anuvrata ilmiku väikesed tõotused (munkade
mahavratast eristatuna), siddhachakra ehk navapada,
kaheksa karma liiki, leshya hinge värvid,
siddhashila vabanenute paik (üldisest moksha
kaardist eristatuna), Uttaradhyayana Sutra,
Bhagavati Sutra, chaityavandan templipalve,
Dharanendra Parshvanatha kaitsjana, Haribhadra
Suri, Gautam Swami ganadharana ja panch kalyanaka
viis õnnistatud sündmust; sikhism — Guru Nanak
isikukaardina (Dhan Guru Nanak, Kartarpuri ja
Nankana kaartidest eristatuna), Baba Buddha,
Bhai Mani Singh, Banda Singh Bahadur, Maharaja
Ranjit Singh, Anand Karaj ja lavaan,
amritvela varahommik (Nitnemist eristatuna),
hukamnama päevasõna, akhand path katkestamatu
lugemine, chardi kala tõusev vaim, panj chor viis
varast ja Hola Mohalla; zarathustralus — Spenta
Mainyu püha vaim, Angra Mainyu ja Druj rahulikult
valiku õpetusena, Yasna Haptanghaiti, Vendidad
ausalt ülevaatena, Haoma Yasht traditsiooni
loona, Rashnu õigluse kaalud, Khorshed Niyayesh
päikese palve, Atash Niyayesh tule palve
(Atar ja Yazd kaardist eristatuna), Fravarane
usutunnistus, Bundahishn loomislugu, Patet
andestuspalve ja Arda Viraf teekond õpetusloona.
Mängija on 10 uuel kaardil (džainismi anuvrata
laul, Gautam Swami raas ja Janma Kalyanak
lähedase vormina; sikhi Satgur Nanak Pargateya,
Banda Singh Bahadur, Sher-E-Punjab, amritvela
simran kogumikuna, hukamnama ja akhand path
lähedase vormina ning Nanak Naam Chardi Kla);
ülejäänud 26 jäid kuulamislingiga, sest kindlat
inimhäälega lauldud salvestust ei leitud — ID-sid
ei mõeldud välja. Ajalugu ja legend on ausalt
eristatud, rahvad oma nimedega, raskem ajalugu
ja ebaõiglus rahulikult, vägivalda ei ülistata,
salajasi tseremooniadetaile ei õpetata,
olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse
kaitse“.

Kahesaja kümnes laine lisas budistlikud mantrad,
dharanid ja õpetused sügavamalt igaüks oma
kaardina (uues failis `data-156.js`): jumalused,
mantrad ja dharanid — Vajrakilaya Dorje Phurba,
Ushnisha Sitatapatra, Trailokya Vijaya,
Ekadasha-mukha Avalokiteshvara, Cintamani-cakra
Avalokiteshvara (Nyoirin Kannon, üldisest Kannon
kaardist eristatuna), Yangchenma budistlik
Sarasvati, Aparimitayur-jnana dharani (Amitayus
kaardist eristatuna), Gyalwa Gyamtso punane
Avalokiteshvara, Troma Nagmo (Chod ja Machig
Labdron kaartidest eristatuna), kollane
Dzambhala, budistlik Vaishravana (Bishamonten
kaardist eristatuna) ja Tsheringma viis pika elu
õde; suutrad, tekstid ja õpetused — Theragatha
(Therigatha kaardist eristatuna), Sutta Nipata,
Tipitaka paali kaanon (Haeinsa kohakaardist
eristatuna), Vinaya Pitaka, Abhidhamma Pitaka,
Milindapanha, Visuddhimagga ja Buddhaghosa,
Samdhinirmocana suutra, Madhyamaka Karika
(Nagarjuna isikukaardist eristatuna),
Abhidharmakosha (Asanga-Vasubandhu kaardist
eristatuna), Anattalakkhana suutra ja
Saddharma Pundarika Lootosesuutra (Nam Myoho
Renge Kyo ja Nichiren kaartidest eristatuna);
õpetajad, teed ja inimesed — Anuruddha,
Sanghamitta, Sujata (Sanatsujata kaardist
eristatuna), Bhadda Kapilani, Honen ja Shinran
puhta maa teel, nembutsu Namu Amida Butsu
(Amitabha ja Kamakura kaartidest eristatuna),
Rinzai zen, Ikkyu Sojun, Mumonkan koanid,
Shobogenzo (Dogen isikukaardist eristatuna) ja
shikantaza lihtsalt istumine (Eiheiji kaardist
eristatuna). Ajalugu ja legend on ausalt
eristatud, rahvad oma nimedega, raskem ajalugu
ja ebaõiglus rahulikult, vägivalda ei ülistata,
salajasi tseremooniadetaile ei õpetata,
olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse
kaitse“.

Kahesaja üheksas laine lisas tantra, jooga ja
siseteed sügavamalt igaüks oma kaardina
(uues failis `data-155.js`): tantra tekstid ja
traditsioonid — Spanda Nirnaya, Shiva Drishti,
Ishvara Pratyabhijna Karika, Paratrishika,
Kaulajnananirnaya, Jnana Sankalini, Niruttara,
Sammohana ja Vishvasara Tantra, Akashabhairava
Kalpa, Mantra Mahodadhi ja Kirana Agama; jooga
upanišadid — Yoga Kundalini, Yoga Tattva, Yoga
Chudamani, Dhyana Bindu, Nada Bindu, Amrita
Nada, Tejo Bindu, Kshurika, Mandalabrahmana,
Advaya Taraka, Yoga Shikha ja Brahma Vidya;
siseteede õpetajad ja mõisted — turiya ja
turiyatita, Ramakantha, Meykandar ja Shiva Jnana
Bodham, Tirumular ja Tirumandiram, Bogar siddha,
Vivekachudamani, Atma Bodha, Aparokshanubhuti,
Panchadashi (Vidyaranya raamat, jumalanna
mantrast eristatuna), Tattva Bodha, Drig Drishya
Viveka ning pati, pashu ja pasha. Ajalugu ja
legend on ausalt eristatud, rahvad oma nimedega,
raskem ajalugu ja ebaõiglus rahulikult, vägivalda
ei ülistata, salajasi tseremooniadetaile ei
õpetata, olemasolevate kaartidega duplikaate ei
tehtud. Uutes kaartides on õige vorm
„ebaõigluse kaitse“.

Kahesaja kaheksas laine lisas Puraanad ja
upapuraanad sügavamalt igaüks oma kaardina
(uues failis `data-154.js`): Skanda Puraana
khandad ja Shiva Puraana samhitad — Suta ja
Shaunaka Naimisha metsas, Maheshvara, Vaishnava,
Brahma, Nagara ja Prabhasa khanda ülevaade
(Somnathi kaardist eristatuna) ning Vidyeshvara,
Rudra, Kotirudra, Uma, Kailasa ja Vayaviya
samhita; mahatmya ja kuu-mahatmya — Kartika,
Magha, Vaishakha, Shravana ja Adhika-masa
Purushottama, Setu-mahatmya Rameshvaramis,
Halasya-mahatmya Madurais, kshetra-, nadi- ja
parvata-mahatmya ülevaated, tirtha-yatra ja
sthala-puraana ülevaated; tamili puraana ja
bhakti tekstid ning vrata-katha ja saptaha —
Periyapuranam ja Sekkizhar, Thirumurai ülevaade,
Tevaram ja muvar, Manikkavachagar Tiruvasagam,
Nalayira Divya Prabandham, Azhvar pasuram,
Thiruvilaiyadal Madurais, Bhagavata saptaha,
Devi Bhagavata saptaha, Satyanarayana katha
Skanda Puraanast (vrata ülevaatest eristatuna),
ekadashi katha ülevaade ja Vaibhava Lakshmi
vrata katha. Ajalugu ja legend on ausalt
eristatud, rahvad oma nimedega, raskem ajalugu
ja ebaõiglus rahulikult, vägivalda ei ülistata,
salajasi tseremooniadetaile ei õpetata,
olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Kahesaja seitsmes laine lisas Gita, eeposed ja
õpetuslood sügavamalt igaüks oma kaardina
(uues failis `data-153.js`): Gita salmid — 2.16,
2.70 ookean, 3.42, 4.24, 5.22, 6.29, 7.19, 8.5,
9.27, 10.8, 12.12 ja 18.61; Mahabharata ja
eepose õpetuslood — Vidula ja Sanjaya, Manki
Kama Gita, Bodhya kuus õpetajat, Ajagara ja
Prahlada, Ruru ja Pramadvara, Chyavana ja
Sukanya, Dilipa ja Nandini, Raghu ja Kautsa,
Shuka ja Janaka, Vyasa ja Shuka, Sanatsujata ja
Markandeya õpetus Yudhishthirale; Ramayana ja
õpetuslood — Valmiki Maa Nishada, Narada ja
Valmiki küsimused, Sumitra nõuanne, Sita
tuleproov ausalt, Rama ja Sugriva sõprus, Jatayu
vabanemine, Hanuman ja Sita juukse-ehe, Lankini,
Lakshmana ja Sanjeevani, Arjuna ahastus,
Panchatantra ja Hitopadesha. Ajalugu ja legend
on ausalt eristatud, raskem ajalugu ja ebaõiglus
rahulikult, vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides
on õige vorm „ebaõigluse kaitse“.

Kahesaja kuues laine lisas Veda, upanišadid ja
varased tekstid sügavamalt igaüks oma kaardina
(uues failis `data-152.js`): Rigveda sügavamalt —
Dyaus Pita, Vishvedevas, Kshetrapati, Apri hümnid,
Lopamudra ja Agastya vestlus, Pururavas ja Urvashi
vestlus, Yama ja Yami vestlus, Suryaa pulmahümn,
Bharati, Dirghatamas, Kakshivan ja Kutsa;
upanišadide vestlused ja õpetused — Dadhyanch,
Shunahshepa, Kavasha Ailusha, Ushasti Chakrayana,
Kahola Kaushitaki, Ashvapati Kaikeya, Pravahana
Jaivali, Sanatkumara ja Narada Bhuma, Dahara-vidya,
Antaryamin, Udgitha ja Brahma Sutra algus;
varased tekstid ja shakha harud — Shakala ja
Bashkala Rigveda, Kapishthala, Taittiriya ja Kanva
Samhita, Kauthuma, Ranayaniya ja Jaiminiya
Samaveda, Shaunaka Atharvaveda, Shadvimsha,
Samavidhana ja Vamsha Brahmana. Ajalugu ja legend
on ausalt eristatud, raskem ajalugu ja ebaõiglus
rahulikult, vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud (Maitrayani Samhita
oli juba olemas ja asendati Kapishthala
Samhitaga). Uutes kaartides on õige vorm
„ebaõigluse kaitse“.

Kahesaja viies laine lisas hingamise, hommiku,
õhtu ja sisemise rahu sügavamalt igaüks oma
kaardina (uues failis `data-151.js`): hingamine
elus — kõndides, metsas, mere ääres, vihmas, enne
kõnet, vihastudes paus enne vastust, nuttes,
lauldes, lapsega koos, külmas õhus, trepist üles
ja kodutöid tehes; hommik — Pratah-kala
hommikuaeg, vaikne istumine, päevakavatsus, akna
avamine, jalutuskäik, tänu kehale, palve lastele,
vaikne hommik enne teisi, esimene samm õue,
riietumine tänuga, koti pakkimine ja loomade
toitmine; õhtu ja sisemine rahu — Sayam-kala
õhtuaeg, Madhyahna keskpäeva paus, Ardharatri
kesköö, õhtune teetass, päeva ülevaade, pesemine,
lugemine, muusika kuulamine, tänukiri, sisemine
rahu tormis, rahu südames ja une-eelne hingamine
voodis. Hingamine on kaartidel tunde järgi ja
ilma pingeta. Rahvad on kirjutatud oma nimedega,
ajalugu ja legend ausalt eristatud, raskem ajalugu
ja ebaõiglus rahulikult, vägivalda ei ülistata,
salajasi tseremooniadetaile ei õpetata,
olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Kahesaja neljas laine lisas elusituatsioonid
sügavamalt igaüks oma kaardina (uues failis
`data-150.js`): kodu ja pere igapäev — kodu
korrastamine, vana asja parandamine, kadunud asja
otsimine, elektrikatkestuse küünlaõhtu, vihmane päev
kodus, talveks valmistumine, kingituse tegemine oma
kätega, pere mälestuste õhtu, vanaema külastamine,
lapsega koos töö aias, naabrile abi pakkumine ja
vaikne õhtu ilma ekraanita; töö, õppimine ja raha
ausalt — esimene tööpäev uues kohas, raske vestlus
töö juures, kuu lõpu raha väärikalt, käsitöö
valmimine, õpetaja tänamine, raamatu lõpetamise
õhtu, tööriista rike, turul aus kauplemine, aia saagi
jagamine, vabatahtlik töö kogukonnas, ameti õppimine
meistri kõrval ja suure töö lõpetamine; sisemine tee
ja aasta ring — iseendale andestamine, rahutu südame
õhtu, palverännaku algus jalgsi, mäele tõusmine, jõe
ääres istumine, noorkuu kavatsus, talvine pööripäev
kodus, kevadine esimene lill, sügisene lehtede
langemine, vana sõbra kohtumine aastate järel, üksi
söömine väärikalt ja pika tee kõndimine koju.
Rahvad on kirjutatud oma nimedega, ajalugu ja legend
ausalt eristatud, raskem ajalugu ja ebaõiglus
rahulikult, vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides on
õige vorm „ebaõigluse kaitse“.

Kahesaja kolmas laine lisas naised, emad, tüdrukud
ja naiste hääled sügavamalt igaüks oma kaardina
(uues failis `data-149.js`): India naised —
Mangayarkkarasiyar, Thilakavathiyar, Velliveedhiyar,
Bhadda Kundalakesa, Bhamati, Panna Dhai, Tarabai
Bhonsle, Jahanara Begum, Mata Sulakhni, Gangubai
Hangal, Siddheswari Devi ja Margam Kali naised;
maailma naishääled — Kassia, Li Qingzhao, Munojat
Yoʻlchiyeva, Maryam Mursal, Aziza Brahim, Mari
Boine, Nina Matviyenko, Susana Baca, Luzmila
Carpio, Joanne Shenandoah, Ruby Hunter ja Maisey
Rika; tüdrukud, vanaemad ja naiste ringilaulud —
eesti kiigelaul, seto pruudiitk, ukraina haivka,
läti daina, soome kehtolaulu, Bistritsa vanaemad,
tamili thalattu, jhumar, Bonalu naised, jaapani
komoriuta, kasahhi besik zhyry ja maoori oriori.
Rahvad on kirjutatud oma nimedega, ajalugu ja legend
ausalt eristatud, raskem ajalugu ja ebaõiglus
rahulikult, vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides on
õige vorm „ebaõigluse kaitse“.

Kahesaja teine laine lisas looduse, jõed, mäed ja
puud sügavamalt igaüks oma kaardina (uues failis
`data-148.js`): jõed — Gomati, Saryu, Barak, Kopili,
Dhansiri, Kameng, Siang, Dibang, Pranahita, Eufrat,
Jordan ja Zambezi; mäed ja metsad — Machhapuchhre,
Lhotse, Kenya mägi, Mont Blanc, Matterhorn, Olympos,
Etna, Sinai mägi, Atlase mäed, Altai mäed, Lääne-Ghatid
ja Silent Valley; puud — amla, arjuna, mango,
kookospalm, oliivipuu, seeder, tamm, kask, pihlakas,
kadakas, kauri ja pohutukawa. Rahvad on kirjutatud oma
nimedega, ajalugu ja legend ausalt eristatud, raskem
ajalugu ja ebaõiglus rahulikult, vägivalda ei ülistata,
salajasi tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides on
õige vorm „ebaõigluse kaitse“.

Kahesaja esimene laine lisas pühad läbi aasta
sügavamalt igaüks oma kaardina (uues failis
`data-147.js`): India aasta ring — Poila Boishakh,
Ashokashtami, Sita Navami, Hariyali Teej, Rishi
Panchami, Ananta Chaturdashi, Mahalaxmi Vrat,
Ayudha Puja, Kojagari Lakshmi Puja, Govatsa
Dwadashi, Balipadyami ja Mauni Amavasya;
piirkondlikud pühad — Poush Parbon, Prathamastami,
Manabasa Gurubar, Bali Jatra, Baha Parab, Mage
Porob, Madai püha, Bwisagu, Sajibu Cheiraoba,
Yaoshang, Ningol Chakouba ja Gaan Ngai; maailma
aasta ring — Tanabata, Hinamatsuri, Shichi-Go-San,
Kesk-sügise püha, Dongzhi, ramadaan, Eid al-Fitr,
Mawlid, jõulud, lihavõtted, Lucia päev ja Samhain.
Rahvad on kirjutatud oma nimedega, ajalugu ja legend
ausalt eristatud, raskem ajalugu ja ebaõiglus
rahulikult, vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides on
õige vorm „ebaõigluse kaitse“.

Saja üheksakümne kaheksas laine lisas templid, pühad
linnad ja palverännaku Indias sügavamalt igaüks oma
kaardina (uues failis `data-144.js`): põhja ja
Himaalaja — Sapta Puri seitse püha linna ülevaade,
Hadimba tempel Manalis, Masrur kivitemplid,
Triyuginarayan, Katarmal päikesetempel, Patal
Bhuvaneshwar, Shiv Khori koobas, Kapal Mochan
Yamunanagaris, Ukhimath, Guptkashi Vishwanath,
Panch Badri ülevaade ja Gurudwara Bangla Sahib
Delhis; kesk, lääs ja ida — Ashtavinayak ülevaade,
Aundha Nagnath, Trinetra Ganesh Ranthambore
kindluses, Abhaneri Harshat Mata ja Chand Baori,
Bhoramdeo, Sirpuri Lakshmana tempel, Chitrakote
juga Bastaris, Gangasagar ja Kapil Muni, Bakreswar
Mahishmardini, Ramachandi Konarki lähedal,
Patneswari Odisha Patnas ja Kanak Durga
Chilkigarhi metsas; lõuna — Arasavalli
päikesetempel, Yadagirigutta Lakshmi Narasimha,
Chilkur Balaji, Oachira Parabrahma, Sivagiri ja
Sree Narayana Guru, Mammiyur Shiva, Taliparamba
Rajarajeshwara, Thirunelli Vishnu, Kadri
Manjunatha ja Mangaladevi Mangalurus, Idagunji
Ganapati ja Arupadaiveedu Murugani kuue kodu
ülevaade. Rahvad on kirjutatud oma nimedega,
ajalugu ja legend ausalt eristatud, raskem ajalugu
ja ebaõiglus rahulikult, vägivalda ei ülistata,
salajasi tseremooniadetaile ei õpetata,
olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Saja üheksakümne kolmas laine lisas Okeaania sügavamalt
igaüks oma kaardina (uues failis `data-139.js`):
Austraalia — Ballarat, Sunshine Coast, Mackay,
Rockhampton, Bunbury, Geraldton, Albany, Mildura,
Port Augusta, Whyalla, Devonport ja Burnie;
Uus-Meremaa — Palmerston North, Hastings, Masterton,
Timaru, Blenheim, Greymouth, Kaitaia, Kerikeri,
Waiheke, Taupō, Wānaka ja Kaikōura; Vaikse ookeani
saared — Labasa, Levuka, Sigatoka ja Savusavu
Fidžis, Haʻapai Tongas, Malekula Vanuatus, Rabaul
Papua Uus-Guineas, Betio Kiribatis, Koror Palaus,
Lifou Uus-Kaledoonias, Salelologa Sāmoas ja Mangaia
Cooki saartel.
Rahvad on kirjutatud oma nimedega, ajalugu ja legend
ausalt eristatud, raskem ajalugu ja ebaõiglus
rahulikult, vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides on
õige vorm „ebaõigluse kaitse“.

Saja üheksakümne teine laine lisas Ameerika sügavamalt
igaüks oma kaardina (uues failis `data-138.js`):
Põhja-Ameerika — Edmonton, Saskatoon, Regina ja
Yellowknife Kanadas ning Tulsa, Wichita, Omaha,
Des Moines, Cincinnati, Columbus Ohios, Grand Rapids
ja Providence Ameerika Ühendriikides; Mehhiko ja
Kariibid — Hermosillo, Chihuahua linn, Durango, León
Guanajuatos, Aguascalientes, San Luis Potosí,
Tampico, Villahermosa, Campeche ja Chetumal Mehhikos
ning Santiago de los Caballeros Dominikaani
Vabariigis ja Ponce Puerto Ricos; Lõuna-Ameerika —
Barranquilla, Bucaramanga, Pereira ja Pasto
Colombias, Ambato ja Loja Ecuadoris, Chiclayo, Piura
ja Huancayo Peruus, Cochabamba ja Santa Cruz de la
Sierra Boliivias ning Antofagasta Tšiilis. Rahvad on
kirjutatud oma nimedega, ajalugu ja legend ausalt
eristatud, raskem ajalugu ja ebaõiglus rahulikult,
vägivalda ei ülistata, salajasi tseremooniadetaile ei
õpetata, olemasolevate kaartidega duplikaate ei
tehtud. Uutes kaartides on õige vorm „ebaõigluse
kaitse“.

Kahesaja kolmeteistkümnes laine lisas kristlikud,
juudi ja islami palved ja laulud sügavamalt
igaüks oma kaardina (uues failis `data-159.js`):
kristlikud — Veni Sancte Spiritus, Alma
Redemptoris Mater, Ave Regina Caelorum,
Victimae Paschali Laudes, Lauda Sion
Salvatorem, Adoro Te Devote, O Salutaris
Hostia, Christus Vincit, Dona Nobis Pacem,
Bless the Lord (Taizé), Epouro kopti kiituslaul
ja Shen Khar Venakhi gruusia kirikulaul;
juudi — Baruch She'amar, Yishtabach, Nishmat
Kol Chai, Elohai Neshamah, Asher Yatzar,
Ve'ahavta, Vayechulu, Eshet Chayil, Yedid
Nefesh, D'ror Yikra, Yah Ribon Olam ja Mi
Chamocha; islami — Ad-Duha, Ash-Sharh ja
At-Tin suura, Al-Hashri viimased salmid, Rabbi
zidni ilma, reisiduua, ärkamisduua, une-eelne
duua, söögijärgne duua, Inna lillahi (Astaghfirullah
oli juba olemas ja asendati), Eid takbir ja
Salawat Ibrahimiyya. Mängija on 31 uuel kaardil
kontrollitud inimhäälega salvestusena, lähedased
vormid ja kogumikud pealkirjas ausalt märgituna;
ülejäänud 5 jäid kuulamislingiga, sest kindlat
inimhäälega lauldud salvestust ei leitud — ID-sid
ei mõeldud välja. Ajalugu ja legend on ausalt
eristatud, rahvad oma nimedega, raskem ajalugu
ja ebaõiglus rahulikult, vägivalda ei ülistata,
salajasi tseremooniadetaile ei õpetata,
olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse
kaitse“.

Kahesaja neljateistkümnes laine lisas India
piirkonnad sügavamalt igaüks oma kaardina
(uues failis `data-160.js`): põhja ja lääs —
bhangra Punjabist, saang Haryanast, Tejaji ja
Kesariya Balam Rajasthanist, Bhoja Bhagat
Gujaratist, powada ja lavani Maharashtrast,
mando Goast, jhoda Uttarakhandist, nati
Himachalist ning rouf ja chakri Kashmirist;
ida ja kesk — bhatiali ja jhumur Lääne-Bengalist,
daskathia ja Dalkhai Odishast, ojapali Assamast,
Dimasa rahva Busu Dima, Magahi jhumar Biharist,
Munda rahva jadur Jharkhandist, Raut nacha
Chhattisgarhilt, Malwi fag Madhya Pradeshist
ning Braj rasiya ja birha Uttar Pradeshist;
lõuna ja saared — Kandar Anubhuti, Abhirami
Anthadhi ja Vinayagar Agaval Tamil Nadust,
Jnanappana ja Harinama Keerthanam Keralast,
Akkamahadevi vachana ja Shishunala Sharif
Karnatakast, Kshetrayya padam ja Vemana
Andhrast, Ramadasu Telanganast, Bharathiyar
Puducherryst ning Agatti jeseri Lakshadweepilt.
Mängija on 29 uuel kaardil kontrollitud
inimhäälega salvestusena, lähedased vormid ja
kogumikud pealkirjas ausalt märgituna; ülejäänud
7 jäid kuulamislingiga, sest kindlat inimhäälega
lauldud salvestust ei leitud — ID-sid ei mõeldud
välja. Ajalugu ja legend on ausalt eristatud,
rahvad oma nimedega, raskem ajalugu ja ebaõiglus
rahulikult, vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud (kolm esialgset
kandidaati asendati, sest teemad olid kogumikus
juba olemas). Uutes kaartides on õige vorm
„ebaõigluse kaitse“.

Kahesaja viieteistkümnes laine lisas Nepali,
Bhutani, Tiibeti ja Himaalaja sügavamalt igaüks
oma kaardina (uues failis `data-161.js`): Nepal —
Gunla newarite püha kuu, sarangi ja gaine
lauljad, lok dohori, Janai Purnima, Dashaini
tika ja jamara, Tamu Lhosar Gurungi rahval,
Sonam Lhosar Tamangi rahval, Sakela Udhauli ja
Ubhauli Kirat Rai rahval, Teej Nepali naistel,
Tharu maghauta, Maithili jhumar ja Bhojpuri lok
geet Nepali Terais; Bhutan — tsangmo
värsivahetus, lozey ballaad, atsara kloun, cham
maskitants, Thangtong Gyalpo sillad, Merak ja
Sakteng brokpa rahval, Bumthangi neli orgu,
ngalop ja sharchhop rahvas, monpa Nabji ja
Korphus, Gomphu Kora ning thongdrel suurrull;
Tiibet ja Himaalaja — Gesari eepos, Ache Lhamo
ooper, thangka maal, mani kivid, Nar Phu org,
Rolwalingi org, Ganesh Himal, Thame ja Lukla
sherpa külad, Khami ja Amdo laulud ning Tsumi
org. Mängija on 23 uuel kaardil kontrollitud
inimhäälega salvestusena, lähedased vormid ja
kogumikud pealkirjas ausalt märgituna; ülejäänud
13 jäid kuulamislingiga, sest kindlat inimhäälega
lauldud salvestust ei leitud — ID-sid ei mõeldud
välja. Ajalugu ja legend on ausalt eristatud,
rahvad oma nimedega, raskem ajalugu ja ebaõiglus
rahulikult, vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides
on õige vorm „ebaõigluse kaitse“.

Kahesaja kuueteistkümnes laine lisas Kagu-Aasia
sügavamalt igaüks oma kaardina (uues failis
`data-162.js`): Myanmar, Tai, Laos ja Kambodža —
chinlone ringimäng, longyi, Pyin Oo Lwin,
ramwong, luk thung, fon lep küüntants, baci
hingede sidumine, lam saravane, That Dam
Vientiane'is, pinpeat orkester, romvong ja yike;
Vietnam ja Indoneesia — ca tru, nha nhac Hue's,
don ca tai tu, tuong ooper, dangdut, angklung
Sundas, sasando Rotel, gambang kromong ja lenong
Betawil, jaranan Jaaval, poco-poco ja kebaya;
Malaisia, Filipiinid ja Mekong — joget, zapin,
boria Penangis, mak yong Kelantanis, pandanggo,
kuratsa, maglalatik, carinosa, pangalay tausug
rahval, gangsa kalinga rahval, khmer krom
Mekongi deltas ja khan tok Lanna külalislahkus.
Mängija on 24 uuel kaardil kontrollitud
inimhäälega salvestusena, lähedased vormid ja
kogumikud pealkirjas ausalt märgituna; ülejäänud
12 jäid kuulamislingiga, sest kindlat inimhäälega
lauldud salvestust ei leitud — ID-sid ei mõeldud
välja. Ajalugu ja legend on ausalt eristatud,
rahvad oma nimedega, raskem ajalugu ja ebaõiglus
rahulikult, vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides
on õige vorm „ebaõigluse kaitse“.

Kahesaja seitsmeteistkümnes laine lisas Ida-Aasia
sügavamalt igaüks oma kaardina (uues failis
`data-163.js`): Hiina — Namo Amituofo, Wangsheng
Zhou, Qingjing Jing, Zaojun köögijumal, Tudi Gong,
Chenghuang, Zhong Kui, Menshen uksejumalad, Pumen
Pin, Xin Jing, Da Bei Zhou ja Sanqing; Jaapan —
Soran bushi, Akita Kanto matsuri, Morioka Sansa
odori, Yamagata Hanagasa odori, Gujo odori, Kochi
Yosakoi matsuri, Kotohira ja Konpira fune fune,
Usa Jingu, Munakata Taisha, Amami shimauta,
Yaeyama Asadoya yunta ja Miyako Togani ayagu;
Korea, Taiwan, Mongoolia ja Amuur — Samsin
Halmoni, Chilseong, Yongwang, Sansin, amisite
Ilisin, atayalite Gaga, paiwanite Maljeveq, tsou
Mayasvi, biyelgee, altargana, Burkhan Khaldun ja
hezhen rahvas. Mängija on 28 uuel kaardil kontrollitud
inimhäälega salvestusena, lähedased vormid ja
kogumikud pealkirjas ausalt märgituna; ülejäänud
8 jäid kuulamislingiga, sest kindlat inimhäälega
lauldud salvestust ei leitud — ID-sid ei mõeldud
välja. Ajalugu ja legend on ausalt eristatud,
rahvad oma nimedega, raskem ajalugu ja ebaõiglus
rahulikult, vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides
on õige vorm „ebaõigluse kaitse“.

Kahesaja kaheksateistkümnes laine lisas Kesk-Aasia,
Iraani, Afganistani ja Pakistani sügavamalt igaüks
oma kaardina (uues failis `data-164.js`): Kesk-Aasia
— aitys, zhyrau, akyn, lazgi, katta ashula, maddoh,
karakalpakide duwtar, shyrdak, shanyrak, chakan,
dunganid ja turkmeeni göl-mustrid; Iraan — haft-sin,
sizdah bedar, korsi, qanat, badgir, zurkhaneh,
taazieh, qashqai, bakhtiari, gilakid, talõšid ja
kurdid Iraanis; Afganistan ja Pakistan — hazarad,
nuristani keeled, burushaski, wakhi, khowar, shina,
brahui, balochi laul, saraiki kafi, sindhi kafi ja
Shah Jo Risalo, Sohni Mahiwal ja Sassi Punnu.
Mängija on 28 uuel kaardil kontrollitud inimhäälega
salvestusena, lähedased vormid ja kogumikud pealkirjas
ausalt märgituna; ülejäänud 8 jäid kuulamislingiga,
sest kindlat inimhäälega lauldud salvestust ei
leitud — ID-sid ei mõeldud välja. Ajalugu ja legend
on ausalt eristatud, rahvad oma nimedega, raskem
ajalugu ja ebaõiglus rahulikult, vägivalda ei
ülistata, salajasi tseremooniadetaile ei õpetata,
olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Kahesaja üheksateistkümnes laine lisas Araabia maad,
Türgi ja Kaukasuse sügavamalt igaüks oma kaardina
(uues failis `data-165.js`): Araabia maad — mawwal,
muwashshah, zajal, ardah, ayyalah, fijiri, sawt,
samri, nabati luule, qanun, tarab ja maqam; Türgi —
ilahi, nefes, aşık/ozan, türkü, bozlak, halay,
zeybek, karşılama, fasıl, şarkı, davul-zurna ja
kaval; Kaukasus — duduk, ashugh, sharakani,
Komitas, Sayat-Nova, kochari, balaban, meykhana,
yallı, supra ja tamada, Mravalzhamieri ja lezginka.
Mängija on 29 uuel kaardil kontrollitud inimhäälega
salvestusena, lähedased vormid ja kogumikud pealkirjas
ausalt märgituna; ülejäänud 7 jäid kuulamislingiga,
sest kindlat inimhäälega lauldud salvestust ei
leitud — ID-sid ei mõeldud välja. Ajalugu ja legend
on ausalt eristatud, rahvad oma nimedega, raskem
ajalugu ja ebaõiglus rahulikult, vägivalda ei
ülistata, salajasi tseremooniadetaile ei õpetata,
olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Kahesaja kahekümnes laine lisas Euroopa sügavamalt
igaüks oma kaardina (uues failis `data-166.js`):
põhi ja lääs — saamide joik, Norra stev, Taani
folkevise, karjala itkuvirsi, iiri sean-nós, šoti
puirt à beul, walesi penillion, bretooni gwerz, baski
bertso, galicia alalá, astuuria tonada ja Sardiinia
cantu a tenore; kesk ja ida — poola oberek, tšehhi
dudy, slovaki fujara, ungari magyar nóta, horvaadi
klapa, serbia gusle, bosnia sevdalinka, albaania
iso-polifoonia, bulgaaria gaida, rumeenia doina,
ukraina kobzar ja leedu sutartinė; lõuna ja Vahemeri
— andaluusia copla ja saeta, aragoni jota, kreeka
dimotika ja kleftika, küprose tsiattista, malta
għana, oksitaani trubaduuride canso, katalaani
havanera, valencia albaes, sitsiilia cuntu ja murcia
cuadrilla. Mängija on 31 uuel kaardil kontrollitud
inimhäälega salvestusena, lähedased vormid ja
kogumikud pealkirjas ausalt märgituna; ülejäänud 5
(itkuvirsi-karjala, puirt-a-beul-soti, alala-galicia,
slovaki-fujara, cuadrilla-murcia) jäid
kuulamislingiga, sest kindlat inimhäälega lauldud
salvestust ei leitud — ID-sid ei mõeldud välja.
Ajalugu ja legend on ausalt eristatud, rahvad oma
nimedega, raskem ajalugu ja ebaõiglus rahulikult,
vägivalda ei ülistata, salajasi tseremooniadetaile ei
õpetata, olemasolevate kaartidega duplikaate ei
tehtud. Uutes kaartides on õige vorm „ebaõigluse
kaitse“.

Kahesaja kolmekümne kuues laine lisas puranad
sügavamalt igaüks oma kaardina
(uues failis `data-182.js`): Bhagavata lood —
Jaya ja Vijaya Vaikuntha väravas, Narada eelmine
sünd, Priyavrata, Uttanapada ja Suniti, Ila ja
Sudyumna, Kartavirya Arjuna, Agnidhra ja
Purvachitti, Nabhi ja Merudevi, Balarama ja
Yamuna, Nahusha Indra troonil, Sharyati ja
Sukanya ning Svayambhuva Manu ja Shatarupa;
Shiva, Skanda, Markandeya ja Devi Bhagavata
lood — Shilada ja Nandi, Daruka mets ja Supriya,
kuningas Vipashchit, prints Sudarshana, Dadhichi,
Agastya ja Vindhya, Surapadma, Valli pulm,
Devasena pulm, Satyavrata, Manidvipa ning
Shumbha ja Nishumbha; teised puranad — Vayu
Purana ülevaade ja Shiva Pashupati, Kurma
Purana Lakshmi sünd, Matsya Purana Narmada
ülistus, Garuda Purana Vishnu nime ülistus,
Agni Purana Ramayana lühidalt, Bhavishya Purana
Kaliyuga ausalt, Linga Purana Shiva kujud,
Brahmanda Purana Hayagriva ja Agastya, Brahma
Purana Krishna lood, Varaha Purana Bhudevi
vestlus ning Vamana Purana Trivikrama sammud.
Mängija on 22 uuel kaardil kontrollitud
inimhäälega salvestusena, lähedased vormid ja
kogumikud pealkirjas ausalt märgituna;
ülejäänud 14 jäid kuulamislingiga, sest kindlat
inimhäälega lauldud salvestust ei leitud —
ID-sid ei mõeldud välja. Ajalugu ja legend on
ausalt eristatud, rahvad oma nimedega, raskem
ajalugu ja ebaõiglus rahulikult, vägivalda ei
ülistata, salajasi tseremooniadetaile ei
õpetata, olemasolevate kaartidega duplikaate ei
tehtud. Uutes kaartides on õige vorm „ebaõigluse
kaitse“.

Kahesaja kolmekümne seitsmes laine lisas tantra,
jooga ja siseteed sügavamalt igaüks oma kaardina
(uues failis `data-183.js`): tantra mõisted —
Shabda-Brahma ja sphota, Kašmiri kolm teed
(Shambhavopaya, Shaktopaya, Anavopaya),
Panchakritya viis tegu, maya viis katet,
kolm mala sidet, kolm granthi sõlme,
bhuta-shuddhi ausalt, iccha-jnana-kriya kolm
väge, samaya tantra, Dashanami kümme nime,
Navanath üheksa Nathat ja 84 mahasiddhat;
jooga tekstid — Yoga Sutra salmid 1.30, 1.31,
2.16, 2.35, 2.36, 2.39, 2.40, 2.47 ja 3.56
ning Siddha Siddhanta Paddhati, Yoga Bija ja
Dattatreya Yoga Shastra; siseteede õpetajad —
Matsyendranath, Gorakhnath, Vivekananda ja
raja-jooga, Ramalinga Vallalar, Lahiri
Mahasaya, Yukteswar, Mahavatar Babaji
legendina ausalt, Yogananda, Aurobindo,
Sivananda, Ramana Maharshi eneseuurimine ja
Nisargadatta. Mängija on 25 uuel kaardil
kontrollitud inimhäälega salvestusena, lähedased
vormid ja kogumikud pealkirjas ausalt
märgituna; ülejäänud 11 jäid kuulamislingiga,
sest kindlat inimhäälega lauldud salvestust ei
leitud — ID-sid ei mõeldud välja. Ajalugu ja
legend on ausalt eristatud, salajasi
pühitsusdetaili ei õpetata, raskem ajalugu ja
ebaõiglus rahulikult, vägivalda ei ülistata,
olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse
kaitse“.

Kahesaja kolmekümne kaheksas laine lisas
budistlikud tekstid ja laulud sügavamalt igaüks
oma kaardina (uues failis `data-184.js`):
varased tekstid — Digha, Majjhima, Samyutta,
Anguttara ja Khuddaka Nikaya, Udana hüüatused,
Itivuttaka, Patisambhidamagga, Aryashura
Jatakamala, Ashvaghosha Buddhacarita, Mahavastu
ja Divyavadana; Mahayana suutrad ja traktaadid
— Ratnakuta kogumik, Tathagatagarbha suutra,
Shrimaladevi lõvimöire, Dashabhumika kümme
astet, Pratyutpanna Samadhi, Kanmuryoju
vaatlemise suutra, Ratnagotravibhaga,
Shraddhotpada, Bodhisattvabhumi,
Mahayanasutralankara, Madhyantavibhanga ja
Dignaga loogika; teed ja õpetajad — neli
piiritut brahmavihara, viis ettekirjutust,
uposatha kaheksa ettekirjutust, kinhin
kõndmeditatsioon, sesshin vaikne retriit,
kümme härga, enso ring, Bankei sündimata
meel, Linji Yixuan, Zhaozhou / Joshu, Wonhyo
hwajaeng ja Xuanzang palverändur. Mängija on
12 uuel kaardil kontrollitud inimhäälega
salvestusena, lähedased vormid ja kogumikud
pealkirjas ausalt märgituna; ülejäänud 24 jäid
kuulamislingiga, sest kindlat inimhäälega
lauldud salvestust ei leitud — ID-sid ei
mõeldud välja. Ajalugu ja legend on ausalt
eristatud, autorluse kahtlused ausalt
märgitud, rahvad oma nimedega, raskem ajalugu
ja ebaõiglus rahulikult, vägivalda ei
ülistata, salajasi tseremooniadetaile ei
õpetata, olemasolevate kaartidega duplikaate
ei tehtud. Uutes kaartides on õige vorm
„ebaõigluse kaitse“.

Kahesaja kolmekümne üheksas laine lisas
džainismi, sikhismi ja zoroastrismi sügavamalt
igaüks oma kaardina (uues failis `data-185.js`):
džainism — Marudevi, Ambika yakshini,
Dwadash Anupreksha kaksteist mõtisklust, Shat
Dravya kuus alust, Loka ja Aloka, Guna Sthana
neliteist astet, Kashaya neli kirge, Avashyaka
kuus kohustust, Ayambil paast, Akshaya Tritiya
džainidel, Bhadrabahu ja Chandragupta ning
Shrimad Rajchandra Atmasiddhi; sikhism —
shabad kirtan, Gurpurab pühad, Chaar
Sahibzaade, Amrit Sanchar ülevaade, sangat
kogudus, dasvandh jagamine, nagar kirtan, Sidh
Gosht, janamsakhi, Baba Deep Singh, karah
prasad ja gurdwara uks kõigile; zoroastrism —
Visperad, Yasna talitus, Yashtid ülevaade,
Zarathustra elu, Mah Niyayesh, Avan Niyayesh,
Doa Nam Setayashne, Muktad ja Farvardigan,
Chak Chak ja Pir-e Sabz, viis gahi palveaega,
zoroastristid Iraanis täna ning parsud Mumbais
täna. Mängija on 14 uuel kaardil kontrollitud
inimhäälega salvestusena, lähedased vormid ja
kogumikud pealkirjas ausalt märgituna;
ülejäänud 22 jäid kuulamislingiga, sest kindlat
inimhäälega lauldud salvestust ei leitud —
ID-sid ei mõeldud välja. Ajalugu ja legend on
ausalt eristatud, rahvad oma nimedega, raskem
ajalugu ja ebaõiglus rahulikult, vägivalda ei
ülistata, salajasi tseremooniadetaile ei
õpetata, olemasolevate kaartidega duplikaate
ei tehtud. Uutes kaartides on õige vorm
„ebaõigluse kaitse“.

Kahesaja neljakümnes laine lisas sufi, bahai
ja muud teed sügavamalt igaüks oma kaardina
(uues failis `data-186.js`): sufism — Junaid
al-Baghdadi, Ibn Ata Allahi Hikam, Qadiriyya
ord, Inayat Khan ja universaalne sufism,
semazen pöörlev dervish, hadra kogunemine,
urs pühaku mälestus, dargah pühapaik, ney
pill, daf raamtrumm, Issaoua Marokos ja
Layene Senegalis; bahai — Gleanings valikud,
hundi pojale kiri, Ahmadi tahvel, Ülemaailmne
Õigluse Maja, Asja Käed, palvekoosolek,
õpiring ja Ruhi, noortegrupp, lasteklassid,
rasside ühesus, naiste võrdsus ja iseseisev
uurimine; muud teed — quaker vaikne koosolek,
unitarian universalist, teosoofia ja
Blavatsky, antroposoofia ja Steiner,
roosiristlased, Eckankar ja HU, Seicho-no-Ie,
Oomoto, New Thought uus mõte, Asatru põhjala,
kemetic Egiptus ja druusid ausalt. Mängija on
25 uuel kaardil kontrollitud inimhäälega
salvestusena, lähedased vormid ja kogumikud
pealkirjas ausalt märgituna; ülejäänud 11
jäid kuulamislingiga, sest kindlat inimhäälega
lauldud salvestust ei leitud — ID-sid ei
mõeldud välja. Ajalugu ja legend on ausalt
eristatud, rahvad oma nimedega, raskem ajalugu
ja ebaõiglus rahulikult, vägivalda ei
ülistata, salajasi tseremooniadetaile ei
õpetata, olemasolevate kaartidega duplikaate
ei tehtud. Uutes kaartides on õige vorm
„ebaõigluse kaitse“.

Kahesaja neljakümne esimene laine lisas kristluse,
judaismi ja islami sügavamalt igaüks oma kaardina
(uues failis `data-187.js`): kristlus — Adeste
Fideles, Stille Nacht, Hark the Herald Angels
Sing, Joy to the World, O Holy Night, Miserere
mei (Psalm 51), De profundis (Psalm 130), Panis
Angelicus, Ave Maris Stella, Rorate Caeli, Crux
Fidelis ja Taizé „Jesus, remember me“; judaism —
Ahavat Olam, Kedushah, Modim, Shalom Rav, Adonai
Sefatai Tiftach, Hamalach Hagoel, Birkat
Habanim ning psalmid 27, 42, 84, 92 ja 126;
islam — Shahada, Iqamah, Fajri adhan,
Subhanallahi wa bihamdihi, suura Al-Quraysh
(astaghfirullah oli juba olemas), Allahumma
innaka afuwwun, Sami Allahu liman hamidah,
Subhana rabbiyal-azim/ala ning suured
Al-Kawthar, An-Nasr, Al-A'la ja Ash-Shams.
Mängija on 30 uuel kaardil kontrollitud
inimhäälega salvestusena, lähedased vormid ja
kogumikud pealkirjas ausalt märgituna, Koraani
ja palvekutsete salvestused ausalt lugemisena
märgituna; ülejäänud 6 jäid kuulamislingiga,
sest kindlat inimhäälega lauldud salvestust ei
leitud — ID-sid ei mõeldud välja. Ajalugu ja
legend on ausalt eristatud, rahvad oma nimedega,
raskem ajalugu ja ebaõiglus rahulikult,
vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides
on õige vorm „ebaõigluse kaitse“.

Kahesaja neljakümne teine laine lisas India
piirkonnad sügavamalt igaüks oma kaardina
(uues failis `data-188.js`): põhja ja lääs —
Mirza ja Sahiban Punjabist, Baba Mastnath
Rohtakist Haryanas, Baba Balak Nath Deotsidhist
ja Mahunag Karsogist Himachalis, Golu Devta
Chitaist ja Mahasu Devta Hanolist
Uttarakhandis, Devnarayan ja Beneshwar Dham
Rajasthanis, But Bhavani Arnejist ja Kalo
Dungar Kutchist Gujaratis, Biroba
Maharashtrast ja Dhalo Goa naiste lauluring;
kesk- ja idaosa — Vidisha Udayagiri Varaha
Madhya Pradeshis, Shivrinarayan ja Mainpat
Chhattisgarhis, Shukratal ja Baldeo Dauji
Uttar Pradeshis, Sultanganj Ajgaibinath ja
Mandar Parvat Biharis, Anjan Dham Gumlas
Jharkhandis, Majhighariani Rayagadast ja
Akhandalamani Aradist Odishas, Boro Maa
Naihatist ja Jalpesh Shiva Jalpaigurist
Lääne-Bengalis; lõuna ja kirre — Dikshitari
Meenakshi Me Mudam Dehi Tamil Nadust,
Omanathinkal Kidavo ja Kumaran Asani
Veenapoovu Keralast, Jagannatha Dasa
Harikathamruthasara algus Karnatakast,
Narayana Teertha Govardhana Giridhara Andhra
maalt, Dasarathi Naa Telangana Koti Ratanala
Veena Telanganast, Bhupen Hazarika Manuhe
Manuhor Babe Assamast, Soso Thami Ka Umiam
Meghalayast, Rokunga Ka Pianna Zoram Nuam
Mizoramist, Ao naga Moatsü Mong Nagalandist,
Galo Mopin ja Popir Arunachalist ning lepchade
Tendong Lho Rum Faat Sikkimist.
Mängija on 26 uuel kaardil kontrollitud
inimhäälega salvestusena, lähedased vormid ja
kogumikud pealkirjas ausalt märgituna;
ülejäänud 10 jäid kuulamislingiga, sest
kindlat inimhäälega lauldud salvestust ei
leitud — ID-sid ei mõeldud välja. Ajalugu ja
legend on ausalt eristatud, rahvad oma nimedega,
raskem ajalugu ja ebaõiglus rahulikult,
vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides
on õige vorm „ebaõigluse kaitse“ ja „mantrad“.

Kahesaja neljakümne kolmas laine lisas Himaalaja
sügavamalt igaüks oma kaardina
(uues failis `data-190.js`): Nepali Himaalaja —
Kalinchowk Bhagwati Dolakhast, Budha Subba
Dharanist, Ghode Jatra ja Pahan Charhe ning
Shikali Jatra Khokanast, Surya Binayak
Bhaktapurist, Ichangu Narayan ja Bajrabarahi
Chapagaonist Kathmandu orust, Swargadwari
Pyuthanist, Mai Pokhari Ilamist, Ropain
Asar 15 riisiistutamine, limbu Ke Lang
trummitants ja chepang rahva Chhonam
uue saagi püha; Tiibet, Bhutan, Sikkim ja
Ladakh — Shoton Lhasast, Mindroling klooster,
Garchen Rinpoche Ami Dewa laul, Chendebji
chorten ja Khoma naiste kishuthara kudumine
Bhutanist, sharchop rahva tshangla laul,
Dzongu lepcha org, Kabi Lungchok sõpruse
kivid ja lachungpa rahva laul Sikkimist,
Turtuki balti aprkoosiküla, Zangla Zanskarist
ja Hanle changpa org Ladakhist; India
Himaalaja — Nanda Devi Raj Jat ja Lilleorg
ning Om Parvat ja Joshimath Narasimha
Uttarakhandist, Shrikhand Mahadev,
Kinnaur Kailash, Triloknath Lahaulist ja
Chandratal kuujärv Himachalist, wanvun
Kashmiri pulmalaul ja Machail Mata
Kishtwarist ning Sela kuru ja Donyi-Polo
Arunachalist.
Mängija on 27 uuel kaardil kontrollitud
inimhäälega salvestusena, lähedased vormid ja
kogumikud pealkirjas ausalt märgituna;
ülejäänud 9 jäid kuulamislingiga, sest
kindlat inimhäälega lauldud salvestust ei
leitud — ID-sid ei mõeldud välja. Ajalugu ja
legend on ausalt eristatud, rahvad oma nimedega,
raskem ajalugu ja ebaõiglus rahulikult,
vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides
on õige vorm „ebaõigluse kaitse“ ja „mantrad“.

Kahesaja neljakümne neljas laine lisas loomad,
linnud ja väikesed olendid sügavamalt igaüks oma
kaardina (uues failis `data-190.js`): India —
chakravaka armastuslind, sarasa kurg, chataka
vihmalind, chakor kuulind, sarika lind, tittibha
kiivitaja, khadyota jaanimardikas, pipilika
sipelgas, urnanabhi ämblik, nakra krokodill, aja
kits ja mahisha pühvel; maailma linnud — kiivi,
kakapo, kea ja tui Aotearoast, albatross, lunn,
flamingo, jaapani kurg tancho, iibis, jäälind,
koolibri ja ketsal; väikesed olendid ja
metsaloomad — nahkhiir, rebane, hunt, ilves,
saarmas, kobras, orav, siil, jänes, mäger,
pesukaru ja lepatriinu.
Mängija on 30 uuel kaardil kontrollitud
inimhäälega salvestusena, lähedased vormid ja
kogumikud pealkirjas ausalt märgituna;
ülejäänud 6 jäid kuulamislingiga, sest
kindlat inimhäälega lauldud salvestust ei
leitud — ID-sid ei mõeldud välja. Ajalugu ja
legend on ausalt eristatud, rahvad oma nimedega,
raskem ajalugu ja ebaõiglus rahulikult,
vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides
on õige vorm „ebaõigluse kaitse“ ja „mantrad“.

Kahesaja neljakümne viies laine lisas puud,
lilled ja taimed sügavamalt igaüks oma
kaardina (uues failis `data-191.js`): India —
palasha, champaka, bakula, madhuka/mahua,
haritaki, guduchi/giloy, apamarga, arka/madar,
genda peiulill, jaba hibiscus, dhatura ja
ketaki; maailma puud — mänd, kuusk, vaher,
saar, jalakas, baobab, ginkgo, sakura
kirsipuu, õunapuu, pirnipuu, sidrunipuu ja
apelsinipuu; lilled — roos, nartsiss, tulp,
hüatsint, pojeng, krüsanteem, orhidee, liilia,
iiris, päevalill, rukkilill ja maikelluke.
Mängija on 33 uuel kaardil kontrollitud
inimhäälega salvestusena, lähedased vormid ja
kogumikud pealkirjas ausalt märgituna;
ülejäänud 3 jäid kuulamislingiga, sest
kindlat inimhäälega lauldud salvestust ei
leitud — ID-sid ei mõeldud välja. Ajalugu ja
legend on ausalt eristatud, rahvad oma nimedega,
raskem ajalugu ja ebaõiglus rahulikult,
vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides
on õige vorm „ebaõigluse kaitse“ ja „mantrad“.

Kahesaja neljakümne kuues laine lisas jõed,
järved, mered ja allikad sügavamalt igaüks oma
kaardina (uues failis `data-192.js`): India —
Sharda, Ramganga, Karmanasa, Ajay, Mayurakshi,
Indrayani, Savitri jõgi, Karwari Kali,
Shambhavi, Meenachil, Ashtamudi järv ja
Loktak järv; maailma jõed — Elbe, Oder, Ebro,
Tagus/Tejo, Po, Rhône, Loire, Thames, Severn,
Dnieper/Dnipro, Kura/Mtkvari ja Tiber;
järved, mered ja allikas — Saimaa, Inari,
Laadoga, Vänern, Bodeni järv, Garda,
Loch Ness, Windermere, Vahemeri, Egeuse meri,
Aadria meri ja Zamzami allikas.
Mängija on 21 uuel kaardil kontrollitud
inimhäälega salvestusena, lähedased vormid ja
kogumikud pealkirjas ausalt märgituna;
ülejäänud 15 jäid kuulamislingiga, sest
kindlat inimhäälega lauldud salvestust ei
leitud — ID-sid ei mõeldud välja. Ajalugu ja
legend on ausalt eristatud, rahvad oma nimedega,
raskem ajalugu ja ebaõiglus rahulikult,
vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides
on õige vorm „ebaõigluse kaitse“ ja „mantrad“.

Kahesaja neljakümne seitsmes laine lisas mäed,
saared ja pühad maastikud sügavamalt igaüks oma
kaardina (uues failis `data-193.js`): India —
Panchachuli, Hathi Parbat, Nanda Kot,
Swargarohini, Vasuki Parbat, Meru tipp
Garhwalis, Anamudi, Doddabetta, Mullayanagiri,
Kudremukh, Agasthyarkoodam ja Guru Shikhar;
Euroopa — Triglav, Musala, Gerlach, Sněžka,
Mulhacén, Aneto, Kebnekaise, Galdhøpiggen,
Halti, Hekla, Snæfellsjökull ja Ruhnu saar;
maailma saared ja maastikud — Menorca, Naxos,
Hainan, Sahhalin, Kamtšatka, Gröönimaa,
Svalbard, Tasmaania, Borneo, Luzon, Sumatra ja
Sulawesi.
Mängija on 29 uuel kaardil kontrollitud
inimhäälega salvestusena, lähedased vormid ja
kogumikud pealkirjas ausalt märgituna;
ülejäänud 7 jäid kuulamislingiga, sest
kindlat inimhäälega lauldud salvestust ei
leitud — ID-sid ei mõeldud välja. Ajalugu ja
legend on ausalt eristatud, rahvad oma nimedega,
raskem ajalugu ja ebaõiglus rahulikult,
vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides
on õige vorm „ebaõigluse kaitse“ ja „mantrad“.

Kahesaja neljakümne kaheksas laine lisas kodu,
töö, käsitöö ja igapäevaelu sügavamalt igaüks oma
kaardina (uues failis `data-194.js`): India ametid —
lohar sepp, kumhar potisepp, julaha kudujad ja
Kabir, sunar kullassepp, badhai puusepp, mochi
kingsepp ja Raidas, dhobi pesupesijad, nai
habemeajaja, mali aednik, kisan talunik, machhua
kalur ja halwai maiustusetegija; maailma käsitöö —
jaapani washi paber, kintsugi kuldparandus, tatami
matt, hiina siid Suzhou, korea onggi savinõud,
murano klaas, delft sinivalge portselan, mehhiko
talavera keraamika, peruu andide tekstiil, maroko
zellige mosaiik, türgi Iznik keraamika ja egiptuse
papüürus; Eesti ja Euroopa — Muhu tikand, Haapsalu
sall, Kihnu seelik ja käsitöö, Seto pits ja sõlg,
Saaremaa tuulikud, suitsusaun Võrumaal,
leivaküpsetamine ja leivaahi, kalavõrgu kudumine
Peipsi ääres, puupaadi ehitus, dalahäst puuhobune,
norra rosemaling ja šoti tartan.
Mängija on 22 uuel kaardil kontrollitud
inimhäälega salvestusena, lähedased vormid ja
kogumikud pealkirjas ausalt märgituna;
ülejäänud 14 jäid kuulamislingiga, sest
kindlat inimhäälega lauldud salvestust ei
leitud — ID-sid ei mõeldud välja. Ajalugu ja
legend on ausalt eristatud, rahvad oma nimedega,
raskem ajalugu ja ebaõiglus rahulikult,
vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides
on õige vorm „ebaõigluse kaitse“ ja „mantrad“.

Kahesaja neljakümne üheksas laine lisas teravilja,
saagi, toidu ja tänulikkuse sügavamalt igaüks oma
kaardina (uues failis `data-195.js`): India
teravili ja seemned — godhuma nisu, yava oder,
vrihi riisiterad, shyamaka, priyangu ja kodrava
hirss, jowar sorgo, bajra pärlhirss, ragi
sõrmushirss, makki mais, til seesam ja sarshapa
sinep; põhjamaa ja maailma saak — rukis, kaer,
tatrad, kinoa, läätsed, hernes, oad, kartul,
kapsas, kõrvits, kurk ja tomat; marjad, mesi ja
kodune toit — maasikas, mustikas, pohl, põhjamaine
jõhvikas, vaarikas, ploom, kirss, mesi, piim, või,
munad ja sool. Seeni ei kasutatud.
Mängija on 28 uuel kaardil kontrollitud
inimhäälega salvestusena, lähedased vormid ja
kogumikud pealkirjas ausalt märgituna;
ülejäänud 8 jäid kuulamislingiga, sest
kindlat inimhäälega lauldud salvestust ei
leitud — ID-sid ei mõeldud välja. Ajalugu ja
legend on ausalt eristatud, rahvad oma nimedega,
raskem ajalugu ja ebaõiglus rahulikult,
vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides
on õige vorm „ebaõigluse kaitse“ ja „mantrad“.

Kahesaja viiekümnes laine lisas päikese, kuu,
tähed ja taeva sügavamalt igaüks oma kaardina
(uues failis `data-196.js`): tähed ja varjutused —
Surya grahana päikesevarjutus, Chandra grahana
kuuvarjutus, Lubdhaka Siirius, Plejaadid, Orion,
Suur Vanker, Kassiopeia, Lõunarist, Linnutee,
Andromeeda, Magellani pilved ja Suvekolmnurk;
taevanähtused — Halley komeet, perseiidid,
geminidid, päikesehalo, kuuhalo, udu orus,
keskööpäike, polaaröö, suvine pööripäev,
kevadine ja sügisene võrdpäevsus ning täiskuu
õhtu; kuu ja tuuled — kuusirp, kasvav ja kahanev
kuu, kuldne ja sinine tund, põhja-, lõuna-, ida-
ja läänetuul, passaattuul, mistral ja siroko.
Mängija on 35 uuel kaardil kontrollitud
inimhäälega salvestusena, lähedased vormid ja
kogumikud pealkirjas ausalt märgituna;
ülejäänud 1 jäi kuulamislingiga, sest kindlat
inimhäälega lauldud salvestust ei leitud —
ID-sid ei mõeldud välja. Ajalugu ja legend on
ausalt eristatud, rahvad oma nimedega, raskem
ajalugu ja ebaõiglus rahulikult, vägivalda ei
ülistata, salajasi tseremooniadetaile ei õpetata,
olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse kaitse“
ja „mantrad“.

Kahesaja viiekümne esimene laine lisas pillid,
laulu ja tantsu sügavamalt igaüks oma kaardina
(uues failis `data-197.js`): India pillid —
esraj, dilruba, surbahar, mohan veena, vichitra
veena, shehnai, algoza, been ehk pungi, dotara,
chimta, morchang ja khanjari; maailma pillid —
djembe, koto, shamisen, erhu, gayageum, charango,
cajon, taiko, jouhikko, tagelharpa, guzheng ja
biwa; tants ja laul — bharatanatyam, kathak,
odissi, kathakali, mohiniyattam, chhau, sammi,
dandiya raas, tamasha, ghoomar, badhai ja
kolattam. Mängija on 32 uuel kaardil kontrollitud
inimhäälega salvestusena, lähedased vormid ja
kogumikud pealkirjas ausalt märgituna;
ülejäänud 4 jäid kuulamislingiga, sest kindlat
inimhäälega lauldud salvestust ei leitud —
ID-sid ei mõeldud välja. Ajalugu ja legend on
ausalt eristatud, rahvad oma nimedega, raskem
ajalugu ja ebaõiglus rahulikult, vägivalda ei
ülistata, salajasi tseremooniadetaile ei õpetata,
olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse kaitse“
ja „mantrad“.

Kahesaja viiekümne neljas laine lisas leina, mälu,
esivanemad ja hüvastijätu sügavamalt igaüks oma
kaardina (uues failis `data-200.js`): India —
pinda dana, sapindikarana, asthi visarjana,
Nachiketa ja Yama, mrityu, kala aeg, vairagya,
pitru deva, Agnishvatta pitrid, Barhishad pitrid,
atma shanti ja sadgati; maailm — Día de los
Muertos, kõigi pühakute päev, butsudan, yahrzeit,
El Male Rachamim, Requiem aeternam, Lux aeterna,
Pie Jesu, caoineadh, New Orleansi jazz-matused,
egungun ja famadihana; Eesti ja igapäevahetked —
hingedepäev, kalmuküünal, kalmistu korrastamine,
vanaema retsept, sugupuu, tühi tool, surma
aastapäev, lilled hauale, tänukiri lahkunule,
andestus lahkunule, tema laul ja leinaja
kuulamine. Mängija on 30 uuel kaardil
kontrollitud inimhäälega salvestusena, lähedased
vormid pealkirjas ausalt märgituna; ülejäänud 6
jäid kuulamislingiga, sest kindlat inimhäälega
lauldud salvestust ei leitud — ID-sid ei mõeldud
välja. Ajalugu ja legend on ausalt eristatud,
rahvad oma nimedega, raskem ajalugu ja ebaõiglus
rahulikult, vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides
on õige vorm „ebaõigluse kaitse“ ja „mantrad“.

Kahesaja viiekümne viies laine lisas raha, külluse ja ausa tasu
sügavamalt igaüks oma kaardina (uues failis `data-201.js`):
India — purushartha artha, guru dakshina tasu, dana andmine,
tyaga, samriddhi, aishvarya, punane Jambhala, Kubera
Dhanaadhipati, Lakshmi Dhana, vanijya aus kaup, rina traya
kolm võlga ja shrama phala töötasu; maailm — Fortuna, Tyche,
Plutus, Abundantia, cornucopia küllusesarv, tzedakah, zakat,
sadaqah, Kula ring, hawala, maneki-neko ja aus mõõt ja kaal;
Eesti ja igapäevahetked — aus palk, töö tänamine, arve
tasumine rahulikult, säästmine vähehaaval, jagamine naabriga,
talgud, laada aus kaup, käsitöö müük, hind ja väärtus, võla
tagastamine, kingitus ilma ootuseta ja küllus laual. Mängija
on 26 uuel kaardil kontrollitud inimhäälega salvestusena,
lähedased vormid pealkirjas ausalt märgituna; ülejäänud 10
jäid kuulamislingiga, sest kindlat inimhäälega lauldud
salvestust ei leitud — ID-sid ei mõeldud välja. Küllus on
kaartidel hoiaku, tänu ja ausa tasuna, ilma raha
lubadusteta; ajalugu ja legend on ausalt eristatud, rahvad
oma nimedega, raskem ajalugu ja ebaõiglus rahulikult,
vägivalda ei ülistata, salajasi tseremooniadetaile ei
õpetata, olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse kaitse“ ja „mantrad“.

Kahesaja viiekümne kuues laine lisas kaitse ja
ebaõigluse kaitse sügavamalt igaüks oma kaardina
(uues failis `data-202.js`): India — kalava-mauli
punane niit, buri nazar / drishti kuri silm,
nimbu-mirchi sidrun ja tšilli, tilak-kumkum,
yajnopavita püha niit, shrivatsa märk, nyaya
õiglus, daya kaastunne, gramadevata küla
jumalanna, ishta-devata valitud jumalus,
sarva-raksha kõigi kaitse ja antar-shatru
sisemised vaenlased rahulikult; maailm — Magna
Carta (punkt 40: „Kellelegi ei müü me õigust ega
õiglust, kellelegi ei keela me seda ega viivita
sellega.“), habeas corpus, varjupaik pühakojas,
varjupaigaõigus, orjuse kaotamine, Underground
Railroad, tõe ja leppimise komisjon, taastav
õigus, ombudsman, inimõiguste ülddeklaratsioon,
vägivallatu vastupanu ja kodanikuallumatus
rahulikult; igapäevahetked — kaitsering enda
ümber, rahulik „ei“ piirina, tõe rääkimine
rahulikult, tunnistaja kõrval, paberite ja
koopiate korrashoid, kuupäev ja allkiri paberil,
rahulik vastus kirjale, vaikimine enne vastust,
kaaslasega koos minek, ukse lukk ja võti, küünal
aknal ja sool lävel. Mängija on 30 uuel kaardil
kontrollitud inimhäälega salvestusena, lähedased
vormid pealkirjas ausalt märgituna; ülejäänud 6
jäid kuulamislingiga, sest kindlat inimhäälega
lauldud salvestust ei leitud — ID-sid ei mõeldud
välja. Ajalugu ja legend on ausalt eristatud,
rahvad oma nimedega, raskem ajalugu ja ebaõiglus
rahulikult, vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides
on õige vorm „ebaõigluse kaitse“ ja „mantrad“.

Kahesaja viiekümne seitsmes laine lisas puhkuse,
une, hingamise ja keha rahu sügavamalt igaüks oma
kaardina (uues failis `data-203.js`): India —
taijasa uneseisund, prajna sügava une ise,
vishrama puhkus, vishranti rahunemine, tandra
uimasus, svapna-shastra unenägude raamat,
kaya-sthairyam keha paigalolek, sankalpa
kavatsus, shrama väsimus, yoga-tandra, laya
lahustumine ja sthiti paigalolek; maailm —
siesta, shabbat puhkepäev, võrkkiik, onsen
kuumaveeallikas, soome sauna, Hypnos unejumal,
Morpheus unenägude jumal, unenäopüüdja, päevane
uinak, dolce far niente, niksen ja inemuri;
igapäevahetked — jalad seinal, õlgade
langetamine, lõua lõdvestamine, silmade
sulgemine hetkeks, lamamine murul, pilvede
vaatamine, vihma kuulamine voodis, soe tekk,
haigutamine, sügav ohe, käed kõhul hingamine
ja paus töö keskel. Mängija on 23 uuel kaardil
kontrollitud inimhäälega salvestusena, lähedased
vormid pealkirjas ausalt märgituna; ülejäänud 13
jäid kuulamislingiga, sest kindlat inimhäälega
lauldud salvestust ei leitud — ID-sid ei mõeldud
välja. Mõju on kaartidel traditsiooni ja
kogemuse keeles, ilma lubadusteta; ajalugu ja
legend on ausalt eristatud, rahvad oma nimedega,
salajasi tseremooniadetaile ei õpetata,
olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse kaitse“
ja „mantrad“.

Kahesaja viiekümne kaheksas laine lisas julguse
ja uue alguse sügavamalt igaüks oma kaardina
(uues failis `data-204.js`): India — nirbhaya
hirmutus, utsaha vaimustus, dhairya
kindlameelsus, sahasa julge samm, parakrama,
tejas sisemine sära, shaurya vaprus, udyama,
nishchaya kindel otsus, shubharambha õnnistatud
algus, pratipaksha-bhavana vastasmõtte
kasvatamine ja ekagrata ühe sihi meel; maailm —
soome sisu, jaapani nana korobi ya oki, zen-i
shoshin algaja meel, akaani sankofa, suulu
isibindi, vanaegiptuse Khepri, rooma Janus,
iiri imbolc ja misneach, ketšua ayni, maoori
manaakitanga ja okinawa nankurunaisa;
igapäevahetked — esimene samm uuele teele, uus
lehekülg tühjal lehel, otsus vaikuse järel,
alustamine väikeselt seemnest, läve ületamine,
abi küsimine, rahulik „ei“, „jah“ uuele, vea
parandamine, meele muutmine, sõna võtmine
koosolekul ja seemne külvamine kevadel. Mängija
on 27 uuel kaardil kontrollitud inimhäälega
salvestusena, lähedased vormid pealkirjas ausalt
märgituna; ülejäänud 9 jäid kuulamislingiga, sest
kindlat inimhäälega lauldud salvestust ei
leitud — ID-sid ei mõeldud välja. Ajalugu ja
legend on ausalt eristatud, rahvad oma nimedega,
raskem ajalugu ja ebaõiglus rahulikult, vägivalda
ei ülistata, salajasi tseremooniadetaile ei
õpetata, olemasolevate kaartidega duplikaate ei
tehtud. Uutes kaartides on õige vorm „ebaõigluse
kaitse“ ja „mantrad“.

Kahesaja viiekümne üheksas laine lisas tarkuse,
õppimise ja mälu sügavamalt igaüks oma kaardina
(uues failis `data-205.js`): India — smriti
mälu, dhi nägemuslik mõte, mati arukus, shruti
kuuldud ilmutus, shravana-manana-nididhyasana
kuulamine-mõtisklemine-süvenemine, guru-shishya
õpetaja ja õpilane, tarka arutlus, mimamsa
uurimine, sankhya eristamine ja loendamine,
vaisheshika erijooned, pustaka raamat ja
vidya-dana teadmise andmine; maailm — sophia
tarkus, gnothi seauton tunne iseennast, Athena,
Mimir ja tarkusekaev, Seshat kirja jumalanna,
Thoth tarkuse jumal, Konfutsiuse Analects
õppimisest, Laozi Daodejing, Aleksandria
raamatukogu, Sankore Timbuktu, Bagdadi Tarkuse
Maja ja Mnemosyne mälu jumalanna; igapäevahetked
— raamatu lugemine hommikul, märkmete tegemine,
hea küsimuse küsimine, kordamine mälu jaoks,
vaikne mõtlemine enne vastust, lapsele
jutustamine, sõna tähenduse otsimine, päeviku
kirjutamine, vana kirja uuesti lugemine, õpitu
teisele seletamine, luuletuse päheõppimine ja
tähestiku õppimine. Mängija on 24 uuel kaardil
kontrollitud inimhäälega salvestusena, lähedased
vormid pealkirjas ausalt märgituna; ülejäänud 12
jäid kuulamislingiga, sest kindlat inimhäälega
lauldud salvestust ei leitud — ID-sid ei mõeldud
välja. Ajalugu ja legend on ausalt eristatud,
rahvad oma nimedega, raskem ajalugu ja ebaõiglus
rahulikult, vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides
on õige vorm „ebaõigluse kaitse“ ja „mantrad“.

Kahesaja kuuekümnes laine lisas hommiku, õhtu
ja tänulikkuse sügavamalt igaüks oma kaardina
(uues failis `data-206.js`): India — pratah,
madhyahna ja sayam sandhya kolm üleminekuaega,
suprabhatam hommikuäratus, shubha-ratri hea öö,
prabhata raga ja yaman õhturaga, kritajnata,
dhanyavada, anugraha, aabhar ja shukrana tänu;
maailm — hispaanlaste buenos días ja buenas
noches, sakslaste guten Morgen, prantslaste
bonjour ja bonsoir, soomlaste hyvää huomenta,
jaapanlaste ohayō, konbanwa ja arigatō,
araablaste sabah al-khayr, hispaanlaste gracias
ja havailaste mahalo; igapäevahetked — hommikune
ja õhtune tänu päeva eest, tänu ema, isa,
õpetaja, sõbra, kodu, valguse, vee, maa ja une
eest ning hommikune tee tänuga. Mängija on 29
uuel kaardil kontrollitud inimhäälega
salvestusena, lähedased vormid pealkirjas ausalt
märgituna; ülejäänud 7 jäid kuulamislingiga,
sest kindlat inimhäälega lauldud salvestust ei
leitud — ID-sid ei mõeldud välja. Ajalugu ja
legend on ausalt eristatud, rahvad oma nimedega,
raskem ajalugu ja ebaõiglus rahulikult, vägivalda
ei ülistata, salajasi tseremooniadetaile ei
õpetata, olemasolevate kaartidega duplikaate ei
tehtud. Uutes kaartides on õige vorm „ebaõigluse
kaitse“ ja „mantrad“.

Kahesaja kuuekümne esimene laine lisas Eesti
paigad, pühad ja rahvalaulu sügavamalt igaüks oma
kaardina (uues failis `data-207.js`): paigad —
Soomaa ja Karula rahvuspark, Taevaskoda,
Paganamaa, Emumägi, Pakri tuletorn, Prangli ja
Naissaar, Rõuge Ööbikuorg, Piusa koopad, Värska
Setomaal ja Sangaste loss; pühad — eesti jõulud,
näärid, vastlapäev, munapühad, nelipühi,
mihklipäev, mardipäev, kadripäev, toomapäev,
küünlapäev, jüripäev ja emakeelepäev; rahvalaul —
hällilaul, pulmalaul, karjaselaul, töölaul,
lõikuslaul, ringmängulaul, kaerajaan,
labajalavalss, parmupill, lõõtspill, Veljo Tormis
ja Kalevipoeg. Mängija on 15 uuel kaardil
kontrollitud inimhäälega salvestusena, lähedased
vormid pealkirjas ausalt märgituna; ülejäänud 21
jäid kuulamislingiga, sest kindlat inimhäälega
lauldud salvestust ei leitud — ID-sid ei mõeldud
välja. Ajalugu ja legend on ausalt eristatud,
rahvad oma nimedega, raskem ajalugu ja ebaõiglus
rahulikult, vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides
on õige vorm „ebaõigluse kaitse“ ja „mantrad“.

Kahesaja kuuekümne teine laine lisas Põhjamaa ja
Läänemere rahvad sügavamalt igaüks oma kaardina
(uues failis `data-208.js`): saamid ja
läänemeresoomlased — saami Beaivi päike ja Mánnu
kuu, lavvu, inarisaamid, koltasaamid, liivlased,
vadjalased, isurid, vepslased, karjala itkuvirsi,
soome Ukko ja Mielikki; Skandinaavia ja saared —
rootsi midsommar ja valborg, nyckelharpa, norra
hardangerfele, halling ja bunad, islandi álfar ja
huldufólk, rímur, fääri kvæði, Gotland ja Visby
ning Ahvenamaa; Läti, Leedu ja Läänemeri — läti
Līgo jaanilaul, Laima, Māra, Pērkons, Austėja,
leedu Perkūnas, Žemyna, Gabija ja laumė, latgalid,
žemaitid ning Läänemeri. Mängija on 26 uuel
kaardil kontrollitud inimhäälega salvestusena,
lähedased vormid pealkirjas ausalt märgituna;
ülejäänud 10 jäid kuulamislingiga, sest kindlat
inimhäälega lauldud salvestust ei leitud — ID-sid
ei mõeldud välja. Ajalugu ja legend on ausalt
eristatud, rahvad oma nimedega, raskem ajalugu ja
ebaõiglus rahulikult, vägivalda ei ülistata,
salajasi tseremooniadetaile ei õpetata,
olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse kaitse“
ja „mantrad“.

Kahesaja kuuekümne kolmas laine lisas Euroopa
rahvad ja paigad sügavamalt igaüks oma kaardina
(uues failis `data-209.js`): Lääne-Euroopa —
friisid, flaamid ja Flandria, valloonid,
bretoonid, normannid, luksemburglased,
hollandlased ja polderid, galicialased, baskid,
navarralased, kastiillased ning portugallased ja
fado maa; Kesk- ja Ida-Euroopa — poolakad,
kašuubid, sileeslased, tšehhid, moraavlased,
slovakid, ungarlased, austrialased, baierlased,
sorbid, valgevenelased ja ukrainlased;
Lõuna-Euroopa ja Vahemeri — itaallased,
toscanlased, sardiinlased, korsiklased,
maltalased, küproslased, kreetalased, korfulased,
ateenlased ja Atika, bulgaarlased, sloveenid ning
horvaadid. Mängija on 33 uuel kaardil
kontrollitud inimhäälega salvestusena, lähedased
vormid pealkirjas ausalt märgituna; ülejäänud 3
(valloonid, sorbid, korfulased) jäid
kuulamislingiga, sest kindlat inimhäälega lauldud
salvestust ei leitud — ID-sid ei mõeldud välja.
Ajalugu ja legend on ausalt eristatud, rahvad oma
nimedega, raskem ajalugu ja ebaõiglus rahulikult,
vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides
on õige vorm „ebaõigluse kaitse“ ja „mantrad“.

Kahesaja kuuekümne neljas laine lisas Aafrika
rahvad ja paigad sügavamalt igaüks oma kaardina
(uues failis `data-210.js`): Põhja- ja
Lääne-Aafrika — sahrawid, bejad, tigrinjad,
sidamad, fulbed, bambarad, soninked, mossid,
dagombad, baouled, mended ja krud; Kesk- ja
Ida-Aafrika — kikuyud, luhyad, bagandad,
karimojongid, nuerid, azanded, chokwed,
ovimbundud, chewad, bembad, hadzad ja chaggad;
Lõuna-Aafrika, rannik ja saared — tswanad,
basothod, emaSwati, ndebeld, tsongad, makuad,
sakalavad, betsileod, vezod, waswahili,
chagossianid ja bubid. Mängija on 34 uuel
kaardil kontrollitud inimhäälega salvestusena,
lähedased vormid pealkirjas ausalt märgituna;
ülejäänud 2 (mended, hadzad) jäid
kuulamislingiga, sest kindlat inimhäälega lauldud
salvestust ei leitud — ID-sid ei mõeldud välja.
Ajalugu ja legend on ausalt eristatud, rahvad oma
nimedega, raskem ajalugu ja ebaõiglus rahulikult,
vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides
on õige vorm „ebaõigluse kaitse“ ja „mantrad“.

Kahesaja kuuekümne viies laine lisas Ameerika
rahvad ja paigad sügavamalt igaüks oma kaardina
(uues failis `data-211.js`): Põhja-Ameerika —
zunid, apatšid, komatšid, cheyenne'id,
blackfoot ehk Niitsitapi, pawneed, osage'd,
seminole'd, choctaw'd, muscogee'd, mohawk'id
ehk Kanien'kehá:ka ja kwakwaka'wakw;
Mehhiko, Kesk-Ameerika ja Kariibi rannik —
yaqui'd ehk Yoeme, zapotecid, mixtecid,
nahua'd, tzotzilid, k'iche'd, miskitod,
gunad, emberá-wounaan, wayuu'd, muisca'd ja
nasa'd; Lõuna-Ameerika — shuarid, waoranid,
aymara'd, guaraní'd, mapuche'd, tehuelche'd,
selknamid, yaganid, yanomamid, kayapód,
tikuna'd ja ashaninka'd. Mängija on 31 uuel
kaardil kontrollitud inimhäälega salvestusena,
lähedased vormid pealkirjas ausalt märgituna;
ülejäänud 5 (pawneed, selknamid, yaganid,
yanomamid, kayapód) jäid kuulamislingiga, sest
kindlat inimhäälega lauldud salvestust ei
leitud — ID-sid ei mõeldud välja. Ajalugu ja
legend on ausalt eristatud, rahvad oma
nimedega, raskem ajalugu ja ebaõiglus
rahulikult, vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes
kaartides on õige vorm „ebaõigluse kaitse“ ja
„mantrad“.

Kahesaja kuuekümne kuues laine lisas Aasia
rahvad ja paigad sügavamalt igaüks oma kaardina
(uues failis `data-212.js`): Põhja-, Kesk- ja
Lääne-Aasia — dolganid, nganasanid, itelmeenid,
jukagiirid, tofalarid, šorid, hakassid, kalmõkid,
nogaid, kumõkid, lezginid ja darginid; Lõuna- ja
Kagu-Aasia mandriosa — burushod, toto rahvas,
birhorid, irulad, kurumbad, chenchud, kadarid,
mokenid, tai dam, dao rahvas, muongid ja jaraid;
Kagu-Aasia saared ja Ida-Aasia — temiarid,
jakunid, mah meri, bajaud, mangyanid, t'bolid,
bagobod, manobod, ngajud, kenyahid, mosuod ja
jingpod. Mängija on 16 uuel kaardil kontrollitud
inimhäälega salvestusena, lähedased vormid ja
kogumikud pealkirjas ausalt märgituna; ülejäänud
20 (dolganid, nganasanid, itelmeenid, jukagiirid,
tofalarid, šorid, kumõkid, toto rahvas, birhorid,
kurumbad, chenchud, kadarid, mokenid, temiarid,
jakunid, mah meri, mangyanid, t'bolid, bagobod
ja mosuod) jäid kuulamislingiga, sest kindlat
inimhäälega lauldud salvestust ei leitud — ID-sid
ei mõeldud välja. Ajalugu ja legend on ausalt
eristatud, rahvad oma nimedega, raskem ajalugu ja
ebaõiglus rahulikult, vägivalda ei ülistata,
salajasi tseremooniadetaile ei õpetata,
olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse kaitse“
ja „mantrad“.

Kahesaja üheksakümne kaheksas laine lisas Ameerika
rahvad ja kohad sügavamalt igaüks oma kaardina
(uues failis `data-244.js`, videod osas
`data-videos-3.js`): Põhja-Ameerika — arapaho
(Hinono'eino), Apsáalooke ehk crow rahvas,
Newe ehk shoshone, Núuchi-u ehk ute, Numu ehk
põhja-paiute, Séliš ehk bitterroot salish,
gitxsan, nisga'a, innu, mi'kmaq (lähedane kaart
charlottetown-pei-mikmaq tekstis slugiga
eristatud), wampanoag ja lenape rahvas; Mehhiko,
Kesk- ja Lõuna-Ameerika — wixárika ehk huichol
(ainult üldiselt, tseremooniadetaile õpetamata),
purépecha (lähedased morelia-pirekua, patzcuaro
ja danza-viejitos-michoacan eristatud), mazatec,
chinantec, tzeltal, mam, ngäbe, bribri,
shipibo-konibo (ucayali-jogi eristatud),
harakbut (madre-de-dios-jogi eristatud), wichí
ja qom rahvas; igapäevahetked Ameerikas — mate
joomine bombilla'ga, tereré, arepa, empanada,
maisitortilla, tamale (tamale-dagbon-ghana
eristatud), asado, vahtramahla kogumine,
capoeira roda (capoeira-berimbau eristatud),
feijoada, churros ja poutine. 31 uuel kaardil on
mängija kontrollitud inimhäälega salvestusena,
lähedased vormid pealkirjas ausalt märgituna.
5 kaarti (ngabe-rahvas, harakbut-rahvas,
wichi-rahvas, churros-tegemine ja
poutine-kanada) jäi kuulamislingiga, sest kindlat
inimhäälega laulu ei leitud — ID-sid ei mõeldud
välja, AI-häälega variandid jäeti kõrvale.
Ajalugu ja legend on ausalt eristatud, rahvad oma
nimedega, raskem ajalugu ja ebaõiglus
rahulikult, vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata. Uutes kaartides
on õige vorm „ebaõigluse kaitse“ ja „mantrad“.

Kahesaja üheksakümne üheksas laine lisas Aasia
rahvad ja kohad sügavamalt igaüks oma kaardina
(uues failis `data-245.js`, videod osas
`data-videos-3.js`): Põhja-, Kesk- ja Ida-Aasia —
evenki, nanai (hezhen-rahvas-amuuri eristatud),
nivkh (sahhalin-saar eristatud), korjakid
(kamtsatka-poolsaar eristatud), tšuktšid, ketid
(krasnojarsk-jenissei eristatud), selkupid, saha
(jakutsk-leena eristatud), burjaadid
(altargana-burjaadi-mongolia eristatud), evenid
(kamtsatka-poolsaar ja evenki-rahvas eristatud),
džuangid ja mandžud; Lõuna- ja Kagu-Aasia —
apatani (ziro-apatani-laul ja dree-apatani
eristatud), karbi (karbi-laul eristatud), chepang
(chepang-chhonam-nwagi eristatud), raute,
sharchop (sharchop-tshangla-laul eristatud), lahu,
hmong, khmu (muongid-rahvas eristatud), bunong,
semai, kadazandusun (kadazan-kaamatan eristatud)
ja penan (kek-lok-si-penang ja boria-penang on
Penangi linn, eristatud); igapäevahetked Aasias —
dim sum, phở supp, rāmen nuudlid, kimchi
tegemine, masālā cāy, biryānī riis, dōsai
pannkook, sari kandmine, tuk-tuk sõit, ööturg,
mussoonvihm ja riisi istutamine, toitude juures
taimsed variandid ja seeni ei kasutatud. 29 uuel
kaardil on mängija kontrollitud inimhäälega
salvestusena, lähedased vormid pealkirjas ausalt
märgituna. 7 kaarti (nivkh-rahvas, korjaki-rahvas,
selkup-rahvas, eveni-rahvas, bunong-rahvas,
semai-rahvas ja oo-turg-aasia) jäi
kuulamislingiga, sest kindlat inimhäälega laulu
ei leitud või salvestus oli kogumikus juba
kasutusel — ID-sid ei mõeldud välja, AI-häälega
variandid jäeti kõrvale. Ajalugu ja legend on
ausalt eristatud, rahvad oma nimedega, raskem
ajalugu ja ebaõiglus rahulikult, vägivalda ei
ülistata, salajasi tseremooniadetaile ei õpetata.
Uutes kaartides on õige vorm „ebaõigluse kaitse“
ja „mantrad“.

Kolmesajas laine lisas Okeaania rahvad ja kohad
sügavamalt igaüks oma kaardina (uues failis
`data-246.js`, videod osas `data-videos-3.js`):
Austraalia ja Aotearoa — warlpiri, tiwi,
anindilyakwa, narungga, gumbaynggirr ja yuin
rahvas, Ngāti Maniapoto, Ngāti Raukawa, Ngāti Toa
Rangatira ja Te Āti Awa, Waitomo koopad ja
Piopiotahi ehk Milford Sound; Melaneesia ja
Mikroneesia — simbu ja abelam rahvas, Manus saar,
Niu Ailan ehk Uus-Iirimaa, Tikopia, Guadalcanal,
Efate ja Ambae, Lau saared ja Taveuni Fidžis,
Rota Mariaanidel (saipan-mariaanid eristatud) ja
Kwajalein Marshalli saartel; Polüneesia ja
igapäevahetked — Manuʻa saared, ʻEua, Futuna,
Manihiki, Maupiti, Ua Pou, Oʻahu ja Kauaʻi,
lei-lillepärja punumine, umu-ahju tegemine,
vaʻa outrigger-kanuu ja pū teokarbi puhumine.
32 uuel kaardil on mängija kontrollitud
inimhäälega salvestusena, lähedased vormid
pealkirjas ausalt märgituna. 4 kaarti
(narungga-rahvas, tikopia-saar, ambae-vanuatu ja
eua-tonga) jäi kuulamislingiga, sest kindlat
inimhäälega laulu ei leitud või leitud variant
oli AI-toodanguga — ID-sid ei mõeldud välja,
AI-häälega variandid jäeti kõrvale. Ajalugu ja
legend on ausalt eristatud, rahvad oma nimedega,
raskem ajalugu ja ebaõiglus rahulikult, vägivalda
ei ülistata, salajasi tseremooniadetaile ei
õpetata. Uutes kaartides on õige vorm
„ebaõigluse kaitse“ ja „mantrad“.

Kolmesaja esimene laine lisas kaitse ja
ebaõigluse kaitse sügavamalt igaüks oma kaardina
(uues failis `data-247.js`, videod osas
`data-videos-3.js`): India kaitsepalved —
Indrakshi Stotram, Pratyangira, Bagalamukhi,
Varahi, Sudarshana, Garuda, Dattatreya ja
Panchamukha Hanuman Kavacham, Kala Bhairava
Ashtakam, Dasharatha Shani Stotram, Lakshmi
Narasimha Karavalamba Stotram ja Karuppasamy
küla piiri valvur; maailma õiglus ja kaitse —
Mandeni harta Malis, Kyrose silinder,
Haudenosaunee suur rahuseadus, Le
Chambon-sur-Lignon varjupaiga küla, Nanseni
pass, Sugihara viisad Kaunases, Dunant ja
Solferino, Genfi konventsioonid, tõde ja
lepitus Lõuna-Aafrikas, Te Tiriti o Waitangi,
Puʻuhonua o Hōnaunau varjupaik ja Chipko puude
kaitse; igapäevahetked — allkirja enne
lugemine, originaali alles hoidmine, vabanduse
vastuvõtmine, sõbra kaitsmine sõnaga, oma nime
rahulik ütlemine, vaikimine õigel ajal, abi
vastuvõtmine tänuga, hommikune kindlus, oma
vastuse rahulik kordamine, vea rahulik
tunnistamine, telefoni laadimine õhtul ja
esikuvalgus õhtul. 23 uuel kaardil on mängija
kontrollitud inimhäälega salvestusena,
lähedased vormid pealkirjas ausalt märgituna.
13 kaarti (garuda-kavacham, kyrose-silinder,
nanseni-pagulaspass,
dunant-solferino-punane-rist,
puuhonua-o-honaunau-varjupaik,
allkirja-enne-lugemine,
originaali-alles-hoidmine,
vaikimine-oigel-ajal, abi-vastuvotmine-tanuga,
oma-vastuse-rahulik-kordamine,
vea-rahulik-tunnistamine,
telefoni-laadimine-ohtul ja esikuvalgus-ohtul)
jäi kuulamislingiga, sest kindlat inimhäälega
laulu ei leitud või salvestus oli kogumikus juba
kasutusel — ID-sid ei mõeldud välja, AI-häälega
variandid jäeti kõrvale. Ajalugu ja legend on
ausalt eristatud, rahvad oma nimedega, raskem
ajalugu ja ebaõiglus rahulikult, vägivalda ei
ülistata, salajasi tseremooniadetaile ei
õpetata. Uutes kaartides on õige vorm
„ebaõigluse kaitse“ ja „mantrad“.

Kolmesaja teine laine lisas raha ja küllus ja
õiglane tasu sügavamalt igaüks oma kaardina
(uues failis `data-248.js`, videod osas
`data-videos-3.js`), ilma rahalubaduseta:
India küllus — Adi, Santana, Vijaya, Vidya ja
Veera Lakshmi, Kubera Alakapuri aarelinn,
Manibhadra yaksha kaupmeeste kaitsja, Nava
Nidhi üheksa aaret, Akshaya Patra ammendumatu
nõu, Anna Dana toidu jagamine, Vishwakarma
shilpi käsitöölised ja Shri Yantra külluse
joonis; maailma õiglane tasu ja jagamine —
waqf annetus islamis, xenia külalislahkus
Kreekas, koinonia ühine elu, gemilut hasadim
heateod, peah põlluserva jagamine, yovel
juubeliaasta vabastamine, minga ühistöö
Andides, tautua Samoa teenimine, dugnad Norra
ühistöö, stokvel Lõuna-Aafrika säästuring,
arisan Indoneesia ring ja Ploutos külluse
jumal Kreekas; igapäevahetked — töö eest tasu
küsimine rahulikult, hinna ütlemine selgelt,
arve saatmine tänuga, makse eest tänamine,
eelarve vaatamine kuu alguses, säästupurgi
täitmine, kingituse valimine sõbrale, laenu
tagastamine tänuga, tööriista parandamine oma
käega, oma töö väärtustamine, piisavuse tunne
südames ja külluse märkamine kodus. 23 uuel
kaardil on mängija kontrollitud inimhäälega
salvestusena, lähedased vormid pealkirjas
ausalt märgituna. 13 kaarti
(kubera-alakapuri-aarelinn,
manibhadra-yaksha-kaupmeeste-kaitsja,
nava-nidhi-uheksa-aaret,
akshaya-patra-ammendumatu-nou,
shri-yantra-kulluse-joonis,
yovel-juubeliaasta-vabastamine,
minga-uhistoo-andid,
ploutos-kulluse-jumal-kreeka,
arve-saatmine-tanuga, makse-eest-tanamine,
eelarve-vaatamine-kuu-alguses,
saastupurgi-taitmine ja
laenu-tagastamine-tanuga) jäi
kuulamislingiga, sest kindlat inimhäälega
laulu ei leitud — ID-sid ei mõeldud välja,
AI-häälega variandid jäeti kõrvale. Mõju on
traditsiooni ja kogemuse keeles, ilma
rahalubaduseta; ajalugu ja legend on ausalt
eristatud, rahvad oma nimedega, salajasi
tseremooniadetaile ei õpetata. Uutes kaartides
on õige vorm „ebaõigluse kaitse“ ja „mantrad“.

Kolmesaja kolmas laine lisas rahu ja sisemine
vaikus sügavamalt igaüks oma kaardina (uues
failis `data-249.js`, videod osas
`data-videos-3.js`): India rahu — Prashanti
sügav rahu, Anahata nada sisemine heli,
Manolaya meele sulamine, Nishkama karma isetu
töö, Mauna vrata vaikuse tõotus, Samadarshana
võrdne nägemine, Pancha kosha viis kihti,
kolmekordne Shanti, Chitta shuddhi meele
puhastumine, Shatkasampatti kuus vara, Guru
kripa õpetaja arm ja Daya kaastunne südames;
maailma rahusõnad — amani svahiili, mir vene,
pokój poola, béke ungari, rauha soome, fred
põhjala, vrede hollandi, Frieden saksa, paix
prantsuse, paz hispaania, pace itaalia rahu ja
sawubona suulu tervitus; igapäevahetked — supi
auru vaatamine, sooja tassi hoidmine, tekki
mässimine õhtul, bussis aknast vaatamine,
köögis vaikne hommik, pesu kuivama riputamine,
aia pingil hommik, tuule kuulamine puudes,
jalutuskäik ilma sihita, aia vaikus pärast
vihma, kirja kirjutamine aeglaselt ja õhtune
tulede kustutamine. 26 uuel kaardil on mängija
kontrollitud inimhäälega salvestusena, lähedased
vormid pealkirjas ausalt märgituna. 10 kaarti
(anahata-nada-sisemine-heli,
manolaya-meele-sulamine,
mauna-vrata-vaikuse-tootus,
samadarshana-vordne-nagemine,
pancha-kosha-viis-kihti,
shanti-trividha-kolmekordne-rahu,
chitta-shuddhi-meele-puhastumine,
shatkasampatti-kuus-vara, daya-kaastunne-sudames
ja supi-auru-vaatamine) jäi kuulamislingiga,
sest kindlat inimhäälega laulu ei leitud —
ID-sid ei mõeldud välja, AI-häälega variandid
jäeti kõrvale. Mõju on traditsiooni ja kogemuse
keeles, ilma lubadusteta; ajalugu ja legend on
ausalt eristatud, rahvad oma nimedega, salajasi
tseremooniadetaile ei õpetata. Uutes kaartides
on õige vorm „ebaõigluse kaitse“ ja „mantrad“.

Kolmesaja neljas laine lisas loodus, aastaajad
ja ilm sügavamalt igaüks oma kaardina (uues
failis `data-250.js`, videod osas
`data-videos-3.js`): India ragad aastaaegade ja
kellaaegade järgi — Rituraja kevadekuningas,
Megha Malhar vihmaraga, Basant ja Bahar
kevadragad, Desh vihmaõhtu, Hindol kiige raga,
Lalit koiduraga, Marwa eharaga, Bhairavi
hommikuraga, Kafi Holi värvide raga,
Hamsadhwani luige hääle raga ja Kalyani
õhturaga; hiinlaste 24 päikeseperioodi läved —
Lichun kevade algus, Jing Zhe putukad ärkavad,
Gu Yu teraviljavihm, Lixia suve algus, Mang
Zhong teravili valmib, Da Shu suur kuumus,
Liqiu sügise algus, Bai Lu valge kaste, Shuang
Jiang härmatise langemine, Lidong talve algus,
Da Xue suur lumi ja Da Han suur külm;
igapäevahetked — lumehelbe sulamine käel,
jääpurika tilkumine, pungade puhkemise
märkamine, esimese liblika nägemine, käo
kukkumise kuulamine, kurgede lahkumine sügisel,
kastanite korjamine sügisel, äikese vaatamine
aknast, udus kõndimine hommikul, tuule tundmine
näol, sambla pehmuse tundmine ja karpide
otsimine rannast. 21 uuel kaardil on mängija
kontrollitud inimhäälega salvestusena, lähedased
vormid pealkirjas ausalt märgituna. 15 kaarti
(rituraja-kevadekuningas, lichun-kevade-algus,
jing-zhe-putukad-arkavad, gu-yu-teraviljavihm,
lixia-suvi-algus, da-shu-suur-kuumus,
liqiu-sugise-algus, bai-lu-valge-kaste,
shuang-jiang-harmatise-langemine,
lidong-talve-algus, da-xue-suur-lumi,
da-han-suur-kulm, jaapurika-tilkumine,
pungade-puhkemise-markamine ja
sambla-pehmuse-tundmine) jäi kuulamislingiga,
sest kindlat inimhäälega laulu ei leitud —
ID-sid ei mõeldud välja, AI-häälega variandid
jäeti kõrvale. Mõju on traditsiooni ja kogemuse
keeles, ilma lubadusteta; ajalugu ja legend on
ausalt eristatud, rahvad oma nimedega, salajasi
tseremooniadetaile ei õpetata. Uutes kaartides
on õige vorm „ebaõigluse kaitse“ ja „mantrad“.


Kolmesaja viies laine lisas armastus, pere ja
sõprus sügavamalt igaüks oma kaardina (uues
failis `data-251.js`, videod osas
`data-videos-3.js`): India — Priti rõõmus
kiindumus, Sauharda südamlik sõprus, Navadha
bhakti üheksa viisi, Ashirvada õnnistus peres,
Sangha kogukond, Samyoga kohtumine, Bhakti
pühendumus, Sakhyam sõpruse bhakti, Dasya
teenija pühendumus, Shanta bhava rahulik
pühendumus, Madhurya bhava magus pühendumus ja
Vatsalya bhava vanemlik pühendumus; maailma
koosolemise tavad — Umoja ühisus, Kōkua
Hawai'i abi, Koselig Norra hubasus, Kaffemik
Gröönimaa kohvilaud, Talkoot Soome ühistöö,
Gotong royong Indoneesia ühistöö, Pakikisama
Filipiinide koosolemine, Yanantin Andide paar,
Moka vahetus Papua mägedes, Symposion kreeka
lauavestlus, Pragma kestev armastus ja
Whanaungatanga maoori sugulus; igapäevahetked —
sõbraga vihma ootamine varikatuse all, naabri
ukse ees lume rookimine, sõbra häälsonumi
kuulamine õhtul, koos turule minek, emale
lillede viimine, isaga jalutamine, vennale abi
pakkumine, vanaema juures ööbimine, lapse
joonistuse seinale panemine, vabanduse ütlemine
esimesena, koos vana laulu laulmine ja pere
ühine pühapäevahommik. 33 uuel kaardil on
mängija kontrollitud inimhäälega salvestusena,
lähedased vormid pealkirjas ausalt märgituna.
3 kaarti (kokua-hawaii-abi,
gotong-royong-indoneesia ja moka-vahetus-papua)
jäi kuulamislingiga, sest kindlat inimhäälega
laulu ei leitud — ID-sid ei mõeldud välja,
AI-häälega variandid jäeti kõrvale. Mõju on
traditsiooni ja kogemuse keeles, ilma
lubadusteta; ajalugu ja legend on ausalt
eristatud, rahvad oma nimedega, salajasi
tseremooniadetaile ei õpetata. Uutes kaartides
on õige vorm „ebaõigluse kaitse“ ja „mantrad“.


Kolmesaja kuues laine lisas kodu, töö ja
igapäevaelu sügavamalt igaüks oma kaardina (uues
failis `data-252.js`, videod osas
`data-videos-3.js`): India — shilpa-shastra
ehitus- ja kujunduskunst, sthapati
meister-arhitekt, kaivarta kalur ja paadimees,
gopa karjus, tailika õlimeister, gandhika
lõhnade meister, halavaha adramees, sarthavaha
karavanijuht, griha-vedi kodualtar, anna-kuta
toidumäe pidu, go-raksha lehmade hoidmine ja
rathakara vankrimeister; maailma kodu- ja
töötraditsioonid — ikigai, shokunin,
monozukuri, kaizen, mottainai, sashiko
parandustikkimine, machiya Kyoto linnamaja,
trullo Puglia kivimaja, hogan Diné rahva kodu,
dacha aiamaja, aperitivo ja merienda;
igapäevahetked — puude ladumine riita, muru
niitmine, umbrohu rohkimine, sokkide paari
otsimine, lõunakarbi valmistamine, pildi
seinale riputamine, jalgratta keti õlitamine,
pliidi tule süütamine, õunapuu oksade
lõikamine, istikute pikeerimine, taime
ümberistutamine potti ja lõnga kerimine keraks.
28 uuel kaardil on mängija kontrollitud
inimhäälega salvestusena, lähedased vormid
pealkirjas ausalt märgituna. 8 kaarti
(tailika-olimeister, anna-kuta-toidumae-pidu,
kaizen-vaikesed-sammud,
mottainai-raiskamise-valtimine,
sashiko-parandustikkimine, dacha-aiamaja,
puude-ladumine-riita ja lounakarbi-valmistamine)
jäi kuulamislingiga, sest kindlat inimhäälega
laulu ei leitud — ID-sid ei mõeldud välja,
AI-häälega variandid jäeti kõrvale. Mõju on
traditsiooni ja kogemuse keeles, ilma
lubadusteta; ajalugu ja legend on ausalt
eristatud, rahvad oma nimedega, salajasi
tseremooniadetaile ei õpetata. Uutes kaartides
on õige vorm „ebaõigluse kaitse“ ja „mantrad“.

Kolmesaja seitsmes laine lisas tarkus, raamatud ja
õppimine sügavamalt igaüks oma kaardina (uues
failis `data-253.js`, videod osas
`data-videos-3.js`): India — pustaka-puja
raamatu austamine, grantha-lipi kiri, tala-patra
palmileheraamat, varnamala tähestik, patha
lugemine, shravana kuulamine õppimises, manana
läbimõtlemine, nididhyasana süvenemine, gurukula
õpetaja kodu, pathashala kool, kavya luulekunst
ja natya-shastra näitekunst; maailma
raamatukogud, kirjad ja raamatud — Pergamoni
raamatukogu, Timbuktu käsikirjad, Dunhuangi
kooparaamatukogu, Qumrani rullid, Rosetta kivi,
Assurbanipali raamatukogu, Ebla savitahvlid,
runokiri, oghami kiri, Gutenbergi trükikunst,
Bodleiani raamatukogu ja Trinity College'i
raamatukogu; igapäevahetked — raamatukogust
raamatu laenutamine, järjehoidja panemine,
märkmete tegemine servale, sõnaraamatust sõna
otsimine, luuletuse ridade kordamine, käekirja
harjutamine, uue keele sõnade õppimine, raamatu
kinkimine sõbrale, vana raamatu lõhna tundmine,
lugemine enne und, ettelugemine lapsele ja
raamaturiiuli korrastamine. 25 uuel kaardil on
mängija kontrollitud inimhäälega salvestusena,
lähedased vormid pealkirjas ausalt märgituna.
11 kaarti (pustaka-puja-raamatu-austamine,
grantha-lipi-kiri, tala-patra-palmileheraamat,
varnamala-tahestik, patha-lugemine,
nididhyasana-suvenemine, kavya-luulekunst,
jarjehoidja-panemine, kaekirja-harjutamine,
raamatu-kinkimine-sobrale ja
ettelugemine-lapsele) jäi kuulamislingiga, sest
kindlat inimhäälega laulu ei leitud — ID-sid ei
mõeldud välja, AI-häälega variandid jäeti
kõrvale. Mõju on traditsiooni ja kogemuse
keeles, ilma lubadusteta; ajalugu ja legend on
ausalt eristatud, rahvad oma nimedega, salajasi
tseremooniadetaile ei õpetata. Uutes kaartides
on õige vorm „ebaõigluse kaitse“ ja „mantrad“.

Kolmesaja kaheksas laine lisas uni, puhkus ja
õhtu sügavamalt igaüks oma kaardina (uues
failis `data-254.js`, videod osas
`data-videos-3.js`): India — nidra-devi une
jumalanna, ratri-kala ööaeg, prahara öö
vahtkond, deepa-dana lambijagamine, shayana
aarti õhtulaul, shej aarti õhtu-aarti,
swapna-phala unenäo vili, svapna-vasavadatta
unenägu, kumbhakarna uni, muchukunda uni,
brahma öö kalpa ja vishnu yoganidra kosmiline
uni; maailm — somnus rooma uni, oneiroi
unenäod, nyx öö jumalanna, baku unenäosööja,
liivamees unelaul, dreamtime unenäoaeg,
chang'e kuujumalanna, maghrib õhtupalve,
maariv õhtupalve, vesper õhtupalve,
kompletoorium õhtupalve ja lucernarium
lambisüütamine; igapäevahetked — äratuskella
panemine, juuste harjamine õhtul, riiete
homseks valmispanemine, veeklaas voodi kõrvale,
akna tuulutamine enne und, kardinad ette
tõmbamine, lapsele unelaulu laulmine, päeviku
sulgemine, homse nimekirja kirjutamine, teki
sisse pugemine, tähtede vaatamine enne und ja
öövaikuse kuulamine. 29 uuel kaardil on mängija
kontrollitud inimhäälega salvestusena, lähedased
vormid pealkirjas ausalt märgituna. 7 kaarti
(ratri-kala-ooaeg, shej-aarti-ohtu-aarti,
svapna-vasavadatta-unenagu, kumbhakarna-uni,
muchukunda-uni, brahma-oo-kalpa ja
maghrib-ohtupalve) jäi kuulamislingiga, sest
kindlat inimhäälega laulu ei leitud — ID-sid ei
mõeldud välja, AI-häälega variandid jäeti
kõrvale. Mõju on traditsiooni ja kogemuse
keeles, ilma lubadusteta; ajalugu ja legend on
ausalt eristatud, rahvad oma nimedega, salajasi
tseremooniadetaile ei õpetata. Uutes kaartides
on õige vorm „ebaõigluse kaitse“ ja „mantrad“.

Kolmesaja üheksas laine lisas julgus ja uus
algus sügavamalt igaüks oma kaardina (uues
failis `data-255.js`, videod osas
`data-videos-3.js`): India — abhaya-mudra
hirmutus käemärk, atma-vishvasa iseenda
usaldamine, dhairya kannatlik julgus,
sthairya kindlus, utsaha innukus,
sankalpa-shakti kavatsuse jõud, vijaya võit,
jaya võiduhüüd, navarambha uus algus,
punarjanma taassünd, utthana tõusmine ja
prabodha ärkamine; maailm — rohkeus soome
julgus, hwyl kõmri innukus, coragem portugali
julgus, valor hispaania julgus, tapferkeit
saksa vaprus, moed hollandi julgus, courage
prantsuse julgus, ganbatte jaapani pingutus,
hwaiting korea ergutus, jia you hiina
ergutus, semangat indoneesia innukus ja laban
filipiini võitlusvaim; igapäevahetked — ukse
avamine esimest korda uude kohta, võtme
keeramine uues lukus, kohvri pakkimine uueks
eluks, harjumuse viimane kord, esimene hommik
pärast otsust, peeglisse vaatamine julgelt,
hääle tõstmine rahulikult enda eest, ei
ütlemine pehme häälega, jah ütlemine uuele
võimalusele, trepist üles aeglase sammuga,
silla ületamine hommikul jalgsi ja tühja lehe
avamine märkmikus. 20 uuel kaardil on mängija
kontrollitud inimhäälega salvestusena, lähedased
vormid pealkirjas ausalt märgituna. 16 kaarti
(atma-vishvasa, dhairya, sthairya, utsaha,
sankalpa-shakti, navarambha, utthana,
prabodha, rohkeus-soome-julgus,
valor-hispaania-julgus, moed-hollandi-julgus,
ganbatte-jaapani-pingutus,
hwaiting-korea-ergutus,
votme-keeramine-uues-lukus,
trepist-ules-aeglase-sammuga ja
tuhja-lehe-avamine-markmikus) jäi
kuulamislingiga, sest kindlat inimhäälega laulu
ei leitud — ID-sid ei mõeldud välja,
AI-häälega variandid jäeti kõrvale. Mõju on
traditsiooni ja kogemuse keeles, ilma
lubadusteta; ajalugu ja legend on ausalt
eristatud, rahvad oma nimedega, salajasi
tseremooniadetaile ei õpetata. Uutes kaartides
on õige vorm „ebaõigluse kaitse“ ja „mantrad“.

Kolmesaja kümnes laine lisas lein, mälestus ja
hüvastijätt sügavamalt igaüks oma kaardina
(uues failis `data-256.js`, videod osas
`data-videos-3.js`): India — viraha
lahusolek, maitri sõbralikkus leinas, anitya
kaduvus, pitru-loka esivanemate maailm,
yama-loka, shanti lahkunule, udaka-kriya vee
pakkumine, asthi-kalasha, bhasma tuhk,
vairagya lahtilaskmine, tyaga loobumine ja
moksha tee; maailm — coronach šoti nutulaul,
kaddish leinapalve, yahrzeit aastapäev,
janaza matusepalve, segaki Jaapanis, zaduszki
Poolas, hingedepäev, mälestusmoon, vaikuse
minut, Last Post hüvastijätt, Auld Lang Syne
ja poroporoaki maoori hüvastijätukõne;
igapäevahetked — tühja tooli vaatamine,
lahkunu käekirja vaatamine, häälsõnumi uuesti
kuulamine, lahkunu tassi hoidmine, nime
ütlemine valjusti, foto raami puhastamine,
küünla süütamine kodus mälestuseks, lillede
viimine hauale, lahkunu lemmiklaulu kuulamine,
andestuse ütlemine lahkunule, tänu ütlemine
lahkunule ja lemmiklooma kaotus. 32 uuel
kaardil on mängija kontrollitud inimhäälega
salvestusena, lähedased vormid pealkirjas
ausalt märgituna. 4 kaarti (shanti-lahkunule,
udaka-kriya, coronach-shotimaa ja
poroporoaki-maori) jäi kuulamislingiga, sest
kindlat inimhäälega laulu ei leitud — ID-sid ei
mõeldud välja, AI-häälega variandid jäeti
kõrvale. Mõju on traditsiooni ja kogemuse
keeles, ilma lubadusteta; ajalugu ja legend on
ausalt eristatud, rahvad oma nimedega, salajasi
tseremooniadetaile ei õpetata. Uutes kaartides
on õige vorm „ebaõigluse kaitse“ ja „mantrad“.

Kolmesaja üheteistkümnes laine lisas hommik,
tänulikkus ja valgus sügavamalt igaüks oma
kaardina (uues failis `data-257.js`, videod osas
`data-videos-3.js`): India — kakad aarti Shirdi
hommik, bhasma aarti Ujjainis, nirmalya
darshan Guruvayuris, mangala aarti, akhanda
jyoti igavene leek, deepa stambha lambisammas,
surya upasthana, atma jyoti hinge valgus,
divya jyoti jumalik valgus, thomala seva,
hommikune archana ja nitya puja (kartika
deepam jäeti välja, sest kogumikus on juba
karthigai-deepam); maailm — lauds ja matins
hommikupalved, shacharit ja birkat hashachar,
asahi hommikupäike, aurora rooma koit, sol
invictus võitmata päike ning tänusõnad merci,
danke, xie xie, todah ja kiitos; igapäevahetked
— koiduvalguse laik seinal, hommikuse kohvi
esimene lonks, päikesekiire puudutus käel,
kastetilga helk lehel, hommikuse lehekülje
lugemine, tänu nimekirja kirjutamine hommikul,
hommikuse vee joomine tänuga, päikesetõusu
vaatamine rõdult, hommikuse vaikuse jagamine
kaaslasega, tänu eilse päeva eest hommikul,
valguse märkamine köögis hommikul ja paljajalu
murul hommikul. 30 uuel kaardil on mängija
kontrollitud inimhäälega salvestusena, lähedased
vormid pealkirjas ausalt märgituna. 6 kaarti
(birkat-hashachar-oonnistused,
sol-invictus-voitmata-paike, xie-xie-hiina-tanu,
hommikuse-kohvi-esimene-lonks,
hommikuse-lehekulje-lugemine ja
hommikuse-vee-joomine-tanuga) jäi
kuulamislingiga, sest kindlat inimhäälega laulu
ei leitud — ID-sid ei mõeldud välja,
AI-häälega variandid jäeti kõrvale. Mõju on
traditsiooni ja kogemuse keeles, ilma
lubadusteta; ajalugu ja legend on ausalt
eristatud, rahvad oma nimedega, salajasi
tseremooniadetaile ei õpetata. Uutes kaartides
on õige vorm „ebaõigluse kaitse“ ja „mantrad“.

Kolmesaja kaheteistkümnes laine lisas loomad,
linnud ja väikesed olendid sügavamalt igaüks oma
kaardina (uues failis `data-258.js`, videod osas
`data-videos-3.js`): India — marjara kass,
gardabha eesel, mesha oinas, vanara ahvivägi,
riksha karu Jambavan, sharabha, khanjana
västrik, chakravaaka paarilind, tittibha väike
lind, krauncha kurg ja Valmiki, baka haigur ja
shalabha öölane (gandabherunda ja chataka olid
kogumikus juba olemas ja asendati); maailm —
jänes, põder, ööbik, kimalane, jaaniuss,
delfiin, kaelkirjak, koala, alpaka, pingviin,
kolibri ja tuukan; igapäevahetked — lindudele
terade panemine talvel, varese hüüdmise
kuulamine, tuvi toitmine väljakul, kana munade
korjamine, lehmade karja kojutoomine, hobuse
harjamine, koeraga jooksmine, kassi sülle
võtmine, jaaniussi tule nägemine, pardipoegade
rongi vaatamine, toonekure pesa vaatamine ja
öökulli hüüdmise kuulamine öös. 22 uuel kaardil
on mängija kontrollitud inimhäälega
salvestusena, lähedased vormid pealkirjas ausalt
märgituna; jaaniussi tule nägemise kaart jäi
kuulamislingiga, sest sama salvestus on juba
jaaniuss-oos kaardil. 14 kaarti jäi
kuulamislingiga, sest kindlat inimhäälega laulu
ei leitud — ID-sid ei mõeldud välja,
AI-häälega variandid jäeti kõrvale. Mõju on
traditsiooni ja kogemuse keeles, ilma
lubadusteta; ajalugu ja legend on ausalt
eristatud, rahvad oma nimedega, salajasi
tseremooniadetaile ei õpetata. Uutes kaartides
on õige vorm „ebaõigluse kaitse“ ja „mantrad“.

Kolmesaja kolmeteistkümnes laine lisas puud,
lilled ja taimed sügavamalt igaüks oma kaardina
(uues failis `data-259.js`, videod osas
`data-videos-3.js`), seeni kasutamata: India —
shala salipuu, karanja puu, narikela
kookospalm, tala palm, kharjura datlipalm,
draksha viinamari, mallika jasmiin, yuthika
lill, shefali lill, utpala sinilotos,
pundarika valgelotos ja kesar safran; maailm —
lumikelluke, krookus, daalia, aster, hortensia,
rododendron, kameelia, bougainvillea,
frangipani, lehis, araukaaria ja mangroov;
igapäevahetked — seemne idanemise vaatamine,
potilille lehtede pühkimine, lillekimbu
sidumine, kuivanud lillede eemaldamine,
sibulate maha panemine sügisel, vihmavee
kogumine taimedele, komposti segamine, puule
nime andmine, vana puu juurte vaatamine, aia
tee äärde lillede istutamine, lillepeenra serva
korrastamine ja oksale langeva vihma
kuulamine. 32 uuel kaardil on mängija
kontrollitud inimhäälega salvestusena, lähedased
vormid pealkirjas ausalt märgituna. 4 kaarti
(narikela-kookospalm, kharjura-datlipalm,
frangipani-lill ja lehis-puu) jäi
kuulamislingiga, sest kindlat inimhäälega laulu
kontrollitud ID-ga ei leitud või salvestus oli
kogumikus juba kasutusel — ID-sid ei mõeldud
välja, AI-häälega variandid jäeti kõrvale. Mõju
on traditsiooni ja kogemuse keeles, ilma
lubadusteta; ajalugu ja legend on ausalt
eristatud, rahvad oma nimedega, salajasi
tseremooniadetaile ei õpetata. Uutes kaartides
on õige vorm „ebaõigluse kaitse“ ja „mantrad“.

Kolmesaja neljateistkümnes laine lisas kaitse ja
ebaõigluse kaitse sügavamalt igaüks oma kaardina
(uues failis `data-260.js`, videod osas
`data-videos-3.js`): India — rita kosmiline kord,
maryada piir, lakshmana rekha, satya-vak tõe sõna,
dharma-samsthapana, simhanada lõvi hüüd, khadga
mõõk, dhanus vibu, pasha köis, palaka hoidja,
samrakshana hoidmine ja rakta-beeja lugu; maailm —
aegis Kreeka kilp, hamsa käsi, wedjat Horose silm,
mjolnir Thori vasar, triquetra, kaitseingel,
peaingel Miikael, püha Jüri, astraea õigluse
jumalanna, tyr õigluse jumal, ankh elusilm ja
gargoyl; igapäevahetked — ukse keti panemine, akna
sulgemine tormi eel, lapse käest hoidmine,
vihmavarju hoidmine teise kohal, tõe ütlemine
koosolekul, vaikse inimese eest sõna võtmine,
eksinud asja tagastamine, lubaduse pidamine, piiri
ütlemine, kirja koopia alles hoidmine, tunnistaja
kutsumine ja sõbra koju saatmine õhtul. 27 uuel
kaardil on mängija kontrollitud inimhäälega
salvestusena, lähedased vormid pealkirjas ausalt
märgituna. 9 kaarti (rita-kosmiline-kord,
lakshmana-rekha, dharma-samsthapana, pasha-kois,
wedjat-horose-silm, triquetra, ankh-elusilm,
toe-utlemine-koosolekul ja
kirja-koopia-alles-hoidmine) jäi kuulamislingiga,
sest kindlat inimhäälega laulu kontrollitud ID-ga
ei leitud või salvestus oli kogumikus juba
kasutusel — ID-sid ei mõeldud välja, AI-häälega
variandid jäeti kõrvale. Mõju on traditsiooni ja
kogemuse keeles, ilma lubadusteta; ajalugu ja
legend on ausalt eristatud, rahvad oma nimedega,
salajasi tseremooniadetaile ei õpetata. Uutes
kaartides on õige vorm „ebaõigluse kaitse“ ja
„mantrad“.

Kahesaja üheksakümne seitsmes laine lisas Aafrika
rahvad ja kohad sügavamalt igaüks oma kaardina
(uues failis `data-243.js`, videod osas
`data-videos-3.js`): Põhja- ja Lääne-Aafrika —
chaoui rahvas Aurès'i mägedes, Tassili n'Ajjer
kaljujoonised, toubou rahvas Tibestis, kanuri
rahvas ja Bornu, dioula kaupmehed, bozo kalurid
Nigeri jõe ääres, kassena maalitud majad, lobi
rahvas, fante rahvas Ghana rannikul, temne
rahvas Sierra Leones, vai rahvas ja vai kiri
ning bamoun rahvas ja Foumban (lähedased kaardid
tibesti-emi-koussi, maiduguri-borno,
ouagadougou-bobo, accra-highlife,
cape-coast-elmina jt tekstis slugiga
eristatud); Kesk-, Ida- ja Lõuna-Aafrika ning
saared — hamar rahvas Omo orus, samburu ja
giriama rahvas Keenias, basoga rahvas Ugandas,
hehe rahvas ja sandawe klikihelidega keel
Tansaanias, mongo rahvas Kongo vihmametsas,
lozi rahvas Zambezi luhal, kalanga rahvas
Botswanas, lobedu rahvas ja Vihmakuninganna
Modjadji, antandroy rahvas Madagaskari lõunas
ja Aldabra atoll Seišellidel (lähedased kaardid
omo-jogi-org, turkana-jarv, maasai-rahvas,
kampala-jinja, hadzad-rahvas, mbandaka-kongo,
mongu-zambezi, tswanad-rahvas,
francistown-ida-botswana,
polokwane-louna-aafrika, victoria-seychellid,
praslin-vallee-de-mai jt slugiga eristatud);
igapäevahetked Aafrikas — vee kandmine koju,
matatu minibuss, boda boda, dhow purjepaat,
baobabi varjus istumine, trummiring õhtul,
kanga kangas, juuste punumine, münditee
valamine, jebena kohv, injera jagamine ja fufu
tampimine (lähedased kaardid
kaevust-vee-votmine, baobab-puu,
morondava-baobabid, kente-varvid, fika jt
slugiga eristatud). 32 uuel kaardil on mängija
kontrollitud inimhäälega salvestusena,
lähedased vormid pealkirjas ausalt märgituna.
4 kaarti (toubou-tibesti, kanuri-bornu,
sandawe-klikikeel ja jebena-kohv) jäi
kuulamislingiga, sest kindlat inimhäälega
laulu ei leitud — ID-sid ei mõeldud välja,
AI-häälega variandid jäeti kõrvale. Ajalugu ja
legend on ausalt eristatud, rahvad oma
nimedega, raskem ajalugu ja ebaõiglus
rahulikult, vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata. Uutes kaartides
on õige vorm „ebaõigluse kaitse“ ja „mantrad“.

Kahesaja üheksakümne kuues laine lisas Euroopa
rahvad ja kohad sügavamalt igaüks oma kaardina
(uues failis `data-242.js`, videod osas
`data-videos-3.js`): Lääne- ja Lõuna-Euroopa —
kornid Kernowis, Mani saar Ellan Vannin,
Camargue, Minho, Assoorid, Fisterra Galicias,
La Mancha, Genova Liguurias, Stromboli
Eoolia saartel, Peloponnesos, Kefalonia ja
Gozo (lähedased kaardid cornwall-lands-end,
mont-saint-michel, douro-org, santiago-camino,
granada-alhambra, veneetsia-itaalia, etna-vulkaan,
meteora, delphi-oraakel jt tekstis slugiga
eristatud); Kesk-, Ida-Euroopa ja Balkan —
Sandomierz, Karkonosze Sudetides, Český ráj,
Kecskemét, Apuseeni mäed, Rodope, Zadar,
Jajce, Lovćen, Theth, Prespa ja Tšernivtsi
(olemasolevate kaartidega krakow-wawel,
cesky-krumlov, hortobagy-puszta,
transylvania-sighisoara, rila-klooster,
plitvice-krka, mostar-sevdalinka,
kotor-montenegro, berat-albaania, ohrid-jarv,
lviv-vanalinn jt duplikaate ei tehtud, lähedased
kaardid tekstis slugiga eristatud);
igapäevahetked — hommikune turg, kohvikus
istumine, leivapoe järjekord, väljakul istumine,
kellatorni kellade kuulamine, silla ületamine
õhtul, jalgrattaga linnas sõitmine, rongiga läbi
Euroopa sõitmine, tänavamuusiku kuulamine,
raamatupoe sirvimine, jõekaldal jalutamine ja
vanalinna tänaval kõndimine. 34 uuel kaardil on
mängija kontrollitud inimhäälega salvestusena,
lähedased vormid pealkirjas ausalt märgituna.
2 kaarti (camargue-prantsusmaa ja
stromboli-eolian) jäi kuulamislingiga, sest
kindlat uut inimhäälega laulu ei leitud —
ID-sid ei mõeldud välja, AI-häälega variandid
jäeti kõrvale. Ajalugu ja legend on ausalt
eristatud, rahvad oma nimedega, raskem ajalugu
ja ebaõiglus rahulikult, vägivalda ei ülistata,
salajasi tseremooniadetaile ei õpetata.
Uutes kaartides on õige vorm
„ebaõigluse kaitse“ ja „mantrad“.

Kahesaja üheksakümne viies laine lisas Põhjala
ja Balti rahvad sügavamalt igaüks oma kaardina
(uues failis `data-241.js`, videod osas
`data-videos-3.js`): Põhjala — Väinämöinen,
Ilmarinen, sampo, Tapio metsa isand, soome
juhannus, rootsi allemansrätten igaüheõigus,
Trolltunga, Lofoten, Bornholm, Þingvellir,
saami boazu põhjapõder ja duodji käsitöö
(lähedased kaardid runolaulu-kalevala, kantele,
soome-ukko, soome-mielikki, rootsi-midsommar,
geiranger-sognefjord, island-alfar-haldjad,
joik-saami jt tekstis slugiga eristatud);
Balti rahvad — läti Saule, Dievs ja Jumis,
läti laulu- ja tantsupidu, Rundāle loss,
Kolka neem liivi rannal, leedu aitvaras,
Eglė ja Jūratė legendidena ausalt legendidena,
Kernavė, Kūčios jõuluõhtu laud ja preussid
Romove püha tammega (lähedased kaardid
lati-laima, lati-mara, lati-perkons,
dievturiba-lati, kokle-jani, liivlased,
leedu-zemyna, leedu-gabija, romuva-leedu jt
slugiga eristatud); igapäevahetked —
saunaviha sidumine, avanto jäaauk ilma
terviseväideteta, suusatamine metsas,
kelgutamine, lumememme tegemine, jaanilõkke
süütamine, sõnajalaõie otsimine legendina,
mustikate ja murakate korjamine,
piparkookide küpsetamine, vastlakukkel ja
kalastamine hommikul. 17 uuel kaardil on
mängija kontrollitud inimhäälega
salvestusena, lähedased vormid pealkirjas
ausalt märgituna. 19 kaarti jäi
kuulamislingiga, sest kindlat inimhäälega
laulu ei leitud või salvestus oli kogumikus
juba kasutusel — ID-sid ei mõeldud välja,
AI-häälega variandid jäeti kõrvale. Ajalugu
ja legend on ausalt eristatud, rahvad oma
nimedega, raskem ajalugu rahulikult,
salajasi tseremooniadetaile ei õpetata.
Uutes kaartides on õige vorm
„ebaõigluse kaitse“ ja „mantrad“.

Kahesaja üheksakümne neljas laine lisas Eesti
kohad, pühad ja rahvalaul sügavamalt igaüks oma
kaardina (uues failis `data-240.js`, videod
osas `data-videos-3.js`): kohad — Kuressaare
linnus, Haapsalu Valge Daam legendina ausalt
legendina, Tori põrgu, Helme koopad, Võru
Tamula järv, Endla raba, Matsalu laht,
Kõrvemaa rabad, Vooremaa järved, Alatskivi
loss, Aegna saar ja Piirissaar Peipsis
(olemasolevate kaartidega viljandi-lossimaed,
taevaskoda, piusa-koopad, oobikuorg-rouge,
karula-rahvuspark, sangaste-loss jt duplikaate
ei tehtud, lähedased kaardid tekstis slugiga
eristatud); pühad ja kombed — kolmekuningapäev,
tõnisepäev, munadepüha munade värvimine,
urbepäev, volbriöö, heinamaarjapäev,
lauritsapäev, rukkimaarjapäev, simunapäev,
andresepäev, luutsinapäev ja õnnevalamine
uusaastaööl (jüripäev, mihklipäev ja toomapäev
olid juba kogumikus); rahvalaul, tants ja
pillid — lorilaul, hiiu kannel, eesti torupill,
vilepill, karjapasun, tuljak, reinlender,
sõjalaul leina ja koduigatsusega vägivalda
ülistamata, meremehelaul, armulaul regilaulus,
võrokeelne laul ja mulgi laul (lõõtspill ja
labajalavalss olid juba kogumikus). 20 uuel
kaardil on mängija kontrollitud inimhäälega
salvestusena, lähedased vormid pealkirjas
ausalt märgituna. 16 kaarti jäi
kuulamislingiga, sest kindlat inimhäälega
laulu ei leitud või salvestus oli kogumikus
juba kasutusel — ID-sid ei mõeldud välja,
AI-häälega variandid jäeti kõrvale. Ajalugu
ja legend on ausalt eristatud, rahvad oma
nimedega, salajasi tseremooniadetaile ei
õpetata. Uutes kaartides on õige vorm
„ebaõigluse kaitse“ ja „mantrad“.

Kahesaja üheksakümne kolmas laine lisas
jumalannad ja naiste hääled sügavamalt igaüks
oma kaardina (uues failis `data-239.js`, videod
osas `data-videos-3.js`): India naisluuletajad
ja pühakud — Muktai sipelga mõistatus-abhang,
Lal Dedi puuvillalille vakh, Rup Bhavani,
Sahjo Bai, Ganga Sati Meru laul, Pan Bai
uhkuse mahajätmise laul, Devayani, Sharmishtha,
Sanjna, Surabhi, Nandini ja Svaha (olemasolevatel
kaartidel muktabai-abhang, lalla-ded-kashmir,
gangasati-bhajan, panbai jt on teised salmid,
eristus kaartidel slugiga ausalt märgitud);
maailma jumalannad — kreeka Iris, Hebe,
Nemesis, Eos, Gaia ja Rhea, vanapõhja Freya
ja Iðunn, anglosaksi Ēostre, Egiptuse Bastet,
Hathor ja Sekhmet; igapäevahetked — naise hääl,
ema hääl, vanaema lugu, õe laulmine, tüdruku
laul, naiste ring, naiste koor, ema kallistus,
vanaema käsi, õe kõne, sõbranna kõne ja naise
naer. 19 uuel kaardil on mängija kontrollitud
inimhäälega salvestusena, lähedased vormid
pealkirjas ausalt märgituna. 17 kaarti jäi
kuulamislingiga, sest kindlat inimhäälega laulu
ei leitud või salvestus oli kogumikus juba
kasutusel — ID-sid ei mõeldud välja, AI-häälega
variandid jäeti kõrvale. Ajalugu ja legend on
ausalt eristatud, rahvad oma nimedega,
salajasi tseremooniadetaile ei õpetata,
olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse kaitse“
ja „mantrad“.

Kahesaja üheksakümne teine laine lisas värvid,
kivid, metallid ja valgus sügavamalt igaüks oma
kaardina (uues failis `data-238.js`, videod osas
`data-videos-3.js`): India — sindura punane
pulber, anjana must silmapulber, gaura kuldvalge,
dhumra suitsuhall ja pingala pruunkollane värv,
sphatika mäekristall, vaikranta turmaliin,
abhraka vilgukivi, gairika punane ooker, naga
seesa, yashada tsink ja panchaloha viis metalli;
maailm — jaapani ao sineroheline, kõmri glas,
ovahimba otjize, Ghana kente värvid, Aotearoa
pounamu, Austraalia opaal, tuuri purpur, vismut
kristall, Liibüa kõrbe klaas, helendav meri,
inuittide qanik ja põhja valged ööd;
igapäevahetked — värvi valimine riietele, kivi
taskus kandmine, hõbeeseme puhastamine, akna
valguse jälgimine, küünlavalgus õhtul,
vikerkaare vaatamine, varju märkamine, peegli
puhastamine, klaasi sära, metallist ukselingi
soojus, liiva värvid rannas ja aia värvide
märkamine. 26 uuel kaardil on mängija
kontrollitud inimhäälega salvestusena, lähedased
vormid pealkirjas ausalt märgituna. 10 kaarti
jäi kuulamislingiga, sest kindlat inimhäälega
laulu ei leitud — ID-sid ei mõeldud välja,
AI-häälega variandid jäeti kõrvale. Ajalugu ja
legend on ausalt eristatud, rahvad oma nimedega,
salajasi tseremooniadetaile ei õpetata,
olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse kaitse“
ja „mantrad“.

Kahesaja üheksakümne esimene laine lisas pillid,
laul ja tants sügavamalt igaüks oma kaardina
(uues failis `data-237.js`, videod uues osas
`data-videos-3.js`, sest `data-videos-2.js` jõudis
~750 KB piirini): India — sangita muusika, gamaka
kaunistus, alapana raga avamine, pallavi refrään,
anupallavi teine rida, charanam salm, kriti
lauluvorm, varnam õppelaul, thillana lõputantsulaul,
javali armastuslaul, padam aeglane laul ja
jatiswaram rütmilaul; maailm — viiul, kitarr,
klaver, mandoliin, ukulele, banjo, saksofon,
trompet, klarnet, harf, tšello ja kontrabass;
igapäevahetked — pilliharjutamine, noodilugemine,
kooriproov, tantsutund, kodus tantsimine,
ümisemine omaette, vilepuhumine, käteplaksutamine
rütmis, uue laulu kuulamine, vana laulu
meenutamine, keelte vahetamine pillil ja
kontserdile minek. 35 uuel kaardil on mängija
kontrollitud inimhäälega salvestusena, lähedased
vormid pealkirjas ausalt märgituna. Jatiswaram
jäi kuulamislingiga, sest kindlat inimhäälega
lauluesitust ei leitud — ID-sid ei mõeldud välja,
AI-häälega variandid jäeti kõrvale. Ajalugu ja
legend on ausalt eristatud, rahvad oma nimedega,
salajasi tseremooniadetaile ei õpetata,
olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse kaitse“
ja „mantrad“.

Kahesaja üheksakümnes laine lisas päike, kuu,
tähed ja taevas sügavamalt igaüks oma kaardina
(uues failis `data-236.js`): India — tapana,
sahasrakirana, martanda ja amshuman päike,
himakara, sudhakara, shashanka ja nakshatrapati
kuu, taraka täht, jyotishchakra taevaratas ning
shukla paksha ja krishna paksha; maailm — kreeka
Helios, jaapani Tsukuyomi, Egiptuse Ra, Mexica
Tonatiuh ja Metztli, Mesopotaamia Sîn, havai
mahina, maoori marama, soome aurinko ja tähti,
leedu saulutė ja läti zvaigzne; igapäevahetked —
esimese tähe ootamine, ehatähe otsimine,
taevakaardi lugemine, teleskoobiga kuu vaatamine,
päikesekella vaatamine, kuu faaside kalendrisse
märkimine, virmaliste ootamine õhtul, langeva
tähe soov, päikese soojus nahal, tähevalguse all
istumine, hommikutaeva värvid ja õhtutaeva
värvid. 31 uuel kaardil on mängija kontrollitud
inimhäälega salvestusena, lähedased vormid
pealkirjas ausalt märgituna. Ra, Tonatiuh, Sîn,
marama ja zvaigzne jäid kuulamislingiga, sest
kindlat inimhäälega laulu ei leitud — ID-sid ei
mõeldud välja, AI-häälega variandid jäeti
kõrvale. Ajalugu ja legend on ausalt eristatud,
rahvad oma nimedega, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides
on õige vorm „ebaõigluse kaitse“ ja „mantrad“.

Kahesaja kaheksakümne üheksas laine lisas vili,
saak, toit ja tänulikkus sügavamalt igaüks oma
kaardina (uues failis `data-235.js`): India —
dhanya vili, shali riis, mudga munguba, chanaka
kikerhernes, haridra kurkum, dadima granaatõun,
panasa jakapuuvili, draksha viinamarjad, kharjura
dattel, tandula riis, payasa piimaroog ja ghrita
selitatud või; maailm — erntedank saksa saagitänu,
lughnasadh lammas, shinmai jaapani uus riis,
thanksgiving tänupäev, homowo ga uus mais,
iri ji igbo jamsipidu, ani filipiini saak, subak
bali riisiterrassid, tet trung thu vietnami
kuupidu, boun khao salak lao, minka andide
ühistöö ja chagra amazonase aed; igapäevahetked —
pudru keetmine hommikul, söögilaua katmine,
hommikusöögi tänu, lõunapausi vaikus, õhtusöögi
jagamine perega, tee valamine tassi, kohvi
jahvatamine, moosi keetmine, hapukapsa tegemine,
kurkide hapendamine, õunade kuivatamine ja vilja
aida koristamine. 32 uuel kaardil on mängija
kontrollitud inimhäälega salvestusena, lähedased
vormid pealkirjas ausalt märgituna. Panasa
jakapuuvili, kharjura dattel, tee valamine tassi
ja õunade kuivatamine jäid kuulamislingiga, sest
kindlat inimhäälega laulu ei leitud — ID-sid ei
mõeldud välja, AI-häälega variandid jäeti
kõrvale. Seeni ei kasutatud. Ajalugu ja legend on
ausalt eristatud, rahvad oma nimedega, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides
on õige vorm „ebaõigluse kaitse“ ja „mantrad“.

Kahesaja kaheksakümne kaheksas laine lisas mäed,
saared ja pühad maastikud sügavamalt igaüks oma
kaardina (uues failis `data-234.js`): India —
kolli mäed, palani mäed, shevaroy mäed, javadi
mäed, melagiri mäed, nallamala mäed, kangra org,
kullu org, parvati org, spiti org, markha org ja
harsil org; maailm — chimborazo mägi,
popocatepetl mägi, tahoma mägi, mauna loa,
wollumbin mägi, ruapehu mägi, doi inthanon mägi,
ölandi saar, delose saar, chiose saar, lanzarote
saar ja jersey saar; igapäevahetked — mäetipule
jõudmine, mäkke ronimine aeglaselt, mäelt alla
tulemine, vaateplatvormil seismine, kivihunniku
juures peatus, seljakoti mahapanemine puhkuseks,
tuule kuulamine mäeharjal, praamiga saarele
sõitmine, paadisillal istumine, majaka vaatamine
õhtul, merikarbi kõrva juurde panemine ja kanjoni
serval seismine. 20 uuel kaardil on mängija
kontrollitud inimhäälega salvestusena, lähedased
vormid pealkirjas ausalt märgituna. Shevaroy,
javadi ja melagiri mäed, parvati org, tahoma,
wollumbin, ruapehu ja doi inthanon mägi, ölandi,
delose, chiose, lanzarote ja jersey saar, mäelt
alla tulemine, vaateplatvormil seismine ja
kivihunniku juures peatus jäid kuulamislingiga,
sest kindlat inimhäälega laulu ei leitud — ID-sid
ei mõeldud välja, AI-häälega variandid jäeti
kõrvale. Ajalugu ja legend on ausalt eristatud,
rahvad oma nimedega, salajasi tseremooniadetaile
ei õpetata, olemasolevate kaartidega duplikaate ei
tehtud. Uutes kaartides on õige vorm „ebaõigluse
kaitse“ ja „mantrad“.

Kahesaja kaheksakümne seitsmes laine lisas jõed,
järved, mered ja allikad sügavamalt igaüks oma
kaardina (uues failis `data-233.js`): India —
srota vool, taranga laine, bindu piisk, apah veed
(Rigveda 10.9.1 salm), sagara meri, vapi tiik,
kupa kaev, nirjhara kosk, sangama ühinemine,
gomukha Ganga allikas, manasarovar järv ja
gangasagara; maailm — baikal järv, titicaca järv,
victoria järv, superior järv, tsaadi järv, eyre
järv, kariibi meri, araabia meri, bengali laht,
hudsoni laht, beringi meri ja korallimeri;
igapäevahetked — allikavee ammutamine, jõe voolu
jälgimine, järve ääres vaikimine, mere ääres
jalutamine, lainete kuulamine, kivi vette
viskamine, paadiga sõitmine, silla ületamine
jalgsi, kaevust vee võtmine, vihmavee kogumine,
tiigi ääres istumine ja oja vulina kuulamine.
29 uuel kaardil on mängija kontrollitud
inimhäälega salvestusena, lähedased vormid
pealkirjas ausalt märgituna. Srota, bindu, apah,
sangama, gangasagara, eyre ja beringi meri jäid
kuulamislingiga, sest kindlat inimhäälega laulu
ei leitud — ID-sid ei mõeldud välja, AI-häälega
variandid jäeti kõrvale. Ajalugu ja legend on
ausalt eristatud, rahvad oma nimedega, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides
on õige vorm „ebaõigluse kaitse“ ja „mantrad“.

Kahesaja kaheksakümne kuues laine lisas puud,
lilled ja taimed sügavamalt igaüks oma kaardina
(uues failis `data-232.js`): India — punnaga puu,
nagakesara lill, priyangu lill, lodhra puu, karpura
kamperpuu, agaru agarpuu, devadaru seeder, khadira
akaatsia, aparajita lill, tagara lill, karnikara
lill ja plaksha puu; Põhjamaa — toomingas, haab,
lepp, sarapuu, jugapuu, kibuvits, lavendel, sinilill,
ülane, kannike, karikakar ja võilill; igapäevahetked
— lille vaasi panemine, kimbu sidumine, lehtede
riisumine, puu kallistamine, käbi korjamine,
tammetõru korjamine, õuna korjamine, marjade
korjamine, lille lõhnamine, lehe raamatu vahele
panemine, seemnete hoidmine ümbrikus ja oksa vees
juurutamine. 20 uuel kaardil on mängija kontrollitud
inimhäälega salvestusena, lähedased vormid
pealkirjas ausalt märgituna (sh punnaga puu nimi
raga Punnagavarali nimes, kibuvitsa tume ballaad
ausalt hoiatatuna ja karikakra AI-cover kõrvale
jäetuna). Priyangu, lodhra, devadaru, khadira,
aparajita, tagara, plaksha, haab, lepp, sarapuu,
sinilill, ülane, kannike, käbi korjamine, lehe
raamatu vahele panemine ja seemnete hoidmine
jäid kuulamislingiga, sest kindlat inimhäälega
laulu ei leitud — ID-sid ei mõeldud välja. Ajalugu
ja legend on ausalt eristatud, rahvad oma nimedega,
salajasi tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides
on õige vorm „ebaõigluse kaitse“ ja „mantrad“.

Kahesaja kaheksakümne viies laine lisas loomad,
linnud ja väikesed olendid sügavamalt igaüks oma
kaardina (uues failis `data-231.js`): India —
Uchchaihshravas taevahobune, Gandabherunda
kahepealine lind, kinnara taevalik laulik,
krishnamriga must antiloop, nilgai sinine antiloop,
gavaya gaur, shalya okassiga, nakula mangusta,
bhramara mesilane, kukkuta kukk, shvana koer ja
ushtra kaamel; maailma rahvad — sámi goaskin
kotkas, ainu kotan-kor-kamuy öökull, ketšua
kuntur kondor, maasai enkishu kari, Kānaka Maoli
honu merikilpkonn, mongoli takhi hobune,
euskaldunak txori lind, na Gaeil dreoilin
pöialpoiss, korea kkachi harakas, inuitide nanuq
jääkaru, māori huia lind ja tyvalar at hobune;
igapäevahetked — kassi aknal istumine, koera
uksel tervitamine, tihase talvine aknakülastus,
liblika ootamine õiel, mesilase joomine
veekaussist, sipelgate raja jälgimine, ämbliku
võrgu kastehommik, konna krooksumine tiigi ääres,
orava pähkle peitmine, siili õhtune ringkäik,
kuldnoka laul katusel ja mustrasta õhtulaul.
21 uuel kaardil on mängija kontrollitud
inimhäälega salvestusena, lähedased vormid
pealkirjas ausalt märgituna. Gandabherunda,
kinnara, krishnamriga, nilgai, gavaya, shalya,
nakula, sámi goaskin, ainu öökull, mongoli takhi,
māori huia, tihase aknakülastus, ämbliku võrk,
siili ringkäik ja kuldnoka laul jäid
kuulamislingiga, sest kindlat inimhäälega laulu
ei leitud — ID-sid ei mõeldud välja. Ajalugu ja
legend on ausalt eristatud, rahvad oma nimedega,
vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides
on õige vorm „ebaõigluse kaitse“ ja „mantrad“.

Kahesaja kaheksakümne neljas laine lisas kaitse ja
ebaõigluse kaitse sügavamalt igaüks oma kaardina
(uues failis `data-230.js`): India — rakshana
kaitsmise tegu, rakshaka kaitsja, rakshita kaitstu,
raksha-sutra kaitse lõng, kavaca kaitserüü,
dharma-raksha, satya-raksha, dharma-sabha,
sharana varjupaik, ashraya tugi, trana päästmine ja
palana hoidmine; maailma kaitse ja õigluse sõnad —
kreeka eunomia heakord, rooma justitia õiglus,
sumeri amagi vabastus, mesopotaamia kittum ja
misharum, heebrea tzedek ja mishpat, araabia adl ja
mizan, pärsia dad ja asha, hiina zhengyi ja yi,
jaapani seigi ja mamori, korea jeongui õiglus,
suahiili haki ja ulinzi ning maoori tika ja pono;
igapäevahetked — lapse kuulamine rahulikult,
vaikuse murdmine lähedase juures, turvaline tee koju
õhtul, kodu õhtune ringkäik, sündmuse
üleskirjutamine samal õhtul, palve „kirjuta see
üles“, oluliste numbrite nimekiri paberil, varuvõti
usaldusväärse inimese juures, koju jõudmise sõnum
sõbrale, taskulamp käepärast, lapse turvaline
täiskasvanu ja oma aja kaitsmine kalendris. 27 uuel
kaardil on mängija kontrollitud inimhäälega
salvestusena, lähedased vormid ja kogumikud
pealkirjas ausalt märgituna. Rakshaka, dharma-raksha,
dharma-sabha, trana, kreeka eunomia, sumeri amagi,
mesopotaamia kittum-misharum, pärsia dad-asha ja
korea jeongui jäid kuulamislingiga, sest kindlat
inimhäälega laulu ei leitud — ID-sid ei mõeldud
välja. Ajalugu ja legend on ausalt eristatud, rahvad
oma nimedega, raskem ajalugu ja ebaõiglus rahulikult,
vägivalda ei ülistata, salajasi tseremooniadetaile ei
õpetata, olemasolevate kaartidega duplikaate ei
tehtud. Uutes kaartides on õige vorm „ebaõigluse
kaitse“ ja „mantrad“.

Kahesaja kaheksakümne kolmas laine lisas rahu ja
sisemise vaikuse sügavamalt igaüks oma kaardina
(uues failis `data-229.js`): India — sama
meelerahu, sukha kergus, prasannata heledus,
mukti vabanemine, nirodha rahunemine,
chitta-prasadana meele selginemine, klesha
sisemine pinge, asmita mina-tunne, abhinivesha
kinnihoidmine, raga kiindumus, dvesha
tõrjumine ja chitta-vritti meelelainetused;
maailma rahu- ja vaikusõnad — jaapani heiwa,
korea pyeonghwa, hiina heping, tai santiphap,
indoneesia damai, tagalogi kapayapaan,
vietnami binh an, urdu sukoon, jaapani seijaku
vaikus, jaapani ma paus ja tühjus, walesi
heddwch ja iiri siochain; igapäevahetked —
akna all istumine, tee jahtumise ootamine,
kella tiksumise kuulamine, raamatu sulgemine
pärast lugemist, käte puhkamine süles,
silmade puhkamine kaugusse vaadates,
jalutuskäik ilma telefonita, pingil istumine
pargis, vee joomine aeglaselt, vihma
kuulamine katusel, kodu vaikus pärast külalisi
ja rongis vaikne sõit. 24 uuel kaardil on
mängija kontrollitud inimhäälega salvestusena,
lähedased vormid pealkirjas ausalt märgituna.
Sama meelerahu, prasannata heledus, nirodha
rahunemine, chitta-prasadana, klesha sisemine
pinge, asmita mina-tunne, raga kiindumus,
dvesha tõrjumine, chitta-vritti
meelelainetused, hiina heping, jaapani ma ja
iiri siochain jäid kuulamislingiga, sest
kindlat inimhäälega laulu ei leitud — ID-sid ei
mõeldud välja. Ajalugu ja legend on ausalt
eristatud, rahvad oma nimedega, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides
on õige vorm „ebaõigluse kaitse“ ja „mantrad“.

Kahesaja kaheksakümne teine laine lisas looduse,
aastaajad ja ilma sügavamalt igaüks oma kaardina
(uues failis `data-228.js`): India — pavana tuul,
anila tuul, samira tuuleke, vidyut välk, abhra
pilv, jalada vihmapilv, vrishti vihm, hima lumi,
shita külm, nabha taevas, vasundhara maa ja
aranya mets; maailma aastaajad ja ilm — jaapani
tsuyu vihmaaeg, soome kaamos pime aeg, kreeka
meltemi tuul, itaalia tramontana tuul, aafrika
harmattan tuul, kanada chinook tuul, argentiina
pampero tuul, peruu garua udu, korea jangma
vihmaaeg, hiina meiyu vihmaaeg, jaapani haru
ichiban kevadtuul ja norra midnattsol
keskööpaike; igapäevahetked — vihmavarju
avamine, kummikute jalga panemine, lume
lükkamine, akna udu pühkimine, lehtede sahina
kuulamine, lume krudina kuulamine, porilombi
peegeldus, lumehelbe püüdmine, sooja kampsuni
selga panemine, varju pikkuse vaatamine, riiete
kuivatamine tuules ja aia kastmine kuival
õhtul. 28 uuel kaardil on mängija kontrollitud
inimhäälega salvestusena, lähedased vormid
pealkirjas ausalt märgituna. Vrishti vihm, shita
külm, aranya mets, kreeka meltemi, argentiina
pampero, hiina meiyu, jaapani haru ichiban ja
akna udu pühkimine jäid kuulamislingiga, sest
kindlat inimhäälega laulu ei leitud — ID-sid ei
mõeldud välja. Ajalugu ja legend on ausalt
eristatud, rahvad oma nimedega, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides
on õige vorm „ebaõigluse kaitse“ ja „mantrad“.

Kahesaja kaheksakümne esimene laine lisas kodu
ja igapäevaelu sügavamalt igaüks oma kaardina
(uues failis `data-227.js`): India — nilaya
elupaik, avasa eluase, sadanam maja, kutira onn,
agara kodu, vasati elupaik, sthana koht, dhama
asukoht, bhavana hoone, nivesha elupaik,
grihastha majaperemees ja alaya asukoht;
maailma kodusõnad — jaapani ie, korea jip, hiina
jia, soome koti, leedu namai, poola dom, itaalia
casa, hispaania hogar, saksa Zuhause, türgi ev,
suahiili nyumba ja mongoolia ger jurt;
igapäevahetked — akna pesemine, leiva
küpsetamine, supi keetmine, küünla süütamine
kodus, ahju kütmine, puude toomine tuppa,
lillede kastmine aknalaual, kassi toitmine,
koera jalutamine, pesu kuivatamine, särgi
triikimine ja vaiba kloppimine. 32 uuel kaardil
on mängija kontrollitud inimhäälega
salvestusena, lähedased vormid pealkirjas ausalt
märgituna. Sadanam, leedu namai, hispaania hogar
ja saksa Zuhause jäid kuulamislingiga, sest
kindlat inimhäälega laulu ei leitud — ID-sid ei
mõeldud välja. Ajalugu ja legend on ausalt
eristatud, rahvad oma nimedega, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides
on õige vorm „ebaõigluse kaitse“ ja „mantrad“.

Kahesaja kaheksakümnes laine lisas armastuse,
pere ja sõpruse sügavamalt igaüks oma kaardina
(uues failis `data-226.js`): India — mamata
emalik hellus, pranaya lähedus, vallabha armas
kaaslane, sahachari kaaslane, sahadharmini
kaaslane, janani ema, duhita tütar, patni
abikaasa, suhrit hea sõber, priyatama kõige
kallim, ardhangini poolkeha ja sahodari õde;
maailma pere- ja armastussõnad — maoori whānau,
jaapani kazoku, korea gajok, hiina jiating,
soome perhe, läti ģimene, leedu šeima, poola
rodzina, itaalia famiglia, hispaania familia,
samoa ʻāiga ja soome rakkaus; igapäevahetked —
kallistamine hommikul, sõbrale helistamine,
kirja kirjutamine sõbrale, koos laulmine köögis,
naabrile supi viimine, sõbra sünnipäeva
meelespidamine, vabandamine sõbra ees, tänamine
kaaslase ees, üksteise kuulamine, käe õlale
panemine, kingituse pakkimine lähedasele ja ukse
lahti hoidmine teisele. 33 uuel kaardil on
mängija kontrollitud inimhäälega salvestusena,
lähedased vormid pealkirjas ausalt märgituna.
Sahadharmini, leedu šeima ja hispaania familia
jäid kuulamislingiga, sest kindlat inimhäälega
laulu ei leitud — ID-sid ei mõeldud välja.
Ajalugu ja legend on ausalt eristatud, rahvad
oma nimedega, salajasi tseremooniadetaile ei
õpetata, olemasolevate kaartidega duplikaate ei
tehtud. Uutes kaartides on õige vorm
„ebaõigluse kaitse“ ja „mantrad“.

Kahesaja seitsmekümne üheksas laine lisas hommiku,
tänulikkuse ja valguse sügavamalt igaüks oma
kaardina (uues failis `data-225.js`): India —
prabhata hommikuvalgus, pratyusha koit, jyoti
valgusekiir, prakasha selge valgus, kirana
päikesekiir, dipika väike lamp, archi leek,
prabha sära, bhaskara päike, divakara
päevategija, ravi päike ja bhanu päike; maailma
hommikutervitused — walesi bore da, iiri maidin
mhaith, šoti madainn mhath, baski egun on,
katalaani bon dia, portugali bom dia, itaalia
buongiorno, kreeka kalimera, türgi günaydın,
heebrea boker tov, suahiili habari za asubuhi ja
maoori ata mārie; igapäevahetked — esimese
linnulaulu kuulamine, kaste vaatamine hommikul,
tee tassi soojus peopesas, päikesekiir põrandal,
juuste kammimine hommikul, kingapaelte sidumine,
tänu hingamise, käte, silmade, jalgade ja naabri
eest ning kolme asja üleskirjutamine. 35 uuel
kaardil on mängija kontrollitud inimhäälega
salvestusena, lähedased vormid ja kogumikud
pealkirjas ausalt märgituna. Prabha sära jäi
kuulamislingiga, sest kindlat nimetatud
inimhäälega laulu ei leitud — ID-sid ei mõeldud
välja. Ajalugu ja legend on ausalt eristatud,
rahvad oma nimedega, raskem ajalugu ja ebaõiglus
rahulikult, vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides
on õige vorm „ebaõigluse kaitse“ ja „mantrad“.

Kahesaja seitsmekümne kaheksas laine lisas leina,
mälu ja hüvastijätu sügavamalt igaüks oma kaardina
(uues failis `data-224.js`), õrnalt: India —
shoka lein, vilapa itk, ashru pisar, smarana
mälestamine, Vaitarani jõgi, udaka shanti,
dashagatra, Narayana bali, ekadashaha, tila
udaka, kusha rohi mälestuses ja Ganga mälestus;
maailm — juudi shiva istumine leinas, sheloshim,
korea charye, jaapani hatsubon, iiri keening itk,
kreeka miroloi, walesi hiraeth igatsus, akani
libatsioon, toraja ma'nene, bali ngaben,
radunitsa ja läti veļu laiks; igapäevahetked —
viimase kõnesõnumi hoidmine, foto raamis,
saatmata kiri lahkunuile, sünnipäev ilma temata,
mälestuspuu istutamine, salli hoidmine, tema laulu
kuulamine, tema retsepti tegemine, loo jutustamine
lapsele lahkunuist, koju naasmine matustelt,
asjade sorteerimine armastusega ja riiete edasi
andmine. 32 uuel kaardil on mängija kontrollitud
inimhäälega salvestusena, lähedased vormid
pealkirjas ausalt märgituna. Akani libatsioon,
ma'nene, ngaben ja veļu laiks jäid kuulamislingiga,
sest kindlat inimhäälega laulu ei leitud — ID-sid ei
mõeldud välja. Ajalugu ja legend on ausalt
eristatud, rahvad oma nimedega, raskem ajalugu ja
ebaõiglus rahulikult, vägivalda ei ülistata,
salajasi tseremooniadetaile ei õpetata,
olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse kaitse“
ja „mantrad“.

Kahesaja seitsmekümne seitsmes laine lisas julguse
ja uue alguse sügavamalt igaüks oma kaardina
(uues failis `data-223.js`): India mõisted ja
naiste hääled — dhriti kindlus, sthairya püsivus,
arambha algus, pratijna tõotus, prayatna pingutus,
ojas elujõud, Raziya Sultan, Sarojini Naidu, Aruna
Asaf Ali, gambhirya sügav rahulikkus, achala
liikumatu ja vikrama samm ette; maailma rahvaste
julguse sõnad — kreeka andreia, rooma fortitudo,
jaapani ganbaru, hiina yongqi, araabia shaja'a,
heebrea ometz, suahiili ujasiri, maoori maia, havai
koa, mongoolia zorig, türgi cesaret ja kreeka
foiniks tuhast tõusmine; igapäevahetked — raske
kõne tegemine, uue keele esimene sõna, uue töö
esimene päev, kolimine uude koju, esimene
esinemine, ujuma õppimine, jalgrattaga sõitma
õppimine, üksi reisimine, juuste lõikamine uue
alguse märgina, vana harjumuse lõpetamine, ukse
avamine hommikul ja trepist üles astumine. 30 uuel
kaardil on mängija kontrollitud inimhäälega
salvestusena, lähedased vormid ja kogumikud
pealkirjas ausalt märgituna; juba kogumikus olnud
salvestused asendati teiste esitustega. Prayatna,
ojas, gambhirya, achala, vikrama ja ganbaru jäid
kuulamislingiga, sest kindlat inimhäälega laulu ei
leitud — ID-sid ei mõeldud välja. Ajalugu ja legend
on ausalt eristatud, rahvad oma nimedega, raskem
ajalugu ja ebaõiglus rahulikult, vägivalda ei
ülistata, salajasi tseremooniadetaile ei õpetata,
olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse kaitse“
ja „mantrad“.

Kahesaja seitsmekümne kuues laine lisas une,
puhkuse ja õhtu sügavamalt igaüks oma kaardina
(uues failis `data-222.js`), traditsiooni keeles:
India — shayana lamamine, shayya voodi, talpa ase,
hindola kiik, charpai nöörvoodi, supti uni, nisha
öö, prahara öövaht, chandrika kuuvalgus, sandhya
deepam õhtulamp, dolotsava kiigepidu ja palna
häll; maailma head-ööd ja hällilaulud — saksa
Schlaf, Kindlein, schlaf, prantsuse Fais dodo,
jaapani oyasumi, korea jal ja-yo, hiina wan an,
kreeka kalinihta, portugali boa noite, soome hyvää
yötä, läti labanakt, poola dobranoc, türgi iyi
geceler ja pärsia shab bekheir; igapäevahetked —
voodi tegemine õhtul, padja kloppimine, pidžaama
selgapanemine, äratuskella seadmine, homse riiete
valmispanek, öölambi süütamine, vaikuse kuulamine
enne und, päeva lahtilaskmine, hingamine voodis,
kesköine ärkamine rahuga, varajane magamaminek ja
kassi nurrumine õhtul. 33 uuel kaardil on mängija
kontrollitud inimhäälega salvestusena, lähedased
vormid pealkirjas ausalt märgituna; juba kogumikus
olnud salvestused asendati teiste esitustega.
Shayya, talpa ja dolotsava jäid kuulamislingiga,
sest kindlat inimhäälega laulu ei leitud — ID-sid
ei mõeldud välja. Ajalugu ja legend on ausalt
eristatud, rahvad oma nimedega, raskem ajalugu ja
ebaõiglus rahulikult, vägivalda ei ülistata,
salajasi tseremooniadetaile ei õpetata,
olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse kaitse“
ja „mantrad“.

Kahesaja seitsmekümne viies laine lisas tarkuse,
raamatud ja õppimise sügavamalt igaüks oma kaardina
(uues failis `data-221.js`): India — grantha raamat,
lipi kiri, akshara silp, shabda heli, vak kõne,
jnana teadmine, prajna tarkus, chitta meel,
shastra õpetus, sutra niit, bhashya seletus ja
tika kommentaar; maailma kirjad — brahmi,
kharoshthi, devanagari, tamili, tiibeti ja mongoli
kiri, hangul, kana, kiilkiri, hieroglüüfid,
foiniikia tähestik ja cherokee kiri; raamatu
materjal ja igapäevane lugemine — paber ja Cai Lun,
papüürus, pärgament, savitahvel, trükikunst,
raamatu laenamine, leheküljemärk, raamatupood,
lugemisnurk, vaikne lugemine, jutuvestmine ja
kirja harjutamine. 31 uuel kaardil on mängija
kontrollitud inimhäälega salvestusena, lähedased
vormid pealkirjas ausalt märgituna; juba kogumikus
olnud salvestused asendati teiste esitustega.
Bhashya, tika, papüürus, pärgament ja kana jäid
kuulamislingiga, sest kindlat uut inimhäälega laulu
ei leitud — ID-sid ei mõeldud välja. Ajalugu ja
legend on ausalt eristatud, rahvad oma nimedega,
raskem ajalugu ja ebaõiglus rahulikult, vägivalda
ei ülistata, salajasi tseremooniadetaile ei õpetata,
olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse kaitse“
ja „mantrad“.

Kahesaja seitsmekümne neljas laine lisas raha,
külluse ja ausa tasu sügavamalt igaüks oma kaardina
(uues failis `data-220.js`), ilma raha lubadusteta:
India — bhandara ait, nishka kuldmunt, karshapana
munt, shreni ühing, sartha karavan, panya kaup,
labha aus kasu, vyaya kulu ja tasakaal, sanchaya
varu, nidhi aare, annadana toidu andmine ja
jaladana vee andmine; maailm — Midase
kuldpuudutus legendina, kauri teokarbid rahamaailmas,
sool kui palk, kakaooad rahamaailmas, arvepulk,
shemita puhkeaasta, juubeliaasta võlgade
vabastamine, kümnis, Rochdale'i ühistu, õiglane
kaubandus, harambee ühisabi ja bayanihan ühine
töö; igapäevahetked — rahakoti korrastamine,
müntide loendamine, ootamine enne ostu, asja
parandamine ostu asemel, jagamiskapp, tasu
vastuvõtmine tänuga, hinna küsimine rahulikult,
kuivainete varu, kingitus oma kätega, vahetuskaup
sõbraga, müüja tänamine ja eelarve paberil.
33 uuel kaardil on mängija kontrollitud
inimhäälega salvestusena, lähedased vormid
pealkirjas ausalt märgituna; vyaya, arvepulk ja
nidhi jäid kuulamislingiga, sest kindlat uut
inimhäälega laulu ei leitud (nidhi kandidaadi
salvestus oli kogumikus juba kasutusel) — ID-sid
ei mõeldud välja. Ajalugu ja legend on ausalt
eristatud, rahvad oma nimedega, raskem ajalugu
ja ebaõiglus rahulikult, vägivalda ei ülistata,
salajasi tseremooniadetaile ei õpetata,
olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse kaitse“
ja „mantrad“.

Kahesaja seitsmekümne kolmas laine lisas kodu, töö
ja igapäevaelu sügavamalt igaüks oma kaardina
(uues failis `data-219.js`): India — grihini
majaperenaine, pancha-mahayajna viis igapäevast
ohvrit, tantuvaya kangur, kumbhakara pottsepp,
lohakara sepp, taksha puusepp, rajaka pesupesija,
malakara lillepärjategija, krishivala talunik,
pachaka kokk, vanij kaupmees ja deepa-lakshmi
kodulamp; maailm — jaapani engawa veranda, korea
ondol põrandaküte, hiina siheyuan sisehooviga maja,
mongolite ger, türgi kilim vaip, maroko riad
sisehoov, kreeka agora turuplats, soome mökki
suvemaja, eesti rehetuba, pueblo adobe savimaja,
inuittide iglu ning tsunft ja õpipoiss;
igapäevahetked — nõude pesemine rahulikult,
põranda pühkimine, riiete kokku voltimine, nööbi
õmblemine, ostunimekirja tegemine, turul käimine,
leiva lõikamine, supi segamine, laua katmine,
töölauda korrastamine, võtmete oma kohale
panemine ja kingade puhastamine. 33 uuel kaardil
on mängija kontrollitud inimhäälega salvestusena,
lähedased vormid pealkirjas ausalt märgituna;
pancha-mahayajna, pachaka ja vanij jäid
kuulamislingiga, sest kindlat inimhäälega laulu
ei leitud (pancha-mahayajnal ainult loengud,
pachakal kindlad laulud juba kogumikus, vanijil
AI-kahtlusega või ebaselge esitajaga variandid) —
ID-sid ei mõeldud välja. Ajalugu ja legend on
ausalt eristatud, rahvad oma nimedega, raskem
ajalugu ja ebaõiglus rahulikult, vägivalda ei
ülistata, salajasi tseremooniadetaile ei õpetata,
olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse kaitse“
ja „mantrad“.

Kahesaja seitsmekümne teine laine lisas armastuse,
pere ja sõpruse sügavamalt igaüks oma kaardina
(uues failis `data-218.js`): India — vatsalya
vanema armastus lapse vastu, sakha sõber, bandhu
sugulane, kutumba pere, priya armas, hridaya süda,
karuna kaastunne, maitri sõbralikkus, seva
teenimine lähedaste heaks, kshama andestus peres,
samatva võrdne kohtlemine ja sambandha side;
maailm — jaapanlaste kizuna side, korealaste jeong
kiindumus, hiinlaste ren inimlikkus ja xiao
vanemate austus, araablaste hubb, pärslaste eshgh,
maooride aroha, keltide anam cara hingesõber,
põhjalaste frændi sugulane, juutide ahavah ja
hesed, valentinipäev ehk sõbrapäev ja jaaniöö
armastus; igapäevahetked — kallistus uksel, käest
kinni hoidmine jalutuskäigul, sõbra kiri
ootamatult, isa tööriistade laenamine, õe ja venna
ühine nali, lapse käe hoidmine ülekäigurajal,
pildi vaatamine albumist, koos naermine,
vabandamine pärast tüli, koos söögi tegemine
lähedasega, hea öö soovimine lähedasele ja lillede
toomine ilma põhjuseta. 32 uuel kaardil on mängija
kontrollitud inimhäälega salvestusena, lähedased
vormid pealkirjas ausalt märgituna; sakha,
kutumba, kshama ja samatva jäid kuulamislingiga,
sest kindlat inimhäälega laulu ei leitud — ID-sid
ei mõeldud välja. Ajalugu ja legend on ausalt
eristatud, rahvad oma nimedega, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides
on õige vorm „ebaõigluse kaitse“ ja „mantrad“.

Kahesaja seitsmekümne esimene laine lisas looduse,
aastaajad ja ilma sügavamalt igaüks oma kaardina
(uues failis `data-217.js`): India — Meghaduta
pilve-kuller, Indradhanush Indra vibu, vidyut
välgusähvatus, stanayitnu äikesemürin, himapata
lumesadu, tushara harmatis, uttarayana ja
dakshinayana päikese teed, ulka langev täht,
Kalidasa Ritusamhara, kumuda öölootos ja ankura
idu; maailma aastaajad — jaapanlaste 72
mikroaastaaega, momijigari, yukimi ja tsukimi,
hiinlaste 24 päikeseterminit, kreeklaste Horaid,
vanaegiptlaste akhet, havailaste makahiki,
ketšuate Inti Raymi, iirlaste Beltane, saamide
kaamos ja kunwinjku kuus aastaaega;
igapäevahetked — esimene lumi, jääkristallid
aknal, harmatis rohul, vihmapiisad aknal, mulla
lõhn pärast vihma, heinamaa lõhn, ritsikate laul
õhtul, pääsukeste saabumine, sookurgede lend,
mesilaste sumin õitel, rahe krabin katusel ja
oja vulin. Kõigil 36 uuel kaardil on mängija
kontrollitud inimhäälega salvestusena, lähedased
vormid pealkirjas ausalt märgituna — ID-sid ei
mõeldud välja. Ajalugu ja legend on ausalt
eristatud, rahvad oma nimedega, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides
on õige vorm „ebaõigluse kaitse“ ja „mantrad“.

Kahesaja seitsmekümnes laine lisas rahu ja
sisemise vaikuse sügavamalt igaüks oma kaardina
(uues failis `data-216.js`): India rahumõisted —
shama meele rahu, dama meelte rahu, titiksha
kannatlikkuse jõud, uparati tagasi tõmbumine,
samadhana meele kogumine, mumukshutva südame
igatsus, kaivalya vabanemine, nirvana rahu,
brahmavihara neli mõõtmatut, mudita rõõm teise
üle, upeksha tasakaal ja aparigraha
haaramatus; maailma rahutraditsioonid —
hesychia püha vaikus, Eirene, ataraxia,
tranquillitas, salaam, shalom, lagom, wabi-sabi,
kintsugi, shinrin-yoku, zazen ja hooponopono;
igapäevased vaikusehetked — küünlaleegi
vaatamine, lume langemise vaatamine, akna ääres
istumine, telefoni kõrvale panemine, vaikne
jalutuskäik, päikeseloojangu vaatamine, öise
taeva vaatamine, sooja joogi aeglaselt joomine,
kätte aeglaselt pesemine, hingamine enne
vastust, toa tuulutamine hommikul ja puu all
istumine. Mängija on 27 uuel kaardil
kontrollitud inimhäälega salvestusena, lähedased
vormid ja kogumikud pealkirjas ausalt
märgituna; ülejäänud 9 (shama, dama, titiksha,
uparati, samadhana, mumukshutva, brahmavihara,
Eirene ja kätte aeglaselt pesemine) jäid
kuulamislingiga, sest kindlat inimhäälega
lauldud salvestust ei leitud — ID-sid ei mõeldud
välja. Ajalugu ja legend on ausalt eristatud,
rahvad oma nimedega, raskem ajalugu ja ebaõiglus
rahulikult, vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides
on õige vorm „ebaõigluse kaitse“ ja „mantrad“.

Kahesaja kuuekümne üheksas laine lisas kaitse ja
ebaõigluse kaitse sügavamalt igaüks oma kaardina
(uues failis `data-215.js`): India kaitse mõisted
ja sümbolid — abhaya-dana, prapatti, torana,
purna-kalasha, khetaka kilp, trishula, gopuram,
pinaka, Uda Devi, Avantibai Lodhi, Chand Bibi ja
Bhuvaneshvari; maailma õiglus ja ühine kaitse —
Ma'at, Themis, Dike, Forseti, Shamash, Mithra
leping, Fides, Althing, naiste hääleõigus, Balti
kett, Soolamarss ning valge lipp ja rahulepe;
igapäevased piirid, paberiselgus ja ühine hoidmine
— tähitud kiri, kättesaamise kinnitus, surve all
allkirjast keeldumine, koopia endale, tähtaja
kalendrisse märkimine, rahulik küsimus „kus on
leping“, suulise lubaduse paberile panemine,
tunnistaja nime üleskirjutamine, samm tagasi ja
ruumist lahkumine, sõna „stop“, ühine kiri ning
rahumeelne koos laulmine. Mängija on 26 uuel
kaardil kontrollitud inimhäälega salvestusena,
lähedased vormid ja kogumikud pealkirjas ausalt
märgituna; ülejäänud 10 (torana, trishula, Uda
Devi, Chand Bibi, Dike, Shamash, Mithra leping,
Fides, Althing ja ühine kiri) jäid
kuulamislingiga, sest kindlat inimhäälega lauldud
salvestust ei leitud — ID-sid ei mõeldud välja.
Ajalugu ja legend on ausalt eristatud, rahvad oma
nimedega, raskem ajalugu ja ebaõiglus rahulikult,
vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides
on õige vorm „ebaõigluse kaitse“ ja „mantrad“.

Kahesaja kuuekümne kaheksas laine lisas jumalannad
ja naiste hääled sügavamalt igaüks oma kaardina
(uues failis `data-214.js`): India naiste hääled —
Lalleshwari, Arnimal, Rupan Bai, Dayabai,
Mahapajapati Gotami, Isidasi ja Sumedha; maailma
jumalannad — Inanna, Asherah, Cybele, Artemis,
Demeter, Persephone, Aphrodite, Hestia, Hecate,
Selene, Freyja, Frigg, Mokosh, Morana, Baba Yaga,
Morrigan, Brigid, Epona, Pachamama, Oshun, Yemaya,
Mami Wata, Amaterasu, Nuwa, Pele, Papatuanuku,
Guadalupe ja Ixchel; naiste hääled igapäevaelus —
ema hällilaul. Mängija on 29 uuel kaardil
kontrollitud inimhäälega salvestusena, lähedased
vormid ja kogumikud pealkirjas ausalt märgituna;
ülejäänud 7 (Mahapajapati Gotami, Isidasi, Sumedha,
Asherah, Cybele, Nuwa ja Ixchel) jäid
kuulamislingiga, sest kindlat inimhäälega lauldud
salvestust ei leitud — ID-sid ei mõeldud välja.
Ajalugu ja legend on ausalt eristatud, rahvad oma
nimedega, raskem ajalugu ja ebaõiglus rahulikult,
vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides
on õige vorm „ebaõigluse kaitse“ ja „mantrad“.

Kahesaja kuuekümne seitsmes laine lisas Okeaania
rahvad ja paigad sügavamalt igaüks oma kaardina
(uues failis `data-213.js`): Austraalia
põlisrahvad — yolngu, pitjantjatjara, noongar,
wiradjuri, gamilaraay, bundjalung, darug,
yorta yorta, gunditjmara, adnyamathanha,
barkandji ja meriam rahvas Torrese väina
idasaartel; Melaneesia ja Mikroneesia — asmat,
korowai, enga, iatmul, kaluli, Beqa saar ja
tulekondijad, Yasawa saared, Maré saar, Kosrae,
Satawal, Banaba ja Nanumea; Polüneesia,
Aotearoa ja Havai — Ngāpuhi, Ngāti Porou,
Ngāti Kahungunu, Taranaki Maunga,
Te Rerenga Wairua, Rakiura, Kīlauea, Mauna Kea,
Molokaʻi, Upolu, Tongatapu ja Atiu. Mängija on
24 uuel kaardil kontrollitud inimhäälega
salvestusena, lähedased vormid ja kogumikud
pealkirjas ausalt märgituna; ülejäänud 12
(gunditjmara, adnyamathanha, meriam, asmat,
korowai, iatmul, kaluli, Beqa, Satawal,
Taranaki, Rakiura ja Atiu) jäid kuulamislingiga,
sest kindlat inimhäälega lauldud salvestust ei
leitud — ID-sid ei mõeldud välja. Ajalugu ja
legend on ausalt eristatud, rahvad oma
nimedega, raskem ajalugu ja ebaõiglus
rahulikult, vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes
kaartides on õige vorm „ebaõigluse kaitse“ ja
„mantrad“.

Kahesaja viiekümne kolmas laine lisas armastuse,
pere ja sõpruse sügavamalt igaüks oma kaardina
(uues failis `data-199.js`): India — sneha õrn
kiindumus, anuraga sügav kiindumus, prema
armastus, dampati abielupaar, yugala paar,
bhrata-bhagini vend ja õde, pitamaha isapoolne
vanaisa, matamaha emapoolne vanaisa, svajana omad
inimesed, satsanga heade seltskond, kalyana-mitra
hea sõber ja rati armastuse rõõm; maailm — agape,
philia, storge, eros, ubuntu, aloha, ohana,
saudade, hygge, sobremesa, fika ja meraki;
igapäevahetked — sõbra külastus, kirja saatmine
lähedasele, kõne emale, koos tee joomine, käe
hoidmine, kallistus, leppimine pärast tüli, tänu
sõbrale, abi palumine, kuulamine ilma
katkestamata, koos vaikimine ja ühine
jalutuskäik. Mängija on 31 uuel kaardil
kontrollitud inimhäälega salvestusena, lähedased
vormid pealkirjas ausalt märgituna; ülejäänud 5
jäid kuulamislingiga, sest kindlat inimhäälega
lauldud salvestust ei leitud — ID-sid ei mõeldud
välja. Ajalugu ja legend on ausalt eristatud,
rahvad oma nimedega, raskem ajalugu ja ebaõiglus
rahulikult, vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides
on õige vorm „ebaõigluse kaitse“ ja „mantrad“.

Kahesaja viiekümne teine laine lisas värvid,
kivid, metallid ja valguse sügavamalt igaüks oma
kaardina (uues failis `data-198.js`): värvid —
kesari oranž, gulabi roosa, jamuni lilla, bhura
pruun, dhusara hall, indigo, fuksia, oliivroheline,
taevasinine, sirelililla, piparmündiroheline ja
sidrunikollane; kivid — ametüst, turkiis, lapis
lazuli, malakiit, ahhaat, karneool, kuukivi,
päikesekivi, obsidiaan, merevaik, mäekristall ja
granaatkivi; metallid ja valgus — suvarna kuld,
rajata hõbe, tamra vask, loha raud, kamsya pronks,
pitala messing, vanga tina, plaatina, laternavalgus,
majakavalgus, tähevalgus ja lõkketuli. Mängija on
30 uuel kaardil kontrollitud inimhäälega
salvestusena, lähedased vormid ja kogumikud
pealkirjas ausalt märgituna; ülejäänud 6 jäid
kuulamislingiga, sest kindlat inimhäälega lauldud
salvestust ei leitud — ID-sid ei mõeldud välja.
Ajalugu ja legend on ausalt eristatud, rahvad oma
nimedega, raskem ajalugu ja ebaõiglus rahulikult,
vägivalda ei ülistata, salajasi tseremooniadetaile
ei õpetata, olemasolevate kaartidega duplikaate
ei tehtud. Uutes kaartides on õige vorm
„ebaõigluse kaitse“ ja „mantrad“.

Kahesaja kolmekümne viies laine lisas Gita ja
eepilised lood sügavamalt igaüks oma kaardina
(uues failis `data-181.js`): Gita salmid 2.56,
2.63, 2.71, 3.8, 4.36, 5.29, 6.32, 6.47, 7.16,
9.14, 12.20 ja 18.46; Mahabharata lood —
Dharmavyadha ja Kaushika, Ilvala ja Vatapi,
Ashtavakra ja Janaka vestlus, Garuda amrita ja
ema vabastamine, Bhagadatta ja Arjuna,
Duhshasana ausalt, Takshaka ja Parikshit, Puru
ja Yayati, Yadu keeldumine, Shabala lehm,
Matanga erakla ja Shabari ning Draupadi
Sairandhrina; Ramayana ja Rama suguvõsa lood —
Trishanku ja Vishvamitra, Aja ja Indumati,
Sunayana, Kushadhvaja, Shambuka ausalt,
Ahiravana/Mahiravana legend, Durvasa ja
Lakshmana lahkumine, Rama Sarayu teekond,
Agastya vibu andmine, Gautama, Ahalya ja Indra
ausalt, Keshini ja Sumati ning Anshuman otsing.
Mängija on 27 uuel kaardil kontrollitud
inimhäälega salvestusena, lähedased vormid ja
kogumikud pealkirjas ausalt märgituna;
ülejäänud 9 jäid kuulamislingiga, sest kindlat
inimhäälega lauldud salvestust ei leitud —
ID-sid ei mõeldud välja. Ajalugu ja legend on
ausalt eristatud, raskem ajalugu ja ebaõiglus
rahulikult, vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides
on õige vorm „ebaõigluse kaitse“.

Kahesaja kolmekümne neljas laine lisas Veda,
upanishadid ja varased tekstid sügavamalt igaüks
oma kaardina (uues failis `data-180.js`):
Rigveda hümnid — Varuna 7.86, Ushas 6.64,
Soma 8.48, Jnana Sukta 10.71, Purusha Sukta
10.90, Svasti na Indro 1.89, Aditi ja Daksha
10.72, Dakshina 10.107, Prithvi 5.84, Surya
1.50, Indra ja Marutide vestlus 1.165 ning
Ashvinide päästehümn 1.117; Sama-, Yajur- ja
Atharvaveda, brahmanad ja aranyakad —
Mahanamni laulud, Raivata saman, küla ja metsa
laulud, Jaiminiya Upanishad Brahmana, Pravargya,
tulealtari ladumine, Vajapeya, Chaturmasya,
Kuntapa suktad, Sammanasya üksmeele laul,
Taittiriya Aranyaka päikesetellised ja
Kaushitaki Brahmana; upanishadid — Maitreyi ja
Yajnavalkya, Janaka valguse küsimus, Upakosala
tuled, Pratardana ja Indra, Uma Haimavati,
Isha kuldne kaas ja sada aastat tegusid,
Shvetaketu banyani seeme, Katha pöidlasuurune
purusha, Shaunaka küsimus, Prashna rayi ja
prana ning Taittiriya raso vai sah. Mängija on
15 uuel kaardil kontrollitud inimhäälega
salvestusena, lähedased vormid ja kogumikud
pealkirjas ausalt märgituna; ülejäänud 21 jäid
kuulamislingiga, sest kindlat inimhäälega
lauldud salvestust ei leitud — ID-sid ei mõeldud
välja. Ajalugu ja legend on ausalt eristatud,
raskem ajalugu ja ebaõiglus rahulikult,
vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides
on õige vorm „ebaõigluse kaitse“.

Kahesaja kolmekümne kolmas laine lisas
hingamise, hommiku, õhtu ja sisemise rahu
sügavamalt igaüks oma kaardina
(uues failis `data-179.js`): hingamine —
murcha, plavini ja viloma pranayama, agnisara,
nauli kriya, nasagra drishti, hingamine tänuga,
andestusega, raskel hetkel, pärast tööd,
vaikuses koos ja südame rütmi kuulates;
hommik — brahma muhurta, arunodaya koidukuma,
usha kala, bhumi vandana maaema tervitus,
surya arghya veeohver, tulsi jal, karadarshana
pilk peopesadele, voodi korrastamine,
päikeselaik põrandal, udu aasal, hommikused
kellad ja lindude hommikulaul; õhtu ja
sisemine rahu — godhuli vela ehahetk, pradosha
kala, nishita kala südaöö, Ratri Devi öö
jumalanna, chandra namaskar kuu tervitus, ukse
ja akna sulgemine õhtul, tule kustutamine
tänuga, õhtune tänu toidu eest, pere koos
istumine, jalutuskäik kuuvalgel ja sisemine
rahu ootamisel. Mängija on 31 uuel kaardil
kontrollitud inimhäälega salvestusena, lähedased
vormid ja kogumikud pealkirjas ausalt
märgituna; ülejäänud 5 (arunodaya koidukuma,
usha kala, bhumi vandana, udu aasal ja
hommikused kellad) jäid kuulamislingiga, sest
kindlat inimhäälega lauldud salvestust ei
leitud — ID-sid ei mõeldud välja. Ajalugu ja
legend on ausalt eristatud, raskem ajalugu ja
ebaõiglus rahulikult, vägivalda ei ülistata,
salajasi tseremooniadetaile ei õpetata,
olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Kahesaja kolmekümne teine laine lisas
elusituatsioonid sügavamalt igaüks oma kaardina
(uues failis `data-178.js`): kodu ja pere
argihetked — lapse esimene sõna ja esimene samm,
õe-venna sünd vanema lapse silmis, vanavanema
üheksakümnes sünnipäev, pulma-aastapäev,
kihluse õhtu, paari esimene ühine hommik, kodu
ukse lukustamine puhkusele minnes, remondi algus
kodus, vana maja katuse parandamine, puu
istutamine lapse sünni puhul ja pere pildi
tegemine üheskoos; töö, õppimine, raha ja
õiglus — töövestluse hommik, palgatõusu
küsimine väärikalt, ebaõiglase süüdistuse all
rahulikuks jäämine, tunnistajana tõe rääkimine,
lepingu allkirjastamine lugedes, käsitöö esimene
müük, eksami tulemuse ootamine, kooli lõpetamise
päev, uue ameti esimene klient, võla viimane
makse, päranduse jagamine rahumeelselt ja oma
töö esitlemine rahva ees; raskused, loodus ja
sisemine rahu — tormiöö kodus, põua ajal vee
säästmine, haige lähedase kõrval istumine,
väsimuse tunnistamine ja puhkamine, solvava sõna
tagasi võtmine, üksildus rahva seas, koduigatsus
võõral maal, pagulase esimene öö uues paigas,
vabaduse esimene hommik, rahu saabumine külla,
kadunud lähedase ootamine ja raske unenäo järel
ärkamine. Mängija on 31 uuel kaardil
kontrollitud inimhäälega salvestusena, lähedased
vormid ja kogumikud pealkirjas ausalt
märgituna; ülejäänud 5 (kihluse õhtu, puu
istutamine lapse sünni puhul, eksami tulemuse
ootamine, tormiöö kodus ja põua ajal vee
säästmine) jäid kuulamislingiga, sest kindlat
inimhäälega lauldud salvestust ei leitud — ID-sid
ei mõeldud välja. Ajalugu ja legend on ausalt
eristatud, rahvad oma nimedega, raskem ajalugu
ja ebaõiglus rahulikult, vägivalda ei ülistata,
salajasi tseremooniadetaile ei õpetata,
olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Kahesaja kolmekümne esimene laine lisas naised,
emad, tüdrukud ja naiste hääled sügavamalt igaüks
oma kaardina (uues failis `data-177.js`): India
naiste lauluvormid — sohar sünnilaul, suhag ja
ghodi pulmalaulud, kanyadaan, vidaai hüvastilaul,
chaiti, barahmasa, thumri, dadra ja hori vormid,
nautanki naisartistid ja kalbelia tantsulaul;
India naispühakud, luuletajad ja emad — Ghosa,
Vagambhrini Vak, Surabhi ema, Venabai, Godavari
Mata, Atukuri Molla, Tallapaka Timmakka, Sanchi
Honnamma, Gangadevi, Tirumalamba, Mohanangi ja
Gonai; maailma hälli- ja emalaulud — saksa
Wiegenlied, prantsuse berceuse, serbia uspavanka,
poola kołysanka, ungari altatódal, rootsi
vaggvisa, afrikaansi slaapliedjie, katalaani
cançó de bressol, sardiinia ninnarella, hispaania
arrullo, itaalia ninna nanna ja Mehhiko a la ru.
Mängija on 25 uuel kaardil kontrollitud
inimhäälega salvestusena, lähedased vormid ja
kogumikud pealkirjas ausalt märgituna; ülejäänud
11 (Ghosa, Venabai, Godavari Mata, Atukuri Molla,
Tallapaka Timmakka, Sanchi Honnamma, Gangadevi,
Tirumalamba, Mohanangi, Gonai ja slaapliedjie)
jäid kuulamislingiga, sest kindlat inimhäälega
lauldud salvestust ei leitud — ID-sid ei mõeldud
välja. Ajalugu ja legend on ausalt eristatud,
rahvad oma nimedega, raskem ajalugu ja ebaõiglus
rahulikult, vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides
on õige vorm „ebaõigluse kaitse“.

Kahesaja kolmekümnes laine lisas looduse, jõed,
puud ja aastaajad sügavamalt igaüks oma kaardina
(uues failis `data-176.js`): jõed — Satluj,
Salween, Niilus, Doonau, Volga, Amazonas,
Mississippi, Orange jõgi (Gariep), Rein, Wisła,
Daugava/Väina ja Leena; puud ja taimed —
hiidsekvoia, eukalüpt, bambus, datlipalm,
granaatõunapuu, mandlipuu, sirel, jasmiin,
magnoolia, paju, vahter ja pärn; aastaajad ja
loodusnähtused — monsuunvihm, vikerkaar, kaste,
udu, härmatis, lumi ja lumekristall, tuul, äike,
juga, kõrb, raba ja soo ning niit ja aas.
Mängija on 33 uuel kaardil kontrollitud
inimhäälega salvestusena, lähedased vormid ja
kogumikud pealkirjas ausalt märgituna; ülejäänud
3 (Orange jõgi, lumekristall, raba-soo) jäid
kuulamislingiga, sest kindlat inimhäälega
lauldud salvestust ei leitud — ID-sid ei mõeldud
välja. Ajalugu ja legend on ausalt eristatud,
rahvad oma nimedega, raskem ajalugu ja ebaõiglus
rahulikult, vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides
on õige vorm „ebaõigluse kaitse“.

Kahesaja kahekümne üheksas laine lisas pühad
ja pidustused sügavamalt igaüks oma kaardina
(uues failis `data-175.js`): India pühad —
Simhastha Kumbh Ujjainis, Mahamaham Kumbakonamis,
Teppotsavam ujuvpidu, Mattu ja Kaanum Pongal,
Bhogi, Kanuma, Aadi Krithigai, Chithirai
Thiruvizha Madurais, Rathasaptami, Navratri
Golu/Kolu nukutrepp ja Ganesh Visarjan; sindhi,
parsi, sikhi ja kristlikud pühad — Cheti Chand
ja Jhulelal, parside Navroz (Pateti asemel, sest
Pateti andestuspalve kaart oli juba olemas),
Khordad Sal, Bandi Chhor Divas, advent,
kolmekuningapäev, tuhkapäev, palmipuudepüha,
Suur Neljapäev, Suur Reede, nelipüha ja
küünlapäev; juudi, islami ja Bali pühad — Sukkot,
Simchat Torah, Tu BiShvat, Purim, paasapüha,
Shavuot, Lag BaOmer, Muharram ja Ashura, Isra ja
Miraj, Shab e Barat, Pagerwesi ja Siwaratri.
Mängija on 30 uuel kaardil kontrollitud
inimhäälega salvestusena, lähedased vormid ja
kogumikud pealkirjas ausalt märgituna; ülejäänud
6 jäid kuulamislingiga, sest kindlat inimhäälega
lauldud salvestust ei leitud — ID-sid ei mõeldud
välja. Ajalugu ja legend on ausalt eristatud,
rahvad oma nimedega, raskem ajalugu ja ebaõiglus
rahulikult, vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides
on õige vorm „ebaõigluse kaitse“.

Kahesaja kahekümne kaheksas laine lisas templid
ja pühad paigad sügavamalt igaüks oma kaardina
(uues failis `data-174.js`): India templid ja
kloostrid — Ajanta koopad, Talakadu
Vaidyanatheshwara, Dwaraka Tirumala ehk Chinna
Tirupati, Karnaprayag, Nandaprayag ja Vishnuprayag,
Adi Kailash, Avantipura, Tabo ja Dhankar klooster
Spitis, Rewalsar ehk Tso Pema ja Tsuglagkhang
Dharamshalas; India iidsed paigad — Chittorgarh
Meera tempel, Venur Gomateshwara, Paithan Eknath,
Hampi Vittala tempel, Belum ja Undavalli koopad,
Nagarjunakonda, Amaravati ja Kesaria stuupa,
Salihundam, Ratnagiri Odishas ja Barabar koopad;
maailma pühad paigad — Montserrat ja La Moreneta,
Iona saar, Athose mägi (naiste sisenemiskeeld
ausalt välja öelduna), Epidaurus, Avebury
kiviring, Glastonbury Tor, Chartres'i katedraal,
Tiwanaku, Cahokia, Mesa Verde, Kata Tjuta Anangu
rahva maal ja Philae Isise tempel. Mängija on 32
uuel kaardil kontrollitud inimhäälega
salvestusena, lähedased vormid ja kogumikud
pealkirjas ausalt märgituna; ülejäänud 4 jäid
kuulamislingiga, sest kindlat inimhäälega
lauldud salvestust ei leitud — ID-sid ei mõeldud
välja. Ajalugu ja legend on ausalt eristatud,
raskem ajalugu ja ebaõiglus rahulikult, vägivalda
ei ülistata, salajasi tseremooniadetaile ei õpetata,
olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Kahesaja kahekümne seitsmes laine lisas pühakud
ja laulikud sügavamalt igaüks oma kaardina
(uues failis `data-173.js`): India pühakud —
Chauranginath, Gahininath, Sopandev, Narahari
Sonar, Sena Nhavi, Karmabai, Pipa Bhagat, Bhikhan
Bhagat, Sadhna Bhagat, Panbai, Trilochan Bhagat
ja Paltoo Das; naispühakud ja vaimsed naised —
Sakkubai Pandharpurist, Kundavai, Liralbai,
Bhairavi Brahmani, Sister Nivedita, Pandita
Ramabai, Rani Rashmoni, Mataji Nirmala Devi, Dadi
Janki, Isaignaniyar, Tilakavati ja Manimekalai;
maailma pühakud ja laulikud — Mian Muhammad
Bakhsh, Khwaja Ghulam Farid, Muinuddin Chishti
Ajmerist, Pir Sultan Abdal, Karacaoğlan, Nesimi,
Fuzuli, Alisher Navoi, Achi Chokyi Drolma,
Franciscus Assisist, Teresa Avilast ja Catherine
Sienast. Mängija on 23 uuel kaardil kontrollitud
inimhäälega salvestusena, lähedased vormid ja
kogumikud pealkirjas ausalt märgituna; ülejäänud
13 jäid kuulamislingiga, sest kindlat inimhäälega
lauldud salvestust ei leitud — ID-sid ei mõeldud
välja. Ajalugu ja legend on ausalt eristatud,
raskem ajalugu ja ebaõiglus rahulikult, vägivalda
ei ülistata, salajasi tseremooniadetaile ei õpetata,
olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Kahesaja kahekümne kuues laine lisas Krishna,
Rama ja eeposed sügavamalt igaüks oma kaardina
(uues failis `data-173.js`): Krishna — Bhandirvan,
Seva Kunj ja Nidhivan Vrindavanis, Keshi Ghat,
Krishna Janmabhoomi Mathuras, Radha Raman, Radha
Vallabh, Madan Mohan ja Radha Damodar Vrindavanis,
Lalita sakhi, Radha Kund ja Kusum Sarovar; Rama —
Ram Raja Orchhas, Kodandarama Hampis, Lepakshi ja
Jatayu, Chitrakoot Kamadgiri, Simhika, Subahu,
Ayomukhi, Mandodari, Maricha kuldhirv, Urmila
ootus, Kausalya ja Dasharatha; eeposed — Bhagavad
Gita salmid 2.7, 2.17, 2.40, 3.30, 4.9, 6.40, 9.30,
15.1 ja 18.73 ning Mahabharata Ashramavasika,
Mahaprasthanika ja Svargarohana parvad oma
kaartidena. Mängija on 29 uuel kaardil kontrollitud
inimhäälega salvestusena, lähedased vormid ja
kogumikud pealkirjas ausalt märgituna; ülejäänud 7
jäid kuulamislingiga, sest kindlat inimhäälega
lauldud salvestust ei leitud — ID-sid ei mõeldud
välja. Ajalugu ja legend on ausalt eristatud,
raskem ajalugu ja ebaõiglus rahulikult, vägivalda
ei ülistata, salajasi tseremooniadetaile ei õpetata,
olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Kahesaja kahekümne viies laine lisas Shiva ja
Vishnu sügavamalt igaüks oma kaardina (uues failis
`data-171.js`): Shiva — Kamantaka, Kalantaka,
Kapardin, Mahalingeswarar Thiruvidaimaruduris, Adi
Kumbeswarar Kumbakonamis, Mayuranathar
Mayiladuthurais, Dharbaranyeswarar Thirunallaris,
Avinashi Lingeshwarar, Pateeswarar Peruris,
Kotilingeshwara Kolaris, Doleshwor Mahadev Nepalis
ja Koneswaram Trincomalees; Vishnu — Kshira Sagara
piimaookean, Lakshmi-Narayana, Panduranga ja Vithoba
Pandharpuris, Srinivasa ja Tirupati Balaji,
Badrinath Narayana, Vishnupad Gaya, Satyanarayana,
Thirupullani Adi Jagannatha, Vanamamalai Nanguneri
ja Thrikkakara Vamana; tekstid ja kuulamise teed —
Shiva, Linga, Vishnu, Padma ja Garuda Purana
kuulamine, Panchakshara, Ashtakshara,
Dwadashakshara ja Maha Mrityunjaya jaap kuulamine,
Shiva Tandava täispikk kuulamine, Shankaranarayana
ühine vorm ja Mohini avataara kuulamine. Mängija on
25 uuel kaardil kontrollitud inimhäälega
salvestusena, lähedased vormid ja kogumikud
pealkirjas ausalt märgituna; ülejäänud 11 jäid
kuulamislingiga, sest kindlat inimhäälega lauldud
salvestust ei leitud — ID-sid ei mõeldud välja.
Ajalugu ja legend on ausalt eristatud, raskem
ajalugu ja ebaõiglus rahulikult, vägivalda ei
ülistata, salajasi tseremooniadetaile ei õpetata,
olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Kahesaja kahekümne neljas laine lisas sanskriti
Devi ja jumalannad sügavamalt igaüks oma kaardina
(uues failis `data-170.js`): Devi vormid —
Pratyangira, Narasimhi, Mahasaraswati, Yogamaya,
Vishnumaya, Narayani, Shivani, Rudrani, Ksemankari,
Shivadhuti, Vishnu-Durga ja Rakta-Dantika;
piirkondlikud jumalannad — Lankeshwari Sonepuris,
Budhi Jagulei, Baliharachandi Puri lähedal,
Bhadrakali Bhadrakis, Arbudadevi Mount Abul, Mogal
Maa, Randal Maa, Tapti jõejumalanna, Shatakshi,
Bhima Devi, Jaya Durga ja Agni Durga; Devi tekstid
ja kuulamise teed — Durga Saptashloki, Navarna japa
kuulamise tee, Chandi Patha kuulamine, Devi
Mahatmya katha, Lalita Panchakam, Aigiri Nandini
refrään, Ya Devi kolm vormi, Bhavani Ashtakam,
Ambika Stuti, Durga Suktam, Annapurna Devi katha
kuulamine ja Kumari Puja Navratri üheksandal päeval.
Mängija on 24 uuel kaardil kontrollitud
inimhäälega salvestusena, lähedased vormid ja
kogumikud pealkirjas ausalt märgituna; ülejäänud 12
jäid kuulamislingiga, sest kindlat inimhäälega
lauldud salvestust ei leitud — ID-sid ei mõeldud
välja. Ajalugu ja legend on ausalt eristatud,
raskem ajalugu ja ebaõiglus rahulikult, vägivalda ei
ülistata, salajasi tseremooniadetaile ei õpetata,
olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Kahesaja kahekümne kolmas laine lisas Okeaania
sügavamalt igaüks oma kaardina (uues failis
`data-169.js`): Austraalia põlisrahvad ja Aotearoa —
songlines ja tjukurpa, Welcome to Country ja
suitseremoonia, Budj Bim (Gunditjmara), Brewarrina
kalalõksud (Ngemba), K'gari (Butchulla), opossumi
nahast mantel, pōwhiri ja karanga, tangihanga,
raranga, whakairo, moko kauae ning Matariki ja
maramataka; Melaneesia — meke, lali, sevusevu ja
yaqona, naghol, tamtam, liivajoonistamine, Are'are
bambuspillid, sulgraha, Tikopia, bilum, Huli
parukamehed ja pilou; Polüneesia ja Mikroneesia —
'ava ja taupou, fa'a Sāmoa, tau'olunga, ngatu,
'ōte'a, tīvaevae, maneaba, rebbilib, sakau, latte
kivid, oli ning Hōkūleʻa ja Mau Piailug. Mängija on
31 uuel kaardil kontrollitud inimhäälega
salvestusena, lähedased vormid ja kogumikud
pealkirjas ausalt märgituna; ülejäänud 5
(kgari-butchulla, possum-skin-cloak, moko-kauae,
naghol-pentecost-vanuatu, tikopia-saalomonid) jäid
kuulamislingiga, sest kindlat inimhäälega lauldud
salvestust ei leitud — ID-sid ei mõeldud välja.
Ajalugu ja legend on ausalt eristatud, rahvad oma
nimedega, raskem ajalugu ja ebaõiglus rahulikult,
vägivalda ei ülistata, salajasi tseremooniadetaile ei
õpetata, olemasolevate kaartidega duplikaate ei
tehtud. Uutes kaartides on õige vorm „ebaõigluse
kaitse“.

Kahesaja kahekümne teine laine lisas Ameerika
sügavamalt igaüks oma kaardina (uues failis
`data-168.js`): Põhja-Ameerika põlisrahvad ja
Afro-Ameerika — powwow, ringtants, vitsatants,
kellukestants, murutants, haudenosaunee tänulaul,
kolm õde, wampum-vöö, potlatch, cherokee stomp,
ring shout ja Sacred Harp; Mehhiko, Kesk-Ameerika
ja Kariibi — son huasteco, viejitos tants,
voladores, concheros, jarana, garifuna punta ja
wanaragua, rumba guaguancó, trova cubana, seis
jíbaro, nyabinghi ja mento; Lõuna-Ameerika —
bullerengue, gaita, bambuco, joropo, marinera,
festejo, diablada, morenada, polca paraguaya,
chamamé, murga ja payada. Mängija on 31 uuel
kaardil kontrollitud inimhäälega salvestusena,
lähedased vormid ja kogumikud pealkirjas ausalt
märgituna (haudenosaunee tänulaul on kõneldud
tänukõne ja see on pealkirjas välja toodud);
ülejäänud 5 (danza-viejitos-michoacan,
voladores-papantla, garifuna-punta,
garifuna-wanaragua, nyabinghi-jamaica) jäid
kuulamislingiga, sest kindlat inimhäälega lauldud
salvestust ei leitud — ID-sid ei mõeldud välja.
Ajalugu ja legend on ausalt eristatud, rahvad oma
nimedega, raskem ajalugu ja ebaõiglus rahulikult,
vägivalda ei ülistata, salajasi tseremooniadetaile ei
õpetata, olemasolevate kaartidega duplikaate ei
tehtud. Uutes kaartides on õige vorm „ebaõigluse
kaitse“.

Kahesaja kahekümne esimene laine lisas Aafrika
sügavamalt igaüks oma kaardina (uues failis
`data-167.js`): põhja ja lääs — jeli ehk griot,
volofite sabar, sereeride ndut, eve agbadza, ga
kpanlogo, akanite adowa, tuareegide ishumar,
amazighide ahwash, kabüüli laul, Nuubia laul Wadi
Halfast, songhai takamba ja hausa bori; kesk ja ida
— igbo ogene ja ekpili, tiv swange, efik ja ibibio
ekombi, bamileke, fang mvet, bakongo, kuba, sukuma,
luo benga, somaali gabay, amhara azmari ja masenqo
ning acholi bwola; lõuna ja saared — šonade mbira
dzavadzimu, vendade tshikona, thembu-xhosade
umngqokolo, zulu maskandi, damarade ǀgais,
ovambode oshindonga, malagassi hira gasy,
Mauritiuse sega, Seišellide moutya, Réunioni
maloya, Cabo Verde morna ja makondede mapiko.
Mängija on 31 uuel kaardil kontrollitud
inimhäälega salvestusena, lähedased vormid ja
kogumikud pealkirjas ausalt märgituna; ülejäänud 5
(ewe-agbadza, kuba-rahvas, venda-tshikona,
damara-gais, ovambo-oshindonga) jäid
kuulamislingiga, sest kindlat inimhäälega lauldud
salvestust ei leitud — ID-sid ei mõeldud välja.
Ajalugu ja legend on ausalt eristatud, rahvad oma
nimedega, raskem ajalugu ja ebaõiglus rahulikult,
vägivalda ei ülistata, salajasi tseremooniadetaile ei
õpetata, olemasolevate kaartidega duplikaate ei
tehtud. Uutes kaartides on õige vorm „ebaõigluse
kaitse“.

Saja üheksakümne esimene laine lisas Aafrika sügavamalt
igaüks oma kaardina (uues failis `data-137.js`): põhja ja
lääs — Agadir ja Souss, Tlemcen, Annaba ja Hippo, Sousse
ja Monastir, Ghadames, Wadi Halfa, Ségou ja Gao Malis,
Yamoussoukro Elevandiluurannikul, Sunyani ja Ho Ghanas
ning Porto-Novo Beninis; kesk ja ida — Enugu, Calabar ja
Maiduguri Nigeerias, Garoua Kamerunis, Port-Gentil
Gabonis, Mbandaka ja Kananga Kongos, Dire Dawa
Etioopias, Hargeisa, Nakuru Kenyas, Arusha Tansaanias
ning Mbale Ugandas; lõuna ja saared — Kabwe Sambias,
Zomba Malawis, Quelimane Mosambiigis, Gweru Zimbabwes,
Serowe Botswanas, Rundu Namiibias, Polokwane ja
Kimberley Lõuna-Aafrikas, Mahajanga ja Fianarantsoa
Madagaskaril, Rodrigues Mauritiusel ning Mayotte
staatus ausalt märgituna. Rahvad on kirjutatud oma
nimedega, ajalugu ja legend ausalt eristatud, raskem
ajalugu ja ebaõiglus rahulikult, vägivalda ei ülistata,
salajasi tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides on
õige vorm „ebaõigluse kaitse“.

Saja üheksakümnes laine lisas Euroopa sügavamalt igaüks oma
kaardina (uues failis `data-136.js`): Lõuna ja Balkan —
Krujë ja Sarandë/Butrint Albaanias, Prizren ning
Peja/Rugova Kosovos, Tetovo kirju mošee ja Kruševo
Põhja-Makedoonias, Gabrovo/Etar, Bansko/Pirin ja
Melnik Bulgaarias ning Cluj-Napoca, Timișoara ja Iași
Rumeenias; Kesk-Euroopa — Miskolc ja Veszprém Ungaris,
Banská Štiavnica, Levoča/Spiš ja Banská Bystrica
Slovakkias, České Budějovice, Telč ja Kroměříž Tšehhis,
Szczecin, Białystok ja Rzeszów Poolas ning Oradea
Rumeenias; Põhja-Euroopa — Aalborg ja Esbjerg/Fanø
Taanis, Kristiansand, Stavanger/Lysefjord ja Ålesund
Norras, Kuopio, Jyväskylä ja Vaasa Soomes ning Luleå,
Kiruna saamide maal, Helsingborg ja Lund Rootsis.
Rahvad on kirjutatud oma nimedega, ajalugu ja legend
ausalt eristatud, raskem ajalugu ja ebaõiglus
rahulikult, salajasi tseremooniadetaile ei õpetata,
olemasolevate kaartidega duplikaate ei tehtud. Uutes
kaartides on õige vorm „ebaõigluse kaitse“.

Saja kaheksakümne üheksas laine lisas Araabia maailma,
Türgi ja Kaukaasia sügavamalt igaüks oma kaardina
(uues failis `data-135.js`): Araabia maailm — Madaba
mosaiigid ja Nebo mägi, Aleppo ausalt, Hama vesirattad
Orontesel, Byblos ja Tüüros, Bosra basaltlinn, Qadisha
org ja seedrid, Mosul Tigrise ääres, Samarra
spiraalminaretiga, Tripoli Liibanonis, Aqaba Punase
mere ääres, Rijal Almaa Asiris ning Abu Simbel
nuubialaste maal; Türgi — Safranbolu vanalinn,
Çatalhöyük, Edirne ja Selimiye, Hasankeyf uputatud
vanalinnaga ausalt, Midyat ja Tur Abdin süüria
kristlastega, İznik järve ja kahhelkividega, Sardis
Lüüdia pealinnana, Assos ja Behramkale, Patara
Lüükias, Sagalassos mägilinnana, Munzur ja Dersim
ausalt ning Kazdağları ehk Ida mägi; Kaukaasia —
Tušethi, Šatili ja Hevsurethi, Gelati Imerethis,
Etšmiadzin, Khor Virap ja Ararat, Haghpat ja Sanahin
Loris, Ganja, Lankaran ja talõšid, Elbrus Kabardi-
Balkaariale, Telavi ja Kahethi qvevri ning supra
lauluga, Lahıc vaseseppade ja tattidega ning Dargavs
Osseetias tornide ja surnute linnaga. Olemasolevate
kaartidega duplikaate ei tehtud: varem olemas olnud
teemad asendati uutega. Ajalugu ja legend on ausalt
eristatud, rahvad oma nimedega, raskem ajalugu ja
ebaõiglus rahulikult, vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata. Uutes kaartides on
õige vorm „ebaõigluse kaitse“.

Saja kaheksakümne kaheksas laine lisas Kesk-Aasia,
Iraani, Afganistani ja Pakistani sügavamalt igaüks oma
kaardina (uues failis `data-134.js`): Kesk-Aasia —
Aral järv ja karakalpakid, Mangystau ja Beket-Ata,
Burabay Kasahstanis, Ala-Kul ja Jeti-Ögüz
Kõrgõzstanis, Nukus ja Karakalpakstan, Termez ja
Kokand Usbekistanis, Haft Kul seitse järve ning
Khorog ja Gunt jõgi Tadžikistanis, Kow Ata
maa-alune järv ja Köpetdag Türkmenistanis; Iraan —
Qeshmi saar ja bandari rahvas, Pasargadae ja Kyros,
Naqsh-e Rostam kaljuhauad, Bam kindluslinn, Nishapur
turkiisi ja aedadega (Khayyami ja Attari olemasolevatest
kaartidest eristatuna), Tus ja Ferdowsi, Hamadan ja
Avicenna, Ardabil ja Sheikh Safi aserite maal, Urmia
järv, Kandovani koopaküla, Palangan ja Hawraman
hawrami kurdidega ning Hyrkaania mets ja Kaspia
rannik gilakkide ja mazandarani rahvaga; Afganistan
ja Pakistan — Jalalabad ja Nangarhar, Salangi kuru
Hindu Kushis, Paghmani aiad, Samangan ja Takht-e
Rustam, Koh-e Baba, Spin Ghar, Nagarparkar ja Jain
templid Tharis, Ranikoti kindlus Sindhis, Uch Sharif
ja Pakpattan Baba Faridiga Pandžabis, Harappa Induse
oru linnana ning Khewra soolakaevandus Soolaahelikus.
Ajalugu ja legend on ausalt eristatud, rahvad oma
nimedega, raskem ajalugu ja ebaõiglus rahulikult,
vägivalda ei ülistata, salajasi tseremooniadetaile ei
õpetata, olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse kaitse“.
Tehniliselt jagati senine `data-videos.js` (743 KB)
osadeks `data-videos-1.js` ja `data-videos-2.js`, et
iga fail jääks mahupiirist allapoole; `index.html`
laadib mõlemad osad.

Saja kaheksakümne seitsmes laine lisas Ida-Aasia
sügavamalt igaüks oma kaardina (uues failis
`data-133.js`): Hiina — Shilin kivimets Kunmingi
juures yi rahva maal, Xishuangbanna dai rahvas
Lancang/Mekongi ääres (olemasolevatest Mekongi
kaartidest eristatuna), Harbini jää- ja lumefestival
Songhua jõe ääres, Laoshan mägi Qingdao juures,
Nanjing ja Qinhuai jõgi raske ajalooga ausalt ja
rahulikult, Wuhani Kollase Kure torn, Guangzhou
kantoni ooper yueju, Quanzhou Kaiyuan tempel
meresiiditee linnas, Xiameni Gulangyu klaverisaar,
Jiayuguani kindlus Suure müüri lääneotsas, Zhangye
Danxia värvilised mäed ja Kashgari vanalinn uiguuri
rahvaga oma nimega (olemasolevast Turpani kaardist
eristatuna, tänapäev ausalt ja rahulikult); Jaapan —
Kasuga Taisha Nara hirvedega (olemasolevast Todai-ji
kaardist eristatuna), Ginkaku-ji Hõbepaviljon Kyotos
(olemasolevast Kinkaku-ji kaardist eristatuna),
Byodo-in Uji Fööniksisaaliga, Osaka loss, Okayama
Korakuen aed, Hakata Gion Yamakasa festival
Fukuokas, Aso vulkaan Kumamotos, Sakurajima
Kagoshima lahes, Takachiho kuristik Amaterasu
legendiga ausalt legendina, Shuri loss Okinawal
ryukyu rahvaga oma nimega (olemasolevast Okinawa
sanshini kaardist eristatuna, tulekahju ja taastamine
ausalt), Chuson-ji Hiraizumis kuldsaaliga ja Sado
saar kaevurite raske tööga ausalt; Korea, Taiwan ja
Mongoolia — Busan Gamcheon kultuuriküla
(olemasolevast Haedong Yonggungsa kaardist
eristatuna), Yeosu öine meri, Suncheoni laht
pillirooga, Jinju laternafestival Nam jõe ääres,
Seongsan Ilchulbong Jeju saarel (olemasolevast
Hallasan/haenyeo kaardist eristatuna), Tainan ja
Anping siraya rahva maal ausalt, Fo Guang Shan
Kaohsiungis, Alishan mägi tsou rahvaga oma nimega,
Lanyu saar tao rahvaga oma nimega, Naadam festival
maadluse, ratsutamise ja vibulaskmisega,
Amarbayasgalanti klooster ja Khangai mäed Orkhoni
allikaid (olemasolevast Erdene Zuu kaardist
eristatuna). Ajalugu ja legend on ausalt eristatud,
rahvad oma nimedega, raskem ajalugu ja ebaõiglus
rahulikult, vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata, olemasolevate kaartidega
duplikaate ei tehtud. Uutes kaartides on õige vorm
„ebaõigluse kaitse“.

Saja kaheksakümne kuues laine lisas Kagu-Aasia
sügavamalt igaüks oma kaardina (uues failis
`data-132.js`): Myanmar, Tai ja Laos — Sule pagood
Yangonis, Shwethalyaungi lamav Buddha Bagos
(olemasolevast bago-shwemawdaw kaardist eristatuna),
Hsipaw ja shan rahvas, Kalaw Shani mägedes, Kuldne
kolmnurk Sop Ruakis Mekongi ja Ruaki ühinemisel,
Prang Sam Yot Lopburis, Erawani kosk
Kanchanaburis, Phra Nakhon Khiri Phetchaburis,
Chaiya ja Wat Phra Borommathat Tai lõunas, Don Det
ja Si Phan Don nelja tuhande saarega, Luang Namtha
ja akha rahvas ning Viengxay koopad Houaphanhis;
Kambodža ja Vietnam — Beng Mealea džunglitempel,
Banteay Chhmar khmeeride kindlus-tempel, Udongi
mägi vana pealinna stuupadega, Kepi rannik ja Krabi
turg, Cat Ba saar ja Lan Ha laht (olemasolevast
ha-long-laht kaardist eristatuna), Tam Coc Ninh
Binhis (olemasolevast bai-dinh-trang-an kaardist
eristatuna), Ngu Hanh Son Marmormäed Da Nangis
(olemasolevast da-nang-linh-ung kaardist
eristatuna), Thap Doi chami tornid Quy Nhonis, Mui
Ne punased ja valged duunid, Con Dao saared raske
mäluga ausalt, Tra Su mangroovimets An Giangis ja
Ca Mau neem Vietnami lõunatipus; Indoneesia,
Malaisia, Filipiinid ja Ida-Timor — Candi Sukuh
Lawu mäel Jaaval, Kawah Ijeni sinine tuli ja
väävlikandjate raske töö ausalt, Pura Lempuyang
Bali idas (olemasolevast besakih-pura kaardist
eristatuna), Goa Gajah elevandikoobas Balil,
Bunaken Sulawesi põhjas minahasa rahvaga, Wae Rebo
küla Floresel manggaraide juures, Cheng Hoon Teng
tempel Melakas, Cameron Highlandsi teeaiad orang
asli rahvaste maal ausalt, Intramuros Manilas
ajalooga ausalt, Taali vulkaan ja järv, Siquijori
saar pärimustega legendina ja Atauro saar
Ida-Timoris (olemasolevast cristo-rei-dili-timor
kaardist eristatuna). Ajalugu ja legend on ausalt
eristatud, rahvad oma nimedega, raskem ajalugu ja
ebaõiglus rahulikult, vägivalda ei ülistata,
salajasi tseremooniadetaile ei õpetata,
olemasolevate kaartidega duplikaate ei tehtud. Uutes
kaartides on õige vorm „ebaõigluse kaitse“.

Saja kaheksakümne viies laine lisas Nepali, Bhutani,
Tiibeti ja Himaalaja sügavamalt igaüks oma kaardina
(uues failis `data-131.js`): Nepal — Chobari Jal
Binayak Kathmandu oru väravas, Gokarna Mahadev Bagmati
ääres (Karnataka Gokarna Mahabaleshwarist eristatuna),
Banepa Chandeshwori newarite linnas, Panauti Indreshwar
kolme jõe sangamas, Devdaha Maya Devi kodupaik
(Lumbinist eristatuna), Ramgrami stuupa koliyade maal,
Dolakha Bhimeshwar, Ghandruk gurungide küla Annapurna
jalamil, Tal Barahi Phewa järve saarel (olemasolevast
phewa-jarv kaardist eristatuna), Koshi jõgi seitsme
harujõega, Ilam ja Kanyami teeaed limbu ja lepcha maal
ning Ama Dablam sherpade Khumbu kohal; Bhutan —
Changangkha Lhakhang Thimphus, Khamsum Yulley Namgyal
Chorten Punakha orus, Jomolhari jumalanna mägi,
Gangkhar Puensum ronimata püha mägi, Drukpa Kunley
(olemasolevast chimi-lhakhang kaardist eristatuna), vibu
laskmine rahvusspordina datse lauludega, rahvuslik õnn
Bhutani mõõduna, Dechen Phodrang klooster, Trongsa Ta
Dzong vahitorn (olemasolevast trongsa-dzong kaardist
eristatuna), Lhuntse Dzong Kuri Chhu ääres, Nimalung
klooster Bumthangis ja Drukgyel Dzong varemed Paro
orus; Tiibet ja Himaalaja — Ramoche tempel Lhasas
(Jokhangist eristatuna), Derge Parkhang puuplokk-
trükikoda Khamis, Kumbum klooster Amdos Tsongkhapa
sünnikohal (Gyantse Kumbumist eristatuna), Basum Tso
järv Kongpos, Drak Yerpa koopad, Shalu klooster Butöni
ajast, Trandruk tempel Yarlungi orus, Patrul Rinpoche
ülevaatena, Shabkar Tsogdruk Rangdrol taimetoidu ja
loomade kaastundega, Triten Norbutse Bon klooster
Kathmandu orus (olemasolevast menri-bon-klooster
kaardist eristatuna), Amnye Machen püha mägi Amdos ja
Yumthangi org Sikkimis lepchade maal. Ajalugu ja legend
on ausalt eristatud, rahvad oma nimedega, raskem
ajalugu ja ebaõiglus rahulikult, vägivalda ei ülistata,
salajasi tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides on õige
vorm „ebaõigluse kaitse“.

Saja kaheksakümne neljas laine lisas India piirkonnad
sügavamalt igaüks oma kaardina (uues failis
`data-130.js`): Põhja- ja Lääne-India — Punjabi naiste
giddha boliyan ringilaul, Agroha Dham ja Agrasen
Haryanas, Manimahesh yatra Chambas, Kartik Swami
Rudraprayagis, Manganiyar ja Langa lauljakogukonnad
Marwaris, Pabuji phad ja bhopa öölaul, Gujarati garba
Navratri ring ja lok-dayro santvani õhtu, Kumar
Gandharva Kabiri nirgun-laul Dewasist, Narmada
parikrama, Jyotiba Kolhapuris ja warkari dindi-rühm
ning ringan; Ida- ja Kesk-India — Mithila Sama-Chakeva
õdede laul, Maa Mundeshwari Kaimuris, Sarna püha salu
ja Jaher Than, ho rahva Mage Parab, Sambalpuri
Rangabati, Boita Bandana paadilaul Odishas, Bhawaiya
„Oo, gariyal vend“, Purulia Bhadu geet, Goalpariya
lokgeet Assamis, kokboroki rahva Garia Puja Tripuras,
Chhattisgarhi sua geet papagoilaul ja Guru Ghasidase
Panthi geet; Lõuna-India — Arunagirinathari
Thiruppugazh, Kannagi ja Silappadikaram, Kalpathy
ratholsavam, Aranmula vallasadya paadisöök (olemasolevast
Aranmula templikaardist eristatuna), Karnataka
yakshagana, Kanakana Kindi Udupis (olemasolevast Udupi
Krishna kaardist eristatuna), Kuchipudi Bhamakalapam,
Godavari Pushkaram Rajahmundrys, gondide Nagoba jatara
Adilabadis, Komuravelli Mallanna jatara, Goa shigmo ja
Sao Joao püha. Ajalugu ja legend on ausalt eristatud,
rahvad oma nimedega, raskem ajalugu ja ebaõiglus
rahulikult, vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata, olemasolevate kaartidega
duplikaate ei tehtud. Uutes kaartides on õige vorm
„ebaõigluse kaitse“.

Saja kaheksakümne kolmas laine lisas kristluse,
judaismi ja islami palved ja laulud sügavamalt igaüks oma
kaardina (uues failis `data-129.js`): kristlus — Alleluia
gregoriaani kiitushüüd (olemasolevast Hallel kaardist
eristatuna), Credo usutunnistus, Dies Irae reekviemi
sekvents, Pange Lingua ja Tantum Ergo, Regina Caeli
(olemasolevatest Ave Maria ja Salve Regina kaartidest
eristatuna), Anima Christi, Memorare (omistus Clairvaux'
Bernardile vaieldavana märgitud), Angelus palve, Be Thou
My Vision iiri hümn, Abide with Me õhtuhümn, O Come, O
Come Emmanuel advendihümn ja Swing Low, Sweet Chariot
Aafrika-Ameerika spirituaal (orjuse ajalugu ausalt ja
rahulikult, olemasolevast Wade in the Water kaardist
eristatuna); judaism — Ana B'Koach kabala palve
ülevaatena ilma salajaste juhenditeta, El Malei Rachamim
mälestuspalve (olemasolevast Kaddish kaardist eristatuna),
Yigdal, Ani Maamin (holokausti ajalugu ausalt ja
rahulikult), Sim Shalom (olemasolevast Oseh Shalom
kaardist eristatuna), Hashkiveinu õhtupalve, Ashrei
Psalm 145 (olemasolevatest Psalm 150 ja Hallel kaartidest
eristatuna), U'netaneh Tokef, Hinei Ma Tov, Etz Chayim
Hi, Eliyahu Hanavi (olemasolevast Havdalah kaardist
eristatuna) ja Chad Gadya (olemasolevast Dayenu kaardist
eristatuna); islam — Bismillah iga alguse sõnad
(olemasolevast Al-Fatiha kaardist eristatuna), Amana
ar-Rasul Al-Baqarah viimased salmid, Al-Kafirun, Al-Asr,
Al-Qadr suura tervikuna (olemasolevast Laylat al-Qadr
kaardist eristatuna), Rabbana atina dua, Dua Qunut,
Sayyidul Istighfar (olemasolevast Astaghfirullah kaardist
eristatuna), La hawla wala quwwata, Tashahhud ehk
Attahiyyat, Rabbi shrah li sadri Musa palve ja
Al-Waqi'ah suura. Ajalugu ja legend on ausalt eristatud,
rahvad ja traditsioonid oma nimedega, raskem ajalugu ja
ebaõiglus rahulikult, vägivalda ei ülistata, salajasi
tseremoonia- ega pühitsusjuhendeid ei õpetata,
olemasolevate kaartidega duplikaate ei tehtud. Uutes
kaartides on õige vorm „ebaõigluse kaitse“.

Saja kaheksakümne teine laine lisas sufismi ja bahai
sügavamalt igaüks oma kaardina (uues failis
`data-128.js`): sufi pühakud ja luuletajad — Rumi
Mathnawi pilliroog (olemasolevast Konya sema kaardist
eristatuna), Saadi Gulistan, Omar Khayyam Rubaiyat
(autorluse ebakindlus ausalt märgitud), Jami Laila ja
Majnun, Sanai Hadiqa, Ali Hujwiri Kashf al-Mahjub, Abu
Talib al-Makki Qut al-Qulub, Harith al-Muhasibi, Dhu
al-Nun al-Misri, Amir Khusrau, Baba Farid ja
Nizamuddin Auliya; sufi ordud, mõisted ja litaniad —
Kubrawiyya, Tijaniyya, Mouride ehk Muridiyya ja Amadou
Bamba, fana ja baqa, wahdat al-wujud (olemasolevast Ibn
Arabi kaardist eristatuna), maqamat ja ahwal, tawakkul,
rida, muraqaba, khalwa ülevaatena (olemasolevast
Khalwati ordu kaardist eristatuna), Hizb al-Bahr ja
Dalail al-Khayrat; bahai — Tahirih Qurrat al-Ayn
(hukkamine ausalt ja rahulikult), Bahiyyih Khanum, Lua
Getsinger (Peidetud sõnad olid kogumikus juba olemas ja
asendati), Neli orgu (olemasolevast Seitsme oru
kaardist eristatuna), Shoghi Effendi, Universaalne
Õiglusemaja, Haifa Maailmakeskus, Bahji
Bahá’u’lláhi pühamu, Badi kalender, paastukuu ‘Alá
ülevaatena, Wilmette palvemaja ja Martha Root.
Ajalugu ja legend on ausalt eristatud, rahvad ja
traditsioonid oma nimedega, raskem ajalugu ja
ebaõiglus rahulikult, vägivalda ei ülistata, salajasi
tseremoonia- ega pühitsusjuhendeid ei õpetata,
olemasolevate kaartidega duplikaate ei tehtud. Uutes
kaartides on õige vorm „ebaõigluse kaitse“.

Saja kaheksakümne esimene laine lisas džainismi,
sikhismi ja zoroastrismi sügavamalt igaüks oma kaardina
(uues failis `data-127.js`): džainism — Bhaktamara
Stotra, Kundakunda ja Samayasara, Umasvati Tattvartha
Sutra, Hemachandra, Kalpa Sutra, Acaranga Sutra,
Ratnatraya kolm kalliskivi, Nav Tattva üheksa tõde,
Kevala Jnana, Brahmi ja Sundari, Padmavati ja
Chakreshvari ning Das Lakshana Parva (Kalyan Mandir
Stotra ja Logassa olid juba olemas ja asendati);
sikhism — Bhai Mardana rabab, Bhai Gurdas Varan, Bhai
Nand Lal Goya, Mata Gujri, Mata Sahib Kaur, Bibi Bhani,
gurmukhi kiri, Nitnem viis bani ülevaatena, Dasam Granth
ausalt (autorlus ja kuuluvus vaieldavana nimetatud),
Zafarnama, Kartarpur Sahib ja Nankana Sahib;
zoroastrism — Khshathra Vairya, Daena, Chinvat sild,
Khordeh Avesta igapäevapalved, Mehregan, Tirgan, parsud
ja Sanjan lugu pärimusena, Udvada Iranshah Atash Behram,
Navjote ainult ülevaatena, Pouruchista, Gahanbar ja
Khvarenah (Ashem Vohu, Yatha Ahu Vairyo, Yenghe Hatam,
Haurvatat ja Ameretat ning Yalda olid juba olemas ja
asendati). Ajalugu ja legend on ausalt eristatud, rahvad
ja traditsioonid oma nimedega, raskem ajalugu ja
ebaõiglus rahulikult, vägivalda ei ülistata, salajasi
tseremoonia- ega pühitsusjuhendeid ei õpetata,
olemasolevate kaartidega duplikaate ei tehtud. Uutes
kaartides on õige vorm „ebaõigluse kaitse“.

Saja kaheksakümnes laine lisas budistlikud mantrad,
dharanid ja õpetused sügavamalt igaüks oma kaardina
(uues failis `data-126.js`): dharanid ja bodhisattvad —
Shurangama mantra (olemasolevast sitapatra kaardist
eristatuna), Vajrasattva saja silbi mantra (lühikesest
Vajrasattva kaardist eristatuna), üheteistkümne näoga
Avalokiteshvara dharani, Pancaraksha viis kaitsedharanit
ülevaatena, Vajra soomuse dharani, Maha Mani Vipula
Vimana, Manjushri Namasangiti, kuuekäeline Mahakala
(olemasolevast Mahakala kaardist eristatuna), Akasagarbha,
Nairatmya ainult ülevaatena, Vajrabhairava (olemasolevast
yamantaka kaardist eristatuna) ja Simhanada
Avalokiteshvara; paali suutrad ja paritta kaitselaulud —
Mangala Sutta, Ratana Sutta, Dhammapada, Sigalovada
Sutta, paritta ülevaade, Dhammacakkappavattana Sutta,
Bojjhanga paritta, Angulimala paritta ausalt ja
rahulikult, Khandha paritta, Mora paritta, Atanatiya
Sutta ja Jayamangala Gatha; õpetajad — Sariputta,
Maha Moggallana, Maha Kassapa, Upali (kasti ebaõiglus
rahulikult), Rahula Buddha poeg (Tiibeti kaitsjast
eristatuna), Anathapindika, keiser Ashoka (Kalinga ausalt,
vägivalda ülistamata), Hakuin, Ryokan, Ajahn Chah,
Thich Nhat Hanh ja Ayya Khema (Buddha õpilasest Khemast
eristatuna). Ajalugu ja legend on ausalt eristatud,
rahvad ja traditsioonid oma nimedega, raskem ajalugu ja
ebaõiglus rahulikult, vägivalda ei ülistata, salajasi
juhendeid ei õpetata, olemasolevate kaartidega
duplikaate ei tehtud. Uutes kaartides on õige vorm
„ebaõigluse kaitse“.

Saja seitsmekümne üheksas laine lisas tantra, yoga ja
sisemised teed sügavamalt igaüks oma kaardina (uues failis
`data-125.js`): tantra tekstid ja traditsioonid — Yogini,
Kulacudamani, Shaktisangama ja Tantraraja tantra,
Abhinavagupta Tantrasara, Kshemaraja, Utpaladeva,
Vira-Shaiva ja Lingayat, Nath-traditsioon, Jalandharnath,
Siddha-traditsioon ning Kapalika ausalt raskest ajaloost;
yoga tekstid ja kaheksa liiget — Yoga Sutra salmid 1.14,
2.1, 2.33 ja 2.42, ashtanga kaheksa liiget, yama viis
tootust, niyama viis tava, Shiva Samhita, Goraksha
Shataka, Yoga Yajnavalkya, Yoga Vasishtha ja
Hatharatnavali; sisemised teed — 36 tattvat, kolm keha,
prakriti ja purusha paarina (olemasolevast prakriti
kaardist eristatuna), maya, avidya, samskara, vasana,
pancha klesha, mumukshutva sügavamalt (olemasolevast
nimekaardist eristatuna), shat-sampat, sadhana-chatushtaya
ning atma-vichara ja Ramana Maharshi. Ajalugu ja legend
on ausalt eristatud, tekstide kuuluvus ja dateering
vaieldavana nimetatud, raskem ajalugu rahulikult,
vägivalda ei ülistata, salajasi juhendeid ei õpetata,
hingamine tunde järgi ilma pingeta, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides on õige
vorm „ebaõigluse kaitse“.

Saja seitsmekümne kaheksas laine lisas Puranad ja
upapuranad sügavamalt igaüks oma kaardina (uues failis
`data-124.js`): Mahapuranade uued lood ja salmid —
Bhagavata Rishabha õpetus poegadele, Shiva Purana
Kartikeya sünd ja Tarakasura, Padma Purana Atmadeva,
Dhundhukari ja Gokarna ning Papankusha Ekadashi ja
Krodhana, Vishnu Purana Prithu ja Bhudevi, Markandeya
Surya, Samjna ja Chhaya, Bhagavata Puranjana üheksa
värava linn, Garuda Navagraha rahu palve, Brahma Purana
Chandra, Tara ja Budha, Bhavishya Nagapanchami ja Astika,
Linga Purana Shiva kaheksa kuju ning Vamana Saraswati
Kurukshetras; upapuranad — Manava, Aushanas, Maricha
(tark Marichi, mitte kuldhirv), Sanatana, Vishnu-dharma
(olemasolevast Vishnudharmottarast eristatuna), Angirasa,
Hamsa, Atma Purana, Dattatreya, Lakshmi Purana (Balaram
Dasi odiakeelne teos), Renuka ja Kartikeya (nimekirjade
erinevused ausalt märgitud); mahatmya'd ja õpetuslood —
Venkatacala, Badarikashrama, Prayaga, Pushkara, Gaya,
Arbuda (Abu mägi), Mathura ja Kaveri mahatmya, Ananta
vrata lugu, Devi Bhagavata Navaratri mahatmya, Shibi
dana lugu ning Shiva Purana Pradosha lugu (olemasolevast
pradosha mantra kaardist eristatuna). Ajalugu ja legend on
ausalt eristatud, tekstide kuuluvus ja dateering
vaieldavana nimetatud, raskem ajalugu ja ebaõiglus
rahulikult, vägivalda ei ülistata, salajasi
tseremooniadetaile ei õpetata, olemasolevate kaartidega
duplikaate ei tehtud. Uutes kaartides on õige vorm
„ebaõigluse kaitse“.

Saja seitsmekümne seitsmes laine lisas Bhagavad Gita,
eeposed ja õpetuslood sügavamalt igaüks oma kaardina (uues
failis `data-123.js`): Bhagavad Gita uued salmid — 2.3
Klaibyam Ma Sma, 2.13 Dehino Smin, 2.22 Vasansi Jirnani,
2.48 Yogasthah Kuru, 2.62 Dhyayato Vishayan, 4.18 Karmany
Akarma, 5.18 Vidya Vinaya, 6.16 Natyashnatas, 6.34
Chanchalam Hi Manah, 9.29 Samo Ham, 12.8 Mayyeva Mana ja
18.63 Vimrishyaitad; teised Gitad ja õpetusdialoogid — Anu
Gita, Uttara Gita, Ashtavakra Gita, Avadhuta Gita, Shiva
Gita (Padma Purana), Ganesha Gita, Hamsa Gita ja Bhikshu
Gita (Bhagavata), Ribhu Gita, Brahma Gita (Skanda),
Kapila ja Devahuti vestlus ning Pingala lugu Bhagavatast
(olemasolevatest devahuti ja pingala-nadi kaartidest ausalt
eristatuna); Mahabharata ja Ramayana õpetuslood — Guha ja
Rama, Rishyasringa ja Shanta, Jabali ja Rama vestlus,
Kabandha, Sharbhanga, Sita tuleproov ausalt ja väärikalt,
Sita Valmiki ashramis, Tuladhara ja Jajali, Aruni ja
Upamanyu, Uttanka, Parikshit ja Shringi ausalt ning
Janamejaya madude ohver ausalt. Ajalugu ja legend on ausalt
eristatud, tekstide kuuluvus ja dateering vaieldavana
nimetatud, raskem ajalugu ja ebaõiglus rahulikult,
vägivalda ei ülistata, salajasi tseremooniadetaile ei
õpetata, olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Saja seitsmekümne kuues laine lisas Veda, Upanishadid ja
varased tekstid sügavamalt igaüks oma kaardina (uues failis
`data-122.js`): Rigveda ja Atharvaveda hümnid — Savitar
(1.35), Pushan (1.42), Bhaga (7.41), Mitra (3.59), Rudra
(2.33), Brihaspati/Brahmanaspati (2.23), Sarasvati jõehümn
(6.61), Nadi Suktam jõgede hümn (10.75), Vishvakarman
(10.81), Vata tuulehümn (10.168), Atharvaveda Prana Suktam
(11.4) ja Vastoshpati kodu hümn (7.54; Samana ühtsuse hümn
oleks olnud sisuline duplikaat Samjnana kaardiga ja asendati);
Upanishadid — Muktika, Vajrasuchi (kes on braahmana, kasti
ebaõiglus rahulikult ja ausalt), Garbha, Hamsa, Paramahamsa,
Aruneyi, Ganapati, Sita, Dakshinamurti, Nadabindu,
Tejobindu ja Mahavakya; Brahmana, Aranyaka, Samhita shakhad
ja varased sutrad — Gopatha, Taittiriya, Jaiminiya ja
Panchavimsha/Tandya Mahabrahmana, Aitareya ja Kaushitaki
Aranyaka, Paippalada Atharvaveda, Kathaka ja Maitrayani
Samhita, Baudhayana Sulba Sutra, Grihya Sutra ülevaade ja
Panini Ashtadhyayi. Ajalugu ja legend on ausalt eristatud,
austusvormid ausalt nimetatud, salajasi tseremooniadetaile ei
õpetata, olemasolevate kaartidega duplikaate ei tehtud.
Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Laulumängijad saja kaheksakümne kuuenda laine järel:
**5325 manustatud mängijat** ja **1228 mantrat
kuulamislingiga** (senised 1214 pluss 14 uut lingiga
kaarti saja kaheksakümne kuuendast lainest —
yangon-sule-pagoda, bago-shwethalyaung,
kalaw-shan-maed, golden-triangle-sop-ruak,
kanchanaburi-erawan-kosk,
phetchaburi-phra-nakhon-khiri, udong-magi,
cat-ba-lan-ha, quy-nhon-thap-doi, pura-lempuyang,
goa-gajah, melaka-cheng-hoon-teng, siquijor ja
atauro; 22 uuel kaardil on kontrollitud mängija,
lähedased vormid ja kogumikud pealkirjas ausalt
märgitud, AI variandid kõrvale jäetud, ID-sid ei
mõeldud välja).

Laulumängijad saja kaheksakümne viienda laine järel:
**5303 manustatud mängijat** ja **1214 mantrat
kuulamislingiga** (senised 1214, uusi lingiga kaarte
saja kaheksakümne viiendast lainest ei lisandunud;
kõigil 36 uuel kaardil on kontrollitud mängija,
lähedased vormid ja kogumikud pealkirjas ausalt
märgitud, AI variandid kõrvale jäetud, ID-sid ei
mõeldud välja).

Laulumängijad saja kaheksakümne neljanda laine järel:
**5267 manustatud mängijat** ja **1214 mantrat
kuulamislingiga** (senised 1208 pluss 6 uut lingiga
kaarti saja kaheksakümne neljandast lainest —
kartik-swami-rudraprayag, boita-bandana-odisha,
garia-puja-tripura, kannagi-silappadikaram,
kuchipudi-bhamakalapam ja nagoba-jatara-adilabad;
30 uuel kaardil on kontrollitud mängija, lähedased
vormid ja kogumikud pealkirjas ausalt märgitud, AI
variandid kõrvale jäetud, ID-sid ei mõeldud välja).

Laulumängijad saja kaheksakümne kolmanda laine järel:
**5237 manustatud mängijat** ja **1208 mantrat
kuulamislingiga** (senised 1208, uusi lingiga kaarte
saja kaheksakümne kolmandast lainest ei lisandunud;
kõigil 36 uuel kaardil on kontrollitud mängija,
lähedased vormid ja kogumikud pealkirjas ausalt
märgitud, AI variandid kõrvale jäetud, ID-sid ei
mõeldud välja).

Laulumängijad saja kaheksakümne teise laine järel:
**5201 manustatud mängijat** ja **1208 mantrat
kuulamislingiga** (senised 1195 pluss 13 uut lingiga
kaarti saja kaheksakümne teisest lainest —
sanai-hadiqa, abu-talib-makki-qut-al-qulub,
harith-al-muhasibi, dhu-al-nun-al-misri,
kubrawiyya-ord, maqamat-ja-ahwal, rida-rahulolu,
muraqaba-sudame-valve, lua-getsinger, neli-orgu,
shoghi-effendi, badi-kalender ja martha-root;
23 uuel kaardil on kontrollitud mängija, lähedased
vormid ja kogumikud pealkirjas ausalt märgitud, AI
variandid kõrvale jäetud, ID-sid ei mõeldud välja).

Laulumängijad saja kaheksakümne esimese laine järel:
**5178 manustatud mängijat** ja **1195 mantrat
kuulamislingiga** (senised 1176 pluss 19 uut lingiga
kaarti saja kaheksakümne esimesest lainest —
kundakunda-samayasara, hemachandra-jain-opetaja,
kalpa-sutra-jain, acaranga-sutra-jain,
ratnatraya-kolm-kalliskivi, nav-tattva-jain,
kevala-jnana-jain, brahmi-sundari-rishabha-tutred,
jain-yakshini-padmavati-chakreshvari, gurmukhi-kiri,
dasam-granth, khshathra-vairya-oige-voim,
daena-sudametunnistus, chinvat-sild, tirgan-puha,
parsi-sanjan-lugu, udvada-iranshah-atash-behram,
pouruchista-zarathustra-tutar ja khvarenah-hiilgus;
17 uuel kaardil on kontrollitud mängija, lähedased
vormid ja kogumikud pealkirjas ausalt märgitud, AI
variandid kõrvale jäetud, ID-sid ei mõeldud välja).

Laulumängijad saja kaheksakümnenda laine järel:
**5161 manustatud mängijat** ja **1176 mantrat
kuulamislingiga** (senised 1166 pluss 10 uut lingiga
kaarti saja kaheksakümnendast lainest —
pancaraksha-dharanid, maha-mani-vipula-vimana,
akasagarbha, nairatmya, dhammapada, sigalovada-sutta,
upali, anathapindika, asoka-keiser ja ayya-khema;
26 uuel kaardil on kontrollitud mängija, lähedased
vormid ja kogumikud pealkirjas ausalt märgitud, AI
variandid kõrvale jäetud, ID-sid ei mõeldud välja).

Laulumängijad saja seitsmekümne üheksanda laine järel:
**5135 manustatud mängijat** ja **1166 mantrat
kuulamislingiga** (senised 1162 pluss 4 uut lingiga kaarti
saja seitsmekümne üheksandast lainest — utpaladeva,
siddha-traditsioon, goraksha-shataka ja hatharatnavali;
32 uuel kaardil on kontrollitud mängija, lähedased vormid
ja kogumikud pealkirjas ausalt märgitud, AI variandid
kõrvale jäetud, ID-sid ei mõeldud välja).

Laulumängijad saja seitsmekümne kaheksanda laine järel:
**5103 manustatud mängijat** ja **1162 mantrat
kuulamislingiga** (senised 1148 pluss 14 uut lingiga kaarti
saja seitsmekümne kaheksandast lainest —
bhagavata-rishabha-poegade-opetus,
shiva-purana-tarakasura-kartikeya,
vishnu-purana-prithu-bhudevi,
markandeya-purana-surya-samjna-chhaya,
bhagavata-puranjana-uheksa-varavat,
garuda-purana-navagraha-shanti,
brahma-purana-chandra-tara-budha,
bhavishya-purana-nagapanchami-astika,
linga-purana-ashtamurti-shiva, manava-upapurana,
aushanas-upapurana, maricha-upapurana, angirasa-upapurana
ja shibi-dana-katha-purana; 22 uuel kaardil on kontrollitud
mängija, lähedased vormid ja kogumikud pealkirjas ausalt
märgitud, AI variandid kõrvale jäetud, ID-sid ei mõeldud
välja).

Laulumängijad saja seitsmekümne seitsmenda laine järel:
**5081 manustatud mängijat** ja **1148 mantrat
kuulamislingiga** (senised 1128 pluss 20 uut lingiga kaarti
saja seitsmekümne seitsmendast lainest — anu-gita,
uttara-gita, ashtavakra-gita, avadhuta-gita,
shiva-gita-padma-purana, ganesha-gita, hamsa-gita-bhagavata,
bhikshu-gita-bhagavata, ribhu-gita, brahma-gita-skanda,
kapila-devahuti-samvad, pingala-veshya-bhagavata,
rishyasringa-shanta, jabali-rama-vestlus,
sita-agni-pariksha-ausalt, tuladhara-jajali, aruni-upamanyu,
uttanka-mahabharata, parikshit-shringi-ausalt ja
janamejaya-sarpa-yajna-ausalt; 16 uuel kaardil on
kontrollitud mängija — Gita salmidel peatükkide kogumikud ja
täpsed salmid, eeposlugudel lähedased vormid pealkirjas
ausalt märgitud; kindlat inimhäälega laulu ei leitud
ülejäänutele, AI-hääled ja loengud jäeti kõrvale, kus
esitaja ei selgunud, on „tundmatu esitaja“).

Saja seitsmekümne viies laine lisas hingamise, hommiku ja õhtu
ning sisemise rahu igaüks oma kaardina (uues failis
`data-121.js`): hingamise peenemad vormid — puraka
sissehingamine, rechaka väljahingamine, nende tasakaal, bhramari
pikem väljahingamine, moorchha ja plavini ainult ülevaatena ilma
juhendamiseta, shavasana hingamine, yoga-nidra hingamisring,
trataka hingamine, vairagya hingamine, sisemine vaikus ja
nada-anusandhana; hommik — esimene valgus aknal, ärkamine enne
koitu, hommikune vesi ja näo pesemine, hommikutee vaikus,
linnulaul koidikul, päikesetõusu tervitus merel ja mäel,
hommikune aed, tööle mineku hommik, vanaema hommik, hommik
pärast vihma ja talvehommiku valgus; õhtu ja sisemine rahu —
päikeseloojangu tänu, eha vaikus, õhtune lamp, päeva lõpetamine
tänuga, andestus enne und, murede maha panemine, tähtede
vaatamine, kuu tõus õhtul, õhtune aed, lapse õhtulugu,
üksildane õhtu rahuga ja öövaikus enne und. Hingamine on alati
tunde järgi ilma pingeta, hinge kinni hoidmist ei juhendata,
ajalugu ja legend on ausalt eristatud, austusvormid ausalt
nimetatud, salajasi tseremooniadetaile ei õpetata,
olemasolevate kaartidega duplikaate ei tehtud. Uutes kaartides
on õige vorm „ebaõigluse kaitse“.

Laulumängijad saja seitsmekümne viienda laine järel:
**5047 manustatud mängijat** ja **1110 mantrat
kuulamislingiga** (senised 1102 pluss 8 uut lingiga kaarti saja
seitsmekümne viiendast lainest — bhramari-pikem-valjahingamine,
moorchha-ulevaade, plavini-ulevaade,
hommikune-vesi-nao-pesemine, hommikune-aed, hommik-parast-vihma,
ohtune-lamp ja oovaikus-enne-und; 28 uuel kaardil on
kontrollitud mängija — kindlat inimhäälega laulu ei leitud
ülejäänutele, AI-hääled jäeti kõrvale, lähedased vormid ja
kogumikud on pealkirjas ausalt märgitud).

Saja seitsmekümne neljas laine lisas elusituatsioonid — kodu,
pere, töö, reis, lein ja uus algus — sügavamalt igaüks oma
kaardina (uues failis `data-120.js`): kodu ja pere — kolimine
vanast kodust, esimene öö uues kodus, üürikodu rahulik
elamine, naabritega rahu, pere söögilaud, lapse koolitee,
noore lahkumine kodust, vanavanemate hool, lahkuminek
väärikalt, üksilduse öö, kasulapse vastuvõtt ja lesk uuel
hommikul; töö, reis ja otsused — töö kaotus väärikusega, uue
töö otsimine, ametivahetus kesk-eas, pensionile jäämine,
reisi algus, kojunaasmine reisilt, võõras linn esimesel
päeval, keele õppimine täiskasvanuna, kirja saatmine
kaugele, raske otsuse öö, vea parandamine ja võlast
vabanemine ausalt; lein, tänu ja uus algus — sõbra kaotus,
looma kaotus, lapse sünd perre, aia istutamine kevadel, kodu
müük tänuga, sõbraga leppimine, saladuse hoidmine, ootamise
päevad, aasta lõpu tänu, sünniaasta täis, uue nime võtmine
ja esimene hommik pärast rasket aega. Ajalugu ja legend on
ausalt eristatud, rahvad oma nimedega, raskem ajalugu ja
ebaõiglus rahulikult, salajasi tseremooniadetaile ei õpetata,
olemasolevate kaartidega duplikaate ei tehtud. Uutes
kaartides on õige vorm „ebaõigluse kaitse“.

Laulumängijad saja seitsmekümne neljanda laine järel:
**5019 manustatud mängijat** ja **1102 mantrat
kuulamislingiga** (senised 1100 pluss 2 uut lingiga kaarti
saja seitsmekümne neljandast lainest —
keele-oppimine-taiskasvanuna ja lapse-sund-perre; 34 uuel
kaardil on kontrollitud mängija — kindlat inimhäälega laulu
ei leitud ülejäänutele, AI-hääled jäeti kõrvale, lähedased
vormid ja kogumikud on pealkirjas ausalt märgitud).

Saja seitsmekümne kolmas laine lisas naised, emad, tüdrukud ja
naiste hääled traditsioonides sügavamalt igaüks oma kaardina (uues
failis `data-119.js`): budismi ja džainismi naised Mahaprajapati
Gotami, Yasodhara, Kisa Gotami, Patacara, Ambapali, Visakha
Migaramata, Uppalavanna, Khema, Dhammadinna, Therigatha vanemate
nunnade laulud, Chandanbala ja Rajimati; India naised Chudala,
Pramila naiste kuningriik legendina, Ambika ja Ambalika,
Mangayarkarasi, Jahnava Devi, Vishnupriya Devi, Sachi Devi,
Gauri Ma, Abbakka Chowta, Rudrama Devi, Didda ja Sembiyan
Mahadevi; juudi, kristluse ja islami naishääled Miriam, Deborah,
Hannah, Ruth ja Naomi, Esther, Maarja Magdaleena, Julian
Norwichist, Fatima bint Muhammad, Aisha bint Abi Bakr, Hajar,
Bilqis Sheba kuninganna ja Nana Asma'u. Ajalugu ja legend on
ausalt eristatud, rahvad ja usundid oma nimedega, raskem ajalugu
rahulikult, salajasi tseremooniadetaile ei õpetata, olemasolevate
kaartidega duplikaate ei tehtud. Uutes kaartides on õige vorm
„ebaõigluse kaitse“.

Laulumängijad saja seitsmekümne kolmanda laine järel:
**4985 manustatud mängijat** ja **1100 mantrat
kuulamislingiga** (senised 1079 pluss 21 uut lingiga kaarti
saja seitsmekümne kolmandast lainest — mahaprajapati-gotami,
patacara, visakha-migaramata, uppalavanna, khema, dhammadinna,
therigatha-vanemad-nunnad, chudala, pramila-naiste-kuningriik,
ambika-ambalika, jahnava-devi, vishnupriya-devi, abbakka-chowta,
rudrama-devi, didda-kashmir, sembiyan-mahadevi,
miriam-prohvetinna, deborah-kohtunik, aisha-bint-abi-bakr, hajar
ja nana-asmau; 15 uuel kaardil on kontrollitud mängija — kindlat
inimhäälega laulu ei leitud ülejäänutele, AI-hääled jäeti
kõrvale, lähedased vormid ja kogumikud on pealkirjas ausalt
märgitud).

Saja seitsmekümne teine laine lisas looduse, jõed, mäed, puud
ja aastaaegade annid sügavamalt igaüks oma kaardina (uues
failis `data-118.js`): Indravati, Musi, Koyna, Vaitarna,
Ulhas, Purna, Girna, Panchganga, Varahi, Aghanashini, Bedti
ja Chapora jõed; Ida-Ghatid, Anaimalai, Kardemomimäed,
Shivalik, Dhauladhar, Pir Panjal, Seshachalam, Chamundi,
Agasthyamalai, Similipal, Kalsubai ja Anjaneri mäed; amla,
ashoka puu, mango, jamun, audumbara, durva rohi, kusha rohi,
bambus, kookospalm, banaan, areeka ja suhkruroog. Ajalugu ja
legend on ausalt eristatud, rahvad oma nimedega, raskem
ajalugu rahulikult, salajasi tseremooniadetaile ei õpetata,
olemasolevate kaartidega duplikaate ei tehtud. Uutes
kaartides on õige vorm „ebaõigluse kaitse“.

Laulumängijad saja seitsmekümne teise laine järel:
**4970 manustatud mängijat** ja **1079 mantrat
kuulamislingiga** (senised 1068 pluss 11 uut lingiga kaarti
saja seitsmekümne teisest lainest — koyna-jogi,
vaitarna-jogi, ulhas-jogi, purna-jogi, girna-jogi,
chapora-jogi, anaimalai-maed, kalsubai-magi,
amla-amalaki-puu, kusha-darbha-rohi ja banaan-kadali;
25 uuel kaardil on kontrollitud mängija — kindlat
inimhäälega laulu ei leitud ülejäänutele, AI-hääled jäeti
kõrvale, lähedased vormid ja kogumikud on pealkirjas ausalt
märgitud).

Laulumängijad saja seitsmekümne esimese laine järel:
**4945 manustatud mängijat** ja **1068 mantrat
kuulamislingiga** (senised 1057 pluss 11 uut lingiga kaarti
saja seitsmekümne esimesest lainest — kajari-teej,
phulera-dooj, lathmar-holi-barsana, pola-bail-pola-maharashtra,
narali-purnima, kambala-tulu, jonbeel-mela-tiwa,
nongkrem-khasi, dree-apatani, gai-jatra-nepal ja
esala-perahera-kandy; 25 uuel kaardil on kontrollitud
mängija — kindlat inimhäälega laulu ei leitud ülejäänutele,
AI-hääled jäeti kõrvale, lähedased vormid ja kogumikud on
pealkirjas ausalt märgitud).

Laulumängijad saja seitsmekümnenda laine järel:
**4920 manustatud mängijat** ja **1057 mantrat
kuulamislingiga** (senised 1052 pluss 5 uut lingiga kaarti
saja seitsmekümnendast lainest — gour-malda, kshirgram-yogadhya, bahula-ketugram, ujani-mangalchandi ja ratnavali-khanakul; 31 uuel kaardil on kontrollitud mängija —
kindlat inimhäälega laulu ei leitud ülejäänutele, AI-hääled
jäeti kõrvale, lähedased vormid ja kogumikud on pealkirjas
ausalt märgitud).

Laulumängijad saja kuuekümne üheksanda laine järel:
**4889 manustatud mängijat** ja **1052 mantrat
kuulamislingiga** (senised 1047 pluss 5 uut lingiga kaarti
saja kuuekümne üheksandast lainest — vaitheeswaran-koil, thirunageswaram-naganatha, keezhperumpallam-naganatha, kanjanur-agniswarar ja draksharamam-bhimeswara; 31 uuel kaardil on kontrollitud mängija —
kindlat inimhäälega laulu ei leitud ülejäänutele, AI-hääled
jäeti kõrvale, lähedased vormid ja kogumikud on pealkirjas
ausalt märgitud).

Laulumängijad saja kuuekümne kaheksanda laine järel:
**4858 manustatud mängijat** ja **1047 mantrat
kuulamislingiga** (senised 1037 pluss 10 uut lingiga kaarti
saja kuuekümne kaheksandast lainest — martand-paikese-tempel-kashmir, bhimakali-sarahan, shoolini-solan, kalinjar-neelkanth, siddhpur-bindu-sarovar, kundalpur-jain, brahmakund-rajgir, halebidu-hoysaleswara, moodabidri-jain-basadi ja melukote-cheluvanarayana; 26 uuel kaardil on kontrollitud mängija —
kindlat inimhäälega laulu ei leitud ülejäänutele, AI-hääled
jäeti kõrvale, lähedased vormid ja kogumikud on pealkirjas
ausalt märgitud).

Laulumängijad saja kuuekümne seitsmenda laine järel:
**4832 manustatud mängijat** ja **1037 mantrat
kuulamislingiga** (senised 1023 pluss 14 uut lingiga kaarti
saja kuuekümne seitsmendast lainest — vishnuswami-rudra-sampradaya, advaita-acharya, sanatana-goswami, jiva-goswami, haridasa-thakura, shyamananda, chandidas-bengali, kumbhandas-ashtachhap, krishnadas-ashtachhap, malukdas, charandas, mukundraj, changdev ja visoba-khechar; 22 uuel kaardil on kontrollitud mängija —
kindlat inimhäälega laulu ei leitud ülejäänutele, AI-hääled
jäeti kõrvale, lähedased vormid ja kogumikud on pealkirjas
ausalt märgitud).

Laulumängijad saja kuuekümne kuuenda laine järel:
**4810 manustatud mängijat** ja **1023 mantrat
kuulamislingiga** (senised 1011 pluss 12 uut lingiga kaarti
saja kuuekümne kuuendast lainest — rama-bharadvaja-kohtumine,
rama-sugriva-kroonimine, rama-vibhishana-kroonimine,
rama-hanuman-kohtumine-kishkindhas, bhima-kirmira-mets-ausalt,
duryodhana-bhanumati-legend, drona-drupada-soprus-ausalt,
arjuna-jayadratha-ausalt, kripa-acharya-ausalt,
yudhishthira-yaksha-kusimused, yudhishthira-nahusha-ausalt ja
iravan-ausalt; 24 uuel kaardil on kontrollitud mängija —
kindlat inimhäälega laulu ei leitud ülejäänutele, AI-hääled
jäeti kõrvale, lähedased vormid ja kogumikud on pealkirjas
ausalt märgitud).

Laulumängijad saja kuuekümne viienda laine järel:
**4786 manustatud mängijat** ja **1011 mantrat
kuulamislingiga** (senised 1001 pluss 10 uut lingiga kaarti
saja kuuekümne viiendast lainest — sadyojata-shiva,
vamadeva-shiva, shiva-pashupatastra-arjuna,
vishnu-parashurama-kartavirya, sri-stuti-vedanta-desika,
kamasikashtakam-vishnu, devanayaka-panchashat,
bhagavad-dhyana-sopanam, vishnu-lakshmi-samudra-manthana ja
varadaraja-panchashat; 26 uuel kaardil on kontrollitud
mängija — kindlat inimhäälega laulu ei leitud ülejäänutele,
AI-hääled jäeti kõrvale, lähedased vormid ja kogumikud on
pealkirjas ausalt märgitud).

Laulumängijad saja kuuekümne neljanda laine järel:
**4760 manustatud mängijat** ja **1001 mantrat
kuulamislingiga** (senised 997 pluss 4 uut lingiga kaarti
saja kuuekümne neljandast lainest — haat-kalika-gangolihat,
kiriteshwari-devi, tamreswari-sadiya ja pochamma-devi; 32 uuel
kaardil on kontrollitud mängija — kindlat inimhäälega laulu ei
leitud ülejäänutele, AI-hääled jäeti kõrvale, lähedased vormid ja
kogumikud on pealkirjas ausalt märgitud).

Laulumängijad saja kuuekümne kolmanda laine järel:
**4728 manustatud mängijat** ja **997 mantrat
kuulamislingiga** (senised 988 pluss 9 uut lingiga kaarti
saja kuuekümne kolmandast lainest — bendigo-dja-dja-wurrung,
katherine-jawoyn, launceston-kanamaluka, napier-ahuriri,
whangarei-te-tai-tokerau, invercargill-waihopai, nelson-whakatu,
lautoka-fiji ja nauru-yaren; 27 uuel kaardil on
kontrollitud mängija — kindlat inimhäälega laulu ei leitud
ülejäänutele, AI-hääled jäeti kõrvale, lähedased vormid ja
kogumikud on pealkirjas ausalt märgitud).

Laulumängijad saja kuuekümne teise laine järel:
**4701 manustatud mängijat** ja **988 mantrat
kuulamislingiga** (senised 982 pluss 6 uut lingiga kaarti
saja kuuekümne teisest lainest — tulum-maya,
san-salvador-pipil, colon-panama-congo, galapagos-sared,
esmeraldas-marimba ja trujillo-marinera; 30 uuel kaardil on
kontrollitud mängija — kindlat inimhäälega laulu ei leitud
ülejäänutele, AI-hääled jäeti kõrvale, lähedased vormid ja
kogumikud on pealkirjas ausalt märgitud).

Laulumängijad saja kuuekümne esimese laine järel:
**4671 manustatud mängijat** ja **982 mantrat
kuulamislingiga** (senised 976 pluss 6 uut lingiga kaarti
saja kuuekümne esimesest lainest — saqqara-memphis-egiptus,
kayes-senegal-jogi-mali, malabo-bioko, kisangani-kongo-jogi,
benguela-catumbela ja antsirabe-vakinankaratra; 30 uuel kaardil on
kontrollitud mängija — kindlat inimhäälega laulu ei leitud
ülejäänutele, AI-hääled jäeti kõrvale, lähedased vormid ja
kogumikud on pealkirjas ausalt märgitud).

Laulumängijad saja kuuekümnenda laine järel:
**4641 manustatud mängijat** ja **976 mantrat
kuulamislingiga** (senised 968 pluss 8 uut lingiga kaarti
saja kuuekümnendast lainest — ljubljana-sloveenia,
bled-jarv-sloveenia, piran-sloveenia, paphos-kupros,
dijon-prantsusmaa, frankfurt-saksamaa, uppsala-rootsi ja
oulu-soome; 28 uuel kaardil on kontrollitud mängija —
kindlat inimhäälega laulu ei leitud ülejäänutele,
AI-hääled jäeti kõrvale, lähedased vormid ja kogumikud on
pealkirjas ausalt märgitud).

Laulumängijad saja viiekümne üheksanda laine järel:
**4613 manustatud mängijat** ja **968 mantrat
kuulamislingiga** (senised 963 pluss 5 uut lingiga kaarti
saja viiekümne üheksandast lainest — musandam-khasab,
failaka-kuwait, sharjah-uae, farasan-saared ja
samsun-turgi; 31 uuel kaardil on kontrollitud mängija —
kindlat inimhäälega laulu ei leitud ülejäänutele,
AI-hääled jäeti kõrvale, lähedased vormid ja kogumikud on
pealkirjas ausalt märgitud).

Laulumängijad saja viiekümne kaheksanda laine järel:
**4582 manustatud mängijat** ja **963 mantrat
kuulamislingiga** (senised 960 pluss 3 uut lingiga kaarti
saja viiekümne kaheksandast lainest — yaghnob-org,
lut-korbe-kalutid ja nuristan-rahvad; 33 uuel kaardil on
kontrollitud mängija — kindlat inimhäälega laulu ei
leitud ülejäänutele, AI-hääled jäeti kõrvale, lähedased
vormid ja kogumikud on pealkirjas ausalt märgitud).

Laulumängijad saja viiekümne seitsmenda laine järel:
**4549 manustatud mängijat** ja **960 mantrat
kuulamislingiga** (senised 954 pluss 6 uut lingiga kaarti
saja viiekümne seitsmendast lainest —
qufu-konfutsiuse-tempel, zhangjiajie, pingyao-vanalinn,
turpan-uiguuri-rahvas, takayama-festival ja
gandantegchinlen-klooster; 30 uuel kaardil on kontrollitud
mängija — kindlat inimhäälega laulu ei leitud ülejäänutele,
AI-hääled jäeti kõrvale, lähedased vormid ja kogumikud on
pealkirjas ausalt märgitud).

Laulumängijad saja viiekümne kuuenda laine järel:
**4519 manustatud mängijat** ja **954 mantrat
kuulamislingiga** (senised 953 pluss 1 uus lingiga kaart
saja viiekümne kuuendast lainest — aceh-baiturrahman;
35 uuel kaardil on kontrollitud mängija — kindlat
inimhäälega laulu ei leitud ülejäänutele, AI-hääled jäeti
kõrvale, lähedased vormid ja kogumikud on pealkirjas
ausalt märgitud).

Laulumängijad saja viiekümne viienda laine järel:
**4484 manustatud mängijat** ja **953 mantrat
kuulamislingiga** (senised 947 pluss 6 uut lingiga kaarti
saja viiekümne viiendast lainest — atisha-kadam-tibet,
sakya-klooster, menri-bon-klooster, lhasa-barkhor,
yumbulagang-yarlung, punane-panda-habre; 30 uuel kaardil on
kontrollitud mängija — kindlat inimhäälega laulu ei leitud
ülejäänutele, AI-hääled jäeti kõrvale, lähedased vormid ja
kogumikud on pealkirjas ausalt märgitud).

Laulumängijad saja viiekümne neljanda laine järel:
**4454 manustatud mängijat** ja **947 mantrat
kuulamislingiga** (senised 943 pluss 4 uut lingiga kaarti
saja viiekümne neljandast lainest — vrindavan-govind-dev,
neermahal-tripura, nicobar-saared, minicoy-maliku;
32 uuel kaardil on kontrollitud mängija — kindlat
inimhäälega laulu ei leitud ülejäänutele, AI-hääled jäeti
kõrvale, lähedased vormid ja kogumikud on pealkirjas ausalt
märgitud).

Laulumängijad saja viiekümne kolmanda laine järel:
**4422 manustatud mängijat** ja **943 mantrat
kuulamislingiga** (senised 939 pluss 4 uut lingiga kaarti
saja viiekümne kolmandast lainest — yunus-dua,
ayyub-kannatlikkus, bilal-ibn-rabah, dua-vanemate-eest;
32 uuel kaardil on kontrollitud mängija — kindlat
inimhäälega laulu ei leitud ülejäänutele, AI-hääled jäeti
kõrvale, lähedased vormid ja kogumikud on pealkirjas ausalt
märgitud).

Laulumängijad saja viiekümne teise laine järel:
**4390 manustatud mängijat** ja **939 mantrat
kuulamislingiga** (senised 927 pluss 12 uut lingiga kaarti
saja viiekümne teisest lainest — bayazid-bastami,
junayd-bagdad, hasan-al-basri, ibrahim-ibn-adham,
fatima-nishapur, suhrawardi-ord, kitab-i-aqdas,
kitab-i-iqan, uheksateistkumne-paeva-puha, hoa-hao,
tenrikyo, konkokyo; 24 uuel kaardil on kontrollitud
mängija — kindlat inimhäälega laulu ei leitud ülejäänutele,
AI-hääled jäeti kõrvale, lähedased vormid ja kogumikud on
pealkirjas ausalt märgitud).

Laulumängijad saja viiekümne esimese laine järel:
**4366 manustatud mängijat** ja **927 mantrat
kuulamislingiga** (senised 907 pluss 20 uut lingiga kaarti
saja viiekümne esimesest lainest — kalyan-mandir-stotra,
sallekhana-jain, jain-toit-ahimsa-kook, akal-takht,
kolm-sammast-naam-kirat-vand, sarbat-da-bhala,
khanda-nishan-sahib, panj-kakar-viis-kd,
sikh-naised-mata-khivi-mai-bhago, humata-hukhta-hvarshta,
yenghe-hatam, kem-na-mazda, hormazd-yasht,
tir-tishtrya-yasht, bahram-verethragna-yasht, ashi-yasht,
atar-tuli-yazd, sudreh-kusti, gahambar-puhad,
saoshyant-frashokereti; 16 uuel kaardil on kontrollitud
mängija — kindlat inimhäälega laulu ei leitud ülejäänutele,
AI-hääled jäeti kõrvale, lähedased vormid ja kogumikud on
pealkirjas ausalt märgitud).

Laulumängijad saja viiekümnenda laine järel:
**4350 manustatud mängijat** ja **907 mantrat
kuulamislingiga** (senised 892 pluss 15 uut lingiga kaarti
saja viiekümnendast lainest — janguli, hariti-budistlik,
candraprabha-bodhisattva, lalitavistara, asanga-vasubandhu,
chandrakirti, aryadeva, kamalashila, dharmakirti,
tilopa-saraha, kolm-tunnust-tilakkhana, kümme-bhumit, trikaya,
ashtamangala, mahamudra-ulevaade; 21 uuel kaardil on
kontrollitud mängija — kindlat inimhäälega laulu ei leitud
ülejäänutele, AI-hääled jäeti kõrvale, lähedased vormid ja
kogumikud on pealkirjas ausalt märgitud).

Laulumängijad saja neljakümne üheksanda laine järel:
**4329 manustatud mängijat** ja **892 mantrat
kuulamislingiga** (sama arv kui enne; kõigil 36 uuel kaardil
on kontrollitud mängija — inimhäälega laul, lähedased vormid
ja kogumikud on pealkirjas ausalt märgitud, AI-hääled jäeti
kõrvale).

Laulumängijad saja neljakümne kaheksanda laine järel:
**4293 manustatud mängijat** ja **892 mantrat
kuulamislingiga** (senised 884 pluss 8 uut lingiga kaarti
saja neljakümne kaheksandast lainest —
bhagavata-jadabharata-rahugana,
bhagavata-vritrasura-indra, vishnu-purana-khatvanga,
agni-purana-vastu-templi-ehitus,
narada-purana-mohini-ekadashi, kurma-purana-vyasa-gita,
shiva-dharmottara-upapurana, ekamra-purana-bhubaneswar;
28 uuel kaardil on kontrollitud mängija — kindlat
inimhäälega laulu ei leitud ülejäänutele, AI-hääled jäeti
kõrvale, lähedased vormid ja kogumikud on pealkirjas
ausalt märgitud).

Laulumängijad saja neljakümne seitsmenda laine järel:
**4265 manustatud mängijat** ja **884 mantrat
kuulamislingiga** (senised 873 pluss 11 uut lingiga kaarti
saja neljakümne seitsmendast lainest —
gita-3-27-prakriteh-kriyamanani, gita-4-11-ye-yatha-mam,
gita-6-6-bandhur-atma, gita-6-35-abhyasena-tu-kaunteya,
gita-8-7-tasmat-sarveshu-kaleshu,
ramayana-vishvamitra-tataka-vadha-ausalt,
ramayana-panchavati-shurpanakha-ausalt,
ramayana-sita-harana-maricha, mahabharata-vidura-niti,
mahabharata-krishna-vishvarupa-sabha,
mahabharata-bhishma-sharashayya; 25 uuel kaardil on
kontrollitud mängija — kindlat inimhäälega laulu ei leitud
ülejäänutele, AI-hääled jäeti kõrvale, lähedased vormid ja
kogumikud on pealkirjas ausalt märgitud).

Laulumängijad saja neljakümne kuuenda laine järel:
**4240 manustatud mängijat** ja **873 mantrat
kuulamislingiga** (senised 859 pluss 14 uut lingiga kaarti
saja neljakümne kuuendast lainest —
indra-vritra-humn-rigveda, ashvinid-koidiku-humn,
dyava-prithivi-taevas-maa, rodasi-marutide-kaaslane,
agnihotra-hommikune-tuleohver, darsha-purnamasa-kuuohvrid,
samaveda-vamadevya-saman, chandogya-vaishvanara-vidya,
raikva-vankri-all-chandogya, nachiketa-kolm-soovi-katha,
katha-keha-vanker-ratha, katha-shreyas-preyas,
mundaka-para-apara-vidya,
chandogya-indra-virochana-prajapati; 22 uuel kaardil on
kontrollitud mängija — kindlat inimhäälega laulu ei leitud
ülejäänutele, AI-hääled jäeti kõrvale, lähedased vormid ja
kogumikud on pealkirjas ausalt märgitud).

Laulumängijad saja neljakümne viienda laine järel:
**4218 manustatud mängijat** ja **859 mantrat
kuulamislingiga** (senised 850 pluss 9 uut lingiga kaarti
saja neljakümne viiendast lainest —
gandhari-nadi, hastijihva-nadi, shankhini-nadi,
sama-vritti-hingamine, vishama-vritti-hingamine,
sahita-kumbhaka, shanmukhi-mudra, nasikagra-drishti, samyama;
27 uuel kaardil on kontrollitud mängija — kindlat
inimhäälega laulu ei leitud ülejäänutele, AI-hääled jäeti
kõrvale).

Laulumängijad saja neljakümne neljanda laine järel:
**4191 manustatud mängijat** ja **850 mantrat
kuulamislingiga** (senised 838 pluss 12 uut lingiga kaarti
saja neljakümne neljandast lainest —
namakarana-nimepanek, upanayana-püha-niit, grihastha-pereelu,
vanaprastha-metsa-etapp, sannyasa-lahtiütlemine,
punyaha-õnnistuspäev, krodha-viha-jahutamine,
lobha-ahnuse-lahtilaskmine, irshya-kadeduse-vabastamine,
nirasha-pettumus, asha-lootus, mauna-vaikuse-päev; 24 uuel
kaardil on kontrollitud mängija — kindlat inimhäälega laulu ei
leitud ülejäänutele, AI-hääled jäeti kõrvale).

Laulumängijad saja neljakümne kolmanda laine järel:
**4167 manustatud mängijat** ja **838 mantrat
kuulamislingiga** (senised 832 pluss 6 uut lingiga kaarti
saja neljakümne kolmandast lainest —
avvaiyar, madhushravani, khudurukuni-osha, annaprashana, vishpala,
mudgalani; 30 uuel kaardil on kontrollitud
mängija — kindlat inimhäälega laulu ei leitud
ülejäänutele, AI-hääled jäeti kõrvale).

Laulumängijad saja neljakümne teise laine järel:
**4137 manustatud mängijat** ja **832 mantrat
kuulamislingiga** (senised 827 pluss 5 uut lingiga kaarti
saja neljakümne teisest lainest —
chandra-tal, suraj-tal, nachiketa-tal, neelkanth-garhwal,
changabang-magi; 31 uuel kaardil on kontrollitud
mängija — kindlat inimhäälega laulu ei leitud
ülejäänutele, AI-hääled jäeti kõrvale).

Laulumängijad saja neljakümne esimese laine järel:
**4106 manustatud mängijat** ja **827 mantrat
kuulamislingiga** (senised 822 pluss 5 uut lingiga kaarti
saja neljakümne esimesest lainest —
baisakhi, puthandu, dev-uthani-ekadashi, jitiya, behdienkhlam; 31 uuel kaardil on
kontrollitud mängija — kindlat inimhäälega laulu ei leitud
ülejäänutele, AI-hääled jäeti kõrvale).

Saja neljakümnes laine lisas Ida ja Lääne India templid,
pühad linnad ja traditsioonid sügavamalt, mida veel ei olnud
(uues failis `data-86.js`): Odisha Samaleswari Sambalpuris,
Manikeswari Kalahandis, Ghanteswari kellade tempel, Huma
kaldu tempel, Nrusinghanath, Harishankar, Kapilash,
Dhabaleswar saaretempel, Charchika Bankis, Sarala Jhankadis,
Biraja Jajpuris ja Budhi Thakurani Berhampuris; Bengali
Mayapur ja Nabadwip Chaitanya radadel, Kamarpukur
Ramakrishna ja Jayrambati Sarada Devi sünnikodud,
Tarakeshwar ja Bakreshwar Shiva paigad, Assami Navagraha
ja Dirgheshwari Guwahatis, Hayagriva Madhava Hajos
(budistlikud ja hindu palverändurid austusega kõrvuti),
Batadrava Than Sankardevi radadel, Sivadol Sivasagaris
ning Jharkhandi Basukinath; Lääne-India Salangpuri
Kashtabhanjan Hanuman, Jamnagari Bala Hanuman katkematu
Ram Dhuniga, Goa Shantadurga, Mahalsa, Lairai Shirgaos,
Tambdi Surla Mahadev metsatempel ja Saptakoteshwar Narves
(templite ümberpaigutamine Portugali ajal ausalt),
Maharashtra Audumbar, Narsobachi Wadi ja Ganagapur
Dattatreya paigad, Akkalkot Swami Samarth ning Nandedi
Hazur Sahib sikhide püha paigana austusega. Ajalugu ja
legend on ausalt eristatud, raskem ajalugu rahulikult,
rahvad oma nimedega, olemasolevate kaartidega duplikaate
ei tehtud. Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Laulumängijad saja neljakümnenda laine järel:
**4075 manustatud mängijat** ja **822 mantrat
kuulamislingiga** (senised 814 pluss 8 uut lingiga kaarti
saja neljakümnendast lainest —
ghanteswari-sambalpur, nrusinghanath, harishankar-odisha,
kapilash-dhenkanal, charchika-banki, dirgheshwari-guwahati,
sivadol-sivasagar, basukinath-dumka; 28 uuel kaardil on
kontrollitud mängija — kindlat inimhäälega laulu ei leitud
ülejäänutele, AI-hääled jäeti kõrvale).

Laulumängijad saja kolmekümne üheksanda laine järel:
**4047 manustatud mängijat** ja **814 mantrat
kuulamislingiga** (senised 800 pluss 14 uut lingiga kaarti
saja kolmekümne üheksandast lainest —
sankaranarayanar-koil, courtallam-kutralanathar,
kumbakonam-sarangapani, padmanabhaswamy-thiruvananthapuram,
haripad-subrahmanya, chettikulangara-bhagavathy,
mannarasala-nagaraja, thiruvalla-srivallabha,
pandalam-ayyappa, thrissur-vadakkunnathan,
ekambareswarar-kanchipuram, kodumudi-magudeswarar,
karur-pasupatheswarar, vaikom-mahadeva; 22 uuel kaardil on
kontrollitud mängija — kindlat inimhäälega laulu ei leitud
ülejäänutele, AI-hääled jäeti kõrvale).

Laulumängijad saja kolmekümne kaheksanda laine järel:
**4025 manustatud mängijat** ja **800 mantrat
kuulamislingiga** (senised 790 pluss 10 uut lingiga kaarti
saja kolmekümne kaheksandast lainest —
rudranath-panch-kedar, kalpeshwar-panch-kedar,
kasar-devi-almora, surkanda-devi, charbhuja-garhbor,
galta-ji-jaipur, kaleshwaram-mukteshwara,
jogulamba-alampur, hanamkonda-tuhande-samba-tempel,
ramappa-palampet; 26 uuel kaardil on kontrollitud mängija
— kindlat inimhäälega laulu ei leitud ülejäänutele,
AI-hääled jäeti kõrvale).

Laulumängijad saja kolmekümne seitsmenda laine järel:
**3999 manustatud mängijat** ja **790 mantrat
kuulamislingiga** (senised 781 pluss 9 uut lingiga kaarti
saja kolmekümne seitsmendast lainest — sahajo-bai, daya-bai,
savata-mali, premanand-bhatt, pey-alvar, thirumalisai-alvar,
devara-dasimayya, vijaya-dasa, gopalakrishna-bharati; 27
uuel kaardil on kontrollitud mängija — kindlat
inimhäälega laulu ei leitud ülejäänutele, AI-hääled jäeti
kõrvale).

Laulumängijad saja kolmekümne kuuenda laine järel:
**3972 manustatud mängijat** ja **781 mantrat
kuulamislingiga** (senised 770 pluss 11 uut lingiga kaarti
saja kolmekümne kuuendast lainest — aristasura-krishna,
chanura-mushtika-mathura, dantavakra-krishna,
salva-saubha-krishna, ugrasena-mathura, viradha-rama,
sharabhanga-rama, sutikshna-agastya-rama, agni-pariksha-sita,
ghatotkacha-karna, mahaprasthana-yudhishthira-koer; 25 uuel
kaardil on kontrollitud mängija — kindlat inimhäälega laulu ei
leitud ülejäänutele, AI-hääled jäeti kõrvale).

Laulumängijad saja kolmekümne viienda laine järel:
**3947 manustatud mängijat** ja **770 mantrat
kuulamislingiga** (senised 754 pluss 16 uut lingiga kaarti
saja kolmekümne viiendast lainest — virabhadra-daksha-yajna,
shiva-atmalinga-gokarna, shiva-sharabha-narasimha,
shiva-panchamukha, ekadasha-rudra, vishnu-kaustubha-mani,
vishnu-ambarisha-durvasa, vishnu-rantideva, atikaya-ravana-putra,
prahasta-rakshasa, khara-dushana, tataka-vadha,
kabandha-rakshasa, sampati-jatayu-venna, trijata-lanka,
guha-nishada; 20 uuel kaardil on kontrollitud mängija — kindlat
inimhäälega laulu ei leitud ülejäänutele, AI-hääled jäeti kõrvale).

Laulumängijad saja kolmekümne neljanda laine järel:
**3927 manustatud mängijat** ja **754 mantrat
kuulamislingiga** (senised 729 pluss 25 uut lingiga kaarti
saja kolmekümne neljandast lainest — bhramari-devi, kaushiki-devi,
aparajita-devi, shivaduti, ugra-tara, raksha-kali, bhudevi,
arundhati-devi, sarada-jogi, varaha-jogi, gosthani-jogi,
champavathi-jogi, bahuda-jogi, mahendratanaya-jogi, langulya-jogi,
wainganga-jogi, wardha-jogi, penganga-jogi, manjira-jogi,
ghataprabha-jogi, malaprabha-jogi, vedavati-jogi, hemavati-jogi,
kabini-jogi, kollidam-jogi; 11 uuel kaardil on kontrollitud
mängija — kindlat inimhäälega laulu ei leitud ülejäänutele,
AI-hääled jäeti kõrvale).

Laulumängijad saja kolmekümne kolmanda laine järel:
**3916 manustatud mängijat** ja **729 mantrat
kuulamislingiga** (senised 723 pluss 6 uut lingiga kaarti
saja kolmekümne kolmandast lainest — suur-vallrahu-rannikurahvad,
aoraki-ngai-tahu, trobriand-kiriwina-kilivila, pohnpei-nan-madol,
bora-bora, raiatea-taputapuatea; 30 uuel kaardil on kontrollitud
mängija — kindlat inimhäälega laulu ei leitud ülejäänutele,
AI-hääled jäeti kõrvale).

Laulumängijad saja kolmekümne teise laine järel:
**3886 manustatud mängijat** ja **723 mantrat
kuulamislingiga** (senised 712 pluss 11 uut lingiga kaarti
saja kolmekümne teisest lainest — suur-orjajarv-tu-nedhe,
nelson-jogi-manitoba, snake-jogi-pikuunen, yukon-jogi, denali-magi,
nimiipuu-nez-perce, raramuri-rahvas, usumacinta-jogi, maranon-jogi,
ucayali-jogi, madre-de-dios-jogi; 25 uuel kaardil on kontrollitud
mängija — kindlat inimhäälega laulu ei leitud ülejäänutele,
AI-hääled jäeti kõrvale).

Laulumängijad saja kolmekümne esimese laine järel:
**3861 manustatud mängijat** ja **712 mantrat
kuulamislingiga** (senised 698 pluss 14 uut lingiga kaarti
saja kolmekümne esimesest lainest — valge-niilus-bahr-al-jabal,
atbara-jogi, omo-jogi-org, malawi-jarv-nyasa, kivu-jarv-rwanda,
elgon-magi, rwenzori-margherita, tibesti-emi-koussi, lualaba-jogi,
kunene-jogi, orange-gariep, luangwa-org, luba-rahvas, san-rahvas;
22 uuel kaardil on kontrollitud mängija — kindlat inimhäälega laulu
ei leitud ülejäänutele, AI-hääled jäeti kõrvale).

Laulumängijad saja kolmekümnenda laine järel:
**3839 manustatud mängijat** ja **698 mantrat
kuulamislingiga** (senised 691 pluss 7 uut lingiga kaarti
saja kolmekümnendast lainest — cetinje-montenegro,
aarhus-taani, turku-soome, mariehamn-aland, osmussaar-eesti,
vaindloo-ausalt, vohandu-jogi-eesti; 29 uuel kaardil on
kontrollitud mängija — kindlat inimhäälega laulu ei leitud
ülejäänutele, AI-hääled jäeti kõrvale).

Laulumängijad saja kahekümne üheksanda laine järel:
**3810 manustatud mängijat** ja **691 mantrat
kuulamislingiga** (senised 688 pluss 3 uut lingiga kaarti
saja kahekümne üheksandast lainest — pamukkale-turgi,
efesos-turgi, sevani-jarv; 33 uuel kaardil on kontrollitud
mängija — kindlat inimhäälega laulu ei leitud ülejäänutele,
AI-hääled jäeti kõrvale).

Laulumängijad saja kahekümne kaheksanda laine järel:
**3777 manustatud mängijat** ja **688 mantrat
kuulamislingiga** (senised 681 pluss 7 uut lingiga kaarti
saja kahekümne kaheksandast lainest — tian-shan-maed,
balkhash-jarv, syr-darya-jogi, amu-darya-jogi, kerman-iraan,
helmand-jogi, zagros-maed; 29 uuel kaardil on kontrollitud
mängija — kindlat inimhäälega laulu ei leitud ülejäänutele,
AI-hääled jäeti kõrvale).

Laulumängijad saja kahekümne seitsmenda laine järel:
**3748 manustatud mängijat** ja **681 mantrat
kuulamislingiga** (senised 667 pluss 14 uut lingiga kaarti
saja kahekümne seitsmendast lainest — songshan-maed,
hengshan-pohja, hengshan-louna, xihu-laanejarv, qingming-puha,
dewa-sanzan, dazaifu-tenmangu, sumiyoshi-taisha, kashima-jingu,
atsuta-jingu, suwa-taisha, beopjusa, gobi-korbe,
erdene-zuu-orkhon; 22 uuel kaardil on kontrollitud mängija —
kindlat inimhäälega laulu ei leitud ülejäänutele, AI-hääled jäeti
kõrvale).

Laulumängijad saja kahekümne kuuenda laine järel:
**3726 manustatud mängijat** ja **667 mantrat
kuulamislingiga** (senised 656 pluss 11 uut lingiga kaarti
saja kahekümne kuuendast lainest — sagaing-maed, koh-ker,
phnom-kulen, sambor-prei-kuk, ha-long-laht, po-nagar-nha-trang,
banda-saared-maluku, langkawi-saared, moriones-marinduque,
pahiyas-lucban, ramelau-magi-timor; 25 uuel kaardil on
kontrollitud mängija — kindlat inimhäälega laulu ei leitud
ülejäänutele, AI-hääled jäeti kõrvale).

Laulumängijad saja kahekümne viienda laine järel:
**3701 manustatud mängijat** ja **656 mantrat
kuulamislingiga** (senised 646 pluss 10 uut lingiga kaarti
saja kahekümne viiendast lainest — dolpo-shey-phoksundo, rara-jarv-mugu, tilicho-jarv, makalu-magi, manaslu-magi, gasa-dzong, laya-kula, lunana-org, tingri-org, shishapangma-magi;
26 uuel kaardil on kontrollitud mängija — kindlat
inimhäälega laulu ei leitud ülejäänutele, AI-hääled jäeti
kõrvale).

Laulumängijad saja kahekümne neljanda laine järel:
**3675 manustatud mängijat** ja **646 mantrat
kuulamislingiga** (senised 642 pluss 4 uut lingiga kaarti
saja kahekümne neljandast lainest — danteshwari-dantewada,
shani-shingnapur-maharashtra, lepakshi-veerabhadra-andhra ja
cellular-jail-andaman-ausalt; 32 uuel kaardil on kontrollitud
mängija — kindlat inimhäälega laulu ei leitud ülejäänutele,
AI-hääled jäeti kõrvale).

Saja seitsmes laine jätkas pühakute, luuletajate ja lauljatega — bhakti
pühakute uued lood ja laulud (uues failis `data-53.js`): Lõuna-India
alvarid ja õpetajad (Nammalvar, Periyalvar, Kulasekhara, Tirumangai,
Madhurakavi, Ramanuja, Yamunacharya, Nathamuni, Vedanta Desika,
Pillai Lokacharya, Manavala Mamunigal, Madhva), Madhva traditsioon
ja Varkari naispühakud (Jayatirtha, Vyasatirtha, Raghavendra,
Kanaka Dasa, Vitthalnath, Janabai, Bahinabai, Muktabai, Chokhamela
ausalt, Soyarabai ausalt, Kanhopatra ausalt, Sakhubai) ning
Gujarati, Bengali ja uuemad pühakud (Akho, Dayaram, Swaminarayan,
Ramakrishna, Sarada Devi, Ramana Maharshi, Anandamayi Ma,
Neem Karoli Baba, Shirdi Sai Baba, Ramprasad, Lalan Fakir,
Rabindranath Tagore). Algkiri on ausalt tamili, kannada, marathi,
gujarati, bengali või devanagari kirjas; duplikaate ei ole. Uutes
kaartides on õige vorm „ebaõigluse kaitse“.

Laulumängijad saja seitsmenda laine järel:
**3218 manustatud mängijat** ja **491 mantrat
kuulamislingiga** (senised 486 pluss 5 uut lingiga kaarti
saja seitsmendast lainest — nathamuni-nyaya-tattva,
bahinabai-abhang, muktabai-abhang, akho-gujarati ja
dayaram-gujarati; 31 uuel kaardil on kontrollitud mängija).

Saja kuues laine jätkas sanskriti sügavuses — Krishna, Rama ja
Mahabharata/Ramayana uued lood ja palved (uues failis
`data-52.js`): Krishna lila (Putana, Shakatasura, Trinavarta,
Vatsasura ja Bakasura, Aghasura, Dhenuka ja Pralamba, Govardhana
ja Indra uhkus, Brahma vimohana, Kubja Mathuras, Kamsa ausalt,
Jarasandha, Kalayavana ja Muchukunda), Krishna ja Mahabharata
(Rukmini harana, Narakasura ausalt, Parijata ja Satyabhama,
Bhishma sharashayya, Drona ausalt, Karna kavacha ja kundala,
Arjuna Gandiva, Draupadi ebaõiglus ausalt väärikalt,
Abhimanyu chakravyuha, Parikshit ja Shukadeva, Amba ja Bhishma
ausalt, Shakuni ja Duryodhana ausalt rahulikult) ning Ramayana
ja targad (Lakshmana seva, Bharata padukad, Shatrughna ja
Lavana, Hanuman Sanjivani, Vali ja Sugriva ausalt, Angada
Lankas, Nala ja Neela sild, Vibhishana sharanagati, Kumbhakarna
ausalt, Indrajit ja Lakshmana ausalt, Janaka ja Sita vibu,
Vishvamitra ja Rama, Narada, Tumburu ja gandharvad). Legend ja
tekst on eristatud, duplikaate ei ole. Uutes kaartides on õige
vorm „ebaõigluse kaitse“.

Laulumängijad saja kuuenda laine järel:
**3187 manustatud mängijat** ja **486 mantrat
kuulamislingiga** (senised 481 pluss 5 uut lingiga kaarti
saja kuuendast lainest — angada-lanka, nala-neela-sild,
vibhishana-sharanagati, indrajit-lakshmana-ausalt ja
narada-tumburu-gandharvad; 32 uuel kaardil on kontrollitud
mängija).

Saja viies laine jätkas sanskriti sügavuses — Shiva, Vishnu ja
nende vormide uued palved ja lood (uues failis `data-51.js`):
Shiva lood (Shiva ja Parvati pulm, Kartikeya sünd, Ganesha sünd
teise loona, Harihara, Lingodbhava, Shiva Kiratana ja Arjuna,
Shiva ja Ravana, Bhasmasura ausalt, Tripurasura kolm linna
loona Tripurantaka mantrakaardi kõrval, Andhaka, Jalandhara,
Gajasura), Shiva pühakud ja Vishnu paarid (Upamanyu, Kannappa
ausalt, Sundarar, Manikkavasagar, Appar, Sambandar, Nayanmar
ülevaade, Basava, Allama Prabhu, Akka Mahadevi oma häälega,
Vishnu ja Lakshmi, Vishnu ja Bhudevi) ning Vishnu vormid ja
avataarade lood (Nila Devi, Garuda sünd, Shesha, Vishvaksena,
Dashavatara ülevaade Buddha avataara ausa märkusega, Matsya ja
Manu paat, Kurma ja piimaookeani kirnumine, Varaha ja Bhudevi,
Narasimha sambast, Vamana kolm sammu, Parashurama ausalt
rahulikult, Balarama). Tamili ja kannada salmidel on algkiri
ausalt märgitud, legend ja tekst on eristatud, duplikaate ei
ole. Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Laulumängijad saja viienda laine järel:
**3155 manustatud mängijat** ja **481 mantrat
kuulamislingiga** (senised 479 pluss 2 uut lingiga kaarti
saja viiendast lainest — shiva-kirata-arjuna ja shiva-andhaka;
34 uuel kaardil on kontrollitud mängija).

Saja esimene laine lisas Lõuna-Ameerika põhjaosa ja Andide laulud
ja paigad (uues failis `data-47.js`): Colombia, Venezuela ja
Ecuador (Bogotá ausalt Muysca maana, Cali ja salsa, Cartagena
Kariibi rannikul ausalt, Santa Marta ja Sierra Nevada ausalt Kogi
ja Arhuaco rahvaste maana austusega, cumbia, vallenato, Caracas
ausalt rahulikult, Maracaibo järv ja gaita zuliana ausalt, Quito
ausalt, Guayaquil ja Guayas jõgi, Cuenca, Otavalo ausalt Kichwa
rahva maana austusega), Peru ja Bolivia (Lima ausalt, Arequipa
ja Misti ausalt, Cusco ausalt Quechua rahva maana austusega,
Machu Picchu ausalt iidse kohana, Puno ja Titicaca järv ausalt,
Iquitos ja Amazonas ausalt, huayno ausalt, La Paz ausalt, Uyuni
soolatasandik ausalt, Oruro karneval ausalt traditsioonina,
Bolivia cueca, saya ausalt Afro-Bolivia rahva traditsioonina
austusega) ning Chile, Argentina, Uruguay ja Paraguay (Santiago
ausalt, Valparaíso ausalt, Temuco ausalt Mapuche rahva maana
austusega, Chile cueca ausalt, Buenos Aires ausalt, tango ja
milonga ausalt traditsioonina, Mendoza ja Andid ausalt, Salta ja
Jujuy Quebrada ausalt, Bariloche ja Nahuel Huapi järv ausalt,
Ushuaia ausalt Yamana rahva maana austusega, Montevideo ja
candombe ausalt Afro-Uruguay rahva traditsioonina austusega,
Asunción ja guarania ausalt Guaraní keelega austusega).
Põlisrahvad ja rahvad on nimetatud nende oma nimedega austusega.
Mängijas kõlab paiga, laulja või rahva enda laul muusika ja
inimhäälega või pealkirjas ausalt märgitud lähedane
vorm/kogumik; kinnitamata hääl on pealkirjas ausalt märgitud;
ID-d on kontrollitud täpsetest otsingutulemuste URL-idest ja
helifaile lehele ei kopeerita. machu-picchu jäi kuulamislingiga,
sest kindlat inimhäälega laulu ei leitud — ID-sid ei mõeldud
välja ja AI-häälega variandid jäeti kõrvale.
Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Laulumängijad saja esimese laine järel:
**3022 manustatud mängijat** ja **470 mantrat
kuulamislingiga** (senised 469 pluss 1 uus lingiga kaart
saja esimesest lainest; 35 uuel kaardil on kontrollitud
mängija).

Üheksakümne seitsmes laine lisas Aafrika lõunaosa ja saarte
laulud ja paigad (uues failis `data-44.js`): Sambia, Malawi,
Mosambiik ja Zimbabwe (Lusaka kalindulaga, Livingstone ja Victoria
juga Mosi-oa-Tunya ausalt, Ndola ja Kitwe Copperbelt ausalt
rahulikult, Mongu ja Zambezi Kuomboka traditsioonina ausalt,
Lilongwe ja Malawi järv, Blantyre ja Shire jõgi gule wamkulu
traditsioonina ausalt rahulikult, Maputo marrabentaga, Beira
ausalt rahulikult, Ilha de Moçambique ja tufo ausalt, Harare jit
ja sunguraga ausalt, Bulawayo ja Matobo ausalt, Masvingo ja Great
Zimbabwe ausalt iidse kohana mbira dzavadzimu ja hoshoga
ausalt), Botswana, Namiibia, Lõuna-Aafrika, Lesotho ja Eswatini
(Gaborone setapa ja borankanaga ausalt, Maun ja Okavango delta
ausalt, Windhoek shamboga ausalt, Swakopmund ja Walvis Bay
Atlandi rannikul, Sossusvlei ja Namibi kõrb ausalt,
Twyfelfontein ja Damaraland ausalt iidsete kaljujoonistega,
Johannesburg ausalt rahulikult mbaqanga ja marabiga ausalt, Cape
Town ja Table Mountain kwela vilega, Durban ja India ookean
maskandi kitarriga ausalt, Drakensberg ausalt isicathamiya
traditsioonina ausalt, Maseru ja Thaba Bosiu ausalt famo ja
lesibaga ausalt rahulikult, Mbabane ja Ezulwini org ummiso
traditsioonina ausalt) ning India ookeani ja Atlandi saared
(Antananarivo valihaga ausalt, Morondava baobabide allee ausalt
salegyga, Nosy Be ja Antsiranana ausalt tsapikyga ausalt
rahulikult, Andasibe mets ja leemurid ausalt, Port Louis ausalt
sega traditsioonina ausalt, Le Morne ausalt rahulikult, Victoria
ja Mahé moutya traditsioonina ausalt, Praslin Vallée de Mai ja La
Digue ausalt, Moroni ja Grande Comore ausalt twarabiga ausalt,
Saint-Denis ja Réunion ausalt maloya traditsioonina ausalt, Praia
ja Santiago morna traditsioonina ausalt, Mindelo ja São Vicente
coladeira, funaná ja batuquega ausalt). Mängijas kõlab paiga,
laulja või rahva enda laul muusika ja inimhäälega või pealkirjas
ausalt märgitud lähedane vorm/kogumik; ID-d on kontrollitud
täpsetest otsingutulemuste URL-idest ja helifaile lehele ei
kopeerita. mongu-zambezi, ilha-mosambiik, maun-okavango,
swakopmund-atlandi ja twyfelfontein-damaraland jäid
kuulamislingiga, sest kindlat inimhäälega laulu ei leitud —
ID-sid ei mõeldud välja ja AI-häälega variandid jäeti kõrvale.
Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Laulumängijad üheksakümne seitsmenda laine järel:
**2893 manustatud mängijat** ja **455 mantrat
kuulamislingiga** (senised 450 pluss 5 uut lingiga kaarti
üheksakümne seitsmendast lainest; 31 uuel kaardil on kontrollitud
mängija).

Laulumängijad üheksakümne kuuenda laine järel:
**2862 manustatud mängijat** ja **450 mantrat
kuulamislingiga** (senised 445 pluss 5 uut lingiga kaarti
üheksakümne kuuendast lainest; 31 uuel kaardil on kontrollitud
mängija).

Laulumängijad üheksakümne viienda laine järel:
**2831 manustatud mängijat** ja **445 mantrat
kuulamislingiga** (kõigil 36 uuel kaardil on kontrollitud mängija,
uusi kuulamislingiga kaarte ei lisandunud).

Kaheksakümne neljas laine lisas Türgi, Kaukaasia ja Musta mere
mantrad, palved ja pühad paigad (uues failis `data-30.js`): Istanbul
ja Türgi linnad (Hagia Sophia ausalt iidse pühakojana, Sinine mošee,
Topkapi, Galata ja Bosporus, Süleymaniye, Rumi Konya ja sema,
Cappadocia Göreme, Pamukkale, Ephesus, Pergamon, Trooja, Antalya ja
Alanya), Türgi loodus ja iidsed paigad (Bodrum, Fethiye ja Ölüdeniz,
İzmir, Bursa ja Uludağ, Ankara ja Anıtkabir, Hattusa, Nemrut Dağı,
Göbekli Tepe ausalt iidse paigana, Mardin ja Diyarbakır, Şanlıurfa ja
Balıklıgöl, Trabzon ja Sümela, Rize ja Ayder, Vani järv ja Akdamar,
Ararat) ning pillid, lauljad ja Kaukaasia (saz ja türkü, horon,
kemençe ja tulum, Aşık Veysel ja Neşet Ertaş, Baku vanalinn, Ateshgah
ja Yanar Dag, Sheki ja Gobustan, mugham, Tbilisi vanalinn, Mtskheta ja
Svetitskhoveli, Kazbegi, Gergeti ja Svaneti, gruusia polüfooniline
laul ja panduri, Jerevan, Garni ja Geghard). Mängijas kõlab paiga,
laulja või rahva enda laul muusika ja inimhäälega või pealkirjas
ausalt märgitud lähedane vorm; ID-d on kontrollitud täpsetest
otsingutulemuste URL-idest ja helifaile lehele ei kopeerita.
gobekli-tepe jäi kuulamislingiga, sest kindlat inimhäälega laulu ei
leitud — ID-sid ei mõeldud välja ja AI-häälega variandid jäeti kõrvale.
Uutes kaartides on õige vorm „ebaõigluse kaitse“.

Laulumängijad kaheksakümne neljanda laine järel:
**2476 manustatud mängijat** ja **404 mantrat
kuulamislingiga** (senised 403 pluss 1 uut lingiga
kaarti kaheksakümne neljandast lainest; 35 uuel
mantral on kontrollitud mängija).

Kaheksakümne kolmas laine lisas Araabia maailma ja Lähis-Ida mantrad,
palved ja pühad paigad (uues failis `data-29.js`): Egiptus ja Levant
(Kairo ja Niilus, Giza püramiidid ja Sphinx ausalt iidse paigana, Luxor
ja Karnak, Aleksandria, Siwa oaas, Siinai ja Püha Katariina klooster,
Umm Kulthum, Fairuz, Beirut, Baalbek, Damaskus ja Umayyadi mošee,
Palmyra ausalt iidse paigana), Iraak ja Jordaania koos pillide ja
tantsuga (Bagdad ja Tigris, Babylon ja Ur ausalt iidse paigana, Karbala
ja Najaf, Marsh Arabs ja ahwar, Erbili kindlus, Lalish jeziidide püha
paigana, Petra, Wadi Rum, Jerash, Surnumeri, oud, dabke) ning Pärsia
laht, Jeemen ja Saudi Araabia (Kuwait, Bahrain, Doha ja Qatar, Muscat
ja Oman, Nizwa ja Jebel Akhdar, Salalah ja Dhofar, Dubai vanalinn,
Abu Dhabi ja Al Ain, Sanaa vanalinn, Socotra, Jeddah ja Al-Balad,
AlUla ja Hegra ausalt iidse paigana). Mängijas kõlab paiga, laulja või
rahva enda laul muusika ja inimhäälega või pealkirjas ausalt märgitud
lähedane vorm nimetatud esitajaga; ID-d on kontrollitud täpsetest
otsingutulemuste URL-idest ja helifaile lehele ei kopeerita.
nizwa-jebel-akhdar jäi kuulamislingiga, sest kindlat nimetatud
esitajaga inimhäälega laulu ei leitud — ID-sid ei mõeldud välja ja
AI-häälega variandid jäeti kõrvale.

Laulumängijad kaheksakümne kolmanda laine järel:
**2441 manustatud mängijat** ja **403 mantrat
kuulamislingiga** (senised 402 pluss 1 uut lingiga
kaarti kaheksakümne kolmandast lainest; 35 uuel
mantral on kontrollitud mängija).

Laulumängijad kaheksakümnenda laine järel:
**2355 manustatud mängijat** ja **381 mantrat
kuulamislingiga** (senised 371 pluss 10 uut lingiga
kaarti kaheksakümnendast lainest; 26 uuel mantral on
kontrollitud mängija).

Seitsmekümne üheksas laine lisas Hiina mantrad,
palved ja pühad paigad (uues failis `data-25.js`):
budistlikud pühad paigad (Guanyin Putuoshanis,
Dizang Jiuhuashanis, Wenshu Wutaishanis, Puxian
Emeishanis, Maitreya Hiina vorm Mile olemasolevatest
Maitreya kaartidest ausalt eristatuna, Shaolini
tempel, Valge Hobuse tempel Luoyangis, Longmeni
ja Yungangi koopad, Mogao koopad Dunhuangis,
Lingyini tempel Hangzhous, Hanshani tempel
Suzhous), taoistlikud mäed ja jumalused (Wudang
ja Zhenwu, Longhu ja Zhang Daoling, Maoshan,
Qingcheng, Taishan, Huashan, Daodejing laul,
kaheksa surematut, Lü Dongbin, He Xiangu, Mazu,
Guandi/Guan Yu) ning rahvausund, pühad ja
kunstid (Caishen, Xiwangmu, Chang'e ja kuupidu,
kevadfestival, laternafestival, draakonipaadi
festival ja Qu Yuan, Qixi, lohetants, Pekingi
ooper, Kunqu, guqin, Dongi rahva suur laul).
Mängijas kõlab paiga, püha või jumaluse enda laul
või pealkirjas ausalt märgitud lähedane vorm või
kogumik nimetatud esitajaga. Valge Hobuse tempel,
Longmeni ja Yungangi koopad, Lingyin, Longhu,
Maoshan, Taishan, Huashan, Daodejing, kaheksa
surematut, Lü Dongbin ja He Xiangu jäid
kuulamislingiga, sest kontrollitud inimhäälega
laulu ei leitud — ID-sid ei mõeldud välja ja
AI-häälega variandid jäeti kõrvale.

Laulumängijad seitsmekümne üheksanda laine
järel: **2329 manustatud mängijat** ja **371
mantrat kuulamislingiga** (senised 359 pluss 12
uut lingiga kaarti seitsmekümne üheksandast
lainest; 24 uuel mantral on kontrollitud
mängija).

Laulumängijad seitsmekümne kaheksanda laine
järel: **2305 manustatud mängijat** ja **359
mantrat kuulamislingiga** (senised 356 pluss 3
uut lingiga kaarti seitsmekümne kaheksandast
lainest; 33 uuel mantral on kontrollitud
mängija).

Seitsmekümne seitsmes laine lisas Indoneesia ja
Malaisia mantrad, palved ja pühad paigad
(uues failis `data-23.js`): Bali (Besakih, Uluwatu,
Tanah Lot, Ulun Danu Beratan, Tirta Empul, Nyepi,
Galungan ja Kuningan, Kecak, Barong, gamelan ja
kidung, Dewi Danu, Tri Hita Karana), Jaava ja
teised saared (Borobudur, Prambanan, Dieng, Sunan
Kalijaga ja Wali Songo, wayang kulit, gamelan ja
tembang, Bromo ja Tengger, Merapi, Toba ja Batak,
Minangkabau ja Rumah Gadang, Dayak, Toraja ja
Rambu Solo) ning Malaisia (Batu Caves, Sri
Mahamariamman, Thean Hou, Kek Lok Si, Kinabalu,
Iban ja Gawai, Kadazan ja Kaamatan, Thaipusam
Malaisias, Wesak Malaisias, dikir barat, wayang
kulit Kelantan, keroncong ja dondang sayang).
Mängijas kõlab paiga, püha või rahva enda laul
või pealkirjas ausalt märgitud lähedane vorm või
kogumik nimetatud esitajaga. Tanah Lot, Ulun Danu
Beratan, Tirta Empul, Barong, Dewi Danu, Tri Hita
Karana, Sunan Kalijaga, Bromo, Merapi, Batu Caves,
Thean Hou, Kek Lok Si, Kinabalu ja Kaamatan jäid
kuulamislingiga, sest kontrollitud inimhäälega
laulu ei leitud — ID-sid ei mõeldud välja ja
AI-häälega variandid jäeti kõrvale.

Laulumängijad seitsmekümne seitsmenda laine järel:
**2272 manustatud mängijat** ja **356 mantrat
kuulamislingiga** (senised 342 pluss 14 uut
lingiga kaarti seitsmekümne seitsmendast lainest;
22 uuel mantral on kontrollitud mängija).

Seitsmekümne kuues laine lisas Laose, Kambodža
ja Vietnami mantrad, palved ja pühad paigad
(uues failis `data-22.js`): Laos (Pha That Luang,
Wat Si Saket, Wat Si Muang, Luang Prabangi Wat
Xieng Thong, Phousi mägi, Pak Ou koopad, Kuang Si
kosk, Kruusiväli, Wat Phou Champasak, Khone
Phapheng, Pi Mai Lao, mor lam ja khene), Kambodža
(Angkor Wat, Bayon, Ta Prohm, Banteay Srei, Preah
Vihear, Wat Phnom, Tonle Sap, Battambang ja Phnom
Sampeau, khmeri chapei, smot laulmine, Bon Om
Touk, Pchum Ben) ning Vietnam (Hue Thien Mu,
Hanoi Tran Quoc, Ühe Samba pagood, Huongi pagood,
Yen Tu, Bai Dinh ja Trang An, Da Nangi Linh Ung,
My Son, Hoi An, Ba Chua Xu Chau Docis, Tet, quan
ho laul). Mängijas kõlab paiga, püha või rahva
enda laul või pealkirjas ausalt märgitud lähedane
vorm või kogumik nimetatud esitajaga. Pha That
Luang, Wat Si Saket, Wat Si Muang, Wat Xieng
Thong, Pak Ou, Kuang Si, Kruusiväli, Wat Phou,
Pi Mai Lao, Bayon, Ta Prohm, Banteay Srei, Preah
Vihear, Wat Phnom, Tonle Sap, Bon Om Touk, Linh
Ung, My Son ja Hoi An jäid kuulamislingiga, sest
kontrollitud inimhäälega laulu ei leitud — ID-sid
ei mõeldud välja ja AI-häälega variandid jäeti
kõrvale.

Laulumängijad seitsmekümne kuuenda laine järel:
**2250 manustatud mängijat** ja **342 mantrat
kuulamislingiga** (senised 323 pluss 19 uut
lingiga kaarti seitsmekümne kuuendast lainest;
17 uuel mantral on kontrollitud mängija).

Laulumängijad seitsmekümne viienda laine järel:
**2233 manustatud mängijat** ja **323 mantrat
kuulamislingiga** (senised 319 pluss 4 uut
lingiga kaarti seitsmekümne viiendast lainest;
32 uuel mantral on kontrollitud mängija).

Laulumängijad seitsmekümne neljanda laine järel:
**2201 manustatud mängijat** ja **319 mantrat
kuulamislingiga** (senised 312 pluss 7 uut
lingiga kaarti seitsmekümne neljandast lainest;
29 uuel mantral on kontrollitud mängija).

Laulumängijad seitsmekümne kolmanda laine järel:
**2172 manustatud mängijat** ja **312 mantrat
kuulamislingiga** (senised 307 pluss 5 uut
lingiga kaarti seitsmekümne kolmandast lainest;
31 uuel mantral on kontrollitud mängija).

Laulumängijad seitsmekümne teise laine järel: **2141
manustatud mängijat** ja **307 mantrat kuulamislingiga**
(senised 305 pluss 2 uut lingiga kaarti
seitsmekümne teisest lainest; 34 uuel mantral on
kontrollitud mängija).

Laulumängijad seitsmekümne esimese laine järel: **2107
manustatud mängijat** ja **305 mantrat kuulamislingiga**
(senised 295 pluss 10 uut lingiga kaarti
seitsmekümne esimesest lainest; 26 uuel mantral on
kontrollitud mängija).

Laulumängijad seitsmekümnenda laine järel: **2081
manustatud mängijat** ja **295 mantrat kuulamislingiga**
(senised 286 pluss 9 uut lingiga kaarti
seitsmekümnendast lainest; 27 uuel mantral on
kontrollitud mängija).

Laulumängijad kuuekümne üheksanda laine järel: **2054
manustatud mängijat** ja **286 mantrat kuulamislingiga**
(senised 276 pluss 10 uut lingiga kaarti kuuekümne
üheksandast lainest; 26 uuel mantral on kontrollitud
mängija).

Laulumängijad kuuekümne kaheksanda laine järel: **2028
manustatud mängijat** ja **276 mantrat kuulamislingiga**
(senised 263 pluss 13 uut lingiga kaarti kuuekümne
kaheksandast lainest; 22 uuel mantral on kontrollitud
mängija).

Laulumängijad kuuekümne seitsmenda laine järel: **2006
manustatud mängijat** ja **263 mantrat kuulamislingiga**
(senised 259 pluss 4 uut lingiga kaarti kuuekümne
seitsmendast lainest; 28 uuel mantral on kontrollitud
mängija).

Laulumängijad kuuekümne kuuenda laine järel: **1978
manustatud mängijat** ja **259 mantrat kuulamislingiga**
(senised 256 pluss 3 uut lingiga kaarti kuuekümne
kuuendast lainest; 29 uuel mantral on kontrollitud
mängija).

Laulumängijad kuuekümne viienda laine järel: **1949
manustatud mängijat** ja **256 mantrat kuulamislingiga**
(senised 253 pluss 3 uut lingiga kaarti kuuekümne
viiendast lainest; 29 uuel mantral on kontrollitud
mängija).

Laulumängijad kuuekümne neljanda laine järel: **1920
manustatud mängijat** ja **253 mantrat kuulamislingiga**
(lingiga kaartide arv ei kasvanud; kõigil 32 uuel
mantral on kontrollitud mängija).

Laulumängijad kuuekümne kolmanda laine järel: **1888
manustatud mängijat** ja **253 mantrat kuulamislingiga**
(lingiga kaartide arv ei kasvanud; kõigil 32 uuel
mantral on kontrollitud mängija).

Laulumängijad kuuekümne teise laine järel: **1856
manustatud mängijat** ja **253 mantrat kuulamislingiga**
(senised 252 pluss 1 uus lingiga kaart kuuekümne
teisest lainest; 31 uuel mantral on kontrollitud
mängija).

Laulumängijad kuuekümne esimese laine järel: **1825
manustatud mängijat** ja **252 mantrat kuulamislingiga**
(senised 251 pluss 1 uus lingiga kaart kuuekümne
esimesest lainest; 31 uuel mantral on kontrollitud
mängija).

Laulumängijad kuuekümnenda laine järel: **1794
manustatud mängijat** ja **251 mantrat kuulamislingiga**
(lingiga kaartide arv ei kasvanud; kõigil 32 uuel
mantral on kontrollitud mängija).

Laulumängijad viiekümne üheksanda laine järel: **1762
manustatud mängijat** ja **251 mantrat kuulamislingiga**
(senised 248 pluss 3 uut lingiga kaarti viiekümne
üheksandast lainest; 29 uuel mantral on kontrollitud
mängija).

Laulumängijad viiekümne kaheksanda laine järel: **1733
manustatud mängijat** ja **248 mantrat kuulamislingiga**
(lingiga kaartide arv ei kasvanud; kõigil 32 uuel
mantral on kontrollitud mängija).

Laulumängijad viiekümne kuuenda laine järel: **1671
manustatud mängijat** ja **246 mantrat kuulamislingiga**
(senised 245 pluss 1 uus lingiga kaart viiekümne
kuuendast lainest; 31 uuel mantral on kontrollitud
mängija).

Laulumängijad viiekümne viienda laine järel: **1640
manustatud mängijat** ja **245 mantrat kuulamislingiga**
(senised 243 pluss 2 uut lingiga kaarti viiekümne
viiendast lainest; 30 uuel mantral on kontrollitud
mängija).

Laulumängijad viiekümne neljanda laine järel: **1610
manustatud mängijat** ja **243 mantrat kuulamislingiga**
(senised 240 pluss 3 uut lingiga kaarti viiekümne
neljandast lainest; 29 uuel mantral on kontrollitud
mängija).

Laulumängijad viiekümne kolmanda laine järel: **1581
manustatud mängijat** ja **240 mantrat kuulamislingiga**
(senised 239 pluss 1 uus lingiga kaart viiekümne
kolmandast lainest; 31 uuel mantral on kontrollitud
mängija).

Laulumängijad viiekümne teise laine järel: **1550
manustatud mängijat** ja **239 mantrat kuulamislingiga**
(senised 235 pluss 4 uut lingiga kaarti viiekümne
teisest lainest; 28 uuel mantral on kontrollitud
mängija).

Laulumängijad viiekümne esimese laine järel: **1522
manustatud mängijat** ja **235 mantrat kuulamislingiga**
(senised 232 pluss 3 uut lingiga kaarti viiekümne
esimesest lainest; 29 uuel mantral on kontrollitud
mängija).

Laulumängijad neljakümne üheksanda laine järel: **1463
manustatud mängijat** ja **230 mantrat kuulamislingiga**
(senised 229 pluss 1 uus lingiga kaart neljakümne
üheksandast lainest; 31 uuel mantral on kontrollitud
mängija).

Laulumängijad neljakümne kaheksanda laine järel: **1432
manustatud mängijat** ja **229 mantrat kuulamislingiga**
(senised 226 pluss 3 uut lingiga kaarti neljakümne
kaheksandast lainest; 29 uuel mantral on kontrollitud
mängija).

Laulumängijad neljakümne seitsmenda laine järel: **1403
manustatud mängijat** ja **226 mantrat kuulamislingiga**
(lingiga kaartide arv ei muutunud; kõik 32 uut mantrat
on kontrollitud mängijaga).

Laulumängijad neljakümne kuuenda laine järel: **1371 manustatud
mängijat** ja **226 mantrat kuulamislingiga** (senised 223 pluss 3
uut lingiga kaarti neljakümne kuuendast lainest; 29 uuel mantral
on kontrollitud mängija).

Laulumängijad neljakümne viienda laine järel: **1342 manustatud
mängijat** ja **223 mantrat kuulamislingiga** (senised 222 pluss 1
uus lingiga kaart neljakümne viiendast lainest; 31 uuel mantral
on kontrollitud mängija).

Laulumängijad neljakümne neljanda laine järel: **1311 manustatud
mängijat** ja **222 mantrat kuulamislingiga** (senised 219 pluss 3
uut lingiga kaarti neljakümne neljandast lainest; 29 uuel mantral
on kontrollitud mängija).

Laulumängijad neljakümne kolmanda laine järel: **1282 manustatud
mängijat** ja **219 mantrat kuulamislingiga** (senised 218 pluss 1
uus lingiga kaart neljakümne kolmandast lainest; 31 uuel mantral
on kontrollitud mängija).

Laulumängijad neljakümne teise laine järel: **1251 manustatud
mängijat** ja **218 mantrat kuulamislingiga** (senised 214 pluss 4
uut lingiga kaarti neljakümne teisest lainest; 28 uuel mantral
on kontrollitud mängija).

Laulumängijad neljakümne esimese laine järel: **1223 manustatud
mängijat** ja **214 mantrat kuulamislingiga** (senised 211 pluss 3
uut lingiga kaarti neljakümne esimesest lainest; 29 uuel mantral
on kontrollitud mängija).

Laulumängijad neljakümnenda laine järel: **1194 manustatud
mängijat** ja **211 mantrat kuulamislingiga** (senised 201 pluss 10
uut lingiga kaarti neljakümnendast lainest; 22 uuel mantral
on kontrollitud mängija).

Laulumängijad kolmekümne üheksanda laine järel: **1172 manustatud
mängijat** ja **201 mantrat kuulamislingiga** (senised 195 pluss 6
uut lingiga kaarti kolmekümne üheksandast lainest; 26 uuel mantral
on kontrollitud mängija).

Laulumängijad kolmekümne kaheksanda laine järel: **1146 manustatud
mängijat** ja **195 mantrat kuulamislingiga** (senised 179 pluss 16
uut lingiga kaarti kolmekümne kaheksandast lainest; 16 uuel mantral
on kontrollitud mängija).

Laulumängijad kolmekümne seitsmenda laine järel: **1130 manustatud
mängijat** ja **179 mantrat kuulamislingiga** (senised 169 pluss 10
uut lingiga kaarti kolmekümne seitsmendast lainest; 22 uuel mantral
on kontrollitud mängija).

Laulumängijad kolmekümne kuuenda laine järel: **1108 manustatud
mängijat** ja **169 mantrat kuulamislingiga** (senised 149 pluss 20
uut lingiga kaarti kolmekümne kuuendast lainest; 12 uuel mantral
on kontrollitud mängija).

Laulumängijad kolmekümne viienda laine järel: **1096 manustatud
mängijat** ja **149 mantrat kuulamislingiga** (senised 146 pluss 3
uut lingiga kaarti kolmekümne viiendast lainest; 29 uuel mantral
on kontrollitud mängija).

Laulumängijad kolmekümne neljanda laine järel: **1067 manustatud
mängijat** ja **146 mantrat kuulamislingiga** (senised 143 pluss 3
uut lingiga kaarti kolmekümne neljandast lainest; 29 uuel mantral
on kontrollitud mängija).

Laulumängijad kolmekümne kolmanda laine järel: **1038 manustatud
mängijat** ja **143 mantrat kuulamislingiga** (senised 133 pluss 10
uut lingiga kaarti kolmekümne kolmandast lainest; 22 uuel mantral
on kontrollitud mängija).

Laulumängijad kolmekümne teise laine järel: **1016 manustatud
mängijat** ja **133 mantrat kuulamislingiga** (senised 132 pluss 1
uus lingiga kaart kolmekümne teisest lainest; 33 uuel mantral
on kontrollitud mängija).

Laulumängijad kolmekümne esimese laine järel: **983 manustatud
mängijat** ja **132 mantrat kuulamislingiga** (senised 130 pluss 2
uut lingiga kaarti kolmekümne esimesest lainest; 31 uuel mantral
on kontrollitud mängija).

Laulumängijad kolmekümnenda laine järel: **952 manustatud
mängijat** ja **130 mantrat kuulamislingiga** (senised 127 pluss 3
uut lingiga kaarti kolmekümnendast lainest; 29 uuel mantral
on kontrollitud mängija).

Laulumängijad kahekümne üheksanda laine järel: **923 manustatud
mängijat** ja **127 mantrat kuulamislingiga** (senised 124 pluss 3
uut lingiga kaarti kahekümne üheksandast lainest; 29 uuel mantral
on kontrollitud mängija).

Laulumängijad kahekümne kaheksanda laine järel: **894 manustatud
mängijat** ja **124 mantrat kuulamislingiga** (senised 120 pluss 4
uut lingiga kaarti kahekümne kaheksandast lainest; 28 uuel mantral
on kontrollitud mängija).

Laulumängijad kahekümne seitsmenda laine järel: **866 manustatud
mängijat** ja **120 mantrat kuulamislingiga** (senised 118 pluss 2
uut lingiga kaarti kahekümne seitsmendast lainest; 32 uuel mantral
on kontrollitud mängija).

Laulumängijad kahekümne kuuenda laine järel: **834 manustatud
mängijat** ja **118 mantrat kuulamislingiga** (sama arv kui enne;
kõigil 32 uuel mantral on kontrollitud mängija).

Laulumängijad kahekümne viienda laine järel: **802 manustatud
mängijat** ja **118 mantrat kuulamislingiga** (sama arv kui enne;
kõigil 33 uuel mantral on kontrollitud mängija).

Laulumängijad kahekümne neljanda laine järel: **769 manustatud
mängijat** ja **118 mantrat kuulamislingiga** (senised 117 pluss 1
uus lingiga kaart kahekümne neljandast lainest; 38 uuel mantral on
kontrollitud mängija).

Laulumängijad kahekümne kolmanda laine järel: **731 manustatud
mängijat** ja **117 mantrat kuulamislingiga** (senised 115 pluss 2
uut lingiga kaarti kahekümne kolmandast lainest; 35 uuel mantral on
kontrollitud mängija).

Laulumängijad kahekümne teise laine järel: **696 manustatud
mängijat** ja **115 mantrat kuulamislingiga** (senised 108 pluss 7
uut lingiga kaarti kahekümne teisest lainest; 26 uuel mantral on
kontrollitud mängija).

Laulumängijad kahekümne esimese laine järel: **670 manustatud
mängijat** ja **108 mantrat kuulamislingiga** (senised 102 pluss 6
uut lingiga kaarti kahekümne esimesest lainest; 32 uuel mantral on
kontrollitud mängija).

Laulumängijad kahekümnenda laine järel: **638 manustatud mängijat**
ja **102 mantrat kuulamislingiga** (senised 79, millest kaks täideti,
pluss 25 uut lingiga kaarti kahekümnendast lainest; 13 uuel mantral on
kontrollitud mängija).

Laulumängijad üheksateistkümnenda laine järel: **623 manustatud mängijat**
ja **79 mantrat kuulamislingiga** (senised 75 pluss 4 uut lingiga kaarti
üheksateistkümnendast lainest; 32 uuel mantral on kontrollitud mängija).

Laulumängijad kaheksateistkümnenda laine järel: **591 manustatud mängijat**
ja **75 mantrat kuulamislingiga** (senised 72 pluss 3 uut lingiga kaarti
kaheksateistkümnendast lainest; 33 uuel mantral on kontrollitud mängija).

Laulumängijad seitsmeteistkümnenda laine järel: **558 manustatud mängijat**
ja **72 mantrat kuulamislingiga** (senised 66 pluss 6 uut lingiga kaarti
seitsmeteistkümnendast lainest; 30 uuel mantral on kontrollitud mängija).

Laulumängijad kuueteistkümnenda laine järel: **528 manustatud mängijat**
ja **66 mantrat kuulamislingiga** (senised 57 pluss 9 uut lingiga kaarti
kuueteistkümnendast lainest; 27 uuel mantral on kontrollitud mängija).

Laulumängijad viieteistkümnenda laine järel: **501 manustatud mängijat**
ja **57 mantrat kuulamislingiga** (senised 54 pluss 3 uut lingiga kaarti
viieteistkümnendast lainest; 36 uuel mantral on kontrollitud mängija).

Laulumängijad neljateistkümnenda laine järel: **465 manustatud mängijat**
ja **54 mantrat kuulamislingiga** (senised 40, millest üks täideti, pluss
15 uut lingiga kaarti neljateistkümnendast lainest; 21 uuel mantral on
kontrollitud mängija).

Laulumängijad kolmeteistkümnenda laine järel: **443 manustatud mängijat** ja
**40 mantrat kuulamislingiga** (senised 36 pluss Bilvamangala Krishna
Karnamritam, Shamlaji Krishna, Taleju Bhawani ja Bali Tri Sandhya
kolmeteistkümnendast lainest; 32 uuel mantral on kontrollitud mängija).

Laulumängijad kaheteistkümnenda laine järel: **411 manustatud mängijat** ja
**36 mantrat kuulamislingiga** (samad 36 kui üheteistkümnenda laine järel;
kõigil 36 uuel mantral on kontrollitud mängija).

Laulumängijad üheteistkümnenda laine järel olid: **375 manustatud mängijat** ja
**36 mantrat kuulamislingiga** (senised 34 kümnenda laine järel pluss
Ramayana algus ja Mahabharata algus üheteistkümnendast lainest).

Laulumängijad kümnenda laine järel olid: **340 manustatud mängijat** ja **34 mantrat
kuulamislingiga** (senised 20: Om Gum Gurubhyo Namaha, Om Akashaya Namaha,
Devi Suktam, Narayana Suktam, Om Brim Brihaspataye Namaha, Sapta Rishi,
Sapta Nadi, 8 kuumaja, Jala, Pancha Bhoota, Shiva Sahasranamam, Gaya
Vishnupad ja Pushkar Brahma; üheksandast lainest 14 uut: Om Vang Me
Manasi, Isha Vasya, Taittiriya Shikshavalli, Prajnanam Brahma, Satyameva
Jayate, Agni, Varuna ja Indra hümnid, Shiva Sankalpa, Svasti Pantham,
Ayushman Bhava, esivanemate Svadha, Annam Brahma ja Sarvam Khalvidam
Brahma — kontrollitud lauluvideot ei leitud, ID-d ei mõeldud välja). Mõni kogumiklaul
(nt Dashavatara, Ashta Lakshmi stotram) on mängijaks mitmel kaardil, mille
nimi laulus kõlab; pealkiri ütleb selle ausalt välja. Mängija ID-d on võetud ainult
kontrollitud otsingutulemuste URL-idest. Mõni salvestus on sama jumaluse
lähedane tuntud vorm või pikem seemnesilpidega (bīja) vorm; pealkiri ütleb
selle ausalt välja. Kaks salvestust (Dakshinamurti, Vastu) on AI-häälega ja
kaardil ausalt nimetatud.

## Funktsioonid

- Päeva mantra (kuupäeva järgi vahelduv)
- „Mida ma praegu vajan?“ teemakaustad mantrate arvuga nupul: 💰 Raha ja küllus, ⚖️ Ebaõigluse kaitse, 🌿 Tervis ja paranemine, 🛡 Kaitse, 🕊 Rahu, 🔥 Julgus, 📚 Tarkus ja õppimine, ❤️ Armastus ja pere, 🏠 Kodu, 🌙 Uni ja õhtu, ☀ Hommik, 🌱 Uus algus, 🙏 Tänulikkus, 🕯 Lein ja lahkumine (kuuluvus tuletatakse kaardi väljadest märksõnade järgi script.js-is, andmefaile muutmata; üks mantra võib olla mitmes kaustas)
- Otsing (sõna, tähendus, eesmärk) ja rühmafiltrid; kaardid 60 kaupa,
  „Näita rohkem mantrasid“ nupp toob järgmised (kiire avanemine mobiilis)
- Kaardi avamine detailvaateks, seotud mantrate soovitused
- Lemmikud südamenupuga (localStorage), mantra kopeerimine, jagamislink `#mantra-nimi`
- Suur teksti režiim (localStorage)
- Loendur 9/27/108 eesmärgiga ja hingamisring
- Saateheli kaasa laulmiseks: WebAudio tanpura-burdoon (Sa–Pa–Sa), kelluke alguses/lõpus,
  aeglane rütmipulss, esita/peata ja helitugevus — ilma väliste failideta
- Seemnehäälte (bīja) sõnastik

## Kasvukava lainete kaupa

Sanskriti traditsioonides on mantrad tuhandeid ja ühtset lõplikku nimekirja pole.
Entsüklopeedia kasvab lainetena, kuni kõik tuntud mantrad on koos. Andmestruktuur:
uus mantra = uus objekt uues `data-N.js` failis samade väljadega (vt
„Failistruktuur ja avaldamine“ üleval); kontrollitud video lisatakse
viimasesse videofaili (`data-videos-3.js`) slug'i järgi.

1. **Jumalannad ja Dasha Mahavidya** — teises laines tehtud; edasi Gayatri
   jumalannana, Durga 9 kuju (Navadurga), Lakshmi 8 kuju (Ashta Lakshmi),
   iga Mahavidya pikemad seemnemantrad.
2. **Shiva** — Rudra Gayatri, Karpur Gauram ja Om Namo Bhagavate Rudraya
   lisatud; edasi Lingashtakam ja teised stotrad, Shiva 108 nime.
3. **Vishnu/Krishna/Rama** — Vishnu ja Krishna Gayatri ning Achyutam
   Keshavam lisatud; edasi Rama Gayatri, Madhurashtakam, Vishnu Sahasranama osadena.
4. **Ganesha ja Hanuman** — Ganesha ja Hanuman Gayatri lisatud; edasi
   Vakratunda Mahakaya täispalve, Hanuman Chalisa salmid, Bajrang Baan.
5. **Surya ja Navagraha** — Aditya Hridayam, Surya Gayatri, iga planeedi
   Gayatri ja pikemad planeedimantrad, nädalapäevade mantrad.
6. **Rahu- ja õnnistusmantrad** — kõik upanišadide shanti-mantrad,
   Swasti palved, toidupalved, hommiku- ja õhtupalved.
7. **Guru-mantrad** — Guru Stotram, Dakshinamurti mantra, Adi Shankara palved.
8. **Gayatri variandid eri jumalustele** — Durga, Lakshmi, Saraswati, Rudra,
   Vishnu, Krishna, Ganesha ja Hanuman lisatud; edasi Rama, Surya, Kubera jt.
9. **Pikemad stotrad** — Devi Mahatmya osad, Lalita Sahasranama osadena,
   Kanakadhara Stotram, Shiva Tandava Stotram, Mahishasura Mardini Stotram.
10. **Videote täitmine** — 8823/11161 mantral on manustatud mängija; ülejäänud
    2338 juurde otsida kontrollitud
    lauluga mängija (ID alati veebiotsinguga kontrollitud, mitte välja mõeldud).

## Pikaajaline siht: 1000+ mantrat

Kasutaja märkis, et mantrasid on kokku vist 1000 või rohkemgi — see ongi
entsüklopeedia pikaajaline siht. Kasv lainetena rühmade kaupa, iga mantra
juures sama põhjalik seletus, mõju, kasutus ja võimalusel laul koos muusikaga:

1. **Veda hümnid** — Rigveda, Yajurveda, Samaveda ja Atharvaveda palved
   (Agni, Indra, Varuna, Ushas, Rudra, Purusha Sukta, Nasadiya Sukta jt).
2. **Sahasranama tuhande nime laulud** — Vishnu, Lalita, Shiva, Durga,
   Lakshmi ja teiste tuhande nime laulud osadena, iga osa oma kaardina.
3. **Stotrad ja chalisad** — pikemad ülistuslaulud algussalmi ja täisteksti
   lingiga: Kanakadhara, Madhurashtakam, Aditya Hridayam, Bajrang Baan,
   Devi Mahatmya osad, Shiva/Durga/Lakshmi 108 nime.
4. **Jumaluste vormid ja avataarad** — Navadurga (Durga 9 kuju), Ashta Lakshmi
   (Lakshmi 8 kuju), Dashavatara ülejäänud (Buddha, Kalki), Shiva ja Vishnu
   vormid, jumalannade piirkondlikud kujud.
5. **Planeedi-, nädalapäeva- ja nakshatra-mantrad** — Navagraha Gayatrid ja
   pikemad planeedimantrad, iga nädalapäeva mantra, 27 nakshatra mantrad.
6. **Elusituatsioonide mantrad** — teekond, kodu ja Vastu, toit ja tänu,
   esivanemad (Pitru), lapsed ja õnnistus, uus algus, töö ja õppimine,
   hommiku- ja õhtupalved, pühade (Navaratri, Shivaratri, Janmashtami,
   Diwali) mantrad.
7. **Piirkondlikud traditsioonid** — Lõuna-India (Murugan, Ayyappa),
   Bengali (Kali, Durga Puja), Maharashtra (Vitthala, Ganesh), tiibeti
   kaudu tuntud sanskriti mantrad ja teised koolkonnad.

**Tehniline märkus skaleerumiseks:** andmed on alates 2077 mantrast jagatud
`data-1.js` … `data-260.js` ning `data-videos-1.js`,
`data-videos-2.js` ja `data-videos-3.js` failideks (igaüks alla
~750 KB), `script.js` sisaldab ainult loogikat; otsing/filtrid töötavad
kogu loendi peal ja kaardid näidatakse 60 kaupa „näita veel“ nupuga.

## Aus märkus

Mõju kirjeldused on antud traditsiooni ja lauljate kogemuse keeles, mitte lubadustena.
Laulud mängivad algallika mängijast; helifaile lehele ei kopeerita.
Burdoon on lehe enda saateheli oma häälega laulmise kõrvale.
