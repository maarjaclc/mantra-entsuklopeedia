"use strict";
/* Mantra entsüklopeedia andmed. Uue mantra lisamiseks lisa siia uus objekt samade väljadega. */
const MANTRAS = [
{t:"Om Dum Durgayei Namah",slug:"om-dum-durgayei-namah",g:"Jumalannad · Durga",cats:["Jumalannad","Kaitse"],needs:["kaitse","julgus","hommik"],featured:true,
dev:"ॐ दुं दुर्गायै नमः",tr:"Oṃ Duṃ Durgāyai Namaḥ",pr:"Om — Dum — Dur-gaa-jei — Na-mah",
words:"Om — alghääl, kõige allikas; Dum — Durga seemnehääl (bīja), kaitse ja jõu silp; Durgāyai — Durgale, raskelt läbitavale kaitsjale; Namaḥ — kummardan, annan end üle.",
trans:"„Ma kummardan Durga ees.“",
expl:"Durga on jumalanna, kes traditsioonis ratsutab lõvil või tiigril ja kannab paljusid relvi — igaüks neist on antud talle eri jumalalt, et ta võidaks deemon Mahishasura, keda ükski jumal üksi ei suutnud võita. Seemnehääl Dum koondab kogu Durga jõu ühte silpi, nii et mantra on lühike, aga tihe nagu seeme.",
effect:"Traditsiooni järgi annab see mantra kaitset, julgust ja sisemist jõudu ning hajutab hirmu ja takistusi. Lauljad kirjeldavad tunnet, nagu seisaks selja taga tugev ema, kes ei lase kukkuda.",
use:"Kaitseks, julguseks enne rasket päeva või otsust, takistuste ületamiseks ja koos hingamisharjutustega.",
how:"Laula hommikul või enne väljumist 9, 27 või 108 korda. Dum häälda rinnast, lühidalt ja kindlalt; hinga mantra vahel rahulikult sisse.",
story:"Durga lugu on kirjas Devi Mahatmyas, kus jumalanna sünnib kõigi jumalate ühendatud vihast ja valgusest ning võidab pühvli-deemon Mahishasura. Seepärast peetakse teda kaitsjaks, kes tuleb appi siis, kui oma jõust enam ei piisa."},
{t:"Om — alghääl",slug:"om",g:"Alghääl · kõik",cats:["Rahu","Hommik"],needs:["rahu","hommik","õhtu"],
dev:"ॐ",tr:"Oṃ",pr:"Om (a-u-m ühe pika hingetõmbega, lõpus huuled sulguvad ja heli sumbub)",
words:"A — algus ja ärkvelolek; U — kulgemine ja uneseisund; M — vaikus ja sügav uni; silbi järel kõlab vaikus ise.",
trans:"Om ei tõlgita sõnaks — see on heli, millest traditsiooni järgi kõik teised helid ja maailm alguse saavad.",
expl:"Om on pranava, alghääl, millega algab enamik mantrasid. Mandukya upanišad seletab selle kolme osa kolme teadvuse seisundina ja neljandana vaikust pärast heli. Lauldes liigub heli kõhust rinda ja pähe ning lõpeb vaikusesse.",
effect:"Traditsiooni järgi rahustab ja koondab Om meele ühte punkti, nagu kelluke, mille järelkõla täidab ruumi. Lauljad ütlevad, et pärast mitut Om-i on hingamine ühtlasem ja mõtted vaiksemad.",
use:"Iga laulmise alguseks ja lõpuks, meele koondamiseks, hommikul ärgates ja õhtul enne und.",
how:"Laula 3, 9 või 21 korda aeglaselt, iga Om ühe väljahingamisega. Kuula lõpus vaikust sama kaua kui heli kestis.",
story:"Om on veedade ja upanišadide keskne silp, mida peetakse kogu olemise seemneks. Seepärast seisab see peaaegu iga mantra alguses nagu uks, millest laulja sisse astub."},
{t:"Gayatri mantra",slug:"gayatri-mantra",g:"Päike · Savitar",cats:["Hommik","Tarkus"],needs:["tarkus","hommik","rahu"],
dev:"ॐ भूर्भुवः स्वः । तत्सवितुर्वरेण्यं भर्गो देवस्य धीमहि । धियो यो नः प्रचोदयात् ॥",tr:"Oṃ bhūr bhuvaḥ svaḥ, tat savitur vareṇyaṃ bhargo devasya dhīmahi, dhiyo yo naḥ pracodayāt",pr:"Om bhuur bhu-vah svah — tat sa-vi-tur va-reen-jam — bhar-go dee-vas-ja dhii-ma-hi — dhi-jo joo nah pra-tšoo-da-jaat",
words:"Bhūḥ, Bhuvaḥ, Svaḥ — maa, vaheilm ja taevas; Savituḥ — päikesejumal Savitari; vareṇyaṃ — ihaldusväärne; bhargaḥ — särav valgus; dhīmahi — me mõtiskleme; dhiyaḥ — mõtted ja arusaamine; pracodayāt — ergutagu, juhtigu.",
trans:"„Me mõtiskleme päikesejumala särava valguse üle — juhtigu see meie mõtteid ja arusaamist.“",
expl:"Gayatri on üks vanimaid ja austatumaid veeda mantraid, pärit Rigvedast. See ei palu asju, vaid valgust mõistusele: et näeksime selgelt, mis on õige. Kolm maailma (maa, vaheilm, taevas) kutsutakse mantra alguses tunnistajaks.",
effect:"Traditsiooni järgi selgitab Gayatri mõistust, annab hommikule selge suuna ja kaitseb lauljat päeva jooksul. Lauljad kirjeldavad värsket, valgusküllast tunnet nagu päikesetõusu ajal.",
use:"Hommikul päikesetõusu ajal, õppimise ja töö alguses, selguse ja tarkuse jaoks.",
how:"Laula hommikul näoga valguse poole 9, 27 või 108 korda. Pikk mantra — hinga iga rea vahel rahulikult sisse.",
story:"Mantra on nimetatud Gayatri värsimõõdu järgi ja selle jumalanna on Gayatri, veedade ema. Traditsioon ütleb, et tark Vishvamitra sai selle mantra ilmutusena."},
{t:"Mahamrityunjaya mantra",slug:"mahamrityunjaya",g:"Shiva",cats:["Shiva","Kaitse","Rahu"],needs:["kaitse","rahu","õhtu"],
dev:"ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम् । उर्वारुकमिव बन्धनान्मृत्योर्मुक्षीय मामृतात् ॥",tr:"Oṃ tryambakaṃ yajāmahe sugandhiṃ puṣṭivardhanam, urvārukam iva bandhanān mṛtyor mukṣīya māmṛtāt",pr:"Om tri-am-ba-kam ja-džaa-ma-he — su-gan-dhim puš-ti-var-dha-nam — ur-vaa-ru-kam i-va ban-dha-naan — mrit-joor muk-šii-ja maa-mri-taat",
words:"Tryambakaṃ — kolmesilmalist (Shivat); yajāmahe — me austame; sugandhiṃ — lõhnavat; puṣṭivardhanam — kasvu ja täiust andvat; urvārukam iva — nagu küps kurk varre küljest; bandhanāt — köidikust; mṛtyoḥ — surmast; mukṣīya — vabastagu mind; amṛtāt — surematusest mitte (ära lahuta mind sellest).",
trans:"„Austame kolmesilmalist Shivat, lõhnavat ja kasvu andvat. Nagu küps vili vabaneb varre küljest, vabasta mind surma köidikust, aga ära lahuta mind surematusest.“",
expl:"See Rigveda mantra pöördub Shiva poole kui elu ja vabanemise andja poole. Kurgu kujund on õrn: küps vili ei rebitud, vaid vabaneb ise, kui aeg on täis. Traditsioon loeb seda mantraks, mis vabastab hirmust ja hoiab lauljat elu allika küljes.",
effect:"Traditsiooni järgi annab mantra rahu, kaitset ja vabanemist hirmust ning raskest meeleseisundist. Lauljad kirjeldavad sügavat rahunemist, nagu keegi hoiaks käest kinni.",
use:"Rahul ja kaitseks raskel ajal, õhtul enne und, lähedase eest palvetades, hirmu hajutamiseks.",
how:"Laula aeglaselt ja pehmelt 9, 27 või 108 korda, eelistatult õhtul. Ära kiirusta — iga rida ühe hingetõmbega.",
story:"Lugu räägib noorest Markandeyast, kellele oli määratud lühike elu; Shiva austamise läbi sai ta pika ea ja temast sai tark, kelle nime kannab Markandeya purana."},
{t:"Om Namah Shivaya",slug:"om-namah-shivaya",g:"Shiva",cats:["Shiva","Rahu"],needs:["rahu","õhtu","kaitse"],
dev:"ॐ नमः शिवाय",tr:"Oṃ Namaḥ Śivāya",pr:"Om Na-mah Ši-vaa-ja",
words:"Om — alghääl; Namaḥ — kummardan; Śivāya — Shivale, heatahtlikule. Viis silpi Na-Ma-Ši-Vaa-Ja seostatakse traditsioonis viie elemendiga: maa, vesi, tuli, õhk, ruum.",
trans:"„Ma kummardan Shiva ees.“",
expl:"See on Shiva panchakshara ehk viiesilbiline mantra, üks tuntumaid üldse. Shiva on hävitaja ja uuendaja: ta lahustab vana, et uus saaks sündida. Mantra on lihtne ja seda lauldakse nii templis, mägedes kui ka kodus.",
effect:"Traditsiooni järgi rahustab mantra meele, lahustab raskeid tundeid ja annab sisemist ruumi. Lauljad ütlevad, et kordamine muutub tasapisi vaikseks vooluks, milles mõtted ise vaibuvad.",
use:"Rahuks, meele puhastamiseks, õhtul, meditatsiooni ja hingamise kõrvale.",
how:"Laula 27 või 108 korda ühtlases rütmis, valjult või sosinal. Võib laulda ka terve päeva jooksul vaikselt südames.",
story:"Lõuna-India pühakud laulsid seda mantrat kogu elu; traditsioon ütleb, et viis silpi sisaldavad kogu maailma ehituse ja Shiva armu korraga."},
{t:"Om Namo Narayanaya",slug:"om-namo-narayanaya",g:"Vishnu",cats:["Vishnu/Krishna","Rahu","Kaitse"],needs:["rahu","kaitse","õhtu"],
dev:"ॐ नमो नारायणाय",tr:"Oṃ Namo Nārāyaṇāya",pr:"Om Na-moo Naa-raa-ja-naa-ja",
words:"Om — alghääl; Namo — kummardan; Nārāyaṇāya — Narayanale, Vishnu nimele, kes puhkab algvetel (nāra — vesi, ayana — puhkepaik).",
trans:"„Ma kummardan Narayana ees.“",
expl:"Narayana on Vishnu kui maailma hoidja ja säilitaja, kes puhkab piimamerel madu Ananta peal. Kaheksasilbiline mantra (ashtakshara) on Vaishnava traditsiooni keskne mantra.",
effect:"Traditsiooni järgi annab mantra kaitset, rahu ja tunde, et lauljat hoitakse ja kantakse. Lauljad kirjeldavad sooja, turvalist rahunemist.",
use:"Kaitseks, rahuks, õhtul, raskel ajal toe otsimiseks.",
how:"Laula 27 või 108 korda pehmelt ja ühtlaselt, hingamine mantra rütmis.",
story:"Traditsioon seob mantra tark Narada ja Prahlada looga — noore pühendunuga, keda Vishnu kaitse hoidis ka siis, kui kõik tema vastu olid."},
{t:"Hare Krishna maha-mantra",slug:"hare-krishna",g:"Krishna ja Rama",cats:["Vishnu/Krishna"],needs:["rahu","julgus","hommik"],
dev:"हरे कृष्ण हरे कृष्ण कृष्ण कृष्ण हरे हरे । हरे राम हरे राम राम राम हरे हरे ॥",tr:"Hare Kṛṣṇa Hare Kṛṣṇa Kṛṣṇa Kṛṣṇa Hare Hare, Hare Rāma Hare Rāma Rāma Rāma Hare Hare",pr:"Ha-re Kriš-na Ha-re Kriš-na Kriš-na Kriš-na Ha-re Ha-re — Ha-re Raa-ma Ha-re Raa-ma Raa-ma Raa-ma Ha-re Ha-re",
words:"Hare — jumaliku energia, Radha poole pöördumine; Kṛṣṇa — „tume, kõiki tõmbav“; Rāma — „rõõmu andev“. Kolme sõna kordus ongi kogu mantra.",
trans:"Sõna-sõnalt: „Oo Hare, oo Krishna, oo Rama“ — palve, et jumalik armastus laulja südame täidaks.",
expl:"Maha-mantra ehk suur mantra koosneb kuuteistkümnest sõnast ja seda lauldakse kirtanis, sageli koos muusika, plaksutamise ja tantsuga. Seda peetakse Kali-ajastu mantraks, mis on kõigile kättesaadav.",
effect:"Traditsiooni järgi äratab mantra rõõmu, armastust ja kergust ning puhastab südant. Lauljad kirjeldavad sageli naeratust ja soojust, mis tekib juba mõne korduse järel.",
use:"Rõõmuks, südame avamiseks, koos laulmiseks, hommikul päeva alustamiseks.",
how:"Laula meloodiaga, kasvavas tempos, 9 korda või kauem. Sobib väga hästi koos teistega laulda.",
story:"Mantra sai laialt tuntuks 16. sajandil Chaitanya Mahaprabhu kaudu, kes laulis seda tänavatel koos kõigiga, kes kaasa tulid."},
{t:"Om Gam Ganapataye Namaha",slug:"om-gam-ganapataye-namaha",g:"Ganesha",cats:["Kaitse","Tarkus"],needs:["kaitse","julgus","hommik"],
dev:"ॐ गं गणपतये नमः",tr:"Oṃ Gaṃ Gaṇapataye Namaḥ",pr:"Om Gam Ga-na-pa-ta-je Na-ma-ha",
words:"Om — alghääl; Gaṃ — Ganesha seemnehääl; Gaṇapataye — Ganapatile, rühmade isandale; Namaḥ — kummardan.",
trans:"„Ma kummardan Ganesha ees.“",
expl:"Ganesha, elevandipeaga jumal, on takistuste eemaldaja ja uute alguste kaitsja. Seepärast alustatakse Indias ettevõtmisi, reise ja õppimist tema mantra või nimega.",
effect:"Traditsiooni järgi avab mantra tee, hajutab takistused ja annab algusele hea hoo. Lauljad kirjeldavad kergust ja kindlustunnet enne uut sammu.",
use:"Uue alguse, reisi, töö, eksami ja iga ettevõtmise eel; takistuste hajutamiseks.",
how:"Laula hommikul või ettevõtmise eel 9, 21 või 108 korda rõõmsa, kindla häälega.",
story:"Lugu räägib, et Ganesha sai elevandipea ja õnnistuse olla alati esimesena austatud — seepärast algab iga palve temast."},
{t:"Om Shreem Mahalakshmiyei Namaha",slug:"om-shreem-mahalakshmiyei-namaha",g:"Jumalannad · Lakshmi",cats:["Jumalannad","Küllus"],needs:["küllus","õhtu"],
dev:"ॐ श्रीं महालक्ष्म्यै नमः",tr:"Oṃ Śrīṃ Mahālakṣmyai Namaḥ",pr:"Om Šriim Ma-haa-lakš-mjei Na-ma-ha",
words:"Om — alghääl; Śrīṃ — Lakshmi seemnehääl, külluse ja ilu silp; Mahālakṣmyai — suurele Lakshmile; Namaḥ — kummardan.",
trans:"„Ma kummardan suure Lakshmi ees.“",
expl:"Lakshmi on külluse, ilu, õnne ja heaolu jumalanna, Vishnu kaaslane. Küllus tähendab siin laiemalt: kodu soojust, piisavust, tänulikkust ja ilu, mitte ainult raha.",
effect:"Traditsiooni järgi kutsub mantra ellu küllust, tänulikkust ja pehmet õnnetunnet. Lauljad kirjeldavad soojust ja rahulolu sellega, mis juba on.",
use:"Külluse ja tänulikkuse jaoks, kodu õnnistamiseks, õhtul, reedel (Lakshmi päeval).",
how:"Laula õhtul küünlavalgel 27 või 108 korda pehmelt; mõtle samal ajal tänuga sellele, mis sul juba on.",
story:"Lakshmi tõusis piimamere segamisest koos teiste aaretega ja valis Vishnu — seepärast käivad küllus ja maailma hoidmine käsikäes."}
,
{t:"Om Aim Saraswatyai Namaha",slug:"om-aim-saraswatyai-namaha",g:"Jumalannad · Saraswati",cats:["Jumalannad","Tarkus"],needs:["tarkus","hommik"],
dev:"ॐ ऐं सरस्वत्यै नमः",tr:"Oṃ Aiṃ Sarasvatyai Namaḥ",pr:"Om Aim Sa-ras-va-tjai Na-ma-ha",
words:"Om — alghääl; Aiṃ — Saraswati seemnehääl, õppimise ja kõne silp; Sarasvatyai — Saraswatile; Namaḥ — kummardan.",
trans:"„Ma kummardan Saraswati ees.“",
expl:"Saraswati on tarkuse, õppimise, kõne, muusika ja kunsti jumalanna, kes istub valgel luigel ja mängib veenat. Tema nimi on seotud ka muistse jõega — tarkus voolab nagu vesi.",
effect:"Traditsiooni järgi selgitab mantra mõtet, aitab õppimisel keskenduda ja avab kõne ning loovuse. Lauljad kirjeldavad selget, kerget pead.",
use:"Õppimise, kirjutamise, laulmise ja esinemise eel; tarkuse ja selge kõne jaoks.",
how:"Laula hommikul või õppimise eel 27 või 108 korda; Aim häälda pehmelt ja pikalt.",
story:"Traditsioon ütleb, et Saraswati andis inimestele kõne ja kirja — seepärast pannakse õpikud tema pidupäeval tema ette õnnistuseks."},
{t:"Om Kreem Kalikayai Namaha",slug:"om-kreem-kalikayai-namaha",g:"Jumalannad · Kali",cats:["Jumalannad","Kaitse"],needs:["kaitse","julgus","õhtu"],
dev:"ॐ क्रीं कालिकायै नमः",tr:"Oṃ Krīṃ Kālikāyai Namaḥ",pr:"Om Kriim Kaa-li-kaa-jai Na-ma-ha",
words:"Om — alghääl; Krīṃ — Kali seemnehääl, muundumise silp; Kālikāyai — Kalile, aja ja öö jumalannale; Namaḥ — kummardan.",
trans:"„Ma kummardan Kali ees.“",
expl:"Kali on Durga äge kuju, kes lõikab läbi hirmu, vale ja vanad köidikud. Tema tumedus ei ole kurjus, vaid öö, milles vana lahustub ja uus sünnib. Kreem on üks võimsamaid seemnehääli.",
effect:"Traditsiooni järgi annab mantra julgust, vabastab hirmust ja aitab lahti lasta sellest, mis enam ei teeni. Lauljad kirjeldavad tugevat, puhastavat jõudu.",
use:"Julguseks, hirmust vabanemiseks, vana lõpetamiseks ja uue alguse eel.",
how:"Laula õhtul või siis, kui vajad jõudu, 27 või 108 korda kindla häälega. Lõpeta alati rahuliku Om-iga.",
story:"Kui deemonid said võitu, sündis Durga laubast Kali, kes võitis ka need, keda teised ei suutnud — ja rahunes alles Shiva nähes."},
{t:"Om Hanumate Namaha",slug:"om-hanumate-namaha",g:"Hanuman",cats:["Kaitse"],needs:["julgus","kaitse","hommik"],
dev:"ॐ हनुमते नमः",tr:"Oṃ Hanumate Namaḥ",pr:"Om Ha-nu-ma-te Na-ma-ha",
words:"Om — alghääl; Hanumate — Hanumanile, tuulepojale; Namaḥ — kummardan.",
trans:"„Ma kummardan Hanumani ees.“",
expl:"Hanuman on ahvjumal, Rama ustav teener, jõu, julguse ja pühendumuse kehastus. Ta hüppas üle ookeani Lanka saarele ja tõi mäe koos taimedega kohale, kui vaja oli.",
effect:"Traditsiooni järgi annab mantra jõudu, julgust ja vastupidavust ning hajutab hirmu. Lauljad kirjeldavad energiat ja tegutsemistahet.",
use:"Julguseks, jõu jaoks, raske töö eel, hommikul päeva alustamiseks.",
how:"Laula hommikul või teisipäeval (Hanumani päeval) 27 või 108 korda energiliselt.",
story:"Hanuman unustas lapsena oma jõu needuse tõttu ja meenutas selle alles siis, kui Rama teda vajas — lugu sellest, et jõud ärkab teenimise läbi."},
{t:"Om Namo Bhagavate Vasudevaya",slug:"om-namo-bhagavate-vasudevaya",g:"Vishnu · Krishna",cats:["Vishnu/Krishna","Rahu"],needs:["rahu","õhtu"],
dev:"ॐ नमो भगवते वासुदेवाय",tr:"Oṃ Namo Bhagavate Vāsudevāya",pr:"Om Na-moo Bha-ga-va-te Vaa-su-dee-vaa-ja",
words:"Om — alghääl; Namo — kummardan; Bhagavate — õndsale, jumalikule; Vāsudevāya — Vasudevale, Krishnale, kes elab kõigis olendites.",
trans:"„Ma kummardan õndsa Vasudeva ees.“",
expl:"Kaheteistkümnesilbiline mantra (dvadashakshara) on Bhagavata purana keskne mantra. Vasudeva tähendab nii Krishnat kui ka seda, kes elab igas südames.",
effect:"Traditsiooni järgi täidab mantra südame rahu ja pühendumusega ning vabastab meele rasketest köidikutest. Lauljad kirjeldavad pehmet, kandvat rahu.",
use:"Rahuks, südame avamiseks, õhtul, pühendumuse harjutamiseks.",
how:"Laula 27 või 108 korda aeglaselt ja südamest, hingamine mantra rütmis.",
story:"Traditsioon seob mantra laps Dhruvaga, kes laulis seda metsas ja sai Vishnu õnnistuse — tema nime kannab Põhjanael."},
{t:"Asato Ma Sadgamaya",slug:"asato-ma-sadgamaya",g:"Rahumantrad · upanišadid",cats:["Rahu","Tarkus"],needs:["rahu","tarkus","hommik"],
dev:"ॐ असतो मा सद्गमय । तमसो मा ज्योतिर्गमय । मृत्योर्मामृतं गमय ॥",tr:"Oṃ asato mā sad gamaya, tamaso mā jyotir gamaya, mṛtyor mā amṛtaṃ gamaya",pr:"Om a-sa-too maa sad ga-ma-ja — ta-ma-soo maa džjoo-tir ga-ma-ja — mrit-joor maa am-ri-tam ga-ma-ja",
words:"Asataḥ — ebatõest, olematust; mā — mind; sat — tõde, olemine; gamaya — vii; tamasaḥ — pimedusest; jyotiḥ — valgusesse; mṛtyoḥ — surmast; amṛtam — surematusesse.",
trans:"„Vii mind ebatõest tõesse, pimedusest valgusesse, surmast surematusesse.“",
expl:"See Brihadaranyaka upanišadi palve on üks kauneimaid sanskriti palveid. Kolm rida on kolm sammu: tõde, valgus ja elu. Seda lauldakse sageli koosolekute, õppimise ja päeva alguses.",
effect:"Traditsiooni järgi selgitab palve meele ja annab suuna — lauljad kirjeldavad vaikset kindlust, et tee läheb valguse poole.",
use:"Hommikul, õppimise ja otsuse eel, selguse ja tõe otsimiseks.",
how:"Laula 3 või 9 korda aeglaselt, iga rida ühe hingetõmbega, lõpus Om Shanti.",
story:"Upanišadid on veedade filosoofiline osa; see palve on tuhandeid aastaid olnud õpilaste ja otsijate teejuht."},
{t:"Lokah Samastah Sukhino Bhavantu",slug:"lokah-samastah",g:"Rahumantrad · õnnistus",cats:["Rahu"],needs:["rahu","õhtu"],
dev:"लोकाः समस्ताः सुखिनो भवन्तु",tr:"Lokāḥ samastāḥ sukhino bhavantu",pr:"Loo-kaah sa-mas-taah suk-hi-noo bha-van-tu",
words:"Lokāḥ — maailmad, kõik olendid; samastāḥ — kõik koos; sukhinaḥ — õnnelikud, rahus; bhavantu — saagu, olgu.",
trans:"„Olgu kõik olendid kõikides maailmades õnnelikud ja rahus.“",
expl:"See õnnistuspalve ei palu midagi lauljale endale, vaid kõigile olenditele. Seda lauldakse joogatundide ja palvete lõpus, et saata hea soov maailma.",
effect:"Traditsiooni järgi avab mantra südame kaastundele ja pehmendab meele. Lauljad kirjeldavad soojust ja ühendust kõigega.",
use:"Palve lõpetamiseks, kaastunde jaoks, õhtul, teistele head soovides.",
how:"Laula 3, 9 või 27 korda pehmelt, käed südame ees, mõeldes kõigile olenditele.",
story:"Palve juured on vanades õnnistustes, kus tark soovis rahu mitte ainult endale, vaid kogu maailmale — see ongi mantra süda."},
{t:"Om Shanti Shanti Shanti",slug:"om-shanti",g:"Rahumantrad",cats:["Rahu"],needs:["rahu","õhtu"],
dev:"ॐ शान्तिः शान्तिः शान्तिः",tr:"Oṃ śāntiḥ śāntiḥ śāntiḥ",pr:"Om Šaan-ti Šaan-ti Šaan-ti",
words:"Om — alghääl; śāntiḥ — rahu. Kolm korda: rahu kehale, rahu meelele ja rahu vaimule; ka rahu kolmes maailmas.",
trans:"„Om, rahu, rahu, rahu.“",
expl:"Shanti on rahu, mis ei ole tühjus, vaid vaikne täius. Kolmekordne kordus rahustab traditsiooni järgi kolm rahutuse allikat: enda keha-meele, teised olendid ja loodusjõud.",
effect:"Traditsiooni järgi lõpetab mantra iga laulmise rahuga ja jätab meele vaikseks. Lauljad kirjeldavad pehmet maandumist pärast palvet.",
use:"Iga mantra laulmise lõpetamiseks, õhtul enne und, rahutuse hajutamiseks.",
how:"Laula 3 korda järjest vaiksemaks jäädes, viimane Shanti peaaegu sosinal.",
story:"Upanišadide palved lõpevad peaaegu alati kolmekordse Shantiga — nii on tehtud tuhandeid aastaid."},
{t:"Om Mani Padme Hum",slug:"om-mani-padme-hum",g:"Kaastunne · Avalokiteshvara",cats:["Rahu"],needs:["rahu","õhtu"],
dev:"ॐ मणिपद्मे हूँ",tr:"Oṃ maṇi padme hūṃ",pr:"Om Ma-ni Pad-me Hum",
words:"Om — alghääl; maṇi — kalliskivi; padme — lootoses; hūṃ — südame seemnehääl, ühtsuse silp.",
trans:"„Kalliskivi lootoses“ — kaastunde kalliskivi õitseb südame lootoses.",
expl:"See mantra on tuntud tiibeti budismi kaudu, kuid tema juured ja sõnad on sanskriti keeles. See on kaastunde bodhisattva Avalokiteshvara mantra, mida kantakse kividele raiutuna ja palveveskitele kirjutatuna kogu Himaalajas.",
effect:"Traditsiooni järgi avab mantra südame kaastundele ja rahule. Lauljad kirjeldavad pehmust ja soojust rinnus.",
use:"Kaastunde ja rahu jaoks, õhtul, teistele head soovides, jalutades.",
how:"Laula 27 või 108 korda ühtlases rütmis; sobib ka kõndimise sammudega.",
story:"Tiibetis keerutatakse palveveskeid, mille sisse on mantra miljoneid kordi kirjutatud — iga keerutus saadab õnnistuse maailma."},
{t:"So Ham",slug:"so-ham",g:"Hingamismantra",cats:["Rahu","Hommik"],needs:["rahu","hommik","õhtu"],
dev:"सोऽहम्",tr:"So'ham",pr:"Soo — Ham (sissehingates Soo, välja hingates Ham)",
words:"Saḥ — tema, see (jumalik); aham — mina. Kokku: „Tema olen mina“ ehk „Mina olen see“.",
trans:"„Mina olen see.“",
expl:"So Ham on hingamise enda mantra: traditsioon ütleb, et iga sissehingamine kõlab So ja väljahingamine Ham, nii et inimene laulab seda kogu elu, teadmata. See seob laulja hingamise ja olemise ühtsuse tundega.",
effect:"Traditsiooni järgi rahustab mantra hingamise ja meele ning annab tunde ühendusest kõige elavaga. Lauljad kirjeldavad vaikset, loomulikku rahu.",
use:"Hingamisharjutuste kõrvale, rahuks, hommikul ja õhtul, meditatsiooni alguseks.",
how:"Istu rahulikult: sisse hingates mõtle So, välja hingates Ham. Alusta 27 hingetõmbest, häält ei ole vaja.",
story:"Hamsa, luik, on hinge sümbol; So Ham ja Ham Sa on sama mantra kaks suunda — hingamine ise on palve."},
{t:"Om Tare Tuttare Ture Svaha",slug:"om-tare-tuttare-ture-svaha",g:"Jumalannad · Tara",cats:["Jumalannad","Kaitse"],needs:["kaitse","julgus","õhtu"],
dev:"ॐ तारे तुत्तारे तुरे स्वाहा",tr:"Oṃ tāre tuttāre ture svāhā",pr:"Om Taa-re Tut-taa-re Tu-re Svaa-haa",
words:"Om — alghääl; Tāre — Tarale, päästjale; Tuttāre — kes vabastab hirmudest; Ture — kes toob kiire abi; Svāhā — olgu nii, annan üle tulele.",
trans:"„Kummardan Tarat, kes päästab, vabastab hirmust ja aitab kiiresti — olgu nii.“",
expl:"Tara on kaastunde ja päästmise jumalanna, tuntud tiibeti budismi kaudu, kuid mantra sõnad on sanskriti keeles ja Tara austamine ulatub ka hindu traditsiooni Mahavidyade hulka. Roheline Tara on valmis kohe appi astuma — üks jalg juba maas.",
effect:"Traditsiooni järgi annab mantra kaitset, julgust ja kiiret lohutust hirmu korral. Lauljad kirjeldavad emalikku, rahustavat kohalolu.",
use:"Kaitseks, hirmu hajutamiseks, õhtul, abi palumiseks raskel hetkel.",
how:"Laula 27 või 108 korda pehmelt ja usaldavalt, nagu kutsuksid ema.",
story:"Lugu ütleb, et Tara sündis kaastunde bodhisattva pisaratest, et aidata kõiki olendeid — seepärast tuleb ta kiiresti."}
,
{t:"Om Aim Hreem Kleem Chamundayei Vichche",slug:"navarna-mantra",g:"Jumalannad · Chamunda / Durga",cats:["Jumalannad","Kaitse"],needs:["kaitse","julgus"],
dev:"ॐ ऐं ह्रीं क्लीं चामुण्डायै विच्चे",tr:"Oṃ aiṃ hrīṃ klīṃ cāmuṇḍāyai vicce",pr:"Om Aim Hriim Kliim Tšaa-mun-daa-jei Vit-tše",
words:"Aiṃ — Saraswati ja õppimise seemnehääl; Hrīṃ — Lakshmi ja südame seemnehääl; Klīṃ — Kali ja muundumise seemnehääl; Cāmuṇḍāyai — Chamundale, Durga ägedale kujule; Vicce — kaitse kilp, „lõika läbi“.",
trans:"„Kummardan Chamundat kolme seemnehääle jõuga — kaitse mind.“",
expl:"Navarna ehk üheksasilbiline mantra on Devi austamise keskne mantra, mida loetakse Navaratri üheksal ööl koos Devi Mahatmyaga. Kolm seemnehäält kannavad kolme jumalannat: tarkust, küllust ja jõudu korraga.",
effect:"Traditsiooni järgi annab mantra tugeva kaitse, julguse ja sisemise jõu. Lauljad kirjeldavad kindlat, kilbiga kaitstud tunnet.",
use:"Kaitseks, julguseks, Navaratri ajal, raskete takistuste ületamiseks.",
how:"Laula 27 või 108 korda kindla häälega; seemnehääled häälda selgelt ja pikalt.",
story:"Chamunda sai nime deemonite Chanda ja Munda võitmise järgi — Durga kuju, kes ei jäta ühtegi takistust alles."},
{t:"Ya Devi Sarva Bhuteshu",slug:"ya-devi-sarva-bhuteshu",g:"Jumalannad · Devi",cats:["Jumalannad","Rahu"],needs:["rahu","õhtu","kaitse"],
dev:"या देवी सर्वभूतेषु शक्तिरूपेण संस्थिता । नमस्तस्यै नमस्तस्यै नमस्तस्यै नमो नमः ॥",tr:"Yā devī sarva-bhūteṣu śakti-rūpeṇa saṃsthitā, namas tasyai namas tasyai namas tasyai namo namaḥ",pr:"Jaa dee-vii sar-va bhuu-te-šu — šak-ti ruu-pe-na sam-sthi-taa — na-mas tas-jai na-mas tas-jai — na-mas tas-jai na-moo na-mah",
words:"Yā devī — jumalanna, kes; sarva-bhūteṣu — kõigis olendites; śakti-rūpeṇa — jõu kujul; saṃsthitā — asub, elab; namas tasyai — kummardus talle.",
trans:"„Jumalannale, kes elab kõigis olendites jõuna — kummardus talle, kummardus talle, kummardus talle.“",
expl:"See Devi Mahatmya värss kordub paljudes kujudes: jumalanna elab kõigis emana, jõuna, rahuna, unena, näljanan, valgusena. Iga kord vahetub ainult üks sõna ja kummardus kordub.",
effect:"Traditsiooni järgi avab mantra silmad nägema jumalikku igas olendis ja igas seisundis. Lauljad kirjeldavad aukartust ja pehmust.",
use:"Õhtul, tänulikkuseks, jumalanna austamiseks, rahu jaoks.",
how:"Laula 3 või 9 korda aeglaselt; soovi korral vaheta sõna śakti teiste vastu: mātṛ (ema), śānti (rahu), jyoti (valgus).",
story:"Devi Mahatmya on Markandeya purana osa, mida loetakse Navaratri ajal igal aastal — jumalanna lugu elab selle laulmises edasi."},
{t:"Om Aim Kleem Sauh",slug:"om-aim-kleem-sauh",g:"Jumalannad · Tripura Sundari",cats:["Jumalannad","Tarkus","Küllus"],needs:["tarkus","küllus","rahu"],
dev:"ॐ ऐं क्लीं सौः",tr:"Oṃ aiṃ klīṃ sauḥ",pr:"Om Aim Kliim Sauh",
words:"Aiṃ — tarkuse seemnehääl; Klīṃ — armastuse ja tõmbe seemnehääl; Sauḥ — südame ja vabanemise seemnehääl.",
trans:"Kolm seemnehäält Tripura Sundarile, kolme maailma kaunitarile — sõnadesse tõlkimatu, helina kantav.",
expl:"Tripura Sundari on Mahavidyade hulgas ilu, armastuse ja tarkuse jumalanna, keda peetakse Devi kõrgeimaks kujuks. Tema mantra on puhas seemnehäälte jada — iga silp on värav.",
effect:"Traditsiooni järgi äratab mantra ilu, armastuse ja selge tarkuse tunde. Lauljad kirjeldavad pehmet sära ja südame avanemist.",
use:"Tarkuse, ilu ja armastuse jaoks, hommikul, loovuse eel.",
how:"Laula 27 või 108 korda väga pehmelt, iga seemnehääl pika hingetõmbega.",
story:"Tripura tähendab kolme linna või maailma — ärkvelolekut, und ja sügavat und — mille üle jumalanna valitseb."},
{t:"Om Hreem Namah",slug:"om-hreem-namah",g:"Jumalannad · Shakti",cats:["Jumalannad","Rahu"],needs:["rahu","õhtu","küllus"],
dev:"ॐ ह्रीं नमः",tr:"Oṃ hrīṃ namaḥ",pr:"Om Hriim Na-mah",
words:"Om — alghääl; Hrīṃ — südame, häbelikkuse ja jumalanna Shakti seemnehääl; Namaḥ — kummardan.",
trans:"„Kummardan südames elava jumaliku jõu ees.“",
expl:"Hreem on üks tähtsamaid seemnehääli, seotud Bhuvaneshvari ja kogu Shakti energiaga. Seda nimetatakse ka südame mantras, sest heli vibreerib rinnas.",
effect:"Traditsiooni järgi rahustab ja soojendab mantra südant ning annab sisemise kindluse. Lauljad kirjeldavad vaikset soojust rinnus.",
use:"Rahuks, südame soojendamiseks, õhtul, koos hingamisega.",
how:"Laula 27 või 108 korda pehmelt, käsi südame peal, Hreem pikalt kõlama jättes.",
story:"Bhuvaneshvari on maailma ema, kelle keha on kogu ruum — Hreem on tema süda helina."},
{t:"Om Kleem Krishnaya Namaha",slug:"om-kleem-krishnaya-namaha",g:"Krishna",cats:["Vishnu/Krishna"],needs:["rahu","julgus"],
dev:"ॐ क्लीं कृष्णाय नमः",tr:"Oṃ klīṃ kṛṣṇāya namaḥ",pr:"Om Kliim Kriš-naa-ja Na-ma-ha",
words:"Om — alghääl; Klīṃ — tõmbe ja armastuse seemnehääl; Kṛṣṇāya — Krishnale; Namaḥ — kummardan.",
trans:"„Ma kummardan Krishna ees.“",
expl:"Kleem on kama-bija, armastuse ja tõmbe seemnehääl, ja Krishna on see, kes kõiki südameid enda poole tõmbab. Mantra ühendab mõlemad.",
effect:"Traditsiooni järgi äratab mantra armastuse, rõõmu ja südame kerguse. Lauljad kirjeldavad naeratust ja soojust.",
use:"Armastuse ja rõõmu jaoks, südame avamiseks, koos laulmiseks.",
how:"Laula 27 või 108 korda meloodiliselt, soovi korral koos muusikaga.",
story:"Krishna flöödimäng tõmbas kogu Vrindavana — karjased, lehmad ja linnud jäid kuulama. Kleem on selle tõmbe heli."},
{t:"Om Sri Ramaya Namaha",slug:"om-sri-ramaya-namaha",g:"Rama",cats:["Vishnu/Krishna","Kaitse"],needs:["kaitse","julgus","rahu"],
dev:"ॐ श्रीरामाय नमः",tr:"Oṃ śrī rāmāya namaḥ",pr:"Om Šrii Raa-maa-ja Na-ma-ha",
words:"Om — alghääl; Śrī — õnnistav, austav eesliide; Rāmāya — Ramale; Namaḥ — kummardan.",
trans:"„Ma kummardan õndsa Rama ees.“",
expl:"Rama on õiguse, truuduse ja väärikuse kehastus, Ramayana kangelane. Tema nimi Ram on ise mantra — traditsioon ütleb, et Ram nime kordamine kannab lauljat üle elumere.",
effect:"Traditsiooni järgi annab mantra kindluse, väärikuse ja kaitse. Lauljad kirjeldavad sirget selga ja rahulikku meelt.",
use:"Kindluseks, kaitseks, õige tee hoidmiseks, hommikul.",
how:"Laula 27 või 108 korda kindlalt ja rahulikult.",
story:"Rama läks 14 aastaks metsa pagendusse, et isa sõna pidada, ja võitis lõpuks deemonkuninga Ravana — truuduse lugu."},
{t:"Sri Ram Jai Ram Jai Jai Ram",slug:"sri-ram-jai-ram",g:"Rama",cats:["Vishnu/Krishna"],needs:["julgus","rahu","hommik"],
dev:"श्रीराम जय राम जय जय राम",tr:"Śrī Rāma jaya Rāma jaya jaya Rāma",pr:"Šrii Raam Dža-ja Raam Dža-ja Dža-ja Raam",
words:"Śrī — õnnis; Rāma — Rama; jaya — võit, kiitus, elagu.",
trans:"„Elagu Rama, võit Ramale, võit, võit Ramale!“",
expl:"See rõõmus kirtan-mantra on Rama nime laulmine võidulauluna. Seda lauldakse koos, sageli plaksutades ja kasvavas tempos.",
effect:"Traditsiooni järgi äratab mantra julguse, rõõmu ja ühtsustunde. Lauljad kirjeldavad energiat ja kergust.",
use:"Julguseks, rõõmuks, hommikul, koos laulmiseks.",
how:"Laula meloodiaga 9 korda või kauem, tempos tasapisi kiirenedes.",
story:"Pühak Samarth Ramdas laulis seda mantrat ja õpetas seda kõigile — Rama nimi kõigile, kes seda vajavad."},
{t:"Om Vishnave Namaha",slug:"om-vishnave-namaha",g:"Vishnu",cats:["Vishnu/Krishna","Rahu"],needs:["rahu","kaitse"],
dev:"ॐ विष्णवे नमः",tr:"Oṃ viṣṇave namaḥ",pr:"Om Viš-na-ve Na-ma-ha",
words:"Om — alghääl; Viṣṇave — Vishnule, kõige läbistajale; Namaḥ — kummardan.",
trans:"„Ma kummardan Vishnu ees.“",
expl:"Vishnu on maailma hoidja, kes läbistab kõike nagu valgus. Tema tuhat nime on koondatud Vishnu Sahasranamasse, aga ka üks nimi kannab kogu jõudu.",
effect:"Traditsiooni järgi annab mantra kaitse, tasakaalu ja tunde, et maailm hoiab koos. Lauljad kirjeldavad rahulikku kindlust.",
use:"Kaitseks, tasakaaluks, õhtul, neljapäeval (Vishnu päeval).",
how:"Laula 27 või 108 korda pehmelt ja ühtlaselt.",
story:"Kui maailm vajab abi, sünnib Vishnu avatarina — Rama, Krishna ja teised — et tasakaal taastada."},
{t:"Om Namo Venkatesaya",slug:"om-namo-venkatesaya",g:"Vishnu · Venkateswara",cats:["Vishnu/Krishna","Küllus"],needs:["küllus","kaitse","rahu"],
dev:"ॐ नमो वेङ्कटेशाय",tr:"Oṃ namo veṅkaṭeśāya",pr:"Om Na-moo Ven-ka-tee-šaa-ja",
words:"Om — alghääl; Namo — kummardan; Veṅkaṭeśāya — Venkata mäe isandale, Vishnu kujule Tirumalas.",
trans:"„Ma kummardan Venkateswara ees.“",
expl:"Venkateswara tempel Tirumala mäel on üks maailma külastatumaid pühapaiku. Traditsioon ütleb, et Venkateswara aitab lauljat raskustest ja võlgadest vabaneda ning annab küllust.",
effect:"Traditsiooni järgi annab mantra lootust, küllust ja kaitset raskel ajal. Lauljad kirjeldavad kergendust ja tänulikkust.",
use:"Külluse ja abi jaoks raskel ajal, laupäeval, tänulikkuseks.",
how:"Laula 27 või 108 korda usaldavalt, soovi korral koos sooviga südamest.",
story:"Lugu räägib, et Vishnu laenas Kubera käest kulda oma pulmadeks ja maksab seda tänini — seepärast tuuakse talle annetusi tänutäheks."}
,
{t:"Om Suryaya Namaha",slug:"om-suryaya-namaha",g:"Planeedid · Surya (Päike)",cats:["Planeedid","Hommik"],needs:["hommik","julgus"],
dev:"ॐ सूर्याय नमः",tr:"Oṃ sūryāya namaḥ",pr:"Om Suur-jaa-ja Na-ma-ha",
words:"Om — alghääl; Sūryāya — Suryale, päikesele; Namaḥ — kummardan.",
trans:"„Ma kummardan Päikese ees.“",
expl:"Surya on päikesejumal, kes sõidab seitsme hobusega vankril üle taeva. Navagraha ehk üheksa planeedi hulgas on Päike kuningas — hinge ja elujõu tähis.",
effect:"Traditsiooni järgi annab mantra elujõudu, selgust ja enesekindlust. Lauljad kirjeldavad sooja energiat nagu hommikupäike.",
use:"Hommikul, elujõu ja selguse jaoks, pühapäeval (Päikese päeval).",
how:"Laula hommikul valguse poole 9, 27 või 108 korda.",
story:"Surya on Rama suguvõsa esivanem ja Gayatri mantra päikesejumal Savitar on tema kuju."},
{t:"Om Chandraya Namaha",slug:"om-chandraya-namaha",g:"Planeedid · Chandra (Kuu)",cats:["Planeedid","Rahu"],needs:["rahu","õhtu"],
dev:"ॐ चन्द्राय नमः",tr:"Oṃ candrāya namaḥ",pr:"Om Tšan-draa-ja Na-ma-ha",
words:"Om — alghääl; Candrāya — Chandrale, kuule; Namaḥ — kummardan.",
trans:"„Ma kummardan Kuu ees.“",
expl:"Chandra on kuujumal, meele ja tunnete valitseja. Kuu kasvab ja kahaneb nagu meeleolud — mantra aitab traditsiooni järgi meelel rahuneda ja rütmi leida.",
effect:"Traditsiooni järgi rahustab mantra tundeid ja annab pehme, jaheda rahu. Lauljad kirjeldavad vaikset õhtust rahunemist.",
use:"Rahuks, õhtul, esmaspäeval (Kuu päeval), tunnete tasakaalustamiseks.",
how:"Laula õhtul 27 või 108 korda pehmelt, soovi korral kuuvalguses.",
story:"Chandra kannab sarvedel hirve ja tema vankrit veavad kümme valget hobust; tema nimi tähendab säravat."},
{t:"Om Mangalaya Namaha",slug:"om-mangalaya-namaha",g:"Planeedid · Mangala (Marss)",cats:["Planeedid","Kaitse"],needs:["julgus","kaitse"],
dev:"ॐ मङ्गलाय नमः",tr:"Oṃ maṅgalāya namaḥ",pr:"Om Man-ga-laa-ja Na-ma-ha",
words:"Om — alghääl; Maṅgalāya — Mangalale, õnnetoojale (Marsile); Namaḥ — kummardan.",
trans:"„Ma kummardan Mangala ees.“",
expl:"Mangala on Marsi jumal, jõu, julguse ja tegutsemise tähis. Tema nimi tähendab õnnelikku — jõud õiges suunas toob õnne.",
effect:"Traditsiooni järgi annab mantra julgust, otsustavust ja jõudu tegutseda. Lauljad kirjeldavad kindlat, sooja energiat.",
use:"Julguseks, tegutsemise eel, teisipäeval (Marsi päeval).",
how:"Laula hommikul 27 või 108 korda kindla häälega.",
story:"Mangala on maa poeg ja Hanumaniga seotud teisipäev on mõlema päev — jõu päev."},
{t:"Om Budhaya Namaha",slug:"om-budhaya-namaha",g:"Planeedid · Budha (Merkuur)",cats:["Planeedid","Tarkus"],needs:["tarkus","hommik"],
dev:"ॐ बुधाय नमः",tr:"Oṃ budhāya namaḥ",pr:"Om Bud-haa-ja Na-ma-ha",
words:"Om — alghääl; Budhāya — Budhale, ärganule (Merkuurile); Namaḥ — kummardan. Mitte segi ajada Buddha nimega, kuigi juur on sama: ärkama.",
trans:"„Ma kummardan Budha ees.“",
expl:"Budha on Merkuuri jumal, kõne, mõistuse, õppimise ja kauplemise tähis. Tema värv on roheline nagu noor leht.",
effect:"Traditsiooni järgi selgitab mantra mõtet ja kõnet ning aitab õppimisel. Lauljad kirjeldavad kiiret, selget pead.",
use:"Õppimise, kõne ja töö eel; kolmapäeval (Merkuuri päeval).",
how:"Laula hommikul 27 või 108 korda selge häälega.",
story:"Budha on Kuu poeg ja tema tempel on õppimise koht — mõistus pärib meelelt, aga õpib ise."},
{t:"Om Gurave Namaha",slug:"om-gurave-namaha",g:"Planeedid · Guru (Jupiter)",cats:["Planeedid","Tarkus"],needs:["tarkus","rahu"],
dev:"ॐ गुरवे नमः",tr:"Oṃ gurave namaḥ",pr:"Om Gu-ra-ve Na-ma-ha",
words:"Om — alghääl; Gurave — Gurule, õpetajale ja Jupiterile; Namaḥ — kummardan. Guru tähendab pimeduse hajutajat.",
trans:"„Ma kummardan Guru ees.“",
expl:"Guru ehk Brihaspati on jumalate õpetaja ja Jupiteri tähis — tarkuse, kasvu ja õnnistuse planeet. Mantra austab korraga nii planeeti kui ka kõiki õpetajaid.",
effect:"Traditsiooni järgi annab mantra tarkust, kasvu ja õnnistust ning avab õppimisele. Lauljad kirjeldavad avarat, rahulikku meelt.",
use:"Tarkuse ja kasvu jaoks, õpetaja austamiseks, neljapäeval.",
how:"Laula hommikul 27 või 108 korda tänuliku meelega.",
story:"Brihaspati nõustab jumalaid kõigis asjades — ilma õpetajata ei võida ka jumalad."},
{t:"Om Shukraya Namaha",slug:"om-shukraya-namaha",g:"Planeedid · Shukra (Veenus)",cats:["Planeedid","Küllus"],needs:["küllus","rahu"],
dev:"ॐ शुक्राय नमः",tr:"Oṃ śukrāya namaḥ",pr:"Om Šuk-raa-ja Na-ma-ha",
words:"Om — alghääl; Śukrāya — Shukrale, säravale (Veenusele); Namaḥ — kummardan.",
trans:"„Ma kummardan Shukra ees.“",
expl:"Shukra on Veenuse jumal, armastuse, ilu, kunsti ja külluse tähis. Tema nimi tähendab säravat — Veenus on taeva heledaim täht.",
effect:"Traditsiooni järgi kutsub mantra ilu, armastuse ja külluse tunde. Lauljad kirjeldavad pehmust ja rõõmu.",
use:"Ilu, armastuse ja külluse jaoks; reedel (Veenuse päeval).",
how:"Laula õhtul 27 või 108 korda pehmelt ja rõõmsalt.",
story:"Shukra on deemonite õpetaja, kes teab isegi surematuks tegemise saladust — ilu ja tarkus koos."},
{t:"Om Shanishcharaya Namaha",slug:"om-shanishcharaya-namaha",g:"Planeedid · Shani (Saturn)",cats:["Planeedid","Kaitse"],needs:["kaitse","rahu","õhtu"],
dev:"ॐ शनैश्चराय नमः",tr:"Oṃ śanaiścarāya namaḥ",pr:"Om Ša-naiš-tša-raa-ja Na-ma-ha",
words:"Om — alghääl; Śanaiścarāya — Shanile, aeglaselt liikujale (Saturnile); Namaḥ — kummardan.",
trans:"„Ma kummardan Shani ees.“",
expl:"Shani on Saturni jumal, aja, kannatlikkuse ja tegude tagajärgede valitseja. Ta liigub aeglaselt ja õpetab kannatlikkust — tema õppetunnid on rasked, aga õiglased.",
effect:"Traditsiooni järgi annab mantra kannatlikkust, vastupidavust ja kaitset raskel ajal. Lauljad kirjeldavad vaikset, kindlat jõudu.",
use:"Kannatlikkuse ja kaitse jaoks raskel ajal; laupäeval (Saturni päeval).",
how:"Laula õhtul 27 või 108 korda aeglaselt ja rahulikult.",
story:"Shani on Päikese poeg, aga tumeda varju laps — seepärast austatakse teda alandlikult ja tema päeval tehakse head teistele."},
{t:"Om Rahave Namaha",slug:"om-rahave-namaha",g:"Planeedid · Rahu",cats:["Planeedid","Kaitse"],needs:["kaitse","rahu"],
dev:"ॐ राहवे नमः",tr:"Oṃ rāhave namaḥ",pr:"Om Raa-ha-ve Na-ma-ha",
words:"Om — alghääl; Rāhave — Rahule, varjuplaneedile; Namaḥ — kummardan.",
trans:"„Ma kummardan Rahu ees.“",
expl:"Rahu on varjuplaneet, kuu sõlm, mis traditsioonis tekitab varjutusi ja ootamatuid pöördeid. Tema mantra aitab segaduse ja äkiliste muutuste ajal meelt hoida.",
effect:"Traditsiooni järgi hajutab mantra segadust ja annab kaitse ootamatuste eest. Lauljad kirjeldavad selgust pärast segast aega.",
use:"Segaduse hajutamiseks, kaitseks, muutuste ajal.",
how:"Laula õhtul hämaras 27 või 108 korda rahulikult.",
story:"Lugu ütleb, et Rahu jõi surematuse jooki salaja ja Vishnu lõikas tal pea — sellest ajast neelab ta aeg-ajalt päikese ja kuu."},
{t:"Om Ketave Namaha",slug:"om-ketave-namaha",g:"Planeedid · Ketu",cats:["Planeedid","Rahu"],needs:["rahu","õhtu"],
dev:"ॐ केतवे नमः",tr:"Oṃ ketave namaḥ",pr:"Om Kee-ta-ve Na-ma-ha",
words:"Om — alghääl; Ketave — Ketule, lipule ja komeedile; Namaḥ — kummardan.",
trans:"„Ma kummardan Ketu ees.“",
expl:"Ketu on teine varjuplaneet, Rahu keha, mis traditsioonis seostub lahtilaskmise, vaikuse ja sisemise vabanemisega. Tema tähis on lipp — märk, mis näitab teed sissepoole.",
effect:"Traditsiooni järgi aitab mantra lahti lasta ja leida vaikust. Lauljad kirjeldavad kerget, vaba tunnet.",
use:"Lahtilaskmiseks, vaikuse ja rahu jaoks, õhtul.",
how:"Laula õhtul 27 või 108 korda vaikselt, lõpus pikalt vaikides.",
story:"Ketu on Ganesha austamisega seotud — mõlemad aitavad takistustest läbi, Ketu sisemistest."}
,
{t:"Om Vakratundaya Namaha",slug:"om-vakratundaya-namaha",g:"Ganesha",cats:["Kaitse","Hommik"],needs:["kaitse","julgus","hommik"],
dev:"ॐ वक्रतुण्डाय नमः",tr:"Oṃ vakratuṇḍāya namaḥ",pr:"Om Vak-ra-tun-daa-ja Na-ma-ha",
words:"Om — alghääl; Vakratuṇḍāya — kõveralondilisele (Ganeshale); Namaḥ — kummardan.",
trans:"„Ma kummardan kõveralondilise Ganesha ees.“",
expl:"Vakratunda on Ganesha nimi tema kõvera londi järgi, mis leiab tee igast takistusest ümber. Tuntud palve Vakratunda Mahakaya algab selle nimega.",
effect:"Traditsiooni järgi aitab mantra takistustest ümber ja läbi leida tee. Lauljad kirjeldavad nutikat kergust.",
use:"Takistuste ületamiseks, uue alguse eel, hommikul.",
how:"Laula hommikul 9, 21 või 108 korda rõõmsalt.",
story:"Ganesha londis peitub tarkus: otsetee ei ole alati ainus tee — kõver tee viib samuti kohale."},
{t:"Om Ekadantaya Namaha",slug:"om-ekadantaya-namaha",g:"Ganesha",cats:["Tarkus"],needs:["tarkus","kaitse"],
dev:"ॐ एकदन्ताय नमः",tr:"Oṃ ekadantāya namaḥ",pr:"Om Ee-ka-dan-taa-ja Na-ma-ha",
words:"Om — alghääl; Ekadantāya — ühevõhalisele (Ganeshale); Namaḥ — kummardan.",
trans:"„Ma kummardan ühevõhalise Ganesha ees.“",
expl:"Ekadanta on Ganesha nimi tema ühe võha järgi. Lugu ütleb, et ta murdis võha ära, et Mahabharatat kirjutada, kui sulg otsa sai — pühendumus õppimisele.",
effect:"Traditsiooni järgi annab mantra keskendumist ja püsivust õppimisel. Lauljad kirjeldavad kindlat, rahulikku meelt.",
use:"Õppimise ja kirjutamise eel, keskendumiseks.",
how:"Laula õppimise eel 27 või 108 korda rahulikult.",
story:"Tark Vyasa dikteeris Mahabharata ja Ganesha kirjutas — tingimusel, et kumbki ei peatu. Võha murdmine hoidis loo voolamas."},
{t:"Om Anjaneyaya Namaha",slug:"om-anjaneyaya-namaha",g:"Hanuman",cats:["Kaitse"],needs:["julgus","kaitse"],
dev:"ॐ आञ्जनेयाय नमः",tr:"Oṃ āñjaneyāya namaḥ",pr:"Om Aan-dža-nee-jaa-ja Na-ma-ha",
words:"Om — alghääl; Āñjaneyāya — Anjana pojale (Hanumanile); Namaḥ — kummardan.",
trans:"„Ma kummardan Anjaneya ees.“",
expl:"Anjaneya on Hanumani nimi ema Anjana järgi. See on õrnem, emalikum pöördumine jõu jumala poole.",
effect:"Traditsiooni järgi annab mantra jõudu koos pehmusega ja kaitset. Lauljad kirjeldavad sooja kindlust.",
use:"Julguseks ja kaitseks, teisipäeval ja laupäeval.",
how:"Laula hommikul 27 või 108 korda kindlalt ja soojalt.",
story:"Anjana palvetas tuulejumala poole poja eest — Hanuman on tuule ja ema palve laps."},
{t:"Om Gum Gurubhyo Namaha",slug:"om-gum-gurubhyo-namaha",g:"Guru-mantrad",cats:["Tarkus"],needs:["tarkus","hommik"],
dev:"ॐ गुं गुरुभ्यो नमः",tr:"Oṃ guṃ gurubhyo namaḥ",pr:"Om Gum Gu-rub-hjoo Na-ma-ha",
words:"Om — alghääl; Guṃ — guru seemnehääl; Gurubhyo — õpetajatele; Namaḥ — kummardan.",
trans:"„Ma kummardan õpetajate ees.“",
expl:"See mantra austab kõiki õpetajaid — neid, kes on õpetanud sõnaga, teoga ja eeskujuga. Gu on pimeduse ja ru hajutaja: guru on see, kes hajutab teadmatuse pimeduse.",
effect:"Traditsiooni järgi avab mantra õppimisele ja tänulikkusele. Lauljad kirjeldavad alandlikku, avatud meelt.",
use:"Õppimise eel, õpetajate tänamiseks, hommikul.",
how:"Laula hommikul või õppimise eel 27 või 108 korda.",
story:"Traditsioon ütleb: guru on Brahma, guru on Vishnu, guru on Shiva — õpetajas kohtuvad kõik kolm."},
{t:"Om Sri Gurubhyo Namaha",slug:"om-sri-gurubhyo-namaha",g:"Guru-mantrad",cats:["Tarkus","Rahu"],needs:["tarkus","rahu"],
dev:"ॐ श्रीगुरुभ्यो नमः",tr:"Oṃ śrī gurubhyo namaḥ",pr:"Om Šrii Gu-rub-hjoo Na-ma-ha",
words:"Om — alghääl; Śrī — õnnis, austav; Gurubhyo — õpetajatele; Namaḥ — kummardan.",
trans:"„Ma kummardan õndsate õpetajate ees.“",
expl:"Sama tänu õpetajatele Sri eesliitega, mis lisab õnnistuse ja ilu. Seda lauldakse sageli enne õppimist, laulmist ja iga uut teadmiste teed.",
effect:"Traditsiooni järgi annab mantra õnnistuse tunde ja avab südame õppimisele. Lauljad kirjeldavad tänulikkust.",
use:"Õppimise ja laulmise eel, tänulikkuseks.",
how:"Laula 9 või 27 korda rahulikult, mõeldes oma õpetajatele.",
story:"Indias algab iga tund õpetaja austamisega — teadmine voolab tänulikkuse kaudu."},
{t:"Om Purnamadah Purnamidam",slug:"om-purnamadah",g:"Rahumantrad · upanišadid",cats:["Rahu","Tarkus"],needs:["rahu","tarkus","õhtu"],
dev:"ॐ पूर्णमदः पूर्णमिदं पूर्णात्पूर्णमुदच्यते । पूर्णस्य पूर्णमादाय पूर्णमेवावशिष्यते ॥",tr:"Oṃ pūrṇam adaḥ pūrṇam idaṃ pūrṇāt pūrṇam udacyate, pūrṇasya pūrṇam ādāya pūrṇam evāvaśiṣyate",pr:"Om Puur-na-ma-dah Puur-na-mi-dam — Puur-naat Puur-na-mu-da-tšja-te — Puur-nas-ja Puur-na-maa-daa-ja — Puur-na-mee-vaa-va-šiiš-ja-te",
words:"Pūrṇam — täius, täielik; adaḥ — too (kauge); idam — see (lähedane); udacyate — tõuseb esile; ādāya — võttes; avaśiṣyate — jääb järele.",
trans:"„Too on täius, see on täius; täiusest tõuseb täius; täiusest täiust võttes jääb täius ikka järele.“",
expl:"Isha upanišadi rahupalve ütleb, et maailm on täielik ega kaota midagi, kui sellest võetakse — nagu tuli süütab tuhat küünalt ja jääb ise samaks.",
effect:"Traditsiooni järgi annab mantra piisavuse ja rahu tunde: midagi ei puudu. Lauljad kirjeldavad sügavat rahulolu.",
use:"Rahuks, tänulikkuseks, õhtul, piisavuse tunde jaoks.",
how:"Laula 3 või 9 korda aeglaselt, lõpus Om Shanti Shanti Shanti.",
story:"See on üks upanišadide kuulsamaid värsse — täiuse matemaatika, mis on vanem kui numbrid."},
{t:"Om Sahana Vavatu",slug:"om-sahana-vavatu",g:"Rahumantrad · õppimine",cats:["Rahu","Tarkus"],needs:["rahu","tarkus","hommik"],
dev:"ॐ सह नाववतु । सह नौ भुनक्तु । सह वीर्यं करवावहै । तेजस्वि नावधीतमस्तु मा विद्विषावहै ॥",tr:"Oṃ saha nāv avatu, saha nau bhunaktu, saha vīryaṃ karavāvahai, tejasvi nāv adhītam astu mā vidviṣāvahai",pr:"Om Sa-ha Naa-va-va-tu — Sa-ha Nau Bhu-nak-tu — Sa-ha Viir-jam Ka-ra-vaa-va-hai — Tee-džas-vi Naa-va-dhii-ta-mas-tu — Maa Vid-vi-šaa-va-hai",
words:"Saha — koos; nau — meid mõlemaid (õpetajat ja õpilast); avatu — kaitsku; bhunaktu — toitku; vīryam — jõud; tejasvi — särav; adhītam — õpitu; mā vidviṣāvahai — ärgu olgu meie vahel vaenu.",
trans:"„Kaitsku see meid mõlemaid, toitku meid mõlemaid, tehkem koos jõuga tööd; olgu meie õpitu särav ja ärgu olgu meie vahel vaenu.“",
expl:"See upanišadi palve lauldakse õpetaja ja õpilase koos õppimise alguses. Teadmine ei ole võistlus, vaid ühine teekond.",
effect:"Traditsiooni järgi loob mantra õppimisele rahuliku ja austava õhkkonna. Lauljad kirjeldavad ühtsustunnet.",
use:"Õppimise ja koos töötamise alguses, hommikul.",
how:"Laula 3 korda rahulikult koos teistega või üksi enne õppimist.",
story:"Palve on pärit Katha ja teistest upanišadidest — õpilane ja õpetaja palvetavad alati koos."},
{t:"Om Bhadram Karnebhih",slug:"om-bhadram-karnebhih",g:"Rahumantrad",cats:["Rahu","Kaitse"],needs:["rahu","kaitse","hommik"],
dev:"ॐ भद्रं कर्णेभिः शृणुयाम देवाः । भद्रं पश्येमाक्षभिर्यजत्राः ॥",tr:"Oṃ bhadraṃ karṇebhiḥ śṛṇuyāma devāḥ, bhadraṃ paśyemākṣabhir yajatrāḥ",pr:"Om Bhad-ram Kar-nee-bhih Šri-nu-jaa-ma Dee-vaah — Bhad-ram Paš-je-maa-kša-bhir Ja-džat-raah",
words:"Bhadram — head, õnnistavat; karṇebhiḥ — kõrvadega; śṛṇuyāma — kuulaksime; devāḥ — oo jumalad; paśyema — näeksime; akṣabhiḥ — silmadega.",
trans:"„Oo jumalad, kuulaksime kõrvadega head ja näeksime silmadega head.“",
expl:"See veeda palve palub, et kõrvad kuuleksid ja silmad näeksid head — et meel ei jääks kinni halba. Täispalves palutakse ka kindlat keha ja pikka iga traditsiooni keeles.",
effect:"Traditsiooni järgi suunab mantra meele heale ja annab kaitse. Lauljad kirjeldavad selget, head otsivat pilku.",
use:"Hommikul, kaitseks, hea märkamise harjutamiseks.",
how:"Laula hommikul 3 või 9 korda rahulikult.",
story:"Palve on pärit Rigvedast ja seda lauldakse tänini templipalvete alguses."},
{t:"Om Dyauh Shanti",slug:"om-dyauh-shanti",g:"Rahumantrad",cats:["Rahu"],needs:["rahu","õhtu"],
dev:"ॐ द्यौः शान्तिरन्तरिक्षं शान्तिः पृथिवी शान्तिरापः शान्तिरोषधयः शान्तिः ॥",tr:"Oṃ dyauḥ śāntir antarikṣaṃ śāntiḥ pṛthivī śāntir āpaḥ śāntir oṣadhayaḥ śāntiḥ",pr:"Om Djauh Šaan-ti-ran-ta-rik-šam Šaan-tih — Pri-thi-vii Šaan-ti-raa-pah Šaan-ti-roo-ša-dha-jah Šaan-tih",
words:"Dyauḥ — taevas; antarikṣam — vaheilm, õhk; pṛthivī — maa; āpaḥ — veed; oṣadhayaḥ — taimed; śāntiḥ — rahu.",
trans:"„Rahu taevale, rahu õhule, rahu maale, rahu vetele, rahu taimedele.“",
expl:"See rahupalve saadab rahu järjest kõigile maailma osadele: taevale, õhule, maale, vetele, taimedele ja lõpuks kõigele. Seda lauldakse looduse ja maailma õnnistamiseks.",
effect:"Traditsiooni järgi ühendab mantra laulja loodusega ja annab laia rahu tunde. Lauljad kirjeldavad avarust ja tänulikkust.",
use:"Looduse õnnistamiseks, õhtul, aias või metsas, rahu saatmiseks maailma.",
how:"Laula 3 korda aeglaselt, iga rea juures vastavat maailma osa ette kujutades, lõpus Om Shanti.",
story:"Palve on pärit Yajurvedast ja seda lauldakse tänini, kui soovitakse rahu kogu maailmale."}
,
{t:"Gate Gate Paragate Parasamgate Bodhi Svaha",slug:"gate-gate-paragate",g:"Tarkus · Südamesuutra",cats:["Tarkus","Rahu"],needs:["tarkus","rahu"],
dev:"गते गते पारगते पारसंगते बोधि स्वाहा",tr:"Gate gate pāragate pārasaṃgate bodhi svāhā",pr:"Ga-te Ga-te Paa-ra-ga-te Paa-ra-sam-ga-te Boo-dhi Svaa-haa",
words:"Gate — läinud, läinud; pāragate — teisele kaldale läinud; pārasaṃgate — täielikult teisele kaldale läinud; bodhi — ärkamine; svāhā — olgu nii.",
trans:"„Läinud, läinud, teisele kaldale läinud, täielikult üle läinud — ärkamine, olgu nii.“",
expl:"See on Südamesuutra lõpumantra, tuntud budismi kaudu, sanskriti keeles. Kujund on jõgi: kannatuse kaldalt tarkuse kaldale. Iga Gate on üks samm üle.",
effect:"Traditsiooni järgi vabastab mantra kinnihoidmisest ja annab selguse. Lauljad kirjeldavad kerget, vaba tunnet.",
use:"Lahtilaskmiseks, tarkuse jaoks, õhtul, muutuste ajal.",
how:"Laula 9 või 27 korda aeglaselt, iga Gate ühe sammuna ette kujutades.",
story:"Südamesuutra on üks loetumaid budistlikke tekste; selle mantra lõpetab suutra nagu uks, mis avaneb."},
{t:"Om Ah Hum",slug:"om-ah-hum",g:"Seemnehääled · keha, kõne, meel",cats:["Rahu"],needs:["rahu","õhtu"],
dev:"ॐ आः हूँ",tr:"Oṃ āḥ hūṃ",pr:"Om Aah Hum",
words:"Om — keha ja alghääl; Āḥ — kõne seemnehääl; Hūṃ — meele ja südame seemnehääl.",
trans:"Kolm seemnehäält kehale, kõnele ja meelele — tõlkimatu helina, tähendusega puhastus ja ühtsus.",
expl:"Om Ah Hum on tuntud tiibeti traditsiooni kaudu, sanskriti seemnehääled. Kolm silpi puhastavad traditsiooni järgi keha, kõne ja meele ning ühendavad need.",
effect:"Traditsiooni järgi rahustab ja koondab mantra kogu olemise. Lauljad kirjeldavad selget, vaikset keskendumist.",
use:"Rahuks, meditatsiooni alguseks, õhtul.",
how:"Laula 27 või 108 korda aeglaselt; Om laubale, Ah kurgule, Hum südamele mõeldes.",
story:"Kolm silpi on kirjutatud templite ustele ja palveveskitele kogu Himaalajas."},
{t:"Om Namo Amitabhaya",slug:"om-namo-amitabhaya",g:"Kaastunne · Amitabha",cats:["Rahu"],needs:["rahu","õhtu"],
dev:"ॐ नमोऽमिताभाय",tr:"Oṃ namo 'mitābhāya",pr:"Om Na-moo A-mi-taa-bhaa-ja",
words:"Om — alghääl; Namo — kummardan; Amitābhāya — Amitabhale, piiritu valguse buddhale.",
trans:"„Ma kummardan piiritu valguse Buddha ees.“",
expl:"Amitabha on lääne puhta maa buddha, tuntud budismi kaudu, nimi sanskriti keeles: amita — piiritu, abha — valgus. Tema mantra on palve valguse ja rahu poole.",
effect:"Traditsiooni järgi annab mantra rahu, lootust ja valguse tunnet. Lauljad kirjeldavad sooja, kandvat rahu.",
use:"Rahuks, õhtul, lähedastele head soovides.",
how:"Laula õhtul 27 või 108 korda pehmelt.",
story:"Traditsioon ütleb, et Amitabha tõotas luua puhta maa kõigile, kes tema nime usaldusega laulavad."},
{t:"Om Agnaye Namaha",slug:"om-agnaye-namaha",g:"Elemendid · Agni (tuli)",cats:["Kaitse","Hommik"],needs:["julgus","hommik","kaitse"],
dev:"ॐ अग्नये नमः",tr:"Oṃ agnaye namaḥ",pr:"Om Ag-na-je Na-ma-ha",
words:"Om — alghääl; Agnaye — Agnile, tulejumalale; Namaḥ — kummardan.",
trans:"„Ma kummardan Agni ees.“",
expl:"Agni on tulejumal, veedade esimene jumal, kellele Rigveda esimene värss on pühendatud. Tuli on vahendaja inimeste ja jumalate vahel — iga annetus läheb läbi tule.",
effect:"Traditsiooni järgi annab mantra sisemist tuld, julgust ja puhastumise tunde. Lauljad kirjeldavad sooja energiat.",
use:"Julguseks, hommikul, uue alguse ja puhastumise jaoks.",
how:"Laula hommikul või küünla juures 27 või 108 korda kindlalt.",
story:"Agni on iga kodu kolde ja iga templi tule valvur — ilma temata ei jõua palve kohale."},
{t:"Om Vayave Namaha",slug:"om-vayave-namaha",g:"Elemendid · Vayu (tuul)",cats:["Rahu"],needs:["rahu","hommik"],
dev:"ॐ वायवे नमः",tr:"Oṃ vāyave namaḥ",pr:"Om Vaa-ja-ve Na-ma-ha",
words:"Om — alghääl; Vāyave — Vayule, tuulejumalale; Namaḥ — kummardan.",
trans:"„Ma kummardan Vayu ees.“",
expl:"Vayu on tuule ja hingamise jumal, Hanumani isa. Hingamine on keha tuul — mantra ühendab laulja hingamise maailma hingamisega.",
effect:"Traditsiooni järgi annab mantra kergust ja vaba hingamise tunde. Lauljad kirjeldavad värskust nagu tuul näol.",
use:"Hingamise kõrvale, kerguse jaoks, hommikul õues.",
how:"Laula koos hingamisega 27 korda; väljahingamisel mantra, sissehingamisel vaikus.",
story:"Vayu on üks maailma valvuritest ja tema poeg Hanuman pärib tema kiiruse ja jõu."},
{t:"Om Varunaya Namaha",slug:"om-varunaya-namaha",g:"Elemendid · Varuna (vesi)",cats:["Rahu","Kaitse"],needs:["rahu","kaitse"],
dev:"ॐ वरुणाय नमः",tr:"Oṃ varuṇāya namaḥ",pr:"Om Va-ru-naa-ja Na-ma-ha",
words:"Om — alghääl; Varuṇāya — Varunale, vete ja tõe jumalale; Namaḥ — kummardan.",
trans:"„Ma kummardan Varuna ees.“",
expl:"Varuna on vete, ookeani ja kosmilise korra jumal, kes näeb kõike ja hoiab tõde. Tema silmus (pasha) seob vale ja vabastab tõe.",
effect:"Traditsiooni järgi annab mantra sügava rahu ja tõe tunde. Lauljad kirjeldavad vaikset sügavust nagu järvepind.",
use:"Rahuks, tõe otsimiseks, vee ääres, õhtul.",
how:"Laula õhtul või vee ääres 27 või 108 korda pehmelt.",
story:"Varuna on üks vanimaid veeda jumalaid, taeva ja vete valitseja, kelle ees vannuti tõtt."},
{t:"Om Prithivyai Namaha",slug:"om-prithivyai-namaha",g:"Jumalannad · Prithivi (maa)",cats:["Jumalannad","Rahu"],needs:["rahu","hommik"],
dev:"ॐ पृथिव्यै नमः",tr:"Oṃ pṛthivyai namaḥ",pr:"Om Pri-thiv-jai Na-ma-ha",
words:"Om — alghääl; Pṛthivyai — Prithivile, maajumalannale; Namaḥ — kummardan.",
trans:"„Ma kummardan Maaema ees.“",
expl:"Prithivi on maa jumalanna, kõigi olendite ema ja kandja. Hommikul palutakse temalt andeks, et jalgadega tema peal astutakse, ja tänatakse kandmise eest.",
effect:"Traditsiooni järgi annab mantra maandumise, kindluse ja tänulikkuse tunde. Lauljad kirjeldavad rahulikku, kindlat seisu.",
use:"Hommikul, maandumiseks, tänulikkuseks maa vastu.",
how:"Laula hommikul jalad maas 9 või 27 korda, käed maad puudutades.",
story:"Prithivi on lehma kujul kõigi toitja; tema nimi tähendab laia — maa, mis kannab kõiki."},
{t:"Om Gangayai Namaha",slug:"om-gangayai-namaha",g:"Jumalannad · Ganga (jõgi)",cats:["Jumalannad","Rahu"],needs:["rahu","õhtu"],
dev:"ॐ गङ्गायै नमः",tr:"Oṃ gaṅgāyai namaḥ",pr:"Om Gan-gaa-jai Na-ma-ha",
words:"Om — alghääl; Gaṅgāyai — Gangale, püha jõe jumalannale; Namaḥ — kummardan.",
trans:"„Ma kummardan Ganga ees.“",
expl:"Ganga on püha jõgi ja jumalanna, kes laskus taevast maa peale Shiva juustesse, et tema vool maad ei purustaks. Tema vesi puhastab traditsiooni järgi kõike, mida puudutab.",
effect:"Traditsiooni järgi annab mantra puhtuse, voolamise ja vabanemise tunde. Lauljad kirjeldavad värskust nagu allikavesi.",
use:"Puhastumiseks, lahtilaskmiseks, vee ääres, õhtul.",
how:"Laula vee ääres või õhtul 27 või 108 korda voolava rütmiga.",
story:"Kuningas Bhagiratha palvetas põlvkondi, et Ganga maa peale tuleks ja tema esivanemad vabastaks — jõgi tuli Shiva juuste kaudu õrnalt."},
{t:"Om Subrahmanyaya Namaha",slug:"om-subrahmanyaya-namaha",g:"Kartikeya / Murugan",cats:["Kaitse"],needs:["julgus","kaitse","hommik"],
dev:"ॐ सुब्रह्मण्याय नमः",tr:"Oṃ subrahmaṇyāya namaḥ",pr:"Om Su-brah-man-jaa-ja Na-ma-ha",
words:"Om — alghääl; Subrahmaṇyāya — Subrahmanyale (Kartikeyale, Muruganile); Namaḥ — kummardan.",
trans:"„Ma kummardan Subrahmanya ees.“",
expl:"Kartikeya ehk Murugan on Shiva ja Parvati poeg, jumalate väejuht, kes ratsutab paabulinnul ja kannab oda. Lõuna-Indias on ta üks armastatumaid jumalaid.",
effect:"Traditsiooni järgi annab mantra julgust, selgust ja võidukat jõudu. Lauljad kirjeldavad sirget, kindlat energiat.",
use:"Julguseks, kaitseks, hommikul, raske ülesande eel.",
how:"Laula hommikul 27 või 108 korda kindla häälega.",
story:"Murugan õpetas isegi oma isale Shivaile Om tähendust — noor õpetaja, kelle tarkus üllatas kõiki."},
{t:"Om Dattatreyaya Namaha",slug:"om-dattatreyaya-namaha",g:"Dattatreya",cats:["Tarkus","Rahu"],needs:["tarkus","rahu"],
dev:"ॐ दत्तात्रेयाय नमः",tr:"Oṃ dattātreyāya namaḥ",pr:"Om Dat-taa-tree-jaa-ja Na-ma-ha",
words:"Om — alghääl; Dattātreyāya — Dattatreyale; Namaḥ — kummardan.",
trans:"„Ma kummardan Dattatreya ees.“",
expl:"Dattatreya ühendab endas Brahma, Vishnu ja Shiva — loomise, hoidmise ja lahustamise ühe õpetajana. Tema õpetajad olid traditsiooni järgi 24 loodusnähtust: maa, tuul, kuu, päike ja teised.",
effect:"Traditsiooni järgi annab mantra tarkust ja tasakaalu kõigi elu poolte vahel. Lauljad kirjeldavad avarat rahu.",
use:"Tarkuse ja tasakaalu jaoks, õppimise eel, neljapäeval.",
how:"Laula hommikul 27 või 108 korda rahulikult.",
story:"Dattatreya kõndis maailmas ja õppis kõigilt — isegi ämblik ja meri olid tema gurud."},
{t:"Om Indraya Namaha",slug:"om-indraya-namaha",g:"Indra",cats:["Kaitse","Hommik"],needs:["julgus","kaitse"],
dev:"ॐ इन्द्राय नमः",tr:"Oṃ indrāya namaḥ",pr:"Om In-draa-ja Na-ma-ha",
words:"Om — alghääl; Indrāya — Indrale, jumalate kuningale; Namaḥ — kummardan.",
trans:"„Ma kummardan Indra ees.“",
expl:"Indra on veedade jumalate kuningas, äikese ja vihma valitseja, kes võitis deemon Vritra ja vabastas veed. Tema relv on välk (vajra).",
effect:"Traditsiooni järgi annab mantra jõudu, julgust ja takistuste purustamise tunde. Lauljad kirjeldavad äikeselist energiat.",
use:"Julguseks, takistuste ületamiseks, hommikul.",
how:"Laula hommikul 27 või 108 korda tugeva häälega.",
story:"Indra vabastas Vritra vangistatud jõed — lugu sellest, kuidas elu vesi jälle voolama hakkab."},
{t:"Om Bhuvaneshvaryai Namaha",slug:"om-bhuvaneshvaryai-namaha",g:"Jumalannad · Bhuvaneshvari (Mahavidya)",cats:["Jumalannad","Rahu"],needs:["rahu","kaitse","õhtu"],
dev:"ॐ भुवनेश्वयै नमः",tr:"Oṃ bhuvaneśvaryai namaḥ",pr:"Om Bhu-va-neš-va-rjai Na-ma-ha",
words:"Om — alghääl; Bhuvaneśvaryai — Bhuvaneshvarile, maailmade emandale (bhuvana — maailm, īśvarī — emand); Namaḥ — kummardan. Tema seemnehääl on Hreem.",
trans:"„Ma kummardan Bhuvaneshvari, maailmade emanda ees.“",
expl:"Bhuvaneshvari on üks kümnest Mahavidyast, suurest tarkusejumalannast. Tema keha on kogu ruum ja kõik maailmad mahuvad tema sisse nagu lapsed ema sülle. Teda kujutatakse istumas lootosel, rahuliku ja kuninglikuna.",
effect:"Traditsiooni järgi annab mantra avaruse, rahu ja tunde, et laulja on hoitud suurema terviku sees. Lauljad kirjeldavad vaikset kindlust ja ruumi hingamiseks.",
use:"Rahuks, kaitseks, õhtul, siis kui maailm tundub liiga kitsas või raske.",
how:"Kuula või korda pehmelt 27 või 108 korda, hingamine aeglane. Hreem silpi võib ette lisada: Om Hreem Bhuvaneshvaryai Namaha.",
story:"Lugu räägib, et kui Shiva ja Parvati vaidlesid, ilmutas jumalanna end kümne Mahavidyana igas suunas — Bhuvaneshvari näitas end maailmade emandana."},
{t:"Om Bhairavyai Namaha",slug:"om-bhairavyai-namaha",g:"Jumalannad · Bhairavi (Mahavidya)",cats:["Jumalannad","Kaitse"],needs:["julgus","kaitse"],
dev:"ॐ भैरव्यै नमः",tr:"Oṃ bhairavyai namaḥ",pr:"Om Bhai-ra-vjai Na-ma-ha",
words:"Om — alghääl; Bhairavyai — Bhairavile, hirmuäratavale ja kaitsvale jumalannale; Namaḥ — kummardan.",
trans:"„Ma kummardan Bhairavi ees.“",
expl:"Tripura Bhairavi on Mahavidya, kes kannab tule jõudu ja sõna väge. Ta on äge nende vastu, kes teevad kurja, ja emalik nende vastu, kes teda usaldavad. Tema värv on punane nagu tõusev päike ja tuli.",
effect:"Traditsiooni järgi annab mantra julgust, sisemist tuld ja kaitset. Lauljad kirjeldavad soojust ja otsusekindlust.",
use:"Julguseks, kaitseks, sisemise tule äratamiseks, raske otsuse eel.",
how:"Kuula või korda kindla häälega 27 või 108 korda; lõpeta rahuliku Om-iga.",
story:"Bhairavi on Shiva kaaslase Bhairava naispool — koos valvavad nad aja ja linna väravaid."},
{t:"Om Chinnamastayai Namaha",slug:"om-chinnamastayai-namaha",g:"Jumalannad · Chinnamasta (Mahavidya)",cats:["Jumalannad","Kaitse"],needs:["julgus","rahu"],
dev:"ॐ छिन्नमस्तायै नमः",tr:"Oṃ chinnamastāyai namaḥ",pr:"Om Tšin-na-mas-taa-jai Na-ma-ha",
words:"Om — alghääl; Chinnamastāyai — Chinnamastale, „tema, kelle pea on ära lõigatud“; Namaḥ — kummardan.",
trans:"„Ma kummardan Chinnamasta ees.“",
expl:"Chinnamasta on Mahavidya, kes hoiab oma pead käes ja toidab omaenda verega kaaslasi. See äge pilt õpetab traditsioonis eneseohverdust ja ego läbilõikamist: elu annab end ise teistele toiduks.",
effect:"Traditsiooni järgi aitab mantra lahti lasta uhkusest ja hirmust ning annab julguse end muuta. Lauljad kirjeldavad teravat selgust.",
use:"Julguseks, vanast lahtilaskmiseks, sisemise muutuse eel.",
how:"Kuula rahulikult või korda 27 korda; see on tugev mantra, lõpeta alati rahuga (Om Shanti).",
story:"Lugu räägib, et jumalanna lõikas oma pea, et toita näljaseid kaaslasi — ema, kes annab endast kõik."},
{t:"Om Dhumavatyai Namaha",slug:"om-dhumavatyai-namaha",g:"Jumalannad · Dhumavati (Mahavidya)",cats:["Jumalannad","Rahu"],needs:["rahu","õhtu"],
dev:"ॐ धूमावत्यै नमः",tr:"Oṃ dhūmāvatyai namaḥ",pr:"Om Dhuu-maa-va-tjai Na-ma-ha",
words:"Om — alghääl; Dhūmāvatyai — Dhumavatile, suitsu jumalannale (dhūma — suits); Namaḥ — kummardan.",
trans:"„Ma kummardan Dhumavati ees.“",
expl:"Dhumavati on Mahavidya vana naise kujul, kes ratsutab varesega suitsu keskel. Ta õpetab tühjust, leina ja seda, mis jääb alles, kui kõik ilus on ära põlenud — vaikset tarkust kaotuse järel.",
effect:"Traditsiooni järgi aitab mantra leppida kaotusega ja leida rahu tühjuses. Lauljad kirjeldavad vaikset, ausat rahunemist.",
use:"Leina ja kaotuse ajal, õhtul, lahtilaskmiseks, vaikuse otsimiseks.",
how:"Kuula või korda väga pehmelt 27 korda õhtul; ära kiirusta.",
story:"Dhumavati sündis suitsust, mis tõusis pärast seda, kui jumalanna oli Shiva alla neelanud — ta on see, kes jääb, kui kõik muu on läinud."},
{t:"Om Bagalamukhyai Namaha",slug:"om-bagalamukhyai-namaha",g:"Jumalannad · Bagalamukhi (Mahavidya)",cats:["Jumalannad","Kaitse"],needs:["kaitse","julgus"],
dev:"ॐ बगलामुख्यै नमः",tr:"Oṃ bagalāmukhyai namaḥ",pr:"Om Ba-ga-laa-mukh-jai Na-ma-ha",
words:"Om — alghääl; Bagalāmukhyai — Bagalamukhile, kurgu näoga jumalannale; Namaḥ — kummardan. Tema seemnehääl on Hleem.",
trans:"„Ma kummardan Bagalamukhi ees.“",
expl:"Bagalamukhi on Mahavidya kollases riides, kes hoiab ühe käega vaenlase keelt ja teisega tõstab nuia. Traditsioonis peatab ta kurja kõne ja vaenulikkuse — sõnad, mis haavavad, jäävad tema ees seisma.",
effect:"Traditsiooni järgi annab mantra kaitset kurjade sõnade ja vaenulikkuse eest ning vaikset kindlust. Lauljad kirjeldavad rahu, nagu torm jääks seisma.",
use:"Kaitseks, kui keegi räägib sinust halvasti või vaenulikult; julguseks ja rahuks.",
how:"Kuula või korda 27 või 108 korda kindlalt; seemnehäälega kuju: Om Hleem Bagalamukhyai Namaha.",
story:"Lugu räägib tormist, mis ähvardas maailma uputada, kuni Bagalamukhi tõusis kurkumijärvest ja peatas selle ühe pilguga."},
{t:"Om Matangyai Namaha",slug:"om-matangyai-namaha",g:"Jumalannad · Matangi (Mahavidya)",cats:["Jumalannad","Tarkus"],needs:["tarkus","rahu"],
dev:"ॐ मातङ्ग्यै नमः",tr:"Oṃ mātaṅgyai namaḥ",pr:"Om Maa-tang-jai Na-ma-ha",
words:"Om — alghääl; Mātaṅgyai — Matangile; Namaḥ — kummardan.",
trans:"„Ma kummardan Matangi ees.“",
expl:"Matangi on Mahavidya, Saraswati tantriline kuju: sõna, muusika ja kunsti jumalanna, kes istub papagoiga ja veenaga. Ta õpetab, et ka tavaline, igapäevane kõne võib olla püha.",
effect:"Traditsiooni järgi avab mantra kõne, muusika ja loovuse ning annab sõnadele jõu. Lauljad kirjeldavad voolavat inspiratsiooni.",
use:"Laulmise, kirjutamise ja kõnelemise eel; tarkuse ja kunsti jaoks.",
how:"Kuula või korda 27 või 108 korda meloodiliselt, hommikul või loomise eel.",
story:"Matangi nimi on seotud elevandiga ja metsaga — ta on jumalanna, kes elab ka väljaspool templit, rahva keskel."},
{t:"Om Kamalayai Namaha",slug:"om-kamalayai-namaha",g:"Jumalannad · Kamala (Mahavidya)",cats:["Jumalannad","Küllus"],needs:["küllus","rahu","õhtu"],
dev:"ॐ कमलायै नमः",tr:"Oṃ kamalāyai namaḥ",pr:"Om Ka-ma-laa-jai Na-ma-ha",
words:"Om — alghääl; Kamalāyai — Kamalale, lootosjumalannale (kamala — lootos); Namaḥ — kummardan.",
trans:"„Ma kummardan Kamala ees.“",
expl:"Kamala on Mahavidyade hulgas Lakshmi kuju: külluse, ilu ja õnne jumalanna lootosel, elevandid valavad tema peale vett. Ta on kümne Mahavidya seas kõige pehmem ja säravam.",
effect:"Traditsiooni järgi kutsub mantra ellu küllust, tänulikkust ja kodurahu. Lauljad kirjeldavad sooja rahulolu.",
use:"Külluse ja tänulikkuse jaoks, kodu õnnistamiseks, õhtul ja reedel.",
how:"Kuula või korda pehmelt 27 või 108 korda; mõtle tänuga sellele, mis juba on.",
story:"Kamala tõusis piimamerest koos Lakshmiga — lootos, mis õitseb puhtana ka mudases vees."},
{t:"Om Lalitayai Namaha",slug:"om-lalitayai-namaha",g:"Jumalannad · Lalita Tripura Sundari (Mahavidya)",cats:["Jumalannad","Tarkus","Küllus"],needs:["rahu","tarkus","küllus"],
dev:"ॐ ललितायै नमः",tr:"Oṃ lalitāyai namaḥ",pr:"Om La-li-taa-jai Na-ma-ha",
words:"Om — alghääl; Lalitāyai — Lalitale, mängivale ja kaunile; Namaḥ — kummardan. Tema seemnehääled on Aim Kleem Sauh.",
trans:"„Ma kummardan Lalita ees.“",
expl:"Lalita Tripura Sundari on Mahavidyade kuninganna, kolme maailma kaunitar, kelle tuhat nime on kirjas Lalita Sahasranamas. Tema mäng (lila) on kogu maailm ja tema naeratus on tarkus.",
effect:"Traditsiooni järgi äratab mantra ilu, armastuse ja selge tarkuse. Lauljad kirjeldavad pehmet sära ja rõõmu.",
use:"Tarkuse, ilu ja armastuse jaoks; hommikul ja õhtul; loovuse eel.",
how:"Kuula või korda 27 või 108 korda väga pehmelt, naeratusega.",
story:"Lalita võitis deemon Bhandasura ja valitseb Shri Chakras, püha geomeetria keskel, kus kõik jumalannad tema ümber istuvad."},
{t:"Dasha Mahavidya — kümne tarkusejumalanna nimed",slug:"dasha-mahavidya-nama",g:"Jumalannad · kümme Mahavidyat",cats:["Jumalannad","Kaitse","Tarkus"],needs:["kaitse","tarkus","julgus"],
dev:"काली तारा महाविद्या षोडशी भुवनेश्वरी । भैरवी छिन्नमस्ता च विद्या धूमावती तथा ॥ बगला सिद्धविद्या च मातङ्गी कमलात्मिका । एता दश महाविद्याः सिद्धविद्याः प्रकीर्तिताः ॥",tr:"Kālī Tārā Mahāvidyā Ṣoḍaśī Bhuvaneśvarī, Bhairavī Chinnamastā ca Vidyā Dhūmāvatī tathā, Bagalā Siddhavidyā ca Mātaṅgī Kamalātmikā, etā daśa Mahāvidyāḥ Siddhavidyāḥ prakīrtitāḥ",pr:"Kaa-lii Taa-raa Ma-haa-vid-jaa Šoo-da-šii Bhu-va-neeš-va-rii — Bhai-ra-vii Tšin-na-mas-taa tša Vid-jaa Dhuu-maa-va-tii ta-thaa — Ba-ga-laa Sid-dha-vid-jaa tša Maa-tan-gii Ka-ma-laat-mi-kaa — ee-taa da-ša Ma-haa-vid-jaah Sid-dha-vid-jaah pra-kiir-ti-taah",
words:"Kālī, Tārā, Ṣoḍaśī (Tripura Sundari), Bhuvaneśvarī, Bhairavī, Chinnamastā, Dhūmāvatī, Bagalā (Bagalamukhi), Mātaṅgī, Kamalātmikā (Kamala) — kümme nime; daśa — kümme; Mahāvidyāḥ — suured tarkused; prakīrtitāḥ — kuulutatud, nimetatud.",
trans:"„Kali, Tara, Shodashi, Bhuvaneshvari, Bhairavi, Chinnamasta, Dhumavati, Bagala, Matangi ja Kamala — need on kümme Mahavidyat, suurt tarkust.“",
expl:"See värss loetleb kümme Mahavidyat, jumalanna kümme suurt kuju, kellest igaüks õpetab ühte tarkust: aega, päästmist, ilu, ruumi, tuld, ohverdust, tühjust, vaikust, sõna ja küllust. Nende nimede laulmine on nagu kõigi kümne kutsumine korraga.",
effect:"Traditsiooni järgi toob nimede kordamine kaitse ja terviklikkuse tunde — kõik jumalanna jõud korraga. Lauljad kirjeldavad aukartust ja jõudu.",
use:"Kaitseks, julguseks, jumalanna austamiseks, Navaratri ajal.",
how:"Kuula laulu või korda värssi 9 või 27 korda aeglaselt, iga nime juures hetkeks peatudes.",
story:"Kui Shiva tahtis lahkuda, ilmus Parvati tema ette kümne kujuna igas suunas — Shiva mõistis, et jumalanna on kõikjal, ja jäi."},
{t:"Durga Gayatri mantra",slug:"durga-gayatri",g:"Jumalannad · Durga Gayatri",cats:["Jumalannad","Kaitse","Tarkus"],needs:["kaitse","tarkus","hommik"],
dev:"ॐ कात्यायन्यै विद्महे कन्यकुमार्यै धीमहि । तन्नो दुर्गिः प्रचोदयात् ॥",tr:"Oṃ kātyāyanyai vidmahe kanyakumāryai dhīmahi, tanno durgiḥ pracodayāt",pr:"Om Kaa-tjaa-ja-njai Vid-ma-he — Kan-ja-ku-maa-rjai Dhii-ma-hi — Tan-noo Dur-gih Pra-tšoo-da-jaat",
words:"Kātyāyanyai — Katyayanile, Durga kujule; vidmahe — me tunneme, teame; Kanyakumāryai — jumalikule neitsile; dhīmahi — me mõtiskleme; tannaḥ — see meie; Durgiḥ — Durga; pracodayāt — ergutagu, juhtigu (mõistust).",
trans:"„Me tunneme Katyayanit, mõtiskleme jumaliku neitsi üle — juhtigu Durga meie mõistust.“",
expl:"Gayatri vormis palve Durgale: sama kolmeosaline raam nagu päikese Gayatris (teame — mõtiskleme — juhtigu), aga pöördutud jumalanna poole. Katyayani on Durga kuju, kes sündis tark Katyayana juurde.",
effect:"Traditsiooni järgi annab mantra kaitset koos selge mõistusega. Lauljad kirjeldavad kindlat ja valgustatud tunnet.",
use:"Hommikul, kaitse ja tarkuse jaoks, Navaratri kuuendal päeval Katyayani auks.",
how:"Kuula või korda 27 või 108 korda hommikul, iga rida ühe hingetõmbega.",
story:"Katyayani võitis pühvli-deemon Mahishasura — seepärast kutsutakse teda kaitsjaks, kes kuuleb palvet kiiresti."},
{t:"Lakshmi Gayatri mantra",slug:"lakshmi-gayatri",g:"Jumalannad · Lakshmi Gayatri",cats:["Jumalannad","Küllus"],needs:["küllus","õhtu","tarkus"],
dev:"ॐ महालक्ष्म्यै च विद्महे विष्णुपत्न्यै च धीमहि । तन्नो लक्ष्मीः प्रचोदयात् ॥",tr:"Oṃ mahālakṣmyai ca vidmahe viṣṇupatnyai ca dhīmahi, tanno lakṣmīḥ pracodayāt",pr:"Om Ma-haa-lakš-mjai tša Vid-ma-he — Viš-nu-pat-njai tša Dhii-ma-hi — Tan-noo Lakš-miih Pra-tšoo-da-jaat",
words:"Mahālakṣmyai — suurele Lakshmile; ca — ja; vidmahe — me tunneme; Viṣṇupatnyai — Vishnu kaasale; dhīmahi — me mõtiskleme; tannaḥ — see meie; Lakṣmīḥ — Lakshmi; pracodayāt — juhtigu.",
trans:"„Me tunneme suurt Lakshmit, mõtiskleme Vishnu kaasa üle — juhtigu Lakshmi meie mõistust.“",
expl:"Gayatri vormis palve Lakshmile ühendab külluse ja tarkuse: palutakse mitte ainult rikkust, vaid ka mõistust seda hästi kasutada ja jagada.",
effect:"Traditsiooni järgi kutsub mantra küllust koos tänulikkuse ja selge peaga. Lauljad kirjeldavad soojust ja rahulolu.",
use:"Külluse ja kodu õnne jaoks, õhtul küünlavalgel, reedel ja Diwali ajal.",
how:"Kuula või korda 21, 27 või 108 korda õhtul pehmelt.",
story:"Lakshmi valis piimamerest tõustes Vishnu — küllus ja maailma hoidmine kuuluvad kokku, ütleb lugu."},
{t:"Saraswati Gayatri mantra",slug:"saraswati-gayatri",g:"Jumalannad · Saraswati Gayatri",cats:["Jumalannad","Tarkus"],needs:["tarkus","hommik"],
dev:"ॐ सरस्वत्यै च विद्महे ब्रह्मपुत्र्यै च धीमहि । तन्नो देवी प्रचोदयात् ॥",tr:"Oṃ sarasvatyai ca vidmahe brahmaputryai ca dhīmahi, tanno devī pracodayāt",pr:"Om Sa-ras-va-tjai tša Vid-ma-he — Brah-ma-put-rjai tša Dhii-ma-hi — Tan-noo Dee-vii Pra-tšoo-da-jaat",
words:"Sarasvatyai — Saraswatile; vidmahe — me tunneme; Brahmaputryai — Brahma tütrele; dhīmahi — me mõtiskleme; tannaḥ — see meie; Devī — jumalanna; pracodayāt — juhtigu.",
trans:"„Me tunneme Saraswatit, mõtiskleme Brahma tütre üle — juhtigu jumalanna meie mõistust.“",
expl:"Gayatri vormis palve Saraswatile, tarkuse, kõne ja muusika jumalannale. Teine tuntud kuju algab sõnadega Om Vagdevyai Cha Vidmahe — kõnejumalannale. Mõlemad paluvad sama: selget mõistust.",
effect:"Traditsiooni järgi selgitab mantra mõtet ja aitab õppimisel keskenduda. Lauljad kirjeldavad kerget, selget pead.",
use:"Õppimise, kirjutamise, laulmise ja esinemise eel; hommikul.",
how:"Kuula või korda 27 või 108 korda hommikul või õppimise eel.",
story:"Saraswati andis traditsiooni järgi inimestele kõne ja kirja — seepärast pannakse raamatud tema pidupäeval tema ette."},
{t:"Rudra Gayatri mantra (Shiva Gayatri)",slug:"rudra-gayatri",g:"Shiva · Rudra Gayatri",cats:["Shiva","Tarkus","Rahu"],needs:["tarkus","rahu","hommik"],
dev:"ॐ तत्पुरुषाय विद्महे महादेवाय धीमहि । तन्नो रुद्रः प्रचोदयात् ॥",tr:"Oṃ tatpuruṣāya vidmahe mahādevāya dhīmahi, tanno rudraḥ pracodayāt",pr:"Om Tat-pu-ru-šaa-ja Vid-ma-he — Ma-haa-dee-vaa-ja Dhii-ma-hi — Tan-noo Rud-rah Pra-tšoo-da-jaat",
words:"Tatpuruṣāya — sellele kõrgeimale olendile; vidmahe — me tunneme; Mahādevāya — suurele jumalale; dhīmahi — me mõtiskleme; tannaḥ — see meie; Rudraḥ — Rudra, Shiva äge kuju; pracodayāt — juhtigu.",
trans:"„Me tunneme kõrgeimat olendit, mõtiskleme suure jumala üle — juhtigu Rudra meie mõistust.“",
expl:"Rudra Gayatri on pärit Mahanarayana upanišadist ja on üks vanimaid jumaluse Gayatrisid. Rudra on Shiva vana nimi — tormi ja tervendamise jumal korraga.",
effect:"Traditsiooni järgi annab mantra sügava rahu ja selge mõistuse. Lauljad kirjeldavad vaikset, mägist kindlust.",
use:"Hommikul, tarkuse ja rahu jaoks, esmaspäeval Shiva päeval.",
how:"Kuula või korda 27 või 108 korda aeglaselt, iga rida ühe hingetõmbega.",
story:"Veedades on Rudra see, kelle poole pöördutakse nii kaitseks tormi eest kui ka tervendamise palvega — äge ja õrn korraga."},
{t:"Vishnu Gayatri mantra",slug:"vishnu-gayatri",g:"Vishnu Gayatri",cats:["Vishnu/Krishna","Rahu","Tarkus"],needs:["rahu","tarkus","hommik"],
dev:"ॐ नारायणाय विद्महे वासुदेवाय धीमहि । तन्नो विष्णुः प्रचोदयात् ॥",tr:"Oṃ nārāyaṇāya vidmahe vāsudevāya dhīmahi, tanno viṣṇuḥ pracodayāt",pr:"Om Naa-raa-ja-naa-ja Vid-ma-he — Vaa-su-dee-vaa-ja Dhii-ma-hi — Tan-noo Viš-nuh Pra-tšoo-da-jaat",
words:"Nārāyaṇāya — Narayanale, algvetel puhkajale; vidmahe — me tunneme; Vāsudevāya — Vasudevale, kõigis elavale; dhīmahi — me mõtiskleme; tannaḥ — see meie; Viṣṇuḥ — Vishnu; pracodayāt — juhtigu.",
trans:"„Me tunneme Narayanat, mõtiskleme Vasudeva üle — juhtigu Vishnu meie mõistust.“",
expl:"Gayatri vormis palve Vishnule, maailma hoidjale. Narayana ja Vasudeva on Vishnu nimed, mis meenutavad: jumalik puhkab algvetel ja elab igas südames korraga.",
effect:"Traditsiooni järgi annab mantra rahu, kaitset ja tunde, et lauljat hoitakse. Lauljad kirjeldavad sooja turvatunnet.",
use:"Hommikul, rahu ja kaitse jaoks, neljapäeval ja Ekadashi päevadel.",
how:"Kuula või korda 27 või 108 korda pehmelt ja ühtlaselt.",
story:"Vishnu puhkab piimamerel madu Ananta peal ja ärkab igal ajastul maailma hoidma — tema rahu ongi tema jõud."},
{t:"Krishna Gayatri mantra",slug:"krishna-gayatri",g:"Krishna Gayatri",cats:["Vishnu/Krishna","Tarkus"],needs:["tarkus","rahu","hommik"],
dev:"ॐ देवकीनन्दनाय विद्महे वासुदेवाय धीमहि । तन्नः कृष्णः प्रचोदयात् ॥",tr:"Oṃ devakīnandanāya vidmahe vāsudevāya dhīmahi, tannaḥ kṛṣṇaḥ pracodayāt",pr:"Om Dee-va-kii-nan-da-naa-ja Vid-ma-he — Vaa-su-dee-vaa-ja Dhii-ma-hi — Tan-nah Kriš-nah Pra-tšoo-da-jaat",
words:"Devakīnandanāya — Devaki pojale, rõõmu toojale; vidmahe — me tunneme; Vāsudevāya — Vasudevale; dhīmahi — me mõtiskleme; tannaḥ — see meie; Kṛṣṇaḥ — Krishna; pracodayāt — juhtigu.",
trans:"„Me tunneme Devaki poega, mõtiskleme Vasudeva üle — juhtigu Krishna meie mõistust.“",
expl:"Gayatri vormis palve Krishnale ühendab lapse rõõmu ja jumaliku tarkuse. Krishna on korraga Devaki poeg, karjapoiss flöödiga ja Bhagavad Gita õpetaja.",
effect:"Traditsiooni järgi äratab mantra rõõmu koos selge mõistusega. Lauljad kirjeldavad kerget südant ja naeratust.",
use:"Hommikul, tarkuse ja rõõmu jaoks, Janmashtami ja Ekadashi ajal.",
how:"Kuula või korda 27 või 108 korda meloodiliselt, hommikul või õhtul.",
story:"Krishna sündis vanglas Devaki pojana ja kasvas karjaste keskel — lugu sellest, et jumalik tuleb kõige lihtsamasse kohta."},
{t:"Ganesha Gayatri mantra",slug:"ganesha-gayatri",g:"Ganesha Gayatri",cats:["Tarkus","Kaitse","Hommik"],needs:["tarkus","kaitse","hommik"],
dev:"ॐ एकदन्ताय विद्महे वक्रतुण्डाय धीमहि । तन्नो दन्तिः प्रचोदयात् ॥",tr:"Oṃ ekadantāya vidmahe vakratuṇḍāya dhīmahi, tanno dantiḥ pracodayāt",pr:"Om Ee-ka-dan-taa-ja Vid-ma-he — Vak-ra-tun-daa-ja Dhii-ma-hi — Tan-noo Dan-tih Pra-tšoo-da-jaat",
words:"Ekadantāya — ühekihvalisele; vidmahe — me tunneme; Vakratuṇḍāya — kõvera londiga; dhīmahi — me mõtiskleme; tannaḥ — see meie; Dantiḥ — kihvaga jumal, Ganesha; pracodayāt — juhtigu.",
trans:"„Me tunneme ühekihvalist, mõtiskleme kõvera londiga jumala üle — juhtigu Ganesha meie mõistust.“",
expl:"Gayatri vormis palve Ganeshale on kirjas Ganapati Atharvashirsha upanišadis. Ganesha on takistuste eemaldaja ja tarkuse jumal — see mantra palub mõlemat korraga.",
effect:"Traditsiooni järgi avab mantra tee ja selgitab mõistust enne uut algust. Lauljad kirjeldavad kergust ja kindlust.",
use:"Uue alguse, õppimise, reisi ja töö eel; hommikul ja kolmapäeval.",
how:"Kuula või korda 27 või 108 korda hommikul rõõmsa, kindla häälega.",
story:"Ganesha murdis oma kihva, et kirjutada Mahabharata üles — tarkus, mis annab endast osa teiste heaks."},
{t:"Hanuman Gayatri mantra",slug:"hanuman-gayatri",g:"Hanuman Gayatri",cats:["Kaitse","Tarkus"],needs:["julgus","tarkus","hommik"],
dev:"ॐ आञ्जनेयाय विद्महे वायुपुत्राय धीमहि । तन्नो हनुमत् प्रचोदयात् ॥",tr:"Oṃ āñjaneyāya vidmahe vāyuputrāya dhīmahi, tanno hanumat pracodayāt",pr:"Om Aan-dža-nee-jaa-ja Vid-ma-he — Vaa-ju-put-raa-ja Dhii-ma-hi — Tan-noo Ha-nu-mat Pra-tšoo-da-jaat",
words:"Āñjaneyāya — Anjana pojale; vidmahe — me tunneme; Vāyuputrāya — tuule pojale; dhīmahi — me mõtiskleme; tannaḥ — see meie; Hanumat — Hanuman; pracodayāt — juhtigu.",
trans:"„Me tunneme Anjana poega, mõtiskleme tuule poja üle — juhtigu Hanuman meie mõistust.“",
expl:"Gayatri vormis palve Hanumanile, jõu, julguse ja pühendumuse jumalale. Tuule poeg liigub kiiresti ja aitab alati — mantra palub tema jõudu koos selge peaga.",
effect:"Traditsiooni järgi annab mantra jõudu, julgust ja vastupidavust. Lauljad kirjeldavad energiat ja tegutsemistahet.",
use:"Julguseks, raske töö eel, hommikul ja teisipäeval Hanumani päeval.",
how:"Kuula või korda 27 või 108 korda energiliselt, hommikul.",
story:"Hanuman hüppas üle ookeani ja tõi terve mäe, kui ravimtaime ei tundnud — pühendumus, mis ei jäta pooleli."},
{t:"Om Hreem Namah Shivaya",slug:"om-hreem-namah-shivaya",g:"Shiva · südame seemnehäälega",cats:["Shiva","Rahu"],needs:["rahu","õhtu","kaitse"],
dev:"ॐ ह्रीं नमः शिवाय",tr:"Oṃ hrīṃ namaḥ śivāya",pr:"Om Hriim Na-mah Ši-vaa-ja",
words:"Om — alghääl; Hrīṃ — südame ja Shakti seemnehääl; Namaḥ — kummardan; Śivāya — Shivale.",
trans:"„Ma kummardan Shiva ees südame seemnehäälega.“",
expl:"Tuntud Shiva mantra Hreem silbiga: Shakti ja Shiva koos, süda ja vaikus korraga. Hreem soojendab mantrat ja teeb selle isiklikumaks, nagu sosin südames.",
effect:"Traditsiooni järgi rahustab mantra meele ja soojendab südant. Lauljad kirjeldavad vaikset, kandvat rahu.",
use:"Rahuks, õhtul, koos hingamisega, südame rahustamiseks.",
how:"Kuula või korda 27 või 108 korda pehmelt, Hreem pikalt kõlama jättes, käsi südame peal.",
story:"Shiva ja Shakti on lahutamatud nagu tuli ja kuumus — Hreem on nende ühenduse heli."},
{t:"Karpur Gauram — Shiva palve",slug:"karpur-gauram",g:"Shiva · palve",cats:["Shiva","Rahu"],needs:["rahu","õhtu"],
dev:"कर्पूरगौरं करुणावतारं संसारसारं भुजगेन्द्रहारम् । सदा वसन्तं हृदयारविन्दे भवं भवानीसहितं नमामि ॥",tr:"Karpūragauraṃ karuṇāvatāraṃ saṃsārasāraṃ bhujagendrahāram, sadā vasantaṃ hṛdayāravinde bhavaṃ bhavānīsahitaṃ namāmi",pr:"Kar-puu-ra-gau-ram ka-ru-naa-va-taa-ram — sam-saa-ra-saa-ram bhu-dža-gen-dra-haa-ram — sa-daa va-san-tam hri-da-jaa-ra-vin-dee — bha-vam bha-vaa-nii-sa-hi-tam na-maa-mi",
words:"Karpūragauraṃ — kamprivalget; karuṇāvatāraṃ — kaastunde kehastust; saṃsārasāraṃ — maailma tuuma; bhujagendrahāram — maokuninga keega; sadā vasantaṃ — alati elavat; hṛdayāravinde — südame lootoses; bhavaṃ — Bhava, Shivat; bhavānīsahitaṃ — koos Bhavaniga (Parvati); namāmi — ma kummardan.",
trans:"„Kummardan Shivat, kamprivalget kaastunde kehastust, maailma tuuma, maokee kandjat, kes elab alati südame lootoses koos Bhavaniga.“",
expl:"See Shiva palve lauldakse sageli aarti ja puja lõpus. Shiva on siin mitte äge hävitaja, vaid valge, puhas ja kaastundlik — ja ta ei ela ainult Kailase mäel, vaid laulja enda südames.",
effect:"Traditsiooni järgi jätab palve meele rahulikuks ja südame soojaks. Lauljad kirjeldavad vaikset tänulikkust.",
use:"Õhtul, palve lõpetamiseks, rahuks ja tänulikkuseks.",
how:"Kuula laulu või korda värssi 3, 9 või 27 korda aeglaselt õhtul.",
story:"Palve seostatakse Shiva Yajurveda traditsiooniga ja seda lauldakse templis iga päev aarti lõpus."},
{t:"Achyutam Keshavam Krishna Damodaram",slug:"achyutam-keshavam",g:"Krishna ja Rama · bhajan",cats:["Vishnu/Krishna","Rahu"],needs:["rahu","õhtu","hommik"],
dev:"अच्युतं केशवं कृष्ण दामोदरम् । राम नारायणं जानकीवल्लभम् ॥",tr:"Acyutaṃ keśavaṃ kṛṣṇa dāmodaram, rāma nārāyaṇaṃ jānakīvallabham",pr:"A-tšu-tam Kee-ša-vam Kriš-na Daa-moo-da-ram — Raa-ma Naa-raa-ja-nam Džaa-na-kii-val-la-bham",
words:"Acyutaṃ — eksimatut, kunagi mitte langevat; Keśavaṃ — Keshavat; Kṛṣṇa — Krishnat; Dāmodaram — köiega seotud (ema Yashoda köis); Rāma — Ramat; Nārāyaṇaṃ — Narayanat; Jānakīvallabham — Janaki (Sita) armastatut.",
trans:"„Achyuta, Keshava, Krishna, Damodara; Rama, Narayana, Janaki armastatu.“ — nimede rida, mis kutsub jumalikku kõigi tema nimedega.",
expl:"See bhajan loetleb Vishnu ja Krishna nimesid üksteise järel nagu pärlikee. Iga nimi on lugu: Damodara on laps, kelle ema köiega kinni sidus; Janakivallabha on Rama, Sita armastatu.",
effect:"Traditsiooni järgi täidab nimede laulmine südame rõõmu ja rahuga. Lauljad kirjeldavad sooja, kodust tunnet.",
use:"Õhtul ja hommikul, koos laulmiseks, südame rõõmuks.",
how:"Kuula bhajanit ja ümise kaasa või korda 9 või 27 korda meloodiaga.",
story:"Bhajan on tuntud Meera Bai traditsioonist — pühak, kes laulis Krishna nime kogu elu ja kelle laulud elavad siiani."},
{t:"Om Achyutaya Namah Anantaya Govindaya",slug:"om-achyutaya-anantaya-govindaya",g:"Vishnu · kolm nime",cats:["Vishnu/Krishna","Rahu","Kaitse"],needs:["rahu","kaitse","õhtu"],
dev:"ॐ अच्युताय नमः ॐ अनन्ताय नमः ॐ गोविन्दाय नमः",tr:"Oṃ acyutāya namaḥ, oṃ anantāya namaḥ, oṃ govindāya namaḥ",pr:"Om A-tšu-taa-ja Na-mah — Om A-nan-taa-ja Na-mah — Om Goo-vin-daa-ja Na-mah",
words:"Acyutāya — eksimatule; Anantāya — lõpmatule; Govindāya — Govindale, karjaste ja maa kaitsjale; Namaḥ — kummardan.",
trans:"„Kummardan Achyuta, Ananta ja Govinda ees.“",
expl:"Kolm Vishnu nime, mida lauldakse koos: eksimatu, lõpmatu ja Govinda. Traditsioon ütleb, et nende nimede kordamine on ise palve, mis hoiab lauljat.",
effect:"Traditsiooni järgi annab mantra rahu ja kaitset ning tunde, et lauljat kantakse. Lauljad kirjeldavad pehmet turvatunnet.",
use:"Rahuks, kaitseks, õhtul, raskel ajal toe otsimiseks.",
how:"Kuula või korda kolmik 27 või 108 korda pehmelt ja ühtlaselt.",
story:"Achyuta, Ananta ja Govinda on Vishnu tuhande nime hulgas esimesed, mida lapsed õpivad — kolm nime, mis mahuvad südamesse."},
{t:"Annapurna mantra",slug:"annapurna-mantra",g:"Jumalannad · Annapurna",cats:["Jumalannad","Küllus"],needs:["küllus","rahu","hommik"],
dev:"ॐ अन्नपूर्णायै नमः",tr:"Oṃ annapūrṇāyai namaḥ",pr:"Om An-na-puur-naa-jai Na-ma-ha",
words:"Om — alghääl; Annapūrṇāyai — Annapurnale, toidu andjale (anna — toit, pūrṇā — täis, küllane); Namaḥ — kummardan. Pikk kuju: Om Shreem Hreem Kleem Namo Bhagavati Maheshwari Annapurne Svaha.",
trans:"„Ma kummardan Annapurna, toidu emanda ees.“",
expl:"Annapurna on Parvati kuju, kes toidab kogu maailma — ka Shivat ennast. Tema tempel Varanasis on koht, kus keegi ei jää nälga. Mantra õpetab tänulikkust toidu ja selle andja vastu.",
effect:"Traditsiooni järgi kutsub mantra kodu küllust ja tänulikkust iga suutäie eest. Lauljad kirjeldavad soojust ja piisavuse tunnet.",
use:"Enne sööki tänupalvena, kodu külluse jaoks, hommikul köögis.",
how:"Kuula või korda 9 või 27 korda enne sööki või hommikul; tänu mõttes toidu eest.",
story:"Lugu räägib, et Shiva ütles kord, et maailm on illusioon ja toit samuti — siis kadus toit ja Shiva ise tuli Annapurna uksele kausiga, õppides, et ema toit on päris."},
{t:"Kubera mantra",slug:"kubera-mantra",g:"Kubera · aarete valvur",cats:["Küllus","Kaitse"],needs:["küllus","kaitse"],
dev:"ॐ यक्षाय कुबेराय वैश्रवणाय धनधान्याधिपतये धनधान्यसमृद्धिं मे देहि दापय स्वाहा",tr:"Oṃ yakṣāya kuberāya vaiśravaṇāya dhanadhānyādhipataye dhanadhānyasamṛddhiṃ me dehi dāpaya svāhā",pr:"Om Jak-šaa-ja Ku-bee-raa-ja Vai-šra-va-naa-ja — dha-na-dhaan-jaa-dhi-pa-ta-jee — dha-na-dhaan-ja-sa-mrid-dhim mee dee-hi daa-pa-ja Svaa-haa",
words:"Yakṣāya — yakshale, aarete vaimule; Kuberāya — Kuberale; Vaiśravaṇāya — Vaishravanale, tema teisele nimele; dhanadhānyādhipataye — vara ja vilja isandale; samṛddhiṃ — küllust; me dehi — anna mulle; dāpaya — lase anda; svāhā — olgu nii.",
trans:"„Oo Kubera, vara ja vilja isand, anna mulle küllust — olgu nii.“",
expl:"Kubera on aarete valvur ja põhja suuna isand, kelle linn Alaka asub Himaalajas. Mantra palub küllust ausalt ja mõõdukalt — vilja ja vara, et kodu oleks toidetud.",
effect:"Traditsiooni järgi kutsub mantra ellu piisavust ja korrastatud koduasju. Lauljad kirjeldavad rahuliku kindluse tunnet.",
use:"Kodu külluse ja piisavuse jaoks, õhtul, uue töö või ettevõtmise eel.",
how:"Kuula või korda 27 või 108 korda õhtul; pikk mantra, hinga ridade vahel.",
story:"Kubera sai aarded Brahma õnnistusega ja tema sõber on Shiva — rikkus, mis seisab tarkuse kõrval, ütleb lugu."},
{t:"Om Ghrini Suryaya Namaha",slug:"om-ghrini-suryaya-namaha",g:"Surya · päikese sära",cats:["Hommik","Planeedid"],needs:["hommik","julgus"],
dev:"ॐ घृणिः सूर्याय नमः",tr:"Oṃ ghṛṇiḥ sūryāya namaḥ",pr:"Om Ghri-nih Suur-jaa-ja Na-ma-ha",
words:"Om — alghääl; Ghṛṇiḥ — sära, kiirgav kuumus; Sūryāya — Suryale, päikesejumalale; Namaḥ — kummardan.",
trans:"„Ma kummardan särava Surya ees.“",
expl:"See on Surya moola-mantra, päikese juurmantra. Ghrini on päikese kiirte sära — mantra kutsub valgust nii taevast kui ka laulja enda seest.",
effect:"Traditsiooni järgi annab mantra hommikule jõudu, selgust ja julgust. Lauljad kirjeldavad soojust ja ärkamist.",
use:"Hommikul päikesetõusu ajal, pühapäeval, jõu ja selguse jaoks.",
how:"Kuula või korda 27 või 108 korda hommikul näoga valguse poole.",
story:"Surya on nähtav jumal, keda igaüks iga päev näeb — seepärast on tema mantra üks vanimaid hommikupalveid."},
{t:"Om Samudraya Namaha",slug:"om-samudraya-namaha",g:"Elemendid · Samudra (ookean)",cats:["Rahu"],needs:["rahu","õhtu"],
dev:"ॐ समुद्राय नमः",tr:"Oṃ samudrāya namaḥ",pr:"Om Sa-mud-raa-ja Na-ma-ha",
words:"Om — alghääl; Samudrāya — Samudrale, ookeanile (sa — koos, mudrā — pitser; ka „kõigi vete kogu“); Namaḥ — kummardan.",
trans:"„Ma kummardan ookeani ees.“",
expl:"Samudra on ookean, millesse kõik jõed voolavad ja mis ise jääb rahulikuks. Mantra õpetab avarust: võtta vastu kõik, mis tuleb, ja jääda sügavaks ja vaikseks.",
effect:"Traditsiooni järgi rahustab mantra meele nagu laine heli. Lauljad kirjeldavad sügavat, aeglast rahu.",
use:"Rahuks, õhtul, enne und, kui mõtted lainetavad.",
how:"Kuula või korda 27 korda väga aeglaselt, hingamine nagu laine: sisse ja välja ühtlaselt.",
story:"Piimameri, millest tõusid Lakshmi ja Amrita, on Samudra — ookean, kust tuleb nii mürk kui ka nektar, ja Shiva võttis mürgi enda kanda."},
{t:"Om Akashaya Namaha",slug:"om-akashaya-namaha",g:"Elemendid · Akasha (ruum)",cats:["Rahu","Tarkus"],needs:["rahu","tarkus","õhtu"],
dev:"ॐ आकाशाय नमः",tr:"Oṃ ākāśāya namaḥ",pr:"Om Aa-kaa-šaa-ja Na-ma-ha",
words:"Om — alghääl; Ākāśāya — Akashale, ruumile ja taevalaotusele; Namaḥ — kummardan.",
trans:"„Ma kummardan ruumi, kõige kandja ees.“",
expl:"Akasha on viies element: ruum, milles kõik teised elemendid ja helid elavad. Shiva üks kuju on Akasha-linga Chidambaramis — nähtamatu ruum templi keskel.",
effect:"Traditsiooni järgi annab mantra avaruse ja vaikuse tunde. Lauljad kirjeldavad, nagu mõtete vahele tekiks ruumi.",
use:"Rahuks, meditatsiooni alguseks, õhtul, kui pea on täis.",
how:"Kuula või korda 27 korda pehmelt, iga korduse järel hetk vaikust kuulates.",
story:"Chidambaramis näidatakse tühja ruumi kuldkardina taga — jumalik, mida ei saa näha, aga mis kannab kõike."},
{t:"Sarvesham Svastir Bhavatu",slug:"sarvesham-svastir-bhavatu",g:"Rahumantrad · õnnistus",cats:["Rahu"],needs:["rahu","õhtu","hommik"],
dev:"ॐ सर्वेषां स्वस्तिर्भवतु । सर्वेषां शान्तिर्भवतु । सर्वेषां पूर्णं भवतु । सर्वेषां मङ्गलं भवतु ॥",tr:"Oṃ sarveṣāṃ svastir bhavatu, sarveṣāṃ śāntir bhavatu, sarveṣāṃ pūrṇaṃ bhavatu, sarveṣāṃ maṅgalaṃ bhavatu",pr:"Om Sar-vee-šaam Svas-tir Bha-va-tu — Sar-vee-šaam Šaan-tir Bha-va-tu — Sar-vee-šaam Puur-nam Bha-va-tu — Sar-vee-šaam Man-ga-lam Bha-va-tu",
words:"Sarveṣāṃ — kõigile; svastiḥ — heaolu, õnn; śāntiḥ — rahu; pūrṇam — täius; maṅgalam — õnnistus, hea enne; bhavatu — saagu, olgu.",
trans:"„Olgu kõigil heaolu, olgu kõigil rahu, olgu kõigil täius, olgu kõigil õnnistus.“",
expl:"See õnnistuspalve ei palu midagi ainult lauljale, vaid kõigile korraga — nelja head asja: heaolu, rahu, täiust ja õnnistust. Seda lauldakse palvete ja koosolekute lõpus.",
effect:"Traditsiooni järgi avab mantra südame ja saadab hea soovi maailma. Lauljad kirjeldavad soojust ja ühendust.",
use:"Palve lõpetamiseks, õhtul, teistele head soovides, hommikul päeva õnnistamiseks.",
how:"Kuula laulu või korda 3 või 9 korda pehmelt, käed südame ees.",
story:"Svastika märk, mille nimi tuleb sõnast svasti, on selle palve märk — heaolu ja õnne sümbol tuhandeid aastaid."},
{t:"Om Sarve Bhavantu Sukhinah",slug:"om-sarve-bhavantu-sukhinah",g:"Rahumantrad · õnnistus",cats:["Rahu"],needs:["rahu","õhtu"],
dev:"ॐ सर्वे भवन्तु सुखिनः । सर्वे सन्तु निरामयाः । सर्वे भद्राणि पश्यन्तु । मा कश्चिद्दुःखभाग्भवेत् ॥ ॐ शान्तिः शान्तिः शान्तिः ॥",tr:"Oṃ sarve bhavantu sukhinaḥ, sarve santu nirāmayāḥ, sarve bhadrāṇi paśyantu, mā kaścid duḥkhabhāg bhavet, oṃ śāntiḥ śāntiḥ śāntiḥ",pr:"Om Sar-vee Bha-van-tu Suk-hi-nah — Sar-vee San-tu Ni-raa-ma-jaah — Sar-vee Bhad-raa-ni Paš-jan-tu — Maa Kaš-tšid Duh-kha-bhaag Bha-vet — Om Šaan-ti Šaan-ti Šaan-ti",
words:"Sarve — kõik; bhavantu — saagu; sukhinaḥ — õnnelikuks; santu — olgu; nirāmayāḥ — vaevusteta, terved; bhadrāṇi — head, õnnistust; paśyantu — nägu; mā kaścit — mitte keegi; duḥkhabhāk — kannatuse osaline; bhavet — saagu; śāntiḥ — rahu.",
trans:"„Olgu kõik õnnelikud, olgu kõik vaevusteta, nähku kõik head, ärgu keegi kannatagu. Om, rahu, rahu, rahu.“",
expl:"Üks armastatumaid rahupalveid, mida lauldakse õppimise ja palve lõpus. See soovib head kõigile eranditult — ka neile, keda laulja ei tunne.",
effect:"Traditsiooni järgi pehmendab palve südant ja annab rahu. Lauljad kirjeldavad sooja, avarat tunnet.",
use:"Õhtul, palve lõpetamiseks, kaastunde jaoks, teistele head soovides.",
how:"Kuula laulu või korda 3 või 9 korda aeglaselt, lõpus kolm Shantit järjest vaiksemaks.",
story:"Palve juured on upanišadide traditsioonis, kus õpetaja ja õpilane lõpetasid õppimise alati kõigi heaolu sooviga."},
{t:"Karagre Vasate Lakshmi — hommikupalve",slug:"karagre-vasate-lakshmi",g:"Hommikupalve · Lakshmi, Saraswati, Govinda",cats:["Hommik","Küllus","Tarkus"],needs:["hommik","küllus","tarkus"],
"om-bagalamukhyai-namaha":{id:"jg9Se3jzFZM",title:"Bagalamukhi mantra 108 korda",by:"Musinara"},
"om-matangyai-namaha":{id:"n-f67upxiPg",title:"Om Matangyai Namah — Matangi Mahavidya laul",by:"The Divine Shakti"},
"om-bhuvaneshvaryai-namaha":{id:"s3ic18tZ8fw",title:"Bhuvaneshvari Stuti — sanskriti laul",by:"Dinesh Deckker · Dinsu Spiritual"},
"om-kamalayai-namaha":{id:"C2Mo8hq0w5w",title:"Kamala seemnemantra 108 korda",by:"Musinara"},
dev:"कराग्रे वसते लक्ष्मीः करमध्ये सरस्वती । करमूले तु गोविन्दः प्रभाते करदर्शनम् ॥",tr:"Karāgre vasate lakṣmīḥ karamadhye sarasvatī, karamūle tu govindaḥ prabhāte karadarśanam",pr:"Ka-raa-gree Va-sa-tee Lakš-miih — Ka-ra-madh-jee Sa-ras-va-tii — Ka-ra-muu-lee tu Goo-vin-dah — Pra-bhaa-tee Ka-ra-dar-ša-nam",
words:"Karāgre — käe otsas, sõrmeotstes; vasate — elab; Lakṣmīḥ — Lakshmi; karamadhye — peopesa keskel; Sarasvatī — Saraswati; karamūle — käe juures, randme juures; Govindaḥ — Govinda; prabhāte — koidikul; karadarśanam — käte vaatamine.",
trans:"„Sõrmeotstes elab Lakshmi, peopesa keskel Saraswati, käe juures Govinda — koidikul vaatan oma käsi.“",
expl:"Hommikupalve, mida öeldakse ärgates oma peopesasid vaadates: küllus, tarkus ja jumalik kaitse on juba sinu enda kätes. Päev algab tänulikkusega selle eest, mida käed suudavad teha.",
effect:"Traditsiooni järgi alustab palve päeva tänulikkuse ja kindlusega. Lauljad kirjeldavad sooja, ärksat tunnet.",
use:"Igal hommikul ärgates, enne voodist tõusmist, päeva õnnistamiseks.",
how:"Ärgates vaata oma peopesasid ja kuula või ütle palve 1 või 3 korda rahulikult.",
story:"Palve on pärit Vishnu Purana traditsioonist ja seda õpetatakse lastele esimeseks hommikupalveks — käed on esimene tempel."},
{t:"Shubham Karoti ja Deepa Jyoti — õhtulambi palve",slug:"deepam-jyoti-parabrahma",g:"Õhtupalve · lamp",cats:["Rahu"],needs:["õhtu","rahu","kaitse"],
dev:"शुभं करोति कल्याणमारोग्यं धनसम्पदा । शत्रुबुद्धिविनाशाय दीपज्योतिर्नमोऽस्तु ते ॥ दीपज्योतिः परब्रह्म दीपज्योतिर्जनार्दनः । दीपो हरतु मे पापं दीपज्योतिर्नमोऽस्तु ते ॥",tr:"Śubhaṃ karoti kalyāṇam ārogyaṃ dhanasampadā, śatrubuddhivināśāya dīpajyotir namo'stu te. Dīpajyotiḥ parabrahma dīpajyotir janārdanaḥ, dīpo haratu me pāpaṃ dīpajyotir namo'stu te",pr:"Šu-bham Ka-roo-ti Kal-jaa-nam Aa-roo-gjam Dha-na-sam-pa-daa — Šat-ru-bud-dhi-vi-naa-šaa-ja Dii-pa-džjoo-tir Na-moos-tu tee — Dii-pa-džjoo-tih Pa-ra-brah-ma Dii-pa-džjoo-tir Dža-naar-da-nah — Dii-poo Ha-ra-tu mee Paa-pam Dii-pa-džjoo-tir Na-moos-tu tee",
words:"Śubhaṃ — head, õnnistust; karoti — teeb, toob; kalyāṇam — heaolu; ārogyam — tervist ja vaevusteta olekut; dhanasampadā — küllust; śatrubuddhivināśāya — vaenuliku meele hajutamiseks; dīpajyotiḥ — lambi valgus; namo'stu te — kummardus sulle; parabrahma — kõrgeim; janārdanaḥ — Janardana, Vishnu; haratu me pāpam — võtku ära mu eksimused.",
trans:"„Lambi valgus toob head, heaolu ja küllust ning hajutab vaenuliku meele — kummardan sind, lambi valgus. Lambi valgus on kõrgeim, lambi valgus on Janardana; võtku lamp ära mu eksimused — kummardan sind, lambi valgus.“",
expl:"Õhtupalve, mida öeldakse küünalt või lampi süüdates. Väike leek on siin kogu valguse sümbol: nagu lamp hajutab toa pimeduse, hajutab palve meele pimeduse.",
effect:"Traditsiooni järgi toob palve õhtusse rahu, kaitse ja tänulikkuse. Lauljad kirjeldavad sooja, kodust vaikust.",
use:"Õhtul küünalt süüdates, päeva lõpetamiseks, kodu õnnistamiseks.",
how:"Süüta küünal, kuula laulu või ütle palve 1 või 3 korda leeki vaadates.",
story:"India kodudes õpetatakse need read emalt lapsele põlvest põlve — iga õhtune lamp on väike tempel."},
{t:"Om Namo Bhagavate Rudraya",slug:"om-namo-bhagavate-rudraya",g:"Shiva · Rudra",cats:["Shiva","Kaitse"],needs:["kaitse","julgus","rahu"],
dev:"ॐ नमो भगवते रुद्राय",tr:"Oṃ namo bhagavate rudrāya",pr:"Om Na-moo Bha-ga-va-tee Rud-raa-ja",
words:"Om — alghääl; Namo — kummardan; Bhagavate — õndsale, jumalikule; Rudrāya — Rudrale, Shiva ägedale ja tervendavale kujule.",
trans:"„Ma kummardan õndsa Rudra ees.“",
expl:"Rudra on Shiva vanim nimi veedades: tormi, metsade ja tervendamise jumal. See mantra pöördub tema poole austuse ja usaldusega, nagu Om Namo Bhagavate Vasudevaya Vishnu poole.",
effect:"Traditsiooni järgi annab mantra kaitset ja jõudu ning hajutab hirmu. Lauljad kirjeldavad tugevat, puhastavat energiat.",
use:"Kaitseks, julguseks, esmaspäeval, raskel ajal.",
how:"Kuula või korda 27 või 108 korda kindla, rahuliku häälega.",
story:"Rudra Namakam on veedade kuulus hümn, kus Rudrat kummardatakse kõiges: puudes, jõgedes, teedel ja inimestes."}
,
{t:"Mahishasura Mardini Stotram — Aigiri Nandini (algussalm)",slug:"mahishasura-mardini-stotram",g:"Jumalannad · Durga",cats:["Jumalannad","Kaitse"],needs:["kaitse","julgus","hommik"],
dev:"अयि गिरिनन्दिनि नन्दितमेदिनि विश्वविनोदिनि नन्दिनुते । गिरिवरविन्ध्यशिरोऽधिनिवासिनि विष्णुविलासिनि जिष्णुनुते ॥ भगवति हे शितिकण्ठकुटुम्बिनि भूरिकुटुम्बिनि भूरिकृते । जय जय हे महिषासुरमर्दिनि रम्यकपर्दिनि शैलसुते ॥",tr:"Ayi girinandinī nanditamedini viśvavinodini nandinute, girivara-vindhya-śiro'dhinivāsini viṣṇuvilāsini jiṣṇunute. Bhagavati he śitikaṇṭha-kuṭumbini bhūrikuṭumbini bhūrikṛte, jaya jaya he mahiṣāsuramardini ramyakapardini śailasute",pr:"A-ji gi-ri-nan-di-ni nan-di-ta-mee-di-ni viš-va-vi-noo-di-ni nan-di-nu-te — gi-ri-va-ra vin-dhja ši-roo-dhi-ni-vaa-si-ni viš-nu-vi-laa-si-ni džiš-nu-nu-te — bha-ga-va-ti hee ši-ti-kan-tha ku-tum-bi-ni bhuu-ri-ku-tum-bi-ni bhuu-ri-kri-te — dža-ja dža-ja hee ma-hi-šaa-su-ra-mar-di-ni ram-ja-ka-par-di-ni šai-la-su-te",
words:"Ayi — oo, sina; girinandinī — mäe tütar, kes rõõmustab; nanditamedini — kes teeb maa rõõmsaks; viśvavinodini — kes maailma rõõmustab; nandinute — Nandi poolt kiidetud; girivara-vindhya-śiro'dhinivāsini — kes elab suure Vindhya mäe tipus; viṣṇuvilāsini — Vishnu mänguline jõud; jiṣṇunute — võiduka (Indra) poolt kiidetud; Bhagavati — õnnis jumalanna; śitikaṇṭha-kuṭumbini — sinikaelalise Shiva perekonna ema; bhūrikuṭumbini — paljude perekondade ema; bhūrikṛte — kes teeb palju suuri tegusid; jaya jaya — võit, võit; mahiṣāsuramardini — Mahishasura purustaja; ramyakapardini — kaunite juuksekiharatega; śailasute — mäe tütar.",
trans:"„Oo mäe tütar, kes teed maa rõõmsaks ja rõõmustad kogu maailma, keda Nandi kiidab! Sina, kes elad Vindhya mäe tipus, Vishnu mänguline jõud, keda võidukas kiidab! Oo õnnis jumalanna, Shiva perekonna ema, paljude perekondade ema, suurte tegude tegija — võit, võit sulle, Mahishasura purustaja, kaunite juustega mäetütar!“",
expl:"See on pika Durga ülistuslaulu ehk stotra algussalm — kaardil on ainult algus, täistekst kõlab laulus ja allikas. Stotrat seostatakse traditsioonis Adi Shankaracharyaga ja see koosneb paljudest salmidest, millest igaüks lõpeb sama võiduhüüdega: „Jaya jaya he Mahishasuramardini“. Rütm on kiire ja voolav nagu mägioja, sõnad kuhjuvad üksteise otsa nagu lained — kuulaja ei pea igast sõnast aru saama, jõud on voolus endas. Durga on siin korraga mäetütar, ema ja võitleja.",
effect:"Traditsiooni järgi annab selle stotra kuulamine kaitset, julgust ja sisemist jõudu ning hajutab hirmu ja takistusi. Lauljad kirjeldavad tunnet, nagu tõuseks selja taga mägi — kindel ja kõigutamatu — ja nagu ema käsi hoiaks õlal.",
use:"Kaitseks ja julguseks, hommikul päeva alustamiseks, Navaratri üheksa öö ajal, raskel ajal toe ja jõu otsimiseks.",
how:"Kuula mängijast kogu laulu algusest lõpuni, istudes rahulikult ja lastes rütmil end kanda; kaasa laulma ei pea. Soovi korral korda vaikselt ainult refrääni „Dža-ja dža-ja hee Ma-hi-šaa-su-ra-mar-di-ni“. Hommikul üks kord kuulates annab päevale kindla alguse.",
story:"Lugu on kirjas Devi Mahatmyas: pühvli-deemon Mahishasura oli saanud õnnistuse, et ükski mees ega jumal ei saa teda võita, ja ta vallutas taeva. Siis ühendusid kõigi jumalate valgus ja viha üheks jumalannaks Durgaks, kes ratsutas lõvil ja võitis deemoni. Seepärast nimetatakse teda Mahishasuramardiniks — Mahishasura purustajaks. Täistekst on laulus ja allikas, kaardil on ainult algussalm."},
{t:"Lingashtakam — Brahma Murari (algussalm)",slug:"lingashtakam",g:"Shiva · lingam",cats:["Shiva","Rahu","Kaitse"],needs:["rahu","kaitse","õhtu"],
dev:"ब्रह्ममुरारिसुरार्चितलिङ्गं निर्मलभासितशोभितलिङ्गम् । जन्मजदुःखविनाशकलिङ्गं तत् प्रणमामि सदाशिवलिङ्गम् ॥",tr:"Brahma-murāri-surārcita-liṅgaṃ nirmala-bhāsita-śobhita-liṅgam, janmaja-duḥkha-vināśaka-liṅgaṃ tat praṇamāmi sadāśiva-liṅgam",pr:"Brah-ma mu-raa-ri su-raar-tši-ta lin-gam — nir-ma-la bhaa-si-ta šoo-bhi-ta lin-gam — džan-ma-dža duh-kha vi-naa-ša-ka lin-gam — tat pra-na-maa-mi sa-daa-ši-va lin-gam",
words:"Brahma — looja jumal; Murāri — Vishnu nimi (deemon Mura vaenlane); sura — jumalad; arcita — austatud; liṅgam — lingam, Shiva püha märk ja kuju; nirmala — puhas, plekita; bhāsita-śobhita — särav ja kaunistatud; janmaja-duḥkha — sünnist sündiv kannatus; vināśaka — hävitaja, lõpetaja; tat — sellele; praṇamāmi — ma kummardan; sadāśiva — igavene Shiva, alati heatahtlik.",
trans:"„Kummardan igavese Shiva lingami ees, mida austavad Brahma, Vishnu ja kõik jumalad, mis on puhas ja särav ning mis lõpetab sünni kannatuse.“",
expl:"Lingashtakam on kaheksa salmi pikk ülistuslaul Shiva lingamile — kaardil on ainult esimene salm, täistekst kõlab laulus ja allikas. Iga salm lõpeb sama reaga „tat praṇamāmi sadāśiva-liṅgam“ — sellele ma kummardan. Lingam on Shiva märk ilma näo ja kujuta: puhas sammas, milles traditsioon näeb kogu maailma algust ja vaikset keskpunkti. Laulu seostatakse traditsioonis Adi Shankaracharyaga.",
effect:"Traditsiooni järgi annab selle laulu kuulamine rahu, kaitset ja meele puhastumist ning vabastab raskest meeleseisundist. Lauljad kirjeldavad vaikset, sügavat rahu, nagu istuks vanas templis jahedas hämaruses.",
use:"Rahuks ja kaitseks, õhtul enne und, esmaspäeval (Shiva päeval), Mahashivaratri ajal, meele vaikseks tegemiseks.",
how:"Kuula mängijast kogu laulu rahulikult istudes või lamades; kaasa laulma ei pea, piisab kuulamisest ja hingamisest laulu rütmis. Soovi korral korda vaikselt refrääni „tat pra-na-maa-mi sa-daa-ši-va lin-gam“. Õhtul üks kord kuulates rahustab päeva lõpu.",
story:"Traditsioon räägib, et kord vaidlesid Brahma ja Vishnu, kumb neist on suurem, ja nende vahele ilmus lõputu valgusesammas — Shiva lingam — mille algust ega lõppu kumbki ei leidnud. Nii sai lingamist igavese ja mõõtmatu Shiva märk. Täistekst on laulus ja allikas, kaardil on ainult algussalm."},
{t:"Hanuman Chalisa — algus (Shri Guru Charan)",slug:"hanuman-chalisa-algus",g:"Hanuman · Rama",cats:["Kaitse","Vishnu/Krishna"],needs:["julgus","kaitse","hommik"],
dev:"श्रीगुरु चरन सरोज रज निज मनु मुकुरु सुधारि । बरनउँ रघुबर बिमल जसु जो दायकु फल चारि ॥ बुद्धिहीन तनु जानिके सुमिरौं पवन-कुमार । बल बुधि बिद्या देहु मोहिं हरहु कलेस बिकार ॥",tr:"Śrī guru carana saroja raja nija manu mukuru sudhāri, baranaüṃ Raghubara bimala jasu jo dāyaku phala cāri. Buddhihīna tanu jānike sumirauṃ Pavana-kumāra, bala budhi bidyā dehu mohiṃ harahu kalesa bikāra",pr:"Šrii gu-ru tša-ran sa-roodž radž — nidž ma-nu mu-ku-ru sud-haa-ri — ba-ra-naun Rag-hu-bar bi-mal dža-su — džoo daa-ja-ku phal tšaa-ri — bud-dhi-hiin ta-nu džaa-ni-ke — su-mi-raun Pa-van ku-maar — bal bud-hi bid-jaa de-hu moo-hin — ha-ra-hu ka-lees bi-kaar",
words:"Śrī guru — austatud õpetaja; carana saroja raja — jalalootoste tolm; nija manu mukuru — oma meele peegel; sudhāri — puhastades; baranaüṃ — ma kirjeldan, laulan; Raghubara — Raghu suguvõsa parim, Rama; bimala jasu — puhas kuulsus; phala cāri — neli vilja (elu neli eesmärki); buddhihīna — tarkuseta; sumirauṃ — ma meenutan, kutsun; Pavana-kumāra — tuule poeg, Hanuman; bala — jõud; budhi — arukus; bidyā — teadmine; dehu mohiṃ — anna mulle; harahu — võta ära; kalesa bikāra — vaev ja meele moonutused.",
trans:"„Puhastades oma meele peeglit õpetaja jalalootoste tolmuga, laulan Rama puhtast kuulsusest, mis annab elu neli vilja. Teades, et olen tarkuseta, kutsun tuulepoega Hanumani: anna mulle jõudu, arukust ja teadmist ning võta ära vaev ja meele moonutused.“",
expl:"Hanuman Chalisa on neljakümne salmi pikk ülistuslaul Hanumanile — kaardil on ainult algus ehk kaks avasalmi, täistekst kõlab laulus ja allikas. „Chalisa“ tähendab neljakümmend. Laul on avadhi keeles, mis on hindi keele vanem sugulane, ja selle kirjutas traditsiooni järgi poeet-pühak Tulsidas. Alguses palub laulja Hanumanilt jõudu, arukust ja teadmist — edasi jutustavad salmid Hanumani tegudest Rama teenistuses.",
effect:"Traditsiooni järgi annab Hanuman Chalisa kuulamine julgust, jõudu, kaitset ja vastupidavust ning hajutab hirmu. Lauljad kirjeldavad energiat ja tegutsemistahet, nagu keegi tugev seisaks kõrval ja ütleks: sa saad hakkama.",
use:"Julguseks ja kaitseks, hommikul päeva alustamiseks, teisipäeval ja laupäeval (Hanumani päevadel), raske töö või teekonna eel.",
how:"Kuula mängijast kogu laulu algusest lõpuni, istudes sirgelt ja hingates rahulikult; kaasa laulma ei pea, kuulamine ise on palve. Hommikul üks kord kuulates annab päevale jõu. Soovi korral korda vaikselt avaridu „bal bud-hi bid-jaa de-hu moo-hin“.",
story:"Lugu räägib, et Tulsidas kirjutas Hanuman Chalisa vanglas olles — keiser oli ta kinni pannud, et ta näitaks imet — ja laulu jõul tulid ahvid linna ja Tulsidas lasti vabaks. Hanuman ise on Rama ustav teener, kes hüppas üle ookeani, kandis mäge ja päästis Lakshmana elu. Täistekst on laulus ja allikas, kaardil on ainult algus."},
{t:"Durga Chalisa — algus (Namo Namo Durge)",slug:"durga-chalisa-algus",g:"Jumalannad · Durga",cats:["Jumalannad","Kaitse"],needs:["kaitse","julgus","hommik","õhtu"],
dev:"नमो नमो दुर्गे सुख करनी । नमो नमो अम्बे दुःख हरनी ॥ निरंकार है ज्योति तुम्हारी । तिहूँ लोक फैली उजियारी ॥",tr:"Namo namo Durge sukha karanī, namo namo Ambe duḥkha haranī. Niraṅkāra hai jyoti tumhārī, tihūṃ loka phailī ujiyārī",pr:"Na-moo na-moo Dur-gee sukh kar-nii — na-moo na-moo Am-bee duhkh har-nii — ni-ran-kaar hai džjoo-ti tum-haa-rii — ti-huun look phai-lii u-dži-jaa-rii",
words:"Namo namo — kummardus, kummardus; Durge — oo Durga; sukha karanī — õnne andja; Ambe — oo Ema; duḥkha haranī — kurbuse äravõtja; niraṅkāra — kujuta, vormita; jyoti — valgus; tumhārī — sinu; tihūṃ loka — kolm maailma; phailī ujiyārī — valgus on levinud.",
trans:"„Kummardus, kummardus sulle, Durga, õnne andja! Kummardus, kummardus sulle, Ema, kurbuse äravõtja! Sinu valgusel ei ole kuju ja see valgus on levinud läbi kolme maailma.“",
expl:"Durga Chalisa on neljakümne salmi pikk ülistuslaul jumalanna Durgale — kaardil on ainult algus, täistekst kõlab laulus ja allikas. „Chalisa“ tähendab neljakümmend. Laul on hindi keeles ja selle autorina nimetatakse traditsioonis Devi Dasi. Salmid jutustavad Durga paljudest kujudest: ta on Saraswati tarkusena, Lakshmi küllusena, Kali jõuna ja emana, kes võtab kurbuse ära.",
effect:"Traditsiooni järgi annab Durga Chalisa kuulamine kaitset, julgust, rahu ja õnne ning hajutab hirmu ja kurbust. Lauljad kirjeldavad emalikku soojust ja kindlustunnet, nagu oleks keegi tugev alati lähedal.",
use:"Kaitseks ja julguseks, hommikul ja õhtul, Navaratri üheksa öö ajal, reedel (jumalanna päeval), kurbuse hajutamiseks.",
how:"Kuula mängijast kogu laulu rahulikult istudes, käed soovi korral südame ees; kaasa laulma ei pea. Hommikul või õhtul üks kord kuulates on hea rütm. Soovi korral korda vaikselt algust „Na-moo na-moo Dur-gee sukh kar-nii“.",
story:"Durga lugu on kirjas Devi Mahatmyas, kus jumalanna sünnib kõigi jumalate ühendatud valgusest ja võidab deemonid Mahishasura, Shumbha ja Nishumbha, keda ükski jumal üksi ei suutnud võita. Chalisa lauljad meenutavad neid võite salm salmi haaval. Täistekst on laulus ja allikas, kaardil on ainult algus."},
{t:"Lakshmi Chalisa — algus (Maatu Lakshmi)",slug:"lakshmi-chalisa-algus",g:"Jumalannad · Lakshmi",cats:["Jumalannad","Küllus"],needs:["küllus","rahu","õhtu"],
dev:"मातु लक्ष्मी करि कृपा, करो हृदय में वास । मनोकामना सिद्ध करि, पूरवहु मेरी आस ॥",tr:"Mātu Lakṣmī kari kṛpā, karo hṛdaya meṃ vāsa, manokāmanā siddha kari, pūravahu merī āsa",pr:"Maa-tu Lakš-mii ka-ri kri-paa — ka-roo hri-da-ja mein vaas — ma-noo-kaa-ma-naa sid-dha ka-ri — puu-ra-va-hu mee-rii aas",
words:"Mātu — oo Ema; Lakṣmī — Lakshmi; kari kṛpā — tee armu, ole armuline; karo — tee, asu; hṛdaya meṃ — südames; vāsa — elamine, kodu; manokāmanā — südame soov; siddha kari — täida, vii täide; pūravahu — täida; merī āsa — minu lootus.",
trans:"„Oo Ema Lakshmi, ole armuline ja asu elama minu südamesse. Täida mu südame soov ja vii mu lootus täide.“",
expl:"Lakshmi Chalisa on neljakümne salmi pikk ülistuslaul külluse jumalanna Lakshmile — kaardil on ainult algussalm, täistekst kõlab laulus ja allikas. „Chalisa“ tähendab neljakümmend. Laul on hindi keeles ja eri väljaannetes on sõnastus veidi erinev. Salmid kiidavad Lakshmi kaheksat kuju ja paluvad, et ta asuks laulja südamesse ja koju — küllus tähendab siin piisavust, kodu soojust, tänulikkust ja ilu, mitte ainult raha.",
effect:"Traditsiooni järgi kutsub Lakshmi Chalisa kuulamine ellu küllust, tänulikkust, rahu ja pehmet õnnetunnet. Lauljad kirjeldavad soojust ja rahulolu sellega, mis juba on, ning lootust, et vajalik tuleb õigel ajal.",
use:"Külluse ja tänulikkuse jaoks, kodu õnnistamiseks, õhtul küünlavalgel, reedel (Lakshmi päeval), Diwali valgusepüha ajal.",
how:"Kuula mängijast kogu laulu õhtul rahulikult istudes; kaasa laulma ei pea, piisab kuulamisest ja tänulikkusega mõtlemisest sellele, mis sul juba on. Soovi korral korda vaikselt algust „Maa-tu Lakš-mii ka-ri kri-paa“.",
story:"Lakshmi tõusis piimamere segamisest koos teiste aaretega, istudes lootoseõiel ja kandes käes lootost, ning valis Vishnu oma kaasaks — seepärast käivad küllus ja maailma hoidmine käsikäes. Traditsioon ütleb, et Lakshmi jääb sinna, kus on puhtus, tänulikkus ja lahkus. Täistekst on laulus ja allikas, kaardil on ainult algussalm."},
{t:"Saraswati Vandana — Ya Kundendu",slug:"saraswati-vandana",g:"Jumalannad · Saraswati",cats:["Jumalannad","Tarkus","Hommik"],needs:["tarkus","hommik","rahu"],
dev:"या कुन्देन्दुतुषारहारधवला या शुभ्रवस्त्रावृता । या वीणावरदण्डमण्डितकरा या श्वेतपद्मासना ॥ या ब्रह्माच्युतशङ्करप्रभृतिभिर्देवैः सदा वन्दिता । सा मां पातु सरस्वती भगवती निःशेषजाड्यापहा ॥",tr:"Yā kundendu-tuṣāra-hāra-dhavalā yā śubhra-vastrāvṛtā, yā vīṇā-vara-daṇḍa-maṇḍita-karā yā śveta-padmāsanā. Yā brahmācyuta-śaṅkara-prabhṛtibhir devaiḥ sadā vanditā, sā māṃ pātu Sarasvatī Bhagavatī niḥśeṣa-jāḍyāpahā",pr:"Jaa kun-den-du tu-šaa-ra haa-ra dha-va-laa — jaa šubh-ra vas-traa-vri-taa — jaa vii-naa va-ra dan-da man-di-ta ka-raa — jaa švee-ta pad-maa-sa-naa — jaa brah-maa-tšju-ta šan-ka-ra pra-bhri-ti-bhir dee-vaih sa-daa van-di-taa — saa maam paa-tu Sa-ras-va-tii Bha-ga-va-tii — nih-šee-ša džaa-djaa-pa-haa",
words:"Yā — kes (jumalanna); kunda — jasmiin; indu — kuu; tuṣāra-hāra — lume- või pärlikee; dhavalā — valge, särav; śubhra-vastra — puhtad valged rõivad; āvṛtā — kaetud, riietatud; vīṇā — veena, keelpill; vara-daṇḍa — õnnistuse kepp; maṇḍita-karā — kaunistatud kätega; śveta-padma-āsanā — valgel lootosel istuv; Brahma, Acyuta (Vishnu), Śaṅkara (Shiva) — kolm suurt jumalat; devaiḥ — jumalate poolt; sadā vanditā — alati austatud; sā — tema; māṃ pātu — kaitsku mind; Sarasvatī Bhagavatī — õnnis Saraswati; niḥśeṣa-jāḍya-apahā — kes võtab ära kogu tuimuse ja teadmatuse.",
trans:"„Kes on valge nagu jasmiin, kuu ja lumekee, kes kannab puhtaid valgeid rõivaid, kelle käsi kaunistavad veena ja õnnistuse kepp, kes istub valgel lootosel ja keda Brahma, Vishnu, Shiva ja kõik jumalad alati austavad — kaitsku mind õnnis Saraswati ja võtku ära kogu mu tuimus.“",
expl:"See on Saraswati ülistussalm ehk vandana, mida lauldakse õppimise, kirjutamise ja muusika alguses — kaardil on põhisalm, pikemates esitustes lisanduvad veel salmid ja täistekst kõlab laulus. Saraswati on tarkuse, kõne, õppimise ja muusika jumalanna: valge värv tähendab puhtust, veena muusikat ja lootos südame avanemist. Salm palub, et jumalanna võtaks ära meele tuimuse — selle udu, mis ei lase selgelt näha ega mõista.",
effect:"Traditsiooni järgi selgitab selle salmi kuulamine mõtet, aitab keskenduda ja avab kõne ning loovuse. Lauljad kirjeldavad selget, kerget pead ja vaikset rahu, nagu hommikune valgus toas.",
use:"Õppimise, kirjutamise, laulmise ja esinemise eel; hommikul päeva alustamiseks; tarkuse ja selge kõne jaoks; Vasant Panchami püha ajal.",
how:"Kuula mängijast laulu hommikul või õppimise eel rahulikult istudes; kaasa laulma ei pea, piisab kuulamisest. Soovi korral korda vaikselt lõpurida „saa maam paa-tu Sa-ras-va-tii Bha-ga-va-tii“. Üks kord kuulates annab päevale selge alguse.",
story:"Traditsioon ütleb, et Saraswati andis inimestele kõne, kirja ja muusika — seepärast pannakse õpikud ja pillid tema pidupäeval tema ette õnnistuseks ja sel päeval ei kirjutata ega mängita, vaid lastakse teadmisel puhata. Tema nimi on seotud ka muistse jõega: tarkus voolab nagu vesi. Täistekst on laulus ja allikas, kaardil on põhisalm."},
{t:"Ganesh Chalisa — algus (Jai Ganapati)",slug:"ganesh-chalisa-algus",g:"Ganesha",cats:["Kaitse","Tarkus"],needs:["kaitse","julgus","hommik"],
dev:"जय गणपति सद्गुण सदन, कविवर बदन कृपाल । विघ्न हरण मंगल करण, जय जय गिरिजालाल ॥ जय जय जय गणपति गणराजू । मंगल भरण करण शुभ काजू ॥",tr:"Jaya Gaṇapati sadguṇa sadana, kavivara badana kṛpāla, vighna haraṇa maṅgala karaṇa, jaya jaya Girijālāla. Jaya jaya jaya Gaṇapati Gaṇarājū, maṅgala bharaṇa karaṇa śubha kājū",pr:"Dža-ja Ga-na-pa-ti sad-gun sa-dan — ka-vi-var ba-dan kri-paal — vig-na ha-ran man-gal ka-ran — dža-ja dža-ja Gi-ri-džaa-laal — dža-ja dža-ja dža-ja Ga-na-pa-ti Ga-na-raa-džuu — man-gal bha-ran ka-ran šubh kaa-džuu",
words:"Jaya — võit, elagu; Gaṇapati — rühmade isand, Ganesha; sadguṇa sadana — heade omaduste kodu; kavivara badana — poeetide parim nägu (elevandinägu); kṛpāla — armuline; vighna haraṇa — takistuste äravõtja; maṅgala karaṇa — õnne ja hea toimumise tegija; Girijālāla — Girija ehk Parvati poeg; Gaṇarājū — rühmade kuningas; maṅgala bharaṇa — õnnega täitja; śubha kājū — hea töö, õnnelik ettevõtmine.",
trans:"„Elagu Ganapati, heade omaduste kodu, armuline elevandinäoline! Takistuste äravõtja ja õnne tegija — elagu, elagu Parvati poeg! Elagu, elagu, elagu Ganapati, rühmade kuningas, kes täidab hea ettevõtmise õnnega!“",
expl:"Ganesh Chalisa on neljakümne salmi pikk ülistuslaul elevandipeaga jumalale Ganeshale — kaardil on ainult algus, täistekst kõlab laulus ja allikas. „Chalisa“ tähendab neljakümmend. Laul on hindi keeles ja jutustab Ganesha sünnist, tema tarkusest ja sellest, miks teda austatakse alati esimesena. Ganesha on takistuste eemaldaja ja uute alguste kaitsja, seepärast algavad ettevõtmised tema nimega.",
effect:"Traditsiooni järgi avab Ganesh Chalisa kuulamine tee, hajutab takistused ja annab algusele hea hoo ning rõõmsa kindlustunde. Lauljad kirjeldavad kergust ja naeratust enne uut sammu.",
use:"Uue alguse, reisi, töö ja iga ettevõtmise eel; hommikul päeva alustamiseks; kolmapäeval (Ganesha päeval); takistuste hajutamiseks.",
how:"Kuula mängijast kogu laulu hommikul või ettevõtmise eel rõõmsalt ja rahulikult istudes; kaasa laulma ei pea. Soovi korral korda vaikselt algust „Dža-ja Ga-na-pa-ti sad-gun sa-dan“. Üks kord kuulates annab algusele hea hoo.",
story:"Lugu räägib, et Parvati tegi Ganesha oma käte savist ja andis talle elu, ning pärast seda, kui Ganesha sai elevandipea, õnnistas Shiva teda olema alati esimesena austatud — seepärast algab iga palve ja ettevõtmine temast. Tema suur kõht mahutab kogu maailma ja väikesed silmad näevad ka peenemat. Täistekst on laulus ja allikas, kaardil on ainult algus."},
{t:"Shiva Tandava Stotram — algus (Jata Tavi)",slug:"shiva-tandava-algus",g:"Shiva · tandava tants",cats:["Shiva","Kaitse"],needs:["julgus","kaitse","õhtu"],
dev:"जटाटवीगलज्जलप्रवाहपावितस्थले गलेऽवलम्ब्य लम्बितां भुजङ्गतुङ्गमालिकाम् । डमड्डमड्डमड्डमन्निनादवड्डमर्वयं चकार चण्डताण्डवं तनोतु नः शिवो शिवम् ॥",tr:"Jaṭāṭavī-galajjala-pravāha-pāvita-sthale gale'valambya lambitāṃ bhujaṅga-tuṅga-mālikām, ḍamaḍ-ḍamaḍ-ḍamaḍ-ḍaman-nināda-vaḍ-ḍamarvayaṃ cakāra caṇḍa-tāṇḍavaṃ tanotu naḥ Śivo śivam",pr:"Dža-taa-ta-vii ga-ladž-dža-la pra-vaa-ha paa-vi-ta stha-le — ga-le va-lam-bja lam-bi-taam bhu-džan-ga tun-ga maa-li-kaam — da-mad da-mad da-mad da-man ni-naa-da vad da-mar-va-jam — tša-kaa-ra tšan-da taan-da-vam ta-noo-tu nah Ši-voo ši-vam",
words:"Jaṭā — punutud juuksed, rastapatsid; aṭavī — mets; galajjala-pravāha — voolav veevool (Ganga); pāvita-sthale — pühitsetud kohas; gale — kaelas; avalambya lambitām — rippuvat; bhujaṅga-tuṅga-mālikām — suurt maokeed; ḍamaḍ-ḍamaḍ — damaru-trummi hääl; nināda — kõla; ḍamarvayam — damaru-trumm; cakāra — tegi, tantsis; caṇḍa-tāṇḍavam — ägedat tandava tantsu; tanotu naḥ — levitagu meile; Śivaḥ — Shiva; śivam — õnne, heaolu.",
trans:"„Shiva, kelle punutud juuste metsast voolav Ganga vesi pühitseb kohta, kelle kaelas ripub suur maokee, kes lõi damaru-trummi häälest „damad-damad“ ja tantsis ägedat tandava tantsu — levitagu ta meile õnne ja heaolu.“",
expl:"Shiva Tandava Stotram on pikk ja kiire ülistuslaul Shiva kosmilisest tantsust — kaardil on ainult algussalm, täistekst kõlab laulus ja allikas. Tandava on tants, milles maailm sünnib, püsib ja lahustub. Laulu rütm on gallopeeriv nagu trummilöögid ja sõnad voolavad peatumatult nagu Ganga Shiva juustest. Traditsioon seob laulu Lanka kuninga Ravanaga, kes oli Shiva suur austaja.",
effect:"Traditsiooni järgi annab selle laulu kuulamine jõudu, julgust ja sisemist tuld ning hajutab hirmu ja raskust. Lauljad kirjeldavad energiat ja selgroo sirgenemist, nagu trumm lööks südames kaasa.",
use:"Julguseks ja jõu jaoks, õhtul, esmaspäeval (Shiva päeval), Mahashivaratri ajal, enne rasket ettevõtmist.",
how:"Kuula mängijast kogu laulu istudes sirgelt ja hingates sügavalt; kaasa laulma ei pea — tempo on kiire ja kuulamine ise kannab. Lase trummirütmil end äratada, lõpus istu hetk vaikselt. Üks kord kuulates annab tugeva hoo.",
story:"Lugu räägib, et Ravana, Lanka kuningas ja Shiva austaja, püüdis uhkusest Kailasa mäge tõsta; Shiva surus mäe varbaga kinni ja Ravana jäi selle alla. Siis laulis Ravana selle ülistuslaulu, et Shivat lepitada — ja sai vabaks ning õnnistuse. Seepärast peetakse laulu uhkuse murdumise ja pühendumuse lauluks. Täistekst on laulus ja allikas, kaardil on ainult algussalm."},
{t:"Om Narasimhaya Namaha",slug:"om-narasimhaya-namaha",g:"Vishnu · Narasimha (lõvi-inimene)",cats:["Vishnu/Krishna","Kaitse"],needs:["kaitse","julgus"],
dev:"ॐ नरसिंहाय नमः",tr:"Oṃ Narasiṃhāya Namaḥ",pr:"Om Na-ra-sim-haa-ja Na-ma-ha",
words:"Om — alghääl; Nara — inimene; Siṃha — lõvi; Narasiṃhāya — Narasimhale, lõvi-inimesele; Namaḥ — kummardan, annan end üle. Pikemas palves öeldakse ka Ugram Viram — „äge ja kangelaslik“.",
trans:"„Ma kummardan Narasimha, lõvi-inimese ees.“",
expl:"Narasimha on Vishnu neljas avataara: keha on inimese oma, pea ja küünised lõvi omad. Ta ei ilmunud sõja ega vallutuse pärast, vaid üheainsa lapse, Prahlada kaitseks. Seepärast on Narasimha traditsioonis kaitse sümbol, mis on korraga äge ja õrn — äge ebaõigluse vastu, õrn selle vastu, kes tema juurde pelgupaika otsib. Mantra on lühike nimepöördumine: laulja ei seleta midagi, vaid nimetab kaitsja nime ja kummardab.",
effect:"Traditsiooni järgi annab see mantra kaitset, julgust ja kindlustunnet hirmu ajal ning hajutab tunde, et ollakse üksi ja kaitseta. Lauljad kirjeldavad soojust rinnas ja tunnet, nagu seisaks selja taga tugev valvur.",
use:"Kaitseks ja julguseks, hirmu ja ärevuse hajutamiseks, raske vestluse või otsuse eel, õhtul turvatunde jaoks.",
how:"Kuula esmalt mängijast terve laul rahulikult läbi, silmad kinni või pilk pehmel. Seejärel kuula veel kord ja ütle mantrat vaikselt kaasa, kasvõi sosinal või ainult mõttes — lauluhääl ei ole vajalik. Korda 9, 27 või 108 korda ühtlases rütmis, hinga iga korduse vahel rahulikult sisse.",
story:"Deemonkuningas Hiranyakashipu oli saanud õnnistuse, et teda ei tapa ei inimene ega loom, ei päeval ega öösel, ei sees ega väljas. Tema poeg Prahlada aga armastas Vishnut ja ütles, et Vishnu on kõikjal, ka sambas. Kui kuningas samba lõhki lõi, astus sellest välja Narasimha — ei inimene ega loom — videviku ajal, lävepakul, ja võitis kuninga. Prahlada jäi terveks. Seepärast öeldakse: kaitse tuleb vahel sealt, kust seda kõige vähem oodatakse."},
{t:"Om Hayagrivaya Namaha",slug:"om-hayagrivaya-namaha",g:"Vishnu · Hayagriva (hobusepäine tarkusejumal)",cats:["Vishnu/Krishna","Tarkus"],needs:["tarkus","hommik"],
dev:"ॐ हयग्रीवाय नमः",tr:"Oṃ Hayagrīvāya Namaḥ",pr:"Om Ha-ja-grii-vaa-ja Na-ma-ha",
words:"Om — alghääl; Haya — hobune; Grīva — kael, pea; Hayagrīvāya — Hayagrivale, hobusepäisele; Namaḥ — kummardan. Teda hüütakse ka Vagishvaraks — kõne ja sõna isandaks.",
trans:"„Ma kummardan Hayagriva, hobusepäise tarkusejumala ees.“",
expl:"Hayagriva on Vishnu hobusepäine kuju, keda traditsioon peab kogu teadmise, mälu ja selge kõne hoidjaks. Tema kuju on valge ja särav nagu kristall ning tema juurde pöörduvad õpilased, õpetajad ja kõik, kes tahavad mõelda selgelt ja rääkida tõtt. Mantra on lihtne nimepöördumine, mida lauldakse eriti enne õppimist, lugemist ja kirjutamist.",
effect:"Traditsiooni järgi selgitab see mantra mõistust, tugevdab mälu ja keskendumist ning annab kõnele selgust ja julgust. Lauljad kirjeldavad värsket, heledat tunnet peas, nagu ruum oleks õhutatud.",
use:"Õppimise, lugemise ja kirjutamise eel, eksami või esinemise eel, hommikul mõtte selguseks, kui sõnad ei taha tulla.",
how:"Kuula esmalt mängijast laul läbi ja lase helil mõtted rahustada. Seejärel kuula uuesti ja korda mantrat vaikselt kaasa 9, 21 või 108 korda. Sobib väga hästi hommikul enne raamatu või töö avamist — piisab ka üheksast korrast kuulates.",
story:"Lugu räägib, et deemon nimega samuti Hayagriva varastas looja Brahma suust veedad, pühad teadmised, ja peitis need algvete sügavusse. Vishnu võttis hobusepäise kuju, leidis veedad üles ja tõi need tagasi. Seepärast peetakse Hayagrivat teadmise kaitsjaks: ta valvab, et tõde ei läheks kaduma."},
{t:"Dhanvantari mantra",slug:"dhanvantari-mantra",g:"Vishnu · Dhanvantari (amrita anumaga)",cats:["Vishnu/Krishna","Rahu","Kaitse"],needs:["rahu","kaitse","hommik"],
dev:"ॐ नमो भगवते वासुदेवाय धन्वन्तरये अमृतकलशहस्ताय नमः",tr:"Oṃ Namo Bhagavate Vāsudevāya Dhanvantaraye Amṛtakalaśahastāya Namaḥ",pr:"Om Na-moo Bha-ga-va-tee Vaa-su-dee-vaa-ja Dhan-van-ta-ra-jee Am-ri-ta-ka-la-ša-has-taa-ja Na-ma-ha",
words:"Om — alghääl; Namo — kummardan; Bhagavate — õnnistatud, jumalikule; Vāsudevāya — Vasudevale, Vishnule; Dhanvantaraye — Dhanvantarile; Amṛta — surematuse nektar; Kalaśa — anum, kruus; Hastāya — käes hoidvale; Namaḥ — kummardan. See on mantra lühivorm; pikemas vormis lisanduvad veel read kolmest maailmast ja hirmu hajutamisest.",
trans:"„Ma kummardan õnnistatud Vasudevat, Dhanvantarit, kes hoiab käes amrita anumat.“",
expl:"Dhanvantari on Vishnu kuju, kes tõusis piimamere segamise ajal lainetest, käes anum amritaga — surematuse nektariga. Traditsioonis on ta elujõu, tasakaalu ja terve olemise hoidja ning vana tervisetarkuse õpetaja. Mantra pöördub tema poole kui Vasudeva enda poole: laulja palub, et elu allikas hoiaks teda ja tema lähedasi. Seda lauldakse traditsiooni keeles rahuks, jõuks ja kaitseks, ilma lubadusteta — nagu palvet, mitte tehingut.",
effect:"Traditsiooni järgi toob see mantra rahu, elujõu tunnet ja kaitset ning aitab meelel raskel ajal tasakaalu leida. Lauljad kirjeldavad pehmet, soojendavat rahunemist, nagu jooks aeglaselt sooja jooki.",
use:"Rahuks ja elujõu tundeks, hommikul päeva alguses, lähedase eest palvetades, õhtul enne und tasakaalu leidmiseks.",
how:"Kuula esmalt mängijast terve laul läbi, istudes või lamades mugavalt. Mantra on pikem, seepärast ei pea kohe kaasa laulma — piisab kuulamisest ja sõnade jälgimisest. Kui soovid, ütle teisel kuulamisel vaikselt kaasa, 9 või 21 korda, iga rida ühe rahuliku hingetõmbega.",
story:"Kui jumalad ja deemonid segasid piimamerd, et saada amritat, tõusis lainetest Dhanvantari, särav ja rahulik, anum käes. Ta ei võidelnud kellegagi — ta lihtsalt tõi elu nektari maailma. Seepärast seostatakse teda traditsioonis kinkimise ja hoolimisega: jõud, mis ei võta, vaid annab."},
{t:"Om Garudaya Namaha",slug:"om-garudaya-namaha",g:"Garuda (Vishnu kotkas)",cats:["Vishnu/Krishna","Kaitse"],needs:["kaitse","julgus"],
dev:"ॐ गरुडाय नमः",tr:"Oṃ Garuḍāya Namaḥ",pr:"Om Ga-ru-daa-ja Na-ma-ha",
words:"Om — alghääl; Garuḍāya — Garudale, lindude kuningale; Namaḥ — kummardan. Garuda nimi tähendab traditsiooni järgi „tiibade jõudu“ ja teda hüütakse ka kuldselt tiivuliseks.",
trans:"„Ma kummardan Garuda ees.“",
expl:"Garuda on hiiglaslik kotkas, Vishnu sõiduriist ja ustav kaaslane, kes kannab jumalat taevas. Ta on lindude kuningas, kelle tiivalöök hajutab pilved ja kelle pilk näeb kaugele. Traditsioonis on Garuda kiiruse, vabaduse ja kaitse sümbol: ta jõuab appi sinna, kuhu keegi teine ei jõua, ja tema kohalolu hajutab mürgi ja pimeduse. Mantra on lühike nimepöördumine tema poole.",
effect:"Traditsiooni järgi annab see mantra kaitset, julgust ja kiiret, selget tegutsemist ning hajutab hirmu ja raskust. Lauljad kirjeldavad kergust ja avaruse tunnet, nagu hingaks mäetipul värsket õhku.",
use:"Kaitseks ja julguseks, reisi eel, kui on vaja kiiresti ja selgelt tegutseda, raskuse ja hirmu hajutamiseks.",
how:"Kuula esmalt mängijast laul läbi ja kujutle suuri tiibu, mis kannavad sind kõrgele. Seejärel kuula uuesti ja korda mantrat vaikselt kaasa 9, 27 või 108 korda. Hommikul kuulamine annab päevale hea hoo.",
story:"Garuda lendas taevasse amritat tooma, et vabastada oma ema vangistusest. Ta võitles jumalatega, kandis nektari ära, kuid ei maitsnud ise tilkagi — ta hoidis sõna. Vishnu, kes seda nägi, võttis Garuda oma sõiduriistaks ja kaaslaseks. Seepärast peetakse Garudat ustavuse ja aususe eeskujuks: tugev, aga sõnapidaja."},
{t:"Om Matsyaya Namaha",slug:"om-matsyaya-namaha",g:"Vishnu · Matsya (kala)",cats:["Vishnu/Krishna","Kaitse","Rahu"],needs:["kaitse","rahu"],
dev:"ॐ मत्स्याय नमः",tr:"Oṃ Matsyāya Namaḥ",pr:"Om Mat-sjaa-ja Na-ma-ha",
words:"Om — alghääl; Matsyāya — Matsyale, kalale; Namaḥ — kummardan. Matsya on Vishnu esimene avataara kümnest.",
trans:"„Ma kummardan Matsya, kala ees.“",
expl:"Matsya on Vishnu esimene avataara — suur kala, kes ilmus maailma alguses, kui vesi kattis kõik. Ta on päästja üleujutuse ajal: see, kes juhib paadi läbi tormi ja hoiab alles seemne, millest elu uuesti algab. Traditsioonis pöördutakse Matsya poole siis, kui elu tundub uppuvat — kui muutused on suured ja jalgealune kaob. Mantra on lihtne ja vaikne nagu vee vool.",
effect:"Traditsiooni järgi annab see mantra kaitset suurte muutuste ajal, rahu ja kindlustunnet, et ka tormis on tee olemas. Lauljad kirjeldavad rahulikku voolamise tunnet, nagu kannaks vesi neid ise edasi.",
use:"Rahuks ja kaitseks muutuste ja segaduse ajal, kui on tunne, et kõik ujub käest; õhtul meele rahustamiseks.",
how:"Kuula esmalt mängijast laul läbi, hinga aeglaselt ja ühtlaselt. Seejärel kuula uuesti ja ütle mantrat vaikselt kaasa 9, 27 või 108 korda. Sobib hästi vee lähedal või enne und kuulamiseks.",
story:"Kuningas Satyavrata pesi jões käsi, kui tema peopessa ujus väike kala ja palus kaitset. Kala kasvas kruusist tiiki, tiigist järve ja järvest merre — see oli Vishnu ise. Kala hoiatas kuningat suure üleujutuse eest ja käskis ehitada paadi. Kui vesi tõusis, vedas Matsya paati läbi tormi, sarvega köie küljes, kuni vesi taandus ja elu sai uuesti alata."},
{t:"Om Kurmaya Namaha",slug:"om-kurmaya-namaha",g:"Vishnu · Kurma (kilpkonn)",cats:["Vishnu/Krishna","Rahu"],needs:["rahu","kaitse"],
dev:"ॐ कूर्माय नमः",tr:"Oṃ Kūrmāya Namaḥ",pr:"Om Kuur-maa-ja Na-ma-ha",
words:"Om — alghääl; Kūrmāya — Kurmale, kilpkonnale; Namaḥ — kummardan. Kurma on Vishnu teine avataara kümnest.",
trans:"„Ma kummardan Kurma, kilpkonna ees.“",
expl:"Kurma on Vishnu teine avataara — hiiglaslik kilpkonn, kes kandis oma seljal Mandara mäge, kui jumalad ja deemonid segasid piimamerd. Kilpkonn on traditsioonis kannatlikkuse, kindluse ja sisemise rahu sümbol: ta ei kiirusta, ei vanku ja tõmbub vajadusel oma kilbi alla, kuni torm möödub. Mantra pöördub selle vaikse jõu poole, mis kannab suurt koormat ilma kaebamata.",
effect:"Traditsiooni järgi annab see mantra rahu, kannatlikkust ja kindlat jalgealust ning aitab raskel ajal mitte vankuda. Lauljad kirjeldavad sügavat, aeglast rahunemist, nagu istuks kindlal kivil.",
use:"Rahuks ja kannatlikkuseks, pika ja raske töö ajal, kui on vaja kindlustunnet; õhtul enne und.",
how:"Kuula esmalt mängijast laul läbi aeglaselt, kiirustamata. Seejärel kuula uuesti ja korda mantrat vaikselt kaasa 9, 27 või 108 korda, iga kordus ühe pika väljahingamisega. Mida aeglasemalt, seda parem.",
story:"Kui jumalad ja deemonid segasid piimamerd, et saada amritat, hakkas Mandara mägi, mida nad segamiskepina kasutasid, merepõhja vajuma. Vishnu võttis kilpkonna kuju, ujus mäe alla ja kandis seda oma seljal, kuni töö sai tehtud. Kõik said oma osa, aga kilpkonn ei palunud midagi — ta lihtsalt kandis. Seepärast öeldakse: suurim jõud on vahel see, mis vaikselt kannab."},
{t:"Om Varahaya Namaha",slug:"om-varahaya-namaha",g:"Vishnu · Varaha (metssiga)",cats:["Vishnu/Krishna","Kaitse"],needs:["kaitse","julgus"],
dev:"ॐ वराहाय नमः",tr:"Oṃ Varāhāya Namaḥ",pr:"Om Va-raa-haa-ja Na-ma-ha",
words:"Om — alghääl; Varāhāya — Varahale, metsseale; Namaḥ — kummardan. Varaha on Vishnu kolmas avataara kümnest.",
trans:"„Ma kummardan Varaha, metssea ees.“",
expl:"Varaha on Vishnu kolmas avataara — võimas metssiga, kes sukeldus algvetesse ja tõstis maa oma kihvade peal tagasi pinnale. Ta on maa ja kodu kaitsja, see, kes leiab üles kaotatu ja paneb selle omale kohale tagasi. Traditsioonis pöördutakse Varaha poole siis, kui jalgealune on kadunud — kui kodu, maa või elu korraldus on segamini. Mantra on tugev ja maandav nagu tema samm.",
effect:"Traditsiooni järgi annab see mantra kaitset, kindlustunnet ja jõudu raskusest välja tõusta ning hajutab abituse tunnet. Lauljad kirjeldavad soojust ja raskust jalgades, nagu seisaks kindlalt maa peal.",
use:"Kaitseks ja kindlustundeks, kodu ja maa asjade juures, kui elu tundub uppuvat või segamini; julguseks.",
how:"Kuula esmalt mängijast laul läbi, jalad kindlalt põrandal. Seejärel kuula uuesti ja ütle mantrat vaikselt kaasa 9, 27 või 108 korda, kindla ja rahuliku häälega või sosinal. Hommikul kuulamine sobib hästi.",
story:"Deemon Hiranyaksha varastas maa ja peitis selle algvete sügavusse, nii et maailm jäi pimedaks ja tühjaks. Vishnu võttis metssea kuju, sukeldus vette, võitis deemoni ja tõstis maa kihvade peal õrnalt tagasi oma kohale. Maa jumalanna Bhumi vaatas teda tänulikult. Seepärast peetakse Varahat selleks, kes ei jäta maad ega kodu maha."},
{t:"Om Vamanaya Namaha",slug:"om-vamanaya-namaha",g:"Vishnu · Vamana (väike braahman)",cats:["Vishnu/Krishna","Rahu","Küllus"],needs:["rahu","küllus"],
dev:"ॐ वामनाय नमः",tr:"Oṃ Vāmanāya Namaḥ",pr:"Om Vaa-ma-naa-ja Na-ma-ha",
words:"Om — alghääl; Vāmanāya — Vamanale, väikesele; Namaḥ — kummardan. Vamana on Vishnu viies avataara kümnest; tema suurt kuju hüütakse Trivikramaks — kolme sammuga maailma mõõtjaks.",
trans:"„Ma kummardan Vamana, väikese braahmani ees.“",
expl:"Vamana on Vishnu viies avataara — väike braahmanipoiss vihmavarju ja kepiga, kes palus kuningas Balilt ainult kolme sammu maad. See lugu õpetab traditsioonis alandlikkust ja mõõdukust: suurim jõud ei pruugi välja paista ja väike palve võib muuta kogu maailma korraldust. Mantra pöördub selle vaikse tarkuse poole, mis ei suru, vaid palub — ja saab kõik.",
effect:"Traditsiooni järgi annab see mantra rahu, alandlikkust ja mõõdukust ning aitab lahti lasta uhkusest ja liigsest haaramisest. Lauljad kirjeldavad kergust ja leppimise tunnet, nagu langeks koorem õlgadelt.",
use:"Rahuks ja mõõdukuseks, kui on tunne, et peab kõike kontrollima; külluse tundeks väikesest; hommikul päeva alguses.",
how:"Kuula esmalt mängijast laul läbi pehmelt ja rahulikult. Seejärel kuula uuesti ja korda mantrat vaikselt kaasa 9, 21 või 108 korda. Sobib hästi hommikul, enne kui päev oma nõudmistega algab.",
story:"Kuningas Bali oli vallutanud kõik kolm maailma ja jumalad olid kaotanud oma koha. Vishnu tuli väikese braahmanina Bali ohvritseremooniale ja palus kolme sammu maad. Bali nõustus naerdes. Siis kasvas poiss hiiglaslikuks: esimese sammuga kattis ta maa, teisega taeva. Kolmandaks sammuks ei jäänud ruumi — Bali kummardas ja pakkus oma pead. Vishnu, rahul tema aususega, jättis Balile allilma kuningriigi ja lubas teda igal aastal külastada. Seda pidu tähistatakse Onami nime all."},
{t:"Om Parashuramaya Namaha",slug:"om-parashuramaya-namaha",g:"Vishnu · Parashurama (kirvega Rama)",cats:["Vishnu/Krishna","Kaitse","Tarkus"],needs:["julgus","kaitse","tarkus"],
dev:"ॐ परशुरामाय नमः",tr:"Oṃ Paraśurāmāya Namaḥ",pr:"Om Pa-ra-šu-raa-maa-ja Na-ma-ha",
words:"Om — alghääl; Paraśu — kirves; Rāmāya — Ramale; Paraśurāmāya — Parashuramale, kirvega Ramale; Namaḥ — kummardan. Parashurama on Vishnu kuues avataara kümnest.",
trans:"„Ma kummardan Parashurama, kirvega Rama ees.“",
expl:"Parashurama on Vishnu kuues avataara — tark Jamadagni poeg, kes oli sünnilt braahman, kuid kandis kirvest ja võitles nagu sõdalane. Ta ühendab endas kaks jõudu: teadmise ja tegutsemise, rahu ja otsustavuse. Traditsioonis on ta õigluse kaitsja, kes astub välja siis, kui võim muutub ülekohtuseks. Samas on ta ka õpetaja, kes õpetas suuri kangelasi. Mantra pöördub selle selge ja kindla jõu poole.",
effect:"Traditsiooni järgi annab see mantra julgust, otsustavust ja selget piiritunnet ning aitab seista õigluse eest ilma vihata. Lauljad kirjeldavad sirget selga ja kindlat meelt, nagu seisaks oma koha peal.",
use:"Julguseks ja otsustavuseks, piiride seadmiseks, ebaõigluse ees seistes; tarkuseks, millal tegutseda ja millal oodata.",
how:"Kuula esmalt mängijast laul läbi, selg sirge ja hingamine rahulik. Seejärel kuula uuesti ja ütle mantrat vaikselt kaasa 9, 27 või 108 korda. Sobib hommikul või enne rasket otsust kuulamiseks.",
story:"Parashurama elas ajal, mil kuningad olid muutunud ahneks ja rõhusid rahvast. Ta võttis kirve ja taastas korra, kuid pärast seda ei jäänud ta troonile — ta läks metsa, andis maa ära ja elas targana. Traditsioon ütleb, et ta elab ikka veel Mahendra mäel ja ootab aega, mil teda jälle vaja on. Seepärast peetakse teda üheks seitsmest surematust targast."},
{t:"Om Kartikeyaya Namaha — Murugan",slug:"om-kartikeyaya-namaha",g:"Murugan · Kartikeya, Skanda",cats:["Kaitse","Tarkus"],needs:["julgus","kaitse","hommik"],
dev:"ॐ कार्तिकेयाय नमः",tr:"Oṃ Kārtikeyāya Namaḥ",pr:"Om Kaar-ti-kee-jaa-ja Na-ma-ha",
words:"Om — alghääl; Kārtikeyāya — Kartikeyale, Krittikade (tähenaiste) pojale; Namaḥ — kummardan, annan end üle. Sama jumalat kutsutakse ka nimega Saravanabhava — pilliroo tihnikus sündinu: Om Saravanabhavaya Namaha.",
trans:"„Ma kummardan Kartikeya ees.“",
expl:"Kartikeya on Shiva ja Parvati poeg, jumalate väepealik, keda Lõuna-Indias austatakse Murugani nime all. Ta ratsutab paabulinnul ja kannab käes oda (vel), mis traditsioonis tähendab tarkuse valgust, mis läbistab pimeduse. Kuue näoga kujutatuna vaatab ta igasse ilmakaarde korraga — keegi ei jää tema pilgu alt välja. Murugan on eriti armastatud tamili traditsioonis, kus tema templid seisavad mägedel ja palverändurid kannavad tema auks kavadi't.",
effect:"Traditsiooni järgi annab see mantra julgust, võidutahet ja kaitset ning selgitab mõtte, nagu odaots lõikaks segaduse läbi. Kuulajad kirjeldavad sirget selga ja kindlat sammu — tunnet, et raskus on võidetav.",
use:"Julguseks enne rasket ülesannet või otsust, kaitseks teel, mõtte selguseks, hommikul päeva alustamiseks.",
how:"Kuula mängijast laulu ja lase häälel end kanda; kui tahad, korda vaikselt kaasa 9, 27 või 108 korda. Teisipäeva peetakse Murugani päevaks. Kuulamine üksi on samuti täielik harjutus — istu sirgelt ja hinga mantra rütmis.",
story:"Lugu räägib, et deemon Taraka sai õnnistuse, et teda saab võita vaid Shiva poeg. Nii sündis Kartikeya, kasvas üles kuue Krittika tähenaise hoole all ja juhtis jumalate väe võidule. Seepärast on ta nooruse, julguse ja võidu jumal — see, kes tuleb siis, kui vanad jõud enam ei aita."},
{t:"Om Swamiye Saranam Ayyappa",slug:"om-swamiye-saranam-ayyappa",g:"Ayyappa · Sabarimala",cats:["Kaitse","Rahu"],needs:["kaitse","rahu","julgus"],
dev:"ॐ स्वामिये शरणं अय्यप्पा",tr:"Oṃ Svāmiye Śaraṇaṃ Ayyappā",pr:"Om Svaa-mi-je Ša-ra-nam Ai-jap-paa",
words:"Om — alghääl; Svāmiye — oo isand, oo õpetaja; Śaraṇaṃ — varjupaik, sinu juurde ma tulen; Ayyappā — Ayyappa, isa ja isand.",
trans:"„Oo isand Ayyappa, sina oled mu varjupaik.“",
expl:"Ayyappa on traditsiooni järgi Shiva ja Vishnu (Mohini kujul) poeg, keda austatakse eriti Kerala Sabarimala mäetemplis. Tema poole pöördumine ei ole palve asjade pärast, vaid usalduse lause: ma annan end sinu hoolde. Miljonid palverändurid laulavad seda kolme sõna mägedes kõndides, musta riietust kandes ja 41 päeva lihtsat elu elades. Mantra jõud on selle lihtsuses — seda suudab laulda igaüks, ka väsinud rändur.",
effect:"Traditsiooni järgi annab mantra kaitset, rahu ja vastupidavust ning tunde, et teed ei käida üksi. Kuulajad kirjeldavad rahulikku kindlust, nagu keegi kõnniks kõrval ja hoiaks sammu.",
use:"Kaitseks ja rahuks, raskel teel või ajal, õhtul päeva lõpetamiseks, julguseks edasi minna.",
how:"Kuula laulu ja hinga selle rütmis: sissehingamisel Swamiye, väljahingamisel Saranam Ayyappa. Võib korrata kaasa 27 või 108 korda või lihtsalt kuulata suletud silmadega — kuulamine on siin sama tähtis kui laulmine.",
story:"Lugu räägib prints Manikandanist, kes leiti lapsena metsast ja kasvas kuningapojana, kuni selgus tema jumalik päritolu. Ta võitis deemonanna Mahishi, keda sai võita vaid Shiva ja Vishnu poeg, ning tõmbus seejärel Sabari mäele, kus tema tempel seisab tänaseni ja kus iga rändur on võrdne."},
{t:"Om Brahmane Namaha",slug:"om-brahmane-namaha",g:"Brahma · looja",cats:["Tarkus","Hommik"],needs:["tarkus","hommik","rahu"],
dev:"ॐ ब्रह्मणे नमः",tr:"Oṃ Brahmaṇe Namaḥ",pr:"Om Brah-ma-ne Na-ma-ha",
words:"Om — alghääl; Brahmaṇe — Brahmale, loojale; Namaḥ — kummardan. Tähelepanu: Brahma on looja-jumal, Brahman aga kõige aluseks olev piiritu olemus — nimed on sarnased, aga tähendus erinev.",
trans:"„Ma kummardan Brahma, looja ees.“",
expl:"Brahma on kolmainsuse (Trimurti) looja: Brahma loob, Vishnu hoiab, Shiva lahustab. Teda kujutatakse nelja näoga, mis vaatavad nelja ilmakaarde ja loevad nelja Veedat, käes veepott, palvehelmed ja lootos. Huvitaval kombel on Brahmale pühendatud templeid vähe — traditsioon ütleb, et looja töö on tehtud ja maailm elab edasi, seepärast pöördutakse igapäevaselt rohkem hoidja ja uuendaja poole. Seda mantrat lauldes austatakse algust ennast: seda hetke, kui midagi sünnib eimillestki.",
effect:"Traditsiooni järgi äratab mantra loovuse, selge mõtte ja austuse alguste vastu ning aitab uut tööd või eluetappi puhtalt alustada. Kuulajad kirjeldavad vaikset, avarat tunnet nagu varahommik enne esimest heli.",
use:"Uue alguse, loomise ja õppimise eel, hommikul, mõtte selguseks ja tarkuseks.",
how:"Kuula hommikul, võimalusel päikesetõusu ajal, ja korda soovi korral kaasa 27 või 108 korda. Hinga aeglaselt — Brahma aeg on pikk ja rahulik, kiirustamist siin ei ole.",
story:"Lugu räägib, et Brahma sündis lootosel, mis kasvas Vishnu nabast, kui maailm oli veel ainult vesi. Istudes lootosel lõi ta sõna ja mõttega maailma korra, aja ja kõik olendid. Tema kaaslane on Saraswati, tarkuse jumalanna — loomine ja tarkus käivad käsikäes."},
{t:"Om Vishvakarmane Namaha",slug:"om-vishvakarmane-namaha",g:"Vishvakarma · jumalik ehitaja",cats:["Tarkus","Küllus"],needs:["tarkus","küllus","hommik"],
dev:"ॐ विश्वकर्मणे नमः",tr:"Oṃ Viśvakarmaṇe Namaḥ",pr:"Om Viš-va-kar-ma-ne Na-ma-ha",
words:"Om — alghääl; Viśvakarmaṇe — Vishvakarmale, kelle nimi tähendab sõna-sõnalt „kõige tegija“ (viśva — kõik, maailm; karma — tegu, töö); Namaḥ — kummardan.",
trans:"„Ma kummardan Vishvakarma, jumaliku ehitaja ees.“",
expl:"Vishvakarma on jumalate arhitekt ja käsitööline: traditsioon ütleb, et tema ehitas jumalate linnad ja paleed, valmistas nende relvad ja vankrid ning õpetas inimestele ehituse ja käsitöö kunsti. Teda austavad eriti need, kes töötavad kätega — ehitajad, sepad, puusepad, kudujad — ja tema pidupäeval puhastatakse ja õnnistatakse tööriistad. Mantra tuletab meelde, et hea töö on palve: iga hästi tehtud asi kannab tegija südant.",
effect:"Traditsiooni järgi annab mantra oskust, keskendumist ja õnnistust tööle ning aitab käed ja mõtte üheks saada. Kuulajad kirjeldavad rahulikku tegutsemistahet ja austust oma tööriistade vastu.",
use:"Töö alustamise eel, käsitöö ja ehituse õnnistamiseks, oskuse ja keskendumise jaoks, hommikul.",
how:"Kuula enne töö alustamist, vaata korraks oma tööriistu või töölauda ja korda soovi korral kaasa 11, 27 või 108 korda. Kuulamise ajal võib mõelda tänuga sellele, mida su käed oskavad.",
story:"Rigveeda ülistab Vishvakarmat kui seda, kelle silmad, näod, käed ja jalad on igal pool ja kes sepistas maa ja taeva kokku nagu sepp. Hilisemad lood ütlevad, et ta ehitas Krishna kuldlinna Dvaraka ja Pandavate palee — ehitised, mille ilu inimesed imetlesid nagu taevast maa peal."},
{t:"Om Kala Bhairavaya Namaha",slug:"om-kala-bhairavaya-namaha",g:"Shiva · Kala Bhairava, aja isand",cats:["Shiva","Kaitse"],needs:["kaitse","julgus","õhtu"],
dev:"ॐ कालभैरवाय नमः",tr:"Oṃ Kālabhairavāya Namaḥ",pr:"Om Kaa-la-bhai-ra-vaa-ja Na-ma-ha",
words:"Om — alghääl; Kāla — aeg, ka surm; Bhairavāya — Bhairavale, Shiva ägedale ja kaitsvale kujule; Namaḥ — kummardan.",
trans:"„Ma kummardan Kala Bhairava, aja isanda ees.“",
expl:"Kala Bhairava on Shiva äge kuju, kes valitseb aega ja on püha linna Kashi (Varanasi) valvur — traditsioon nimetab teda linna kotvaliks ehk korravalvuriks, kelle loata ei pääse linna ükski halb jõud. Tema kaaslane on must koer, kes näeb pimeduses. Ägedus ei ole siin kurjus, vaid kaitse: Bhairava seisab lävel ja ei lase hirmul, valel ega halval üle astuda. Aja isandana tuletab ta meelde, et iga hetk on kallis ja ükski mure ei kesta igavesti.",
effect:"Traditsiooni järgi hajutab mantra hirmu, annab kaitset ja julgust ning aitab lahti lasta sellest, mille aeg on möödas. Kuulajad kirjeldavad tugevat, rahulikku kindlust — nagu seisaks ukse ees valvur, kes ei maga.",
use:"Kaitseks, hirmu hajutamiseks, julguseks, õhtul kodu ja iseenda läve õnnistamiseks.",
how:"Kuula õhtul või siis, kui tunned rahutust, ja korda soovi korral kindla häälega kaasa 27 või 108 korda. Lõpeta rahuliku Om-iga ja vaikusega. Kuulamine üksi, silmad kinni, on samuti täielik harjutus.",
story:"Lugu räägib, et kui Brahma muutus uhkeks ja hakkas end ülimaks pidama, ilmus Shiva otsaesist Bhairava ja lõikas uhkuse läbi. Sellest ajast valvab Bhairava Kashit ja traditsioon ütleb, et kes linna tuleb, küsib kõigepealt tema luba — nii õpib ka rändur alandlikkust."},
{t:"Om Dakshinamurtaye Namaha",slug:"om-dakshinamurtaye-namaha",g:"Shiva · Dakshinamurti, vaikiv õpetaja",cats:["Shiva","Tarkus","Rahu"],needs:["tarkus","rahu","hommik"],
dev:"ॐ दक्षिणामूर्तये नमः",tr:"Oṃ Dakṣiṇāmūrtaye Namaḥ",pr:"Om Dak-ši-naa-muur-ta-je Na-ma-ha",
words:"Om — alghääl; Dakṣiṇā — lõuna; mūrtaye — kujule, kehastusele; Namaḥ — kummardan. Dakshinamurti tähendab „lõuna poole vaatav kuju“ — õpetaja istub näoga lõunasse, õpilased tema ees.",
trans:"„Ma kummardan Dakshinamurti, vaikiva õpetaja ees.“",
expl:"Dakshinamurti on Shiva kui esimene õpetaja (Adi Guru): noor õpetaja istub suure banjanipuu all, tema ümber vanad targad, ja ta õpetab vaikuses — käe chinmudra märgiga, kus nimetissõrm puudutab pöialt. Traditsioon ütleb, et kõige sügavam tarkus ei vaja sõnu: õpilaste kahtlused lahustuvad õpetaja vaikuses nagu udu päikese käes. Tema pikem mantra palub medha't ja prajna't — taipu ja selget arusaamist. Seda mantrat austatakse eriti Lõuna-India templites, kus Dakshinamurti istub peapühamu lõunaseina nišis.",
effect:"Traditsiooni järgi selgitab mantra mõtte, annab tarkust ja sisemist rahu ning aitab vastuseid leida vaikuses, mitte kiirustades. Kuulajad kirjeldavad sügavat rahunemist, nagu istuks vana puu varjus.",
use:"Tarkuse ja selge mõtte jaoks, õppimise eel, hommikul, rahuks ja vaikuses vastuste otsimiseks.",
how:"Kuula hommikul või õppimise eel aeglaselt ja vaikselt; korda soovi korral kaasa 27 või 108 korda sosinal. Neljapäeva peetakse õpetaja päevaks. Pärast kuulamist istu mõni hetk täielikus vaikuses — see vaikus ongi Dakshinamurti õpetus.",
story:"Lugu räägib neljast targast vennast, Sanakast ja tema vendadest, kes otsisid tõde ja leidsid banjanipuu alt noore õpetaja, kes ei lausunud sõnagi. Nad istusid tema ette ja nende kahtlused kadusid iseenesest. Sellest vaikivast õpetusest algab traditsiooni järgi kogu guru-õpilase liin."},
{t:"Om Natarajaya Namaha",slug:"om-natarajaya-namaha",g:"Shiva · Nataraja, tantsu kuningas",cats:["Shiva","Rahu"],needs:["rahu","julgus","õhtu"],
dev:"ॐ नटराजाय नमः",tr:"Oṃ Naṭarājāya Namaḥ",pr:"Om Na-ta-raa-jaa-ja Na-ma-ha",
words:"Om — alghääl; Naṭa — tantsija; rājāya — kuningale; Namaḥ — kummardan. Nataraja on „tantsu kuningas“.",
trans:"„Ma kummardan Nataraja, tantsu kuninga ees.“",
expl:"Nataraja on Shiva tantsiv kuju, üks India tuntuimaid kujutisi: ta tantsib tuleleegide ringis, ühes käes trumm, mille löögist sünnib heli ja maailm, teises tuli, mis vana lahustab; üks käsi näitab „ära karda“ märki ja teine osutab tõstetud jalale, vabanemise poole. Tema jala all on väike deemon Apasmara — unustus ja teadmatus, keda tants hoiab maas. Traditsioon ütleb, et kogu maailma liikumine — aastaajad, hingamine, südame löögid — on selle tantsu rütm.",
effect:"Traditsiooni järgi annab mantra rõõmu, julgust ja kooskõla elu rütmiga ning aitab muutustega kaasa liikuda, mitte neile vastu seista. Kuulajad kirjeldavad kergust kehas ja tahet liikuda või tantsida.",
use:"Rõõmuks ja julguseks, muutuste ajal, õhtul, liikumise ja tantsu kõrvale, elu rütmiga kooskõla otsimiseks.",
how:"Kuula muusikat ja lase kehal vaikselt kaasa liikuda — see mantra sobib kuulamiseks ka kõndides või õrnalt tantsides. Korda soovi korral kaasa 27 või 108 korda. Esmaspäeva peetakse Shiva päevaks.",
story:"Lugu räägib Chidambarami pühamust, kus Shiva tantsis targade Patanjali ja Vyaghrapada palve peale õndsuse tantsu (Ananda Tandava) kuldse saali keskel. Traditsioon ütleb, et see tants ei lõpe kunagi — iga hetk, mil maailm liigub, on tema samm."},
{t:"Brahmaarpanam — toidupalve",slug:"brahmaarpanam",g:"Toidupalve · Bhagavad Gita 4.24",cats:["Rahu"],needs:["rahu","hommik","õhtu"],
dev:"ब्रह्मार्पणं ब्रह्म हविर्ब्रह्माग्नौ ब्रह्मणा हुतम् । ब्रह्मैव तेन गन्तव्यं ब्रह्मकर्मसमाधिना ॥",tr:"Brahmārpaṇaṃ brahma havir brahmāgnau brahmaṇā hutam, brahmaiva tena gantavyaṃ brahmakarmasamādhinā",pr:"Brah-maar-pa-nam brah-ma ha-vir — brah-maag-nau brah-ma-naa hu-tam — brah-mai-va tee-na gan-tav-jam — brah-ma-kar-ma-sa-maa-dhi-naa",
words:"Brahma — piiritu olemus, kõige alus; arpaṇam — ohverdamine, andmine; haviḥ — ohvriand, siin toit; agnau — tules; hutam — ohverdatud; eva — ainult, tõesti; tena — tema poolt; gantavyam — jõutav, saavutatav; karma — tegu; samādhinā — sügava keskendumisega, ühtesulamisega.",
trans:"„Ohverdamine on Brahman, ohvriand on Brahman, Brahmani tulle ohverdab Brahman ise. Kes näeb igas teos ainult Brahmanit, jõuab Brahmanini.“",
expl:"See on Bhagavad Gita 4. peatüki 24. värss, mida Indias lauldakse iga päev enne sööki toidupalvena. Mõte on ilus ja lihtne: toit, sööja, tuli kehas, mis toidu vastu võtab, ja andmise tegu ise — kõik on üks ja sama jumalik olemus. Söömine ei ole siis ahmimine, vaid ohverdamine: toit antakse tänuga tagasi sellele, kellelt kõik tuleb. Paljud pered lisavad teise värsi Vaishvanara tulest kehas, aga see üks värss kannab kogu tähenduse.",
effect:"Traditsiooni järgi muudab palve toidu õnnistatuks (prasad) ja sööja meele tänulikuks ja rahulikuks. Kuulajad ja lauljad kirjeldavad, et pärast palvet süüakse aeglasemalt ja tänuga, iga suutäis maitseb rohkem.",
use:"Enne iga söögikorda, tänulikkuseks toidu eest, rahulikuks söömiseks, hommikul ja õhtul laua ääres.",
how:"Enne sööma hakkamist pane käed kokku, vaata toitu ja kuula palve mängijast või ütle see vaikselt üks kord. Seejärel söö aeglaselt ja tänuga. Kuulamine enne sööki ongi harjutus — lauluhäält ei ole vaja.",
story:"Bhagavad Gitas õpetab Krishna Arjunale, et iga tegu võib olla ohverdamine, kui see tehakse pühendumisega. See värss on selle õpetuse süda ja seepärast on sellest saanud miljonite perede igapäevane toidupalve — väike lause, mis muudab tavalise söögi pühaks."},
{t:"Om Vastu Purushaya Namaha — kodu mantra",slug:"om-vastu-purushaya-namaha",g:"Vastu Purusha · kodu ja maa vaim",cats:["Kaitse","Rahu","Küllus"],needs:["kaitse","rahu","küllus"],
dev:"ॐ वास्तुपुरुषाय नमः",tr:"Oṃ Vāstupuruṣāya Namaḥ",pr:"Om Vaas-tu-pu-ru-šaa-ja Na-ma-ha",
words:"Om — alghääl; Vāstu — elupaik, kodu, maatükk; puruṣāya — purushale, olendile, vaimule; Namaḥ — kummardan. Vastu Purusha on kodu ja maa peal lamav kaitsevaim.",
trans:"„Ma kummardan Vastu Purusha, kodu vaimu ees.“",
expl:"Vastu Purusha on traditsiooni järgi olend, kes lamab iga maatüki ja maja plaani peal: pea kirde suunas, jalad edelasse, keha katab kogu krundi. Vastu shastra, India ehituskunsti õpetus, ütleb, et kui maja on ehitatud tema keha ja ilmakaartega kooskõlas, elavad inimesed rahus ja külluses. Seda mantrat lauldakse uude koju kolides, ehitust alustades ja kodu õnnistades — see on viis küsida maa ja kodu vaimult luba ja õnnistust, mitte võtta ruumi iseenesestmõistetavana.",
effect:"Traditsiooni järgi toob mantra koju rahu, kaitset ja küllust ning lepitab ruumi, kus on olnud tüli või raskust. Kuulajad kirjeldavad sooja, turvalist tunnet — nagu kodu hingaks koos nendega.",
use:"Kodu õnnistamiseks, uude koju kolides, pärast koristust või remonti, kaitseks ja rahuks kodus, külluse jaoks.",
how:"Kuula kodus, võimalusel hommikul või õhtul küünla või lambi valgel, ja korda soovi korral kaasa 11, 27 või 108 korda. Võib kuulata ka koristamise ajal, lastes helil ruumi täita. Kuulamine üksi on samuti õnnistus.",
story:"Lugu räägib, et Vastu Purusha sündis Shiva higist, kui ta võitles deemon Andhakaga, ja kasvas nii suureks, et hakkas maailma ähvardama. Siis surusid jumalad ta maa peale lamama ja lubasid, et iga ehituse alguses austatakse teda esimesena — nii sai temast iga kodu vaikne valvur."},
{t:"Om Parvatyai Namaha",slug:"om-parvatyai-namaha",g:"Jumalannad · Parvati (Uma, Gauri)",cats:["Jumalannad","Rahu","Kaitse"],needs:["rahu","kaitse","õhtu"],
dev:"ॐ पार्वत्यै नमः",tr:"Oṃ Pārvatyai Namaḥ",pr:"Om — Paar-va-tjai — Na-ma-ha",
words:"Om — alghääl, kõige allikas; Pārvatyai — Parvatile, mäe tütrele (parvata — mägi); Namaḥ — kummardan, annan end üle. Parvati teised nimed on Uma ja Gauri, „särav, heledanahaline“.",
trans:"„Ma kummardan Parvati ees.“",
expl:"Parvati on Himaalaja tütar, Shiva kaaslane ning Ganesha ja Kartikeya ema. Kui Durga ja Kali on jumalanna kaitsvad ja ägedad kujud, siis Parvati on tema pehme, emalik külg: kannatlikkus, armastus ja vaikne jõud, mis ei murdu. See on lihtne nimemantra — jumalanna nimi kummarduse vormis — ja just sellepärast on seda hea kuulata ka siis, kui ise laulda ei taha: hääl kordab nime ja sina puhkad selle sees.",
effect:"Traditsiooni järgi annab Parvati mantra rahu, emalikku kaitset ja südame pehmust ning aitab leida kannatlikkust seal, kus jõuga ei saa. Lauljad kirjeldavad tunnet, nagu hoitaks neid õrnalt süles — mure ei kao kohe, aga selle kandmine muutub kergemaks.",
use:"Rahuks ja lohutuseks, kodu ja lähedaste õnnistamiseks, õhtul enne und, esmaspäeval (Shiva ja Parvati päeval).",
how:"Kuula mängijast ja lase häälel mantrat kanda; kui tahad, sosista iga korduse lõpus vaikselt „Namaha“ kaasa. Sobib 27 või 108 korda, eriti õhtul küünlavalgel. Hinga iga korduse vahel rahulikult sisse.",
story:"Lugu räägib, et Parvati võitis Shiva südame mitte ilu, vaid pika ja kindla pühendumusega: ta tegi mägedes rasket askeesi, kuni Shiva ise tema juurde tuli. Seepärast peetakse teda kannatlikkuse ja truuduse jumalannaks, kelle armastus on tugevam kui iga takistus."},
{t:"Om Shri Santoshi Matre Namaha (Santoshi Mata)",slug:"om-santoshi-mata-namaha",g:"Jumalannad · Santoshi Mata",cats:["Jumalannad","Rahu","Küllus"],needs:["rahu","küllus","õhtu"],
dev:"ॐ श्री संतोषी मात्रे नमः",tr:"Oṃ Śrī Santoṣī Mātre Namaḥ",pr:"Om — Šrii — San-too-šii — Maa-tre — Na-ma-ha",
words:"Om — alghääl; Śrī — õnnis, särav; Santoṣī — rahulolu ise (santoṣa — rahulolu, piisavus); Mātre — emale; Namaḥ — kummardan. Mantra on tuntud ka kujul Om Santoshi Matayai Namah — mõlemad tähendavad kummardust ema Santoshi ees.",
trans:"„Ma kummardan õndsa ema Santoshi ees.“",
expl:"Santoshi Mata on rahulolu jumalanna, keda austatakse eriti Põhja-Indias kodudes, mitte ainult templites. Tema nimi ütleb kõik: santosha on rahulolu sellega, mis on — mitte loobumine, vaid süda, mis ei ihalda lõputult juurde. Traditsioon seob teda Ganesha tütreks ja tema austamine levis laialt rahva seas, sest ta on kodu-ema, kelle juurde tullakse lihtsa palvega: anna meile rahu ja piisavust.",
effect:"Traditsiooni järgi toob mantra koju rahu, rahulolu ja leppimist ning hajutab rahutust ja tülisid. Lauljad kirjeldavad kergendust, nagu oleks keegi öelnud: sellest piisab, sa oled hoitud.",
use:"Kodu rahu ja rahulolu jaoks, tänulikkuseks selle eest, mis on, reedel (Santoshi Mata päeval), õhtul.",
how:"Kuula mängijast reede hommikul või õhtul 11, 21 või 108 korda. Traditsioonis pannakse tema ette lamp ja pakutakse röstitud kikerherneid suhkruga; kodus piisab ka küünlast ja vaiksest kuulamisest. Mõtle iga korduse juures ühele asjale, mille eest oled tänulik.",
story:"Santoshi Mata lugu on kodu-lugu: naised pidasid kuusteist reedet järjest tema paastu ja lugesid tema lugu, paludes pere rahu ja õnne. 1975. aastal sai tema austamine üle India tuntuks filmi „Jai Santoshi Maa“ kaudu, mida käidi vaatamas nagu templis — paljajalu ja lilledega."},
{t:"Om Shri Vaishnavi Namaha (Vaishno Devi)",slug:"om-vaishno-devyai-namaha",g:"Jumalannad · Vaishno Devi (Vaishnavi)",cats:["Jumalannad","Kaitse"],needs:["kaitse","julgus","hommik"],
dev:"ॐ श्री वैष्णवी नमः",tr:"Oṃ Śrī Vaiṣṇavī Namaḥ",pr:"Om — Šrii — Vaiš-na-vii — Na-ma-ha",
words:"Om — alghääl; Śrī — õnnis, särav; Vaiṣṇavī — Vaishnavi, Vishnu shakti ehk vägi; Namaḥ — kummardan. Vaishno on Vaishnavi rahvapärane nimi Põhja-Indias; mantra täpsem kuju ongi Om Shri Vaishnavi Namah.",
trans:"„Ma kummardan õndsa Vaishnavi ees.“",
expl:"Vaishno Devi on jumalanna, kelle püha koobas asub Trikuta mägedes Katra lähedal. Traditsioon ütleb, et temas on koos kolm jumalannat — Mahakali, Mahalakshmi ja Mahasaraswati — kolm püha kivi koopa sees. Ta on Durga kuju, keda kutsutakse emaks, kes kutsub oma lapsed ise mäe otsa: öeldakse, et keegi ei lähe Vaishno Devi juurde ilma tema kutsuta.",
effect:"Traditsiooni järgi annab mantra kaitset, julgust ja kindlust, et tee — ka raske mägitee — kantakse lõpuni. Lauljad kirjeldavad jõudu ja selgust, nagu ema käsi seljal lükkaks õrnalt edasi.",
use:"Kaitseks ja julguseks, reisi ja raske tee eel, hommikul päeva alustamiseks, Navaratri ajal.",
how:"Kuula mängijast hommikul 27 või 108 korda, hinga rahulikult kaasa. Kui ees on raske päev või teekond, kuula enne väljumist ja kujutle, et astud iga sammuga kindlamalt.",
story:"Lugu räägib tüdrukust Vaishnavist, kes mediteeris mägedes ja põgenes deemon Bhairon Nathi eest koopasse, kus ta üheksa kuud varjul oli — nagu laps emaüsas. Lõpuks võitis ta deemoni ja jäi koopasse kolme kivina, et iga palverändur saaks tema juurde tulla. Tänaseni ronivad miljonid inimesed Katra teed mööda tema juurde, hüüdes „Jai Mata Di“."},
{t:"Om Renukayai Namaha",slug:"om-renukayai-namaha",g:"Jumalannad · Renuka (Yellamma)",cats:["Jumalannad","Kaitse","Rahu"],needs:["kaitse","julgus","rahu"],
dev:"ॐ रेणुकायै नमः",tr:"Oṃ Reṇukāyai Namaḥ",pr:"Om — Ree-nu-kaa-jai — Na-ma-ha",
words:"Om — alghääl; Reṇukāyai — Renukale (reṇu — tolm, õietolm, peenike kübe); Namaḥ — kummardan. Renukat austatakse Lõuna-Indias ka Yellamma nime all, „kõigi emana“.",
trans:"„Ma kummardan Renuka ees.“",
expl:"Renuka on tark Jamadagni kaaslane ja Parashurama ema. Tema austamine on eriti tugev Karnataka ja Maharashtra külades, kus teda kutsutakse Yellammaks ja tema lauljaid jogatiteks — naised, kes kannavad tema laule külast külla väikese trummi saatel. Renuka on ema, kes on ise läbi elanud surma ja ülestõusmise, seepärast peetakse teda eriti lähedaseks neile, kes on kannatanud ja ikka edasi elavad.",
effect:"Traditsiooni järgi annab mantra kaitset, julgust ja emalikku tuge raskel ajal ning aitab pärast kaotust uuesti elule tõusta. Lauljad kirjeldavad toorest, maalähedast jõudu — nagu maa ise hoiaks.",
use:"Kaitseks ja julguseks, pärast raskust uuesti alustamiseks, emade ja naiste õnnistuseks, teisipäeval ja reedel.",
how:"Kuula mängijast 27 või 108 korda kindla, rahuliku hingamisega. See mantra kõlab sageli tugevate häälte ja trummiga — lase rütmil end kanda, kaasa laulma ei pea.",
story:"Lugu räägib, et Renuka pea raiuti maha ja tema poeg Parashurama palus isalt ema ellu tagasi — ja Renuka tõusis uuesti, aga teise naise kehaga, mistõttu teda austatakse ka madala päritoluga naiste kaitsjana. Seepärast on tema tempel Saundattis paik, kuhu kõik on oodatud, olenemata sellest, kes nad on."},
{t:"Om Shri Sitayai Namaha",slug:"om-sitayai-namaha",g:"Jumalannad · Sita",cats:["Jumalannad","Rahu","Kaitse"],needs:["rahu","julgus","hommik"],
dev:"ॐ श्री सीतायै नमः",tr:"Oṃ Śrī Sītāyai Namaḥ",pr:"Om — Šrii — Sii-taa-jai — Na-ma-ha",
words:"Om — alghääl; Śrī — õnnis, särav; Sītāyai — Sitale (sītā — künnivagu, maa soon, kust ta leiti); Namaḥ — kummardan. Mantra tuntud kuju on Shri lisandiga: Om Shri Sitayai Namah.",
trans:"„Ma kummardan õndsa Sita ees.“",
expl:"Sita on Ramayana kangelanna, Rama kaaslane ja Lakshmi kehastus, kelle leidis kuningas Janaka põllult künnivaost — maa tütre. Tema tugevus ei ole relvades, vaid väärikuses ja vastupidavuses: ta käis Ramaga metsa pagendusse, elas vangistuses Lanka saarel ega murdunud. Traditsioon austab teda kannatlikkuse, truuduse ja sisemise puhtuse jumalannana.",
effect:"Traditsiooni järgi annab mantra rahu, kannatlikkust ja vaikset jõudu raskuste keskel ning õnnistab kodu ja kooselu. Lauljad kirjeldavad maandavat rahu, nagu jalad oleksid kindlalt maas.",
use:"Rahuks ja kannatlikkuseks, kodu õnnistamiseks, hommikul, Sita Navami ja Rama Navami ajal.",
how:"Kuula mängijast hommikul 21, 27 või 108 korda. Istu võimalusel põrandal või tunneta jalgu maas — Sita on maa tütar ja mantra maandab. Mängijas kõlab lähedane vorm Sita Ram, Sita ja Rama nimed koos.",
story:"Kui Sita lõpuks maa ema juurde tagasi palus, avanes maa ja võttis tütre oma sülle — seepärast öeldakse, et Sita sündis maast ja läks maasse tagasi. Tema lugu õpetab, et vaikus ja väärikus võivad olla tugevamad kui iga sõda."},
{t:"Om Hreem Shri Radhikayai Namaha",slug:"om-radhikayai-namaha",g:"Jumalannad · Radha (Radhika)",cats:["Jumalannad","Vishnu/Krishna","Rahu"],needs:["rahu","õhtu","küllus"],
dev:"ॐ ह्रीं श्रीराधिकायै नमः",tr:"Oṃ Hrīṃ Śrī Rādhikāyai Namaḥ",pr:"Om — Hriim — Šrii — Raa-dhi-kaa-jai — Na-ma-ha",
words:"Om — alghääl; Hrīṃ — jumalanna seemnehääl, südame ja shakti silp; Śrī — õnnis, särav; Rādhikāyai — Radhikale, Radhale; Namaḥ — kummardan. Kaheksasilbiline kuju Hreem ja Shri lisandiga on Radha mantra tuntud vorm.",
trans:"„Ma kummardan õndsa Radhika ees.“",
expl:"Radha on Krishna armastatu ja jumaliku armastuse enda kehastus Vrindavani lugudes. Traditsioon ütleb, et Krishna nimi ei ole täielik ilma Radhata — seepärast öeldakse alati „Radhe Krishna“ ja Radha nimi käib ees. Radha ei palu midagi, ta lihtsalt armastab; tema pühendumust peetakse kõrgeimaks, sest selles ei ole omakasu.",
effect:"Traditsiooni järgi avab mantra südame, täidab selle armastuse ja magusa rahuga ning hajutab üksildust ja kurbust. Lauljad kirjeldavad soojust rinnus ja naeratust, mis tuleb iseenesest.",
use:"Südame avamiseks, armastuse ja rõõmu jaoks, õhtul, Radha Ashtami ajal, koos Krishna mantratega.",
how:"Kuula mängijast õhtul 27 või 108 korda; mängijas kõlab lähedane vorm „Radhe Radhe“, Radha nime kordamine lauluna. Lase meloodial hingamist kanda ja kui tahad, korda vaikselt „Radhe“ iga rea lõpus.",
story:"Vrindavanis öeldakse tänaseni tervituseks „Radhe Radhe“ — kogu küla elab tema nimega. Lugu räägib, et kui Krishna flööti mängis, tuli kogu mets kuulama, aga flööt mängis ainult ühele: Radhale. Seepärast peetakse Radhat selleks, kelle armastus tõmbab isegi jumala enda juurde."},
{t:"Om Rukminyai Namaha",slug:"om-rukminyai-namaha",g:"Jumalannad · Rukmini",cats:["Jumalannad","Vishnu/Krishna","Küllus"],needs:["küllus","rahu","julgus"],
dev:"ॐ रुक्मिण्यै नमः",tr:"Oṃ Rukmiṇyai Namaḥ",pr:"Om — Ruk-min-jai — Na-ma-ha",
words:"Om — alghääl; Rukmiṇyai — Rukminile (rukma — kuld, särav kaunistus; „kullasärane“); Namaḥ — kummardan.",
trans:"„Ma kummardan Rukmini ees.“",
expl:"Rukmini on Vidarbha printsess, Krishna esimene ja peamine kuninganna Dwarkas ning Lakshmi kehastus. Erinevalt Radhast, kes on armastuse salajane ja metsik külg, on Rukmini armastuse kuninglik ja väärikas külg: ta valis Krishna ise, kirjutas talle kirja ja palus end ära viia, kui teda taheti teisele mehele anda. Maharashtras austatakse teda Rakhumaina, Vithoba kaaslasena Pandharpuris.",
effect:"Traditsiooni järgi annab mantra väärikust, julgust oma südame järgi valida, kodu küllust ja rahu. Lauljad kirjeldavad kindlat, kuninglikku rahu — teadmist, mis on õige, ja julgust seda öelda.",
use:"Julguseks oma valikute juures, kodu külluse ja rahu jaoks, reedel, Rukmini Ashtami ajal.",
how:"Kuula mängijast 27 või 108 korda; mängijas kõlab lähedane vorm, Rukmini stotra ehk kiidulaul muusikaga. Kuula hommikul või õhtul ja mõtle ühele otsusele, mille juures vajad selgust.",
story:"Rukmini kiri Krishnale on Bhagavata Purana üks ilusamaid kohti: printsess kirjutas võõrale mehele, keda ta polnud näinud, et tema süda on juba valinud — ja Krishna tuli vankriga ja viis ta kõigi silme all ära. Seepärast peetakse Rukminit naiseks, kes ei oodanud luba, vaid valis ise."},
{t:"Om Satyabhamayai Namaha",slug:"om-satyabhamayai-namaha",g:"Jumalannad · Satyabhama",cats:["Jumalannad","Vishnu/Krishna","Kaitse"],needs:["julgus","kaitse","küllus"],
dev:"ॐ सत्यभामायै नमः",tr:"Oṃ Satyabhāmāyai Namaḥ",pr:"Om — Sat-ja-bhaa-maa-jai — Na-ma-ha",
words:"Om — alghääl; Satyabhāmāyai — Satyabhamale (satya — tõde; bhāmā — särav, kirglik naine; „tõe sära“); Namaḥ — kummardan. See on nimemantra — jumalanna nimi kummarduse vormis, nagu nimede loetlustes öeldakse.",
trans:"„Ma kummardan Satyabhama ees.“",
expl:"Satyabhama on Krishna kuninganna, keda traditsioon peab Bhudevi, maa jumalanna kehastuseks. Kui Rukmini on vaikne väärikus, siis Satyabhama on tuli: uhke, kirglik ja julge. Ta sõitis Krishnaga lahingusse deemon Narakasura vastu ja lugu ütleb, et just tema käsi andis viimase hoobi. Maa tütrena kannab ta endas maa jõudu — viljakust, küllust ja kaitset.",
effect:"Traditsiooni järgi annab mantra julgust, eneseväärikust ja jõudu enda eest seista ning kutsub ellu küllust. Lauljad kirjeldavad sirget selga ja selget häält — tunnet, et ma ei tee end väiksemaks.",
use:"Julguseks ja eneseväärikuseks, kaitseks, külluse jaoks, siis kui on vaja enda eest seista.",
how:"Kuula mängijast 27 või 108 korda sirge seljaga; mängijas kõlab lähedane vorm, Satyabhama dhyanam ehk sanskritikeelne kiidulaul muusikaga. Hinga sügavalt ja tunneta jalgu maas, nagu maa annaks jõudu.",
story:"Kuulus lugu räägib kaalumisest: Satyabhama pani kaalule kõik oma kulda ja juveele, et Krishna kaalu üles kaaluda, aga kaal ei liikunud — kuni Rukmini pani teisele poole ühe tulsi lehe armastusega ja kaal vajus. Lugu õpetab, et armastus kaalub rohkem kui kuld, ja Satyabhama õppis seda oma uhkuse hinnaga."},
];

/* Kontrollitud lauluga videod (hääl + muusika). ID on kontrollitud veebiotsinguga;
   kus videot siin pole, jääb kaardile otsingulink ja väli ootab hilisemat täitmist. */
const VIDEOS = {
"om-dum-durgayei-namah":{id:"QbvtVFDsDQ8",title:"Om Dum Durgayei Namah — 108 korda",by:"YouTube"},
"gayatri-mantra":{id:"6d0mSGmE9RA",title:"Gayatri mantra",by:"Deva Premal"},
"om-namah-shivaya":{id:"syhGZ-wbsHQ",title:"Rest in Shiva — Om Namah Shivaya, 1 tund",by:"Shanti Dhvani"},
"hare-krishna":{id:"KNyqxoDqxtE",title:"Hare Krishna Mahamantra Kirtan, 90 min",by:"HG Pavan Nitai Prabhu"},
"mahamrityunjaya":{id:"mAn-HXVfzRc",title:"Mahamrityunjaya Mantra 108 Times",by:"YouTube"},
"om-mani-padme-hum":{id:"MgRs0g60Ze0",title:"Om Mani Padme Hum — munkade laul",by:"Tanuh Mantra Music"},
"om-gam-ganapataye-namaha":{id:"XTkyzR3zIss",title:"Om Gam Ganapataye Namaha, 23 min",by:"SURBHAVA"},
"om-shreem-mahalakshmiyei-namaha":{id:"AJbhLuGI9vQ",title:"Mahalakshmi Mantra 108 Times",by:"Sanvishri Sathish"},
"lokah-samastah":{id:"BnLhzT3EwFQ",title:"Lokah Samastah Sukhino Bhavantu 108 Times",by:"Tirumala Tirupati Vaibhavam"},
"om-namo-narayanaya":{id:"g0j5Ovfy13M",title:"Om Namo Narayanaya 108 Times with Counter",by:"Kirtan Hour"},
"om-aim-saraswatyai-namaha":{id:"dkYB-6pQXGo",title:"Saraswati Mantra, 30 min",by:"Ananta Naad"},
"om-hanumate-namaha":{id:"bd7wiSEq2TM",title:"Om Hanumate Namah 108 Times",by:"YouTube"},
"dasha-mahavidya-nama":{id:"pI6lnWIeKrQ",title:"Dashmahavidya Mantra 108 korda",by:"Divya Samagri"},
"durga-gayatri":{id:"qz94spx8LtM",title:"Durga Gayatri mantra",by:"POWER MANTRA"},
"lakshmi-gayatri":{id:"ZbrPYcYYsYA",title:"Shri Lakshmi Gayatri Mantra 21 korda",by:"YouTube"},
"saraswati-gayatri":{id:"eSjcpwDTtKo",title:"Saraswati Gayatri Mantra 108 korda",by:"Darshana · Meditation Manthra Sadhana"},
"rudra-gayatri":{id:"A-HTcdSVexk",title:"108 Rudra Gayatri laulu",by:"YouTube"},
"vishnu-gayatri":{id:"ufVwJ0Cd7vA",title:"Vishnu Gayatri Mantra",by:"Angel"},
"krishna-gayatri":{id:"Ja-uKXYd4HY",title:"Krishna Gayatri Mantra",by:"YouTube"},
"ganesha-gayatri":{id:"ThIlgxCIUQY",title:"Ganesha Gayatri Mantra 108 korda (20 min)",by:"Aks & Lakshmi"},
"karpur-gauram":{id:"OXm-NImzT-o",title:"Karpura Gauram Karunavtaram — Shiva mantra",by:"Uthara Unnikrishnan · Times Music Spiritual"},
"achyutam-keshavam":{id:"xAhTUzbaJKk",title:"Achyutam Keshavam Krishna Damodaram — bhajan",by:"Karishma Rathore"},
"om-achyutaya-anantaya-govindaya":{id:"tUHJi7jHpws",title:"Achyutaya Namah Anantaya Namah Govindaya Namah",by:"The Spiritual Talks"},
"om-ghrini-suryaya-namaha":{id:"XYopppKAVkQ",title:"Om Ghrini Suryaya Namaha — Surya mantra",by:"Cosmic Therapy"},
"om-sarve-bhavantu-sukhinah":{id:"vk-afYw0RUQ",title:"Om Sarve Bhavantu Sukhinah",by:"YouTube"},
"karagre-vasate-lakshmi":{id:"jz4E1Wa-O1s",title:"Morning Prayer — Karagre Vasate Lakshmi",by:"Sundara Sangita"},
"om-bagalamukhyai-namaha":{id:"jg9Se3jzFZM",title:"Bagalamukhi mantra 108 korda",by:"Musinara"},
"om-matangyai-namaha":{id:"n-f67upxiPg",title:"Om Matangyai Namah — Matangi Mahavidya laul",by:"The Divine Shakti"},
"om-bhuvaneshvaryai-namaha":{id:"s3ic18tZ8fw",title:"Bhuvaneshvari Stuti — sanskriti laul",by:"Dinesh Deckker · Dinsu Spiritual"},
"om-kamalayai-namaha":{id:"C2Mo8hq0w5w",title:"Kamala seemnemantra 108 korda",by:"Musinara"},
"om-lalitayai-namaha":{id:"KkVpuNaMrX0",title:"Bala Tripura Sundari mantra Aim Klim Sauh 108 korda",by:"Tirumala Tirupati Vaibhavam"},
"om-bhairavyai-namaha":{id:"aYwlR8YsFfY",title:"Bhairavi Gayatri mantra 108 korda",by:"Chant Central"},
"om-chinnamastayai-namaha":{id:"ZsF13fMcWYI",title:"Chinnamasta seemnemantra laul",by:"Musinara"},
"om-dhumavatyai-namaha":{id:"uUrl8yxjGRY",title:"Dhumavati seemnemantra laul",by:"Musinara"},
"om-suryaya-namaha":{id:"zE4QoQtggJo",title:"Om Suryaya Namaha — Surya mantra päikesetõusuks",by:"BHAKTI SAGAR PRODUCTIONS"},
"om-chandraya-namaha":{id:"f72_AImqAl8",title:"Chandra seemnemantra 108 korda",by:"Sanatan Records"},
"om-mangalaya-namaha":{id:"6RRcIlFatq8",title:"Mangala (Bhauma) seemnemantra 108 korda",by:"Nirmal Bhakti Sagar"},
"om-budhaya-namaha":{id:"GAAoG_pr0rc",title:"Budha seemnemantra 108 korda",by:"Nirmal Bhakti Sagar"},
"om-gurave-namaha":{id:"MOKrlXalKyU",title:"Guru (Brihaspati) seemnemantra 108 korda",by:"Nirmal Bhakti Sagar"},
"om-shukraya-namaha":{id:"nNoUsSHMvec",title:"Shukra mantra",by:"YouTube"},
"om-shanishcharaya-namaha":{id:"cmszbZysCKg",title:"Shani mantra Om Sham Shanaishcharaya Namah 108 korda",by:"Sanatan Records"},
"om-rahave-namaha":{id:"Qxzlpn7Q5C0",title:"Rahu seemnemantra 108 korda",by:"EKAPINAKA MANTRA"},
"om-ketave-namaha":{id:"2llFL528koA",title:"Rahu ja Ketu seemnemantrad 108 korda",by:"YouTube"},
"om-vakratundaya-namaha":{id:"F_lt6rRAHzg",title:"Vakratunda Mahakaya mantra 108 korda",by:"Mantra Sadhana 108"},
"om-ekadantaya-namaha":{id:"gskgxccStMc",title:"Om Ekadantaya Namah",by:"Sanatan Records"},
"om-anjaneyaya-namaha":{id:"OhF0O9nb5t8",title:"Namo Bhagavate Anjaneyaya Mahabalaya Swaha 108 korda",by:"Bhakti Bhajan Mantra"},
"om-purnamadah":{id:"-6FVEqJWI-8",title:"Aum Poornamadah Poornamidam",by:"Charumathy / Krishnan"},
"om-sahana-vavatu":{id:"tn_mN3s1GV0",title:"Shanti mantra Om Sahana Vavatu",by:"Uma Mohan, G. Gayathri Devi, Saindhavi, R. Ramya"},
"hanuman-gayatri":{id:"_d7ZgIX_kDo",title:"Hanuman Gayatri mantra — hommikulaul",by:"Himanshu Goswami · Studio Hariom"},
"kubera-mantra":{id:"-aCFybO1byA",title:"Om Yakshaya Kuberaya — Kubera mantra",by:"Blissful Mantra"},
"om-namo-bhagavate-rudraya":{id:"H38dRE1HrH8",title:"Rudra mantra — Om Namo Bhagavate Rudraya",by:"Rudra Bhakti"},
"om":{id:"ZQjQK97Hm9Y",title:"Om laul 108 korda",by:"The Soft Hour"},
"om-kreem-kalikayai-namaha":{id:"bprMrNGk0gg",title:"Om Kreem Kalikayai Namah 108 korda",by:"Soulful Peace Mantras"},
"om-namo-bhagavate-vasudevaya":{id:"keKHklrKXKc",title:"Om Namo Bhagavate Vasudevaya 108 korda",by:"Ketaki Chaitanya, Dhananjay Mhaskar"},
"asato-ma-sadgamaya":{id:"9JrrSvdACY8",title:"Asato Ma Sadgamaya — pimedusest valgusesse",by:"SANMAY Sounds"},
"om-shanti":{id:"m91XpS8oO4E",title:"Om Shanti Shanti Shanti — rahulaul",by:"Lightwork Frequencies"},
"so-ham":{id:"NXaPVhWxyKE",title:"So Hum mantra — naishääl",by:"Tanuh Mantra Music"},
"om-tare-tuttare-ture-svaha":{id:"iVWniA-m3R0",title:"Rohelise Tara mantra 108 korda",by:"Meditative Mind · Dilpreet Bhatia"},
"navarna-mantra":{id:"foV1AZ4t67g",title:"Aim Hreem Kleem Chamundayei Vichche 108 korda",by:"Teesha Nigam / Tune Heritage"},
"ya-devi-sarva-bhuteshu":{id:"cueLBuoZJFg",title:"Ya Devi Sarva Bhuteshu",by:"Manya Mamgai / Kripa Record"},
"om-aim-kleem-sauh":{id:"__ijwEMHL6I",title:"Om Aim Kleem Sauh Tripura Sundariyai Namah",by:"Gina Khabi"},
"om-hreem-namah":{id:"qwKjKx3rGGA",title:"Hreem seemnehääl 108 korda",by:"YouTube"},
"om-kleem-krishnaya-namaha":{id:"EUAycT4RdYo",title:"Om Kleem Krishnaya Namaha 108 korda",by:"YouTube"},
"sri-ram-jai-ram":{id:"MwdPsjAZO6M",title:"Shri Ram Jai Ram Jai Jai Ram — 30 min",by:"@mantraforlife07"},
"om-vishnave-namaha":{id:"D5YhApXifcQ",title:"Om Vishnave Namah 108 korda",by:"Daily Darshan Adesh"},
"om-dyauh-shanti":{id:"GNlbyXObJTo",title:"Shanti Paath — veedalaul",by:"Sonic Octaves Shraddha · Rahul Ghate"},
"gate-gate-paragate":{id:"96UmYYYDEm4",title:"Südamesuutra mantra Gate Gate Paragate",by:"@seedsofawakening"},
"om-ah-hum":{id:"nbNyUM-x9DM",title:"Om Ah Hum mantra",by:"YouTube"},
"om-namo-amitabhaya":{id:"AZjer_Sf4fk",title:"Namo Amitabha — 1 tund",by:"Sanskrit Sound Healing"},
"om-agnaye-namaha":{id:"LDHAkthiF_U",title:"Agni Gayatri 108 korda",by:"YouTube"},
"om-varunaya-namaha":{id:"f-xYrJKUncA",title:"Varuna Gayatri mantra",by:"YouTube"},
"om-prithivyai-namaha":{id:"csNGToAkATk",title:"Prithvi Mata mantra",by:"Sanatan Hindu Mantra"},
"om-subrahmanyaya-namaha":{id:"G1lhlXUnq1M",title:"Subrahmanya juurmantra",by:"Rajshri Soul"},
"om-dattatreyaya-namaha":{id:"gSbsFJU84B0",title:"Om Namo Dattatreya Namaha 108 korda",by:"Bhakthi Nidhi"},
"annapurna-mantra":{id:"hlCDMJGrBK8",title:"Annapurna Stotram sõnadega",by:"Ramadevi Rao"},
"sarvesham-svastir-bhavatu":{id:"9NgdtgHvYQo",title:"Om Sarvesham Svastir Bhavatu — shanti mantra",by:"Divya Bhakti"},
"mahishasura-mardini-stotram":{id:"BJKy86JdcMs",title:"Aigiri Nandini — Mahishasura Mardini stotra Durga auks",by:"Nivedita Padmanabhan"},
"lingashtakam":{id:"txHgG6B_DSs",title:"Lingashtakam — Brahma Murari, Shiva ülistuslaul",by:"Shree Naval Kishori"},
"hanuman-chalisa-algus":{id:"qW7HIcV1zgQ",title:"Hanuman Chalisa — kogu laul algusest lõpuni",by:"Chethan Naik · Sunbright Music Spiritual"},
"durga-chalisa-algus":{id:"AXvmt88JLWg",title:"Durga Chalisa — kogu laul sõnadega",by:"Anuradha Paudwal"},
"lakshmi-chalisa-algus":{id:"tNwmNfu-vAc",title:"Lakshmi Chalisa — kogu laul",by:"Anuradha Paudwal"},
"saraswati-vandana":{id:"Njc1Hu6WPDU",title:"Saraswati Vandana — Ya Kundendu",by:"Shreya Ghoshal"},
"ganesh-chalisa-algus":{id:"WyHFSjN0miU",title:"Ganesh Chalisa — kogu laul",by:"Anuradha Paudwal"},
"shiva-tandava-algus":{id:"S980-z1qx3g",title:"Shiva Tandava Stotram — Jata Tavi",by:"Shankar Mahadevan"},
"om-sri-ramaya-namaha":{id:"2bOLRCvmwIk",title:"Om Shri Ramaya Namah — 108 korda",by:"YouTube"},
"om-namo-venkatesaya":{id:"zNQ_tJ9C1M4",title:"Om Namo Venkatesaya — 108 korda",by:"YouTube"},
"om-parvatyai-namaha":{id:"oXvjmMRifyU",title:"Om Parvatyai Namaha — Parvati mantra, 1 tund naishäälega",by:"Shanti Dhvani"},
"om-santoshi-mata-namaha":{id:"htVWzVWAk18",title:"Om Shri Santoshi Mahamaya 108 korda (lähedane vorm — Santoshi Mata kiidulaul)",by:"believe in god"},
"om-vaishno-devyai-namaha":{id:"h6MaFaX3Slo",title:"Vaishnavi Mata mantra 108 korda (Vaishno Devi)",by:"Sadhana Sargam"},
"om-renukayai-namaha":{id:"26pZeZMJWv0",title:"Om Sri Renukay Namah — Renuka mantra 108 korda",by:"Tejas Desai · Orange Music"},
"om-sitayai-namaha":{id:"zu9OxW80AUk",title:"Sita Ram 108 korda loenduriga (lähedane vorm — Sita ja Rama nimed koos)",by:"Jagravani"},
"om-radhikayai-namaha":{id:"GbEFCzg1A2Y",title:"Radhe Radhe — Radha nime laul 108 korda (lähedane vorm)",by:"Radha Devi · Ellora"},
"om-rukminyai-namaha":{id:"0tE2A9LPtoI",title:"Rukmini stotra — kiidulaul muusikaga (lähedane vorm)",by:"YouTube"},
"om-satyabhamayai-namaha":{id:"8169eFY9a9o",title:"Satyabhama dhyanam — sanskritikeelne kiidulaul (lähedane vorm)",by:"EPIC MYTHOS"},
"om-sri-gurubhyo-namaha":{id:"hjt78hJ3Y4Y",title:"Om Hreem Sri Gurubhyo Namaha — guru mantra 108 korda (lähedane vorm Hreem lisandiga)",by:"Sri M · The Satsang Foundation"},
"om-bhadram-karnebhih":{id:"_1AppvuKKt4",title:"21 veeda rahumantrat sõnade ja tähendusega, nende seas Om Bhadram Karnebhih (kogumik)",by:"YouTube"},
"om-vayave-namaha":{id:"kpIAQAgXIhk",title:"Vayu Gayatri mantra (lähedane vorm — tuulejumala Vayu gayatri)",by:"Dr R. Thiagarajan"},
"om-narasimhaya-namaha":{id:"dkm-Aw_6EfM",title:"Om Narasimhaya Namaha — lauluga",by:"Mass Bhakti Sagara"},
"om-hayagrivaya-namaha":{id:"dWRi8CLKDqo",title:"Hayagriva stotra — lähedane vorm, kiituslaul Hayagrivale",by:"Yasoda Kumara Dasa"},
"dhanvantari-mantra":{id:"MwwGWAgtjFI",title:"Dhanvantari mantra 108 korda — pikem vorm, sõnad ekraanil",by:"Rajshri Soul"},
"om-garudaya-namaha":{id:"krUxu_kkSP4",title:"Garuda Gayatri mantra 108 korda — lähedane vorm",by:"Jothishi"},
"om-matsyaya-namaha":{id:"62vMAf_V7yw",title:"Matsya avataari mantra 108 korda",by:"Chant Central"},
"om-kurmaya-namaha":{id:"zeUX4K2lP4M",title:"Kurma avataari mantra 108 korda",by:"Chant Central"},
"om-varahaya-namaha":{id:"uB33sX-o6v4",title:"Om Bhu Varahaya Namah 108 korda — lähedane vorm, Bhu lisandiga",by:"Pratik Gautam"},
"om-vamanaya-namaha":{id:"Xa9UL96TPK0",title:"Vamana avataari mantra 108 korda",by:"YouTube"},
"om-parashuramaya-namaha":{id:"m1I2AJwILRg",title:"Kümne avataara mantrad koos — Parashurama mantra nende seas",by:"Aadinaad Studio"},
"om-gangayai-namaha":{id:"eLqLeUubKPQ",title:"Om Gangayai Namaha — lauluga, hispaaniakeelsete ridadega",by:"YouTube"},
"om-indraya-namaha":{id:"hRxpMlCACCI",title:"Om Indraya Namah — lauluga",by:"Zee Music Devotional"},
"om-hreem-namah-shivaya":{id:"_pDbZo435Lg",title:"Om Hreem Namah Shivaya 108 korda",by:"Bhakti Bhajan Mantra"},
"om-kartikeyaya-namaha":{id:"Uq9svf7_HzM",title:"Om Shri Kartikeyaya Namaha — mantra laul (lähedane vorm, Shri lisandiga)",by:"Dhyanyog"},
"om-swamiye-saranam-ayyappa":{id:"pv05o8-Asg8",title:"Om Swamiye Sharanam Ayyappa — 108 korda",by:"Akhanda Bhakthi Vani"},
"om-brahmane-namaha":{id:"FWoRoBS5Y1Q",title:"Om Brahmane Namaha — Brahma mantra, 1008 korda",by:"YouTube"},
"om-vishvakarmane-namaha":{id:"g0Py9N9IhyA",title:"Om Namo Vishvakarmane — 108 korda (lähedane vorm)",by:"Vijith Anandh B"},
"om-kala-bhairavaya-namaha":{id:"p8xQhZtaTbU",title:"Om Kaal Bhairavaya Namah — 1008 korda loenduriga",by:"Naad Kripa"},
"om-dakshinamurtaye-namaha":{id:"41GWMVR1nTo",title:"Dakshinamurti põhimantra Om Namo Bhagavate Dakshinamurthaye — 108 korda, 1 tund (lähedane pikem vorm)",by:"AI Devotional Media"},
"om-natarajaya-namaha":{id:"Co3b86OJoxs",title:"Om Nataraja Ki Jai — Nataraja laul muusikaga (lähedane vorm)",by:"LuckyMantraMusic"},
"brahmaarpanam":{id:"jhhielbRriU",title:"Brahmarpanam — toidupalve enne sööki sõnadega",by:"YouTube"},
"om-vastu-purushaya-namaha":{id:"pzVlVIo9t1c",title:"Om Namaste Vastu Purushaya — Vastu rahu mantra, 11 korda (lähedane pikem vorm)",by:"Team of God's Chanting"},
"om-samudraya-namaha":{id:"ch8jZnu6qVk",title:"Varuna Suktham — veeda laul vete ja ookeani jumalale Varunale (lähedane vorm)",by:"Sanskrit ePatasala"},
"deepam-jyoti-parabrahma":{id:"PRNCcEDdCXk",title:"Deep Prajwalan mantra — õhtulambi palved Shubham Karoti ja Deepa Jyoti, 11 korda",by:"Sairam Iyer"}
};
MANTRAS.forEach(m=>{ m.video = VIDEOS[m.slug] || null; });

const BIJA = [
{seed:"Om",dev:"ॐ",pr:"Om",meaning:"Alghääl, kõige allikas. Algab peaaegu iga mantra ja ühendab laulja vaikse keskmega."},
{seed:"Dum",dev:"दुं",pr:"Dum",meaning:"Durga seemnehääl — kaitse, julgus ja ema jõud ühes silbis."},
{seed:"Kreem",dev:"क्रीं",pr:"Kriim",meaning:"Kali seemnehääl — muundumine, hirmust vabanemine, vana lõikamine."},
{seed:"Shreem",dev:"श्रीं",pr:"Šriim",meaning:"Lakshmi seemnehääl — küllus, ilu, õnn ja tänulikkus."},
{seed:"Aim",dev:"ऐं",pr:"Aim",meaning:"Saraswati seemnehääl — tarkus, kõne, õppimine ja muusika."},
{seed:"Gam",dev:"गं",pr:"Gam",meaning:"Ganesha seemnehääl — takistuste eemaldamine ja hea algus."},
{seed:"Hreem",dev:"ह्रीं",pr:"Hriim",meaning:"Südame ja Shakti seemnehääl — sisemine soojus, kindlus ja jumalanna kohalolu."},
{seed:"Kleem",dev:"क्लीं",pr:"Kliim",meaning:"Armastuse ja tõmbe seemnehääl — Krishna ja südame avanemine."},
{seed:"Hum",dev:"हूं",pr:"Hum",meaning:"Südame ja kaitse seemnehääl — ühtsus, kindlus, sisemine tuli."},
{seed:"Sauh",dev:"सौः",pr:"Sauh",meaning:"Tripura Sundari seemnehääl — vabanemine ja südame sära."},
{seed:"Aim–Hreem–Kleem",dev:"ऐं ह्रीं क्लीं",pr:"Aim — Hriim — Kliim",meaning:"Kolm jumalannat koos: tarkus, küllus ja jõud. Navarna mantra süda."},
{seed:"Svaha",dev:"स्वाहा",pr:"Svaa-haa",meaning:"„Olgu nii“ — palve antakse tulele üle, nagu annetus leekidesse."}
];

const NEEDS = [
{key:"kaitse",label:"🛡 Kaitse"},{key:"rahu",label:"🕊 Rahu"},{key:"julgus",label:"🔥 Julgus"},
{key:"küllus",label:"🌸 Küllus"},{key:"tarkus",label:"📚 Tarkus"},{key:"hommik",label:"☀ Hommik"},{key:"õhtu",label:"🌙 Õhtu"}
];
const CATS = ["Kõik","Jumalannad","Shiva","Vishnu/Krishna","Planeedid","Rahu","Kaitse","Küllus","Tarkus","Hommik"];

let activeCat="Kõik", activeNeed=null, query="", favOnly=false;
let favorites = new Set(JSON.parse(localStorage.getItem("mantra-favorites")||"[]"));

const $ = s=>document.querySelector(s);
const esc = s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const songSearch = m=>"https://www.youtube.com/results?search_query="+encodeURIComponent(m.t+" mantra chant music");
const sourceSearch = m=>"https://en.wikipedia.org/w/index.php?search="+encodeURIComponent(m.t.replace(/ —.*/,""));

function singalongHTML(m){
  const syl=m.pr.replace(/[()]/g,"").split(/[\s—–-]+/).filter(Boolean)
    .map(s=>`<span class="syl">${esc(s)}</span>`).join(" ");
  return `<div class="singalong">
    <div class="words-big">${esc(m.tr)}</div>
    <div class="syllables" aria-label="Hääldus silp-silbilt">${syl}</div>
    <div class="listen-note">🎧 Kuula rahulikult — lauluhäält ei ole vaja. Vaikne ümisemine või mõttes kordamine on samuti mantra kasutamine. Salvestus kordab mantrat palju kordi (kordus/loop): kuula nii kaua, kui soovid.</div>
  </div>`;
}
function videoHTML(m){
  if(m.video){
    return `<div class="video-box">
      <button type="button" class="video-play" data-play="${esc(m.video.id)}" data-title="${esc(m.video.title)}">▶ Kuula laulu muusikaga</button>
      <div class="video-meta">${esc(m.video.title)} · ${esc(m.video.by)} ·
      <a href="https://www.youtube.com/watch?v=${esc(m.video.id)}" target="_blank" rel="noopener">ava algallikas</a></div>
      <div class="video-slot"></div>
      ${singalongHTML(m)}
    </div>`;
  }
  return `<div class="video-box"><a class="video-play" style="display:block;text-align:center;text-decoration:none" href="${songSearch(m)}" target="_blank" rel="noopener">▶ Kuula laule muusikaga</a>
  <div class="video-meta">Laulud avanevad algallikas (YouTube otsing selle mantra nimega) ja korduvad seal palju kordi.</div>
  ${singalongHTML(m)}</div>`;
}

function cardHTML(m){
  const fav = favorites.has(m.slug);
  return `<article class="card${m.featured?" featured":""}" id="mantra-${esc(m.slug)}">
    <button type="button" class="fav-btn${fav?" active":""}" data-fav="${esc(m.slug)}" aria-label="Lemmik" aria-pressed="${fav}">${fav?"♥":"♡"}</button>
    ${m.featured?'<span class="badge">★ Esiletõstetud</span>':""}<span class="badge">${esc(m.g)}</span>
    <h3>${esc(m.t)}</h3>
    <div class="devanagari">${esc(m.dev)}</div>
    <div class="translit">${esc(m.tr)}</div>
    <p class="pron">Hääldus: <strong>${esc(m.pr)}</strong></p>
    <p>${esc(m.trans)}</p>
    <p><strong>Milleks:</strong> ${esc(m.use)}</p>
    ${videoHTML(m)}
    <div class="spacer"></div>
    <div class="card-actions">
      <button type="button" class="small-btn primary" data-open="${esc(m.slug)}">Loe põhjalikult</button>
      <button type="button" class="small-btn" data-copy="${esc(m.slug)}">Kopeeri mantra</button>
      <button type="button" class="small-btn" data-share="${esc(m.slug)}">Jaga linki</button>
      <a class="small-btn" href="${sourceSearch(m)}" target="_blank" rel="noopener">Allikas</a>
    </div>
  </article>`;
}

function filtered(){
  return MANTRAS.filter(m=>{
    if(favOnly && !favorites.has(m.slug)) return false;
    if(activeCat!=="Kõik" && !m.cats.includes(activeCat)) return false;
    if(activeNeed && !m.needs.includes(activeNeed)) return false;
    if(query){
      const hay=(m.t+" "+m.g+" "+m.tr+" "+m.trans+" "+m.use+" "+m.effect+" "+m.expl+" "+m.cats.join(" ")+" "+m.needs.join(" ")).toLowerCase();
      if(!query.toLowerCase().split(/\s+/).every(w=>hay.includes(w))) return false;
    }
    return true;
  });
}

function render(){
  const list=filtered();
  $("#grid").innerHTML=list.map(cardHTML).join("");
  $("#empty").hidden=list.length>0;
  $("#resultCount").textContent="Näitan "+list.length+" mantrat "+MANTRAS.length+"-st.";
  document.querySelectorAll("#filters .chip").forEach(b=>b.classList.toggle("active",b.dataset.cat===activeCat));
  document.querySelectorAll("#needButtons .chip").forEach(b=>b.classList.toggle("active",b.dataset.need===activeNeed));
}

function toast(msg){
  const t=$("#toast"); t.textContent=msg; t.hidden=false;
  clearTimeout(t._h); t._h=setTimeout(()=>t.hidden=true,2600);
}

function related(m){
  return MANTRAS.filter(x=>x.slug!==m.slug &&
    (x.cats.some(c=>m.cats.includes(c)) || x.needs.some(n=>m.needs.includes(n))))
    .sort((a,b)=>{
      const score=x=>x.cats.filter(c=>m.cats.includes(c)).length*2+x.needs.filter(n=>m.needs.includes(n)).length;
      return score(b)-score(a);
    }).slice(0,4);
}

function openModal(slug){
  const m=MANTRAS.find(x=>x.slug===slug); if(!m) return;
  const rel=related(m);
  $("#modalContent").innerHTML=`
    <span class="badge">${esc(m.g)}</span>
    <h2 id="modalTitle">${esc(m.t)}</h2>
    <div class="devanagari" style="font-size:2rem">${esc(m.dev)}</div>
    <p class="translit">${esc(m.tr)}</p>
    <p class="pron">Hääldus silp-silbilt: <strong>${esc(m.pr)}</strong></p>
    ${videoHTML(m)}
    <div class="detail-block"><h3>Sõna-sõnaline tähendus</h3><p>${esc(m.words)}</p></div>
    <div class="detail-block"><h3>Tõlge</h3><p>${esc(m.trans)}</p></div>
    <div class="detail-block"><h3>Põhjalik seletus</h3><p>${esc(m.expl)}</p></div>
    <div class="detail-block"><h3>Mõju</h3><p>${esc(m.effect)}</p></div>
    <div class="detail-block"><h3>Milleks kasutada</h3><p>${esc(m.use)}</p></div>
    <div class="detail-block"><h3>Kuidas laulda ja korrata</h3><p>${esc(m.how)}</p></div>
    <div class="detail-block"><h3>Lugu ja päritolu</h3><p>${esc(m.story)}</p></div>
    <div class="card-actions">
      <button type="button" class="small-btn" data-copy="${esc(m.slug)}">Kopeeri mantra</button>
      <button type="button" class="small-btn" data-share="${esc(m.slug)}">Jaga linki</button>
      <a class="small-btn" href="${songSearch(m)}" target="_blank" rel="noopener">Kuula laule muusikaga (otsing)</a>
      <a class="small-btn" href="${sourceSearch(m)}" target="_blank" rel="noopener">Allikas</a>
      <a class="small-btn" href="#loendur" data-close-link>Loenduri juurde</a>
    </div>
    <div class="detail-block"><h3>Seotud mantrad</h3>
      <div class="related">${rel.map(r=>`<button type="button" class="chip" data-open="${esc(r.slug)}">${esc(r.t)}</button>`).join("")}</div>
    </div>`;
  $("#modal").hidden=false;
  document.body.style.overflow="hidden";
  history.replaceState(null,"","#mantra-"+m.slug);
  $(".modal-card").scrollTop=0;
}
function closeModal(){
  $("#modal").hidden=true; document.body.style.overflow="";
  if(location.hash.startsWith("#mantra-")) history.replaceState(null,"","#mantrad");
}

/* ---------- algseadistus ---------- */
$("#mantraTotal").textContent=MANTRAS.length;
$("#collectionBar").style.width=Math.min(100,MANTRAS.length/1000*100)+"%";
$("#filters").innerHTML=CATS.map(c=>`<button type="button" class="chip" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
$("#needButtons").innerHTML=NEEDS.map(n=>`<button type="button" class="chip" data-need="${esc(n.key)}">${esc(n.label)}</button>`).join("");
$("#bijaGrid").innerHTML=BIJA.map(b=>`<div class="bija"><div class="seed">${esc(b.seed)} <span class="seed-dev">${esc(b.dev)}</span></div>
<p class="pron">Hääldus: <strong>${esc(b.pr)}</strong></p><p>${esc(b.meaning)}</p></div>`).join("");

/* päeva mantra: kuupäeva järgi vahelduv */
(function(){
  const now=new Date();
  const day=Math.floor((now-new Date(now.getFullYear(),0,0))/86400000);
  const m=MANTRAS[day%MANTRAS.length];
  $("#dailyMantra").innerHTML=`<article class="daily-card">
    <span class="badge">${esc(m.g)}</span>
    <h3 style="font-size:1.7rem;margin:.3em 0">${esc(m.t)}</h3>
    <div class="devanagari">${esc(m.dev)}</div>
    <p class="translit">${esc(m.tr)}</p>
    <p class="pron">Hääldus: <strong>${esc(m.pr)}</strong></p>
    <p>${esc(m.trans)}</p><p><strong>Mõju:</strong> ${esc(m.effect)}</p>
    ${videoHTML(m)}
    <div class="card-actions"><button type="button" class="small-btn primary" data-open="${esc(m.slug)}">Loe põhjalikult</button></div>
  </article>`;
})();

render();

/* ---------- sündmused ---------- */
document.addEventListener("click",e=>{
  const play=e.target.closest("[data-play]");
  if(play){
    const slot=play.parentElement.querySelector(".video-slot");
    slot.innerHTML=`<div class="video-frame"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(play.dataset.play)}?autoplay=1&rel=0" title="${esc(play.dataset.title)}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>
    <div class="video-meta">Kui mängija ei avane, ava laul ülalolevast algallika lingist.</div>`;
    /* silbid tõstetakse kuulamise ajal järjest esile */
    const syls=play.parentElement.querySelectorAll(".syl");
    if(syls.length){
      let si=0;
      const tick=()=>{ syls.forEach((el,j)=>el.classList.toggle("on",j===si%syls.length)); si++; };
      tick(); setInterval(tick,1400);
    }
    play.remove(); return;
  }
  const open=e.target.closest("[data-open]"); if(open){ openModal(open.dataset.open); return; }
  if(e.target.closest("[data-close]")){ closeModal(); return; }
  if(e.target.closest("[data-close-link]")){ closeModal(); return; }
  const fav=e.target.closest("[data-fav]");
  if(fav){
    const s=fav.dataset.fav;
    favorites.has(s)?favorites.delete(s):favorites.add(s);
    localStorage.setItem("mantra-favorites",JSON.stringify([...favorites]));
    render(); toast(favorites.has(s)?"♥ Lisatud lemmikutesse":"Eemaldatud lemmikutest"); return;
  }
  const copy=e.target.closest("[data-copy]");
  if(copy){
    const m=MANTRAS.find(x=>x.slug===copy.dataset.copy);
    navigator.clipboard.writeText(m.dev+"\n"+m.tr+"\n"+m.trans).then(()=>toast("Mantra kopeeritud"));
    return;
  }
  const share=e.target.closest("[data-share]");
  if(share){
    const url=location.origin+location.pathname+"#mantra-"+share.dataset.share;
    if(navigator.share){ navigator.share({title:"Mantra entsüklopeedia",url}).catch(()=>{}); }
    else navigator.clipboard.writeText(url).then(()=>toast("Link kopeeritud: "+url));
    return;
  }
  const cat=e.target.closest("[data-cat]");
  if(cat){ activeCat=cat.dataset.cat; render(); return; }
  const need=e.target.closest("[data-need]");
  if(need){
    activeNeed = activeNeed===need.dataset.need ? null : need.dataset.need;
    render();
    if(activeNeed) $("#mantrad").scrollIntoView({behavior:"smooth"});
    return;
  }
});
document.addEventListener("keydown",e=>{ if(e.key==="Escape") closeModal(); });
$("#search").addEventListener("input",e=>{ query=e.target.value.trim(); render(); });
$("#favToggle").addEventListener("click",e=>{
  favOnly=!favOnly; e.currentTarget.setAttribute("aria-pressed",favOnly);
  e.currentTarget.classList.toggle("active",favOnly); render();
});

/* suur tekst */
(function(){
  const btn=$("#largeTextBtn");
  const apply=on=>{ document.body.classList.toggle("large-text",on); btn.setAttribute("aria-pressed",on);
    btn.textContent=on?"Tavaline tekst":"Suur tekst"; localStorage.setItem("mantra-large-text",on?"1":"0"); };
  apply(localStorage.getItem("mantra-large-text")==="1");
  btn.addEventListener("click",()=>apply(!document.body.classList.contains("large-text")));
})();

/* ankrulink: #mantra-nimi avab detailvaate */
if(location.hash.startsWith("#mantra-")) openModal(location.hash.slice(8));

/* ---------- loendur ---------- */
let count=0, goal=108;
function drawCounter(){
  $("#count").textContent=count; $("#goalLabel").textContent=goal;
  $("#progressBar").style.width=Math.min(100,count/goal*100)+"%";
  $("#counterMsg").textContent = count>=goal ? "🕉 Eesmärk täis — "+goal+" kordust. Om Shanti Shanti Shanti." :
    count>0 && count%27===0 ? count+" kordust — veerandring täis, jätka rahulikult." : "";
}
$("#countBtn").addEventListener("click",()=>{ count++; drawCounter(); });
$("#resetBtn").addEventListener("click",()=>{ count=0; drawCounter(); });
document.querySelectorAll("[data-goal]").forEach(b=>b.addEventListener("click",()=>{
  goal=+b.dataset.goal;
  document.querySelectorAll("[data-goal]").forEach(x=>x.classList.toggle("active",x===b));
  drawCounter();
}));
drawCounter();

/* ---------- hingamisring ---------- */
let breathTimer=null;
$("#breathBtn").addEventListener("click",e=>{
  const ring=$("#breathRing"), txt=$("#breathText"), btn=e.currentTarget;
  if(breathTimer){
    clearInterval(breathTimer); breathTimer=null;
    ring.classList.remove("in"); txt.textContent="hinga";
    btn.textContent="Käivita hingamisring"; btn.setAttribute("aria-pressed","false"); return;
  }
  let phase=true;
  const step=()=>{ ring.classList.toggle("in",phase); txt.textContent=phase?"hinga sisse":"hinga välja"; phase=!phase; };
  step(); breathTimer=setInterval(step,4000);
  btn.textContent="Peata hingamisring"; btn.setAttribute("aria-pressed","true");
});

/* ---------- saateheli: tanpura-burdoon (WebAudio, ilma failideta) ---------- */
let audio=null;
function bell(ctx,dest,freq,vol){
  const o=ctx.createOscillator(), g=ctx.createGain();
  o.type="sine"; o.frequency.value=freq;
  g.gain.setValueAtTime(vol,ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001,ctx.currentTime+3.5);
  o.connect(g).connect(dest); o.start(); o.stop(ctx.currentTime+3.6);
  const o2=ctx.createOscillator(), g2=ctx.createGain();
  o2.type="sine"; o2.frequency.value=freq*2.76;
  g2.gain.setValueAtTime(vol*0.35,ctx.currentTime);
  g2.gain.exponentialRampToValueAtTime(0.0001,ctx.currentTime+1.6);
  o2.connect(g2).connect(dest); o2.start(); o2.stop(ctx.currentTime+1.7);
}
function pluck(ctx,dest,freq,vol){
  const o=ctx.createOscillator(), o2=ctx.createOscillator(), g=ctx.createGain(), f=ctx.createBiquadFilter();
  o.type="triangle"; o.frequency.value=freq;
  o2.type="sine"; o2.frequency.value=freq*2;
  f.type="lowpass"; f.frequency.value=900;
  g.gain.setValueAtTime(0,ctx.currentTime);
  g.gain.linearRampToValueAtTime(vol,ctx.currentTime+0.08);
  g.gain.exponentialRampToValueAtTime(0.0001,ctx.currentTime+2.6);
  o.connect(f); o2.connect(f); f.connect(g).connect(dest);
  o.start(); o2.start(); o.stop(ctx.currentTime+2.7); o2.stop(ctx.currentTime+2.7);
}
$("#musicBtn").addEventListener("click",e=>{
  const btn=e.currentTarget;
  if(audio){
    bell(audio.ctx,audio.master,660,0.12);
    const a=audio; audio=null;
    clearInterval(a.timer);
    a.master.gain.linearRampToValueAtTime(0.0001,a.ctx.currentTime+1.2);
    setTimeout(()=>a.ctx.close(),1400);
    btn.textContent="▶ Esita burdooni"; btn.setAttribute("aria-pressed","false"); return;
  }
  const ctx=new (window.AudioContext||window.webkitAudioContext)();
  const master=ctx.createGain();
  master.gain.value=$("#volume").value/100*0.9;
  master.connect(ctx.destination);
  bell(ctx,master,660,0.12);
  /* Sa–Pa–Sa–Sa tanpura ring: C3, G3, C4, C3 */
  const notes=[130.81,196.00,261.63,130.81];
  let i=0;
  const step=()=>{
    pluck(ctx,master,notes[i%notes.length],0.20);
    if($("#pulseToggle").checked && i%4===0) bell(ctx,master,880,0.045);
    i++;
  };
  step();
  const timer=setInterval(step,1600);
  audio={ctx,master,timer};
  btn.textContent="⏸ Peata burdoon"; btn.setAttribute("aria-pressed","true");
});
$("#volume").addEventListener("input",e=>{
  if(audio) audio.master.gain.value=e.target.value/100*0.9;
});
