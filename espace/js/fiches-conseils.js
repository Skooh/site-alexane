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
        { nom: 'ESC Laboratoire – Chondro+ (cheval)', interet: 'Glucosamine, chondroïtine et MSM, avec boswellia, ortie, curcuma, lithothamne et vitamine C.', note: "Fabricant : 25 g/j pendant 7 à 10 jours puis 12,5 g/j au moins 6 semaines (cheval de 550 kg).", source: "https://www.decathlon.fr/p/mp/renfort-and-souplesse-articulaire-chondro-esc-laboratoire-500g/8fb6dbfb-6d61-4837-831d-5ebc30c8e668/novar" },
        { nom: 'ESC Laboratoire – Arthropulse (cheval de sport)', interet: 'Granulés au curcuma, boswellia, ortie, algue et oméga-3 (lin).', note: 'Pour le cheval qui travaille.', source: "https://www.decathlon.fr/p/mp/renforcement-articulation-cheval-de-sport-arthropulse-esc-laboratoire-pro-pulse/71a6154a-0fb5-4c9b-ad4b-e99d2235980e/novar" },
        { nom: 'ESC Laboratoire – Harpago Protect (liquide)', interet: "Harpagophytum en teinture mère, avec jus d'aloe vera pour protéger l'estomac.", note: 'Seringue buccale. Mêmes précautions que l\'harpagophytum (antidopage).', source: "https://www.decathlon.fr/p/mp/harpago-protect-raideur-articulaire-esc-laboratoire/35660bd9-f131-4c5c-b955-2d58baed0fab/novar" },
        { nom: 'ESC Laboratoire – Arthromix / Harpagophytum en plante', interet: "Mélange de plantes articulaires, ou harpagophytum seul.", note: '', source: "https://www.decathlon.fr/p/mp/arthromix-articulations-esc-laboratoire/f6bd13bf-e96e-471b-aa33-c83274c2d321/novar" },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Glucosamine pure", interet: "Glucosamine seule, pour le cartilage.", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/glucosamine-pure-cartilage-esc-laboratoire/0b70837b-e7e4-46a9-bbd6-8b4ab5e170bd/novar" },
        { nom: "ESC Laboratoire – Chondroïtine pure", interet: "Chondroïtine seule, pour l'articulation et la locomotion.", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/chondroitine-pure-articulation-et-locomotion-esc-laboratoire/e102fcdb-6bf6-457d-ba0b-f5aaf3bfe715/novar" },
        { nom: "ESC Laboratoire – Acide hyaluronique +", interet: "Acide hyaluronique pour la lubrification de l'articulation.", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/complement-alimentaire-acide-hyaluronique-articulations-esc-laboratoire/847d6490-ae69-48a2-a291-ccd4112d235f/novar" },
        { nom: "ESC Laboratoire – Hippo Articulations", interet: "Mélange pour le confort articulaire.", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/complement-alimentaire-hippo-articulations-articulation-esc-laboratoire/35e9f522-f8d8-4352-a489-0af9e1e94aa7/novar" },
        { nom: "ESC Laboratoire – Arthroconfort", interet: "Mélange pour le confort articulaire.", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/arthroconfort-articulation-esc-laboratoire/dab1aa80-7e25-44d8-9ae3-749578992270/novar" },
        { nom: "ESC Laboratoire – Curcuma Flex (liquide)", interet: "Curcuma associé au MSM, pour la souplesse articulaire.", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/souplesse-articulaire-curcuma-msm-curcuma-flex-esc-laboratoire-1l/edee4c70-684f-4cd8-a5dd-c8a13d6a2643/novar" },
        { nom: "ESC Laboratoire – Curcuma", interet: "Curcuma seul, anti-inflammatoire.", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/curcuma-esc-laboratoire/7d0a7333-3af4-489a-a63f-762ea3e2a1c6/novar" },
        { nom: "ESC Laboratoire – Boswellia serrata pure", interet: "Résine de boswellia, articulations (et respiration).", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/boswellia-serrata-articulation-et-respiration-esc-laboratoire/6dc1d6de-2db5-4658-a673-c4729ff1dba0/novar" },
        { nom: "ESC Laboratoire – Reine des prés", interet: "Plante seule pour les raideurs articulaires.", note: "Positive au contrôle antidopage. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/reine-des-pres-raideur-articulation-esc-laboratoire/adcfa6d1-9b42-41c3-bb1f-3e9c1e7d033c/novar" },
        { nom: "ESC Laboratoire – Saule blanc", interet: "Plante seule pour la souplesse articulaire.", note: "Positif au contrôle antidopage. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/souplesse-articulaire-saule-blanc-esc-laboratoire-1kg/97ed205b-c17f-42ca-b2e3-fa42311fdce6/novar" },
        { nom: "ESC Laboratoire – Cassis", interet: "Feuilles de cassis, articulations.", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/cassis-articulation-esc-laboratoire/2f4a2455-6042-4b50-8396-305560911f20/novar" },
        { nom: "ESC Laboratoire – Prêle des champs", interet: "Plante seule (silice) pour les articulations et les raideurs.", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/articulations-et-raideurs-prele-des-champs-esc-laboratoire-1kg/57a90f25-8617-4248-806c-e5371df827d5/novar" },
        { nom: "ESC Laboratoire – Bambou", interet: "Silice de bambou, pour les raideurs.", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/bambou-raideur-esc-laboratoire/f1c7f7c5-8c01-43aa-aa44-ea922c3c3d77/novar" },
        { nom: "ESC Laboratoire – Macérat de bourgeon de cassis", interet: "Gemmothérapie, articulations.", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/gemmotherapie-articulations-macerat-de-bourgeon-de-cassis-60ml/fb3f6996-79d2-4d37-b7b7-d9ad14d7f5e1/novar" }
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
        { nom: 'ESC Laboratoire – Collagène marin pur', interet: 'Soutien des tendons.', note: '', source: "https://www.decathlon.fr/p/mp/collagene-marin-pur-soutien-tendons-esc-laboratoire/e96310fa-c52a-4dc7-8ad4-25f92b6f37a2/novar" },
        { nom: 'ESC Laboratoire – Centella asiatica', interet: 'Tendons et ligaments, en plante seule.', note: '', source: "https://www.decathlon.fr/p/mp/centella-asiatica-pur-tendons-et-ligaments-esc-laboratoire/bc77a7a8-7ba5-4dfd-8582-071260f3ce3a/novar" },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Tendomix", interet: "Mélange de plantes pour soutenir tendons et ligaments.", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/soutien-tendons-and-ligaments-tendomix-esc-laboratoire-1kg/5f2cc107-91cb-4659-9ba8-0b9bbc80c0ad/novar" },
        { nom: "ESC Laboratoire – Traumaphyt (gel)", interet: "Soin externe pour la récupération des tendons.", note: "Usage externe. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/recuperation-tendons-traumaphyt-esc-laboratoire-300ml/c1313bc8-6b39-407e-a3b3-2e22048ef9ad/novar" },
        { nom: "ESC Laboratoire – Teinture d'arnica", interet: "Coups et contusions, en application externe.", note: "Usage externe, jamais sur une plaie ouverte. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/coups-and-contusions-teinture-d-arnica-esc-laboratoire-250ml/553d8bc2-f418-484d-a714-e8478d2df08b/novar" },
        { nom: "ESC Laboratoire – Macérat huileux d'arnica", interet: "Massage et récupération.", note: "Usage externe, jamais sur une plaie ouverte.", source: "https://www.decathlon.fr/p/mp/massage-et-recuperation-macerat-d-arnica-esc-laboratoire-250ml/f93f1722-d25b-4955-8a2c-b7af1d8ce80c/novar" }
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
        { nom: 'ESC Laboratoire – Zenpulse', interet: 'Décontraction et concentration du cheval de sport (liquide).', note: 'Voir aussi la fiche Stress.', source: "https://www.decathlon.fr/p/mp/decontraction-et-concentration-cheval-de-sport-zenpulse-esc-laboratoire-pro/bd2a4b99-e40c-40c6-979b-7baace93be2d/novar" },
        { nom: 'ESC Laboratoire – Hippotrolyte (électrolytes)', interet: 'Réhydratation après transpiration.', note: 'Eau à volonté.', source: "https://www.decathlon.fr/p/mp/rehydratation-cheval-hippotrolyte-esc-laboratoire-500ml/6137e766-e2a5-45ad-bba5-e698c0fcd251/novar" },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Mag Max", interet: "Défatigant musculaire (magnésium).", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/mag-max-defatiguant-musculaire-esc-laboratoire/affaece7-0cde-4b54-ac14-b393d4483dfc/novar" },
        { nom: "ESC Laboratoire – Chlorure de magnésium", interet: "Récupération musculaire, aide aussi contre le stress.", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/magnesium-chlorure-recuperation-musculaire-et-stress-esc-laboratoire/df08159a-b8ca-41da-a04b-552006805a33/novar" },
        { nom: "ESC Laboratoire – Equiprotemix", interet: "Mélange pour la masse musculaire.", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/equiprotemix-muscles-esc-laboratoire/7f0d0a4a-572d-4bd4-93b5-08bf217376e1/novar" },
        { nom: "ESC Laboratoire – Muscle +", interet: "Soutien de la musculation.", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/muscle-musculation-esc-laboratoire/5fbe0a18-9a5b-420a-b3fd-471d3f9103aa/novar" },
        { nom: "ESC Laboratoire – Lysine +", interet: "Acide aminé pour l'effort et le développement musculaire.", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/soutien-de-l-effort-et-developpement-musculaire-lysine-esc-laboratoire-500g/6b3a1cef-470c-4215-b736-c33427bf0eb8/novar" },
        { nom: "ESC Laboratoire – Ice Relax (gel rafraîchissant)", interet: "Gel froid après l'effort.", note: "Usage externe.", source: "https://www.decathlon.fr/p/mp/gel-rafraichissant-cheval-ice-relax-esc-laboratoire-300ml/04b9666b-0ebf-4144-b059-3542d358fcd4/novar" },
        { nom: "ESC Laboratoire – Huile essentielle de gaulthérie", interet: "Massage des muscles et articulations après l'effort.", note: "Huile essentielle : usage externe, toujours diluée, jamais près des yeux. Jamais chez le chat. Positive au contrôle antidopage (salicylés).", source: "https://www.decathlon.fr/p/mp/huile-essentielle-de-gaultherie-esc-laboratoire-10ml/20139131-baf7-4381-9228-93f0c54d1ca5/novar" }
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
        { nom: 'ESC Laboratoire – Hippobiotine', interet: 'Biotine, vitamines, minéraux et oligo-éléments pour la corne (liquide, dans l\'eau de boisson).', note: 'Fabricant : 15 ml/j pour un cheval de 550 kg. Cure de plusieurs mois.', source: "https://www.decathlon.fr/p/mp/protection-sabots-source-de-biotine-hippobiotine-esc-laboratoire-500ml/077a00b0-a25e-42f8-8f53-2153c9c984ba/novar" },
        { nom: 'ESC Laboratoire – Hyper Sport Biotine 3000', interet: 'Biotine pour le cheval de sport.', note: 'Lire la dose sur l\'étiquette.', source: "https://www.decathlon.fr/p/mp/hyper-sport-biotine-3000-esc-laboratoire/101d45dc-8e49-435a-98f3-fb914c3e7651/novar" },
        { nom: 'ESC Laboratoire – Equicomplément (CMV)', interet: 'Minéraux et vitamines pour équilibrer une ration au foin seul.', note: 'Ne pas cumuler avec un autre CMV.', source: "https://www.decathlon.fr/p/mp/equicomplement-cmv-forme-esc-laboratoire/8352ed0c-da24-4807-be7c-6dd44e66945d/novar" },
        { nom: 'ESC Laboratoire – Huile de ricin « Sabots & peau »', interet: 'Soin externe de la corne sèche.', note: 'Usage externe.', source: "https://www.decathlon.fr/p/mp/sabots-and-peau-huile-de-ricin-esc-laboratoire-250ml/f7b933e3-6bd6-4a19-8b3d-d3947985e7e3/novar" },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Hippercorne", interet: "Soin régénérant de la corne.", note: "Usage externe. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/soin-regenerant-sabots-cheval-hippercorne-esc-laboratoire-1l/1eb09b79-c90c-4745-8e19-4b1384c7f865/novar" },
        { nom: "ESC Laboratoire – Onguent au laurier (blond ou noir)", interet: "Entretien courant du sabot.", note: "Usage externe.", source: "https://www.decathlon.fr/p/mp/entretien-sabot-cheval-onguent-au-laurier-blond-esc-laboratoire-1l/c8dc5d29-005e-463c-95eb-70944939d86e/novar" },
        { nom: "ESC Laboratoire – Onguent Nutrition", interet: "Soin nourrissant pour la corne sèche.", note: "Usage externe.", source: "https://www.decathlon.fr/p/mp/soin-nourrissant-corne-seche-onguent-nutrition-esc-laboratoire-1l/ebc270e3-03f5-4d08-8583-65d12994b0af/novar" },
        { nom: "ESC Laboratoire – Onguent protection intersaison", interet: "Protège le sabot lors des changements de saison.", note: "Usage externe.", source: "https://www.decathlon.fr/p/mp/onguent-protection-intersaison-esc-laboratoire-3l/ab085893-2e62-4a85-9aee-c3d826e7ec36/novar" },
        { nom: "ESC Laboratoire – Huile de laurier", interet: "Corne, soles et fourchettes.", note: "Usage externe.", source: "https://www.decathlon.fr/p/mp/corne-soles-et-fourchettes-cheval-huile-de-laurier-esc-laboratoire-200ml/b108afcf-e328-4a22-b781-9ef89e2ba93a/novar" },
        { nom: "ESC Laboratoire – Hoof Clean Lotion", interet: "Lotion pour les fourchettes abîmées.", note: "Usage externe. Fourchette qui sent mauvais ou suinte : maréchal ou vétérinaire.", source: "https://www.decathlon.fr/p/mp/hoof-clean-lotion-fourchettes-abimees-esc-laboratoire/a89dd9cc-b802-4e66-966c-8cf2c81435c8/novar" },
        { nom: "ESC Laboratoire – Goudron végétal", interet: "Protection et assainissement de la sole et de la fourchette.", note: "Usage externe.", source: "https://www.decathlon.fr/p/mp/goudron-vegetal-origine-france-esc-laboratoire-500ml/8a74d421-c01d-4004-8465-a2ebcc2eba52/novar" },
        { nom: "ESC Laboratoire – Pedimix", interet: "Mélange pour le sabot, par voie orale.", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/pedimix-sabot-esc-laboratoire/c8ebd5a5-d9e8-4906-ac8e-016b797bb8ff/novar" },
        { nom: "ESC Laboratoire – Pediclay", interet: "Argile pour le soin du pied.", note: "Usage externe. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/pediclay-esc-laboratoire/8094cecf-9df6-471e-b8eb-6d8587050ba2/novar" }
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
        { especes: 'cheval', nom: 'ESC Laboratoire – Lymphanmix', interet: "8 plantes drainantes (artichaut, pissenlit, chrysantellum, aubépine, gaillet, ginkgo, marron d'Inde, mélilot).", note: 'Fabricant : déconseillé à la jument gestante ou allaitante et au poulain.', source: "https://www.decathlon.fr/p/mp/lymphanmix-engorgement-tendons-et-drainage-esc-laboratoire/d20b5247-7980-4120-a61c-19f8d4317514/novar" },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Mélilot", interet: "Plante seule contre l'engorgement des membres.", note: "Mélilot moisi : toxique (coumarines). Pas avec un anticoagulant. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/engorgement-melilot-esc-laboratoire-1kg/4c3bff85-4179-4d78-9004-d34572683a6f/novar" },
        { nom: "ESC Laboratoire – Chrysantellum americanum", interet: "Plante seule contre les engorgements.", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/chrysantellum-americanum-engorgements-esc-laboratoire/dec088a2-4095-4b38-aa60-e403be60fa88/novar" },
        { nom: "ESC Laboratoire – Marron d'Inde", interet: "Circulation et engorgement.", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/engorgement-and-circulation-marron-d-inde-esc-laboratoire-500g/0ecd21df-7518-4875-929d-844626659e76/novar" },
        { nom: "ESC Laboratoire – Macérat de bourgeon de vigne rouge", interet: "Gemmothérapie, engorgement et circulation.", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/gemmotherapie-engorgement-macerat-de-bourgeon-de-vigne-rouge-esc-laboratoire/cae2aceb-f68c-40f4-93d7-b8634928b0aa/novar" },
        { nom: "ESC Laboratoire – Astrinjambes (argile verte)", interet: "Cataplasme d'argile pour les jambes fatiguées.", note: "Usage externe.", source: "https://www.decathlon.fr/p/mp/astrinjambes-argile-verte-esc-laboratoire/8bd22da6-6731-4675-afb6-fa7e42213dda/novar" },
        { nom: "ESC Laboratoire – Hippo Tares (argile détoxifiante)", interet: "Argile pour les tares molles et les molettes.", note: "Usage externe.", source: "https://www.decathlon.fr/p/mp/argile-detoxifiante-hippo-tares-tares-molles-et-molettes-esc-laboratoire/0689199b-d3e3-43e4-963c-73321c5d67da/novar" }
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
        { nom: "ESC Laboratoire – Chili Warm Gel", interet: "Gel chauffant de préparation musculaire avant le travail.", note: "Usage externe, ne pas couvrir d'une couverture ni appliquer sur peau irritée.", source: "https://www.decathlon.fr/p/mp/preparation-musculaire-chili-warm-gel-esc-laboratoire-300ml/359f3ff4-5a0a-4e0c-91f6-086b7af3eef1/novar" },
        { nom: "ESC Laboratoire – Huile de cèdre", interet: "Huile de massage pour la préparation musculaire.", note: "Usage externe.", source: "https://www.decathlon.fr/p/mp/preparation-musculaire-huile-de-cedre-esc-laboratoire-500ml/e15b7cf4-add8-4bff-a68f-6db84d5515bc/novar" },
        { nom: "ESC Laboratoire – Fenugrec", interet: "Graines pour l'état et la masse musculaire.", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/fenugrec-etat-et-muscles-esc-laboratoire/4a0960a2-7f90-4f9a-9aa7-950011dcf3ac/novar" }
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
        { nom: 'ESC Laboratoire – Levure active', interet: 'Levure vivante Saccharomyces cerevisiae CNCM I-4407 pour la digestion des fibres.', note: 'Fabricant : environ 25 g/j dans la ration du soir (cheval de 500 kg).', source: "https://www.decathlon.fr/p/mp/levure-active-probiotiques-flore-intestinale-et-digestion-esc-laboratoire/fc8a29dc-e16f-41d1-a609-8b40067dab6d/novar" },
        { nom: 'ESC Laboratoire – Florepulse', interet: 'Probiotiques (levures), prébiotiques (chicorée) et plantes (fenugrec, guimauve, lin) pour la flore du cheval de sport.', note: '', source: "https://www.lacompagniedesanimaux.com/esc-laboratoire-florepulse-cheval-1-kg.html" },
        { nom: 'ESC Laboratoire – Gastromix', interet: 'Argile, camomille, chicorée, fenugrec : transit régulier, ballonnements, petits inconforts digestifs.', note: '', source: "https://www.decathlon.fr/p/mp/gastromix-digestion-esc-la-boratoire/98869652-fdc2-4476-8355-e7d3f71f99a2/novar" },
        { nom: 'Levure de bière', interet: 'Vitamines B, soutien de la flore et du pelage.', note: '' },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Equidigest", interet: "Flore et transit.", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/equidigest-flore-transit-esc-laboratoire/c691c605-22fc-4afa-b73a-3365229d7e62/novar" },
        { nom: "ESC Laboratoire – Anis vert", interet: "Confort digestif (ballonnements).", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/confort-digestif-anis-vert-esc-laboratoire-1kg/e411bfb2-fab3-4590-ac71-51adb9b04169/novar" },
        { nom: "ESC Laboratoire – Chicorée", interet: "Plante seule pour la digestion.", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/chicoree-digestion-esc-laboratoire/aab09b53-95f2-4e21-b7ab-1faab27c8e19/novar" },
        { nom: "ESC Laboratoire – Curcuma Digest", interet: "Curcuma pour la digestion.", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/curcuma-digest-digestion-esc-laboratoire/bc213b44-8694-401c-9d25-2cd269d71d66/novar" },
        { nom: "ESC Laboratoire – Romarin", interet: "Digestion et drainage.", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/romarin-digestion-et-detox-esc-laboratoire/a51a8b89-8d09-4930-b26b-6a002ce4644a/novar" },
        { nom: "ESC Laboratoire – Camomille matricaire", interet: "Digestion et stress.", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/camomille-matricaire-stress-et-digestion-esc-laboratoire/2f8138da-0b04-4cd9-8ccc-5ed8eb8b3ce5/novar" },
        { nom: "ESC Laboratoire – Verveine", interet: "Digestion et stress.", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/verveine-digestion-et-stress-esc-laboratoire/dd316ba8-e672-4700-a3c8-a5dfca6848b8/novar" },
        { nom: "ESC Laboratoire – Graines de lin non cuites", interet: "Digestion et transit.", note: "Graines crues : quantité limitée, se renseigner sur la préparation conseillée.", source: "https://www.decathlon.fr/p/mp/graines-de-lin-non-cuites-digestion-esc-laboratoire/8850e06a-cdfc-4c9d-8e3d-cd4e72178a50/novar" }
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
        { nom: 'ESC Laboratoire – Gastro Protect', interet: "Extraits de plantes, pectine et prébiotiques pour l'estomac du cheval sensible.", note: '', source: "https://www.decathlon.fr/p/mp/complement-alimentaire-gastro-protec-estomac-esc-laboratoire/fe1aeea6-209c-4ee2-8c03-0db36daf1a19/novar" },
        { nom: 'ESC Laboratoire – Mélisse / Guimauve en plante seule', interet: '« Estomac sensible & acidité » (mélisse), « Respiration et estomac sensible » (guimauve).', note: '', source: "https://www.decathlon.fr/p/mp/estomac-sensible-and-acidite-melisse-esc-laboratoire-1kg/6d921962-12e4-4465-accc-4eeea034209c/novar" },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Gastropulse", interet: "Soutien de l'estomac du cheval de sport (gamme Propulse).", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/gastropulse-soutien-estomac-esc-laboratoire/04a92f5b-0755-416b-b113-6315e94b86f6/novar" },
        { nom: "ESC Laboratoire – Menthe poivrée", interet: "Plante seule pour l'estomac sensible.", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/estomac-sensible-menthe-poivree-esc-laboratoire-1kg/45d0e4a8-d234-4fbe-b572-d1e4b0bb9216/novar" }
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
        { nom: 'ESC Laboratoire – Detoxmix', interet: 'Artichaut, pissenlit, chardon-marie, chicorée, chrysantellum, gaillet gratteron, ortie, verge d\'or.', note: 'Existe aussi en liquide (Detoxpulse).', source: "https://www.decathlon.fr/p/mp/detoxmix-drainage-et-detox-esc-laboratoire/3de24c89-11d5-4415-8d17-a82c4fae9ba4/novar" },
        { nom: 'ESC Laboratoire – Chardon-marie, Desmodium (« foie et respiration »)', interet: 'Plantes seules pour le foie.', note: '', source: "https://www.decathlon.fr/p/mp/detox-foie-chardon-marie-esc-laboratoire-1kg/12d3ce11-32d6-4d6d-88f9-a968d5a7fe8a/novar" },
        { nom: 'ESC Laboratoire – Glucomix', interet: 'Algue, chardon-marie, cynorrhodon, fenugrec, pissenlit, bardane, feuille de myrtille, spiruline : cheval en surpoids ou à métabolisme difficile.', note: 'Cheval à risque de fourbure ou syndrome métabolique : suivi vétérinaire.', source: "https://www.decathlon.fr/p/mp/glucomix-poids-du-cheval-esc-laboratoire/f27d7a7d-8dd3-410d-ad7a-3e489374e190/novar" },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Artichaut", interet: "Drainage du foie.", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/artichaut-drainage-et-detox-esc-laboratoire/c1ca5062-69b7-4e22-ba72-c3266373084a/novar" },
        { nom: "ESC Laboratoire – Pissenlit", interet: "Reins et drainage.", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/pissenlit-reins-et-detox-esc-laboratoire/77d9fb8c-4484-4a8f-8da7-e2265bc7d288/novar" },
        { nom: "ESC Laboratoire – Elitoxine", interet: "Mélange de drainage.", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/elitoxine-drainage-detox-esc-laboratoire/5f47f17e-44ef-4025-9275-751210d6fd76/novar" },
        { nom: "ESC Laboratoire – Detoxpulse (liquide)", interet: "Drainage et récupération après l'effort (gamme Propulse).", note: "Composition et dose : voir l'étiquette.", source: "https://www.lacompagniedesanimaux.com/esc-laboratoire-detoxpulse-cheval-500-ml.html" },
        { nom: "ESC Laboratoire – Fourbure Detox", interet: "Drainage, pour le cheval sujet à la fourbure.", note: "Fourbure aiguë (chaleur au pied, refus d'avancer) : urgence vétérinaire. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/fourbure-detox-esc-laboratoire/2605a893-eaa3-40fc-9517-ce82c716d25b/novar" },
        { nom: "ESC Laboratoire – Chlorelle", interet: "Algue pour le drainage et l'immunité.", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/chlorelle-algue-detox-et-immunite-esc-laboratoire/75f22778-c299-490f-97c0-2bf25cac77e2/novar" },
        { nom: "ESC Laboratoire – Macérat de bourgeon de romarin", interet: "Gemmothérapie, drainage du foie.", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/gemmotherapie-drainage-and-detox-macerat-de-bourgeon-de-romarin-esc-laboratoire/e764c3f3-186b-40b2-83ed-1bc70a4524c4/novar" }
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
        { nom: "ESC Laboratoire – Pissenlit", interet: "Plante seule pour les reins et le drainage.", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/pissenlit-reins-et-detox-esc-laboratoire/77d9fb8c-4484-4a8f-8da7-e2265bc7d288/novar" }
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
        { nom: 'ESC Laboratoire – Equipulm sirop', interet: 'Thym, tussilage, guimauve, réglisse et propolis : toux, cheval en milieu poussiéreux.', note: 'Fabricant : 50 ml/j pendant 5 jours (cheval de 550 kg).', source: "https://www.decathlon.fr/p/mp/equipulm-sirop-esc-laboratoire/4b289664-0de8-43b0-a3a9-ec2cef0ca13c/novar" },
        { nom: 'ESC Laboratoire – Bronchomix', interet: 'Mélange de plantes pour apaiser les voies respiratoires.', note: 'Composition à lire sur l\'étiquette.', source: "https://www.decathlon.fr/p/mp/respiration-cheval-bronchomix-esc-laboratoire-1kg/53b9862d-5ba3-4790-bd1c-c7698dcedeb5/novar" },
        { nom: 'ESC Laboratoire – Thym, Eucalyptus, Plantain, Guimauve, Desmodium en plante seule', interet: 'Coup de froid, environnement poussiéreux.', note: '', source: "https://www.decathlon.fr/p/mp/thym-respiration-esc-laboratoire/0e74cf82-ade6-48b4-b62f-188560c1ffde/novar" },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Broncho Pulm (sirop ou poudre)", interet: "Respiration, toux.", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/broncho-pulm-sirop-esc-laboratoire/1e2824a6-06d6-4f7c-ab06-e69b03073424/novar" },
        { nom: "ESC Laboratoire – Bouillon blanc", interet: "Plante seule pour la respiration.", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/bouillon-blanc-respiration-esc-laboratoire/719d4fa8-0b9e-4741-a2fb-85b3efd3cf75/novar" },
        { nom: "ESC Laboratoire – Trèfle rouge", interet: "Respiration (et régulation hormonale).", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/respiration-and-regulation-hormonale-trefle-rouge-esc-laboratoire-1kg/daa3edd1-300d-4b05-b96e-57c781b0f241/novar" },
        { nom: "ESC Laboratoire – Boswellia serrata pure", interet: "Respiration (et articulations).", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/boswellia-serrata-articulation-et-respiration-esc-laboratoire/6dc1d6de-2db5-4658-a673-c4729ff1dba0/novar" },
        { nom: "ESC Laboratoire – Equinasal (pommade naseaux)", interet: "Pommade pour les naseaux.", note: "Usage externe.", source: "https://www.decathlon.fr/p/mp/pommade-naseaux-equinasal-esc-laboratoire/b03f6d45-f661-4ef5-a9ae-2b4ac44cd6a2/novar" },
        { nom: "ESC Laboratoire – Huile essentielle de pin sylvestre", interet: "Dégagement des voies respiratoires.", note: "Huile essentielle : usage externe, toujours diluée, jamais près des yeux. Jamais chez le chat. Jamais par voie orale.", source: "https://www.decathlon.fr/p/mp/huile-essentielle-de-pin-sylvestre-esc-laboratoire-10ml/58742b76-392b-4cca-bbd5-22b309cbe3cf/novar" },
        { nom: "ESC Laboratoire – Air+ (modificateur d'ambiance)", interet: "Assainit l'air du box.", note: "Ne pas pulvériser sur l'animal.", source: "https://www.decathlon.fr/p/mp/modificateur-d-ambiance-air-esc-laboratoire-250ml/b211b52f-0769-4c3d-b777-309fcc8841a8/novar" }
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
        { nom: "ESC Laboratoire – Equicarbocel", interet: "Charbon végétal contre la diarrhée.", note: "Le charbon fixe aussi les médicaments : les donner à 2 heures d'écart. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/diarrhee-cheval-a-base-de-charbon-vegetal-equicarbocel-esc-laboratoire-500g/85007416-7584-4a43-b7ae-18602ccb154c/novar" },
        { nom: "ESC Laboratoire – Argile alimentaire", interet: "Argile pansement digestif.", note: "À 2 heures d'écart des médicaments. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/argile-alimentaire-esc-laboratoire/aea6fe61-67ca-4af5-8979-5f5d7ae4bb83/novar" }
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
        { nom: "ESC Laboratoire – Psyllium blond", interet: "Aide à évacuer le sable (coliques de sable).", note: "Colique (grattage, roule, ne mange plus) : urgence vétérinaire d'abord.", source: "https://www.decathlon.fr/p/mp/coliques-de-sable-cheval-psyllium-blond-esc-laboratoire-1kg/4b87740d-9e79-49ee-ab77-a7a77c640999/novar" },
        { nom: "ESC Laboratoire – Sel d'Epsom", interet: "Trouble du transit et décontraction musculaire.", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/sel-d-epsom-trouble-transit-et-decontraction-muscles-esc-laboratoire/0407b014-366d-4a9f-945f-cd4c18c10636/novar" }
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
        { especes: 'cheval', nom: 'ESC Laboratoire – Bronchomix', interet: 'Mélange de plantes pour les voies respiratoires.', note: "Lire la composition sur l'étiquette.", source: "https://www.decathlon.fr/p/mp/respiration-cheval-bronchomix-esc-laboratoire-1kg/53b9862d-5ba3-4790-bd1c-c7698dcedeb5/novar" },
        { especes: 'cheval', nom: 'ESC Laboratoire – Equipulm sirop', interet: 'Thym, tussilage, guimauve, réglisse, propolis : toux, milieu poussiéreux.', note: 'Fabricant : 50 ml/j pendant 5 jours (550 kg).', source: "https://www.decathlon.fr/p/mp/equipulm-sirop-esc-laboratoire/4b289664-0de8-43b0-a3a9-ec2cef0ca13c/novar" },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Equipulm Renfort", interet: "Mélange pour le cheval emphysémateux.", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/emphyseme-equipulm-renfort-esc-laboratoire-1kg/cfe7482e-7843-462b-b558-cf4eed344e8e/novar" },
        { nom: "ESC Laboratoire – Tussilage", interet: "Plante seule pour l'emphysème.", note: "Contient des alcaloïdes toxiques pour le foie : cures courtes, jamais en continu. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/emphyseme-tussilage-esc-laboratoire-1kg/9f70adb6-9bec-436a-bb0e-1ef96f9bb6d0/novar" }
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
        { especes: 'cheval', nom: 'ESC Laboratoire – Vermix', interet: 'Plantes déshydratées présentées pour la « protection contre les parasites ».', note: "C'est un complément, pas un vermifuge : à associer aux coproscopies.", source: "https://ohlala-equestrian.com/products/esc-laboratoire-vermix-parasite-protection-dietary-supplement" },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Graines de courge", interet: "Graines contre les parasites intestinaux.", note: "Ne remplace pas une coproscopie ni un vermifuge prescrit.", source: "https://www.decathlon.fr/p/mp/graines-de-courge-parasite-intestinaux-esc-laboratoire/0524bc0e-96da-4a40-a316-1cdf322cadee/novar" },
        { nom: "ESC Laboratoire – Terre de diatomée", interet: "Parasites externes (poux, acariens), en poudrage.", note: "Usage externe ; éviter de la faire respirer (poussière).", source: "https://www.decathlon.fr/p/mp/terre-de-diatomee-parasites-externes-esc-laboratoire/09c1221d-addd-48c8-b2e2-7a9a76432d18/novar" }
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
        { nom: 'ESC Laboratoire – Equistressmix', interet: '10 plantes apaisantes (camomille, angélique, aubépine, eschscholtzia, houblon, mélisse, menthe poivrée…) avec magnésium et lithothamne.', note: 'Composition variable selon les revendeurs : lire l\'étiquette. Respecter le délai avant compétition.', source: "https://www.decathlon.fr/p/mp/equistressmix-stress-et-anxiete-esc-laboratoire/455ed415-76f8-4959-ad6e-b381cb940a48/novar" },
        { nom: 'ESC Laboratoire – Zenpulse', interet: 'Décontraction et concentration avant le travail ou le concours (liquide).', note: '', source: "https://www.decathlon.fr/p/mp/decontraction-et-concentration-cheval-de-sport-zenpulse-esc-laboratoire-pro/bd2a4b99-e40c-40c6-979b-7baace93be2d/novar" },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Tryptophane", interet: "Stress et comportement agressif.", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/stress-and-comportement-agressif-tryptophane-esc-laboratoire-500g/211a4587-4785-4f9d-90f2-bd798b8575d5/novar" },
        { nom: "ESC Laboratoire – Escholtzia", interet: "Plante seule contre le stress et la nervosité.", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/escholtzia-stress-et-nervosite-esc-laboratoire/7fec9b09-d139-408f-9b0f-e751093cfbe7/novar" },
        { nom: "ESC Laboratoire – Houblon", interet: "Plante seule contre le stress.", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/houblon-stress-esc-laboratoire/3517dca1-911e-46aa-8b0b-39f3ab22fa92/novar" },
        { nom: "ESC Laboratoire – Verveine", interet: "Stress et digestion.", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/verveine-digestion-et-stress-esc-laboratoire/dd316ba8-e672-4700-a3c8-a5dfca6848b8/novar" },
        { nom: "ESC Laboratoire – Camomille matricaire", interet: "Stress et digestion.", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/camomille-matricaire-stress-et-digestion-esc-laboratoire/2f8138da-0b04-4cd9-8ccc-5ed8eb8b3ce5/novar" },
        { nom: "ESC Laboratoire – Equistress Flash (seringue)", interet: "Stress ponctuel (transport, concours).", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/seringue-stress-et-anxiete-equistress-flash-esc-laboratoire-15ml/ef87e8d7-876e-4133-b6e3-2fc1df7f3d2f/novar" },
        { nom: "ESC Laboratoire – Macérat de bourgeon de figuier", interet: "Gemmothérapie, régulation nerveuse.", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/gemmotherapie-regulation-nerveuse-macerat-de-bourgeon-de-figuier-esc-laboratoire/e04d0c74-2c91-4d88-a3fa-66154cc79ed6/novar" },
        { nom: "ESC Laboratoire – Macérat de bourgeon de tilleul", interet: "Gemmothérapie, stress.", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/gemmotherapie-stress-macerat-de-bourgeon-de-tilleul-esc-laboratoire-60ml/e5fd0f56-6570-4d7a-8060-08ddcec75636/novar" },
        { nom: "ESC Laboratoire – Shakemix", interet: "Mélange pour le cheval qui fait du head shaking.", note: "Head shaking : faire d'abord examiner par le vétérinaire. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/head-shaking-shakemix-esc-laboratoire-1kg/ec3fae00-35b2-48c4-8221-cb8914e8f213/novar" },
        { nom: "ESC Laboratoire – Huile essentielle de lavande", interet: "Apaisement, en application externe.", note: "Huile essentielle : usage externe, toujours diluée, jamais près des yeux. Jamais chez le chat.", source: "https://www.decathlon.fr/p/mp/huile-essentielle-de-lavande-esc-laboratoire-10ml/07681ba5-ca92-4af0-9dfe-15e9bfc9bc4a/novar" }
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
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Huile de lin", interet: "État et brillance du poil.", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/huile-de-lin-etat-et-brillance-du-poil-esc-laboratoire/f21daa7d-2060-45f6-a7a1-f2f965ba8248/novar" },
        { nom: "ESC Laboratoire – Huile de chanvre vierge", interet: "Oméga-3 pour le poil et la peau.", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/huile-de-chanvre-vierge-esc-laboratoire-500ml/26cf8616-127c-487d-a131-a5d19ed3825d/novar" },
        { nom: "ESC Laboratoire – Omega Boost", interet: "Reprise d'état et poil.", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/omega-boost-reprise-d-etat-esc-laboratoire/95dac15b-05f9-430b-b128-5fd17fc1ddcb/novar" },
        { nom: "ESC Laboratoire – Actihair (crème)", interet: "Repousse du poil et des crins.", note: "Usage externe.", source: "https://www.decathlon.fr/p/mp/actihair-creme-repousse-poil-et-crins-esc-laboratoire/33548801-75f0-4f5f-aff4-c51aeb9805a0/novar" }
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
        { especes: 'cheval', nom: 'ESC Laboratoire – Equidermix', interet: '9 plantes (bardane, gaillet, ortie, pissenlit…), une algue et de la levure de bière : démangeaisons, allergies, dermite estivale.', note: '', source: "https://www.decathlon.fr/p/mp/equidermix-demangaisons-esc-laboratoire/1ea78ab3-d6ff-44b3-8cbc-795763f58691/novar" },
        { especes: 'cheval', nom: 'ESC Laboratoire – Dermaphyt+ (ex-Hippo Dermite)', interet: 'Plantes, algues et minéraux contre la dermite estivale.', note: '', source: "https://www.decathlon.fr/p/mp/demangeaisons-saisonnieres-dermaphyt-1kg/381f22c1-aa4c-4605-bc3e-1cc12623715c/novar" },
        { especes: 'cheval', nom: 'ESC Laboratoire – Galemix', interet: 'Présenté pour les irritations cutanées du cheval.', note: "Composition à lire sur l'étiquette.", source: "https://www.decathlon.fr/p/mp/galemix-irritations-cutanees-cheval-esc-laboratoire/b792d366-f02a-4445-95b7-dac5340d03c8/novar" },
        { especes: 'cheval', nom: 'ESC Laboratoire – Gaillet-gratteron (« Démangeaisons & allergies »)', interet: 'Plante seule.', note: '', source: "https://www.decathlon.fr/p/mp/demangeaisons-and-allergies-gaillet-gratteron-esc-laboratoire-1kg/ca4f11a1-bdcc-4664-9dbf-7a6202600c61/novar" },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Bardane", interet: "Plante seule contre les démangeaisons et les irritations.", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/bardane-demangeaisons-et-irritation-esc-laboratoire/5d66c97c-3a58-4dd7-bc16-08a2d8816756/novar" },
        { nom: "ESC Laboratoire – Plantain", interet: "Irritations cutanées (et respiration).", note: "Plante seule séchée. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/plantain-respiration-et-irritations-cutanees-esc-laboratoire/4c204b95-f31b-426c-b43d-9e40460a577a/novar" },
        { nom: "ESC Laboratoire – Bacticade", interet: "Soin anti-démangeaison.", note: "Usage externe. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/soin-anti-demangeaison-bacticade-esc-laboratoire/f8176e94-4cef-4ef6-8808-1f5840c36b25/novar" },
        { nom: "ESC Laboratoire – Bacticrin (lotion)", interet: "Lotion purifiante.", note: "Usage externe.", source: "https://www.decathlon.fr/p/mp/lotion-purifiante-bacticrin-esc-laboratoire-500ml/bf1219bd-fea0-4a99-b0f8-2470ae662072/novar" },
        { nom: "ESC Laboratoire – Cutaphyt (baume)", interet: "Blessures externes et irritations cutanées.", note: "Usage externe. Plaie profonde : vétérinaire.", source: "https://www.decathlon.fr/p/mp/baume-blessures-externes-et-irritations-cutanees-cutaphyt-esc-laboratoire-250ml/5b3bbddc-2e41-440f-aeb9-404f05550fc8/novar" },
        { nom: "ESC Laboratoire – Hippoderm (baume ou spray)", interet: "Crevasses et irritations.", note: "Usage externe.", source: "https://www.decathlon.fr/p/mp/baume-crevasses-and-irritations-hippoderm-esc-laboratoire-500ml/410b93a7-8f38-4ecf-bd4f-38c4f5289c60/novar" },
        { nom: "ESC Laboratoire – Cicargile", interet: "Argile pour les irritations et petites plaies.", note: "Usage externe.", source: "https://www.decathlon.fr/p/mp/argile-irritations-et-petites-plaies-cicargile-esc-laboratoire-1-3kg/2566bf38-4640-4172-a004-6867136248c4/novar" },
        { nom: "ESC Laboratoire – Macérat huileux de calendula", interet: "Crevasses et irritations.", note: "Usage externe.", source: "https://www.decathlon.fr/p/mp/macerat-huileux-calendula-crevasse-et-irritations-esc-laboratoire/60919411-2085-4081-8cbf-38c2683c47a1/novar" },
        { nom: "ESC Laboratoire – Argile jaune", interet: "Affections du paturon (gale de boue).", note: "Usage externe.", source: "https://www.decathlon.fr/p/mp/affection-du-paturon-argile-jaune-esc-laboratoire-1kg/3f40750c-3f60-4b7e-916a-934645b9f60f/novar" },
        { nom: "ESC Laboratoire – Huile de cade", interet: "Soin de la peau (démangeaisons, dermites).", note: "Usage externe.", source: "https://www.decathlon.fr/p/mp/huile-de-cade-esc-laboratoire/0adffdbf-f453-4257-8e63-020600ebbabe/novar" },
        { nom: "ESC Laboratoire – Huile de neem", interet: "Soin de la peau, éloigne les insectes.", note: "Usage externe.", source: "https://www.decathlon.fr/p/mp/huile-vegetale-de-neem-esc-laboratoire/0e300ecd-6a80-4a3b-9814-a44dcd41d853/novar" },
        { nom: "ESC Laboratoire – Huile de coco / Coco Protect", interet: "Problèmes de peau, protection.", note: "Usage externe.", source: "https://www.decathlon.fr/p/mp/soin-cutane-coco-protect-esc-laboratoire-250ml/8cea5bae-8090-47a1-bc80-21cd3b8f1f3f/novar" },
        { nom: "ESC Laboratoire – Beurre de karité", interet: "Soin de l'épiderme et des crevasses.", note: "Usage externe.", source: "https://www.decathlon.fr/p/mp/beurre-de-karite-soin-epiderme-et-crevasse-esc-laboratoire/2fc16dd6-ca42-459d-be0e-f7740df102c6/novar" },
        { nom: "ESC Laboratoire – Gel d'aloe vera", interet: "Hydratation de la peau.", note: "Usage externe.", source: "https://www.decathlon.fr/p/mp/gel-d-aloe-vera-hydratation-esc-laboraoire/d686f06b-6e2f-48d5-9ca8-b6f9c16d1c80/novar" },
        { nom: "ESC Laboratoire – Hydrolat de camomille", interet: "Irritations.", note: "Usage externe.", source: "https://www.decathlon.fr/p/mp/hydrolat-de-camomille-irritation-esc-laboratoire/e72e6856-0b7b-475c-af00-c93342b3c558/novar" },
        { nom: "ESC Laboratoire – Huile essentielle de tea tree", interet: "Soin local de la peau.", note: "Huile essentielle : usage externe, toujours diluée, jamais près des yeux. Jamais chez le chat.", source: "https://www.decathlon.fr/p/mp/huile-essentielle-de-tea-tree-esc-laboratoire-10ml/0b30052d-9e93-4c7d-8a32-493653af84c2/novar" }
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
        { nom: 'ESC Laboratoire – Equicomplément (CMV)', interet: 'Minéraux et vitamines naturels quand la ration est pauvre (foin seul).', note: 'Ne pas cumuler plusieurs CMV.', source: "https://www.decathlon.fr/p/mp/equicomplement-cmv-forme-esc-laboratoire/8352ed0c-da24-4807-be7c-6dd44e66945d/novar" },
        { especes: 'cheval, chien', nom: 'Huile de foie de morue', interet: 'Vitamines A et D, reprise d\'état.', note: 'Ne pas cumuler avec un autre apport de vitamines A et D.' },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Piromix", interet: "Mélange pour les défenses immunitaires.", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/piromix-defenses-immunitaires-esc-laboratoire/0aa3cca0-881a-4f7f-893a-b3e4561402b7/novar" },
        { nom: "ESC Laboratoire – Fortimix", interet: "Mélange pour les défenses immunitaires.", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/fortimix-defenses-immunitaires-esc-laboratoire/0e4f2477-e6ff-4ad0-9c79-b2eaf4421723/novar" },
        { nom: "ESC Laboratoire – Échinacée", interet: "Plante seule pour les défenses immunitaires.", note: "En cures courtes. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/echinacee-defenses-immunitaire-esc-laboratoire/f3cd1191-f136-4dad-9254-12ba6b9b3351/novar" },
        { nom: "ESC Laboratoire – Lapacho pur", interet: "Défenses immunitaires (et verrues).", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/defenses-immunitaires-and-verrues-lapacho-pur-esc-laboratoire-1kg/9772a6d4-5361-4def-ad15-4f57a52bca1b/novar" },
        { nom: "ESC Laboratoire – Propolis", interet: "Purification et immunité.", note: "Allergie aux produits de la ruche possible. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/purification-and-immunite-propolis-esc-laboratoire-60ml/0236655d-8c71-4f1e-8d7e-ae59ba1b629e/novar" },
        { nom: "ESC Laboratoire – Pollen d'abeilles pur", interet: "Vitalité et défenses immunitaires.", note: "Allergie aux produits de la ruche possible.", source: "https://www.decathlon.fr/p/mp/vitalite-and-defenses-immunitaires-pollen-d-abeilles-100percent-pur-esc-laboratoire-500g/c3508332-70f8-4238-9247-35d793c9a8f5/novar" },
        { nom: "ESC Laboratoire – Éleuthérocoque", interet: "Défenses immunitaires et récupération.", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/eleutherocoque-defense-immunutaires-et-recuperation-esc-laboratoire/d3d63254-8248-4f84-a945-1d71b07737dc/novar" },
        { nom: "ESC Laboratoire – Réglisse", interet: "Inflammation et défenses immunitaires.", note: "Pas en cure longue ; prudence si problème cardiaque ou rénal. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/inflammation-et-defenses-immunitaires-reglisse-esc-laboratoire-1kg/35d718b0-a95a-4dfd-ac31-da7ed2adc906/novar" },
        { nom: "ESC Laboratoire – Vitamine C+ / Cynorrhodon", interet: "Fatigue et changements de saison.", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/vitamines-c-fatigue-et-changement-de-saison-esc-laboratoire/693d4973-f24f-468d-b0c5-3989a5f80b74/novar" },
        { nom: "ESC Laboratoire – Vitamine E+", interet: "Immunité et résistance à l'effort.", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/systeme-immunitaire-and-resistance-a-l-effort-vitamine-e-esc-laboratoire-500g/2fb60e35-ad77-4b8a-adcc-349ff176c806/novar" },
        { nom: "ESC Laboratoire – Graines de chia", interet: "Défenses immunitaires, digestion et muscles.", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/graines-de-chia-defenses-immunitaires-digestion-et-muscle-esc-laboratoire/6694bdaf-64ac-4917-8886-dcab9afbf9a1/novar" }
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
        { especes: 'cheval', nom: 'ESC Laboratoire – Redpulse Booster', interet: "Présenté pour l'énergie avant l'effort.", note: "Lire la composition et le délai avant compétition.", source: "https://www.lacompagniedesanimaux.com/esc-laboratoire-redpulse-booster-cheval-60-ml.html" },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Top Mineral", interet: "Fatigue et soutien à l'effort.", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/top-mineral-fatigue-et-soutien-a-l-effort-esc-laboratoire/d17e6608-6387-4e87-bb6f-1ff9ac063f36/novar" },
        { nom: "ESC Laboratoire – Extrafer", interet: "Effort et récupération (fer).", note: "Le fer en excès est nocif : seulement si un manque est probable. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/extrafer-effort-et-recuperation-esc-laboratoire/b32dea88-c224-4ec2-83a1-dc78271b4302/novar" },
        { nom: "ESC Laboratoire – Algomax (avec spiruline)", interet: "Fatigue et forme.", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/algomax-avec-spiruline-fatigue-et-forme-esc-laboratoire/ae6e9b3c-bb2f-4395-b09d-4a8c3c893b09/novar" },
        { nom: "ESC Laboratoire – Spiruline", interet: "Effort et organisme.", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/spiruline-effort-et-organisme-esc-laboratoire/7cc49b4e-463c-49b2-af94-29ca51d72925/novar" },
        { nom: "ESC Laboratoire – Algues marines", interet: "Forme et vitalité.", note: "Riches en iode : ne pas cumuler plusieurs produits aux algues.", source: "https://www.decathlon.fr/p/mp/algues-marines-forme-et-vitalite-esc-laboratoire/19a96f80-ad52-4594-9246-66aadefb1fa7/novar" },
        { nom: "ESC Laboratoire – Phytomash", interet: "Hydratation et récupération.", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/phytomash-hydratation-et-recuperation-esc-laboratoire/9bce77a1-926e-4a73-b407-aa4e92f36026/novar" },
        { nom: "ESC Laboratoire – Electrosea (eau de mer)", interet: "Transpiration abondante.", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/transpiration-electrosea-eau-de-mer-esc-laboratoire-1l/2dc152cc-e417-4edc-a1f6-6d26db52cffb/novar" },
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
        { especes: 'cheval', nom: 'ESC Laboratoire – Equicomplément (CMV)', interet: 'Minéraux et vitamines quand la ration est pauvre.', note: '', source: "https://www.decathlon.fr/p/mp/equicomplement-cmv-forme-esc-laboratoire/8352ed0c-da24-4807-be7c-6dd44e66945d/novar" },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Restormix", interet: "État général et prise de muscles.", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/etat-general-and-prise-de-muscles-restormix-esc-laboratoire-1kg/32d9d789-a8a8-41b8-b4b3-0403ea6e3165/novar" },
        { nom: "ESC Laboratoire – Huile de foie de morue", interet: "Reprise d'état.", note: "Riche en vitamines A et D : ne pas dépasser la dose.", source: "https://www.decathlon.fr/p/mp/reprise-d-etat-huile-foie-de-morue-esc-laboratoire-1l/3d3e7f02-a7c1-4891-a9f5-edf5dd483a19/novar" },
        { nom: "ESC Laboratoire – Garlic Mix / Garlic Plus / ail semoule", interet: "Produits à l'ail présentés pour l'état général.", note: "À forte dose, l'ail abîme les globules rouges, chez le cheval aussi. JAMAIS chez le chien ni le chat.", source: "https://www.decathlon.fr/p/mp/garlic-mix-esc-laboratoire/0d7e798b-bac5-457b-8f63-fee3dc0d2429/novar" }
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
        { especes: 'cheval', nom: 'ESC Laboratoire – Oldmix', interet: '« Vitalité et bien-être » du cheval âgé.', note: "Composition à lire sur l'étiquette.", source: "https://www.decathlon.fr/p/mp/vitalite-and-bien-etre-cheval-age-oldmix-esc-laboratoire-1kg/ae892623-8485-428e-b6a0-81c974d1d7bf/novar" },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Aubépine", interet: "Renfort cardiaque.", note: "Cheval âgé avec souffle ou fatigue anormale : examen cardiaque d'abord. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/aubepine-renfort-cardio-esc-laboratoire/7ce3f22b-bdc7-47ea-97ff-354f341a8c07/novar" }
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
        { especes: 'cheval', nom: 'ESC Laboratoire – Galactomix', interet: "Pour la jument qui allaite (lait du poulain).", note: '', source: "https://www.decathlon.fr/p/mp/allaitement-galactomix-esc-laboratoire-1kg/d1ba66ce-98c4-43be-b2f5-d4e5279118c9/novar" },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Top Foal", interet: "Minéraux et vitamines pour la croissance du poulain.", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/top-foal-cmv-poulains-croissance-esc-laboratoire/4ce19ff5-4e15-4e49-aae0-18e2d9f086ec/novar" }
      ],
      vigilance: [
        "Poulain : trop de céréales et de protéines = croissance trop rapide et ostéochondrose. Suivi des aplombs par le maréchal dès les premiers mois.",
        "Jeune qui boite, articulation gonflée (« molette » chez le poulain), aplombs qui dévient : vétérinaire rapidement, c'est rattrapable seulement pendant la croissance.",
        'Pas de travail forcé ni de longues séances de sport avant la fin de la croissance.'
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
        { especes: 'cheval', nom: 'ESC Laboratoire – Gattilier « Ovaire et hormones jument »', interet: 'Gattilier en plante seule.', note: 'Mêmes précautions que le gattilier.', source: "https://www.decathlon.fr/p/mp/gattilier-ovaire-et-hormones-jument-esc-laboratoire/e9018d0d-c074-44f3-acb8-8cea3fc71512/novar" },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Oestropulse (liquide)", interet: "Équilibre hormonal de la jument ovarienne (gamme Propulse).", note: "Pas chez la jument gestante. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/equilibre-hormonal-jument-ovarienne-oestropulse-esc-laboratoire-pro-pulse-500ml/c07a17fb-f339-4ad2-8845-bab4b360d0f4/novar" },
        { nom: "ESC Laboratoire – Achillée millefeuille", interet: "Troubles hormonaux et confort digestif.", note: "Pas chez la jument gestante. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/troubles-hormonaux-and-confort-digestif-achillee-millefeuille-esc-laboratoire-1kg/44b0aea9-acdb-4a22-994b-fec8eeb53f67/novar" },
        { nom: "ESC Laboratoire – Macérat de bourgeon de framboisier", interet: "Gemmothérapie, régulation hormonale.", note: "Pas chez la jument gestante sans avis vétérinaire.", source: "https://www.decathlon.fr/p/mp/gemmotherapie-regulation-hormonale-macerat-de-bourgeon-de-framboisier-esc/298773c0-8815-4abd-9834-f1abcc38f192/novar" }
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
        { especes: 'cheval', nom: 'ESC Laboratoire – Glucomix', interet: 'Algue, chardon-marie, cynorrhodon, fenugrec, pissenlit, bardane, myrtille, spiruline : cheval en surpoids ou à métabolisme difficile.', note: 'En plus du régime, jamais à la place.', source: "https://www.decathlon.fr/p/mp/glucomix-poids-du-cheval-esc-laboratoire/f27d7a7d-8dd3-410d-ad7a-3e489374e190/novar" },
        { especes: 'cheval', nom: 'CMV « sans céréales »', interet: "Apporter les minéraux sans sucre ni amidon.", note: '' },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Cushmix", interet: "Mélange pour le système endocrinien du cheval atteint de Cushing.", note: "Ne remplace pas le traitement prescrit par le vétérinaire. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/cushmix-systeme-endrocrinien-esc-laboratoire/aa516b4e-f80f-49b2-84b3-4acf8cbd4243/novar" }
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
        { nom: "ESC Laboratoire – Uvemix", interet: "Inflammation et affections oculaires.", note: "Œil fermé, qui coule ou trouble : vétérinaire en urgence. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/inflammation-et-affections-oculaires-uvemix-esc-laboratoire-1kg/e25f27cb-34c8-438c-9b2f-b38b3498ba78/novar" },
        { nom: "ESC Laboratoire – Blue Eye (soin des yeux)", interet: "Nettoyage du contour de l'œil.", note: "Usage externe.", source: "https://www.decathlon.fr/p/mp/soin-des-yeux-blue-eye-esc-laboratoire-150ml/457268c7-9c0d-4537-ac01-1526f55c29ce/novar" }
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
        { especes: 'cheval', nom: 'ESC Laboratoire – Sarcomix', interet: 'Mélange de plantes présenté pour les verrues et sarcoïdes.', note: 'Sarcoïde : diagnostic et suivi vétérinaires obligatoires.', source: "https://www.decathlon.fr/p/mp/melange-de-plantes-verrues-sarcomix-esc-laboratoire-1kg/c1e55ff8-8349-4909-b957-28344ef083fd/novar" },
        // ESC Laboratoire : gamme complète (catalogue de la marque relevé chez Decathlon, déc. 2026)
        { nom: "ESC Laboratoire – Teinture de thuya", interet: "Verrues et sarcoïdes.", note: "Thuya toxique par voie orale à forte dose. Sarcoïde qui grossit ou saigne : vétérinaire. Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/verrues-and-sarcoides-teinture-de-thuya-esc-laboratoire-250ml/e2d654b7-14c9-479f-bb99-7019684d7e62/novar" },
        { nom: "ESC Laboratoire – Sarcopur", interet: "Soin externe des verrues.", note: "Usage externe.", source: "https://www.decathlon.fr/p/mp/soin-externe-verrues-sarcopur-esc-laboratoire-200ml/3d7e58cb-c970-4a3c-badc-2dd61e1ae868/novar" },
        { nom: "ESC Laboratoire – Lapacho pur", interet: "Défenses immunitaires et verrues.", note: "Composition et dose : voir l'étiquette.", source: "https://www.decathlon.fr/p/mp/defenses-immunitaires-and-verrues-lapacho-pur-esc-laboratoire-1kg/9772a6d4-5361-4def-ad15-4f57a52bca1b/novar" }
      ],
      vigilance: [
        "Sarcoïde : NE JAMAIS gratter, couper, brûler ni mettre de produit irritant, elle peut grossir et se multiplier. Avis vétérinaire.",
        "Grosseur qui grandit, saigne, ou s'ulcère : vétérinaire.",
        "Ostéopathie : ne pas manipuler directement une sarcoïde."
      ]
    }
  ]
};
