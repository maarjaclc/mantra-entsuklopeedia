# Mantra entsüklopeedia

Staatiline veebileht (ilma buildita): `index.html`, `styles.css`, `script.js`.
Ava `index.html` brauseris või avalda kaust tervikuna (nt Vercel / GitHub Pages).

## Sisu

Teises laines on kokku **88 mantrat** (57 esimesest lainest + 31 uut), igaühe juures:

- devanaagari kiri, transliteratsioon, hääldus silp-silbilt eesti kõla järgi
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

Laulumängijad teise laine järel: **76 manustatud mängijat** ja **12 mantrat
kuulamislingiga**. Mängija ID-d on võetud ainult kontrollitud otsingutulemuste
URL-idest. Mõne planeedimantra salvestus on pikemas seemnesilpidega (bīja)
vormis, mis lõpeb sama jumaluse nimega; pealkiri ütleb selle ausalt välja.

## Funktsioonid

- Päeva mantra (kuupäeva järgi vahelduv)
- „Mida ma praegu vajan?“ valikud: kaitse, rahu, julgus, küllus, tarkus, hommik, õhtu
- Otsing (sõna, tähendus, eesmärk) ja rühmafiltrid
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
uus mantra = uus objekt `MANTRAS` massiivis `script.js` failis samade väljadega;
kontrollitud video lisatakse `VIDEOS` kaardile slug'i järgi.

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
10. **Videote täitmine** — 76/88 mantral on manustatud mängija; ülejäänud
    12 juurde otsida kontrollitud lauluga mängija (ID alati veebiotsinguga
    kontrollitud, mitte välja mõeldud).

## Aus märkus

Mõju kirjeldused on antud traditsiooni ja lauljate kogemuse keeles, mitte lubadustena.
Laulud mängivad algallika mängijast; helifaile lehele ei kopeerita.
Burdoon on lehe enda saateheli oma häälega laulmise kõrvale.
