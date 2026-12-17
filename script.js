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
{t:"Om Subrahmanyaya Namaha",slug:"om-subrahmanyaya-namaha",g:"Kartikeya / Murugan",cats:["Kaitse","Julgus"],needs:["julgus","kaitse","hommik"],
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
story:"Indra vabastas Vritra vangistatud jõed — lugu sellest, kuidas elu vesi jälle voolama hakkab."}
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
"om-hanumate-namaha":{id:"bd7wiSEq2TM",title:"Om Hanumate Namah 108 Times",by:"YouTube"}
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
