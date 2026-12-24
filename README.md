# Mantra entsüklopeedia

Staatiline veebileht (ilma buildita): `index.html`, `jumalused.html`, `styles.css`,
`script.js` (ainult loogika) ning andmefailid `data-1.js` … `data-60.js`
(mantrad osadena) ja `data-videos.js` (kontrollitud videod).
Ava `index.html` brauseris või avalda kaust tervikuna (nt Vercel / GitHub Pages).

## Failistruktuur ja avaldamine

Andmed on jagatud väikesteks failideks (iga fail alla ~750 KB), sest üks
hiigelfail kasvas üle avaldamisvahendi mahupiiri (HTTP 413). `index.html`
laadib failid järjekorras `data-1.js` … `data-60.js`, `data-videos.js` ja
viimasena `script.js`, mis ühendab osad (`window.MANTRA_PARTS`,
`window.VIDEO_PARTS`) üheks kogumikuks. `jumalused.html` on eraldi leht
jumalatest ja jumalannadest, kellele mantrad on pühendatud.

Tulevased lained: iga uus laine lisab **uue** `data-N.js` faili (järgmine
number, alla ~750 KB; vajadusel mitu) ja lisab selle `index.html`
laadimisjärjekorda enne `data-videos.js` faili — olemasolevaid andmefaile
ei kasvatata. Uued videod lähevad `data-videos.js` faili; kui see kasvab
üle ~750 KB, jagatakse see `data-videos-1.js`, `data-videos-2.js` jne
osadeks. Avaldamisel saadetakse korraga ainult muudetud/uued failid
(mitte kogu kausta), et päring jääks mahupiirist allapoole; esimesel
jagatud struktuuri avaldamisel saadetakse andmefailid mitmes osas ja
`index.html` + `script.js` viimasena, et leht töötaks kogu ülemineku aja.

## Sisu

Saja neljateistkümnendas laines on kokku **3961 mantrat** — 1000+ siht on ületatud (57 esimesest + 31 teisest + 34 kolmandast + 40 neljandast + 32 viiendast + 37 kuuendast + 38 seitsmendast + 36 kaheksandast + 36 üheksandast + 33 kümnendast + 37 üheteistkümnendast + 36 kaheteistkümnendast + 36 kolmeteistkümnendast + 36 neljateistkümnendast + 39 viieteistkümnendast + 36 kuueteistkümnendast + 36 seitsmeteistkümnendast + 36 kaheksateistkümnendast + 36 üheksateistkümnendast + 38 kahekümnendast + 38 kahekümne esimesest + 33 kahekümne teisest + 37 kahekümne kolmandast + 39 kahekümne neljandast + 33 kahekümne viiendast + 32 kahekümne kuuendast + 34 kahekümne seitsmendast + 32 kahekümne kaheksandast + 32 kahekümne üheksandast + 32 kolmekümnendast + 33 kolmekümne esimesest + 34 kolmekümne teisest + 32 kolmekümne kolmandast + 32 kolmekümne neljandast + 32 kolmekümne viiendast + 32 kolmekümne kuuendast + 32 kolmekümne seitsmendast + 32 kolmekümne kaheksandast + 32 kolmekümne üheksandast + 32 neljakümnendast + 32 neljakümne esimesest + 32 neljakümne teisest + 32 neljakümne kolmandast + 32 neljakümne neljandast + 32 neljakümne viiendast + 32 neljakümne kuuendast + 32 neljakümne seitsmendast + 32 neljakümne kaheksandast + 32 neljakümne üheksandast + 32 viiekümnendast + 32 viiekümne esimesest + 32 viiekümne teisest + 32 viiekümne kolmandast + 32 viiekümne neljandast + 32 viiekümne viiendast + 32 viiekümne kuuendast + 32 viiekümne seitsmendast + 32 viiekümne kaheksandast + 32 viiekümne üheksandast + 32 kuuekümnendast + 32 kuuekümne esimesest + 32 kuuekümne teisest + 32 kuuekümne kolmandast + 32 kuuekümne neljandast + 32 kuuekümne viiendast + 32 kuuekümne kuuendast + 32 kuuekümne seitsmendast + 35 kuuekümne kaheksandast + 36 kuuekümne üheksandast + 36 seitsmekümnendast + 36 seitsmekümne esimesest + 36 seitsmekümne teisest + 36 seitsmekümne kolmandast + 36 seitsmekümne neljandast + 36 seitsmekümne viiendast + 36 seitsmekümne kuuendast + 36 seitsmekümne seitsmendast + 36 seitsmekümne kaheksandast + 36 seitsmekümne üheksandast + 36 kaheksakümnendast + 36 kaheksakümne esimesest + 36 kaheksakümne teisest + 36 kaheksakümne kolmandast + 36 kaheksakümne neljandast + 36 kaheksakümne viiendast + 36 kaheksakümne kuuendast + 36 kaheksakümne seitsmendast + 36 kaheksakümne kaheksandast + 36 kaheksakümne üheksandast + 36 üheksakümnendast + 36 üheksakümne esimesest + 36 üheksakümne teisest + 36 üheksakümne kolmandast + 36 üheksakümne neljandast + 36 üheksakümne viiendast + 36 üheksakümne kuuendast + 36 üheksakümne seitsmendast + 36 üheksakümne kaheksandast + 36 üheksakümne üheksandast + 36 sajandast + 36 saja esimesest + 36 saja teisest + 36 saja kolmandast + 36 saja neljandast + 36 saja viiendast + 37 saja kuuendast + 36 saja seitsmendast + 36 saja kaheksandast + 36 saja üheksandast + 36 saja kümnendast + 36 saja üheteistkümnendast + 36 saja kaheteistkümnendast + 36 saja kolmeteistkümnendast + 36 saja neljateistkümnendast lainest;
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

Sanskriti traditsioonides on mantrid tuhandeid ja ühtset lõplikku nimekirja pole.
Entsüklopeedia kasvab lainetena, kuni kõik tuntud mantrad on koos. Andmestruktuur:
uus mantra = uus objekt uues `data-N.js` failis samade väljadega (vt
„Failistruktuur ja avaldamine“ üleval); kontrollitud video lisatakse
`data-videos.js` faili slug'i järgi.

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
10. **Videote täitmine** — 3423/3961 mantral on manustatud mängija; ülejäänud
    538 juurde otsida kontrollitud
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
`data-1.js` … `data-60.js` ja `data-videos.js` failideks (igaüks alla
~750 KB), `script.js` sisaldab ainult loogikat; otsing/filtrid töötavad
kogu loendi peal ja kaardid näidatakse 60 kaupa „näita veel“ nupuga.

## Aus märkus

Mõju kirjeldused on antud traditsiooni ja lauljate kogemuse keeles, mitte lubadustena.
Laulud mängivad algallika mängijast; helifaile lehele ei kopeerita.
Burdoon on lehe enda saateheli oma häälega laulmise kõrvale.
