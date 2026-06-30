/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TranslationSchema {
  metadata: {
    title: string;
    description: string;
  };
  tabs: {
    parties: string;
    coalitions: string;
    branding: string;
    options: string;
    slides?: string;
  };
  buttons: {
    new: string;
    save: string;
    load: string;
    exportPng4k: string;
    exportPng1080p: string;
    exportSvg: string;
    presentation: string;
    install: string;
    exitPresentation: string;
    addParty: string;
    addCoalition: string;
    delete: string;
    close: string;
    next: string;
    back: string;
    start: string;
    dontShowAgain: string;
  };
  parties: {
    title: string;
    name: string;
    seats: string;
    color: string;
    totalSeats: string;
    majority: string;
    addBtn: string;
    placeholderName: string;
    noParties: string;
  };
  coalitions: {
    title: string;
    name: string;
    assign: string;
    seats: string;
    majorityLine: string;
    addBtn: string;
    placeholderName: string;
    noCoalitions: string;
  };
  branding: {
    title: string;
    uploadLogo: string;
    chartTitle: string;
    chartSubtitle: string;
    placeholderTitle: string;
    placeholderSubtitle: string;
    showLogo: string;
    logoPosition: string;
    positions: {
      bottomRight: string;
      bottomLeft: string;
      topRight: string;
    };
  };
  options: {
    title: string;
    style: string;
    styles: {
      semiCircle: string;
      horseshoe: string;
      fullCircle: string;
      westminster: string;
      eu: string;
      china: string;
    };
    showLabels: string;
    showPercentages: string;
    showTotal: string;
    showMajority: string;
    pointSize: string;
    spacing: string;
  };
  onboarding: {
    welcome: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
  };
  export: {
    watermark: string;
  };
  slides?: {
    title: string;
    addBtn: string;
    slide: string;
    cannotDeleteLast: string;
    confirmDelete: string;
    copy: string;
    defaultTitle: string;
    defaultNotes: string;
    fontFamily: string;
    fontSize: string;
    paperStyle: string;
    toggleNotes: string;
  };
}

export const translations: Record<string, TranslationSchema> = {
  fr: {
    metadata: {
      title: "My Parliament Creator - Créateur d'hémicycle gratuit",
      description: "Créez un hémicycle interactif en 30s. 6 styles : Westminster, UE, ANP Chine. Coalitions, export 4K. 100% gratuit."
    },
    tabs: {
      parties: "Partis",
      coalitions: "Coalitions",
      branding: "Branding",
      options: "Options d'affichage",
      slides: "Diaporamas & Notes"
    },
    buttons: {
      new: "Nouveau",
      save: "Sauvegarder JSON",
      load: "Charger JSON",
      exportPng4k: "Export PNG 4K",
      exportPng1080p: "Export PNG 1080p",
      exportSvg: "Export SVG",
      presentation: "Mode Présentation",
      install: "Installer l'app",
      exitPresentation: "Quitter la Présentation (Échap)",
      addParty: "Ajouter un parti",
      addCoalition: "Créer une coalition",
      delete: "Supprimer",
      close: "Fermer",
      next: "Suivant",
      back: "Retour",
      start: "Commencer",
      dontShowAgain: "Ne plus afficher"
    },
    parties: {
      title: "Gestion des Partis",
      name: "Nom du parti",
      seats: "Sièges",
      color: "Couleur",
      totalSeats: "Total des sièges",
      majority: "Majorité absolue",
      addBtn: "Ajouter",
      placeholderName: "Ex: Parti Populaire",
      noParties: "Aucun parti. Ajoutez votre premier parti ci-dessus !"
    },
    coalitions: {
      title: "Gestion des Coalitions",
      name: "Nom de la coalition",
      assign: "Partis membres",
      seats: "Sièges de la coalition",
      majorityLine: "Seuil de majorité",
      addBtn: "Créer",
      placeholderName: "Ex: Majorité Présidentielle",
      noCoalitions: "Aucune coalition créée. Regroupez vos partis ci-dessus !"
    },
    branding: {
      title: "Identité Visuelle",
      uploadLogo: "Téléverser un logo (PNG/SVG)",
      chartTitle: "Titre du graphique",
      chartSubtitle: "Sous-titre",
      placeholderTitle: "Ex: Assemblée Nationale",
      placeholderSubtitle: "Ex: Projections de sièges - 2026",
      showLogo: "Afficher le logo sur l'export",
      logoPosition: "Position du logo",
      positions: {
        bottomRight: "En bas à droite",
        bottomLeft: "En bas à gauche",
        topRight: "En haut à droite"
      }
    },
    options: {
      title: "Options de Visualisation",
      style: "Style de l'hémicycle",
      styles: {
        semiCircle: "Demi-cercle classique (180°)",
        horseshoe: "Fer à cheval (240°)",
        fullCircle: "Cercle complet (360°)",
        westminster: "Westminster UK (Face-à-face)",
        eu: "Union Européenne (Hémicycle UE)",
        china: "ANP Chinoise (Haute densité)"
      },
      showLabels: "Afficher les étiquettes",
      showPercentages: "Afficher les pourcentages",
      showTotal: "Afficher le total des sièges",
      showMajority: "Afficher la ligne de majorité",
      pointSize: "Taille des sièges",
      spacing: "Espacement des rangs"
    },
    onboarding: {
      welcome: "Bienvenue sur My Parliament Creator !",
      step1Title: "1. Ajoutez vos partis",
      step1Desc: "Saisissez les noms de vos partis politiques, attribuez-leur un nombre de sièges et une couleur. Réorganisez-les par glisser-déposer de gauche à droite.",
      step2Title: "2. Créez des coalitions",
      step2Desc: "Regroupez différents partis dans des coalitions pour voir s'ils atteignent le seuil de majorité absolue de l'assemblée.",
      step3Title: "3. Personnalisez & Exportez",
      step3Desc: "Ajustez le style de l'hémicycle (Westminster, UE, Chine...), importez votre logo, et exportez instantanément votre graphique en PNG 4K ou SVG."
    },
    export: {
      watermark: "Créé avec parliament-creator-app.vercel.app"
    },
    slides: {
      title: "Diaporamas & Notes Scénarios",
      addBtn: "Nouvelle diapoisitive",
      slide: "Scénario",
      cannotDeleteLast: "Vous devez conserver au moins un scénario.",
      confirmDelete: "Supprimer ce scénario et ses notes ?",
      copy: "Copie",
      defaultTitle: "Nouveau Scénario",
      defaultNotes: "<div><strong>Note de mouvement politique</strong></div><div>Saisissez vos observations sur la structure de l'hémicycle ici. Utilisez la barre d'outils pour modifier la police de l'écriture, la taille, ou appliquer un style de papier comme dans Samsung Notes !</div>",
      fontFamily: "Police d'écriture",
      fontSize: "Taille de police",
      paperStyle: "Papier",
      toggleNotes: "Afficher le bloc de notes"
    }
  },
  en: {
    metadata: {
      title: "My Parliament Creator - Free Hemicycle Generator",
      description: "Create an interactive parliament chart in 30 seconds. 6 styles: Westminster, EU, China NPC. Coalitions, 4K export. 100% free."
    },
    tabs: {
      parties: "Parties",
      coalitions: "Coalitions",
      branding: "Branding",
      options: "Options",
      slides: "Slides & Notes"
    },
    buttons: {
      new: "New",
      save: "Save JSON",
      load: "Load JSON",
      exportPng4k: "Export 4K PNG",
      exportPng1080p: "Export 1080p PNG",
      exportSvg: "Export SVG",
      presentation: "Presentation Mode",
      install: "Install App",
      exitPresentation: "Exit Presentation (Esc)",
      addParty: "Add Party",
      addCoalition: "Create Coalition",
      delete: "Delete",
      close: "Close",
      next: "Next",
      back: "Back",
      start: "Get Started",
      dontShowAgain: "Don't show again"
    },
    parties: {
      title: "Party Management",
      name: "Party name",
      seats: "Seats",
      color: "Color",
      totalSeats: "Total Seats",
      majority: "Absolute Majority",
      addBtn: "Add",
      placeholderName: "e.g. Social Democrats",
      noParties: "No parties added. Add your first party above!"
    },
    coalitions: {
      title: "Coalition Management",
      name: "Coalition name",
      assign: "Member Parties",
      seats: "Coalition Seats",
      majorityLine: "Majority Threshold",
      addBtn: "Create",
      placeholderName: "e.g. Governing Coalition",
      noCoalitions: "No coalitions created. Group your parties above!"
    },
    branding: {
      title: "Branding & Labels",
      uploadLogo: "Upload Custom Logo (PNG/SVG)",
      chartTitle: "Chart Title",
      chartSubtitle: "Subtitle",
      placeholderTitle: "e.g. National Parliament",
      placeholderSubtitle: "e.g. Seat Projections - 2026",
      showLogo: "Show logo on export",
      logoPosition: "Logo Position",
      positions: {
        bottomRight: "Bottom-Right",
        bottomLeft: "Bottom-Left",
        topRight: "Top-Right"
      }
    },
    options: {
      title: "Display Options",
      style: "Hemicycle Style",
      styles: {
        semiCircle: "Classic Semi-Circle (180°)",
        horseshoe: "Horseshoe (240°)",
        fullCircle: "Full Circle (360°)",
        westminster: "Westminster UK (Face-to-Face)",
        eu: "European Union (Strasbourg Style)",
        china: "China NPC (High Density Square)"
      },
      showLabels: "Show Labels",
      showPercentages: "Show Percentages",
      showTotal: "Show Total Seats",
      showMajority: "Show Majority Line",
      pointSize: "Seat Size",
      spacing: "Row Spacing"
    },
    onboarding: {
      welcome: "Welcome to My Parliament Creator!",
      step1Title: "1. Add Your Parties",
      step1Desc: "Enter the names of your political parties, assign their seats and color. Drag and drop to reorder from left to right.",
      step2Title: "2. Create Coalitions",
      step2Desc: "Combine different parties into coalitions to see if they pass the absolute majority threshold.",
      step3Title: "3. Customize & Export",
      step3Desc: "Adjust the hemicycle style (Westminster, EU, China...), upload your logo, and export your high-resolution PNG or SVG."
    },
    export: {
      watermark: "Created with parliament-creator-app.vercel.app"
    },
    slides: {
      title: "Political Slides & Scenario Notes",
      addBtn: "Add Slide / Scenario",
      slide: "Scenario",
      cannotDeleteLast: "You must keep at least one scenario.",
      confirmDelete: "Delete this scenario slide and its notes?",
      copy: "Copy",
      defaultTitle: "New Scenario",
      defaultNotes: "<div><strong>Political Move Notes</strong></div><div>Type your notes and analysis about political moves here. Use the formatting toolbar above to adjust writing fonts, pen colors, highlighter colors, text styling, and paper styles like in Samsung Notes!</div>",
      fontFamily: "Writing Font",
      fontSize: "Font Size",
      paperStyle: "Paper Background",
      toggleNotes: "Show Notes Panel"
    }
  },
  es: {
    metadata: {
      title: "My Parliament Creator - Generador de Hemiciclos Gratis",
      description: "Crea un hemiciclo interactivo en 30s. 6 estilos: Westminster, UE, APN China. Coaliciones, exportación 4K. 100% gratis."
    },
    tabs: {
      parties: "Partidos",
      coalitions: "Coaliciones",
      branding: "Personalización",
      options: "Opciones"
    },
    buttons: {
      new: "Nuevo",
      save: "Guardar JSON",
      load: "Cargar JSON",
      exportPng4k: "Exportar PNG 4K",
      exportPng1080p: "Exportar PNG 1080p",
      exportSvg: "Exportar SVG",
      presentation: "Modo Presentación",
      install: "Instalar App",
      exitPresentation: "Salir de Presentación (Esc)",
      addParty: "Añadir Partido",
      addCoalition: "Crear Coalición",
      delete: "Eliminar",
      close: "Cerrar",
      next: "Siguiente",
      back: "Atrás",
      start: "Comenzar",
      dontShowAgain: "No volver a mostrar"
    },
    parties: {
      title: "Gestión de Partidos",
      name: "Nombre del partido",
      seats: "Escaños",
      color: "Color",
      totalSeats: "Total de Escaños",
      majority: "Mayoría Absoluta",
      addBtn: "Añadir",
      placeholderName: "Ej: Partido Popular",
      noParties: "No hay partidos. ¡Añada su primer partido arriba!"
    },
    coalitions: {
      title: "Gestión de Coaliciones",
      name: "Nombre de la coalición",
      assign: "Partidos Miembros",
      seats: "Escaños de Coalición",
      majorityLine: "Umbral de Mayoría",
      addBtn: "Crear",
      placeholderName: "Ej: Coalición de Gobierno",
      noCoalitions: "No hay coaliciones creadas. ¡Agrupe sus partidos arriba!"
    },
    branding: {
      title: "Branding y Títulos",
      uploadLogo: "Subir Logo Personalizado (PNG/SVG)",
      chartTitle: "Título del Gráfico",
      chartSubtitle: "Subtítulo",
      placeholderTitle: "Ej: Parlamento Nacional",
      placeholderSubtitle: "Ej: Proyecciones de escaños - 2026",
      showLogo: "Mostrar logo en exportación",
      logoPosition: "Posición del Logo",
      positions: {
        bottomRight: "Abajo a la derecha",
        bottomLeft: "Abajo a la izquierda",
        topRight: "Arriba a la derecha"
      }
    },
    options: {
      title: "Opciones de Visualización",
      style: "Estilo del Hemiciclo",
      styles: {
        semiCircle: "Semicírculo Clásico (180°)",
        horseshoe: "Herradura (240°)",
        fullCircle: "Círculo Completo (360°)",
        westminster: "Westminster UK (Frente a Frente)",
        eu: "Unión Europea (Estilo Estrasburgo)",
        china: "APN China (Alta Densidad)"
      },
      showLabels: "Mostrar Etiquetas",
      showPercentages: "Mostrar Porcentajes",
      showTotal: "Mostrar Escaños Totales",
      showMajority: "Mostrar Línea de Mayoría",
      pointSize: "Tamaño de Escaños",
      spacing: "Espaciado de Filas"
    },
    onboarding: {
      welcome: "¡Bienvenido a My Parliament Creator!",
      step1Title: "1. Añada sus Partidos",
      step1Desc: "Escriba el nombre de sus partidos políticos, asigne escaños y un color. Arrastre y suelte para ordenarlos de izquierda a derecha.",
      step2Title: "2. Cree Coaliciones",
      step2Desc: "Agrupe diferentes partidos en coaliciones para verificar si superan el umbral de mayoría absoluta.",
      step3Title: "3. Personalice y Exporte",
      step3Desc: "Ajuste el estilo de hemiciclo (Westminster, UE, China...), suba su logo y exporte instantáneamente en PNG de alta resolución o SVG."
    },
    export: {
      watermark: "Creado con parliament-creator-app.vercel.app"
    }
  },
  de: {
    metadata: {
      title: "My Parliament Creator - Kostenloser Sitzplan-Generator",
      description: "Erstellen Sie in 30 Sekunden ein interaktives Parlamentsdiagramm. 6 Stile. Koalitionen, 4K-Export. 100 % kostenlos."
    },
    tabs: {
      parties: "Parteien",
      coalitions: "Koalitionen",
      branding: "Branding",
      options: "Optionen"
    },
    buttons: {
      new: "Neu",
      save: "JSON Speichern",
      load: "JSON Laden",
      exportPng4k: "4K PNG Exportieren",
      exportPng1080p: "1080p PNG Exportieren",
      exportSvg: "SVG Exportieren",
      presentation: "Präsentationsmodus",
      install: "App Installieren",
      exitPresentation: "Präsentation beenden (Esc)",
      addParty: "Partei hinzufügen",
      addCoalition: "Koalition gründen",
      delete: "Löschen",
      close: "Schließen",
      next: "Weiter",
      back: "Zurück",
      start: "Starten",
      dontShowAgain: "Nicht mehr anzeigen"
    },
    parties: {
      title: "Parteienverwaltung",
      name: "Parteiname",
      seats: "Sitze",
      color: "Farbe",
      totalSeats: "Sitze Gesamt",
      majority: "Absolute Mehrheit",
      addBtn: "Hinzufügen",
      placeholderName: "z.B. Sozialdemokraten",
      noParties: "Keine Parteien hinzugefügt. Fügen Sie oben Ihre erste Partei hinzu!"
    },
    coalitions: {
      title: "Koalitionsverwaltung",
      name: "Koalitionsname",
      assign: "Mitgliedsparteien",
      seats: "Koalitionssitze",
      majorityLine: "Mehrheitsschwelle",
      addBtn: "Erstellen",
      placeholderName: "z.B. Regierungskoalition",
      noCoalitions: "Keine Koalitionen gegründet. Gruppieren Sie Ihre Parteien oben!"
    },
    branding: {
      title: "Branding & Titel",
      uploadLogo: "Eigenes Logo hochladen (PNG/SVG)",
      chartTitle: "Diagrammtitel",
      chartSubtitle: "Untertitel",
      placeholderTitle: "z.B. Nationalparlament",
      placeholderSubtitle: "z.B. Sitzverteilung - 2026",
      showLogo: "Logo beim Export anzeigen",
      logoPosition: "Logo-Position",
      positions: {
        bottomRight: "Unten rechts",
        bottomLeft: "Unten links",
        topRight: "Oben rechts"
      }
    },
    options: {
      title: "Anzeigeoptionen",
      style: "Parlamentsstil",
      styles: {
        semiCircle: "Klassischer Halbkreis (180°)",
        horseshoe: "Hufeisenform (240°)",
        fullCircle: "Voller Kreis (360°)",
        westminster: "Westminster UK (Gegenüber)",
        eu: "Europäische Union (Straßburg-Stil)",
        china: "China NVK (Hohe Dichte)"
      },
      showLabels: "Labels anzeigen",
      showPercentages: "Prozentsätze anzeigen",
      showTotal: "Gesamtsitze anzeigen",
      showMajority: "Mehrheitslinie anzeigen",
      pointSize: "Sitzgröße",
      spacing: "Reihenabstand"
    },
    onboarding: {
      welcome: "Willkommen beim My Parliament Creator!",
      step1Title: "1. Parteien hinzufügen",
      step1Desc: "Geben Sie die Namen Ihrer politischen Parteien ein, weisen Sie Sitze und Farben zu. Ziehen Sie sie, um sie von links nach rechts neu zu ordnen.",
      step2Title: "2. Koalitionen erstellen",
      step2Desc: "Fassen Sie verschiedene Parteien zu Koalitionen zusammen, um zu sehen, ob sie die absolute Mehrheit erreichen.",
      step3Title: "3. Anpassen & Exportieren",
      step3Desc: "Passen Sie den Parlamentsstil an (Westminster, EU, China...), laden Sie Ihr Logo hoch und exportieren Sie in hochauflösendem PNG oder SVG."
    },
    export: {
      watermark: "Erstellt mit parliament-creator-app.vercel.app"
    }
  },
  it: {
    metadata: {
      title: "My Parliament Creator - Generatore di Emicicli Gratuito",
      description: "Crea un emiciclo parlamentare interattivo in 30s. 6 stili. Coalizioni, esportazione 4K. 100% gratuito."
    },
    tabs: {
      parties: "Partiti",
      coalitions: "Coalizioni",
      branding: "Branding",
      options: "Opzioni"
    },
    buttons: {
      new: "Nuovo",
      save: "Salva JSON",
      load: "Carica JSON",
      exportPng4k: "Esporta PNG 4K",
      exportPng1080p: "Esporta PNG 1080p",
      exportSvg: "Esporta SVG",
      presentation: "Modalità Presentazione",
      install: "Installa App",
      exitPresentation: "Esci da Presentazione (Esc)",
      addParty: "Aggiungi Partito",
      addCoalition: "Crea Coalizione",
      delete: "Elimina",
      close: "Chiudi",
      next: "Successivo",
      back: "Indietro",
      start: "Inizia",
      dontShowAgain: "Non mostrare più"
    },
    parties: {
      title: "Gestione dei Partiti",
      name: "Nome del partito",
      seats: "Seggi",
      color: "Colore",
      totalSeats: "Seggi Totali",
      majority: "Maggioranza Assoluta",
      addBtn: "Aggiungi",
      placeholderName: "Es: Partito Popolare",
      noParties: "Nessun partito aggiunto. Aggiungi il tuo primo partito sopra!"
    },
    coalitions: {
      title: "Gestione delle Coalizioni",
      name: "Nome della coalizione",
      assign: "Partiti Membri",
      seats: "Seggi Coalizione",
      majorityLine: "Soglia di Maggioranza",
      addBtn: "Crea",
      placeholderName: "Es: Coalizione di Governo",
      noCoalitions: "Nessuna coalizione creata. Raggruppa i tuoi partiti sopra!"
    },
    branding: {
      title: "Branding e Titoli",
      uploadLogo: "Carica Logo Personalizzato (PNG/SVG)",
      chartTitle: "Titolo del Grafico",
      chartSubtitle: "Sottotitolo",
      placeholderTitle: "Es: Parlamento Nazionale",
      placeholderSubtitle: "Es: Proiezione dei seggi - 2026",
      showLogo: "Mostra logo nell'esportazione",
      logoPosition: "Posizione del Logo",
      positions: {
        bottomRight: "In basso a destra",
        bottomLeft: "In basso a sinistra",
        topRight: "In alto a destra"
      }
    },
    options: {
      title: "Opzioni di Visualizzazione",
      style: "Stile dell'Emiciclo",
      styles: {
        semiCircle: "Semicircolo Classico (180°)",
        horseshoe: "Ferro di Cavallo (240°)",
        fullCircle: "Cerchio Completo (360°)",
        westminster: "Westminster UK (Fronte a Fronte)",
        eu: "Unione Europea (Stile Strasburgo)",
        china: "APN Cinese (Alta Densità)"
      },
      showLabels: "Mostra Etichette",
      showPercentages: "Mostra Percentuali",
      showTotal: "Mostra Seggi Totali",
      showMajority: "Mostra Linea di Maggioranza",
      pointSize: "Dimensione Seggi",
      spacing: "Spaziatura Righe"
    },
    onboarding: {
      welcome: "Benvenuto su My Parliament Creator!",
      step1Title: "1. Aggiungi i Tuoi Partiti",
      step1Desc: "Inserisci il nome dei partiti politici, assegna i seggi e un colore. Trascina e rilascia per ordinarli da sinistra a destra.",
      step2Title: "2. Crea Coalizioni",
      step2Desc: "Raggruppa diversi partiti in coalizioni per verificare se superano la soglia della maggioranza assoluta.",
      step3Title: "3. Personalizza ed Esporta",
      step3Desc: "Regola lo stile dell'emiciclo (Westminster, UE, Cina...), carica il tuo logo ed esporta istantaneamente in PNG 4K o SVG."
    },
    export: {
      watermark: "Creato con parliament-creator-app.vercel.app"
    }
  },
  pt: {
    metadata: {
      title: "My Parliament Creator - Gerador de Hemiciclos Gratuito",
      description: "Crie um gráfico parlamentar interativo em 30s. 6 estilos. Coligações, exportação 4K. 100% gratuito."
    },
    tabs: {
      parties: "Partidos",
      coalitions: "Coligações",
      branding: "Branding",
      options: "Opções"
    },
    buttons: {
      new: "Novo",
      save: "Gravar JSON",
      load: "Carregar JSON",
      exportPng4k: "Exportar PNG 4K",
      exportPng1080p: "Exportar PNG 1080p",
      exportSvg: "Exportar SVG",
      presentation: "Modo Apresentação",
      install: "Instalar App",
      exitPresentation: "Sair da Apresentação (Esc)",
      addParty: "Adicionar Partido",
      addCoalition: "Criar Coligação",
      delete: "Eliminar",
      close: "Fechar",
      next: "Seguinte",
      back: "Voltar",
      start: "Iniciar",
      dontShowAgain: "Não mostrar novamente"
    },
    parties: {
      title: "Gestão de Partidos",
      name: "Nome do partido",
      seats: "Assentos",
      color: "Cor",
      totalSeats: "Total de Assentos",
      majority: "Maioria Absoluta",
      addBtn: "Adicionar",
      placeholderName: "Ex: Partido Popular",
      noParties: "Nenhum partido adicionado. Adicione o seu primeiro partido acima!"
    },
    coalitions: {
      title: "Gestão de Coligações",
      name: "Nome da coligação",
      assign: "Partidos Membros",
      seats: "Assentos da Coligação",
      majorityLine: "Limiar de Maioria",
      addBtn: "Criar",
      placeholderName: "Ex: Aliança de Governo",
      noCoalitions: "Nenhuma coligação criada. Agrupe os seus partidos acima!"
    },
    branding: {
      title: "Branding e Títulos",
      uploadLogo: "Carregar Logo Personalizado (PNG/SVG)",
      chartTitle: "Título do Gráfico",
      chartSubtitle: "Subtítulo",
      placeholderTitle: "Ex: Parlamento Nacional",
      placeholderSubtitle: "Ex: Projeção de deputados - 2026",
      showLogo: "Mostrar logo na exportação",
      logoPosition: "Posição do Logo",
      positions: {
        bottomRight: "Fundo à direita",
        bottomLeft: "Fundo à esquerda",
        topRight: "Topo à direita"
      }
    },
    options: {
      title: "Opções de Visualização",
      style: "Estilo do Hemiciclo",
      styles: {
        semiCircle: "Semicírculo Clássico (180°)",
        horseshoe: "Ferradura (240°)",
        fullCircle: "Círculo Completo (360°)",
        westminster: "Westminster UK (Frente a Frente)",
        eu: "União Europeia (Estilo Estrasburgo)",
        china: "APN Chinesa (Alta Densidade)"
      },
      showLabels: "Mostrar Etiquetas",
      showPercentages: "Mostrar Percentagens",
      showTotal: "Mostrar Assentos Totais",
      showMajority: "Mostrar Linha de Maioria",
      pointSize: "Tamanho dos Assentos",
      spacing: "Espaçamento das Linhas"
    },
    onboarding: {
      welcome: "Bem-vindo ao My Parliament Creator!",
      step1Title: "1. Adicione os Seus Partidos",
      step1Desc: "Insira os nomes dos partidos políticos, atribua os seus assentos e uma cor. Arraste e solte para os reordenar da esquerda para a direita.",
      step2Title: "2. Crie Coligações",
      step2Desc: "Agrupe partidos em coligações para verificar se atingem o limiar de maioria absoluta do parlamento.",
      step3Title: "3. Personalize e Exporte",
      step3Desc: "Ajuste o estilo do hemiciclo (Westminster, UE, China...), carregue o seu logo e exporte instantaneamente em PNG 4K ou SVG."
    },
    export: {
      watermark: "Criado com parliament-creator-app.vercel.app"
    }
  },
  "pt-BR": {
    metadata: {
      title: "My Parliament Creator - Gerador de Hemiciclos Gratuito",
      description: "Crie um gráfico parlamentar interativo em 30s. 6 estilos: Westminster, UE, China. Coligações, exportação 4K. 100% gratuito."
    },
    tabs: {
      parties: "Partidos",
      coalitions: "Coligações",
      branding: "Marca & Logos",
      options: "Opções de Tela"
    },
    buttons: {
      new: "Novo",
      save: "Salvar JSON",
      load: "Carregar JSON",
      exportPng4k: "Exportar PNG 4K",
      exportPng1080p: "Exportar PNG 1080p",
      exportSvg: "Exportar SVG",
      presentation: "Modo Apresentação",
      install: "Instalar App",
      exitPresentation: "Sair da Apresentação (Esc)",
      addParty: "Adicionar Partido",
      addCoalition: "Criar Coligação",
      delete: "Excluir",
      close: "Fechar",
      next: "Avançar",
      back: "Voltar",
      start: "Começar",
      dontShowAgain: "Não mostrar de novo"
    },
    parties: {
      title: "Controle de Partidos",
      name: "Nome do partido",
      seats: "Cadeiras",
      color: "Cor",
      totalSeats: "Total de Cadeiras",
      majority: "Maioria Absoluta",
      addBtn: "Adicionar",
      placeholderName: "Ex: Partido Democrático",
      noParties: "Nenhum partido adicionado. Adicione seu primeiro partido acima!"
    },
    coalitions: {
      title: "Controle de Coligações",
      name: "Nome da coligação",
      assign: "Partidos Integrantes",
      seats: "Cadeiras da Coligação",
      majorityLine: "Linha de Maioria",
      addBtn: "Criar",
      placeholderName: "Ex: Aliança de Governo",
      noCoalitions: "Nenhuma coligação criada. Agrupe seus partidos acima!"
    },
    branding: {
      title: "Marca & Textos",
      uploadLogo: "Enviar Logotipo (PNG/SVG)",
      chartTitle: "Título do Gráfico",
      chartSubtitle: "Subtítulo",
      placeholderTitle: "Ex: Congresso Nacional",
      placeholderSubtitle: "Ex: Projeção de cadeiras - 2026",
      showLogo: "Mostrar logo na exportação",
      logoPosition: "Posição do Logo",
      positions: {
        bottomRight: "Inferior direito",
        bottomLeft: "Inferior esquerdo",
        topRight: "Superior direito"
      }
    },
    options: {
      title: "Ajustes de Exibição",
      style: "Estilo do Hemiciclo",
      styles: {
        semiCircle: "Semicírculo Clássico (180°)",
        horseshoe: "Herradura (240°)",
        fullCircle: "Círculo Completo (360°)",
        westminster: "Westminster UK (Frente a Frente)",
        eu: "União Europeia (Estilo Estrasburgo)",
        china: "APN Chinesa (Alta Densidade)"
      },
      showLabels: "Exibir Legendas",
      showPercentages: "Exibir Porcentagens",
      showTotal: "Exibir Total de Cadeiras",
      showMajority: "Exibir Linha de Maioria",
      pointSize: "Tamanho das Cadeiras",
      spacing: "Espaçamento de Linhas"
    },
    onboarding: {
      welcome: "Boas-vindas ao My Parliament Creator!",
      step1Title: "1. Adicione os Partidos",
      step1Desc: "Digite os nomes dos partidos, defina o número de cadeiras e cores. Arraste e solte para ordenar da esquerda para a direita.",
      step2Title: "2. Crie Coligações",
      step2Desc: "Agrupe partidos diferentes em coligações para monitorar se ultrapassam o limiar de maioria absoluta.",
      step3Title: "3. Ajuste e Exporte",
      step3Desc: "Altere o formato do hemiciclo (Westminster, UE, China...), envie sua logo e exporte direto em PNG de alta definição ou SVG."
    },
    export: {
      watermark: "Criado com parliament-creator-app.vercel.app"
    }
  },
  zh: {
    metadata: {
      title: "My Parliament Creator - 免费议会席位图生成器",
      description: "在30秒内创建交互式议会席位图。支持威斯敏斯特、欧盟、中国全国人大等6种风格。联盟管理，4K导出。100%免费。"
    },
    tabs: {
      parties: "政党",
      coalitions: "政治联盟",
      branding: "品牌与标题",
      options: "显示选项"
    },
    buttons: {
      new: "新建",
      save: "保存 JSON",
      load: "加载 JSON",
      exportPng4k: "导出 4K PNG",
      exportPng1080p: "导出 1080p PNG",
      exportSvg: "导出 SVG",
      presentation: "演示模式",
      install: "安装应用",
      exitPresentation: "退出演示 (Esc)",
      addParty: "添加政党",
      addCoalition: "创建联盟",
      delete: "删除",
      close: "关闭",
      next: "下一步",
      back: "上一步",
      start: "开始使用",
      dontShowAgain: "不再显示"
    },
    parties: {
      title: "政党管理",
      name: "政党名称",
      seats: "席位数",
      color: "代表颜色",
      totalSeats: "总席位数",
      majority: "绝对多数门槛",
      addBtn: "添加",
      placeholderName: "例如：社会民主党",
      noParties: "尚未添加政党。请在上方添加您的第一个政党！"
    },
    coalitions: {
      title: "联盟管理",
      name: "联盟名称",
      assign: "成员政党",
      seats: "联盟总席位",
      majorityLine: "多数席位线",
      addBtn: "创建联盟",
      placeholderName: "例如：执政联盟",
      noCoalitions: "尚未创建联盟。请在上方合并政党来组建联盟！"
    },
    branding: {
      title: "个性化与标题",
      uploadLogo: "上传自定义Logo (PNG/SVG)",
      chartTitle: "图表标题",
      chartSubtitle: "副标题",
      placeholderTitle: "例如：国民议会",
      placeholderSubtitle: "例如：2026年席位预测",
      showLogo: "导出时显示Logo",
      logoPosition: "Logo 位置",
      positions: {
        bottomRight: "右下角",
        bottomLeft: "左下角",
        topRight: "右上角"
      }
    },
    options: {
      title: "显示与样式设置",
      style: "席位图样式",
      styles: {
        semiCircle: "经典半圆形 (180°)",
        horseshoe: "马蹄形 (240°)",
        fullCircle: "完整圆形 (360°)",
        westminster: "英国威斯敏斯特对立式",
        eu: "欧洲议会半圆空心式",
        china: "中国全国人大高密度矩阵式"
      },
      showLabels: "显示标签",
      showPercentages: "显示百分比",
      showTotal: "显示总席位数",
      showMajority: "显示半数绝对多数线",
      pointSize: "席位点大小",
      spacing: "行间距"
    },
    onboarding: {
      welcome: "欢迎使用 My Parliament Creator！",
      step1Title: "1. 添加您的政党",
      step1Desc: "输入政党名称，分配席位数并选择颜色。支持通过拖拽，按照从左到右的顺序进行重新排序。",
      step2Title: "2. 组建政治联盟",
      step2Desc: "将多个不同的政党合并到政治联盟中，查看它们是否能通过绝对多数席位线。",
      step3Title: "3. 自定义与导出",
      step3Desc: "调整席位图风格（威斯敏斯特、欧盟、中国人大...），上传您的自定义Logo，并立即导出高分辨率 PNG 或 SVG 矢量图。"
    },
    export: {
      watermark: "使用 parliament-creator-app.vercel.app 创建"
    }
  },
  ja: {
    metadata: {
      title: "My Parliament Creator - 無料議会席レイアウトジェネレーター",
      description: "30秒でインタラクティブな議会席配分グラフを作成。ウェストミンスター、EU、中国全人代など6つのスタイルに対応。4K書き出し、100%無料。"
    },
    tabs: {
      parties: "政党",
      coalitions: "連立・グループ",
      branding: "ブランディング・文字",
      options: "表示オプション"
    },
    buttons: {
      new: "新規作成",
      save: "JSON保存",
      load: "JSON読み込み",
      exportPng4k: "4K PNG出力",
      exportPng1080p: "1080p PNG出力",
      exportSvg: "SVG出力",
      presentation: "プレゼンテーション",
      install: "アプリをインストール",
      exitPresentation: "プレゼンテーション終了 (Esc)",
      addParty: "政党を追加",
      addCoalition: "連立グループを作成",
      delete: "削除",
      close: "閉じる",
      next: "次へ",
      back: "戻る",
      start: "始める",
      dontShowAgain: "次回から表示しない"
    },
    parties: {
      title: "政党の管理",
      name: "政党名",
      seats: "議席数",
      color: "色",
      totalSeats: "総議席数",
      majority: "過半数ライン",
      addBtn: "追加",
      placeholderName: "例: 自由民主党",
      noParties: "政党が登録されていません。上のフォームから最初の政党を追加してください！"
    },
    coalitions: {
      title: "連立・グループの管理",
      name: "グループ名",
      assign: "所属政党",
      seats: "グループ合計議席",
      majorityLine: "過半数しきい値",
      addBtn: "作成",
      placeholderName: "例: 連立政権",
      noCoalitions: "連立グループが作成されていません。上のフォームから政党をグループ化してください！"
    },
    branding: {
      title: "ブランディング設定",
      uploadLogo: "カスタムロゴをアップロード (PNG/SVG)",
      chartTitle: "グラフのタイトル",
      chartSubtitle: "サブタイトル",
      placeholderTitle: "例: 衆議院",
      placeholderSubtitle: "例: 各党議席予測 - 2026年",
      showLogo: "エクスポート時にロゴを表示",
      logoPosition: "ロゴの表示位置",
      positions: {
        bottomRight: "右下",
        bottomLeft: "左下",
        topRight: "右上"
      }
    },
    options: {
      title: "表示設定",
      style: "議場スタイル",
      styles: {
        semiCircle: "クラシック半円形 (180°)",
        horseshoe: "馬蹄形 (240°)",
        fullCircle: "完全円形 (360°)",
        westminster: "ウェストミンスター形式 (対面型)",
        eu: "欧州議会形式 (中央通路あり)",
        china: "全人代形式 (超高密度グリッド)"
      },
      showLabels: "ラベルを表示",
      showPercentages: "パーセンテージを表示",
      showTotal: "総議席数を表示",
      showMajority: "過半数ラインを表示",
      pointSize: "議席点の大きさ",
      spacing: "列の間隔"
    },
    onboarding: {
      welcome: "My Parliament Creator へようこそ！",
      step1Title: "1. 政党の追加",
      step1Desc: "政党の名前を入力し、議席数と色を決定します。ドラッグ＆ドロップで、左から右への並び順を並べ替えることができます。",
      step2Title: "2. 連立の作成",
      step2Desc: "複数の政党をグループ化して連立を組み、単独または連立で過半数に達するかを視覚化します。",
      step3Title: "3. カスタマイズと出力",
      step3Desc: "議場スタイルを選択し、任意のロゴを挿入したら、4K PNG または SVG 形式で美しく書き出しましょう。"
    },
    export: {
      watermark: "parliament-creator-app.vercel.app で作成"
    }
  },
  ru: {
    metadata: {
      title: "My Parliament Creator - Бесплатный генератор парламентских схем",
      description: "Создайте интерактивную диаграмму парламента за 30 секунд. 6 стилей: Вестминстер, ЕС, ВСНП Китая. Коалиции, экспорт в 4K. 100% бесплатно."
    },
    tabs: {
      parties: "Партии",
      coalitions: "Коалиции",
      branding: "Брендинг",
      options: "Параметры"
    },
    buttons: {
      new: "Новый",
      save: "Сохранить JSON",
      load: "Загрузить JSON",
      exportPng4k: "Экспорт PNG 4K",
      exportPng1080p: "Экспорт PNG 1080p",
      exportSvg: "Экспорт SVG",
      presentation: "Презентация",
      install: "Установить приложение",
      exitPresentation: "Выйти из презентации (Esc)",
      addParty: "Добавить партию",
      addCoalition: "Создать коалицию",
      delete: "Удалить",
      close: "Закрыть",
      next: "Далее",
      back: "Назад",
      start: "Начать",
      dontShowAgain: "Не показывать снова"
    },
    parties: {
      title: "Управление партиями",
      name: "Название партии",
      seats: "Места",
      color: "Цвет",
      totalSeats: "Всего мест",
      majority: "Абсолютное большинство",
      addBtn: "Добавить",
      placeholderName: "Пример: Народная партия",
      noParties: "Партии не добавлены. Добавьте свою первую партию выше!"
    },
    coalitions: {
      title: "Управление коалициями",
      name: "Название коалиции",
      assign: "Партии-члены",
      seats: "Мест в коалиции",
      majorityLine: "Порог большинства",
      addBtn: "Создать",
      placeholderName: "Пример: Правящая коалиция",
      noCoalitions: "Коалиции не созданы. Сгруппируйте свои партии выше!"
    },
    branding: {
      title: "Оформление и заголовки",
      uploadLogo: "Загрузить свой логотип (PNG/SVG)",
      chartTitle: "Заголовок диаграммы",
      chartSubtitle: "Подзаголовок",
      placeholderTitle: "Пример: Национальный Парламент",
      placeholderSubtitle: "Пример: Прогноз распределения мест - 2026",
      showLogo: "Показывать логотип на экспорте",
      logoPosition: "Положение логотипа",
      positions: {
        bottomRight: "Внизу справа",
        bottomLeft: "Внизу слева",
        topRight: "Вверху справа"
      }
    },
    options: {
      title: "Параметры отображения",
      style: "Стиль полукруга",
      styles: {
        semiCircle: "Классический полукруг (180°)",
        horseshoe: "Подкова (240°)",
        fullCircle: "Полный круг (360°)",
        westminster: "Вестминстер UK (Лицом к лицу)",
        eu: "Европейский союз (Стиль Страсбурга)",
        china: "ВСНП Китая (Высокая плотность)"
      },
      showLabels: "Показывать названия",
      showPercentages: "Показывать проценты",
      showTotal: "Показывать всего мест",
      showMajority: "Показывать линию большинства",
      pointSize: "Размер сидений",
      spacing: "Межрядный интервал"
    },
    onboarding: {
      welcome: "Добро пожаловать в My Parliament Creator!",
      step1Title: "1. Добавьте свои партии",
      step1Desc: "Введите названия партий, укажите количество мест и выберите цвет. Перетаскивайте партии для изменения порядка слева направо.",
      step2Title: "2. Создайте коалиции",
      step2Desc: "Объединяйте партии в коалиции, чтобы увидеть, преодолевают ли они порог абсолютного большинства.",
      step3Title: "3. Настройте и экспортируйте",
      step3Desc: "Выберите форму зала (Вестминстер, ЕС, Китай...), добавьте свой логотип и мгновенно экспортируйте результат в ультравысоком PNG или SVG."
    },
    export: {
      watermark: "Создано на parliament-creator-app.vercel.app"
    }
  },
  ar: {
    metadata: {
      title: "My Parliament Creator - صانع مخطط البرلمان المجاني",
      description: "أنشئ مخطط برلماني تفاعلي في 30 ثانية. 6 أنماط: وستمنستر، الاتحاد الأوروبي، الصين. تحالفات، تصدير بدقة 4K. مجاني 100٪."
    },
    tabs: {
      parties: "الأحزاب",
      coalitions: "التحالفات",
      branding: "الهوية والشعارات",
      options: "خيارات العرض"
    },
    buttons: {
      new: "جديد",
      save: "حفظ بصيغة JSON",
      load: "تحميل ملف JSON",
      exportPng4k: "تصدير PNG 4K",
      exportPng1080p: "تصدير PNG 1080p",
      exportSvg: "تصدير SVG",
      presentation: "وضع العرض التقديمي",
      install: "تثبيت التطبيق",
      exitPresentation: "إنهاء العرض (Esc)",
      addParty: "إضافة حزب",
      addCoalition: "إنشاء تحالف",
      delete: "حذف",
      close: "إغلاق",
      next: "التالي",
      back: "السابق",
      start: "ابدأ الآن",
      dontShowAgain: "لا تعرضه مجدداً"
    },
    parties: {
      title: "إدارة الأحزاب",
      name: "اسم الحزب",
      seats: "المقاعد",
      color: "اللون",
      totalSeats: "إجمالي المقاعد",
      majority: "الأغلبية المطلقة",
      addBtn: "إضافة",
      placeholderName: "مثال: الحزب الديمقراطي",
      noParties: "لا توجد أحزاب مضافة. أضف حزبك الأول بالأعلى!"
    },
    coalitions: {
      title: "إدارة التحالفات",
      name: "اسم التحالف",
      assign: "الأحزاب الأعضاء",
      seats: "مقاعد التحالف",
      majorityLine: "خط الأغلبية",
      addBtn: "إنشاء تحالف",
      placeholderName: "مثال: الائتلاف الحاكم",
      noCoalitions: "لا توجد تحالفات. اجمع أحزابك بالأعلى لتشكيل ائتلاف!"
    },
    branding: {
      title: "الشعارات والعناوين",
      uploadLogo: "رفع شعار مخصص (PNG/SVG)",
      chartTitle: "عنوان المخطط",
      chartSubtitle: "العنوان الفرعي",
      placeholderTitle: "مثال: البرلمان الوطني",
      placeholderSubtitle: "مثال: توقعات المقاعد - 2026",
      showLogo: "عرض الشعار عند التصدير",
      logoPosition: "موقع الشعار",
      positions: {
        bottomRight: "أسفل اليمين",
        bottomLeft: "أسفل اليسار",
        topRight: "أعلى اليمين"
      }
    },
    options: {
      title: "خيارات العرض والنمط",
      style: "نمط القاعة (البرلمان)",
      styles: {
        semiCircle: "نصف دائرة كلاسيكي (180 درجة)",
        horseshoe: "حدوة حصان (240 درجة)",
        fullCircle: "دائرة كاملة (360 درجة)",
        westminster: "وستمنستر البريطاني (مواجهة ثنائية)",
        eu: "الاتحاد الأوروبي (قاعة البرلمان الأوروبي)",
        china: "المجلس الوطني الصيني (كثافة فائقة)"
      },
      showLabels: "عرض الأسماء",
      showPercentages: "عرض النسب المئوية",
      showTotal: "عرض إجمالي المقاعد",
      showMajority: "عرض خط الأغلبية المطلقة",
      pointSize: "حجم المقاعد",
      spacing: "التباعد بين الصفوف"
    },
    onboarding: {
      welcome: "مرحباً بك في My Parliament Creator!",
      step1Title: "1. أضف أحزابك",
      step1Desc: "أدخل أسماء أحزابك السياسية، وحدد مقاعدها وألوانها. اسحب وأسقط لإعادة الترتيب من اليسار إلى اليمين.",
      step2Title: "2. أنشئ تحالفات",
      step2Desc: "اجمع الأحزاب المختلفة في تحالفات لمراقبة ما إذا كانت تتجاوز خط الأغلبية المطلقة للبرلمان.",
      step3Title: "3. خصص وصدر",
      step3Desc: "اضبط نمط قاعة البرلمان (وستمنستر، الاتحاد الأوروبي، الصين...)، وارفع شعارك الخاص وصدر المخطط فوراً كصورة PNG أو ملف SVG."
    },
    export: {
      watermark: "تم الإنشاء بواسطة parliament-creator-app.vercel.app"
    }
  },
  hi: {
    metadata: {
      title: "My Parliament Creator - मुफ्त संसद चार्ट जनरेटर",
      description: "30 सेकंड में एक इंटरैक्टिव संसद चार्ट बनाएं। 6 शैलियाँ। गठबंधन, 4K निर्यात। 100% मुफ्त।"
    },
    tabs: {
      parties: "राजनैतिक दल",
      coalitions: "गठबंधन",
      branding: "ब्रांडिंग",
      options: "विकल्प"
    },
    buttons: {
      new: "नया",
      save: "JSON सहेजें",
      load: "JSON लोड करें",
      exportPng4k: "4K PNG निर्यात",
      exportPng1080p: "1080p PNG निर्यात",
      exportSvg: "SVG निर्यात",
      presentation: "प्रस्तुति मोड",
      install: "ऐप इंस्टॉल करें",
      exitPresentation: "प्रस्तुति समाप्त (Esc)",
      addParty: "दल जोड़ें",
      addCoalition: "गठबंधन बनाएं",
      delete: "हटाएं",
      close: "बंद करें",
      next: "आगे",
      back: "पीछे",
      start: "शुरू करें",
      dontShowAgain: "दोबारा न दिखाएं"
    },
    parties: {
      title: "दलों का प्रबंधन",
      name: "दल का नाम",
      seats: "सीटें",
      color: "रंग",
      totalSeats: "कुल सीटें",
      majority: "पूर्ण बहुमत",
      addBtn: "जोड़ें",
      placeholderName: "उदा: जनता दल",
      noParties: "कोई दल नहीं जोड़ा गया। ऊपर अपना पहला दल जोड़ें!"
    },
    coalitions: {
      title: "गठबंधन प्रबंधन",
      name: "गठबंधन का नाम",
      assign: "सदस्य दल",
      seats: "गठबंधन की सीटें",
      majorityLine: "बहुमत सीमा",
      addBtn: "बनाएं",
      placeholderName: "उदा: सत्तारूढ़ गठबंधन",
      noCoalitions: "कोई गठबंधन नहीं बना। ऊपर अपने दलों को समूहित करें!"
    },
    branding: {
      title: "ब्रांडिंग और शीर्षक",
      uploadLogo: "कस्टम लोगो अपलोड करें (PNG/SVG)",
      chartTitle: "चार्ट का शीर्षक",
      chartSubtitle: "उपशीर्षक",
      placeholderTitle: "उदा: राष्ट्रीय संसद",
      placeholderSubtitle: "उदा: सीट अनुमान - 2026",
      showLogo: "निर्यात पर लोगो दिखाएं",
      logoPosition: "लोगो की स्थिति",
      positions: {
        bottomRight: "नीचे दाईं ओर",
        bottomLeft: "नीचे बाईं ओर",
        topRight: "ऊपर दाईं ओर"
      }
    },
    options: {
      title: "प्रदर्शन विकल्प",
      style: "संसद शैली",
      styles: {
        semiCircle: "क्लासिक अर्धवृत्त (180°)",
        horseshoe: "नाल आकार (240°)",
        fullCircle: "पूर्ण वृत्त (360°)",
        westminster: "वेस्टमिंस्टर यूके (आमने-सामने)",
        eu: "यूरोपीय संघ (स्ट्रासबर्ग शैली)",
        china: "चीन एनपीसी (उच्च घनत्व)"
      },
      showLabels: "लेबल दिखाएं",
      showPercentages: "प्रतिशत दिखाएं",
      showTotal: "कुल सीटें दिखाएं",
      showMajority: "बहुमत रेखा दिखाएं",
      pointSize: "सीटों का आकार",
      spacing: "पंक्तियों का अंतर"
    },
    onboarding: {
      welcome: "My Parliament Creator में आपका स्वागत है!",
      step1Title: "1. अपने दल जोड़ें",
      step1Desc: "अपने राजनीतिक दलों का नाम दर्ज करें, उनकी सीटें और रंग चुनें। बाएं से दाएं क्रम को बदलने के लिए ड्रैग एंड ड्रॉप करें।",
      step2Title: "2. गठबंधन बनाएं",
      step2Desc: "पूर्ण बहुमत सीमा को पार करने की स्थिति देखने के लिए विभिन्न दलों को एक गठबंधन में जोड़ें।",
      step3Title: "3. कस्टमाइज़ और निर्यात करें",
      step3Desc: "संसद शैली (वेस्टमिंस्टर, यूरोपीय संघ, चीन...) समायोजित करें, अपना लोगो जोड़ें, और 4K PNG या SVG में निर्यात करें।"
    },
    export: {
      watermark: "parliament-creator-app.vercel.app द्वारा निर्मित"
    }
  }
};

export const languages = [
  { code: "fr", name: "Français", flag: "🇫🇷" },
  { code: "en", name: "English", flag: "🇬🇧" },
  { code: "es", name: "Español", flag: "🇪🇸" },
  { code: "de", name: "Deutsch", flag: "🇩🇪" },
  { code: "it", name: "Italiano", flag: "🇮🇹" },
  { code: "pt", name: "Português", flag: "🇵🇹" },
  { code: "pt-BR", name: "Português BR", flag: "🇧🇷" },
  { code: "zh", name: "中文", flag: "🇨🇳" },
  { code: "ja", name: "日本語", flag: "🇯🇵" },
  { code: "ru", name: "Русский", flag: "🇷🇺" },
  { code: "ar", name: "العربية", flag: "🇸🇦", rtl: true },
  { code: "hi", name: "हिन्दी", flag: "🇮🇳" }
];
