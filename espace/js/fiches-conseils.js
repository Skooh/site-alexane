// Fiches conseils (naturopathie et compléments) par trouble, pour l'espace de gestion d'Alexane.
// Repères de travail, pas des prescriptions : doses selon le fabricant, et avis vétérinaire
// si l'animal a un traitement en cours, une maladie chronique, est jeune, âgé ou en gestation.
//
// Pour ajouter un produit : copier une ligne { nom: ..., interet: ..., especes: ..., precautions: ... }
// dans la bonne fiche. Espèces : 'chien', 'chat', 'cheval', 'bovin', 'nac'.
window.FICHES_CONSEILS = {
  // Règles qui valent pour toutes les fiches, rappelées en bas de chacune.
  regles: [
    "Chat : jamais d'huiles essentielles par voie orale, ni de plantes riches en dérivés salicylés (saule, reine des prés), ni d'ail. Son foie les élimine mal.",
    "Ail, oignon, poireau, échalote : toxiques pour le chien et le chat (anémie), même cuits ou en poudre, même dans des « vermifuges naturels ».",
    "Cheval de compétition : plusieurs plantes (harpagophytum, valériane, saule, reine des prés…) peuvent rendre un contrôle antidopage positif. Respecter le délai d'arrêt indiqué par le fabricant avant une épreuve.",
    "Un animal sous traitement (anti-inflammatoires, anticoagulants, sédatifs, cortisone…) : vérifier les interactions avec le vétérinaire avant d'ajouter une plante.",
    "Gestation, lactation, très jeune animal : la plupart des plantes n'ont pas été évaluées. Avis vétérinaire avant.",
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
        { nom: 'Ortie', interet: 'Reminéralisante, aide à éliminer les déchets inflammatoires.', especes: 'chien, chat, cheval', precautions: 'Plante séchée uniquement (fraîche, elle pique).' },
        { nom: 'Bambou (silice) / prêle', interet: 'Silice pour le tissu conjonctif et le cartilage.', especes: 'chien, chat, cheval', precautions: "Prêle : jamais de prêle sauvage en fourrage pour le cheval (toxique). Préférer le bambou ou un produit formulé." }
      ],
      complements: [
        { nom: 'Joint Max Plus', interet: 'Complément articulaire pour l\'arthrose des carnivores (chien, chat).', note: 'Produit utilisé par Alexane. Vérifier la composition et la dose sur l\'étiquette.' },
        { nom: 'Glucosamine + chondroïtine', interet: 'Constituants du cartilage, base de la plupart des compléments articulaires.', note: 'Effet progressif : compter 4 à 8 semaines.' },
        { nom: 'MSM (méthylsulfonylméthane)', interet: 'Soufre organique, souvent associé à la glucosamine.', note: '' },
        { nom: 'Moule verte (Perna canaliculus)', interet: 'Riche en oméga-3 et glycosaminoglycanes.', note: 'À éviter si allergie aux fruits de mer.' },
        { nom: 'Oméga-3 (huile de poisson, EPA/DHA)', interet: 'Anti-inflammatoires, parmi les mieux documentés chez le chien.', note: 'Huile de qualité, conservée au frais.' },
        { nom: 'Collagène non dénaturé (type II)', interet: 'Soutien du cartilage à petite dose.', note: '' }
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
        { nom: 'Arnica (usage externe ou homéopathie)', interet: 'Coups, hématomes, contusions.', especes: 'chien, cheval', precautions: 'Usage externe uniquement, jamais sur une plaie. Ne pas laisser lécher (toxique par voie orale).' },
        { nom: 'Consoude (usage externe)', interet: '« Réparatrice » des tissus, en pommade ou cataplasme.', especes: 'cheval, chien', precautions: 'Jamais par voie orale (toxique pour le foie). Pas sur une plaie ouverte.' },
        { nom: 'Bambou (silice) / prêle', interet: 'Silice pour la qualité du collagène et du tendon.', especes: 'chien, cheval', precautions: 'Pas de prêle sauvage en fourrage pour le cheval.' },
        { nom: 'Harpagophytum / curcuma', interet: 'Inflammation chronique du tendon.', especes: 'chien, cheval', precautions: 'Voir la fiche Arthrose (AINS, antidopage, ulcères).' }
      ],
      complements: [
        { nom: 'Collagène hydrolysé', interet: 'Acides aminés du tendon et du ligament.', note: '' },
        { nom: 'Vitamine C, cuivre, zinc', interet: 'Indispensables à la fabrication du collagène.', note: 'Le cheval fabrique sa vitamine C ; utile surtout en période de stress ou de convalescence.' },
        { nom: 'MSM', interet: 'Soufre organique pour les tissus conjonctifs.', note: '' }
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
        { nom: 'Vitamine E + sélénium', interet: "Protègent le muscle de l'effort (antioxydants).", note: 'Sélénium : ne pas cumuler plusieurs produits qui en contiennent (toxique à forte dose).' },
        { nom: 'Spiruline', interet: 'Protéines et micronutriments, récupération et reprise.', note: '' }
      ],
      vigilance: ['Cheval raide, qui transpire et refuse d\'avancer après l\'effort (myosite, « coup de sang ») : arrêt immédiat et vétérinaire.', 'Échauffement long au pas et étirements après la séance.']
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
        { nom: 'Ortie', interet: 'Reminéralisante, soutient la digestion et le transit.', especes: 'chien, chat, cheval', precautions: 'Séchée.' },
        { nom: 'Fenouil', interet: 'Ballonnements, gaz, spasmes digestifs.', especes: 'chien, chat, cheval', precautions: 'Petites doses chez le chat.' },
        { nom: 'Camomille matricaire', interet: 'Spasmes digestifs, apaisante (utile quand le stress touche le ventre).', especes: 'chien, chat, cheval', precautions: 'En tisane ou plante séchée. Allergie possible aux Astéracées.' },
        { nom: 'Argile verte (voie orale) / psyllium', interet: "Argile : pansement digestif (diarrhée). Psyllium : régule le transit, utile aussi contre l'ingestion de sable chez le cheval.", especes: 'chien, chat, cheval', precautions: "Argile à distance des médicaments (elle les fixe). Psyllium avec beaucoup d'eau." }
      ],
      complements: [
        { nom: 'Probiotiques (ferments lactiques, levures vivantes)', interet: 'Rééquilibrent la flore, notamment après antibiotiques.', note: 'Choisir une formule propre à l\'espèce.' },
        { nom: 'Prébiotiques (FOS, MOS, pulpe de betterave)', interet: 'Nourrissent la bonne flore.', note: '' },
        { nom: 'Levure de bière', interet: 'Vitamines B, soutien de la flore et du pelage.', note: '' }
      ],
      vigilance: ["Cheval : toute colique (se roule, regarde ses flancs, ne mange plus) est une URGENCE vétérinaire, pas un trouble à traiter par les plantes.", 'Diarrhée avec sang, vomissements répétés, animal abattu ou qui ne boit plus : vétérinaire le jour même.', 'Changements d\'alimentation toujours progressifs (1 à 2 semaines).']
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
        { nom: 'Pectine de pomme / mucilages', interet: 'Gel protecteur dans l\'estomac.', especes: 'cheval, chien', precautions: '' }
      ],
      complements: [
        { nom: 'Pansements gastriques (pectine, lécithine, carbonate de calcium)', interet: 'Tamponnent l\'acidité.', note: 'Donnés avant le travail chez le cheval.' },
        { nom: 'Glutamine', interet: 'Carburant des cellules de la muqueuse digestive.', note: '' }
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
        { nom: 'Chardon-marie', interet: 'Protège et aide à régénérer le foie.', especes: 'chien, chat, cheval', precautions: 'Très bien toléré.' },
        { nom: 'Desmodium', interet: 'Protecteur hépatique.', especes: 'chien, chat, cheval', precautions: '' },
        { nom: 'Artichaut (feuilles)', interet: 'Stimule la production de bile, digestion des graisses.', especes: 'chien, cheval', precautions: 'Pas en cas de calculs ou d\'obstruction des voies biliaires.' },
        { nom: 'Radis noir', interet: 'Drainage hépatobiliaire.', especes: 'chien, cheval', precautions: 'Mêmes précautions que l\'artichaut. Cure courte.' },
        { nom: 'Pissenlit', interet: 'Draine foie et reins.', especes: 'chien, chat, cheval', precautions: 'Diurétique : eau à volonté.' }
      ],
      complements: [
        { nom: 'Cures de drainage (printemps, automne)', interet: '2 à 3 semaines au changement de saison.', note: '' }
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
        { nom: 'D-mannose', interet: 'Même principe que la canneberge.', note: '' },
        { nom: 'Glucosamine (forme vessie)', interet: 'Protège la paroi de la vessie (cystite idiopathique du chat).', note: '' }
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
        { nom: 'Thym', interet: 'Antiseptique et expectorant.', especes: 'chien, cheval', precautions: 'Plante séchée. Jamais d\'huile essentielle chez le chat.' },
        { nom: 'Plantain', interet: 'Adoucit les voies respiratoires irritées.', especes: 'chien, chat, cheval', precautions: '' },
        { nom: 'Eucalyptus (feuilles)', interet: 'Dégage les voies respiratoires.', especes: 'cheval', precautions: 'Toxique pour le chien et le chat par voie orale. Huile essentielle interdite chez le chat.' },
        { nom: 'Réglisse', interet: 'Adoucissante pour la toux.', especes: 'cheval', precautions: 'Voir la fiche Estomac (cures courtes).' },
        { nom: 'Échinacée', interet: 'Soutient les défenses en début d\'infection.', especes: 'chien, chat, cheval', precautions: 'Cures courtes. Pas chez l\'animal atteint de maladie auto-immune.' }
      ],
      complements: [],
      vigilance: ['Fièvre, jetage épais, respiration rapide au repos : vétérinaire.', 'Cheval : foin trempé ou dépoussiéré, litière sans poussière, vie au pré.']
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
        { nom: 'Tilleul', interet: 'Apaisant doux, sommeil.', especes: 'chien, chat, cheval', precautions: '' }
      ],
      complements: [
        { nom: 'Magnésium', interet: 'Animaux nerveux et contractés.', note: '' },
        { nom: 'L-tryptophane, alpha-casozépine', interet: 'Compléments anti-stress pour chien et chat.', note: '' },
        { nom: 'Phéromones apaisantes (diffuseur, collier)', interet: 'Chien et chat.', note: 'Pas un complément alimentaire, mais souvent utile.' }
      ],
      vigilance: ['Changement brutal de comportement (agressivité, prostration) : chercher d\'abord une douleur.']
    },
    {
      id: 'peau',
      nom: 'Peau et pelage',
      type: 'autre',
      icone: '✨',
      resume: 'Pelage terne, mue difficile, démangeaisons, peau sèche.',
      plantes: [
        { nom: 'Bardane', interet: 'Draine la peau, problèmes cutanés.', especes: 'chien, cheval', precautions: '' },
        { nom: 'Ortie', interet: 'Reminéralisante, beauté du poil.', especes: 'chien, chat, cheval', precautions: '' },
        { nom: 'Huile de lin / de cameline', interet: 'Oméga-3 végétaux, brillance du poil.', especes: 'chien, cheval', precautions: 'Chez le chien et le chat, l\'huile de poisson est mieux utilisée.' }
      ],
      complements: [
        { nom: 'Oméga-3 (huile de poisson)', interet: 'Peau, démangeaisons, inflammation cutanée.', note: '' },
        { nom: 'Levure de bière, biotine, zinc', interet: 'Qualité du poil et de la corne (sabots).', note: 'Biotine : utile aussi pour la corne du cheval (plusieurs mois).' }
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
        { nom: 'Ortie', interet: 'Reminéralisante.', especes: 'chien, chat, cheval', precautions: '' },
        { nom: 'Églantier (cynorrhodon)', interet: 'Riche en vitamine C.', especes: 'chien, cheval', precautions: '' }
      ],
      complements: [
        { nom: 'Spiruline', interet: 'Protéines, fer et micronutriments.', note: '' },
        { nom: 'Levure de bière', interet: 'Vitamines B.', note: '' },
        { nom: 'Probiotiques', interet: 'Une grande part de l\'immunité passe par l\'intestin.', note: '' }
      ],
      vigilance: ['Convalescence après opération : suivre d\'abord les consignes du vétérinaire.']
    }
  ]
};
