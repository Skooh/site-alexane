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
        { marque: 'Vetoquinol', pour: 'Chien, chat', nom: 'Flexadin Advanced', interet: "Bouchées au collagène de type II non dénaturé (UC-II), avec oméga-3 et vitamine E : mobilité et confort articulaire.", note: "1 bouchée par jour, d'abord jusqu'à 3 mois. Formule variable selon les pays : lire l'étiquette." },
        { marque: 'Virbac', pour: 'Chien', nom: 'Movoflex (S, M, L selon le poids)', interet: "Bouchées à la membrane de coquille d'œuf (collagène, élastine, glycosaminoglycanes), avec selon les versions acide hyaluronique, krill (oméga-3), boswellia ou harpagophytum : locomotion.", note: '1 bouchée par jour (boîte de 30 = 1 mois). Il existe une version chat.' },
        { nom: 'Glucosamine + chondroïtine', interet: 'Constituants du cartilage, base de la plupart des compléments articulaires.', note: 'Effet progressif : compter 4 à 8 semaines.' },
        { nom: 'MSM (méthylsulfonylméthane)', interet: 'Soufre organique, souvent associé à la glucosamine.', note: '' },
        { nom: 'Moule verte (Perna canaliculus)', interet: 'Riche en oméga-3 et glycosaminoglycanes.', note: 'À éviter si allergie aux fruits de mer.' },
        { nom: 'Oméga-3 (huile de poisson, EPA/DHA)', interet: "Anti-inflammatoires des articulations : un des compléments les mieux documentés dans l'arthrose du chien.", note: "Chien : huile de poisson ou de krill riche en EPA et DHA (pas l'huile de lin, qui en apporte peu). Effet après 1 à 2 mois. Conserver au frais." },
        { nom: 'Collagène non dénaturé (type II)', interet: 'Soutien du cartilage à petite dose.', note: '' },
        { nom: 'ESC Laboratoire – Chondro+ (cheval)', interet: 'Glucosamine, chondroïtine et MSM, avec boswellia, ortie, curcuma, lithothamne et vitamine C.', note: "Fabricant : 25 g/j pendant 7 à 10 jours puis 12,5 g/j au moins 6 semaines (cheval de 550 kg).", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/performance-recuperation-plantes-cheval/tendons-articuations-plantes/chondro-renforcement-et-souplesse-articulaire-cheval/" },
        { nom: 'ESC Laboratoire – Arthropulse (cheval de sport)', interet: 'Granulés au curcuma, boswellia, ortie, algue et oméga-3 (lin).', note: 'Pour le cheval qui travaille.', source: "https://www.esclaboratoire.com/boutique/complements-alimentaires-enrichis-chevaux/elevage-chevaux/arthropulse-renforcement-articulations-cheval-de-sport/" },
        { nom: 'ESC Laboratoire – Harpago Protect (liquide)', interet: "Harpagophytum en teinture mère, avec jus d'aloe vera pour protéger l'estomac.", note: 'Seringue buccale. Mêmes précautions que l\'harpagophytum (antidopage).', source: "https://www.esclaboratoire.com/boutique/complement-locomotion-cheval/harpago-protect/" },
        { nom: 'ESC Laboratoire – Arthromix', interet: "Mélange de plantes pour l'arthrose et les raideurs du cheval : boswellia, reine des prés, cassis, prêle, ortie, lithothamne (sans harpagophytum).", note: "Reine des prés : positive au contrôle antidopage, pas avec un anti-inflammatoire sans avis vétérinaire.", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/forme-bien-etre-cheval-plantes/vieux-cheval-plantes/arthromix/" },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Glucosamine pure", interet: "Glucosamine seule, pour le cartilage.", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/performance-recuperation-plantes-cheval/tendons-articuations-plantes/glucosamine-100-pure-protection-du-cartilage/" },
        { nom: "ESC Laboratoire – Chondroïtine pure", interet: "Chondroïtine seule, pour l'articulation et la locomotion.", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/performance-recuperation-plantes-cheval/tendons-articuations-plantes/chondroitine-pure-fortification-des-articulations-et-locomotion/" },
        { nom: "ESC Laboratoire – Acide hyaluronique +", interet: "Acide hyaluronique pour la lubrification de l'articulation.", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/performance-recuperation-plantes-cheval/tendons-articuations-plantes/acide-hyaluronique-cheval-soutien-des-articulations-et-souplesse/" },
        { nom: "ESC Laboratoire – Hippo Articulations", interet: "Mélange pour le confort articulaire.", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/extraits-vegetaux-chevaux/chondroprotecteur-extraits-naturels/hippo-articulations/" },
        { nom: "ESC Laboratoire – Arthroconfort", interet: "Mélange pour le confort articulaire.", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/complements-alimentaires-enrichis-chevaux/locomotion-du-cheval/arthroconfort/" },
        { nom: "ESC Laboratoire – Curcuma Flex (liquide)", interet: "Curcuma associé au MSM, pour la souplesse articulaire.", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/extraits-vegetaux-chevaux/composes-organiques-msm/composes-organiques-autres/curcuma-flex/" },
        { nom: "ESC Laboratoire – Curcuma", interet: "Curcuma seul, anti-inflammatoire.", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/essentielles-plantes-chevaux/curcuma-essentielles-plantes-chevaux/curcuma-articulations-cheval/" },
        { nom: "ESC Laboratoire – Boswellia serrata pure", interet: "Résine de boswellia, articulations (et respiration).", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/forme-bien-etre-cheval-plantes/vieux-cheval-plantes/boswellia-serrata/" },
        { nom: "ESC Laboratoire – Reine des prés", interet: "Plante seule pour les raideurs articulaires.", note: "Positive au contrôle antidopage. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/forme-bien-etre-cheval-plantes/vieux-cheval-plantes/reine-des-pres-douleur-cheval/" },
        { nom: "ESC Laboratoire – Saule blanc", interet: "Plante seule pour la souplesse articulaire.", note: "Positif au contrôle antidopage. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/performance-recuperation-plantes-cheval/tendons-articuations-plantes/saule-blanc-douleurs-articulaires-et-tendineuses-plante-pure/" },
        { nom: "ESC Laboratoire – Cassis", interet: "Feuilles de cassis, articulations.", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/forme-bien-etre-cheval-plantes/vieux-cheval-plantes/cassis/" },
        { nom: "ESC Laboratoire – Prêle des champs", interet: "Plante seule (silice) pour les articulations et les raideurs.", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/performance-recuperation-plantes-cheval/tendons-articuations-plantes/prele-des-champs-articulations-chevaux/" },
        { nom: "ESC Laboratoire – Bambou", interet: "Silice de bambou, pour les raideurs.", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/forme-bien-etre-cheval-plantes/vieux-cheval-plantes/bambou-remineralisation-et-raideurs-cheval-plante-pure/" },
        { nom: "ESC Laboratoire – Macérat de bourgeon de cassis", interet: "Gemmothérapie, articulations.", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/extraits-vegetaux-chevaux/gemmotherapie-cheval/macerats-de-bourgeon/macerat-de-bourgeon-de-cassis-anti-inflammatoire-cheval-complement-naturel/" }
      ],
      vigilance: ["Boiterie brutale, articulation chaude et gonflée, refus d'appui : vétérinaire d'abord.", 'Surpoids : la perte de poids est le premier « complément » de l\'arthrose.']
    },
    {
      id: 'tendons',
      nom: 'Soutien des tendons (ligaments, entorses)',
      type: 'locomoteur',
      icone: '🦵',
      resume: 'Tendinites, desmites, entorses. Phase aiguë : froid et repos. Ensuite on soutient la cicatrisation et la qualité du tissu.',
      plantes: [
        { nom: 'Argile verte (cataplasme)', interet: 'Usage externe : décongestionne et rafraîchit la zone.', especes: 'tous', precautions: "Cataplasme épais, à humidifier, retiré avant qu'il ne sèche complètement. Pas sur une plaie ouverte." },
        { nom: 'Arnica (usage externe ou homéopathie)', interet: 'Coups, hématomes, contusions.', especes: 'chien, cheval, bovin', precautions: 'Usage externe uniquement, jamais sur une plaie. Ne pas laisser lécher (toxique par voie orale).' },
        { nom: 'Consoude (usage externe)', interet: '« Réparatrice » des tissus, en pommade ou cataplasme.', especes: 'cheval, chien', precautions: 'Jamais par voie orale (toxique pour le foie). Pas sur une plaie ouverte.' },
        { nom: 'Bambou (silice) / prêle', interet: 'Silice pour la qualité du collagène et du tendon.', especes: 'chien, cheval', precautions: 'Pas de prêle sauvage en fourrage pour le cheval.' },
        { nom: 'Harpagophytum / curcuma', interet: 'Inflammation chronique du tendon.', especes: 'chien, cheval', precautions: 'Voir la fiche Arthrose (AINS, antidopage, ulcères).' },
        { nom: 'Centella asiatica', interet: 'Cicatrisation et qualité du collagène des tendons et ligaments.', especes: 'cheval, chien', precautions: 'Cures de quelques semaines.' }
      ],
      complements: [
        { nom: 'Collagène hydrolysé', interet: 'Acides aminés du tendon et du ligament.', note: '' },
        { nom: 'Vitamine C, cuivre, zinc', interet: 'Indispensables à la fabrication du collagène.', note: 'Le cheval fabrique sa vitamine C ; utile surtout en période de stress ou de convalescence.' },
        { nom: 'MSM', interet: 'Soufre organique pour les tissus conjonctifs.', note: '' },
        { nom: 'ESC Laboratoire – Collagène marin pur', interet: 'Soutien des tendons.', note: '', source: "https://www.esclaboratoire.com/boutique/extraits-vegetaux-chevaux/tendons-extraits-naturels/collagene-marin-pur-renforcement-des-tendons/" },
        { nom: 'ESC Laboratoire – Centella asiatica', interet: 'Tendons et ligaments, en plante seule.', note: '', source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/forme-bien-etre-cheval-plantes/vieux-cheval-plantes/centella-asiatica-pur-soutien-des-tendons-et-des-ligaments-cheval/" },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Tendomix", interet: "Mélange de plantes pour soutenir tendons et ligaments.", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/performance-recuperation-plantes-cheval/tendons-articuations-plantes/tendomix-melange-de-plantes-soutien-des-tendons-et-des-ligaments-cheval/" },
        { nom: "ESC Laboratoire – Traumaphyt (gel)", interet: "Soin externe pour la récupération des tendons.", note: "Usage externe. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/soins-externes-chevaux/soin-des-tendons-cheval/traumaphyt-cheval-pommade-pour-tendons/" },
        { nom: "ESC Laboratoire – Teinture d'arnica", interet: "Coups et contusions, en application externe.", note: "Usage externe, jamais sur une plaie ouverte. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/extraits-vegetaux-chevaux/teintures-meres-chevaux/teinture-darnica-soins-externes-coups-et-contusions/" },
        { nom: "ESC Laboratoire – Macérat huileux d'arnica", interet: "Massage et récupération.", note: "Usage externe, jamais sur une plaie ouverte.", source: "https://www.esclaboratoire.com/boutique/extraits-vegetaux-chevaux/macerats-extraits-naturels/macerat-darnica-massages-et-recuperation-cheval/" }
      ],
      vigilance: ['Tendon chaud, gonflé, douloureux à la palpation : échographie vétérinaire avant toute reprise.', 'Rééducation progressive, au pas, sur sol régulier.']
    },
    {
      id: 'muscles',
      nom: 'Récupération (muscles et dos)',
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
        { nom: 'ESC Laboratoire – Zenpulse', interet: 'Décontraction et concentration du cheval de sport (liquide).', note: 'Voir aussi la fiche Stress.', source: "https://www.esclaboratoire.com/boutique/complements-alimentaires-enrichis-chevaux/comportement-chevaux/zenpulse-decontraction-concentration-cheval-de-sport/" },
        { nom: 'ESC Laboratoire – Hippotrolyte (électrolytes)', interet: 'Réhydratation après transpiration.', note: 'Eau à volonté.', source: "https://www.esclaboratoire.com/boutique/complements-alimentaires-enrichis-chevaux/soutien-a-leffort/hippotrolyte-solution-rehydratation-cheval/" },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Mag Max", interet: "Défatigant musculaire (magnésium).", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/complements-alimentaires-enrichis-chevaux/muscles-cheval/recuperation-cheval/mag-max-defatiguant-musculaire-cheval/" },
        { nom: "ESC Laboratoire – Chlorure de magnésium", interet: "Récupération musculaire, aide aussi contre le stress.", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/extraits-vegetaux-chevaux/stress-extraits-naturels/magnesium-chlorure/" },
        { nom: "ESC Laboratoire – Equiprotemix", interet: "Mélange pour la masse musculaire.", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/complements-alimentaires-enrichis-chevaux/muscles-cheval/developpement-musculaire/equi-protemix-muscles-cheval/" },
        { nom: "ESC Laboratoire – Muscle +", interet: "Soutien de la musculation.", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/muscle-musculation-esc-laboratoire/5fbe0a18-9a5b-420a-b3fd-471d3f9103aa/novar" },
        { nom: "ESC Laboratoire – Lysine +", interet: "Acide aminé pour l'effort et le développement musculaire.", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/complements-alimentaires-enrichis-chevaux/muscles-cheval/developpement-musculaire/lysine-soutien-de-leffort-et-developpement-musculaire-cheval/" },
        { nom: "ESC Laboratoire – Ice Relax (gel rafraîchissant)", interet: "Gel froid après l'effort.", note: "Usage externe.", source: "https://www.esclaboratoire.com/boutique/soins-externes-chevaux/soin-des-tendons-cheval/icerelax-gel/" },
        { nom: "ESC Laboratoire – Huile essentielle de gaulthérie", interet: "Massage des muscles et articulations après l'effort.", note: "Huile essentielle : usage externe, toujours diluée, jamais près des yeux. Jamais chez le chat. Positive au contrôle antidopage (salicylés).", source: "https://www.esclaboratoire.com/boutique/extraits-vegetaux-chevaux/articulation-extraits-naturels/huile-essentielle-de-gaultherie-muscles-et-articulations-cheval/" }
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
        { especes: 'cheval', nom: 'Rééquilibrage zinc et cuivre (excès de fer)', interet: "Trop de fer (eau ou sol ferrugineux, foin riche en fer, CMV qui en ajoute) bloque l'absorption du zinc et du cuivre : poil terne ou qui roussit, corne fragile, peau qui cicatrise mal.", note: "Apporter zinc et cuivre SANS fer ajouté, avec 3 à 4 fois plus de zinc que de cuivre. Vérifier l'étiquette du CMV (Equicomplément contient du fer). Analyse du foin ou de l'eau pour confirmer." },
        { nom: 'Calcium / phosphore équilibrés', interet: "Un déséquilibre (ration riche en son ou en céréales, pauvre en foin) fragilise la corne.", note: 'Un CMV adapté au foin est souvent la première chose à corriger.' },
        { nom: 'MSM', interet: 'Soufre organique pour la kératine.', note: '' },
        { nom: 'Oméga-3 (huile de lin)', interet: "Souplesse et qualité de la corne et de la peau du bourrelet.", note: '' },
        { nom: 'ESC Laboratoire – Hippobiotine', interet: 'Biotine, vitamines, minéraux et oligo-éléments pour la corne (liquide, dans l\'eau de boisson).', note: 'Fabricant : 15 ml/j pour un cheval de 550 kg. Cure de plusieurs mois.', source: "https://www.esclaboratoire.com/boutique/complements-alimentaires-enrichis-chevaux/sabots-du-cheval/biotine/hippobiotine-liquide/" },
        { nom: 'ESC Laboratoire – Hyper Sport Biotine 3000', interet: 'Biotine pour le cheval de sport.', note: 'Lire la dose sur l\'étiquette.', source: "https://www.esclaboratoire.com/boutique/onguents-soins-sabots-chevaux/biotine-onguents-soins-sabots-chevaux/hypersport-biotine-3000/" },
        { nom: 'ESC Laboratoire – Equicomplément (CMV)', interet: 'Minéraux et vitamines pour équilibrer une ration au foin seul.', note: 'Ne pas cumuler avec un autre CMV.', source: "https://www.esclaboratoire.com/boutique/complements-alimentaires-enrichis-chevaux/cheval-senior/forme-vitalite/equicomplement-fortifiant-cheval/" },
        { nom: 'ESC Laboratoire – Huile de ricin « Sabots & peau »', interet: 'Soin externe de la corne sèche.', note: 'Usage externe.', source: "https://www.esclaboratoire.com/boutique/onguents-soins-sabots-chevaux/corne-seche-cassante/huile-vegetale-de-ricin-cheval-soin-des-sabots-et-de-la-peau/" },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Hippercorne", interet: "Soin régénérant de la corne.", note: "Usage externe. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/onguents-soins-sabots-chevaux/corne-seche-cassante/hippercorne/" },
        { nom: "ESC Laboratoire – Onguent au laurier (blond ou noir)", interet: "Entretien courant du sabot.", note: "Usage externe.", source: "https://www.esclaboratoire.com/boutique/onguents-soins-sabots-chevaux/entretien-quotidien-sabot/onguents-soins-sabots-chevaux-entretien-quotidien-sabot/onguent-au-laurier-blond/" },
        { nom: "ESC Laboratoire – Onguent Nutrition", interet: "Soin nourrissant pour la corne sèche.", note: "Usage externe.", source: "https://www.decathlon.fr/p/mp/soin-nourrissant-corne-seche-onguent-nutrition-esc-laboratoire-1l/ebc270e3-03f5-4d08-8583-65d12994b0af/novar" },
        { nom: "ESC Laboratoire – Onguent protection intersaison", interet: "Protège le sabot lors des changements de saison.", note: "Usage externe.", source: "https://www.esclaboratoire.com/boutique/destockage/promotions/onguent-intersaison/" },
        { nom: "ESC Laboratoire – Huile de laurier", interet: "Corne, soles et fourchettes.", note: "Usage externe.", source: "https://www.esclaboratoire.com/boutique/onguents-soins-sabots-chevaux/entretien-quotidien-sabot/huile-de-laurier/" },
        { nom: "ESC Laboratoire – Hoof Clean Lotion", interet: "Lotion pour les fourchettes abîmées.", note: "Usage externe. Fourchette qui sent mauvais ou suinte : maréchal ou vétérinaire.", source: "https://www.esclaboratoire.com/boutique/extraits-vegetaux-chevaux/sabots-soles-et-fourchettes-extraits-naturels/hoofclean/" },
        { nom: "ESC Laboratoire – Goudron végétal", interet: "Protection et assainissement de la sole et de la fourchette.", note: "Usage externe.", source: "https://www.esclaboratoire.com/boutique/onguents-soins-sabots-chevaux/fourchettes-pourries/goudron-vegetal-origine-france-protection-de-la-corne-pinceau-inclus/" },
        { nom: "ESC Laboratoire – Pedimix", interet: "Mélange pour le sabot, par voie orale.", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/sante-convalescence-plantes-chevaux/circulation-sanguine-plantes/pedimix-sabots/" },
        { nom: "ESC Laboratoire – Pediclay", interet: "Argile pour le soin du pied.", note: "Usage externe. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/onguents-soins-sabots-chevaux/fourchettes-pourries/pediclay-argile-reparatrice-pour-fourchettes/" }
      ],
      vigilance: [
        "Chaleur dans le pied, pouls digité marqué, cheval qui se campe ou refuse d'avancer sur sol dur : suspicion de FOURBURE, urgence vétérinaire.",
        'Boiterie soudaine avec un pied chaud : abcès possible, maréchal ou vétérinaire.',
        "Fourchette noire et malodorante (pourriture) : nettoyage quotidien, sol sec, et avis du maréchal.",
        "Le parage régulier (toutes les 6 à 8 semaines) et un sol sain comptent autant que les compléments.",
        "Cheval en surpoids ou à risque de fourbure : pas d'ajout de sucres (mélasse, céréales) dans la ration."
      ]
    },
    {
      id: 'engorgement',
      nom: 'Engorgement des membres',
      type: 'locomoteur',
      especes: ['cheval'],
      icone: '🦵',
      resume: "Jambes « gonflées » le matin au box, qui dégonflent en marchant : mauvaise circulation de retour (veines et lymphe). Fréquent chez le cheval âgé, lourd ou qui bouge peu.",
      plantes: [
        { nom: "Plantes drainantes : mélilot, marron d'Inde, ginkgo, vigne rouge", interet: 'Tonifient les veines et la circulation lymphatique.', especes: 'cheval', precautions: "Uniquement en produit formulé (le marron d'Inde brut est toxique). Mélilot : pas avec un anticoagulant. Pas pour la jument gestante ou allaitante ni le poulain." },
        { nom: 'Pissenlit, gaillet gratteron, artichaut', interet: "Drainage général (foie, reins) qui aide à éliminer l'eau en trop.", especes: 'cheval', precautions: 'Diurétiques : eau à volonté.' },
        { nom: 'Argile verte (cataplasme)', interet: 'Sur les membres engorgés après le travail : rafraîchit et dégonfle.', especes: 'cheval', precautions: "Pas sur une plaie. Rincer avant qu'elle ne sèche complètement." },
        { nom: 'Hamamélis (usage externe)', interet: 'Astringent veineux, en gel ou lotion sur les membres.', especes: 'cheval', precautions: 'Usage externe.' }
      ],
      complements: [
        { especes: 'cheval', nom: 'ESC Laboratoire – Lymphanmix', interet: "8 plantes drainantes (artichaut, pissenlit, chrysantellum, aubépine, gaillet, ginkgo, marron d'Inde, mélilot).", note: 'Fabricant : déconseillé à la jument gestante ou allaitante et au poulain.', source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/forme-bien-etre-cheval-plantes/drainage-cheval-plantes/lymphanmix-engorgement/" },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Mélilot", interet: "Plante seule contre l'engorgement des membres.", note: "Mélilot moisi : toxique (coumarines). Pas avec un anticoagulant. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/destockage/promotions/melilot-circulation-cheval-plante-pure/" },
        { nom: "ESC Laboratoire – Chrysantellum americanum", interet: "Plante seule contre les engorgements.", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/forme-bien-etre-cheval-plantes/drainage-cheval-plantes/chrysantellum-americanum-engorgement-cheval/" },
        { nom: "ESC Laboratoire – Marron d'Inde", interet: "Circulation et engorgement.", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/destockage/promotions/marron-dinde-engorgement-cheval-plante-pure/" },
        { nom: "ESC Laboratoire – Macérat de bourgeon de vigne rouge", interet: "Gemmothérapie, engorgement et circulation.", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/extraits-vegetaux-chevaux/gemmotherapie-cheval/macerats-de-bourgeon/macerat-de-bourgeon-de-vigne-rouge-gemmotherapie-cheval-engorgement/" },
        { nom: "ESC Laboratoire – Astrinjambes (argile verte)", interet: "Cataplasme d'argile pour les jambes fatiguées.", note: "Usage externe.", source: "https://www.esclaboratoire.com/boutique/soins-externes-chevaux/soin-des-tendons-cheval/astrinjambes/" },
        { nom: "ESC Laboratoire – Hippo Tares (argile détoxifiante)", interet: "Argile pour les tares molles et les molettes.", note: "Usage externe.", source: "https://www.esclaboratoire.com/boutique/extraits-vegetaux-chevaux/argiles-et-terres-extraits-naturels/hippo-tares-250ml/" }
      ],
      vigilance: [
        "Un seul membre très gonflé, chaud, douloureux, avec fièvre ou boiterie (lymphangite, infection) : URGENCE vétérinaire.",
        "Engorgement qui ne dégonfle pas au travail, ou sous le ventre et au fourreau : vétérinaire (cœur, reins, foie, Cushing).",
        'Le premier remède : le mouvement (paddock, marcheur), la douche froide et les bandes de repos.'
      ]
    },
    {
      id: 'preparation',
      nom: 'Préparation musculaire',
      type: 'locomoteur',
      icone: '🏇',
      resume: 'Remise en forme, cheval ou chien de sport, animal qui manque de dos ou de fesse. Les muscles se construisent avec le travail : la ration et les compléments donnent seulement les matériaux.',
      plantes: [
        { nom: 'Luzerne', interet: 'Riche en protéines de qualité et en calcium : base pour construire le muscle.', especes: 'cheval, bovin', precautions: 'Riche en calcium : en tenir compte dans la ration.' },
        { nom: 'Spiruline', interet: 'Protéines complètes, fer, vitamines B.', especes: 'chien, chat, cheval', precautions: 'Produit de qualité contrôlée (risque de contamination des spirulines bas de gamme).' },
        { nom: 'Fenugrec', interet: "Appétit et prise d'état, chez l'animal qui n'arrive pas à prendre du muscle.", especes: 'chien, cheval', precautions: 'Pas chez la jument gestante.' },
        { nom: 'Ortie', interet: 'Minéraux et fer.', especes: 'chien, chat, cheval', precautions: 'Séchée.' }
      ],
      complements: [
        { nom: 'Acides aminés essentiels (lysine, méthionine, thréonine)', interet: 'Les « briques » du muscle, souvent ce qui manque dans une ration de foin seul.', note: 'Le plus souvent apportés par un complément protéique ou un aliment adapté.' },
        { especes: 'chien, chat, cheval, bovin', nom: 'Vitamine E + sélénium', interet: "Protègent le muscle pendant l'effort.", note: "Sélénium : ne pas cumuler plusieurs produits (toxique à forte dose)." },
        { nom: 'Magnésium', interet: 'Contraction et détente musculaire.', note: '' },
        { nom: 'Oméga-3', interet: 'Récupération et inflammation après le travail.', note: '' },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Chili Warm Gel", interet: "Gel chauffant de préparation musculaire avant le travail.", note: "Usage externe, ne pas couvrir d'une couverture ni appliquer sur peau irritée.", source: "https://www.esclaboratoire.com/boutique/soins-externes-chevaux/muscles-massages-cheval/chili-warm-gel-preparation-musculaire/" },
        { nom: "ESC Laboratoire – Huile de cèdre", interet: "Huile de massage pour la préparation musculaire.", note: "Usage externe.", source: "https://www.esclaboratoire.com/boutique/destockage/promotions/huile-de-cedre-massage-cheval/" },
        { nom: "ESC Laboratoire – Fenugrec", interet: "Graines pour l'état et la masse musculaire.", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/forme-bien-etre-cheval-plantes/etat-general-plantes/fenugrec/" }
      ],
      vigilance: [
        "Cheval raide, qui transpire et refuse d'avancer pendant ou après l'effort (myosite) : arrêt immédiat et vétérinaire.",
        "Augmenter le travail progressivement, et avoir une selle adaptée : un dos qui fait mal ne se muscle pas.",
        "Une fonte musculaire rapide (dos, fesses) chez un animal âgé : chercher une maladie (Cushing, parasites, dents)."
      ]
    },

    /* ======================= VISCÉRAL ======================= */
    {
      id: 'intestins',
      nom: 'Digestion et flore intestinale',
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
        { nom: 'ESC Laboratoire – Levure active', interet: 'Levure vivante Saccharomyces cerevisiae CNCM I-4407 pour la digestion des fibres.', note: 'Fabricant : environ 25 g/j dans la ration du soir (cheval de 500 kg).', source: "https://www.esclaboratoire.com/boutique/extraits-vegetaux-chevaux/levures/levures-actives/levure-active/" },
        { nom: 'ESC Laboratoire – Florepulse', interet: 'Probiotiques (levures), prébiotiques (chicorée) et plantes (fenugrec, guimauve, lin) pour la flore du cheval de sport.', note: '', source: "https://www.esclaboratoire.com/boutique/complements-alimentaires-enrichis-chevaux/cheval-senior/amaigrissement-cheval/florepulse-flore-intestinale-etat-general-cheval-de-sport/" },
        { nom: 'ESC Laboratoire – Gastromix', interet: 'Argile, camomille, chicorée, fenugrec : transit régulier, ballonnements, petits inconforts digestifs.', note: '', source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/sante-convalescence-plantes-chevaux/digestion-plantes/gastromix-digestion/" },
        { nom: 'ESC Laboratoire – Equicarbocel', interet: "Charbon végétal, levure, argile et plantes : diminue les gaz intestinaux et rééquilibre le transit (ballonnements, inconfort digestif).", note: 'Fabricant : 40 g/j pendant 3 à 4 jours (cheval de 550 kg). Cure courte. À distance des médicaments (le charbon les fixe).' },
        { nom: 'Levure de bière', interet: 'Vitamines B, soutien de la flore et du pelage.', note: '' },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Equidigest", interet: "Flore et transit.", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/complements-alimentaires-enrichis-chevaux/digestion-chevaux/equidigest-flore/" },
        { nom: "ESC Laboratoire – Anis vert", interet: "Confort digestif (ballonnements).", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/destockage/promotions/anis-vert-digestion-et-lactation-cheval/" },
        { nom: "ESC Laboratoire – Chicorée", interet: "Plante seule pour la digestion.", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/destockage/promotions/chicoree-digestion-du-cheval-plante-pure/" },
        { nom: "ESC Laboratoire – Curcuma Digest", interet: "Curcuma pour la digestion.", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/complements-alimentaires-enrichis-chevaux/cheval-senior/amaigrissement-cheval/curcuma-digest/" },
        { nom: "ESC Laboratoire – Romarin", interet: "Digestion et drainage.", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/destockage/promotions/romarin-tonique-general-cheval-plante-pure/" },
        { nom: "ESC Laboratoire – Camomille matricaire", interet: "Digestion et stress.", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/forme-bien-etre-cheval-plantes/stress-chevaux-plantes/camomille-matricaire-cheval-stress/" },
        { nom: "ESC Laboratoire – Verveine", interet: "Digestion et stress.", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/destockage/promotions/verveine/" },
        { nom: "ESC Laboratoire – Graines de lin non cuites", interet: "Digestion et transit.", note: "Graines crues : quantité limitée, se renseigner sur la préparation conseillée.", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/sante-convalescence-plantes-chevaux/digestion-plantes/graine-de-lin-transit-cheval/" }
      ],
      vigilance: ["Cheval : toute colique (se roule, regarde ses flancs, ne mange plus) est une URGENCE vétérinaire, pas un trouble à traiter par les plantes.", 'Diarrhée avec sang, vomissements répétés, animal abattu ou qui ne boit plus : vétérinaire le jour même.', 'Vache : flanc gauche gonflé (météorisation), vache qui ne rumine plus, veau qui a la diarrhée et ne tète plus : vétérinaire rapidement.', 'Changements d\'alimentation toujours progressifs (1 à 2 semaines).']
    },
    {
      id: 'estomac',
      nom: 'Acidité gastrique et ulcères',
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
        { nom: 'ESC Laboratoire – Gastro Protect', interet: "Extraits de plantes, pectine et prébiotiques pour l'estomac du cheval sensible.", note: '', source: "https://www.esclaboratoire.com/boutique/complements-alimentaires-enrichis-chevaux/digestion-chevaux/gastro-protect-estomac-cheval/" },
        { nom: 'ESC Laboratoire – Mélisse / Guimauve en plante seule', interet: '« Estomac sensible & acidité » (mélisse), « Respiration et estomac sensible » (guimauve).', note: '', source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/forme-bien-etre-cheval-plantes/stress-chevaux-plantes/melisse/" },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Gastropulse", interet: "Soutien de l'estomac du cheval de sport (gamme Propulse).", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/complements-alimentaires-enrichis-chevaux/digestion-chevaux/gastropulse-soutien-estomac-cheval-de-sport/" },
        { nom: "ESC Laboratoire – Menthe poivrée", interet: "Plante seule pour l'estomac sensible.", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/destockage/promotions/menthe-poivree/" }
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
        { nom: 'ESC Laboratoire – Detoxmix', interet: 'Artichaut, pissenlit, chardon-marie, chicorée, chrysantellum, gaillet gratteron, ortie, verge d\'or.', note: 'Existe aussi en liquide (Detoxpulse).', source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/forme-bien-etre-cheval-plantes/drainage-cheval-plantes/detoxmix/" },
        { nom: 'ESC Laboratoire – Chardon-marie, Desmodium (« foie et respiration »)', interet: 'Plantes seules pour le foie.', note: '', source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/forme-bien-etre-cheval-plantes/drainage-cheval-plantes/chardon-marie-drainage-foie-cheval/" },
        { nom: 'ESC Laboratoire – Glucomix', interet: 'Algue, chardon-marie, cynorrhodon, fenugrec, pissenlit, bardane, feuille de myrtille, spiruline : cheval en surpoids ou à métabolisme difficile.', note: 'Cheval à risque de fourbure ou syndrome métabolique : suivi vétérinaire.', source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/forme-bien-etre-cheval-plantes/etat-general-plantes/glucomix/" },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Artichaut", interet: "Drainage du foie.", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/forme-bien-etre-cheval-plantes/drainage-cheval-plantes/artichaut-drainage-cheval/" },
        { nom: "ESC Laboratoire – Pissenlit", interet: "Reins et drainage.", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/forme-bien-etre-cheval-plantes/drainage-cheval-plantes/pissenlit-reins-cheval/" },
        { nom: "ESC Laboratoire – Elitoxine", interet: "Mélange de drainage.", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/complements-alimentaires-enrichis-chevaux/convalescence-chevaux/elitoxine/" },
        { nom: "ESC Laboratoire – Detoxpulse (liquide)", interet: "Drainage et récupération après l'effort (gamme Propulse).", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/complements-alimentaires-enrichis-chevaux/convalescence-chevaux/dextopulse-drainage-recuperation-cheval-de-sport/" },
        { nom: "ESC Laboratoire – Fourbure Detox", interet: "Drainage, pour le cheval sujet à la fourbure.", note: "Fourbure aiguë (chaleur au pied, refus d'avancer) : urgence vétérinaire. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/complements-alimentaires-enrichis-chevaux/sabots-du-cheval/fourbure-detox/" },
        { nom: "ESC Laboratoire – Chlorelle", interet: "Algue pour le drainage et l'immunité.", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/destockage/promotions/chlorelle-100-pure-detox-immunite-digestion/" },
        { nom: "ESC Laboratoire – Macérat de bourgeon de romarin", interet: "Gemmothérapie, drainage du foie.", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/extraits-vegetaux-chevaux/gemmotherapie-cheval/macerats-de-bourgeon/macerat-de-bourgeon-de-romarin-gemmotherapie-cheval-protection-du-foie-et-detox/" }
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
        { especes: 'chien, chat', nom: 'Glucosamine (forme vessie)', interet: 'Protège la paroi de la vessie (cystite idiopathique du chat).', note: '' },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Pissenlit", interet: "Plante seule pour les reins et le drainage.", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/forme-bien-etre-cheval-plantes/drainage-cheval-plantes/pissenlit-reins-cheval/" }
      ],
      vigilance: ["Chat (surtout mâle) qui pousse sans uriner : URGENCE (vessie bouchée).", 'Sang dans les urines, animal qui urine partout : vétérinaire.', "Le chat boit peu : favoriser l'alimentation humide et les fontaines."]
    },
    {
      id: 'respiratoire',
      nom: 'Respiration (toux, encombrement)',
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
        { nom: 'ESC Laboratoire – Equipulm sirop', interet: 'Thym, tussilage, guimauve, réglisse et propolis : toux, cheval en milieu poussiéreux.', note: 'Fabricant : 50 ml/j pendant 5 jours (cheval de 550 kg).', source: "https://www.esclaboratoire.com/boutique/complements-alimentaires-enrichis-chevaux/respiration-cheval/equipulm-sirop/" },
        { nom: 'ESC Laboratoire – Bronchomix', interet: 'Mélange de plantes pour apaiser les voies respiratoires.', note: 'Composition à lire sur l\'étiquette.', source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/sante-convalescence-plantes-chevaux/respiration-plantes/bronchomix-respiration/" },
        { nom: 'ESC Laboratoire – Thym, Eucalyptus, Plantain, Guimauve, Desmodium en plante seule', interet: 'Coup de froid, environnement poussiéreux.', note: '', source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/sante-convalescence-plantes-chevaux/digestion-plantes/thym-respiration-cheval/" },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Broncho Pulm (sirop ou poudre)", interet: "Respiration, toux.", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/destockage/promotions/broncho-pulm-toux-cheval/" },
        { nom: "ESC Laboratoire – Bouillon blanc", interet: "Plante seule pour la respiration.", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/destockage/promotions/bouillon-blanc-respiration-cheval/" },
        { nom: "ESC Laboratoire – Trèfle rouge", interet: "Respiration (et régulation hormonale).", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/forme-bien-etre-cheval-plantes/ovaires-juments-plantes/trefle-rouge-trefle-et-irritations-cutanees-cheval-plante-pure/" },
        { nom: "ESC Laboratoire – Boswellia serrata pure", interet: "Respiration (et articulations).", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/forme-bien-etre-cheval-plantes/vieux-cheval-plantes/boswellia-serrata/" },
        { nom: "ESC Laboratoire – Equinasal (pommade naseaux)", interet: "Pommade pour les naseaux.", note: "Usage externe.", source: "https://www.esclaboratoire.com/boutique/soins-externes-chevaux/bouche-et-nasaux/equi-nasal-respiration-cheval/" },
        { nom: "ESC Laboratoire – Huile essentielle de pin sylvestre", interet: "Dégagement des voies respiratoires.", note: "Huile essentielle : usage externe, toujours diluée, jamais près des yeux. Jamais chez le chat. Jamais par voie orale.", source: "https://www.esclaboratoire.com/boutique/destockage/promotions/huile-essentielle-de-pin-sylvestre-cheval-respiration/" },
        { nom: "ESC Laboratoire – Air+ (modificateur d'ambiance)", interet: "Assainit l'air du box.", note: "Ne pas pulvériser sur l'animal.", source: "https://www.esclaboratoire.com/boutique/destockage/promotions/air-modificateur-dambiance/" }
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

    {
      id: 'diarrhee',
      nom: 'Diarrhée',
      type: 'visceral',
      icone: '💩',
      resume: "Selles molles ou liquides, passagères (changement d'alimentation, stress, transport) ou qui durent. On protège l'intestin, on reconstruit la flore, et on surveille l'hydratation.",
      plantes: [
        { nom: 'Argile verte (voie orale)', interet: "Pansement intestinal : fixe l'eau et les toxines, raffermit les selles.", especes: 'chien, chat, cheval, bovin', precautions: 'À 2 h de distance des médicaments (elle les fixe aussi). Cure courte.' },
        { nom: 'Myrtille (baies séchées)', interet: 'Riche en tanins : astringente, calme la diarrhée.', especes: 'chien, cheval', precautions: '' },
        { nom: 'Camomille matricaire', interet: 'Calme les spasmes et le ventre irrité.', especes: 'chien, chat, cheval', precautions: '' },
        { nom: 'Psyllium', interet: "Absorbe l'eau et régule le transit (il agit aussi contre la constipation).", especes: 'chien, chat, cheval', precautions: "Avec beaucoup d'eau." },
        { nom: 'Carotte cuite, riz (chien, chat)', interet: 'Repas « doux » qui ralentit le transit (soupe de carottes).', especes: 'chien, chat', precautions: '' }
      ],
      complements: [
        { especes: 'chien, chat, cheval, bovin', nom: 'Probiotiques (ferments lactiques, levures)', interet: 'Reconstruisent la flore.', note: 'Choisir une formule prévue pour l\'espèce.' },
        { especes: 'chien, chat', nom: 'Saccharomyces boulardii', interet: 'Levure probiotique bien étudiée dans les diarrhées du chien.', note: '' },
        { especes: 'cheval, chien, bovin', nom: 'Levure vivante (Saccharomyces cerevisiae)', interet: 'Stabilise la flore du gros intestin.', note: '' },
        { especes: 'chien, chat, cheval, bovin', nom: 'Électrolytes (sels de réhydratation)', interet: "Compensent l'eau et les sels perdus.", note: 'Eau propre à volonté à côté.' },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Equicarbocel", interet: "Charbon végétal contre la diarrhée.", note: "Le charbon fixe aussi les médicaments : les donner à 2 heures d'écart. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/complements-alimentaires-enrichis-chevaux/cheval-senior/amaigrissement-cheval/equi-carbocel/" },
        { nom: "ESC Laboratoire – Argile alimentaire", interet: "Argile pansement digestif.", note: "À 2 heures d'écart des médicaments. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/extraits-vegetaux-chevaux/digestion-et-transit-intestinal-extraits-naturels/argile-alimentaire/" }
      ],
      vigilance: [
        'Sang dans les selles, vomissements, animal abattu, fièvre, ou qui ne boit plus : vétérinaire le jour même.',
        'Chiot, chaton, poulain ou veau en diarrhée : ils se déshydratent très vite, vétérinaire rapidement.',
        "Cheval : diarrhée profuse (« comme de l'eau ») = URGENCE vétérinaire (colite).",
        'Diarrhée qui dure plus de 2 à 3 jours : coproscopie (parasites) et vétérinaire.'
      ]
    },
    {
      id: 'constipation',
      nom: 'Constipation',
      type: 'visceral',
      icone: '🚽',
      resume: "Selles rares, dures ou sèches, efforts pour déféquer. Souvent : pas assez d'eau, pas assez de fibres, pas assez de mouvement.",
      plantes: [
        { nom: 'Psyllium', interet: "Fibre qui gonfle avec l'eau et ramollit les selles.", especes: 'chien, chat, cheval', precautions: "TOUJOURS avec beaucoup d'eau, sinon il bouche." },
        { nom: 'Graines de lin (trempées ou cuites)', interet: 'Mucilages lubrifiants.', especes: 'chien, cheval', precautions: 'Cheval : jamais crues et sèches en grande quantité. Toujours trempées ou cuites.' },
        { nom: 'Guimauve (racine)', interet: 'Mucilages adoucissants.', especes: 'chien, chat, cheval', precautions: 'À distance des médicaments.' },
        { nom: 'Courge, potiron cuits (chien, chat)', interet: 'Fibres douces, bien acceptées.', especes: 'chien, chat', precautions: 'Nature, sans sel ni sucre.' }
      ],
      complements: [
        { especes: 'chat', nom: 'Pâte au malt', interet: 'Aide à évacuer les boules de poils (constipation du chat qui se lèche beaucoup).', note: 'Brosser pendant la mue.' },
        { especes: 'chien, chat, cheval, bovin', nom: 'Probiotiques et prébiotiques', interet: 'Rééquilibrent la flore et le transit.', note: '' },
        { nom: 'Eau, eau, eau', interet: 'Le premier « complément » : alimentation humide (chat), seau propre et non gelé, eau tiède en hiver (cheval).', note: '' },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Psyllium blond", interet: "Aide à évacuer le sable (coliques de sable).", note: "Colique (grattage, roule, ne mange plus) : urgence vétérinaire d'abord.", source: "https://www.esclaboratoire.com/boutique/extraits-vegetaux-chevaux/digestion-et-transit-intestinal-extraits-naturels/psyllium-blond-transit-cheval/" },
        { nom: "ESC Laboratoire – Sel d'Epsom", interet: "Trouble du transit et décontraction musculaire.", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/destockage/promotions/sel-depsom-sulfate-de-magnesium-cheval-detox-et-bien-etre-musculaire/" }
      ],
      vigilance: [
        "Cheval qui ne fait plus de crottins, gratte, se roule : COLIQUE, URGENCE vétérinaire. Ne rien donner par la bouche avant le vétérinaire.",
        "Chat qui pousse dans la litière sans rien produire : vérifier qu'il urine (vessie bouchée = URGENCE).",
        "Chien qui a mangé des os ou un objet, qui vomit ou a le ventre douloureux : vétérinaire.",
        'Pas de laxatif (huile de paraffine…) sans avis vétérinaire.'
      ]
    },
    {
      id: 'emphyseme',
      nom: 'Emphysème et allergies respiratoires',
      type: 'visceral',
      especes: ['cheval'],
      icone: '🫁',
      resume: "Asthme équin (ancien « emphysème », « pousse ») : toux chronique, souffle court, jetage, crises en écurie ou à la saison des pollens. On réduit d'abord la poussière, puis on soutient les bronches.",
      plantes: [
        { nom: 'Plantain', interet: 'Anti-allergique et adoucissant des bronches.', especes: 'cheval', precautions: '' },
        { nom: 'Réglisse', interet: 'Anti-inflammatoire, apaise la toux.', especes: 'cheval', precautions: 'Cures courtes. Pas chez le cheval cardiaque ou hypertendu.' },
        { nom: 'Thym, eucalyptus', interet: 'Dégagent et assainissent les voies respiratoires.', especes: 'cheval', precautions: "Plutôt pour l'encombrement que pour la crise." },
        { nom: 'Guimauve', interet: 'Adoucit les bronches irritées.', especes: 'cheval', precautions: '' },
        { nom: 'Spiruline', interet: 'Tradition anti-allergique ; peu étudiée chez le cheval.', especes: 'cheval', precautions: '' }
      ],
      complements: [
        { especes: 'cheval', nom: 'Oméga-3 (DHA, huile de poisson ou algues)', interet: "Dans une étude (Nogradi, 2015), 1,5 à 3 g de DHA par jour pendant 2 mois ont amélioré les chevaux asthmatiques, en plus d'un environnement sans poussière.", note: "L'huile de lin n'apporte pas de DHA." },
        { especes: 'cheval', nom: 'ESC Laboratoire – Bronchomix', interet: 'Mélange de plantes pour les voies respiratoires.', note: "Lire la composition sur l'étiquette.", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/sante-convalescence-plantes-chevaux/respiration-plantes/bronchomix-respiration/" },
        { especes: 'cheval', nom: 'ESC Laboratoire – Equipulm sirop', interet: 'Thym, tussilage, guimauve, réglisse, propolis : toux, milieu poussiéreux.', note: 'Fabricant : 50 ml/j pendant 5 jours (550 kg).', source: "https://www.esclaboratoire.com/boutique/complements-alimentaires-enrichis-chevaux/respiration-cheval/equipulm-sirop/" },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Equipulm Renfort", interet: "Mélange pour le cheval emphysémateux.", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/complements-alimentaires-enrichis-chevaux/respiration-cheval/equi-pulm-renfort-emphyseme-cheval/" },
        { nom: "ESC Laboratoire – Tussilage", interet: "Plante seule pour l'emphysème.", note: "Contient des alcaloïdes toxiques pour le foie : cures courtes, jamais en continu. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/sante-convalescence-plantes-chevaux/respiration-plantes/tussilage-emphyseme-cheval/" }
      ],
      vigilance: [
        "Respiration difficile au repos, narines dilatées, « ligne de pousse » (sillon sur le flanc) : vétérinaire (corticoïdes, bronchodilatateurs).",
        "Sans changement d'environnement, aucun complément ne suffit : foin trempé ou passé à la vapeur, litière sans poussière (copeaux dépoussiérés), un maximum de temps au pré.",
        "Ne pas pailler ni distribuer le foin quand le cheval est dans le box."
      ]
    },
    {
      id: 'parasites',
      nom: 'Parasites intestinaux',
      type: 'visceral',
      icone: '🪱',
      resume: "Vers intestinaux. Aucune plante n'a fait la preuve qu'elle remplace un vermifuge. Les plantes servent à accompagner : soutenir l'intestin et le foie autour de la vermifugation.",
      plantes: [
        { nom: 'Chardon-marie, artichaut', interet: 'Soutiennent le foie après un vermifuge chimique.', especes: 'chien, chat, cheval, bovin', precautions: 'Artichaut : pas en cas de calculs biliaires.' },
        { nom: 'Graines de courge (chien)', interet: 'Usage traditionnel contre les vers ; efficacité non prouvée.', especes: 'chien', precautions: 'Ne remplace pas un vermifuge.' },
        { nom: 'Thym', interet: 'Plante traditionnelle « vermifuge » et antiseptique digestive.', especes: 'chien, cheval', precautions: "Plante séchée. Jamais d'huile essentielle chez le chat." },
        { nom: 'Ail', interet: "Usage traditionnel, mais TOXIQUE (anémie) pour le chien et le chat, et pour le cheval à forte dose ou en cure longue.", especes: '', precautions: 'À éviter : jamais chez le chien et le chat. Cheval : pas en cure longue.' },
        { nom: 'Absinthe, tanaisie, fougère', interet: 'Anciennes plantes « vermifuges ».', especes: '', precautions: 'TOXIQUES pour le chien, le chat, le cheval et le bovin : à ne pas utiliser.' }
      ],
      complements: [
        { nom: 'Probiotiques', interet: 'Reconstruire la flore après le vermifuge.', note: '' },
        { especes: 'cheval', nom: 'ESC Laboratoire – Vermix', interet: 'Plantes déshydratées présentées pour la « protection contre les parasites ».', note: "C'est un complément, pas un vermifuge : à associer aux coproscopies.", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/forme-bien-etre-cheval-plantes/parasites-plantes/vermix-protection-parasites-cheval-melange-de-plantes/" },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Graines de courge", interet: "Graines contre les parasites intestinaux.", note: "Ne remplace pas une coproscopie ni un vermifuge prescrit.", source: "https://www.esclaboratoire.com/boutique/destockage/promotions/graines-de-courge-parasites-intestinaux-cheval/" },
        { nom: "ESC Laboratoire – Terre de diatomée", interet: "Parasites externes (poux, acariens), en poudrage.", note: "Usage externe ; éviter de la faire respirer (poussière).", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/forme-bien-etre-cheval-plantes/parasites-plantes/terre-de-diatomee-protection-du-cheval-contre-les-parasites-qualite-alimentaire/" }
      ],
      vigilance: [
        "Vermifuger raisonné : coproscopie (analyse de crottins / selles) avant, pour ne traiter que ce qui en a besoin et éviter les résistances.",
        "Cheval : ramasser les crottins au pré, ne pas surcharger les parcelles, faire pâturer d'autres espèces (vaches, moutons) en alternance.",
        "Chiot, chaton, poulain : programme de vermifugation avec le vétérinaire.",
        "Vers visibles, ventre gonflé, amaigrissement, poil terne, diarrhée, coliques à répétition : vétérinaire."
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
        { nom: 'ESC Laboratoire – Equistressmix', interet: '10 plantes apaisantes (camomille, angélique, aubépine, eschscholtzia, houblon, mélisse, menthe poivrée…) avec magnésium et lithothamne.', note: 'Composition variable selon les revendeurs : lire l\'étiquette. Respecter le délai avant compétition.', source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/forme-bien-etre-cheval-plantes/stress-chevaux-plantes/equistress-stress-cheval/" },
        { nom: 'ESC Laboratoire – Zenpulse', interet: 'Décontraction et concentration avant le travail ou le concours (liquide).', note: '', source: "https://www.esclaboratoire.com/boutique/complements-alimentaires-enrichis-chevaux/comportement-chevaux/zenpulse-decontraction-concentration-cheval-de-sport/" },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Tryptophane", interet: "Stress et comportement agressif.", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/extraits-vegetaux-chevaux/stress-extraits-naturels/tryptophane-gestion-du-stress-et-comportement-agressif-cheval/" },
        { nom: "ESC Laboratoire – Escholtzia", interet: "Plante seule contre le stress et la nervosité.", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/forme-bien-etre-cheval-plantes/stress-chevaux-plantes/escholtzia-stress-et-nervosite-cheval-plante-pure/" },
        { nom: "ESC Laboratoire – Houblon", interet: "Plante seule contre le stress.", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/destockage/promotions/houblon-stress-et-irritabilite-cheval/" },
        { nom: "ESC Laboratoire – Verveine", interet: "Stress et digestion.", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/destockage/promotions/verveine/" },
        { nom: "ESC Laboratoire – Camomille matricaire", interet: "Stress et digestion.", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/forme-bien-etre-cheval-plantes/stress-chevaux-plantes/camomille-matricaire-cheval-stress/" },
        { nom: "ESC Laboratoire – Equistress Flash (seringue)", interet: "Stress ponctuel (transport, concours).", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/seringue-stress-et-anxiete-equistress-flash-esc-laboratoire-15ml/ef87e8d7-876e-4133-b6e3-2fc1df7f3d2f/novar" },
        { nom: "ESC Laboratoire – Macérat de bourgeon de figuier", interet: "Gemmothérapie, régulation nerveuse.", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/extraits-vegetaux-chevaux/gemmotherapie-cheval/macerats-de-bourgeon/macerat-de-bourgeon-de-figuier-gemmotherapie-cheval-stress-et-troubles-digestifs/" },
        { nom: "ESC Laboratoire – Macérat de bourgeon de tilleul", interet: "Gemmothérapie, stress.", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/extraits-vegetaux-chevaux/gemmotherapie-cheval/macerats-de-bourgeon/macerat-de-bourgeon-de-tilleul-gemmotherapie-cheval-stress-et-anxiete/" },
        { nom: "ESC Laboratoire – Shakemix", interet: "Mélange pour le cheval qui fait du head shaking.", note: "Head shaking : faire d'abord examiner par le vétérinaire. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/phytomix/shakemix-headshaking-cheval-melange-de-plantes/" },
        { nom: "ESC Laboratoire – Huile essentielle de lavande", interet: "Apaisement, en application externe.", note: "Huile essentielle : usage externe, toujours diluée, jamais près des yeux. Jamais chez le chat.", source: "https://www.esclaboratoire.com/boutique/destockage/promotions/huile-essentielle-de-lavande-cheval-stress-peau-insectes/" }
      ],
      vigilance: ['Changement brutal de comportement (agressivité, prostration) : chercher d\'abord une douleur.']
    },
    {
      id: 'poil',
      nom: 'Beauté du poil',
      type: 'autre',
      icone: '✨',
      resume: "Poil terne, sec, cassant, pellicules. Le poil est le reflet de l'alimentation, du foie et des parasites.",
      plantes: [
        { nom: 'Ortie', interet: 'Minéraux et silice : brillance et solidité du poil.', especes: 'chien, chat, cheval, bovin', precautions: 'Séchée.' },
        { nom: 'Huile de lin / de cameline', interet: 'Oméga-3 végétaux : poil brillant, peau souple.', especes: 'chien, cheval', precautions: "Introduire progressivement. Chez le chien et le chat, l'huile de poisson est mieux utilisée." },
        { nom: 'Spiruline', interet: 'Protéines, acides aminés soufrés et vitamines.', especes: 'chien, chat, cheval', precautions: '' },
        { nom: 'Bardane', interet: 'Draine la peau.', especes: 'chien, cheval', precautions: '' }
      ],
      complements: [
        { nom: 'Oméga-3 (huile de poisson)', interet: 'Peau souple, poil brillant.', note: '' },
        { nom: 'Levure de bière', interet: 'Vitamines B, biotine : qualité du poil.', note: '' },
        { nom: 'Biotine, zinc, cuivre', interet: 'Nécessaires à la fabrication du poil (kératine).', note: 'Cuivre : un poil qui « rouille » (noir qui roussit) peut signaler un manque.' },
        { especes: 'cheval', nom: 'Rééquilibrage zinc et cuivre (excès de fer)', interet: "Trop de fer (eau ou sol ferrugineux, foin riche en fer, CMV qui en ajoute) bloque l'absorption du zinc et du cuivre : poil terne ou qui roussit, corne fragile, peau qui cicatrise mal.", note: "Apporter zinc et cuivre SANS fer ajouté, avec 3 à 4 fois plus de zinc que de cuivre. Vérifier l'étiquette du CMV (Equicomplément contient du fer). Analyse du foin ou de l'eau pour confirmer." },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Huile de lin", interet: "État et brillance du poil.", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/complements-alimentaires-enrichis-chevaux/derme-epiderme-complements-alimentaires-enrichis-chevaux/brillance-du-poil/huile-de-lin/" },
        { nom: "ESC Laboratoire – Huile de chanvre vierge", interet: "Oméga-3 pour le poil et la peau.", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/extraits-vegetaux-chevaux/huiles-vegetales-extraits-naturels-chevaux/huile-de-chanvre-vierge-stress-et-irritations-cutanees-cheval/" },
        { nom: "ESC Laboratoire – Omega Boost", interet: "Reprise d'état et poil.", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/complements-alimentaires-enrichis-chevaux/derme-epiderme-complements-alimentaires-enrichis-chevaux/brillance-du-poil/omega-boost-cheval/" },
        { nom: "ESC Laboratoire – Actihair (crème)", interet: "Repousse du poil et des crins.", note: "Usage externe.", source: "https://www.esclaboratoire.com/boutique/black-week/actihair-cheval-repousse-du-poil-et-des-crins/" }
      ],
      vigilance: ["Poil terne malgré une bonne ration : vermifugation, dents (cheval), foie, maladie hormonale : à vérifier avec le vétérinaire."]
    },
    {
      id: 'demangeaisons',
      nom: 'Démangeaisons et dermite',
      type: 'autre',
      icone: '🐝',
      resume: "Animal qui se gratte, se frotte, se mordille. Dermite estivale du cheval (allergie aux piqûres de culicoïdes), allergies du chien et du chat. On cherche d'abord la cause : parasites, allergie, alimentation.",
      plantes: [
        { nom: 'Gaillet gratteron, pissenlit, bardane', interet: 'Drainage de la peau : démangeaisons, allergies, dermite estivale.', especes: 'cheval, chien', precautions: '' },
        { nom: 'Ortie', interet: 'Anti-allergique traditionnelle.', especes: 'chien, chat, cheval', precautions: 'Séchée.' },
        { nom: 'Plantain', interet: 'Anti-allergique.', especes: 'chien, chat, cheval', precautions: '' },
        { nom: 'Calendula (usage externe)', interet: 'Apaise et aide la peau abîmée à cicatriser.', especes: 'chien, chat, cheval', precautions: 'Usage externe, sur peau propre.' },
        { nom: 'Aloe vera (gel, usage externe)', interet: 'Apaise les zones irritées.', especes: 'chien, cheval', precautions: "Usage externe. Ne pas laisser lécher (le latex d'aloe est toxique)." }
      ],
      complements: [
        { nom: 'Oméga-3 (huile de poisson)', interet: "Diminuent l'inflammation de la peau : c'est le complément le mieux documenté contre les démangeaisons du chien.", note: 'Effet après 1 à 2 mois.' },
        { nom: 'Levure de bière, zinc', interet: 'Soutien de la barrière de la peau.', note: '' },
        { especes: 'cheval', nom: 'ESC Laboratoire – Equidermix', interet: '9 plantes (bardane, gaillet, ortie, pissenlit…), une algue et de la levure de bière : démangeaisons, allergies, dermite estivale.', note: '', source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/forme-bien-etre-cheval-plantes/epiderme-allergies-plantes/equidermix-allergie-cheval/" },
        { especes: 'cheval', nom: 'ESC Laboratoire – Dermaphyt+ (ex-Hippo Dermite)', interet: 'Plantes, algues et minéraux contre la dermite estivale.', note: '', source: "https://www.esclaboratoire.com/boutique/complements-alimentaires-enrichis-chevaux/derme-epiderme-complements-alimentaires-enrichis-chevaux/dermite-estivale-allergies/hippo-dermites/" },
        { especes: 'cheval', nom: 'ESC Laboratoire – Galemix', interet: 'Présenté pour les irritations cutanées du cheval.', note: "Composition à lire sur l'étiquette.", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/forme-bien-etre-cheval-plantes/epiderme-allergies-plantes/galemix-irritations-cutanees-cheval-melange-de-plantes/" },
        { especes: 'cheval', nom: 'ESC Laboratoire – Gaillet-gratteron (« Démangeaisons & allergies »)', interet: 'Plante seule.', note: '', source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/forme-bien-etre-cheval-plantes/epiderme-allergies-plantes/gaillet-gratteron/" },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Bardane", interet: "Plante seule contre les démangeaisons et les irritations.", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/forme-bien-etre-cheval-plantes/epiderme-allergies-plantes/bardane-irritations-peau-cheval/" },
        { nom: "ESC Laboratoire – Plantain", interet: "Irritations cutanées (et respiration).", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/forme-bien-etre-cheval-plantes/vieux-cheval-plantes/plantain-bronchite-cheval/" },
        { nom: "ESC Laboratoire – Bacticade", interet: "Soin anti-démangeaison.", note: "Usage externe. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/soins-externes-chevaux/derme-epiderme/dermite-estivale-demangeaisons-chevaux/bacticade/" },
        { nom: "ESC Laboratoire – Bacticrin (lotion)", interet: "Lotion purifiante.", note: "Usage externe.", source: "https://www.esclaboratoire.com/boutique/soins-externes-chevaux/derme-epiderme/soin-peau-cheval/bacticrin/" },
        { nom: "ESC Laboratoire – Cutaphyt (baume)", interet: "Blessures externes et irritations cutanées.", note: "Usage externe. Plaie profonde : vétérinaire.", source: "https://www.esclaboratoire.com/boutique/soins-externes-chevaux/derme-epiderme/soin-peau-cheval/cutaphyt-baume/" },
        { nom: "ESC Laboratoire – Hippoderm (baume ou spray)", interet: "Crevasses et irritations.", note: "Usage externe.", source: "https://www.esclaboratoire.com/boutique/soins-externes-chevaux/crevasses-gale-de-boue/hippoderm-baume-anti-crevasse-500ml/" },
        { nom: "ESC Laboratoire – Cicargile", interet: "Argile pour les irritations et petites plaies.", note: "Usage externe.", source: "https://www.esclaboratoire.com/boutique/soins-externes-chevaux/derme-epiderme/blessures-irritations-chevaux/cicargile/" },
        { nom: "ESC Laboratoire – Macérat huileux de calendula", interet: "Crevasses et irritations.", note: "Usage externe.", source: "https://www.esclaboratoire.com/boutique/extraits-vegetaux-chevaux/crevasses-et-irritations-extraits-naturels/macerat-huileux-calendula-crevasses-et-peau-irritee-cheval/" },
        { nom: "ESC Laboratoire – Argile jaune", interet: "Affections du paturon (gale de boue).", note: "Usage externe.", source: "https://www.esclaboratoire.com/boutique/extraits-vegetaux-chevaux/argiles-et-terres-extraits-naturels/argile-jaune-hygiene-cutanee-en-milieu-humide/" },
        { nom: "ESC Laboratoire – Huile de cade", interet: "Soin de la peau (démangeaisons, dermites).", note: "Usage externe.", source: "https://www.esclaboratoire.com/boutique/extraits-vegetaux-chevaux/huiles-vegetales-extraits-naturels-chevaux/huile-de-cade/huile-de-cade-500ml/" },
        { nom: "ESC Laboratoire – Huile de neem", interet: "Soin de la peau, éloigne les insectes.", note: "Usage externe.", source: "https://www.esclaboratoire.com/boutique/extraits-vegetaux-chevaux/huiles-vegetales-extraits-naturels-chevaux/huile-vegetale-de-neem-cheval-parasites-externes-purification/" },
        { nom: "ESC Laboratoire – Huile de coco / Coco Protect", interet: "Problèmes de peau, protection.", note: "Usage externe.", source: "https://www.esclaboratoire.com/boutique/extraits-vegetaux-chevaux/beurre-de-karite/huile-de-coco-problemes-de-peau-et-sabots-secs-cheval/" },
        { nom: "ESC Laboratoire – Beurre de karité", interet: "Soin de l'épiderme et des crevasses.", note: "Usage externe.", source: "https://www.esclaboratoire.com/boutique/destockage/promotions/beurre-de-karite/" },
        { nom: "ESC Laboratoire – Gel d'aloe vera", interet: "Hydratation de la peau.", note: "Usage externe.", source: "https://www.esclaboratoire.com/boutique/extraits-vegetaux-chevaux/aloe-vera/gel-aloe-vera/" },
        { nom: "ESC Laboratoire – Hydrolat de camomille", interet: "Irritations.", note: "Usage externe.", source: "https://www.esclaboratoire.com/boutique/destockage/promotions/hydrolat-de-camomille/" },
        { nom: "ESC Laboratoire – Huile essentielle de tea tree", interet: "Soin local de la peau.", note: "Huile essentielle : usage externe, toujours diluée, jamais près des yeux. Jamais chez le chat.", source: "https://www.esclaboratoire.com/boutique/destockage/promotions/huile-essentielle-de-tea-tree-cheval-purification/" }
      ],
      vigilance: [
        "Chien et chat : traiter d'abord les puces (animal ET maison), même si on n'en voit pas.",
        "Cheval à dermite : couverture anti-insectes, rentrer à l'aube et au crépuscule (heures des culicoïdes), éviter les prés humides.",
        "Plaies, croûtes, perte de poils par plaques, démangeaisons très fortes : vétérinaire (gale, teigne, allergie)."
      ]
    },
    {
      id: 'mue',
      nom: 'Mue',
      type: 'autre',
      icone: '🍂',
      resume: "Au printemps et à l'automne, l'animal renouvelle tout son poil : c'est un gros travail pour l'organisme (protéines, minéraux, foie). On soutient la pousse et on draine.",
      plantes: [
        { nom: 'Ortie', interet: 'Reminéralisante, soutient la pousse du nouveau poil.', especes: 'chien, chat, cheval, bovin', precautions: 'Séchée.' },
        { nom: 'Chardon-marie, artichaut, pissenlit', interet: 'Cure de drainage du foie au changement de saison.', especes: 'chien, cheval', precautions: 'Artichaut : pas en cas de calculs biliaires.' },
        { nom: 'Spiruline', interet: 'Protéines et acides aminés soufrés pour fabriquer le poil.', especes: 'chien, chat, cheval', precautions: '' },
        { nom: 'Huile de lin', interet: 'Oméga-3 : poil neuf brillant.', especes: 'chien, cheval', precautions: '' }
      ],
      complements: [
        { nom: 'Levure de bière, biotine, zinc, cuivre', interet: 'Matériaux du poil.', note: '' },
        { nom: 'MSM (soufre organique)', interet: 'Soufre pour la kératine.', note: '' },
        { especes: 'chat', nom: 'Pâte au malt', interet: "Évite les boules de poils pendant la mue.", note: 'Avec un brossage quotidien.' }
      ],
      vigilance: [
        "Cheval qui ne perd pas son poil d'hiver, poil long et bouclé, qui transpire beaucoup : penser au Cushing (voir la fiche), vétérinaire.",
        "Chien ou chat qui perd ses poils par plaques ou hors saison : vétérinaire (hormones, peau)."
      ]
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
        { nom: 'ESC Laboratoire – Equicomplément (CMV)', interet: 'Minéraux et vitamines naturels quand la ration est pauvre (foin seul).', note: 'Ne pas cumuler plusieurs CMV.', source: "https://www.esclaboratoire.com/boutique/complements-alimentaires-enrichis-chevaux/cheval-senior/forme-vitalite/equicomplement-fortifiant-cheval/" },
        { especes: 'cheval, chien', nom: 'Huile de foie de morue', interet: 'Vitamines A et D, reprise d\'état.', note: 'Ne pas cumuler avec un autre apport de vitamines A et D.' },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Piromix", interet: "Mélange pour les défenses immunitaires.", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/sante-convalescence-plantes-chevaux/immunite-plantes/piromix/" },
        { nom: "ESC Laboratoire – Fortimix", interet: "Mélange pour les défenses immunitaires.", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/forme-bien-etre-cheval-plantes/vieux-cheval-plantes/fortimix-immunite/" },
        { nom: "ESC Laboratoire – Échinacée", interet: "Plante seule pour les défenses immunitaires.", note: "En cures courtes. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/sante-convalescence-plantes-chevaux/immunite-plantes/echinacee-immunite-cheval/" },
        { nom: "ESC Laboratoire – Lapacho pur", interet: "Défenses immunitaires (et verrues).", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/forme-bien-etre-cheval-plantes/tonus-vitalite-plantes/lapacho-pur-defenses-immunitaires-verrues-cheval/" },
        { nom: "ESC Laboratoire – Propolis", interet: "Purification et immunité.", note: "Allergie aux produits de la ruche possible. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/destockage/promotions/propolis-cheval-purification-et-immunite/" },
        { nom: "ESC Laboratoire – Pollen d'abeilles pur", interet: "Vitalité et défenses immunitaires.", note: "Allergie aux produits de la ruche possible.", source: "https://www.esclaboratoire.com/boutique/destockage/promotions/pollen-dabeilles-100-pur-vitalite-et-defenses-immunitaires/" },
        { nom: "ESC Laboratoire – Éleuthérocoque", interet: "Défenses immunitaires et récupération.", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/performance-recuperation-plantes-cheval/recuperation-plantes/eleutherocoque-defenses-immunitaires-et-recuperation-cheval-plante-pure/" },
        { nom: "ESC Laboratoire – Réglisse", interet: "Inflammation et défenses immunitaires.", note: "Pas en cure longue ; prudence si problème cardiaque ou rénal. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/sante-convalescence-plantes-chevaux/digestion-plantes/reglisse-confort-respiratoire-cheval-plante-pure/" },
        { nom: "ESC Laboratoire – Vitamine C+ / Cynorrhodon", interet: "Fatigue et changements de saison.", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/complements-alimentaires-enrichis-chevaux/cheval-senior/forme-vitalite/vitamine-c/" },
        { nom: "ESC Laboratoire – Vitamine E+", interet: "Immunité et résistance à l'effort.", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/complements-alimentaires-enrichis-chevaux/cheval-senior/forme-vitalite/vitamine-e-systeme-immunitaire-et-resistance-a-leffort-cheval/" },
        { nom: "ESC Laboratoire – Graines de chia", interet: "Défenses immunitaires, digestion et muscles.", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/forme-bien-etre-cheval-plantes/etat-general-plantes/graines-de-chia-apport-en-nutriments-et-bien-etre-general-cheval/" }
      ],
      vigilance: ['Convalescence après opération : suivre d\'abord les consignes du vétérinaire.']
    },
    {
      id: 'fatigue',
      nom: 'Fatigue',
      type: 'autre',
      icone: '😴',
      resume: "Animal moins tonique, qui se fatigue vite au travail ou en promenade, après une maladie, une période chargée ou au changement de saison.",
      plantes: [
        { nom: 'Spiruline', interet: 'Fer, protéines, vitamines B : tonique général.', especes: 'chien, chat, cheval', precautions: '' },
        { nom: 'Éleuthérocoque (ginseng sibérien)', interet: "Plante « adaptogène » : aide à mieux supporter l'effort et le stress.", especes: 'chien, cheval', precautions: "Cures de 3 semaines maximum. Cheval de compétition : vérifier le règlement antidopage." },
        { nom: 'Ortie', interet: 'Reminéralisante, riche en fer.', especes: 'chien, chat, cheval, bovin', precautions: 'Séchée.' },
        { nom: 'Églantier (cynorrhodon)', interet: 'Riche en vitamine C.', especes: 'chien, cheval', precautions: '' }
      ],
      complements: [
        { nom: 'Vitamines B, levure de bière', interet: "Production d'énergie par le muscle.", note: '' },
        { nom: 'Magnésium', interet: 'Fatigue nerveuse et musculaire.', note: '' },
        { especes: 'chien, chat, cheval, bovin', nom: 'Vitamine E + sélénium', interet: 'Antioxydants du muscle.', note: 'Ne pas cumuler plusieurs produits au sélénium.' },
        { especes: 'cheval', nom: 'ESC Laboratoire – Récupération & fatigue', interet: 'Liquide pour le cheval fatigué ou après un effort intense.', note: '' },
        { especes: 'cheval', nom: 'ESC Laboratoire – Redpulse Booster', interet: "Présenté pour l'énergie avant l'effort.", note: "Lire la composition et le délai avant compétition.", source: "https://www.esclaboratoire.com/boutique/complements-alimentaires-enrichis-chevaux/muscles-cheval/recuperation-cheval/redpulse-booster-energie-performance-cheval-de-sport/" },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Top Mineral", interet: "Fatigue et soutien à l'effort.", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/complements-alimentaires-enrichis-chevaux/complements-enrichis-solides/top-mineral/" },
        { nom: "ESC Laboratoire – Extrafer", interet: "Effort et récupération (fer).", note: "Le fer en excès est nocif : seulement si un manque est probable. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/complements-alimentaires-enrichis-chevaux/muscles-cheval/recuperation-cheval/extrafer/" },
        { nom: "ESC Laboratoire – Algomax (avec spiruline)", interet: "Fatigue et forme.", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/destockage/promotions/algomax/" },
        { nom: "ESC Laboratoire – Spiruline", interet: "Effort et organisme.", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/forme-bien-etre-cheval-plantes/vieux-cheval-plantes/spiruline-effort-cheval/" },
        { nom: "ESC Laboratoire – Algues marines", interet: "Forme et vitalité.", note: "Riches en iode : ne pas cumuler plusieurs produits aux algues.", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/forme-bien-etre-cheval-plantes/etat-general-plantes/algues-marines-vitalite-cheval/" },
        { nom: "ESC Laboratoire – Phytomash", interet: "Hydratation et récupération.", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/friandises-chevaux/mash/phytomash-hydratation-et-recuperation-cheval/" },
        { nom: "ESC Laboratoire – Electrosea (eau de mer)", interet: "Transpiration abondante.", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/complements-alimentaires-enrichis-chevaux/fatigue-complements-alimentaires-enrichis-chevaux/electrosea-cheval-rehydratation-electrolytes-marins/" },
        { nom: "ESC Laboratoire – Hippotrolyte Flash (seringue)", interet: "Réhydratation rapide après l'effort.", note: "Toujours avec de l'eau à volonté.", source: "https://www.decathlon.fr/p/mp/rehydration-cheval-hippotrolyte-flash-esc-laboratoire-60ml/c5df356b-1781-4eb7-8ff3-fc7a79d31e7f/novar" }
      ],
      vigilance: [
        "Une fatigue qui dure plus de 2 à 3 semaines n'est pas « normale » : prise de sang chez le vétérinaire (anémie, infection, maladie de Lyme, piroplasmose…).",
        'Chez le cheval, une baisse de forme cache souvent une douleur (dos, pieds) ou des ulcères.'
      ]
    },
    {
      id: 'etat',
      nom: "Manque d'état",
      type: 'autre',
      icone: '⚖️',
      resume: "Animal trop maigre, qui n'arrive pas à prendre du poids, côtes visibles. Avant les compléments : vérifier dents, parasites, ration et ulcères.",
      plantes: [
        { nom: 'Fenugrec', interet: "Plante de référence pour l'appétit et la prise d'état.", especes: 'chien, cheval, bovin', precautions: 'Pas chez la jument gestante.' },
        { nom: 'Luzerne', interet: 'Énergie et protéines de qualité.', especes: 'cheval, bovin', precautions: 'Riche en calcium.' },
        { nom: 'Huile (lin, colza, cameline)', interet: "Énergie concentrée sans sucre ni amidon.", especes: 'chien, cheval', precautions: 'Augmenter très progressivement sur 2 à 3 semaines.' },
        { nom: 'Spiruline', interet: 'Protéines et micronutriments.', especes: 'chien, chat, cheval', precautions: '' }
      ],
      complements: [
        { nom: 'Levure de bière', interet: 'Appétit et vitamines B.', note: '' },
        { especes: 'cheval, chien, bovin', nom: 'Levure vivante', interet: 'Meilleure digestion des fibres : le cheval tire plus de son foin.', note: '' },
        { especes: 'cheval, chien', nom: 'Huile de foie de morue', interet: "Énergie et vitamines A et D pour la reprise d'état.", note: 'Ne pas cumuler avec un autre apport de vitamines A et D.' },
        { especes: 'cheval', nom: 'ESC Laboratoire – Equicomplément (CMV)', interet: 'Minéraux et vitamines quand la ration est pauvre.', note: '', source: "https://www.esclaboratoire.com/boutique/complements-alimentaires-enrichis-chevaux/cheval-senior/forme-vitalite/equicomplement-fortifiant-cheval/" },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Restormix", interet: "État général et prise de muscles.", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/forme-bien-etre-cheval-plantes/vieux-cheval-plantes/restormix/" },
        { nom: "ESC Laboratoire – Huile de foie de morue", interet: "Reprise d'état.", note: "Riche en vitamines A et D : ne pas dépasser la dose.", source: "https://www.esclaboratoire.com/boutique/extraits-vegetaux-chevaux/energie-et-fortifiants-extraits-naturels/huile-de-foie-de-morue/" },
        { nom: "ESC Laboratoire – Garlic Mix / Garlic Plus / ail semoule", interet: "Produits à l'ail présentés pour l'état général.", note: "À forte dose, l'ail abîme les globules rouges, chez le cheval aussi. JAMAIS chez le chien ni le chat.", source: "https://www.esclaboratoire.com/boutique/destockage/promotions/garlic-mix-vitalite-cheval/" }
      ],
      vigilance: [
        'Cheval : contrôle des dents (dentiste équin) et coproscopie avant tout.',
        'Amaigrissement malgré un bon appétit, ou perte de poids rapide : vétérinaire (parasites, ulcères, maladie chronique, Cushing chez le vieux cheval).',
        'Chat qui maigrit : souvent reins, thyroïde ou diabète, vétérinaire.'
      ]
    },
    {
      id: 'senior',
      nom: 'Senior',
      type: 'autre',
      icone: '👴',
      resume: "Animal âgé (cheval de plus de 18-20 ans, chien de plus de 8 ans, chat de plus de 10 ans) : articulations, digestion, dents, défenses et état général à soutenir.",
      plantes: [
        { nom: 'Harpagophytum, cassis', interet: 'Confort articulaire (voir la fiche Arthrose).', especes: 'chien, cheval', precautions: 'Harpagophytum : pas avec un AINS, pas si ulcère.' },
        { nom: 'Chardon-marie', interet: 'Soutien du foie, qui élimine moins bien avec l\'âge.', especes: 'chien, chat, cheval', precautions: '' },
        { nom: 'Ginkgo', interet: 'Circulation et oxygénation du cerveau (vieux chien un peu « perdu »).', especes: 'chien, cheval', precautions: 'Pas avec un anticoagulant, ni avant une chirurgie.' },
        { nom: 'Ortie, spiruline', interet: 'Minéraux, protéines, vitamines.', especes: 'chien, chat, cheval', precautions: '' }
      ],
      complements: [
        { nom: 'Oméga-3 (huile de poisson)', interet: 'Articulations, cerveau, peau, reins.', note: '' },
        { nom: 'Glucosamine, chondroïtine', interet: 'Cartilage (voir la fiche Arthrose).', note: '' },
        { nom: 'Antioxydants (vitamine E, vitamine C)', interet: 'Ralentissent le vieillissement des cellules.', note: '' },
        { especes: 'chien, chat, cheval, bovin', nom: 'Probiotiques', interet: 'Digestion moins efficace avec l\'âge.', note: '' },
        { especes: 'cheval', nom: 'ESC Laboratoire – Oldmix', interet: '« Vitalité et bien-être » du cheval âgé.', note: "Composition à lire sur l'étiquette.", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/forme-bien-etre-cheval-plantes/vieux-cheval-plantes/oldmix-chevaux-seniors/" },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Aubépine", interet: "Renfort cardiaque.", note: "Cheval âgé avec souffle ou fatigue anormale : examen cardiaque d'abord. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/destockage/promotions/aubepine/" }
      ],
      vigilance: [
        "Vieux cheval : dents tous les ans, aliment « senior » en mash si les dents s'usent, et dépistage du Cushing (voir la fiche).",
        'Vieux chat : bilan sanguin annuel (reins, thyroïde), il boit peu : alimentation humide.',
        'Vieux chien : bilan annuel ; une raideur au lever est souvent de l\'arthrose, pas « juste l\'âge ».'
      ]
    },
    {
      id: 'croissance',
      nom: 'Croissance',
      type: 'autre',
      icone: '🌱',
      resume: "Poulain, chiot, chaton, veau. Les os et les articulations se construisent : l'équilibre compte plus que la quantité. Trop d'énergie ou de calcium fait autant de dégâts que pas assez.",
      plantes: [
        { nom: 'Ortie', interet: 'Minéraux naturels en douceur.', especes: 'chien, cheval, bovin', precautions: 'Petites doses chez le jeune.' }
      ],
      complements: [
        { especes: 'cheval, bovin', nom: 'CMV « croissance » (calcium, phosphore, cuivre, zinc)', interet: 'Équilibre minéral pour des os et des articulations solides.', note: 'Adapté à la ration de base (foin, herbe).' },
        { especes: 'chien, chat', nom: 'Aliment « croissance » adapté à la taille', interet: "Chiot de grande race : croquettes « grande race croissance », qui limitent l'énergie et le calcium.", note: "JAMAIS de calcium en plus d'une croquette complète : risque de problèmes d'os et d'articulations." },
        { especes: 'cheval', nom: 'ESC Laboratoire – Galactomix', interet: "Pour la jument qui allaite (lait du poulain).", note: '', source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/forme-bien-etre-cheval-plantes/galactomix-lactation-juments-melange-de-plantes/" },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Top Foal", interet: "Minéraux et vitamines pour la croissance du poulain.", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/extraits-vegetaux-chevaux/composes-organiques-extraits-naturels/top-foal/" }
      ],
      vigilance: [
        "Poulain : trop de céréales et de protéines = croissance trop rapide et ostéochondrose. Suivi des aplombs par le maréchal dès les premiers mois.",
        "Jeune qui boite, articulation gonflée (« molette » chez le poulain), aplombs qui dévient : vétérinaire rapidement, c'est rattrapable seulement pendant la croissance.",
        'Pas de travail forcé ni de longues séances de sport avant la fin de la croissance.'
      ]
    },
    {
      id: 'vulve',
      nom: 'Déchirures de la vulve (vache, jument)',
      type: 'visceral',
      especes: ['bovin', 'cheval'],
      icone: '🩹',
      resume: "Petites déchirures de la vulve après un vêlage, un poulinage, une saillie ou un coup. La plupart cicatrisent bien si la zone reste propre ; on aide la cicatrisation et on surveille l'infection.",
      plantes: [
        { nom: 'Calendula (usage externe)', interet: 'Cicatrisant et apaisant, en crème ou en lotion sur la peau de la vulve.', especes: 'bovin, cheval', precautions: "Usage externe, sur la peau seulement, pas à l'intérieur du vagin. Zone propre." },
        { nom: 'Aloe vera (gel, usage externe)', interet: 'Apaise et aide la peau à se refermer.', especes: 'bovin, cheval', precautions: 'Gel pur, sans alcool ni parfum.' }
      ],
      complements: [
        { marque: '—', pour: 'Vache, cheval', nom: 'Vagisant', interet: 'Aide à la cicatrisation des déchirures de la vulve.', note: "Je l'utilise surtout chez la vache. Composition et mode d'emploi à vérifier sur l'étiquette." },
        { especes: 'bovin, cheval', nom: 'Zinc, vitamine C', interet: 'Participent à la cicatrisation de la peau et des muqueuses.', note: '' }
      ],
      vigilance: [
        "Déchirure profonde, qui saigne, ou qui touche l'anus ou le rectum (bouses ou crottins qui sortent par la vulve) : URGENCE vétérinaire, chirurgie.",
        "Gonflement important, écoulement malodorant, fièvre, vache ou jument abattue : infection, vétérinaire.",
        "Garder la queue propre (bandage de queue) et la zone sans crottins. Vulve mal refermée : le vétérinaire peut proposer une suture de Caslick pour protéger l'utérus.",
        "Après un vêlage ou un poulinage difficile, une vache ou une jument qui se déplace mal (bassin, sacrum) peut avoir besoin de l'ostéopathe, une fois le vétérinaire passé."
      ]
    },
    {
      id: 'jument',
      nom: 'Jument ovarienne / troubles hormonaux',
      type: 'autre',
      especes: ['cheval'],
      icone: '♀️',
      resume: "Jument « chaudière » : chaleurs marquées, irritable, couineuse, sensible au sanglage ou au flanc, comportement qui change avec les cycles.",
      plantes: [
        { nom: 'Gattilier (Vitex agnus-castus)', interet: "Plante de référence pour équilibrer le cycle et apaiser le comportement en chaleurs.", especes: 'cheval', precautions: "Pas chez la jument gestante ou allaitante. Pas avec le pergolide (traitement du Cushing). Cures de plusieurs semaines. Vérifier le règlement en compétition." },
        { nom: 'Mélisse', interet: 'Apaisante, calme les spasmes (douleurs liées au cycle).', especes: 'cheval', precautions: '' },
        { nom: 'Camomille', interet: 'Apaisante et anti-spasmodique.', especes: 'cheval', precautions: '' },
        { nom: 'Framboisier (feuilles)', interet: "Plante traditionnelle de l'utérus.", especes: 'cheval', precautions: 'Pas chez la jument gestante sans avis vétérinaire.' }
      ],
      complements: [
        { nom: 'Magnésium', interet: 'Jument tendue, nerveuse.', note: '' },
        { especes: 'cheval', nom: 'ESC Laboratoire – Gattilier « Ovaire et hormones jument »', interet: 'Gattilier en plante seule.', note: 'Mêmes précautions que le gattilier.', source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/forme-bien-etre-cheval-plantes/ovaires-juments-plantes/gattilier-ovaires-juments/" },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Oestropulse (liquide)", interet: "Équilibre hormonal de la jument ovarienne (gamme Propulse).", note: "Pas chez la jument gestante. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/complements-alimentaires-enrichis-chevaux/troubles-hormonaux/oestropulse-equilibre-hormonal-jument-ovarienne/" },
        { nom: "ESC Laboratoire – Achillée millefeuille", interet: "Troubles hormonaux et confort digestif.", note: "Pas chez la jument gestante. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/complement-chaleur-jument/achillee-millefeuille-tonique-general-et-troubles-hormonaux-cheval-plante-pure/" },
        { nom: "ESC Laboratoire – Macérat de bourgeon de framboisier", interet: "Gemmothérapie, régulation hormonale.", note: "Pas chez la jument gestante sans avis vétérinaire.", source: "https://www.esclaboratoire.com/boutique/extraits-vegetaux-chevaux/gemmotherapie-cheval/macerats-de-bourgeon/macerat-de-bourgeon-de-framboisier-gemmotherapie-cheval-regulation-hormonale/" }
      ],
      vigilance: [
        "Comportement d'étalon, agressivité permanente, chaleurs qui ne s'arrêtent pas : échographie chez le vétérinaire (tumeur de l'ovaire possible).",
        "Avant de mettre ça sur le compte des hormones : vérifier dos, selle, ulcères gastriques, qui donnent les mêmes signes (sensibilité au sanglage, irritabilité).",
        "Souvent bien soulagée en ostéopathie : bassin, sacrum, zone lombaire."
      ]
    },
    {
      id: 'cushing',
      nom: 'Cushing et syndrome métabolique (SME)',
      type: 'autre',
      especes: ['cheval'],
      icone: '⚠️',
      resume: "Cushing (PPID) : vieux cheval à poil long et bouclé, qui mue mal, transpire, fond du dos. SME : cheval « facile », gras, avec des dépôts de graisse (encolure, base de la queue). Les deux exposent à la FOURBURE.",
      plantes: [
        { nom: 'Gattilier', interet: "Très utilisé dans les produits « Cushing ». Les études ne montrent pas d'effet sur les hormones (ACTH), seulement parfois sur le confort (poil, sueur).", especes: 'cheval', precautions: "Ne remplace pas le pergolide, et peut le gêner : pas en même temps sans avis vétérinaire." },
        { nom: 'Cannelle', interet: "Usage traditionnel pour la sensibilité à l'insuline ; peu de preuves chez le cheval.", especes: 'cheval', precautions: 'Petites doses.' },
        { nom: 'Chardon-marie', interet: 'Soutien du foie, souvent surchargé chez le cheval gras.', especes: 'cheval', precautions: '' }
      ],
      complements: [
        { nom: 'Magnésium et chrome', interet: "Cités pour la sensibilité à l'insuline ; preuves faibles.", note: "Ne pas en attendre un effet sur le poids." },
        { nom: 'Antioxydants (vitamine E)', interet: "Le cheval Cushing a souvent un statut antioxydant bas.", note: '' },
        { especes: 'cheval', nom: 'ESC Laboratoire – Glucomix', interet: 'Algue, chardon-marie, cynorrhodon, fenugrec, pissenlit, bardane, myrtille, spiruline : cheval en surpoids ou à métabolisme difficile.', note: 'En plus du régime, jamais à la place.', source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/forme-bien-etre-cheval-plantes/etat-general-plantes/glucomix/" },
        { especes: 'cheval', nom: 'CMV « sans céréales »', interet: "Apporter les minéraux sans sucre ni amidon.", note: '' },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Cushmix", interet: "Mélange pour le système endocrinien du cheval atteint de Cushing.", note: "Ne remplace pas le traitement prescrit par le vétérinaire. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/sante-convalescence-plantes-chevaux/cushing/cushmix-systeme-endocrinien-et-rachitisme-cheval-melange-de-plantes/" }
      ],
      vigilance: [
        "Cheval qui se campe, a chaud aux pieds, pouls fort au paturon : FOURBURE, URGENCE vétérinaire.",
        "Diagnostic par prise de sang (ACTH pour le Cushing, insuline pour le SME). Le traitement du Cushing est un médicament (pergolide) prescrit par le vétérinaire.",
        "La base du SME : ration pauvre en sucres et amidon (foin trempé, pas de céréales, pas de mélasse), accès limité à l'herbe riche (printemps, automne, matin de gel), et du travail tous les jours.",
        'Tondre le cheval Cushing en été pour éviter qu\'il ait trop chaud.'
      ]
    },
    {
      id: 'yeux',
      nom: 'Yeux',
      type: 'autre',
      icone: '👁️',
      resume: "Yeux qui coulent, irrités par le vent, la poussière ou les mouches, petites conjonctivites. Les plantes servent à nettoyer et à soutenir ; un œil douloureux est toujours une urgence.",
      plantes: [
        { nom: 'Sérum physiologique', interet: "Le seul liquide à mettre dans un œil pour le rincer (dosettes stériles).", especes: 'chien, chat, cheval, bovin', precautions: 'Une dosette par œil, ne pas toucher l\'œil avec l\'embout.' },
        { nom: 'Euphraise, bleuet, camomille (compresses)', interet: "Usage traditionnel pour nettoyer le TOUR des yeux irrités.", especes: 'chien, chat, cheval', precautions: "Autour de l'œil seulement, infusion fraîche et filtrée, jamais dans un œil blessé." },
        { nom: 'Myrtille', interet: "Antioxydants (anthocyanes) pour la rétine.", especes: 'chien, cheval', precautions: '' }
      ],
      complements: [
        { nom: 'Lutéine, oméga-3, vitamine E', interet: "Antioxydants de l'œil, intéressants chez l'animal âgé.", note: '' },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Uvemix", interet: "Inflammation et affections oculaires.", note: "Œil fermé, qui coule ou trouble : vétérinaire en urgence. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/forme-bien-etre-cheval-plantes/vieux-cheval-plantes/uvemix-protection-oculaire-et-uveites-cheval-melange-de-plantes/" },
        { nom: "ESC Laboratoire – Blue Eye (soin des yeux)", interet: "Nettoyage du contour de l'œil.", note: "Usage externe.", source: "https://www.esclaboratoire.com/boutique/extraits-vegetaux-chevaux/hydrolats/blue-eye-soin-des-yeux/" }
      ],
      vigilance: [
        "Œil fermé, qui pleure beaucoup, rouge, douloureux, voile blanc ou bleu : URGENCE vétérinaire (ulcère de la cornée, uvéite). Rien dans l'œil avant.",
        "Cheval qui refait des crises d'œil (uvéite récurrente, « fluxion périodique ») : suivi vétérinaire, risque de cécité.",
        "Mouches au pré : masque anti-mouches pour le cheval."
      ]
    },
    {
      id: 'verrues',
      nom: 'Verrues et sarcoïdes',
      type: 'autre',
      icone: '🔘',
      resume: "Verrues (papillomes) du jeune cheval autour du nez et de la bouche, ou du jeune chien dans la gueule : elles partent seules en 1 à 3 mois. Les sarcoïdes du cheval sont différentes : ce sont des tumeurs de la peau, qu'il ne faut jamais irriter.",
      plantes: [
        { nom: 'Échinacée', interet: 'Soutien des défenses, qui font disparaître les papillomes.', especes: 'chien, cheval', precautions: 'Cures courtes. Pas en cas de maladie auto-immune.' },
        { nom: 'Thuya', interet: 'Plante traditionnelle des verrues.', especes: '', precautions: 'Plante TOXIQUE pour le chien, le chat, le cheval et le bovin : seulement en homéopathie ou dans un produit formulé.' },
        { nom: 'Chélidoine (usage externe)', interet: 'Usage traditionnel sur les verrues.', especes: '', precautions: "TOXIQUE pour le chien, le chat et le cheval par voie orale. Jamais sur une sarcoïde. À éviter là où l'animal se lèche." }
      ],
      complements: [
        { nom: 'Zinc, levure de bière', interet: 'Soutien de la peau et des défenses.', note: '' },
        { especes: 'cheval', nom: 'ESC Laboratoire – Sarcomix', interet: 'Mélange de plantes présenté pour les verrues et sarcoïdes.', note: 'Sarcoïde : diagnostic et suivi vétérinaires obligatoires.', source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/forme-bien-etre-cheval-plantes/epiderme-allergies-plantes/sarcomix-melange-de-plantes-verrues-et-sarcoides-cheval/" },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Teinture de thuya", interet: "Verrues et sarcoïdes.", note: "Thuya toxique par voie orale à forte dose. Sarcoïde qui grossit ou saigne : vétérinaire. Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/extraits-vegetaux-chevaux/teintures-meres-chevaux/teinture-de-thuya-verrues-et-sarcoides-cheval/" },
        { nom: "ESC Laboratoire – Sarcopur", interet: "Soin externe des verrues.", note: "Usage externe.", source: "https://www.esclaboratoire.com/boutique/soins-externes-chevaux/derme-epiderme/sarcopurs-sarcoides-cheval/" },
        { nom: "ESC Laboratoire – Lapacho pur", interet: "Défenses immunitaires et verrues.", note: "Composition et dose : voir l'étiquette.", source: "https://www.esclaboratoire.com/boutique/plantes-pures-chevaux/forme-bien-etre-cheval-plantes/tonus-vitalite-plantes/lapacho-pur-defenses-immunitaires-verrues-cheval/" }
      ],
      vigilance: [
        "Sarcoïde : NE JAMAIS gratter, couper, brûler ni mettre de produit irritant, elle peut grossir et se multiplier. Avis vétérinaire.",
        "Grosseur qui grandit, saigne, ou s'ulcère : vétérinaire.",
        "Ostéopathie : ne pas manipuler directement une sarcoïde."
      ]
    }
  ]
};

// ————————————————————————————————————————————————————————————————
// Pathologies locomotrices et posturales prises en charge en ostéopathie,
// rattachées à la fiche qui leur correspond : on les tape dans la recherche
// (« myosite », « dysplasie », « kissing spine »…) et la bonne fiche s'affiche.
// Exclues : ce qui relève seulement du vétérinaire ou du chirurgien
// (fractures, luxations à réduire, ruptures complètes non opérées, infections, tumeurs…).
// ————————————————————————————————————————————————————————————————
(function (F) {
  const T = id => F.troubles.find(t => t.id === id);
  // Reprend un élément existant (même texte, même lien) d'une autre fiche
  const reprendre = (id, liste, debut) => { const x = T(id)[liste].find(y => y.nom.startsWith(debut)); return x ? Object.assign({}, x) : null; };
  const garder = l => l.filter(Boolean);

  F.troubles.push({
    id: 'myosite',
    nom: 'Myosites et rhabdomyolyse',
    type: 'locomoteur',
    especes: ['cheval', 'chien', 'bovin'],
    icone: '🔥',
    resume: "Muscles douloureux, durs et raides, souvent pendant ou après l'effort : myosite, rhabdomyolyse d'effort (« coup de sang », « maladie du lundi »), PSSM. Les conseils visent la prévention des récidives et la récupération, une fois la crise passée et le vétérinaire consulté.",
    plantes: garder([
      reprendre('arthrose', 'plantes', 'Curcuma'),
      reprendre('arthrose', 'plantes', 'Harpagophytum'),
      reprendre('arthrose', 'plantes', 'Cassis'),
      reprendre('arthrose', 'plantes', 'Ortie'),
      { nom: 'Argile verte (externe)', interet: 'Cataplasme sur les masses musculaires douloureuses (fesses, dos), une fois la crise passée.', especes: 'tous', precautions: 'Sur peau saine. Retirer avant que l\'argile ne sèche complètement.' }
    ]),
    complements: garder([
      { especes: 'chien, cheval, bovin', nom: 'Vitamine E naturelle (+ sélénium)', interet: "Base de la prévention : protège la membrane des cellules musculaires. Souvent en carence chez le cheval au box sans herbe fraîche.", note: "Préférer la vitamine E naturelle (mieux absorbée). Sélénium : le faire doser par le vétérinaire avant d'en donner, il est toxique à forte dose." },
      { especes: 'cheval', nom: 'Huile végétale (colza, lin, soja)', interet: "Remplace une partie des céréales : de l'énergie sans amidon. Indispensable chez le cheval PSSM.", note: 'Introduire progressivement sur 2 à 3 semaines.' },
      { especes: 'cheval', nom: 'Acides aminés (lysine, méthionine, thréonine)', interet: 'Aident à reconstruire et entretenir le muscle, surtout en cas de PSSM.', note: '' },
      { especes: 'cheval, chien', nom: 'Électrolytes (sodium, potassium, chlorure)', interet: "Compensent les pertes de la transpiration, limitent les crampes et les récidives.", note: 'Toujours avec de l\'eau à volonté. Pierre à sel en libre-service.' },
      { nom: 'Magnésium', interet: 'Détente musculaire, chevaux nerveux et contractés.', note: '' },
      { especes: 'chien, cheval', nom: 'Oméga-3', interet: "Effet anti-inflammatoire de fond.", note: '' },
      reprendre('muscles', 'complements', 'ESC Laboratoire – Mag Max'),
      reprendre('muscles', 'complements', 'ESC Laboratoire – Hippotrolyte'),
      reprendre('muscles', 'complements', 'ESC Laboratoire – Lysine'),
      reprendre('muscles', 'complements', 'ESC Laboratoire – Récupération'),
      reprendre('immunite', 'complements', 'ESC Laboratoire – Vitamine E+')
    ]),
    vigilance: [
      "Cheval : crise (raide, transpire, refuse d'avancer, urine foncée) : arrêter tout de suite, ne pas le faire marcher, appeler le vétérinaire en urgence.",
      "Cheval : ration pauvre en amidon et en sucres (moins de céréales, foin de qualité à volonté), travail régulier tous les jours, sortie au pré, pas de repos complet au box, échauffement long au pas.",
      "Ostéopathie seulement à distance de la crise, quand le vétérinaire confirme que les enzymes musculaires sont revenues à la normale.",
      "Veau : faiblesse, raideur ou difficulté à téter (maladie du muscle blanc, carence en vitamine E et sélénium) : vétérinaire.",
      "Chien : douleurs musculaires et urine foncée après un gros effort (chasse, canicross, traîneau) : vétérinaire."
    ]
  });

  F.troubles.push({
    id: 'dos',
    nom: 'Dos, encolure et bassin',
    type: 'locomoteur',
    icone: '🔙',
    resume: "Dorsalgies, cervicalgies, lombalgies, bassin et sacro-iliaque, conflits des processus épineux (kissing spines), suivi de hernie discale ou de spondylose : en complément des séances d'ostéopathie.",
    plantes: garder([
      reprendre('arthrose', 'plantes', 'Harpagophytum'),
      reprendre('arthrose', 'plantes', 'Curcuma'),
      reprendre('arthrose', 'plantes', 'Reine des prés'),
      reprendre('arthrose', 'plantes', 'Cassis'),
      { nom: 'Arnica (gel ou huile, externe)', interet: 'Massage des muscles du dos et de l\'encolure, après un choc ou une séance.', especes: 'chien, cheval, bovin', precautions: "Usage externe seulement, sur peau saine, jamais par la bouche (sauf granules d'homéopathie). Chat : éviter, il se lèche." },
      { nom: 'Argile verte (externe)', interet: 'Cataplasme sur les zones tendues (dos, reins, encolure).', especes: 'tous', precautions: 'Sur peau saine.' }
    ]),
    complements: garder([
      { nom: 'Magnésium', interet: 'Détente des muscles du dos, animaux contractés ou nerveux.', note: '' },
      { especes: 'chien, chat, cheval', nom: 'Oméga-3', interet: "Effet anti-inflammatoire de fond, utile dans les douleurs chroniques du dos.", note: '' },
      { especes: 'chien, chat, cheval', nom: 'Vitamines B (B1, B6, B12)', interet: 'Soutien des nerfs quand la douleur irradie (sciatique, cervicalgie).', note: '' },
      { especes: 'chien, chat, cheval', nom: 'MSM (soufre organique)', interet: 'Confort articulaire de la colonne (spondylose, arthrose vertébrale).', note: '' },
      reprendre('arthrose', 'complements', 'ESC Laboratoire – Harpago Protect'),
      reprendre('muscles', 'complements', 'ESC Laboratoire – Mag Max')
    ]),
    vigilance: [
      "Chien, chat : douleur vive, cri au toucher, dos voûté, pattes qui traînent ou se croisent, paralysie : urgence vétérinaire (hernie discale grave).",
      "Hernie discale : ostéopathie seulement après le diagnostic du vétérinaire, en dehors de la phase aiguë.",
      "Après une chute ou un choc : radio chez le vétérinaire avant la séance, pour écarter une fracture.",
      "Cheval : douleur de dos récente : faire vérifier la selle, les dents et les pieds (maréchal).",
      "Chat : peau du dos qui ondule, se mord le dos ou la queue (hyperesthésie) : bilan vétérinaire."
    ]
  });

  F.troubles.push({
    id: 'neuro',
    nom: 'Troubles neuromusculaires (cheval)',
    type: 'locomoteur',
    especes: ['cheval'],
    icone: '⚡',
    resume: "Wobbler, shivering, harper : troubles de la coordination ou mouvements anormaux des membres. Toujours après un diagnostic vétérinaire. L'ostéopathie accompagne le confort et les compensations, les compléments soutiennent nerfs et muscles.",
    plantes: garder([
      reprendre('arthrose', 'plantes', 'Curcuma'),
      reprendre('arthrose', 'plantes', 'Harpagophytum'),
      reprendre('arthrose', 'plantes', 'Cassis')
    ]),
    complements: garder([
      { especes: 'cheval', nom: 'Vitamine E naturelle', interet: "Antioxydant des nerfs et des muscles : base du soutien dans les troubles neurologiques (wobbler, shivering).", note: "Forme naturelle, à forte dose seulement sur conseil vétérinaire (dosage sanguin possible)." },
      { especes: 'cheval', nom: 'Vitamines B (B1, B12)', interet: 'Soutien du système nerveux.', note: '' },
      { especes: 'cheval', nom: 'Magnésium', interet: 'Détente musculaire, utile en cas de harper et de contractions anormales.', note: '' },
      { especes: 'cheval', nom: 'Oméga-3', interet: 'Effet anti-inflammatoire de fond (encolure du wobbler).', note: '' },
      { especes: 'cheval', nom: 'Huile végétale à la place des céréales', interet: "Certains chevaux shivering vont mieux avec une ration pauvre en amidon, comme pour la PSSM.", note: 'Introduire progressivement.' },
      reprendre('immunite', 'complements', 'ESC Laboratoire – Vitamine E+'),
      reprendre('muscles', 'complements', 'ESC Laboratoire – Mag Max')
    ]),
    vigilance: [
      "Cheval : troubles de l'équilibre ou de la coordination apparus brutalement (titube, croise les membres, tombe) : vétérinaire en urgence (atteinte nerveuse, infection comme l'herpès).",
      "Cheval wobbler : diagnostic par le vétérinaire (radio, myélographie). Cheval qui trébuche : dangereux à monter. Ostéopathie douce, jamais de manipulation forcée de l'encolure.",
      "Cheval harper : le « harper australien » vient d'une plante du pré (porcelle enracinée, qui ressemble au pissenlit) : retirer le cheval de la pâture et prévenir le vétérinaire. Le plus souvent, il récupère en quelques mois.",
      "Cheval shivering : maladie qui évolue lentement. Travail régulier tous les jours, sortie au pré, éviter les longues périodes au box. Ferrure avec patience (le maréchal doit être prévenu)."
    ]
  });

  // [nom de la pathologie, espèces, fiche]
  const P = [
    // Muscles
    ['Myosite', 'cheval, chien, bovin', 'myosite'],
    ["Rhabdomyolyse d'effort (coup de sang, maladie du lundi, myoglobinurie)", 'cheval, chien', 'myosite'],
    ['PSSM (myopathie à stockage de polysaccharides)', 'cheval', 'myosite'],
    ['Myopathie (maladie du muscle blanc) du veau', 'bovin', 'myosite'],
    ['Contractures musculaires', 'cheval, chien, chat, bovin', 'muscles'],
    ['Crampes', 'cheval, chien, bovin', 'muscles'],
    ['Courbatures après l\'effort', 'cheval, chien', 'muscles'],
    ['Élongation, déchirure musculaire légère', 'cheval, chien, chat', 'muscles'],
    ['Queue morte, queue froide (chien de sport)', 'chien', 'muscles'],
    ['Amyotrophie, fonte musculaire', 'cheval, chien, chat', 'preparation'],
    ['Accrochement de la rotule (fixation dorsale de la rotule)', 'cheval', 'preparation'],
    ['Reprise du travail après un arrêt', 'cheval, chien', 'preparation'],
    // Dos, encolure, bassin
    ['Dorsalgie, mal de dos', 'cheval, chien, chat, bovin', 'dos'],
    ['Cervicalgie, raideur de l\'encolure, torticolis', 'cheval, chien, chat, bovin', 'dos'],
    ['Lombalgie, douleur des reins', 'cheval, chien, chat, bovin', 'dos'],
    ['Douleur sacro-iliaque, bassin bloqué', 'cheval, chien, chat, bovin', 'dos'],
    ['Kissing spines (conflit des processus épineux)', 'cheval', 'dos'],
    ['Douleur de garrot, problème de selle', 'cheval', 'dos'],
    ['Dysfonction de l\'ATM (mâchoire)', 'cheval, chien, chat', 'dos'],
    ['Hernie discale (après diagnostic vétérinaire, hors phase aiguë)', 'chien, chat', 'dos'],
    ['Suivi après opération de hernie discale', 'chien, chat', 'dos'],
    ['Spondylose, arthrose vertébrale', 'chien, chat, cheval', 'dos'],
    ['Syndrome de la queue de cheval (lombo-sacré)', 'chien', 'dos'],
    ['Sciatique, névralgie', 'chien, cheval', 'dos'],
    ['Hyperesthésie féline (après bilan vétérinaire)', 'chat', 'dos'],
    ['Suites de chute ou de choc (après radio)', 'cheval, chien, chat, bovin', 'dos'],
    ['Compensations après amputation', 'chien, chat', 'dos'],
    ['Asymétrie, latéralité marquée, déséquilibre postural', 'cheval, chien', 'dos'],
    // Articulations
    ['Arthrose', 'cheval, chien, chat, bovin', 'arthrose'],
    ['Raideur au lever, boiterie à froid', 'cheval, chien, chat, bovin', 'arthrose'],
    ['Dysplasie de la hanche (prise en charge médicale ou après opération)', 'chien, chat', 'arthrose'],
    ['Dysplasie du coude', 'chien', 'arthrose'],
    ['Éparvin (arthrose du jarret)', 'cheval', 'arthrose'],
    ['Forme (arthrose du paturon ou de la couronne)', 'cheval', 'arthrose'],
    ['Arthrose du boulet', 'cheval', 'arthrose'],
    ['Syndrome naviculaire, podotrochléose', 'cheval', 'arthrose'],
    ['Arthrite chronique (hors infection)', 'cheval, chien, chat, bovin', 'arthrose'],
    ['Ostéochondrose, OCD (forme non opérée ou après opération)', 'cheval, chien', 'croissance'],
    ['Défauts d\'aplombs du jeune', 'cheval, chien, bovin', 'croissance'],
    ['Suites de mise bas difficile chez le jeune (poulain, veau, chiot)', 'cheval, bovin, chien', 'croissance'],
    ['Raideurs de l\'animal âgé', 'cheval, chien, chat, bovin', 'senior'],
    // Tendons, ligaments
    ['Tendinite', 'cheval, chien, bovin', 'tendons'],
    ['Desmite (ligament suspenseur du boulet)', 'cheval', 'tendons'],
    ['Entorse, foulure', 'cheval, chien, chat, bovin', 'tendons'],
    ['Tendinite du biceps, douleur d\'épaule', 'chien', 'tendons'],
    ['Suivi après opération du ligament croisé', 'chien, chat', 'tendons'],
    ['Rupture partielle du ligament croisé (prise en charge médicale)', 'chien', 'tendons'],
    ['Luxation de la rotule (grade léger, ou après opération)', 'chien, chat', 'tendons'],
    ['Molettes, vessigons (distensions synoviales)', 'cheval', 'engorgement'],
    ['Œdème des membres, jambes engorgées', 'cheval', 'engorgement'],
    // Pieds
    ['Fourbure chronique (suivi, avec vétérinaire et maréchal)', 'cheval', 'sabots'],
    ['Boiterie d\'origine du pied (après bilan)', 'cheval', 'sabots'],
    ['Seimes, corne fragile', 'cheval', 'sabots'],
    ['Boiteries de la vache (non infectieuses)', 'bovin', 'onglons'],
    ['Fourbure de la vache, ulcère de sole (suivi)', 'bovin', 'onglons'],
    ['Paralysie du nerf obturateur après vêlage (suivi)', 'bovin', 'velage'],
    ['Difficulté à se relever après vêlage (après bilan vétérinaire)', 'bovin', 'velage'],
    ['Bassin douloureux après vêlage', 'bovin', 'velage'],
    // Boiteries et allures
    ['Boiterie de compensation', 'cheval, chien, chat, bovin', 'muscles'],
    ['Irrégularité d\'allure, cheval qui se désunit', 'cheval', 'dos'],
    ['Baisse de performance sportive', 'cheval, chien', 'preparation'],
    // Neuromusculaire (cheval)
    ['Wobbler (compression de la moelle épinière au niveau de l\'encolure, après diagnostic)', 'cheval', 'neuro', 'wobler wobbler syndrome'],
    ['Ataxie, incoordination (après diagnostic vétérinaire)', 'cheval', 'neuro'],
    ['Shivering (tremblements, membre postérieur relevé en reculant)', 'cheval', 'neuro', 'shiver chivering'],
    ['Harper (éparvin sec, harper australien)', 'cheval', 'neuro', 'arper stringhalt'],
    // Tendons et entorses du cheval
    ['Tendinite des fléchisseurs (tendon fléchisseur superficiel ou profond)', 'cheval', 'tendons'],
    ['Entorse du boulet', 'cheval', 'tendons']
  ];
  P.forEach(([nom, esp, id, alias]) => {
    const t = T(id); if (!t) return;
    // alias : autres orthographes trouvées par la recherche, non affichées
    (t.pathologies = t.pathologies || []).push({ nom, alias: alias || '', especes: esp.split(',').map(s => s.trim()) });
  });
})(window.FICHES_CONSEILS);
