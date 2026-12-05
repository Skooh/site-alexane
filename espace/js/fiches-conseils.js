// Fiches conseils (naturopathie et compléments) par trouble, pour l'espace de gestion d'Alexane.
// Repères de travail, pas des prescriptions : doses selon le fabricant, et avis vétérinaire
// si l'animal a un traitement en cours, une maladie chronique, est jeune, âgé ou en gestation.
//
// Pour ajouter un produit : copier une ligne { nom: ..., interet: ..., especes: ..., precautions: ... }
// dans la bonne fiche. Espèces : 'chien', 'chat', 'cheval', 'bovin', 'nac'.
// Un complément réservé à certains animaux : ajouter especes: 'cheval' (ou 'chien, chat'…).
// Sans especes = chien, chat et cheval. Pour la vache, il faut toujours écrire « bovin ».
window.FICHES_CONSEILS = {
  // Règles qui valent pour toutes les fiches, rappelées en bas de chacune.
  regles: [
    "Chat : jamais d'huiles essentielles par voie orale, ni de plantes riches en dérivés salicylés (saule, reine des prés), ni d'ail. Son foie les élimine mal.",
    "Ail, oignon, poireau, échalote : toxiques pour le chien et le chat (anémie), même cuits ou en poudre, même dans des « vermifuges naturels ».",
    "Cheval de compétition : plusieurs plantes (harpagophytum, valériane, saule, reine des prés…) peuvent rendre un contrôle antidopage positif. Respecter le délai d'arrêt indiqué par le fabricant avant une épreuve.",
    "Un animal sous traitement (anti-inflammatoires, anticoagulants, sédatifs, cortisone…) : vérifier les interactions avec le vétérinaire avant d'ajouter une plante.",
    "Gestation, lactation, très jeune animal : la plupart des plantes n'ont pas été évaluées. Avis vétérinaire avant.",
    "Produits ESC Laboratoire : formulés pour le cheval. Ne pas les donner à un chien ou un chat sans avis vétérinaire. Compositions et doses relevées chez les revendeurs : toujours vérifier l'étiquette.",
    "Vache (animal de rente) : uniquement des produits autorisés pour les animaux qui donnent du lait ou de la viande. Respecter les délais d'attente (lait, viande) et noter tout ce qui est donné dans le registre d'élevage. Huiles essentielles : seulement sur avis vétérinaire.",
    "Toujours commencer par une dose faible, une seule nouveauté à la fois, et observer 1 à 2 semaines."
  ],

  troubles: [
    /* ======================= LOCOMOTEUR ======================= */
    {
      id: 'arthrose',
      nom: 'Arthrose',
      type: 'locomoteur',
      icone: '🦴',
      resume: "Usure du cartilage, raideurs au lever, boiteries à froid. On vise le confort articulaire, le soutien du cartilage et l'inflammation.",
      plantes: [
        { nom: 'Harpagophytum (griffe du diable)', interet: "Plante de référence de l'inflammation articulaire et de la douleur chronique.", especes: 'chien, cheval (chat seulement sur avis vétérinaire)', precautions: "Pas en même temps qu'un anti-inflammatoire (AINS) sans accord vétérinaire. Déconseillé en cas d'ulcère gastrique ou de calculs biliaires. Positif au contrôle antidopage." },
        { nom: 'Curcuma', interet: 'Anti-inflammatoire et antioxydant. Souvent associé à l\'harpagophytum.', especes: 'chien, chat, cheval', precautions: "Mieux absorbé avec un peu de poivre noir et un corps gras. Prudence si anticoagulants ou calculs biliaires." },
        { nom: 'Cassis (feuilles)', interet: "Anti-inflammatoire doux (« effet cortisone-like »), bien toléré au long cours.", especes: 'chien, chat, cheval', precautions: 'Bien toléré. Utiliser des extraits de feuilles, pas le fruit.' },
        { nom: 'Reine des prés', interet: 'Anti-inflammatoire et antalgique (dérivés salicylés naturels).', especes: 'chien, cheval', precautions: "INTERDITE chez le chat (salicylés). Pas avec un AINS. Positive au contrôle antidopage." },
        { nom: 'Ortie', interet: 'Reminéralisante, aide à éliminer les déchets inflammatoires.', especes: 'chien, chat, cheval, bovin', precautions: 'Plante séchée uniquement (fraîche, elle pique).' },
        { nom: 'Bambou (silice) / prêle', interet: 'Silice pour le tissu conjonctif et le cartilage.', especes: 'chien, chat, cheval', precautions: "Prêle sauvage dans le fourrage : toxique pour les chevaux. Préférer le bambou ou un produit formulé." },
        { nom: 'Boswellia (encens)', interet: 'Résine anti-inflammatoire, souvent associée au curcuma dans les formules articulaires.', especes: 'chien, cheval', precautions: 'Peu de recul chez le chat.' },
        { nom: 'Lithothamne (algue calcaire)', interet: "Calcium et magnésium d'origine marine, base minérale de nombreuses formules.", especes: 'chien, cheval, bovin', precautions: "Attention au cumul de calcium si la ration en apporte déjà." }
      ],
      complements: [
        { nom: 'Joint Max Plus', interet: 'Complément articulaire pour l\'arthrose des carnivores (chien, chat).', note: 'Produit utilisé par Alexane. Vérifier la composition et la dose sur l\'étiquette.' },
        { nom: 'Glucosamine + chondroïtine', interet: 'Constituants du cartilage, base de la plupart des compléments articulaires.', note: 'Effet progressif : compter 4 à 8 semaines.' },
        { nom: 'MSM (méthylsulfonylméthane)', interet: 'Soufre organique, souvent associé à la glucosamine.', note: '' },
        { nom: 'Moule verte (Perna canaliculus)', interet: 'Riche en oméga-3 et glycosaminoglycanes.', note: 'À éviter si allergie aux fruits de mer.' },
        { nom: 'Oméga-3 (huile de poisson, EPA/DHA)', interet: 'Anti-inflammatoires, parmi les mieux documentés chez le chien.', note: 'Huile de qualité, conservée au frais.' },
        { nom: 'Collagène non dénaturé (type II)', interet: 'Soutien du cartilage à petite dose.', note: '' },
        { nom: 'ESC Laboratoire – Chondro+ (cheval)', interet: 'Glucosamine, chondroïtine et MSM, avec boswellia, ortie, curcuma, lithothamne et vitamine C.', note: "Fabricant : 25 g/j pendant 7 à 10 jours puis 12,5 g/j au moins 6 semaines (cheval de 550 kg)." },
        { nom: 'ESC Laboratoire – Arthropulse (cheval de sport)', interet: 'Granulés au curcuma, boswellia, ortie, algue et oméga-3 (lin).', note: 'Pour le cheval qui travaille.' },
        { nom: 'ESC Laboratoire – Harpago Protect (liquide)', interet: "Harpagophytum en teinture mère, avec jus d'aloe vera pour protéger l'estomac.", note: 'Seringue buccale. Mêmes précautions que l\'harpagophytum (antidopage).' },
        { nom: 'ESC Laboratoire – Arthromix / Harpagophytum en plante', interet: "Mélange de plantes articulaires, ou harpagophytum seul.", note: '' }
      ],
      vigilance: ["Boiterie brutale, articulation chaude et gonflée, refus d'appui : vétérinaire d'abord.", 'Surpoids : la perte de poids est le premier « complément » de l\'arthrose.']
    },
    {
      id: 'tendons',
      nom: 'Tendons, ligaments et entorses',
      type: 'locomoteur',
      icone: '🦵',
      resume: 'Tendinites, desmites, entorses. Phase aiguë : froid et repos. Ensuite on soutient la cicatrisation et la qualité du tissu.',
      plantes: [
        { nom: 'Argile verte (cataplasme)', interet: 'Usage externe : décongestionne et rafraîchit la zone.', especes: 'tous', precautions: "Cataplasme épais, à humidifier, retiré avant qu'il ne sèche complètement. Pas sur une plaie ouverte." },
        { nom: 'Arnica (usage externe ou homéopathie)', interet: 'Coups, hématomes, contusions.', especes: 'chien, cheval, bovin', precautions: 'Usage externe uniquement, jamais sur une plaie. Ne pas laisser lécher (toxique par voie orale).' },
        { nom: 'Consoude (usage externe)', interet: '« Réparatrice » des tissus, en pommade ou cataplasme.', especes: 'cheval, chien', precautions: 'Jamais par voie orale (toxique pour le foie). Pas sur une plaie ouverte.' },
        { nom: 'Bambou (silice) / prêle', interet: 'Silice pour la qualité du collagène et du tendon.', especes: 'chien, cheval', precautions: 'Pas de prêle sauvage en fourrage pour le cheval.' },
        { nom: 'Harpagophytum / curcuma', interet: 'Inflammation chronique du tendon.', especes: 'chien, cheval', precautions: 'Voir la fiche Arthrose (AINS, antidopage, ulcères).' },
        { nom: 'Centella asiatica', interet: 'Cicatrisation et qualité du collagène des tendons et ligaments.', especes: 'cheval, chien', precautions: 'Cures de quelques semaines.' },
        { nom: 'Plantes drainantes : mélilot, marron d\'Inde, ginkgo, gaillet gratteron', interet: 'Circulation veineuse et lymphatique : jambes engorgées, « molettes », œdème après effort ou au box.', especes: 'cheval', precautions: "Uniquement en produit formulé (le marron d'Inde brut est toxique). Mélilot : pas avec un anticoagulant. Pas pour la jument gestante ou allaitante ni le poulain." }
      ],
      complements: [
        { nom: 'Collagène hydrolysé', interet: 'Acides aminés du tendon et du ligament.', note: '' },
        { nom: 'Vitamine C, cuivre, zinc', interet: 'Indispensables à la fabrication du collagène.', note: 'Le cheval fabrique sa vitamine C ; utile surtout en période de stress ou de convalescence.' },
        { nom: 'MSM', interet: 'Soufre organique pour les tissus conjonctifs.', note: '' },
        { nom: 'ESC Laboratoire – Collagène marin pur', interet: 'Soutien des tendons.', note: '' },
        { nom: 'ESC Laboratoire – Centella asiatica', interet: 'Tendons et ligaments, en plante seule.', note: '' },
        { nom: 'ESC Laboratoire – Lymphanmix', interet: "8 plantes drainantes (artichaut, pissenlit, chrysantellum, aubépine, gaillet, ginkgo, marron d'Inde, mélilot) contre l'engorgement des membres.", note: 'Fabricant : déconseillé à la jument gestante ou allaitante et au poulain.' }
      ],
      vigilance: ['Tendon chaud, gonflé, douloureux à la palpation : échographie vétérinaire avant toute reprise.', 'Rééducation progressive, au pas, sur sol régulier.']
    },
    {
      id: 'muscles',
      nom: 'Muscles, dos et récupération',
      type: 'locomoteur',
      icone: '💪',
      resume: "Contractures, courbatures après l'effort, dos tendu, animal sportif ou en reprise.",
      plantes: [
        { nom: 'Argile verte (externe)', interet: 'Sur les masses musculaires tendues ou la zone de la fesse.', especes: 'tous', precautions: 'Comme pour les tendons.' },
        { nom: 'Harpagophytum', interet: 'Douleurs musculaires et dorsales.', especes: 'chien, cheval', precautions: 'Voir la fiche Arthrose.' },
        { nom: 'Curcuma + gingembre', interet: 'Anti-inflammatoires, récupération après effort.', especes: 'chien, chat, cheval', precautions: 'Prudence si anticoagulants. Gingembre : prudence en gestation.' },
        { nom: 'Pierre à sel / électrolytes', interet: "Compense les pertes de la transpiration, limite les crampes.", especes: 'cheval, bovin', precautions: 'Toujours avec de l\'eau à volonté.' }
      ],
      complements: [
        { nom: 'Magnésium', interet: 'Détente musculaire, animaux nerveux et contractés.', note: '' },
        { especes: 'chien, chat, cheval, bovin', nom: 'Vitamine E + sélénium', interet: "Protègent le muscle de l'effort (antioxydants).", note: 'Sélénium : ne pas cumuler plusieurs produits qui en contiennent (toxique à forte dose).' },
        { nom: 'Spiruline', interet: 'Protéines et micronutriments, récupération et reprise.', note: '' },
        { especes: 'cheval', nom: 'Sel d\'Epsom (sulfate de magnésium) / chlorure de magnésium', interet: 'Décontraction et récupération musculaire.', note: 'ESC Laboratoire en propose en plante seule / minéral seul. Le sel d\'Epsom est laxatif à forte dose.' },
        { nom: 'ESC Laboratoire – Récupération & fatigue (liquide)', interet: 'Après un effort intense ou une compétition.', note: '' },
        { nom: 'ESC Laboratoire – Zenpulse', interet: 'Décontraction et concentration du cheval de sport (liquide).', note: 'Voir aussi la fiche Stress.' },
        { nom: 'ESC Laboratoire – Hippotrolyte (électrolytes)', interet: 'Réhydratation après transpiration.', note: 'Eau à volonté.' }
      ],
      vigilance: ['Cheval raide, qui transpire et refuse d\'avancer après l\'effort (myosite, « coup de sang ») : arrêt immédiat et vétérinaire.', 'Échauffement long au pas et étirements après la séance.']
    },

    {
      id: 'sabots',
      especes: ['cheval'],
      nom: 'Sabots : repousse et solidité',
      type: 'locomoteur',
      icone: '🐴',
      resume: "Corne sèche, cassante ou qui s'effrite, fers qui ne tiennent pas, seimes, pousse lente. Un sabot pousse d'environ 1 cm par mois : il faut 9 à 12 mois pour qu'il se renouvelle en entier, donc les cures sont longues.",
      plantes: [
        { nom: 'Ortie', interet: 'Riche en minéraux et en silice : reminéralise et soutient la kératine.', especes: 'cheval', precautions: 'Plante séchée.' },
        { nom: 'Bambou (silice)', interet: 'Silice pour la solidité de la corne.', especes: 'cheval', precautions: 'Préférer le bambou ou un produit formulé à la prêle sauvage, toxique dans le fourrage.' },
        { nom: 'Spiruline', interet: 'Protéines et acides aminés soufrés, vitamines B : matière première de la corne.', especes: 'cheval', precautions: '' },
        { nom: 'Fenugrec', interet: "Reprise d'état, appétit : utile si le cheval maigre a aussi de mauvais pieds.", especes: 'cheval', precautions: 'Pas chez la jument gestante.' },
        { nom: 'Huile de laurier (onguent, usage externe)', interet: "Massée sur le bourrelet (la couronne), elle stimule la circulation et la pousse de la corne.", especes: 'cheval', precautions: "Usage externe. Sur le bourrelet seulement, peau saine. Peut irriter : tester d'abord sur une petite zone." },
        { nom: 'Huile de ricin / goudron de Norvège (usage externe)', interet: 'Ricin : nourrit une corne sèche. Goudron de Norvège : assainit la fourchette et la sole (humidité, échauffement).', especes: 'cheval', precautions: "Usage externe. Ne pas graisser un pied déjà trop mou ou un pied qui vit dans la boue." }
      ],
      complements: [
        { nom: 'Biotine (D-biotine)', interet: "Le complément sabot le mieux étudié : améliore la qualité et la dureté de la corne.", note: "Repère : 15 à 20 mg par jour pour un cheval de 500 kg, au moins 6 à 9 mois (effet visible quand la nouvelle corne arrive en bas du pied)." },
        { nom: 'Méthionine (et lysine)', interet: 'Acides aminés soufrés qui forment la kératine de la corne.', note: 'Souvent associés à la biotine dans les formules.' },
        { nom: 'Zinc et cuivre', interet: 'Indispensables à la kératinisation : une carence donne une corne fragile.', note: 'Vérifier ce qu\'apporte déjà le CMV ou les granulés, ne pas cumuler.' },
        { nom: 'Calcium / phosphore équilibrés', interet: "Un déséquilibre (ration riche en son ou en céréales, pauvre en foin) fragilise la corne.", note: 'Un CMV adapté au foin est souvent la première chose à corriger.' },
        { nom: 'MSM', interet: 'Soufre organique pour la kératine.', note: '' },
        { nom: 'Oméga-3 (huile de lin)', interet: "Souplesse et qualité de la corne et de la peau du bourrelet.", note: '' },
        { nom: 'ESC Laboratoire – Hippobiotine', interet: 'Biotine, vitamines, minéraux et oligo-éléments pour la corne (liquide, dans l\'eau de boisson).', note: 'Fabricant : 15 ml/j pour un cheval de 550 kg. Cure de plusieurs mois.' },
        { nom: 'ESC Laboratoire – Hyper Sport Biotine 3000', interet: 'Biotine pour le cheval de sport.', note: 'Lire la dose sur l\'étiquette.' },
        { nom: 'ESC Laboratoire – Equicomplément (CMV)', interet: 'Minéraux et vitamines pour équilibrer une ration au foin seul.', note: 'Ne pas cumuler avec un autre CMV.' },
        { nom: 'ESC Laboratoire – Huile de ricin « Sabots & peau »', interet: 'Soin externe de la corne sèche.', note: 'Usage externe.' }
      ],
      vigilance: [
        "Chaleur dans le pied, pouls digité marqué, cheval qui se campe ou refuse d'avancer sur sol dur : suspicion de FOURBURE, urgence vétérinaire.",
        'Boiterie soudaine avec un pied chaud : abcès possible, maréchal ou vétérinaire.',
        "Fourchette noire et malodorante (pourriture) : nettoyage quotidien, sol sec, et avis du maréchal.",
        "Le parage régulier (toutes les 6 à 8 semaines) et un sol sain comptent autant que les compléments.",
        "Cheval en surpoids ou à risque de fourbure : pas d'ajout de sucres (mélasse, céréales) dans la ration."
      ]
    },

    /* ======================= VISCÉRAL ======================= */
    {
      id: 'intestins',
      nom: 'Troubles intestinaux',
      type: 'visceral',
      icone: '🌿',
      resume: 'Diarrhée passagère, constipation, ballonnements, flore intestinale déséquilibrée (après antibiotiques, changement d\'alimentation, stress).',
      plantes: [
        { nom: 'Curcuma', interet: 'Anti-inflammatoire digestif.', especes: 'chien, chat, cheval', precautions: 'Prudence si anticoagulants ou calculs biliaires.' },
        { nom: 'Gingembre', interet: 'Nausées, digestion lente, ballonnements.', especes: 'chien, cheval', precautions: 'Petites doses. Prudence en gestation ou avec des anticoagulants.' },
        { nom: 'Ortie', interet: 'Reminéralisante, soutient la digestion et le transit.', especes: 'chien, chat, cheval, bovin', precautions: 'Séchée.' },
        { nom: 'Fenouil', interet: 'Ballonnements, gaz, spasmes digestifs.', especes: 'chien, chat, cheval', precautions: 'Petites doses chez le chat.' },
        { nom: 'Camomille matricaire', interet: 'Spasmes digestifs, apaisante (utile quand le stress touche le ventre).', especes: 'chien, chat, cheval', precautions: 'En tisane ou plante séchée. Allergie possible aux Astéracées.' },
        { nom: 'Chicorée (racine) et fenugrec', interet: "Chicorée : prébiotique (inuline) qui nourrit la flore. Fenugrec : appétit, digestion, reprise d'état.", especes: 'cheval, chien, bovin', precautions: 'Fenugrec : pas chez la jument gestante.' },
        { nom: 'Guimauve (racine)', interet: 'Mucilages adoucissants pour un intestin irrité.', especes: 'chien, chat, cheval', precautions: 'À distance des médicaments.' },
        { nom: 'Argile verte (voie orale) / psyllium', interet: "Argile : pansement digestif (diarrhée). Psyllium : régule le transit, utile aussi contre l'ingestion de sable chez le cheval.", especes: 'chien, chat, cheval, bovin', precautions: "Argile à distance des médicaments (elle les fixe). Psyllium avec beaucoup d'eau." }
      ],
      complements: [
        { especes: 'chien, chat, cheval, bovin', nom: 'Probiotiques (ferments lactiques, levures vivantes)', interet: 'Rééquilibrent la flore, notamment après antibiotiques.', note: 'Choisir une formule propre à l\'espèce.' },
        { nom: 'Prébiotiques (FOS, MOS, pulpe de betterave)', interet: 'Nourrissent la bonne flore.', note: '' },
        { especes: 'cheval, chien, bovin', nom: 'Levure active (levure vivante, Saccharomyces cerevisiae)', interet: "Probiotique : aide le gros intestin du cheval à digérer les fibres, stabilise la flore (changement de ration, céréales, stress, après antibiotiques).", note: "À ne pas confondre avec la levure de bière, qui est inactivée (pas probiotique). Vérifier la souche et le nombre d'UFC sur l'étiquette." },
        { nom: 'ESC Laboratoire – Levure active', interet: 'Levure vivante Saccharomyces cerevisiae CNCM I-4407 pour la digestion des fibres.', note: 'Fabricant : environ 25 g/j dans la ration du soir (cheval de 500 kg).' },
        { nom: 'ESC Laboratoire – Florepulse', interet: 'Probiotiques (levures), prébiotiques (chicorée) et plantes (fenugrec, guimauve, lin) pour la flore du cheval de sport.', note: '' },
        { nom: 'ESC Laboratoire – Gastromix', interet: 'Argile, camomille, chicorée, fenugrec : transit régulier, ballonnements, petits inconforts digestifs.', note: '' },
        { nom: 'Levure de bière', interet: 'Vitamines B, soutien de la flore et du pelage.', note: '' }
      ],
      vigilance: ["Cheval : toute colique (se roule, regarde ses flancs, ne mange plus) est une URGENCE vétérinaire, pas un trouble à traiter par les plantes.", 'Diarrhée avec sang, vomissements répétés, animal abattu ou qui ne boit plus : vétérinaire le jour même.', 'Vache : flanc gauche gonflé (météorisation), vache qui ne rumine plus, veau qui a la diarrhée et ne tète plus : vétérinaire rapidement.', 'Changements d\'alimentation toujours progressifs (1 à 2 semaines).']
    },
    {
      id: 'estomac',
      nom: 'Estomac sensible et ulcères',
      type: 'visceral',
      icone: '🫄',
      resume: "Cheval qui grince, mange lentement, maigrit, est irritable au sanglage ; chien qui régurgite, mange de l'herbe, vomit de la bile le matin.",
      plantes: [
        { nom: 'Guimauve (racine)', interet: 'Mucilages : tapisse et protège la muqueuse.', especes: 'chien, chat, cheval', precautions: 'À distance des médicaments (ralentit leur absorption).' },
        { nom: 'Aloe vera (gel)', interet: "Protecteur de la muqueuse. Testé chez le cheval : aide, mais moins efficace que l'oméprazole.", especes: 'chien, cheval', precautions: "Gel interne uniquement, sans aloïne (le latex est laxatif)." },
        { nom: 'Réglisse', interet: 'Protège et cicatrise la muqueuse gastrique.', especes: 'chien, cheval', precautions: 'Cures courtes. Déconseillée chez l\'animal cardiaque, hypertendu ou insuffisant rénal.' },
        { nom: 'Camomille matricaire', interet: 'Apaise l\'estomac et le stress qui l\'entretient.', especes: 'chien, chat, cheval', precautions: '' },
        { nom: 'Pectine de pomme / mucilages', interet: 'Gel protecteur dans l\'estomac.', especes: 'cheval, chien', precautions: '' },
        { nom: 'Mélisse', interet: "Estomac sensible et acidité quand le stress est en cause.", especes: 'chien, chat, cheval', precautions: '' }
      ],
      complements: [
        { especes: 'cheval, chien', nom: 'Pansements gastriques (pectine, lécithine, carbonate de calcium)', interet: 'Tamponnent l\'acidité.', note: 'Donnés avant le travail chez le cheval.' },
        { nom: 'Glutamine', interet: 'Carburant des cellules de la muqueuse digestive.', note: '' },
        { nom: 'ESC Laboratoire – Gastro Protect', interet: "Extraits de plantes, pectine et prébiotiques pour l'estomac du cheval sensible.", note: '' },
        { nom: 'ESC Laboratoire – Mélisse / Guimauve en plante seule', interet: '« Estomac sensible & acidité » (mélisse), « Respiration et estomac sensible » (guimauve).', note: '' }
      ],
      vigilance: ['Ulcères du cheval : diagnostic par gastroscopie chez le vétérinaire. Les plantes accompagnent, elles ne remplacent pas le traitement.', 'Cheval : foin à volonté et peu de céréales, c\'est la base de la prévention.', "Harpagophytum, reine des prés et AINS sont à éviter sur un estomac fragile."]
    },
    {
      id: 'foie',
      nom: 'Foie et drainage',
      type: 'visceral',
      icone: '🍃',
      resume: 'Après un traitement lourd (vermifuges, antibiotiques, anesthésie), changement de saison, pelage terne, digestion des graisses difficile.',
      plantes: [
        { nom: 'Chardon-marie', interet: 'Protège et aide à régénérer le foie.', especes: 'chien, chat, cheval, bovin', precautions: 'Très bien toléré.' },
        { nom: 'Desmodium', interet: 'Protecteur hépatique.', especes: 'chien, chat, cheval', precautions: '' },
        { nom: 'Artichaut (feuilles)', interet: 'Stimule la production de bile, digestion des graisses.', especes: 'chien, cheval, bovin', precautions: 'Pas en cas de calculs ou d\'obstruction des voies biliaires.' },
        { nom: 'Radis noir', interet: 'Drainage hépatobiliaire.', especes: 'chien, cheval, bovin', precautions: 'Mêmes précautions que l\'artichaut. Cure courte.' },
        { nom: 'Pissenlit', interet: 'Draine foie et reins.', especes: 'chien, chat, cheval, bovin', precautions: 'Diurétique : eau à volonté.' },
        { nom: 'Chrysantellum americanum', interet: 'Protecteur hépatique et circulatoire, présent dans les mélanges détox.', especes: 'cheval', precautions: '' },
        { nom: 'Romarin (macérat de bourgeon)', interet: 'Protection du foie, détox.', especes: 'chien, cheval', precautions: 'Le macérat contient de l\'alcool : petites doses, pas chez le chat.' }
      ],
      complements: [
        { nom: 'Cures de drainage (printemps, automne)', interet: '2 à 3 semaines au changement de saison.', note: '' },
        { nom: 'ESC Laboratoire – Detoxmix', interet: 'Artichaut, pissenlit, chardon-marie, chicorée, chrysantellum, gaillet gratteron, ortie, verge d\'or.', note: 'Existe aussi en liquide (Detoxpulse).' },
        { nom: 'ESC Laboratoire – Chardon-marie, Desmodium (« foie et respiration »)', interet: 'Plantes seules pour le foie.', note: '' },
        { nom: 'ESC Laboratoire – Glucomix', interet: 'Algue, chardon-marie, cynorrhodon, fenugrec, pissenlit, bardane, feuille de myrtille, spiruline : cheval en surpoids ou à métabolisme difficile.', note: 'Cheval à risque de fourbure ou syndrome métabolique : suivi vétérinaire.' }
      ],
      vigilance: ['Animal jaune (muqueuses, yeux), abattu, qui ne mange plus : vétérinaire, pas de drainage « à l\'aveugle ».']
    },
    {
      id: 'urinaire',
      nom: 'Reins et voies urinaires',
      type: 'visceral',
      icone: '💧',
      resume: "Cystites à répétition (chat surtout), cristaux, chien âgé qui boit beaucoup.",
      plantes: [
        { nom: 'Canneberge (cranberry)', interet: 'Empêche les bactéries de se fixer sur la paroi de la vessie.', especes: 'chien, chat', precautions: 'Prévention, pas traitement d\'une infection déclarée.' },
        { nom: 'Bruyère', interet: 'Antiseptique urinaire doux.', especes: 'chien, chat', precautions: '' },
        { nom: 'Orthosiphon / pissenlit', interet: 'Diurétiques, favorisent l\'élimination.', especes: 'chien, cheval', precautions: 'Pas chez l\'insuffisant rénal ou cardiaque sans avis vétérinaire.' }
      ],
      complements: [
        { especes: 'chien, chat', nom: 'D-mannose', interet: 'Même principe que la canneberge.', note: '' },
        { especes: 'chien, chat', nom: 'Glucosamine (forme vessie)', interet: 'Protège la paroi de la vessie (cystite idiopathique du chat).', note: '' }
      ],
      vigilance: ["Chat (surtout mâle) qui pousse sans uriner : URGENCE (vessie bouchée).", 'Sang dans les urines, animal qui urine partout : vétérinaire.', "Le chat boit peu : favoriser l'alimentation humide et les fontaines."]
    },
    {
      id: 'respiratoire',
      nom: 'Voies respiratoires',
      type: 'visceral',
      icone: '🌬️',
      resume: 'Toux chronique du cheval (poussière, foin), petits rhumes, encombrement.',
      plantes: [
        { nom: 'Thym', interet: 'Antiseptique et expectorant.', especes: 'chien, cheval, bovin', precautions: 'Plante séchée. Chat : pas d\'huile essentielle.' },
        { nom: 'Plantain', interet: 'Adoucit les voies respiratoires irritées.', especes: 'chien, chat, cheval', precautions: '' },
        { nom: 'Eucalyptus (feuilles)', interet: 'Dégage les voies respiratoires.', especes: 'cheval, bovin', precautions: 'Toxique pour le chien et le chat par voie orale. Huile essentielle interdite chez le chat.' },
        { nom: 'Réglisse', interet: 'Adoucissante pour la toux.', especes: 'cheval', precautions: 'Voir la fiche Estomac (cures courtes).' },
        { nom: 'Échinacée', interet: 'Soutient les défenses en début d\'infection.', especes: 'chien, chat, cheval', precautions: 'Cures courtes. Pas chez l\'animal atteint de maladie auto-immune.' },
        { nom: 'Guimauve', interet: 'Adoucit la gorge et les bronches irritées.', especes: 'chien, chat, cheval', precautions: '' },
        { nom: 'Tussilage', interet: 'Toux, expectorant.', especes: 'cheval', precautions: 'Contient des alcaloïdes toxiques pour le foie : uniquement en produit formulé, cures courtes, jamais chez la jument gestante.' }
      ],
      complements: [
        { nom: 'Propolis', interet: 'Antiseptique naturel, souvent associée aux plantes respiratoires.', note: 'Allergie possible aux produits de la ruche.' },
        { nom: 'ESC Laboratoire – Equipulm sirop', interet: 'Thym, tussilage, guimauve, réglisse et propolis : toux, cheval en milieu poussiéreux.', note: 'Fabricant : 50 ml/j pendant 5 jours (cheval de 550 kg).' },
        { nom: 'ESC Laboratoire – Bronchomix', interet: 'Mélange de plantes pour apaiser les voies respiratoires.', note: 'Composition à lire sur l\'étiquette.' },
        { nom: 'ESC Laboratoire – Thym, Eucalyptus, Plantain, Guimauve, Desmodium en plante seule', interet: 'Coup de froid, environnement poussiéreux.', note: '' }
      ],
      vigilance: ['Fièvre, jetage épais, respiration rapide au repos : vétérinaire.', 'Cheval : foin trempé ou dépoussiéré, litière sans poussière, vie au pré.']
    },

    {
      id: 'onglons',
      nom: 'Onglons et boiteries (vache)',
      type: 'locomoteur',
      especes: ['bovin'],
      icone: '🐄',
      resume: "Vache qui boite, se couche beaucoup, marche sur des œufs : maladie de la ligne blanche, ulcère de sole, dermatite. La corne de l'onglon se renouvelle lentement : les cures se comptent en mois.",
      plantes: [
        { nom: 'Argile verte (cataplasme)', interet: "Usage externe : décongestionne un pied échauffé ou un membre contusionné.", especes: 'bovin, cheval', precautions: 'Pas sur une plaie ouverte ni sur une dermatite à vif.' },
        { nom: 'Ortie', interet: 'Reminéralisante, soutient la qualité de la corne.', especes: 'bovin', precautions: 'Séchée (fraîche, elle pique et est refusée).' },
        { nom: 'Arnica (usage externe)', interet: 'Coups et contusions après une glissade ou un vêlage difficile.', especes: 'bovin', precautions: 'Usage externe uniquement, jamais sur une plaie. Respecter les règles des animaux de rente.' }
      ],
      complements: [
        { especes: 'bovin', nom: 'Biotine', interet: "Le complément onglons le mieux étudié chez la vache : à 20 mg par jour, environ 45 % de maladies de la ligne blanche en moins dans une étude.", note: 'Au moins 6 mois de suite pour voir un effet.' },
        { especes: 'bovin', nom: 'Zinc, cuivre, sélénium (minéraux de la ration)', interet: 'Indispensables à la solidité de la corne.', note: "Vérifier ce qu'apporte déjà le minéral de l'élevage avant d'en rajouter." },
        { especes: 'bovin', nom: 'Bicarbonate / ration riche en fibres', interet: "L'acidose du rumen favorise la fourbure et les ulcères de sole.", note: 'À voir avec le nutritionniste ou le vétérinaire de l\'élevage.' }
      ],
      vigilance: [
        'Boiterie qui dure plus de 2 jours, pied gonflé, odeur ou plaie entre les onglons (dermatite, panaris) : vétérinaire ou pareur.',
        'Parage préventif deux fois par an, pédiluve, couchage confortable et sols secs : la base de la prévention.',
        "Une vache qui boite mange moins : surveiller l'état et la production."
      ]
    },
    {
      id: 'velage',
      nom: 'Vêlage et post-partum (vache)',
      type: 'visceral',
      especes: ['bovin'],
      icone: '🍼',
      resume: "Les semaines autour du vêlage : fatigue, baisse d'appétit, foie surchargé (cétose), difficultés à se relever, récupération après un vêlage difficile.",
      plantes: [
        { nom: 'Chardon-marie, artichaut, curcuma', interet: "Soutien du foie en début de lactation, quand il travaille le plus (prévention de la cétose). Un essai avec un macérat de curcuma et d'artichaut a montré un foie plus actif et plus de lait.", especes: 'bovin', precautions: 'Produit autorisé pour vache laitière uniquement, délai d\'attente du fabricant.' },
        { nom: 'Fenugrec', interet: "Relance l'appétit après le vêlage.", especes: 'bovin', precautions: '' },
        { nom: 'Ortie', interet: 'Reminéralisante pour la récupération.', especes: 'bovin', precautions: 'Séchée.' }
      ],
      complements: [
        { especes: 'bovin', nom: 'Buvée après vêlage', interet: 'Eau tiède (20 à 40 litres) avec énergie et minéraux, juste après le vêlage : réhydrate et relance le rumen.', note: 'Produits du commerce prévus pour ça.' },
        { especes: 'bovin', nom: 'Propylène glycol', interet: "Énergie rapide : prévention et soutien de la cétose (vache grasse, qui mange peu après le vêlage).", note: "Sur conseil du vétérinaire de l'élevage. Ne remplace pas une bonne préparation au vêlage." },
        { especes: 'bovin', nom: 'Calcium par voie orale (bolus)', interet: 'Prévention de la fièvre de lait chez les vaches à risque (âgées, fortes productrices).', note: 'Sur avis vétérinaire.' },
        { especes: 'bovin', nom: 'Levure vivante', interet: 'Stabilise le rumen pendant le changement de ration du vêlage.', note: '' }
      ],
      vigilance: [
        'Vache couchée qui ne se relève pas, froide, tête vers le flanc après le vêlage (fièvre de lait) : URGENCE vétérinaire.',
        "Odeur d'acétone dans l'haleine ou le lait, chute d'appétit et de lait (cétose) : vétérinaire.",
        "Délivrance non faite après 24 h, écoulement malodorant, fièvre (métrite) : vétérinaire.",
        'Quartier chaud ou dur, lait anormal (mammite) : vétérinaire.',
        "Après un vêlage difficile, une vache qui se relève mal ou traîne un membre peut avoir besoin de l'ostéopathe, une fois le vétérinaire passé."
      ]
    },

    /* ======================= AUTRES ======================= */
    {
      id: 'stress',
      nom: 'Stress et anxiété',
      type: 'autre',
      icone: '🧘',
      resume: 'Transport, déménagement, séparation, orages, concours, animal tendu qui se contracte (et dont le corps se bloque).',
      plantes: [
        { nom: 'Passiflore + valériane', interet: 'Duo classique contre l\'anxiété et l\'agitation.', especes: 'chien, chat, cheval', precautions: 'Pas chez le chiot ou le chaton. Valériane positive au contrôle antidopage. Pas avec des sédatifs.' },
        { nom: 'Mélisse', interet: 'Anxiété de séparation, stress qui touche la digestion.', especes: 'chien, chat, cheval', precautions: '' },
        { nom: 'Camomille', interet: 'Nervosité, irritabilité.', especes: 'chien, chat, cheval', precautions: 'Allergie possible aux Astéracées.' },
        { nom: 'Tilleul', interet: 'Apaisant doux, sommeil.', especes: 'chien, chat, cheval', precautions: '' },
        { nom: 'Houblon, aubépine, eschscholtzia (pavot de Californie)', interet: 'Plantes calmantes des mélanges pour chevaux nerveux.', especes: 'cheval', precautions: 'Houblon TOXIQUE pour le chien (hyperthermie). Eschscholtzia : positif au contrôle antidopage possible.' }
      ],
      complements: [
        { nom: 'Magnésium', interet: 'Animaux nerveux et contractés.', note: '' },
        { especes: 'chien, chat', nom: 'L-tryptophane, alpha-casozépine', interet: 'Compléments anti-stress pour chien et chat.', note: '' },
        { especes: 'chien, chat', nom: 'Phéromones apaisantes (diffuseur, collier)', interet: 'Chien et chat.', note: 'Pas un complément alimentaire, mais souvent utile.' },
        { nom: 'ESC Laboratoire – Equistressmix', interet: '10 plantes apaisantes (camomille, angélique, aubépine, eschscholtzia, houblon, mélisse, menthe poivrée…) avec magnésium et lithothamne.', note: 'Composition variable selon les revendeurs : lire l\'étiquette. Respecter le délai avant compétition.' },
        { nom: 'ESC Laboratoire – Zenpulse', interet: 'Décontraction et concentration avant le travail ou le concours (liquide).', note: '' }
      ],
      vigilance: ['Changement brutal de comportement (agressivité, prostration) : chercher d\'abord une douleur.']
    },
    {
      id: 'peau',
      nom: 'Peau et pelage',
      type: 'autre',
      icone: '✨',
      resume: 'Pelage terne, mue difficile, démangeaisons, dermite estivale. (Sabots : voir la fiche dédiée.)',
      plantes: [
        { nom: 'Bardane', interet: 'Draine la peau, problèmes cutanés.', especes: 'chien, cheval', precautions: '' },
        { nom: 'Ortie', interet: 'Reminéralisante, beauté du poil.', especes: 'chien, chat, cheval, bovin', precautions: '' },
        { nom: 'Huile de lin / de cameline', interet: 'Oméga-3 végétaux, brillance du poil.', especes: 'chien, cheval', precautions: 'Chez le chien et le chat, l\'huile de poisson est mieux utilisée.' },
        { nom: 'Gaillet gratteron, pissenlit', interet: 'Drainage de la peau : démangeaisons, allergies, dermite estivale.', especes: 'cheval, chien', precautions: '' }
      ],
      complements: [
        { nom: 'Oméga-3 (huile de poisson)', interet: 'Peau, démangeaisons, inflammation cutanée.', note: '' },
        { nom: 'Levure de bière, biotine, zinc', interet: 'Qualité du poil et de la peau.', note: '' },
        { nom: 'ESC Laboratoire – Equidermix', interet: '9 plantes (bardane, gaillet, ortie, pissenlit…), une algue et de la levure de bière : démangeaisons, allergies, dermite estivale.', note: '' },
        { nom: 'ESC Laboratoire – Dermaphyt+ (ex-Hippo Dermite)', interet: 'Plantes, algues et minéraux contre la dermite estivale.', note: '' },
        { nom: 'ESC Laboratoire – Sarcomix', interet: 'Mélange de plantes présenté pour les verrues et sarcoïdes.', note: 'Sarcoïde : diagnostic et suivi vétérinaires.' }
      ],
      vigilance: ['Plaies, perte de poils par plaques, démangeaisons intenses : parasites, allergie ou champignon, à faire voir au vétérinaire.']
    },
    {
      id: 'immunite',
      nom: 'Immunité et convalescence',
      type: 'autre',
      icone: '🛡️',
      resume: 'Après une maladie ou une opération, animal âgé, changement de saison.',
      plantes: [
        { nom: 'Échinacée', interet: 'Stimule les défenses.', especes: 'chien, chat, cheval', precautions: 'Cures courtes (2 à 3 semaines). Pas en cas de maladie auto-immune.' },
        { nom: 'Ortie', interet: 'Reminéralisante.', especes: 'chien, chat, cheval, bovin', precautions: '' },
        { nom: 'Églantier (cynorrhodon)', interet: 'Riche en vitamine C.', especes: 'chien, cheval', precautions: '' }
      ],
      complements: [
        { nom: 'Spiruline', interet: 'Protéines, fer et micronutriments.', note: '' },
        { nom: 'Levure de bière', interet: 'Vitamines B.', note: '' },
        { nom: 'Probiotiques', interet: 'Une grande part de l\'immunité passe par l\'intestin.', note: '' },
        { nom: 'Vitamine C', interet: 'Cheval âgé, stressé, en convalescence ou en travail intense.', note: 'ESC Laboratoire en propose en complément seul.' },
        { nom: 'ESC Laboratoire – Equicomplément (CMV)', interet: 'Minéraux et vitamines naturels quand la ration est pauvre (foin seul).', note: 'Ne pas cumuler plusieurs CMV.' },
        { especes: 'cheval, chien', nom: 'Huile de foie de morue', interet: 'Vitamines A et D, reprise d\'état.', note: 'Ne pas cumuler avec un autre apport de vitamines A et D.' }
      ],
      vigilance: ['Convalescence après opération : suivre d\'abord les consignes du vétérinaire.']
    }
  ]
};
