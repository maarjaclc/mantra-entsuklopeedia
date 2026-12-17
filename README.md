# Mantra entsüklopeedia

Staatiline veebileht (ilma buildita): `index.html`, `styles.css`, `script.js`.
Ava `index.html` brauseris või avalda kaust tervikuna (nt Vercel / GitHub Pages).

## Sisu

Esimeses versioonis on **57 mantrat**, igaühe juures:

- devanaagari kiri, transliteratsioon, hääldus silp-silbilt eesti kõla järgi
- sõna-sõnaline tähendus ja kogu tõlge
- põhjalik seletus, **mõju** (traditsiooni ja lauljate kogemuse keeles) ja **milleks kasutada**
- kuidas laulda/korrata (9/27/108, hingamine, hommik/õhtu), lugu ja päritolu
- muusika: kontrollitud lauluga videol on kaardil manustatud mängija
  (youtube-nocookie, iframe laetakse alles klikil, esitaja/pealkiri ja algallika link nähtavad);
  ülejäänutel on „Kuula laule muusikaga“ otsingulink ja `video` väli ootab täitmist
- allikalink (Wikipedia otsing mantra nimega)

Rühmad esimeses versioonis: jumalannad (Durga, Lakshmi, Saraswati, Kali, Tara,
Tripura Sundari, Chamunda, Devi, Shakti, Prithivi, Ganga), Shiva, Vishnu/Krishna/Rama,
Ganesha, Hanuman, Navagraha planeedimantrad (Surya, Chandra, Mangala, Budha, Guru,
Shukra, Shani, Rahu, Ketu), rahu- ja õnnistusmantrad (upanišadid), guru-mantrad,
elemendid (Agni, Vayu, Varuna), kaastunde mantrad (Mani, Tara, Amitabha, Südamesuutra),
Kartikeya, Dattatreya, Indra.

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

1. **Jumalannad ja Dasha Mahavidya** — Bhuvaneshvari, Bhairavi, Chinnamasta,
   Dhumavati, Bagalamukhi, Matangi, Kamala, Annapurna, Gayatri jumalannana,
   Durga 9 kuju (Navadurga), Lakshmi 8 kuju (Ashta Lakshmi).
2. **Shiva** — Rudra mantra, Shiva Gayatri, Om Namo Bhagavate Rudraya,
   Lingashtakam ja teised stotrad, Shiva 108 nime.
3. **Vishnu/Krishna/Rama** — Vishnu Gayatri, Krishna Gayatri, Rama Gayatri,
   Achyutam Keshavam, Madhurashtakam, Vishnu Sahasranama osadena.
4. **Ganesha ja Hanuman** — Ganesha Gayatri, Vakratunda Mahakaya täispalve,
   Hanuman Chalisa salmid, Bajrang Baan, Hanuman Gayatri.
5. **Surya ja Navagraha** — Aditya Hridayam, Surya Gayatri, iga planeedi
   Gayatri ja pikemad planeedimantrad, nädalapäevade mantrad.
6. **Rahu- ja õnnistusmantrad** — kõik upanišadide shanti-mantrad,
   Swasti palved, toidupalved, hommiku- ja õhtupalved.
7. **Guru-mantrad** — Guru Stotram, Dakshinamurti mantra, Adi Shankara palved.
8. **Gayatri variandid eri jumalustele** — iga jumaluse oma Gayatri.
9. **Pikemad stotrad** — Devi Mahatmya osad, Lalita Sahasranama osadena,
   Kanakadhara Stotram, Shiva Tandava Stotram, Mahishasura Mardini Stotram.
10. **Videote täitmine** — iga mantra juurde kontrollitud lauluga mängija
    (ID alati veebiotsinguga kontrollitud, mitte välja mõeldud).

## Aus märkus

Mõju kirjeldused on antud traditsiooni ja lauljate kogemuse keeles, mitte lubadustena.
Laulud mängivad algallika mängijast; helifaile lehele ei kopeerita.
Burdoon on lehe enda saateheli oma häälega laulmise kõrvale.
