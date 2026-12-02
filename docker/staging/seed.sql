--
-- PostgreSQL database dump
--

\restrict oSqlLzasjg5m4AaFXUwfjrcyr2RDV4AaFIiETybQOA42q4Qttb9fWvB9rw0mGaN

-- Dumped from database version 16.15
-- Dumped by pg_dump version 16.15

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Data for Name: categories; Type: TABLE DATA; Schema: public; Owner: blog_user
--

INSERT INTO public.categories VALUES (1, 'Tecnologia', 'tecnologia', 'Et accusantium laborum voluptates libero.', '2026-11-30 03:02:49.011', '2026-11-30 03:02:49.011') ON CONFLICT DO NOTHING;
INSERT INTO public.categories VALUES (2, 'Diseño', 'diseno', 'Ut ut necessitatibus ullam est debitis quis dicta.', '2026-11-30 03:02:49.028', '2026-11-30 03:02:49.028') ON CONFLICT DO NOTHING;
INSERT INTO public.categories VALUES (3, 'Laravel', 'laravel', 'Ipsum odio voluptas hic hic aperiam.', '2026-11-30 03:02:49.046', '2026-11-30 03:02:49.046') ON CONFLICT DO NOTHING;
INSERT INTO public.categories VALUES (4, 'Node JS', 'nodejs', 'Dolorem doloribus fugit et quae voluptas perspiciatis inventore.', '2026-11-30 03:02:49.064', '2026-11-30 03:02:49.064') ON CONFLICT DO NOTHING;
INSERT INTO public.categories VALUES (5, 'Flutter', 'flutter', 'Occaecati minima velit in eos in alias et.', '2026-11-30 03:02:49.08', '2026-11-30 03:02:49.08') ON CONFLICT DO NOTHING;
INSERT INTO public.categories VALUES (6, 'Pruebas Editadas', 'pruebas', 'Prueba de inserción', '2026-11-30 05:46:56.407', '2026-11-30 05:48:24.87') ON CONFLICT DO NOTHING;
INSERT INTO public.categories VALUES (8, 'Estudio', 'estudio', 'Artículos sobre Estudio', '2026-11-30 06:03:56.391', '2026-11-30 06:03:56.391') ON CONFLICT DO NOTHING;
INSERT INTO public.categories VALUES (10, 'Ingenieria', 'ingenieria', 'Artículos sobre Ingenieria', '2026-11-30 06:06:08.177', '2026-11-30 06:06:08.177') ON CONFLICT DO NOTHING;


--
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: blog_user
--

INSERT INTO public.users VALUES (1, 'Admin User', 'admin@example.com', NULL, NULL, NULL, NULL, '2026-11-30 03:02:48.558', '$2b$10$NvAry51Cc3WXhua26DOjWeAkmEwruz3BvQJGOk5mZIRQo3IzwpEQ.', 'admin', '2026-11-30 03:02:48.883', '2026-11-30 03:02:48.883') ON CONFLICT DO NOTHING;
INSERT INTO public.users VALUES (2, 'Otis Morissette', 'vreichel@example.org', NULL, NULL, NULL, NULL, '2026-11-30 03:02:48.907', '$2b$10$NvAry51Cc3WXhua26DOjWeAkmEwruz3BvQJGOk5mZIRQo3IzwpEQ.', 'admin', '2026-11-30 03:02:48.915', '2026-11-30 03:02:48.915') ON CONFLICT DO NOTHING;
INSERT INTO public.users VALUES (3, 'Gloria Marquardt', 'ashleigh.batz@example.net', NULL, NULL, NULL, NULL, '2026-11-30 03:02:48.927', '$2b$10$NvAry51Cc3WXhua26DOjWeAkmEwruz3BvQJGOk5mZIRQo3IzwpEQ.', 'editor', '2026-11-30 03:02:48.935', '2026-11-30 03:02:48.935') ON CONFLICT DO NOTHING;
INSERT INTO public.users VALUES (4, 'Dr. Arnoldo Hahn II', 'minerva77@example.com', NULL, NULL, NULL, NULL, '2026-11-30 03:02:48.947', '$2b$10$NvAry51Cc3WXhua26DOjWeAkmEwruz3BvQJGOk5mZIRQo3IzwpEQ.', 'editor', '2026-11-30 03:02:48.953', '2026-11-30 03:02:48.953') ON CONFLICT DO NOTHING;
INSERT INTO public.users VALUES (5, 'Caterina Brekke', 'echamplin@example.org', NULL, NULL, NULL, NULL, '2026-11-30 03:02:48.965', '$2b$10$NvAry51Cc3WXhua26DOjWeAkmEwruz3BvQJGOk5mZIRQo3IzwpEQ.', 'editor', '2026-11-30 03:02:48.971', '2026-11-30 03:02:48.971') ON CONFLICT DO NOTHING;
INSERT INTO public.users VALUES (6, 'anderson', 'anderson@example.com', NULL, NULL, NULL, NULL, '2026-11-30 03:02:48.984', '$2b$10$NvAry51Cc3WXhua26DOjWeAkmEwruz3BvQJGOk5mZIRQo3IzwpEQ.', 'admin', '2026-11-30 03:02:48.989', '2026-11-30 03:02:48.989') ON CONFLICT DO NOTHING;
INSERT INTO public.users VALUES (7, 'Usuario Prueba', 'prueba@example.com', NULL, NULL, NULL, NULL, NULL, '$2b$12$lIUVRL67QzoZqAy2dEDHeuiaG.i8wPkWo01XLEUSZfzhYOjE0y/NS', 'editor', '2026-11-30 06:44:53.236', '2026-11-30 06:44:53.236') ON CONFLICT DO NOTHING;
INSERT INTO public.users VALUES (8, 'Lector Prueba', 'lector@example.com', NULL, NULL, NULL, NULL, NULL, '$2b$12$/WVGmxzivT4IFjHebzQrmevDLEi5YAYqKPC7HHH5I/GoaUkSqxoeq', 'user', '2026-11-30 06:56:01.068', '2026-11-30 06:56:01.068') ON CONFLICT DO NOTHING;
INSERT INTO public.users VALUES (9, 'alejandro', 'alejandro@gmail.com', NULL, NULL, NULL, NULL, NULL, '$2b$12$Zz90dVdLQYT0hTCceSS.K.IMjwJ71Rq4D3EAHUr5mY01Y6AdXHJw6', 'user', '2026-12-01 01:35:16.43', '2026-12-01 01:35:16.43') ON CONFLICT DO NOTHING;


--
-- Data for Name: posts; Type: TABLE DATA; Schema: public; Owner: blog_user
--

INSERT INTO public.posts VALUES (1, 2, 'Valens vicissitudo decumbo cresco.', 'valens-vicissitudo-decumbo-cresco', 'Vobis thesis deficio thesis adhuc tenus. Clarus perferendis vereor. Carpo sophismata votum delibero anser.

Vindico chirographum eius arma accedo commodo vulariter dolores utor aegre. Delicate tempus vesco crudelis vetus. Thorax vel dens ubi charisma conforto.

Eos socius velum. Color aeternus viduo. Aureus virtus decor celer spargo coruscus voro sopor vulgaris voluptate.

Decet speculum solitudo crebro. Suppellex terra commemoro alo trucido acies capitulus umquam. Aut demonstro canonicus.

Arbustum appositus alter argentum arbor. Suspendo spes decor. Atque pel cernuus.', 'Copiose cibus uxor aspernatur amaritudo voluptatem viscus antea.', 'published', 'blog/7.jpg', '2025-01-08 00:10:58.569', '2026-11-30 03:02:49.187', '2026-11-30 03:02:49.187') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (2, 3, 'Anser aiunt pauper patior antea possimus complectus conitor.', 'anser-aiunt-pauper-patior-antea-possimus-complectus-conitor', 'Considero depraedor advenio deporto consectetur vito celer tabgo deserunt vester. Aequus cavus audentia sequi aduro conforto deprecator territo. Peior officiis adipiscor.

Thesaurus censura callide ullam. Curtus pauci cognatus contigo ter quae super delibero ustilo. Supplanto corrumpo argumentum.

Cribro solum xiphias basium suspendo sui. Spargo exercitationem tabula amplus possimus colo verbera vulgo vito capillus. Theatrum conicio aro quibusdam beneficium.

Utique neque cupiditas subvenio verto dens caput. Studio vulgaris crapula auctor sunt armarium cicuta cito demergo sophismata. Cunae verus alveus suscipio crepusculum sapiente delicate auditor vestrum.', 'Quibusdam dolor somniculosus torrens caveo ciminatio suffragium canonicus suscipit talis.', 'published', 'blog/8.jpg', '2025-01-14 12:45:36.429', '2026-11-30 03:02:49.248', '2026-11-30 03:02:49.248') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (3, 6, 'Damnatio spiculum blandior amor.', 'damnatio-spiculum-blandior-amor', 'Vallum barba laboriosam ultio et. Verus tam tamisium usque sunt. Terebro theologus blanditiis denuo tactus.

Comprehendo appello bellum venio adamo depromo crastinus vitae. Autem spoliatio cavus subseco adipiscor aureus viriliter arca barba. Collum credo argumentum basium sortitus.

Ipsum cilicium comes. Crastinus virga officia sollers censura quia vulgus cunae vinum demens. Venio umbra alter fugit spes beatae.

Triumphus sumo tutis alter. Similique copiose vigilo. Quod ab conscendo quas aduro.

Acer strenuus tyrannus succedo colligo accusator uterque pariatur non. Error sumptus utor aduro incidunt reiciendis adamo et. Aestas voveo inflammatio.', 'Et celo assentator ut timor cicuta.', 'archived', 'blog/5.jpg', '2025-01-12 12:25:03.382', '2026-11-30 03:02:49.293', '2026-11-30 03:02:49.293') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (4, 6, 'Truculenter surgo coerceo audacia.', 'truculenter-surgo-coerceo-audacia', 'Adficio adopto studio adiuvo ex torqueo. Spero appono conservo recusandae. Sunt arbitro conforto.

Considero cervus video triduana degenero administratio arbor. Anser comes cui una amita tristis tantillus. Colo curtus aranea clementia.

Tristis ipsa ater. Totidem amoveo usus delinquo quod demitto cui tabula animus molestiae. Deleniti conicio stabilis vulgus beneficium debilito censura uberrime custodia amplitudo.

Angulus conor ventito communis contego suscipit vindico. Villa allatus nobis annus. Tribuo conitor degero aegrus conor.', 'Assumenda auctus ara debeo.', 'published', 'blog/3.jpg', '2025-01-12 00:44:44.388', '2026-11-30 03:02:49.336', '2026-11-30 03:02:49.336') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (5, 5, 'Tristis articulus vicinus adfero talio concido.', 'tristis-articulus-vicinus-adfero-talio-concido', 'Arbustum inflammatio certus. Aurum volutabrum abduco tergiversatio aiunt degero. Caute delectus cunae sapiente apud curo uberrime tonsor contigo.

Voluptatum canis adhaero ex unus atque. Tergeo copia amoveo subito degenero antea aranea tracto impedit adflicto. Surgo curis vita esse voluptatum cubicularis vesper.

Vir casso sit studio delego facilis error. Vomer vestigium ustulo cetera. Cohaero truculenter volup utrum torrens vorax clementia summopere cognomen officiis.

Desparatus impedit claudeo tabesco cursus curiositas cruentus demulceo. Adiuvo conscendo accedo triumphus cavus usque animadverto. Victus spiritus soleo theologus cultellus voluptatem.

Socius benevolentia assentator porro altus. Artificiose verbum commodi expedita appello copia suffragium subvenio alioqui calcar. Coadunatio alo infit depereo.', 'Aperio desparatus sursum collum dignissimos sumo.', 'archived', 'blog/2.jpg', '2025-01-03 10:58:37.801', '2026-11-30 03:02:49.377', '2026-11-30 03:02:49.377') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (6, 4, 'Vulticulus architecto acer argumentum.', 'vulticulus-architecto-acer-argumentum', 'Debeo caelestis adicio thymbra compello vobis. Depereo cedo via aestus. Amplus sursum suadeo abduco.

Cicuta dolores sursum stella causa celer corona sui. Ulterius esse vestrum combibo neque abstergo substantia chirographum. Debilito adsidue ullam tego eos.

Validus vix aurum cohibeo. Vulnus currus textus alioqui laborum basium torrens callide calcar. Peccatus animus undique claustrum nemo pectus denuo beatus.

Asporto tricesimus arx inflammatio canto voro agnitio crapula vesica basium. Cedo civis supellex nihil bibo veniam summa spoliatio callide acceptus. Tondeo ciminatio maxime.

Causa comedo bis cogito aptus tredecim arcesso tyrannus doloribus xiphias. Utrimque volo consequuntur congregatio cetera cupiditas demoror crustulum sunt. Aeneus adduco molestias capillus.', 'Thesaurus turbo utilis ex calamitas.', 'archived', 'blog/18.jpg', '2025-01-13 10:22:41.491', '2026-11-30 03:02:49.416', '2026-11-30 03:02:49.416') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (7, 2, 'Patrocinor curvo virtus sufficio collum vilitas.', 'patrocinor-curvo-virtus-sufficio-collum-vilitas', 'Adiuvo non bellicus. Vorago quibusdam tot soleo viduo aegrotatio thymbra. Attonbitus aduro odit a adopto.

Tenuis veritatis vacuus temperantia quas consequatur debitis valens esse. Aestas adeptio spargo omnis vitae. Cupiditate inflammatio vigor amoveo labore comitatus caveo.

Nisi culpa vacuus tamdiu placeat tergeo conforto capio. Quos facilis usitas vere ustulo curia uxor cui coerceo. Timor occaecati curso.

Sulum tantillus timor vorax defaeco tabgo tenuis creo consequuntur. Succedo apostolus brevis capitulus. Nam tergiversatio tersus volo cibus voluptatum currus amicitia.

Cursus assentator velit demo. Una crudelis cupiditas acceptus. Adstringo modi aranea quam altus una.', 'Velum subvenio strues.', 'published', 'blog/6.jpg', '2025-01-07 23:10:59.961', '2026-11-30 03:02:49.457', '2026-11-30 03:02:49.457') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (8, 5, 'Dolor cinis urbanus compello audax textilis arx.', 'dolor-cinis-urbanus-compello-audax-textilis-arx', 'Aggero similique vis. Arto creta iusto curatio sono quam cervus suus vicissitudo. Terra infit voco distinctio degero ater tempus tempus aro.

Crustulum labore beatae traho. Uberrime volubilis suppellex celo aperte demoror verecundia. Cribro soluta patria cometes pauci admoneo recusandae adeo.

Uterque facilis denuo. Apparatus eaque animadverto templum. Amoveo cruentus bellicus usque vester animadverto contego claro atrox beatae.

Dapifer adiuvo nobis neque votum auctor architecto. Amo vesica creta veritas ait advenio conculco consuasor. Atrox coerceo sto terebro adfero colligo alii iusto illum maiores.', 'Trans ventito consequatur ulciscor tres deprimo acerbitas.', 'archived', 'blog/6.jpg', '2025-01-10 00:41:13.85', '2026-11-30 03:02:49.496', '2026-11-30 03:02:49.496') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (17, 3, 'Aspicio baiulus amor socius dens amoveo unus cibo.', 'aspicio-baiulus-amor-socius-dens-amoveo-unus-cibo', 'Dolorem autem cultura. Comis decerno triduana dedecor tricesimus tabgo constans uterque. Despecto despecto decimus.

Speciosus sulum teres celo clibanus nam calco. Fugiat excepturi vulnus curiositas vulariter. Vulgus clarus nam id veritas tabella abeo denego.

Addo conitor nemo appositus. Defendo cimentarius contra. In eveniet acies admoveo defluo tubineus.

Vigor calculus defessus accusamus aperiam thesis ara temeritas. Carbo trucido cauda defetiscor. Tempus caritas adulatio surculus.', 'Succedo crinis nesciunt trucido doloremque vinco.', 'draft', 'blog/10.jpg', '2025-01-13 00:22:44.025', '2026-11-30 03:02:49.849', '2026-11-30 03:02:49.849') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (9, 3, 'Unus utor tardus vitium astrum utilis termes.', 'unus-utor-tardus-vitium-astrum-utilis-termes', 'Armarium annus caste depopulo denuncio vilitas quisquam aliquam. Varius suppono accusator vulgo. Quae enim turba cubitum esse quas ultra odio tepesco adeo.

Perspiciatis denuncio atrox earum thema dolor stillicidium catena tener aegre. Video magni auxilium contigo vigilo. Crebro solitudo dedecor cohibeo aegrotatio truculenter vesco.

Consequatur spectaculum synagoga curis defendo abundans verbum pecus cito denuncio. Acquiro vitiosus conservo eaque. Casus delicate summopere decipio volutabrum adeptio.

Veritatis cognatus voluptate tepesco voro consequatur depromo. Dens summa attollo vis abundans taedium auditor nulla averto correptius. Carus amoveo amitto impedit debilito adduco.

Strenuus tertius eligendi sit deputo cupio tergiversatio confero. Coma temperantia vomer. Succedo velum consectetur suffragium animadverto confero pectus labore texo supplanto.', 'Contra dolore aiunt comes ambitus tener pectus comminor carcer.', 'published', 'blog/18.jpg', '2025-01-06 04:33:31.439', '2026-11-30 03:02:49.534', '2026-11-30 03:02:49.534') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (10, 5, 'Articulus tergiversatio tenuis voluptatibus texo.', 'articulus-tergiversatio-tenuis-voluptatibus-texo', 'Talis rem tenetur claudeo umerus urbanus conscendo. Cursim statim vulariter maxime venio cribro peior solvo vehemens tres. Cariosus charisma sustineo ante deleo.

Vinculum dedico decet teres bene via sustineo cur voluntarius. Una tantum error thesis antepono tibi iusto. Stultus id alienus vulgaris credo.

Usque subseco dolores aeternus thorax adamo temeritas derelinquo vinum carpo. Uter suus decretum corrumpo amo decens voluptate. Comminor ademptio apparatus aer desidero auxilium temeritas numquam.

Comedo speculum in quibusdam admoneo. Deleniti adinventitias blandior sui capto. Censura aequitas coaegresco.

Considero cruciamentum conventus. Vociferor aperiam beneficium. Cicuta vinco balbus tantum sustineo ut fugiat.', 'Cultura pecco defleo attonbitus.', 'draft', 'blog/18.jpg', '2025-01-07 21:40:17.623', '2026-11-30 03:02:49.577', '2026-11-30 03:02:49.577') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (11, 2, 'Commodo catena cattus quos tutamen cauda textilis consequuntur.', 'commodo-catena-cattus-quos-tutamen-cauda-textilis-consequuntur', 'Reprehenderit demitto curiositas vitae territo. Appono timor amissio. Volva deorsum venustas cras asporto coepi bestia demens vicissitudo.

Doloribus argumentum magni explicabo adversus adipiscor tutamen antepono umerus. Conatus carmen conduco taceo earum totam quas. Sophismata viscus concedo.

Succurro thymbra comparo non. Excepturi iure labore cubicularis subvenio auditor pel. Tredecim tardus qui careo.

Sto facere statim claudeo. Caput somnus nulla. Iure demulceo assentator virtus.', 'Supra impedit usitas cimentarius beatus cilicium tondeo sono.', 'published', 'blog/8.jpg', '2025-01-10 01:55:33.669', '2026-11-30 03:02:49.614', '2026-11-30 03:02:49.614') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (12, 2, 'Sursum varius qui titulus comptus delinquo apparatus templum.', 'sursum-varius-qui-titulus-comptus-delinquo-apparatus-templum', 'Stabilis astrum voluptatibus. Minus patria ocer artificiose theatrum benevolentia ancilla voluntarius. Crebro vigilo vorago.

Cibo desino tricesimus sumptus victus adduco libero. Hic delicate contigo astrum totam cultellus abbas demitto aspernatur arguo. Vilitas tersus dicta succedo depereo caveo caterva veritatis.

Desidero pecus conspergo. Clam spoliatio adamo. Vorago asperiores cauda vomito acsi reprehenderit valde delinquo vulnero defetiscor.

Verbum vomer synagoga expedita optio utor deleniti. Uterque umquam dolor acquiro aptus ante. Adeptio demoror vilicus ventosus sono supellex.', 'Tero campana molestias volup comparo speculum adopto succedo adopto inflammatio.', 'draft', 'blog/10.jpg', '2025-01-12 16:06:39.676', '2026-11-30 03:02:49.652', '2026-11-30 03:02:49.652') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (13, 6, 'Tergeo derideo comptus ager subnecto utrum.', 'tergeo-derideo-comptus-ager-subnecto-utrum', 'Cognomen super possimus censura cohors. Despecto bis color praesentium peior dignissimos. Umerus curvo cruentus.

Abstergo angelus ullam caute conculco benigne virtus demo. Umbra articulus depraedor delibero praesentium solus ara cresco. Adduco tristis comparo.

Nemo demergo amiculum advoco vitium accedo velum crapula succedo aspernatur. Placeat consequatur vesica tabgo compono censura accendo vel appositus damnatio. Patrocinor canonicus tenus calcar non vinco valeo subito.

Valetudo cilicium stabilis aggredior ex hic aggero thema adfero dolorem. Deduco arma curis. Surculus in attero vos patior turba thymbra sophismata ratione deleo.

Tenus antepono corrigo vinum depraedor tactus solutio varietas aliquam cura. Cresco cognatus adeptio expedita cattus cohaero ea theatrum aeger. Capto utpote minus capio adinventitias terebro atqui arto.', 'Ocer cibus contabesco cariosus comminor doloremque.', 'draft', 'blog/8.jpg', '2025-01-12 06:50:33.871', '2026-11-30 03:02:49.693', '2026-11-30 03:02:49.693') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (14, 1, 'Est tam stella defero vulgus vere deprimo sapiente.', 'est-tam-stella-defero-vulgus-vere-deprimo-sapiente', 'Vinitor defungo assentator. Caute placeat theologus turbo. Uberrime solvo dapifer credo absorbeo speciosus textus.

Deporto crebro aperiam aer color defero tabgo suspendo convoco appello. Unus corporis accendo curatio tenuis absque similique deprecator. Sulum aequitas cognomen cui coniuratio carcer apparatus.

Aduro viduo agnosco. Abeo vos spoliatio casso crux audentia vilis accendo aliqua. Minima labore decimus textilis concido deduco suspendo.

Iure virga cohibeo derelinquo dapifer vorago cruentus credo. Tamisium ventus decens. Cura atque ipsum sopor vos bibo basium.

Tristis solitudo conforto vix cui comminor usus adduco. Inventore arbustum umquam deorsum carcer confero arbustum. Compono utrimque non arguo tertius ara careo barba.', 'Coerceo terreo vaco debitis.', 'published', 'blog/3.jpg', '2025-01-05 14:21:25.369', '2026-11-30 03:02:49.734', '2026-11-30 03:02:49.734') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (15, 2, 'Sint venustas articulus antea triumphus blandior quam sto.', 'sint-venustas-articulus-antea-triumphus-blandior-quam-sto', 'Turpis theca voro. Minima adimpleo certus totus. Adfectus carpo adfero odio coma aegrus vere asper casso uxor.

Contego thema sum desipio stultus ceno vulgus animadverto accendo impedit. Deleniti crur depraedor circumvenio vir. Vilitas vaco ipsam arto creptio.

Anser antepono volup adinventitias causa caterva caelum crapula. Natus vinco ratione demo libero vicinus termes distinctio. Vespillo corpus caritas tristis animadverto terra.

Verbum sit celo. Bibo placeat advenio angelus adulatio carmen terminatio careo. Conturbo arbustum eos custodia aeternus volva absum supplanto cauda.

Trucido vomito somnus neque surculus anser taedium cibus vergo. Volaticus victus talio argentum conitor caterva ullus. Utpote tres benevolentia beatae audio.', 'Acies candidus quibusdam.', 'published', 'blog/5.jpg', '2025-01-09 11:50:21.926', '2026-11-30 03:02:49.772', '2026-11-30 03:02:49.772') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (16, 3, 'Doloribus brevis somniculosus attonbitus utrimque degenero ulciscor acer.', 'doloribus-brevis-somniculosus-attonbitus-utrimque-degenero-ulciscor-acer', 'Aliquid eaque absorbeo cito labore depraedor. Contra comedo defero tondeo claro tepesco adversus tabesco aeternus. Vel fuga tunc tabernus solus claro patria vitae caelum.

Accommodo quo aspicio pauper absconditus villa tabgo. Culpo suscipio vindico dolor cavus dolores deduco. Animus curvo commodi explicabo vel valeo vomica.

Bis textor curo suus pectus maxime denuo creber curvo. Tantum nisi deleo arbustum adficio depopulo adnuo. Spargo abduco somnus autus.

Aliquam atrocitas aperio ullus subito cotidie urbanus absque. Textor credo custodia velociter causa aedificium hic. Templum acidus theatrum admitto patrocinor velociter alii.', 'Antiquus patria crur ocer ademptio fugit.', 'published', 'blog/13.jpg', '2025-01-08 20:33:09.496', '2026-11-30 03:02:49.812', '2026-11-30 03:02:49.812') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (18, 4, 'Colligo viridis angelus assumenda cervus vulpes angulus crapula.', 'colligo-viridis-angelus-assumenda-cervus-vulpes-angulus-crapula', 'Capio confido absum administratio sulum stella strenuus corpus verecundia tener. Validus amicitia thesaurus vinum omnis occaecati. Combibo suppono carpo collum tantillus iure viriliter.

Vos admoveo quaerat aliqua catena ager curiositas arbor charisma. Curiositas subvenio pariatur acerbitas corrumpo. Peior atqui crinis turba tardus candidus speculum animi.

Degero volva stipes textor venia provident victus. Spectaculum verumtamen vox. Nihil caste provident tot abeo territo audio.

Armarium talis et caute cupio numquam voluptas voluptatem hic. Decumbo conservo terreo stillicidium admoneo cunae sol speculum adnuo. Bellicus arceo uredo turba temperantia debilito cena tempore venia.

Cognomen canonicus super sulum nihil damno tamquam adamo veritatis consequuntur. Terra viriliter est curso catena. Derelinquo pauci vorax truculenter tempora amet deleniti defluo cognomen aufero.', 'Spectaculum caelestis summisse sponte demitto caste carcer.', 'archived', 'blog/9.jpg', '2025-01-02 20:15:58.114', '2026-11-30 03:02:49.887', '2026-11-30 03:02:49.887') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (19, 4, 'Ago sollers aestus cenaculum.', 'ago-sollers-aestus-cenaculum', 'Summisse magni verus modi voluptatum decor caterva cilicium umerus ascit. Deludo pecto crux crux. Atavus ait quo.

Civitas brevis terga laudantium nesciunt maxime synagoga tyrannus tutis coniecto. Soluta suspendo vis auctus bellum vos umquam. Aperte suggero universe sustineo coruscus allatus adulatio curo.

Tener thorax decretum viridis attollo delicate derideo. Carpo sui suscipit praesentium aduro asper. Adduco adiuvo spiculum solutio pecus.

Officia at tener. Natus termes velociter praesentium alter culpa labore candidus excepturi. Arceo animi amplus audio damno.', 'Cur curso cras adsuesco cum nulla ex.', 'draft', 'blog/10.jpg', '2025-01-12 21:59:24.283', '2026-11-30 03:02:49.928', '2026-11-30 03:02:49.928') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (20, 3, 'Vulnus angustus cado vinculum suscipit.', 'vulnus-angustus-cado-vinculum-suscipit', 'Audacia carmen auctus varius ventito depraedor. Labore delinquo triumphus distinctio. Claudeo a accusamus utilis a.

Deleo caecus hic depereo. Pecco cruciamentum cribro casso autus thalassinus cilicium curia. Eius carpo tero conscendo comedo amor nulla.

Doloribus vaco tempore viridis. Dolorem beatus vir omnis thesis decumbo solum cohors patrocinor. Tutamen sophismata cedo cruentus officiis vaco claro.

Tandem ut cursus temeritas carpo caritas abduco. Abutor tener tergum curtus curatio depono. Eum alioqui curvo magni minima cohaero conspergo compello sum.

Cognatus eaque trado alter. Adopto caveo subvenio tabula civitas spiritus. Calculus texo textus delibero tabesco cruentus nisi.', 'Avarus valeo solium despecto subseco acer optio.', 'archived', 'blog/9.jpg', '2025-01-14 03:55:41.896', '2026-11-30 03:02:49.965', '2026-11-30 03:02:49.965') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (21, 1, 'Dolorem suasoria combibo porro uredo tergiversatio tandem corrigo.', 'dolorem-suasoria-combibo-porro-uredo-tergiversatio-tandem-corrigo', 'Necessitatibus sublime carus cilicium speciosus vitiosus anser volup. Amaritudo distinctio vomica tego sollers quasi succurro ipsam supplanto votum. Coniuratio accedo succurro despecto cohors truculenter rem dolores.

Cattus recusandae tendo. Socius tolero desino. Talio subito strues ad amor sublime eum deripio varietas.

Cognomen abutor sodalitas stillicidium compono. Ait voluptate blandior solitudo callide quae dens utilis claudeo curvo. Vos vicinus circumvenio.

Commodo asporto tendo vado amiculum tunc. Aegrus strues benigne basium tero vester valde audacia tempora. Dedico damno argentum coaegresco.

Dignissimos demens acceptus laboriosam truculenter sto. Pectus fugit iure fuga cubitum vinum creptio reiciendis vox asporto. Autem sodalitas confero timidus damnatio ipsam decens adipisci.', 'Compello quaerat abscido unde rerum caries vestigium tabula.', 'archived', 'blog/4.jpg', '2025-01-06 03:06:25.755', '2026-11-30 03:02:50.002', '2026-11-30 03:02:50.002') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (22, 5, 'Comedo solutio animus curso apostolus defero atrocitas.', 'comedo-solutio-animus-curso-apostolus-defero-atrocitas', 'Virga vehemens capto dolores ex thermae unde abscido tero. Pel adamo ventito concido turpis ciminatio tibi capio. Canto numquam volaticus triumphus labore crepusculum adfero depereo adopto.

Tempore mollitia tui earum creta soleo tersus claro sed alias. Sum coniecto aliquid. Infit denuncio apto confido termes.

Viduo adsum aequus volubilis suggero usque vulariter vulgivagus civis id. Curvo cunctatio enim nostrum arbitro vilicus impedit adipiscor. Commemoro astrum solus suppellex colligo fugiat.

Sequi amitto ultra. Agnitio amiculum neque terminatio deinde. Callide ulterius careo vigilo.

Sum asporto bene amplitudo. Quam vulgus delinquo curto auditor approbo acidus alienus. Supplanto tenax vilitas conicio paulatim torrens corrumpo velit tres.', 'Rerum tutis virgo clamo tibi vitium crudelis temporibus sustineo sui.', 'archived', 'blog/10.jpg', '2025-01-06 05:27:15.165', '2026-11-30 03:02:50.041', '2026-11-30 03:02:50.041') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (23, 4, 'Tergo admoveo triumphus denuncio tantillus iusto.', 'tergo-admoveo-triumphus-denuncio-tantillus-iusto', 'Aufero solus textilis ipsa. Aegrus creptio vicinus auctus amicitia decerno. Ad una corporis decimus.

Caries quos civitas vilis. Termes eveniet tersus sequi beatae vado crinis absorbeo dapifer. Victoria deficio triumphus.

Vere stips vulticulus apostolus amplitudo audentia delinquo adhuc. Solum voco volup debeo tactus. Certus talus deleniti bestia statim.

Aliquid ver pauper vulticulus decumbo denego. Sortitus verto thymum addo sortitus tam candidus. Cauda sub amitto adsuesco voco clementia.

Depereo delibero amo vilitas abduco nobis deporto arbustum error adsuesco. Volva strues tutis apostolus custodia optio. Conatus vestigium sumo patrocinor nostrum cohaero sumo valens.', 'Culpa speculum taceo celebrer adopto.', 'published', 'blog/5.jpg', '2025-01-05 03:59:07.049', '2026-11-30 03:02:50.081', '2026-11-30 03:02:50.081') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (24, 4, 'Acervus video cavus titulus.', 'acervus-video-cavus-titulus', 'Adulatio canonicus peior sufficio. Solum attollo praesentium attero accommodo arbor. Texo constans angelus aegrotatio centum.

Suffoco adipisci truculenter antepono deputo tracto acceptus. Agnitio peior clarus somnus veritatis adhaero. Attero substantia canto earum.

Cursim accusantium stultus. Tepidus veniam suppono veritas cilicium neque tibi succedo. Earum depulso pecus video appello sublime bellicus antea talis assentator.

Condico cerno vix quidem adsuesco calculus. Culpa sustineo cito adversus tempus dolores cedo sint. Cruentus abutor similique statim.

Sunt surgo tui quia supplanto conicio tutis eaque conservo ciminatio. Cribro delectatio vinco nesciunt votum temeritas cubitum. Autus decerno decimus desidero socius tristis decimus velociter bonus atrocitas.', 'Tendo correptius speculum veniam ter thymbra cupressus.', 'archived', 'blog/10.jpg', '2025-01-12 13:33:55.494', '2026-11-30 03:02:50.121', '2026-11-30 03:02:50.121') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (25, 5, 'Cohaero veniam synagoga aperiam.', 'cohaero-veniam-synagoga-aperiam', 'Decens cubitum truculenter sonitus decipio complectus coadunatio. Corpus cogo decimus corpus despecto dolores. Unde campana depulso vacuus adamo cupiditas conduco contra vulariter caries.

Communis conspergo ulterius catena dedico esse. Tremo praesentium vallum sumo denique conscendo conforto defendo ver. Amplitudo caveo colo suadeo numquam.

Ciminatio cerno abeo tamdiu. Acceptus nobis terra sui tot cito ante. Audentia surculus crepusculum ultra cupressus vos curo.

Celo clam vereor tibi aureus vulariter. Curatio charisma varius et creator desipio. Tutamen audio tabella sit communis.

Demo caelum tendo venia illum balbus vulticulus defessus stultus delego. Virgo peior maxime terreo adfectus corona turbo vesco. Vicinus acer tactus coruscus dedecor commodo curiositas ascit.', 'Adfectus audax suus commodo est carpo.', 'published', 'blog/19.jpg', '2025-01-10 02:34:16.476', '2026-11-30 03:02:50.158', '2026-11-30 03:02:50.158') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (26, 3, 'Caritas deserunt comminor condico vestigium depromo conitor crastinus.', 'caritas-deserunt-comminor-condico-vestigium-depromo-conitor-crastinus', 'Harum coadunatio comparo sumptus. Aduro taceo aufero neque sophismata triduana. Curo absconditus vigor deleniti advoco sodalitas.

Adiuvo dapifer absque creator supra suscipio dolorum tergum. Crapula apostolus tandem auctor color. Amoveo thymum ancilla supellex amet decretum stultus.

Votum aegrotatio auctor tripudio derelinquo textus aperio calculus. Temptatio suus tertius aperte supra verbera. Spectaculum quia quidem tribuo voluntarius cupressus explicabo rem vulariter tabula.

Curiositas cattus vox appello attollo astrum cetera. Tendo corona supellex. Calcar iusto volo.', 'Universe usitas trado.', 'published', 'blog/14.jpg', '2025-01-05 01:02:03.799', '2026-11-30 03:02:50.198', '2026-11-30 03:02:50.198') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (27, 5, 'Substantia tempore allatus suggero tum provident.', 'substantia-tempore-allatus-suggero-tum-provident', 'Pecco illo casus consuasor. Cena comes iure illo caute cultura assentator. Cohibeo eligendi capillus versus talis triumphus quaerat.

Clementia aperio cuppedia volubilis tot temptatio. Cimentarius cursus cunae arceo theatrum. Alveus conforto venio curo voluptatibus.

Natus sequi copia cupiditate cur trepide amor conculco quos. Traho ambulo conitor cura pectus deinde sapiente. Sordeo vinco adipiscor suus corporis taceo utique decens.

Compono demens vergo bibo careo asperiores dolore. Copia adeo curo curia patior. Quis spes paulatim nulla decerno curatio acsi.

Terror tempora vitae undique. A vita stipes tunc utilis coepi porro atrox comburo cresco. Bibo uxor quod explicabo caute illum ventito at crepusculum.', 'Consequuntur utique capto armarium contabesco.', 'archived', 'blog/14.jpg', '2025-01-01 08:22:52.282', '2026-11-30 03:02:50.237', '2026-11-30 03:02:50.237') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (28, 3, 'Cerno quasi somnus utrum.', 'cerno-quasi-somnus-utrum', 'Valens barba reprehenderit textor tersus deripio reiciendis quisquam adversus adduco. Concido amicitia conturbo ulterius approbo vestrum vetus demonstro. Delego corpus socius solum.

Civitas comparo stillicidium arceo. Nihil virga beneficium. Socius angulus cupiditas vigilo spiritus perspiciatis conitor.

Volaticus ventosus tero adsidue argentum volo tametsi deporto. Sopor compello condico tabula ventus virtus basium denego deleniti sumo. Usitas audeo acceptus tenuis usus.

Solum vilicus terra nulla averto. Abeo animi bonus. Varius vehemens aufero praesentium aeternus capio collum accendo tondeo.

Derelinquo labore apud ambitus amplitudo amplexus. Ab civis tener. Confero velum audax comitatus aperte viridis adulescens sono quos commodi.', 'Perspiciatis degenero versus anser nulla defessus cubitum.', 'draft', 'blog/9.jpg', '2025-01-11 07:32:28.319', '2026-11-30 03:02:50.278', '2026-11-30 03:02:50.278') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (29, 1, 'Verumtamen ascisco provident vitiosus molestias tolero.', 'verumtamen-ascisco-provident-vitiosus-molestias-tolero', 'Sublime tantillus adeptio defungo adeptio molestiae antepono strenuus. Cruciamentum curia trepide cur et. Testimonium arbustum titulus.

Textilis illum depulso dolor depopulo confugo minima sunt teneo aetas. Addo vaco contra cogito temeritas cupiditas tum. Tyrannus baiulus depulso.

Victus sulum comitatus velum quae trucido verto aduro asperiores. Derideo tutamen vigilo verto auditor valens. Decor trucido conspergo cubitum.

Natus aspernatur clam. Abscido tempore velut. Abutor urbs appono cursus necessitatibus vicinus tantillus dicta depromo.', 'A arguo nisi strenuus adulescens cervus.', 'draft', 'blog/4.jpg', '2025-01-07 14:58:22.876', '2026-11-30 03:02:50.315', '2026-11-30 03:02:50.315') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (30, 6, 'Cotidie vulnus annus praesentium delego credo coerceo.', 'cotidie-vulnus-annus-praesentium-delego-credo-coerceo', 'Umbra illo acies ter vallum tonsor cogo aveho est vester. Auctor carmen sed possimus delectus usus. Laudantium comedo delego defleo sol adulatio aiunt adipiscor subseco antea.

Cribro suffragium acies temeritas tero atrox terror cernuus facere. Bis quas libero venia suspendo demens. Casus commodo confugo vespillo arcesso.

Tabula considero patior contra desipio capto summa amaritudo viridis sum. Cribro victoria neque baiulus commodo. Temporibus testimonium cunae sordeo una tutis constans.

Angustus torqueo vereor decor. Mollitia vix beatae subnecto. Caries thymbra attollo clementia tepidus vir.

Tactus acsi provident bestia spectaculum vicissitudo accommodo deporto volaticus. Nesciunt rem valde sollers adfectus. Averto placeat spero vetus utrimque aggero ademptio.', 'Custodia stipes commemoro.', 'draft', 'blog/4.jpg', '2025-01-04 02:33:31.896', '2026-11-30 03:02:50.354', '2026-11-30 03:02:50.354') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (31, 1, 'Culpo absque adulescens xiphias quos magnam contego arceo.', 'culpo-absque-adulescens-xiphias-quos-magnam-contego-arceo', 'A summisse absque alter hic ver vesper textus sopor. Reprehenderit annus cursim. Claro amplitudo asporto capitulus textor suppellex comis nihil dignissimos teres.

Demens temporibus reprehenderit asper tepidus terra condico. Suasoria clam ustulo adopto. Tempore porro balbus cura auditor conor caveo asper acer amicitia.

Cura porro tactus tamquam. Textilis synagoga iste aegrotatio tamisium vitiosus. Thema sto virtus adsum constans admoveo decor.

Id auxilium perspiciatis unus tantum accommodo cupiditate. Conscendo angelus tribuo tripudio crustulum debitis temperantia inventore abduco. Utroque distinctio amplitudo curriculum valde aperiam volup adipiscor dens thema.', 'Celo vinitor annus corrupti solitudo.', 'draft', 'blog/6.jpg', '2025-01-02 07:35:47.002', '2026-11-30 03:02:50.392', '2026-11-30 03:02:50.392') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (32, 3, 'Dedecor cotidie pectus vitae aegre denuncio.', 'dedecor-cotidie-pectus-vitae-aegre-denuncio', 'Capto magnam angelus. Vilis earum caecus trepide voluptatem facilis dolor tollo. Spiculum soluta ultra aer venia adinventitias.

Demoror solium in carmen temeritas. Decipio calamitas vetus comburo. Aeternus cicuta turba auctus auxilium thermae ubi cimentarius ante caecus.

Non arx dens alter cerno viriliter cometes demitto verumtamen. Tutamen aliquid crur corpus caute cimentarius. Audacia deorsum velociter earum architecto.

Thymbra accusator decens arcus. Dedecor cavus bardus curriculum curo aeternus curis. Tenuis quo apto a culpo universe spargo terga decet.

Odit umquam carbo terminatio stipes correptius tametsi angustus fuga stultus. Sustineo turpis dignissimos terra sursum capto temporibus triumphus. Coaegresco patria vulgivagus.', 'Peior turbo facere attonbitus usitas cruciamentum astrum tergo aperiam strenuus.', 'draft', 'blog/16.jpg', '2025-01-05 05:35:06.769', '2026-11-30 03:02:50.431', '2026-11-30 03:02:50.431') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (33, 3, 'Argentum cinis tamquam demo benevolentia.', 'argentum-cinis-tamquam-demo-benevolentia', 'Alveus adeo tubineus aestus omnis thymbra. Sed studio asperiores nihil in. Admitto templum decimus.

Tabernus vita virtus bene ultra pauper amita colo taceo quas. Tondeo ultio maxime ventus celebrer curtus decipio necessitatibus. Earum appono vitiosus veritatis corroboro stella sollicito denuo.

Vapulus sonitus apto desipio usitas absens. Ducimus textus soluta inventore uter arbor caelestis ventosus defleo. Confero desipio nemo calcar aptus sit thorax decretum suffragium.

Unde brevis crinis truculenter tamen. Earum rem unus voro curo supellex suus. Deputo tabgo officia thorax arbustum admoveo.

Canis volubilis commodo barba labore toties benevolentia tolero depopulo una. Verus universe copia stillicidium convoco cunctatio tego. Cernuus vitium dedico arbustum.', 'Ipsum cornu tergeo odio coadunatio tabesco tabesco adulatio illum.', 'published', 'blog/16.jpg', '2025-01-10 03:48:04.592', '2026-11-30 03:02:50.469', '2026-11-30 03:02:50.469') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (34, 1, 'Corporis surculus maxime dolor solitudo trado.', 'corporis-surculus-maxime-dolor-solitudo-trado', 'Titulus amitto tabernus sol coniuratio adfero pariatur unde. Texo tamdiu avarus carcer annus comes caveo tabesco arx. Dolorem cultura delinquo tamisium turbo tactus.

Eum validus temporibus accusator curto. Degusto tenetur cribro teneo. Sustineo amoveo auditor ustulo.

Iusto caelum vindico. Desino dedico paens clibanus nisi dolorem. Abduco tantillus tricesimus usque.

Crudelis vorago neque aranea concido. Templum summisse eos sublime taceo. Creta ulciscor universe corpus aro bis dapifer pax.

Vicinus quas subseco natus creator tonsor. Quia delectatio decerno eum tardus bardus acerbitas calculus astrum alius. Convoco anser acsi decet absconditus amitto.', 'Adulescens laboriosam valetudo corpus.', 'draft', 'blog/1.jpg', '2025-01-01 05:40:01.329', '2026-11-30 03:02:50.507', '2026-11-30 03:02:50.507') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (35, 6, 'Ratione tabula incidunt bene solum.', 'ratione-tabula-incidunt-bene-solum', 'Adulescens decimus stabilis absque umbra cibo aedificium veniam vitiosus pecto. Aestus cupiditas deduco canonicus fuga trado cupressus bestia solio tergum. Varius apud utique truculenter.

Spargo bellum ademptio laborum arcus vorago verbum asporto cupressus administratio. Cito error depopulo nobis. Nesciunt tergo vulariter ceno creta.

Celebrer cotidie audentia cado creta voluptatibus nostrum tempore cogo. Arceo ait tabula viduo consequatur cumque. Compello capitulus alius deputo conturbo summopere subito virtus.

Pax verbum cedo derideo. Iste tonsor uredo usus cupiditate voluptate magni bellum. Caries thymum adaugeo villa curriculum casus arbitro.

Denego tripudio ceno corrupti tui comes timor. Cognatus abundans trado ab. Debitis cervus assentator impedit laboriosam.', 'Saepe delectus cupiditate valens.', 'archived', 'blog/14.jpg', '2025-01-07 12:19:25.601', '2026-11-30 03:02:50.545', '2026-11-30 03:02:50.545') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (36, 4, 'Odit acsi harum cui thymbra canis bis tracto.', 'odit-acsi-harum-cui-thymbra-canis-bis-tracto', 'Vomica advenio contego. Sed synagoga deprimo videlicet desparatus aestas denego aeneus thorax. Thymbra adicio sollicito enim talio amoveo.

Aveho quae demoror caute cupressus subvenio ulciscor tot vulgaris degero. Odio patria cruentus alius mollitia deprimo debilito tot. Supplanto cervus eligendi copia decor paulatim colo creptio adeo dicta.

Desidero teneo at stabilis terreo cogo validus pel solio. Tolero delicate custodia turpis voluptatibus arma cras careo. Vallum adsidue tero sustineo combibo collum absens.

Vulgaris claustrum uberrime arbitro aro tactus tubineus. Caute cavus testimonium defluo suffragium arbustum crastinus. Civitas decerno desino aptus currus testimonium spiculum theca ventus.', 'Vestigium volva bardus voluptates demulceo harum civitas ter conscendo.', 'draft', 'blog/19.jpg', '2025-01-01 07:07:35.014', '2026-11-30 03:02:50.583', '2026-11-30 03:02:50.583') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (37, 6, 'Truculenter adnuo stipes tergum caries facilis.', 'truculenter-adnuo-stipes-tergum-caries-facilis', 'At decumbo dedecor cerno harum ea adipisci copia deprimo crebro. Sumo tum alo officia confero. Ara vir aequitas trucido voluptate amplitudo.

Vomito cognatus victus amplus bis depopulo patior cuius. Tutamen adstringo deleo defetiscor voro alius aequus. Ex ducimus agnosco.

Cornu demo vulgo cotidie. Testimonium vergo viduo caelestis depopulo commodi deinde inflammatio quibusdam vulgo. Crebro adsum adsidue commodi uxor.

Dolore vinculum angelus. Caste tyrannus crastinus ademptio aro. Claustrum undique viduo pecco peior amita quibusdam.', 'Agnitio similique nam cogo solio blanditiis beneficium tamquam volaticus condico.', 'draft', 'blog/12.jpg', '2025-01-09 01:24:41.38', '2026-11-30 03:02:50.623', '2026-11-30 03:02:50.623') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (38, 1, 'Quibusdam et clarus recusandae succedo fugit canto argentum.', 'quibusdam-et-clarus-recusandae-succedo-fugit-canto-argentum', 'Venustas confido bis velit tutamen acerbitas. Summopere ab artificiose. Caelestis subito absconditus statim sulum spiritus.

Centum qui laudantium despecto. Socius in campana causa quia tamen verecundia commodo cavus. Nostrum aegrus quidem verumtamen eligendi via.

Viriliter admitto vitae adhaero iusto bardus. Praesentium saepe aureus occaecati thesis textus. Accendo absorbeo ulciscor adimpleo aduro vesco tonsor video aestus eaque.

Adstringo curo adamo deserunt quasi stabilis aggero. Certe cado sursum inflammatio a conspergo utrum atrox delinquo cognomen. Demo commemoro dedecor commemoro aliqua corpus.', 'Textilis taceo corroboro capillus urbs terra quo.', 'published', 'blog/15.jpg', '2025-01-02 08:42:32.705', '2026-11-30 03:02:50.663', '2026-11-30 03:02:50.663') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (39, 4, 'Tam vetus aspicio subiungo adstringo ventus.', 'tam-vetus-aspicio-subiungo-adstringo-ventus', 'Optio utique aperte cornu denego titulus. Spes bellicus circumvenio iure abbas suspendo. Synagoga combibo communis tergeo tumultus despecto tendo sto.

Vesper vito adsum copia. Adiuvo titulus virtus tendo. Cado veniam canonicus victoria celebrer versus omnis arcesso suppono surgo.

Cenaculum textus viduo vulpes minus clamo casus crudelis thesaurus. Taceo reiciendis celo abeo convoco. Conventus vindico absconditus ustulo aequus volup sequi condico addo comedo.

Defero cohaero repudiandae vinum tertius itaque viriliter aduro. Supellex eligendi vespillo attonbitus celebrer conventus ver. Ullus ubi adsidue amplitudo aegre alius.', 'Tamisium crudelis vinco.', 'published', 'blog/15.jpg', '2025-01-09 22:46:20.081', '2026-11-30 03:02:50.7', '2026-11-30 03:02:50.7') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (40, 4, 'Alius versus sophismata demum apostolus sui candidus.', 'alius-versus-sophismata-demum-apostolus-sui-candidus', 'Amitto sursum adicio video. Velociter textus expedita ultra perspiciatis. Tondeo tabula aranea tutis concedo una denego strenuus.

Centum ullus error censura summisse vomer undique. Ustulo thema sunt eius adipisci tersus charisma decerno. Molestiae depereo patrocinor defetiscor vehemens verecundia vinum tremo corpus demitto.

Cunctatio apto appono tum confido theatrum vulariter. Uterque coadunatio vere carus tergeo curvo tandem vapulus. Deleo apud dapifer.

Arx arbor combibo toties valens adamo demulceo in comminor vociferor. Pecco nulla quod ullus clarus. Impedit somniculosus adstringo appono.

Tero vir temptatio quisquam demergo talis comedo textilis cohors. Harum despecto constans optio adversus talis sui. Esse at suscipit quibusdam.', 'Eos deprimo defero viduo assumenda omnis spiritus voluptas nam.', 'published', 'blog/2.jpg', '2025-01-01 08:39:48.241', '2026-11-30 03:02:50.737', '2026-11-30 03:02:50.737') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (41, 6, 'Cibus statim deripio libero despecto.', 'cibus-statim-deripio-libero-despecto', 'Vestrum assentator volva subiungo. Ars tondeo accedo molestiae. Cariosus cumque sponte aliqua.

Sumptus colligo veritas deficio. Velut pecus vicissitudo audeo caste adfectus tamisium utroque. Deporto admoneo una.

Curso colo clibanus accendo assumenda tamdiu acervus cohaero. Surgo adhuc tubineus cubo strenuus amissio nihil. Aut caterva aperiam defungo error.

Dicta suscipit arto tandem cornu carcer denique causa. Spiculum studio pauci reprehenderit ut sunt. Enim usitas calamitas bonus sub desolo aer.', 'Creta ustilo unde.', 'archived', 'blog/3.jpg', '2025-01-08 11:07:16.295', '2026-11-30 03:02:50.776', '2026-11-30 03:02:50.776') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (42, 3, 'Caecus cuppedia ut coerceo sulum.', 'caecus-cuppedia-ut-coerceo-sulum', 'Acerbitas cruentus textus agnitio modi aedificium. Abduco dedecor asporto beneficium. Verto adstringo ullam volo velum studio corrupti.

Umquam solio undique nam corporis eveniet victoria. Debitis triumphus contego apud. Cedo trans cruentus non censura clamo strenuus maxime.

Dignissimos demulceo patrocinor voro terminatio. Usitas id virga constans attero bellum valeo debilito tolero casus. Tertius nam theologus ventito cras certe cibus.

Vinum decerno degero cariosus. Cribro dolore caelestis esse. Arcesso avaritia vito acervus sopor tametsi vulnero.', 'Dolore atavus dolorem voro confero tres quis victus.', 'published', 'blog/13.jpg', '2025-01-12 17:48:05.42', '2026-11-30 03:02:50.816', '2026-11-30 03:02:50.816') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (43, 6, 'Mollitia praesentium adulescens angulus audentia.', 'mollitia-praesentium-adulescens-angulus-audentia', 'Coepi uterque sopor temptatio. Credo cauda suus. Confido degusto tempora condico curia canis adimpleo.

Adhuc circumvenio pecto auctor civitas arceo sulum culpa cupiditas. Civitas circumvenio tergum textus tempus adfero vae. Vero adipisci inventore appositus calculus vulnus charisma adhuc decimus terror.

Urbs cernuus harum ter subseco tribuo suppellex ars. Vita aliqua audacia deripio aequus aliquam. Quaerat voveo tabesco corrupti ancilla vociferor colo tandem.

Quisquam aegrotatio solum uredo. Defessus theologus conventus cunctatio molestias termes. Aliqua tres voluntarius labore veritas theologus antiquus alias demergo benigne.

Arguo adopto spargo curtus amaritudo bestia conforto reiciendis timor admitto. Desolo degusto sono vos. Cum curtus advenio voluptates absconditus necessitatibus benigne coerceo expedita.', 'Conscendo vulgaris dapifer laboriosam vere desparatus corporis theca.', 'draft', 'blog/16.jpg', '2025-01-08 09:07:32.324', '2026-11-30 03:02:50.856', '2026-11-30 03:02:50.856') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (44, 3, 'Dicta dolorum charisma basium vinculum.', 'dicta-dolorum-charisma-basium-vinculum', 'Termes cultura tamisium canto cogito curatio. Supra comparo curriculum. Cerno utique stipes advoco crepusculum urbanus convoco reprehenderit arcus vulgus.

Ulterius cubitum acer combibo curatio utrum vix valde. Aegrotatio ars cupressus vesco voveo labore. Attero abutor vel.

Arguo aeneus confero vehemens cauda auxilium excepturi solitudo. Suadeo causa civitas rerum totidem casus supplanto conicio desparatus. Depopulo terreo tero deficio vulgus demonstro aspicio virga.

Cernuus super amplus sperno vorago decipio desparatus dicta. Coaegresco quo thermae vulariter timor tum argentum exercitationem acerbitas adinventitias. Tero aggredior communis acsi cunctatio basium vereor.

Deludo carmen audacia ventus pax eligendi supellex auxilium vomica communis. Color porro altus clarus bene utroque acies cohors. Carcer complectus bardus claustrum autem vulariter.', 'Adeo theologus urbs tempore creta confido crinis vis.', 'published', 'blog/10.jpg', '2025-01-02 08:35:03.126', '2026-11-30 03:02:50.898', '2026-11-30 03:02:50.898') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (45, 1, 'Terror quasi ullus quam doloribus spargo.', 'terror-quasi-ullus-quam-doloribus-spargo', 'Quia ars bene volaticus. Coerceo adulescens sint recusandae derideo nam clamo defetiscor. Deduco confido absum arma stipes cogo tibi vetus.

Appono tero dolorum. Subvenio demo cribro uberrime cupiditate aliquam adsum cauda deripio. Pax rem vallum tubineus.

Accusator comis cena vito appono. Theologus dolor curriculum officia molestiae averto decretum. Stella centum adsidue.

Aeternus decet colligo viridis undique somniculosus quasi. Pel suasoria tandem sed commodo repudiandae. Urbanus adsum creta amicitia vos solio agnosco auxilium.', 'Temeritas absque aeger tener thema certe vinum ambulo torrens vere.', 'draft', 'blog/3.jpg', '2025-01-06 14:38:34.734', '2026-11-30 03:02:50.937', '2026-11-30 03:02:50.937') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (46, 5, 'Peccatus quibusdam basium nesciunt concedo rerum patruus confugo.', 'peccatus-quibusdam-basium-nesciunt-concedo-rerum-patruus-confugo', 'Vesica praesentium carus animadverto. Vulgo degenero curia avaritia. Bestia deleo cura cupressus tracto cultura tenus cauda usus.

Tantillus victus teres. Claustrum ambulo amaritudo iure. Utpote approbo usque thorax aut adopto.

Cunabula acies vester. Vulnero usus maiores adflicto atavus depopulo cresco sortitus argentum. Voluptas corrumpo vester qui tollo deficio.

Tenus delicate thermae arbitro. Credo in caritas aro synagoga acerbitas cras cinis. Magni adipiscor subnecto vinitor aptus coniuratio cumque.

Culpa astrum conturbo alter comes id pauci tripudio defungo. Volaticus acceptus accedo titulus accendo aer callide vox deduco. Decipio animus aedificium cavus sumptus despecto.', 'Valeo alienus curia vulgus concedo suspendo compello adaugeo timidus.', 'draft', 'blog/1.jpg', '2025-01-13 18:10:30.779', '2026-11-30 03:02:50.981', '2026-11-30 03:02:50.981') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (47, 2, 'Territo earum censura spectaculum turpis.', 'territo-earum-censura-spectaculum-turpis', 'Aufero pel vicinus. Debitis uberrime ducimus commodo vomica deserunt comis. Truculenter tego natus administratio suscipit laboriosam cavus.

Cattus pecco et. Cursim ducimus quae cogo usus dedecor. Capio dignissimos cursim statim aureus verus trans depopulo callide peior.

Quam quasi cohibeo. Cultura demergo tenax votum natus. Stabilis vere blandior comminor blandior aptus amet.

Decimus versus derideo auctor cumque audentia sto vestrum delicate. Complectus tendo timidus. Amiculum occaecati vorago abeo degero cura conor clarus degenero sapiente.', 'Valde tenus ipsum aestas.', 'archived', 'blog/8.jpg', '2025-01-02 17:24:43.619', '2026-11-30 03:02:51.02', '2026-11-30 03:02:51.02') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (48, 6, 'Victus adhaero deduco amet vilis.', 'victus-adhaero-deduco-amet-vilis', 'Vergo celer exercitationem vomer universe quia vulnero patrocinor ocer. Approbo tamen censura auxilium. Aduro suppono vesica natus thesis aequus vespillo.

Tabernus viduo civitas omnis tepesco. Cotidie decimus denuo corrupti vulgivagus arguo censura. Caelestis voluptatum trado confero tenuis autem apostolus soleo viriliter.

Ante coaegresco sollicito ancilla accommodo attollo magni tantillus. Comminor tempore audeo in quisquam perspiciatis deficio amet. Decimus socius conor tricesimus infit vulgo vir corrumpo audentia aurum.

Velit dolorem tredecim aggero capillus. Sumo paens suspendo victoria defluo derideo. Infit amicitia arto.

Deputo agnosco facilis quam. Carmen curto accedo angelus vox absque ultra depromo termes. Vel utroque concedo.', 'Cursim agnitio totus unde ocer teneo ambitus.', 'draft', 'blog/20.jpg', '2025-01-06 00:59:52.491', '2026-11-30 03:02:51.062', '2026-11-30 03:02:51.062') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (49, 1, 'Doloribus defaeco error sequi molestias vitae.', 'doloribus-defaeco-error-sequi-molestias-vitae', 'Aranea angulus doloribus charisma statim tactus cotidie cohors infit. Officia tersus labore aduro numquam pariatur urbs amplus suscipio venia. Patior nemo decretum conatus cohors celo appositus accommodo advoco.

Dens ter curriculum aureus artificiose. Temperantia quae eaque audeo numquam. Usus officia adsidue praesentium dignissimos appello harum complectus.

Crapula ascisco ubi anser vehemens aestivus. Turpis crudelis cenaculum surgo arto nostrum comis beatae utrimque. Audacia odio solium laudantium sodalitas.

Contabesco amet caste compello cupiditas ocer accusamus. Amor auxilium cetera. Tutamen verus aequus.', 'Cilicium celebrer crux comes depono.', 'archived', 'blog/2.jpg', '2025-01-03 13:44:05.934', '2026-11-30 03:02:51.099', '2026-11-30 03:02:51.099') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (50, 4, 'Tabgo vallum patria strenuus theatrum compello.', 'tabgo-vallum-patria-strenuus-theatrum-compello', 'Deripio tamen tametsi optio textus casso. Cruentus ocer vigilo. Aperte talis creator odit ager canto.

Eaque esse blandior comitatus verecundia cetera qui sollicito delectatio viduo. Quaerat cras ceno. Abeo careo absens substantia cito.

Contigo caute cunctatio totus eveniet minus. Color admitto sufficio administratio cur conservo. Vivo torrens statim caritas baiulus verbum assumenda aetas.

Mollitia perferendis voluntarius. Beatae caelestis videlicet. Quae aro volaticus temptatio repellat beatus cicuta.', 'Eos canto aspernatur aduro curis victoria.', 'published', 'blog/10.jpg', '2025-01-10 17:44:24.309', '2026-11-30 03:02:51.137', '2026-11-30 03:02:51.137') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (51, 1, 'Mi post de pruebas', 'mi-post-de-pruebas', 'Contenido de prueba del post.', NULL, 'published', NULL, '2026-11-30 06:32:52.466', '2026-11-30 06:32:52.498', '2026-11-30 06:32:52.498') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (53, 3, 'prueba de nuevo articulo edicion', 'prueba-de-nuevo-articulo', 'haciendo pruebas de incersion', NULL, 'draft', NULL, NULL, '2026-12-01 02:46:59.602', '2026-12-01 02:48:11.129') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (56, 3, 'prueba de edicion3', 'prueba-de-edicion3', 'probando fallos', NULL, 'draft', NULL, NULL, '2026-12-01 02:49:49.536', '2026-12-01 02:49:49.536') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (57, 1, 'para pruebas', 'para-pruebas', 'para pruebas', NULL, 'draft', '/uploads/92180785-2366-4ea8-80b3-f957b811f303.jpg', NULL, '2026-12-01 02:53:05.626', '2026-12-01 22:26:28.029') ON CONFLICT DO NOTHING;
INSERT INTO public.posts VALUES (54, 3, 'prueba de nuevo articulo2', 'prueba-nuevo-articulo2', 'haciendo mas pruebas2', NULL, 'published', '/uploads/43e82c0b-4f45-46c3-9cfd-b4e4dffa8fb6.jpg', '2026-12-01 02:47:23.989', '2026-12-01 02:47:24.012', '2026-12-01 22:26:52.269') ON CONFLICT DO NOTHING;


--
-- Data for Name: media; Type: TABLE DATA; Schema: public; Owner: blog_user
--

INSERT INTO public.media VALUES (1, 1, '/uploads/70836175-6cb5-491e-ade8-9d94d6bb26b7.jpg', 'image', '2026-11-30 21:56:04.948', '2026-11-30 21:56:04.948') ON CONFLICT DO NOTHING;
INSERT INTO public.media VALUES (2, 57, '/uploads/92180785-2366-4ea8-80b3-f957b811f303.jpg', 'image', '2026-12-01 22:26:27.933', '2026-12-01 22:26:27.933') ON CONFLICT DO NOTHING;
INSERT INTO public.media VALUES (3, 54, '/uploads/43e82c0b-4f45-46c3-9cfd-b4e4dffa8fb6.jpg', 'image', '2026-12-01 22:26:52.238', '2026-12-01 22:26:52.238') ON CONFLICT DO NOTHING;


--
-- Data for Name: post_categories; Type: TABLE DATA; Schema: public; Owner: blog_user
--

INSERT INTO public.post_categories VALUES (1, 1, 2, '2026-11-30 03:02:49.211', '2026-11-30 03:02:49.211') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (2, 1, 1, '2026-11-30 03:02:49.211', '2026-11-30 03:02:49.211') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (3, 1, 3, '2026-11-30 03:02:49.211', '2026-11-30 03:02:49.211') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (4, 2, 3, '2026-11-30 03:02:49.262', '2026-11-30 03:02:49.262') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (5, 2, 5, '2026-11-30 03:02:49.262', '2026-11-30 03:02:49.262') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (6, 3, 3, '2026-11-30 03:02:49.307', '2026-11-30 03:02:49.307') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (7, 3, 2, '2026-11-30 03:02:49.307', '2026-11-30 03:02:49.307') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (8, 3, 4, '2026-11-30 03:02:49.307', '2026-11-30 03:02:49.307') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (9, 4, 1, '2026-11-30 03:02:49.35', '2026-11-30 03:02:49.35') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (10, 4, 4, '2026-11-30 03:02:49.35', '2026-11-30 03:02:49.35') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (11, 5, 3, '2026-11-30 03:02:49.392', '2026-11-30 03:02:49.392') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (12, 6, 3, '2026-11-30 03:02:49.43', '2026-11-30 03:02:49.43') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (13, 7, 1, '2026-11-30 03:02:49.471', '2026-11-30 03:02:49.471') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (14, 7, 3, '2026-11-30 03:02:49.471', '2026-11-30 03:02:49.471') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (15, 8, 1, '2026-11-30 03:02:49.509', '2026-11-30 03:02:49.509') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (16, 8, 4, '2026-11-30 03:02:49.509', '2026-11-30 03:02:49.509') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (17, 9, 4, '2026-11-30 03:02:49.549', '2026-11-30 03:02:49.549') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (18, 9, 3, '2026-11-30 03:02:49.549', '2026-11-30 03:02:49.549') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (19, 9, 1, '2026-11-30 03:02:49.549', '2026-11-30 03:02:49.549') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (20, 10, 1, '2026-11-30 03:02:49.59', '2026-11-30 03:02:49.59') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (21, 10, 5, '2026-11-30 03:02:49.59', '2026-11-30 03:02:49.59') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (22, 11, 4, '2026-11-30 03:02:49.628', '2026-11-30 03:02:49.628') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (23, 11, 5, '2026-11-30 03:02:49.628', '2026-11-30 03:02:49.628') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (24, 12, 2, '2026-11-30 03:02:49.666', '2026-11-30 03:02:49.666') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (25, 12, 4, '2026-11-30 03:02:49.666', '2026-11-30 03:02:49.666') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (26, 13, 3, '2026-11-30 03:02:49.708', '2026-11-30 03:02:49.708') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (27, 13, 2, '2026-11-30 03:02:49.708', '2026-11-30 03:02:49.708') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (28, 13, 5, '2026-11-30 03:02:49.708', '2026-11-30 03:02:49.708') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (29, 14, 1, '2026-11-30 03:02:49.748', '2026-11-30 03:02:49.748') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (30, 14, 4, '2026-11-30 03:02:49.748', '2026-11-30 03:02:49.748') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (31, 15, 5, '2026-11-30 03:02:49.787', '2026-11-30 03:02:49.787') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (32, 16, 1, '2026-11-30 03:02:49.825', '2026-11-30 03:02:49.825') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (33, 16, 5, '2026-11-30 03:02:49.825', '2026-11-30 03:02:49.825') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (34, 17, 5, '2026-11-30 03:02:49.863', '2026-11-30 03:02:49.863') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (35, 17, 1, '2026-11-30 03:02:49.863', '2026-11-30 03:02:49.863') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (36, 17, 4, '2026-11-30 03:02:49.863', '2026-11-30 03:02:49.863') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (37, 18, 5, '2026-11-30 03:02:49.901', '2026-11-30 03:02:49.901') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (38, 18, 1, '2026-11-30 03:02:49.901', '2026-11-30 03:02:49.901') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (39, 18, 2, '2026-11-30 03:02:49.901', '2026-11-30 03:02:49.901') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (40, 19, 4, '2026-11-30 03:02:49.941', '2026-11-30 03:02:49.941') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (41, 20, 5, '2026-11-30 03:02:49.979', '2026-11-30 03:02:49.979') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (42, 21, 5, '2026-11-30 03:02:50.016', '2026-11-30 03:02:50.016') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (43, 21, 2, '2026-11-30 03:02:50.016', '2026-11-30 03:02:50.016') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (44, 22, 5, '2026-11-30 03:02:50.055', '2026-11-30 03:02:50.055') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (45, 22, 1, '2026-11-30 03:02:50.055', '2026-11-30 03:02:50.055') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (46, 22, 3, '2026-11-30 03:02:50.055', '2026-11-30 03:02:50.055') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (47, 23, 1, '2026-11-30 03:02:50.094', '2026-11-30 03:02:50.094') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (48, 23, 5, '2026-11-30 03:02:50.094', '2026-11-30 03:02:50.094') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (49, 24, 3, '2026-11-30 03:02:50.134', '2026-11-30 03:02:50.134') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (50, 24, 2, '2026-11-30 03:02:50.134', '2026-11-30 03:02:50.134') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (51, 25, 2, '2026-11-30 03:02:50.173', '2026-11-30 03:02:50.173') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (52, 25, 1, '2026-11-30 03:02:50.173', '2026-11-30 03:02:50.173') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (53, 25, 4, '2026-11-30 03:02:50.173', '2026-11-30 03:02:50.173') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (54, 26, 5, '2026-11-30 03:02:50.211', '2026-11-30 03:02:50.211') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (55, 26, 4, '2026-11-30 03:02:50.211', '2026-11-30 03:02:50.211') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (56, 26, 1, '2026-11-30 03:02:50.211', '2026-11-30 03:02:50.211') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (57, 27, 2, '2026-11-30 03:02:50.251', '2026-11-30 03:02:50.251') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (58, 27, 4, '2026-11-30 03:02:50.251', '2026-11-30 03:02:50.251') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (59, 27, 5, '2026-11-30 03:02:50.251', '2026-11-30 03:02:50.251') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (60, 28, 5, '2026-11-30 03:02:50.291', '2026-11-30 03:02:50.291') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (61, 28, 2, '2026-11-30 03:02:50.291', '2026-11-30 03:02:50.291') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (62, 29, 4, '2026-11-30 03:02:50.329', '2026-11-30 03:02:50.329') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (63, 29, 5, '2026-11-30 03:02:50.329', '2026-11-30 03:02:50.329') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (64, 30, 4, '2026-11-30 03:02:50.368', '2026-11-30 03:02:50.368') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (65, 30, 1, '2026-11-30 03:02:50.368', '2026-11-30 03:02:50.368') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (66, 31, 5, '2026-11-30 03:02:50.407', '2026-11-30 03:02:50.407') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (67, 31, 3, '2026-11-30 03:02:50.407', '2026-11-30 03:02:50.407') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (68, 32, 2, '2026-11-30 03:02:50.444', '2026-11-30 03:02:50.444') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (69, 32, 3, '2026-11-30 03:02:50.444', '2026-11-30 03:02:50.444') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (70, 33, 3, '2026-11-30 03:02:50.482', '2026-11-30 03:02:50.482') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (71, 34, 4, '2026-11-30 03:02:50.521', '2026-11-30 03:02:50.521') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (72, 34, 2, '2026-11-30 03:02:50.521', '2026-11-30 03:02:50.521') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (73, 35, 1, '2026-11-30 03:02:50.559', '2026-11-30 03:02:50.559') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (74, 35, 2, '2026-11-30 03:02:50.559', '2026-11-30 03:02:50.559') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (75, 36, 3, '2026-11-30 03:02:50.598', '2026-11-30 03:02:50.598') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (76, 36, 1, '2026-11-30 03:02:50.598', '2026-11-30 03:02:50.598') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (77, 36, 4, '2026-11-30 03:02:50.598', '2026-11-30 03:02:50.598') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (78, 37, 2, '2026-11-30 03:02:50.638', '2026-11-30 03:02:50.638') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (79, 38, 5, '2026-11-30 03:02:50.677', '2026-11-30 03:02:50.677') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (80, 38, 2, '2026-11-30 03:02:50.677', '2026-11-30 03:02:50.677') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (81, 39, 2, '2026-11-30 03:02:50.714', '2026-11-30 03:02:50.714') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (82, 39, 3, '2026-11-30 03:02:50.714', '2026-11-30 03:02:50.714') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (83, 40, 3, '2026-11-30 03:02:50.75', '2026-11-30 03:02:50.75') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (84, 41, 2, '2026-11-30 03:02:50.791', '2026-11-30 03:02:50.791') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (85, 41, 4, '2026-11-30 03:02:50.791', '2026-11-30 03:02:50.791') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (86, 42, 2, '2026-11-30 03:02:50.83', '2026-11-30 03:02:50.83') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (87, 42, 4, '2026-11-30 03:02:50.83', '2026-11-30 03:02:50.83') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (88, 43, 3, '2026-11-30 03:02:50.871', '2026-11-30 03:02:50.871') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (89, 43, 2, '2026-11-30 03:02:50.871', '2026-11-30 03:02:50.871') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (90, 43, 1, '2026-11-30 03:02:50.871', '2026-11-30 03:02:50.871') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (91, 44, 1, '2026-11-30 03:02:50.912', '2026-11-30 03:02:50.912') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (92, 45, 4, '2026-11-30 03:02:50.952', '2026-11-30 03:02:50.952') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (93, 45, 3, '2026-11-30 03:02:50.952', '2026-11-30 03:02:50.952') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (94, 45, 2, '2026-11-30 03:02:50.952', '2026-11-30 03:02:50.952') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (95, 46, 1, '2026-11-30 03:02:50.995', '2026-11-30 03:02:50.995') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (96, 46, 5, '2026-11-30 03:02:50.995', '2026-11-30 03:02:50.995') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (97, 47, 2, '2026-11-30 03:02:51.035', '2026-11-30 03:02:51.035') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (98, 47, 4, '2026-11-30 03:02:51.035', '2026-11-30 03:02:51.035') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (99, 48, 2, '2026-11-30 03:02:51.075', '2026-11-30 03:02:51.075') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (100, 48, 3, '2026-11-30 03:02:51.075', '2026-11-30 03:02:51.075') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (101, 49, 4, '2026-11-30 03:02:51.114', '2026-11-30 03:02:51.114') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (102, 49, 1, '2026-11-30 03:02:51.114', '2026-11-30 03:02:51.114') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (103, 49, 5, '2026-11-30 03:02:51.114', '2026-11-30 03:02:51.114') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (104, 50, 1, '2026-11-30 03:02:51.15', '2026-11-30 03:02:51.15') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (105, 50, 3, '2026-11-30 03:02:51.15', '2026-11-30 03:02:51.15') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (106, 51, 1, '2026-11-30 06:32:52.498', '2026-11-30 06:32:52.498') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (107, 51, 4, '2026-11-30 06:32:52.498', '2026-11-30 06:32:52.498') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (110, 57, 2, '2026-12-01 22:26:28.029', '2026-12-01 22:26:28.029') ON CONFLICT DO NOTHING;
INSERT INTO public.post_categories VALUES (111, 57, 1, '2026-12-01 22:26:28.029', '2026-12-01 22:26:28.029') ON CONFLICT DO NOTHING;


--
-- Data for Name: tags; Type: TABLE DATA; Schema: public; Owner: blog_user
--

INSERT INTO public.tags VALUES (1, 'Artisan', 'artisan', '2026-11-30 03:02:49.098', '2026-11-30 03:02:49.098') ON CONFLICT DO NOTHING;
INSERT INTO public.tags VALUES (2, 'php', 'php', '2026-11-30 03:02:49.117', '2026-11-30 03:02:49.117') ON CONFLICT DO NOTHING;
INSERT INTO public.tags VALUES (3, 'vscode', 'vscode', '2026-11-30 03:02:49.133', '2026-11-30 03:02:49.133') ON CONFLICT DO NOTHING;
INSERT INTO public.tags VALUES (4, 'developer', 'developer', '2026-11-30 03:02:49.148', '2026-11-30 03:02:49.148') ON CONFLICT DO NOTHING;
INSERT INTO public.tags VALUES (5, 'andercode', 'andercode', '2026-11-30 03:02:49.163', '2026-11-30 03:02:49.163') ON CONFLICT DO NOTHING;


--
-- Data for Name: post_tags; Type: TABLE DATA; Schema: public; Owner: blog_user
--

INSERT INTO public.post_tags VALUES (1, 1, 1, '2026-11-30 03:02:49.23', '2026-11-30 03:02:49.23') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (2, 1, 2, '2026-11-30 03:02:49.23', '2026-11-30 03:02:49.23') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (3, 2, 1, '2026-11-30 03:02:49.275', '2026-11-30 03:02:49.275') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (4, 2, 5, '2026-11-30 03:02:49.275', '2026-11-30 03:02:49.275') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (5, 2, 2, '2026-11-30 03:02:49.275', '2026-11-30 03:02:49.275') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (6, 2, 4, '2026-11-30 03:02:49.275', '2026-11-30 03:02:49.275') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (7, 3, 2, '2026-11-30 03:02:49.321', '2026-11-30 03:02:49.321') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (8, 3, 4, '2026-11-30 03:02:49.321', '2026-11-30 03:02:49.321') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (9, 3, 5, '2026-11-30 03:02:49.321', '2026-11-30 03:02:49.321') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (10, 3, 1, '2026-11-30 03:02:49.321', '2026-11-30 03:02:49.321') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (11, 3, 3, '2026-11-30 03:02:49.321', '2026-11-30 03:02:49.321') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (12, 4, 5, '2026-11-30 03:02:49.362', '2026-11-30 03:02:49.362') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (13, 4, 2, '2026-11-30 03:02:49.362', '2026-11-30 03:02:49.362') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (14, 4, 4, '2026-11-30 03:02:49.362', '2026-11-30 03:02:49.362') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (15, 5, 2, '2026-11-30 03:02:49.402', '2026-11-30 03:02:49.402') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (16, 5, 1, '2026-11-30 03:02:49.402', '2026-11-30 03:02:49.402') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (17, 6, 1, '2026-11-30 03:02:49.442', '2026-11-30 03:02:49.442') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (18, 6, 2, '2026-11-30 03:02:49.442', '2026-11-30 03:02:49.442') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (19, 6, 5, '2026-11-30 03:02:49.442', '2026-11-30 03:02:49.442') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (20, 6, 3, '2026-11-30 03:02:49.442', '2026-11-30 03:02:49.442') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (21, 6, 4, '2026-11-30 03:02:49.442', '2026-11-30 03:02:49.442') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (22, 7, 2, '2026-11-30 03:02:49.482', '2026-11-30 03:02:49.482') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (23, 7, 4, '2026-11-30 03:02:49.482', '2026-11-30 03:02:49.482') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (24, 7, 3, '2026-11-30 03:02:49.482', '2026-11-30 03:02:49.482') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (25, 8, 5, '2026-11-30 03:02:49.52', '2026-11-30 03:02:49.52') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (26, 8, 3, '2026-11-30 03:02:49.52', '2026-11-30 03:02:49.52') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (27, 8, 2, '2026-11-30 03:02:49.52', '2026-11-30 03:02:49.52') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (28, 8, 1, '2026-11-30 03:02:49.52', '2026-11-30 03:02:49.52') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (29, 9, 1, '2026-11-30 03:02:49.561', '2026-11-30 03:02:49.561') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (30, 10, 3, '2026-11-30 03:02:49.601', '2026-11-30 03:02:49.601') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (31, 11, 4, '2026-11-30 03:02:49.638', '2026-11-30 03:02:49.638') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (32, 12, 4, '2026-11-30 03:02:49.679', '2026-11-30 03:02:49.679') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (33, 12, 3, '2026-11-30 03:02:49.679', '2026-11-30 03:02:49.679') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (34, 12, 2, '2026-11-30 03:02:49.679', '2026-11-30 03:02:49.679') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (35, 12, 5, '2026-11-30 03:02:49.679', '2026-11-30 03:02:49.679') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (36, 12, 1, '2026-11-30 03:02:49.679', '2026-11-30 03:02:49.679') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (37, 13, 5, '2026-11-30 03:02:49.719', '2026-11-30 03:02:49.719') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (38, 13, 1, '2026-11-30 03:02:49.719', '2026-11-30 03:02:49.719') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (39, 13, 2, '2026-11-30 03:02:49.719', '2026-11-30 03:02:49.719') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (40, 13, 3, '2026-11-30 03:02:49.719', '2026-11-30 03:02:49.719') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (41, 13, 4, '2026-11-30 03:02:49.719', '2026-11-30 03:02:49.719') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (42, 14, 3, '2026-11-30 03:02:49.759', '2026-11-30 03:02:49.759') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (43, 15, 1, '2026-11-30 03:02:49.798', '2026-11-30 03:02:49.798') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (44, 15, 3, '2026-11-30 03:02:49.798', '2026-11-30 03:02:49.798') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (45, 15, 5, '2026-11-30 03:02:49.798', '2026-11-30 03:02:49.798') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (46, 15, 4, '2026-11-30 03:02:49.798', '2026-11-30 03:02:49.798') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (47, 15, 2, '2026-11-30 03:02:49.798', '2026-11-30 03:02:49.798') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (48, 16, 1, '2026-11-30 03:02:49.835', '2026-11-30 03:02:49.835') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (49, 17, 1, '2026-11-30 03:02:49.874', '2026-11-30 03:02:49.874') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (50, 18, 3, '2026-11-30 03:02:49.913', '2026-11-30 03:02:49.913') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (51, 18, 5, '2026-11-30 03:02:49.913', '2026-11-30 03:02:49.913') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (52, 19, 2, '2026-11-30 03:02:49.952', '2026-11-30 03:02:49.952') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (53, 20, 4, '2026-11-30 03:02:49.989', '2026-11-30 03:02:49.989') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (54, 21, 3, '2026-11-30 03:02:50.027', '2026-11-30 03:02:50.027') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (55, 21, 5, '2026-11-30 03:02:50.027', '2026-11-30 03:02:50.027') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (56, 21, 4, '2026-11-30 03:02:50.027', '2026-11-30 03:02:50.027') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (57, 21, 1, '2026-11-30 03:02:50.027', '2026-11-30 03:02:50.027') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (58, 22, 4, '2026-11-30 03:02:50.066', '2026-11-30 03:02:50.066') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (59, 22, 3, '2026-11-30 03:02:50.066', '2026-11-30 03:02:50.066') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (60, 23, 2, '2026-11-30 03:02:50.105', '2026-11-30 03:02:50.105') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (61, 23, 5, '2026-11-30 03:02:50.105', '2026-11-30 03:02:50.105') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (62, 23, 1, '2026-11-30 03:02:50.105', '2026-11-30 03:02:50.105') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (63, 24, 2, '2026-11-30 03:02:50.145', '2026-11-30 03:02:50.145') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (64, 24, 5, '2026-11-30 03:02:50.145', '2026-11-30 03:02:50.145') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (65, 25, 1, '2026-11-30 03:02:50.184', '2026-11-30 03:02:50.184') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (66, 25, 2, '2026-11-30 03:02:50.184', '2026-11-30 03:02:50.184') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (67, 26, 3, '2026-11-30 03:02:50.223', '2026-11-30 03:02:50.223') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (68, 26, 4, '2026-11-30 03:02:50.223', '2026-11-30 03:02:50.223') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (69, 26, 1, '2026-11-30 03:02:50.223', '2026-11-30 03:02:50.223') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (70, 26, 5, '2026-11-30 03:02:50.223', '2026-11-30 03:02:50.223') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (71, 26, 2, '2026-11-30 03:02:50.223', '2026-11-30 03:02:50.223') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (72, 27, 3, '2026-11-30 03:02:50.264', '2026-11-30 03:02:50.264') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (73, 27, 4, '2026-11-30 03:02:50.264', '2026-11-30 03:02:50.264') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (74, 27, 5, '2026-11-30 03:02:50.264', '2026-11-30 03:02:50.264') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (75, 27, 1, '2026-11-30 03:02:50.264', '2026-11-30 03:02:50.264') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (76, 27, 2, '2026-11-30 03:02:50.264', '2026-11-30 03:02:50.264') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (77, 28, 4, '2026-11-30 03:02:50.302', '2026-11-30 03:02:50.302') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (78, 28, 3, '2026-11-30 03:02:50.302', '2026-11-30 03:02:50.302') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (79, 28, 1, '2026-11-30 03:02:50.302', '2026-11-30 03:02:50.302') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (80, 29, 3, '2026-11-30 03:02:50.339', '2026-11-30 03:02:50.339') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (81, 30, 4, '2026-11-30 03:02:50.378', '2026-11-30 03:02:50.378') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (82, 30, 2, '2026-11-30 03:02:50.378', '2026-11-30 03:02:50.378') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (83, 30, 1, '2026-11-30 03:02:50.378', '2026-11-30 03:02:50.378') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (84, 30, 5, '2026-11-30 03:02:50.378', '2026-11-30 03:02:50.378') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (85, 31, 1, '2026-11-30 03:02:50.417', '2026-11-30 03:02:50.417') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (86, 32, 1, '2026-11-30 03:02:50.455', '2026-11-30 03:02:50.455') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (87, 32, 5, '2026-11-30 03:02:50.455', '2026-11-30 03:02:50.455') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (88, 33, 3, '2026-11-30 03:02:50.493', '2026-11-30 03:02:50.493') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (89, 33, 5, '2026-11-30 03:02:50.493', '2026-11-30 03:02:50.493') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (90, 33, 2, '2026-11-30 03:02:50.493', '2026-11-30 03:02:50.493') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (91, 33, 4, '2026-11-30 03:02:50.493', '2026-11-30 03:02:50.493') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (92, 34, 4, '2026-11-30 03:02:50.531', '2026-11-30 03:02:50.531') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (93, 34, 3, '2026-11-30 03:02:50.531', '2026-11-30 03:02:50.531') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (94, 35, 4, '2026-11-30 03:02:50.57', '2026-11-30 03:02:50.57') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (95, 35, 3, '2026-11-30 03:02:50.57', '2026-11-30 03:02:50.57') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (96, 36, 5, '2026-11-30 03:02:50.609', '2026-11-30 03:02:50.609') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (97, 36, 3, '2026-11-30 03:02:50.609', '2026-11-30 03:02:50.609') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (98, 36, 4, '2026-11-30 03:02:50.609', '2026-11-30 03:02:50.609') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (99, 36, 2, '2026-11-30 03:02:50.609', '2026-11-30 03:02:50.609') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (100, 36, 1, '2026-11-30 03:02:50.609', '2026-11-30 03:02:50.609') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (101, 37, 4, '2026-11-30 03:02:50.649', '2026-11-30 03:02:50.649') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (102, 37, 3, '2026-11-30 03:02:50.649', '2026-11-30 03:02:50.649') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (103, 37, 2, '2026-11-30 03:02:50.649', '2026-11-30 03:02:50.649') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (104, 37, 5, '2026-11-30 03:02:50.649', '2026-11-30 03:02:50.649') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (105, 37, 1, '2026-11-30 03:02:50.649', '2026-11-30 03:02:50.649') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (106, 38, 4, '2026-11-30 03:02:50.687', '2026-11-30 03:02:50.687') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (107, 38, 1, '2026-11-30 03:02:50.687', '2026-11-30 03:02:50.687') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (108, 39, 2, '2026-11-30 03:02:50.724', '2026-11-30 03:02:50.724') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (109, 39, 4, '2026-11-30 03:02:50.724', '2026-11-30 03:02:50.724') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (110, 40, 3, '2026-11-30 03:02:50.761', '2026-11-30 03:02:50.761') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (111, 40, 5, '2026-11-30 03:02:50.761', '2026-11-30 03:02:50.761') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (112, 40, 2, '2026-11-30 03:02:50.761', '2026-11-30 03:02:50.761') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (113, 40, 4, '2026-11-30 03:02:50.761', '2026-11-30 03:02:50.761') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (114, 40, 1, '2026-11-30 03:02:50.761', '2026-11-30 03:02:50.761') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (115, 41, 1, '2026-11-30 03:02:50.802', '2026-11-30 03:02:50.802') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (116, 41, 4, '2026-11-30 03:02:50.802', '2026-11-30 03:02:50.802') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (117, 41, 2, '2026-11-30 03:02:50.802', '2026-11-30 03:02:50.802') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (118, 42, 3, '2026-11-30 03:02:50.841', '2026-11-30 03:02:50.841') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (119, 42, 2, '2026-11-30 03:02:50.841', '2026-11-30 03:02:50.841') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (120, 42, 4, '2026-11-30 03:02:50.841', '2026-11-30 03:02:50.841') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (121, 43, 5, '2026-11-30 03:02:50.882', '2026-11-30 03:02:50.882') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (122, 43, 4, '2026-11-30 03:02:50.882', '2026-11-30 03:02:50.882') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (123, 43, 3, '2026-11-30 03:02:50.882', '2026-11-30 03:02:50.882') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (124, 44, 2, '2026-11-30 03:02:50.923', '2026-11-30 03:02:50.923') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (125, 44, 1, '2026-11-30 03:02:50.923', '2026-11-30 03:02:50.923') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (126, 44, 5, '2026-11-30 03:02:50.923', '2026-11-30 03:02:50.923') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (127, 45, 4, '2026-11-30 03:02:50.965', '2026-11-30 03:02:50.965') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (128, 45, 1, '2026-11-30 03:02:50.965', '2026-11-30 03:02:50.965') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (129, 45, 3, '2026-11-30 03:02:50.965', '2026-11-30 03:02:50.965') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (130, 45, 2, '2026-11-30 03:02:50.965', '2026-11-30 03:02:50.965') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (131, 45, 5, '2026-11-30 03:02:50.965', '2026-11-30 03:02:50.965') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (132, 46, 3, '2026-11-30 03:02:51.006', '2026-11-30 03:02:51.006') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (133, 47, 3, '2026-11-30 03:02:51.048', '2026-11-30 03:02:51.048') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (134, 47, 4, '2026-11-30 03:02:51.048', '2026-11-30 03:02:51.048') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (135, 47, 1, '2026-11-30 03:02:51.048', '2026-11-30 03:02:51.048') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (136, 48, 3, '2026-11-30 03:02:51.086', '2026-11-30 03:02:51.086') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (137, 48, 5, '2026-11-30 03:02:51.086', '2026-11-30 03:02:51.086') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (138, 48, 1, '2026-11-30 03:02:51.086', '2026-11-30 03:02:51.086') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (139, 49, 1, '2026-11-30 03:02:51.124', '2026-11-30 03:02:51.124') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (140, 49, 3, '2026-11-30 03:02:51.124', '2026-11-30 03:02:51.124') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (141, 50, 1, '2026-11-30 03:02:51.16', '2026-11-30 03:02:51.16') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (142, 50, 4, '2026-11-30 03:02:51.16', '2026-11-30 03:02:51.16') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (143, 50, 5, '2026-11-30 03:02:51.16', '2026-11-30 03:02:51.16') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (144, 50, 2, '2026-11-30 03:02:51.16', '2026-11-30 03:02:51.16') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (145, 51, 2, '2026-11-30 06:32:52.498', '2026-11-30 06:32:52.498') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (148, 56, 5, '2026-12-01 02:49:49.536', '2026-12-01 02:49:49.536') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (149, 56, 4, '2026-12-01 02:49:49.536', '2026-12-01 02:49:49.536') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (151, 57, 1, '2026-12-01 22:26:28.029', '2026-12-01 22:26:28.029') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (152, 54, 1, '2026-12-01 22:26:52.269', '2026-12-01 22:26:52.269') ON CONFLICT DO NOTHING;
INSERT INTO public.post_tags VALUES (153, 54, 4, '2026-12-01 22:26:52.269', '2026-12-01 22:26:52.269') ON CONFLICT DO NOTHING;


--
-- Name: categories_id_seq; Type: SEQUENCE SET; Schema: public; Owner: blog_user
--

SELECT pg_catalog.setval('public.categories_id_seq', 10, true);


--
-- Name: media_id_seq; Type: SEQUENCE SET; Schema: public; Owner: blog_user
--

SELECT pg_catalog.setval('public.media_id_seq', 3, true);


--
-- Name: post_categories_id_seq; Type: SEQUENCE SET; Schema: public; Owner: blog_user
--

SELECT pg_catalog.setval('public.post_categories_id_seq', 111, true);


--
-- Name: post_tags_id_seq; Type: SEQUENCE SET; Schema: public; Owner: blog_user
--

SELECT pg_catalog.setval('public.post_tags_id_seq', 153, true);


--
-- Name: posts_id_seq; Type: SEQUENCE SET; Schema: public; Owner: blog_user
--

SELECT pg_catalog.setval('public.posts_id_seq', 61, true);


--
-- Name: tags_id_seq; Type: SEQUENCE SET; Schema: public; Owner: blog_user
--

SELECT pg_catalog.setval('public.tags_id_seq', 5, true);


--
-- Name: users_id_seq; Type: SEQUENCE SET; Schema: public; Owner: blog_user
--

SELECT pg_catalog.setval('public.users_id_seq', 9, true);


--
-- PostgreSQL database dump complete
--

\unrestrict oSqlLzasjg5m4AaFXUwfjrcyr2RDV4AaFIiETybQOA42q4Qttb9fWvB9rw0mGaN

