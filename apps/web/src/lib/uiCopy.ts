import type { Locale, PlantCategory } from '@protocol0/core';

export interface WebUiCopy {
  shell: {
    offlineBadge: string;
    offlineTitle: string;
    updateAvailable: string;
    updateReload: string;
    mainNavAria: string;
    mobileNavAria: string;
    switchLanguageAria: string;
    storageUnavailable: string;
    runningTimerLabel: string;
  };
  disclaimerModal: {
    title: string;
    body1: string;
    body2: string;
    privacyPoint: string;
    medicalPoint: string;
    evidencePoint: string;
    acceptButton: string;
  };
  plan: {
    todayBadge: string;
    todayTrainingLabel: string;
    todayThermalLabel: string;
    todayBusyTag: string;
    todayFmdActive: string;
    todayFmdExpired: string;
    todayBp7d: string;
    todayQuickBreath: string;
    todayQuickCold: string;
    todayQuickRoutine: string;
    currentWeek: string;
    completedOf: string;
    levelTag: string;
    openLabsLink: string;
    openBreathingTimer: string;
    open4x4Timer: string;
    openFmdGuide: string;
    whyButton: string;
    hideWhyButton: string;
    whyMechanismLabel: string;
    whyEvidenceLabel: string;
    plantsPickerOpen: string;
    plantsPickerClose: string;
    plantsCustomPlaceholder: string;
    plantsAddButton: string;
    plantsClearButton: string;
    plantCategories: Record<PlantCategory, string>;
    previousWeekAria: string;
    nextWeekAria: string;
    decreaseAria: string;
    increaseAria: string;
  };
  labs: {
    newPanelTitle: string;
    editPanelTitle: string;
    drawDate: string;
    notesLabel: string;
    notesPlaceholder: string;
    savePanel: string;
    updatePanel: string;
    cancelEdit: string;
    clearForm: string;
    loadSample: string;
    sampleLoadedNotice: string;
    jumpToDecoding: string;
    liveDecoding: string;
    emptyDecoding: string;
    invalidValueHint: string;
    derivedTag: string;
    oneTimeTag: string;
    sexNoteTag: string;
    optimalRangeLabel: string;
    standardRangeLabel: string;
    leversLabel: string;
    trendTitle: string;
    trendSubtitle: string;
    trendOptimalBand: string;
    historyTitle: string;
    noHistory: string;
    previousDelta: string;
    summaryOptimal: string;
    summaryStandard: string;
    summaryOutOfRange: string;
    deleteConfirmInline: string;
    editAction: string;
    printAction: string;
    printCompareAction: string;
    orderChecklist: {
      title: string;
      subtitle: string;
      lpAAlreadyTested: string;
      selectedCount: string;
      copyButton: string;
      copiedButton: string;
      receptionModeButton: string;
      closeReceptionButton: string;
      receptionHeader: string;
      receptionHint: string;
    };
    vitals: {
      title: string;
      subtitle: string;
      bpTab: string;
      whtrTab: string;
      systolicLabel: string;
      diastolicLabel: string;
      rhrLabel: string;
      timeLabel: string;
      morning: string;
      evening: string;
      addBpButton: string;
      avg7dTitle: string;
      avg7dReadings: string;
      noBpLogs: string;
      bpOptimalHint: string;
      waistLabel: string;
      heightLabel: string;
      targetWeightLabel: string;
      profileSavedHint: string;
      whtrRatioLabel: string;
      whtrMaxWaistLabel: string;
      whtrHint: string;
      nutritionTitle: string;
      proteinTargetLabel: string;
      fiberTargetLabel: string;
      waterTargetLabel: string;
    };
    printSheet: {
      title: string;
      compareTitle: string;
      generatedLocal: string;
      markerCol: string;
      previousCol: string;
      currentCol: string;
      deltaCol: string;
      valueCol: string;
      optimalCol: string;
      standardCol: string;
      statusCol: string;
    };
  };
  supplements: {
    catalogTab: string;
    calculatorsTab: string;
    timingTab: string;
    timingIntro: string;
    searchPlaceholder: string;
    clearSearchAria: string;
    noResults: string;
    dosageLabel: string;
    preferredLabel: string;
    avoidLabel: string;
    evidenceLabel: string;
    shelfEconomicsTitle: string;
    bottlePriceLabel: string;
    bottlePriceExampleOmega3: string;
    bottlePriceExampleMag: string;
    capsulesPerBottleLabel: string;
    daysPerBottleLabel: string;
    monthlyCostLabel: string;
    shelfCostHint: string;
    omega3: {
      totalOil: string;
      epa: string;
      dha: string;
      form: string;
      formUnknown: string;
      concentration: string;
      activePerCap: string;
      capsPerDay: string;
      ratingStrong: string;
      ratingAcceptable: string;
      ratingWeak: string;
      eeWarning: string;
      invalidInput: string;
    };
    magnesium: {
      elemental: string;
      form: string;
      forms: {
        bisglycinate: string;
        malate: string;
        citrate: string;
        oxide: string;
      };
      hasOxideToggle: string;
      capsPerDay: string;
      absorptionLabel: string;
      absorptionHigh: string;
      absorptionModerate: string;
      absorptionVeryLow: string;
      bufferedAlert: string;
      oxideAlert: string;
    };
    vitaminD: {
      inputLabel: string;
      unitLabel: string;
      resultLabel: string;
      k2Notice: string;
      fatNotice: string;
    };
  };
  protocols: {
    overview: {
      principleTitle: string;
      principleBody: string;
      pillarsHeading: string;
      whatItIsLabel: string;
      whatItDoesLabel: string;
      whyChosenLabel: string;
      replacesHypeLabel: string;
      howToApplyLabel: string;
      precautionsLabel: string;
      openFmdButton: string;
      openRoutineButton: string;
      openNutritionButton: string;
      openTimersButton: string;
      fastingCompareTitle: string;
      fastingCompareSubtitle: string;
      structureLabel: string;
      proteinLabel: string;
      autophagyLabel: string;
      muscleLabel: string;
      goalLabel: string;
    };
    activeFmd: {
      title: string;
      idleDescription: string;
      startButton: string;
      dayLabel: string;
      dayShortPrefix: string;
      startedOn: string;
      completedBadge: string;
      expiredBadge: string;
      completeAndLogButton: string;
      resetButton: string;
      tasks: {
        breakfast: string;
        lunch: string;
        snack: string;
        dinner: string;
        water: string;
        electrolytes: string;
      };
    };
    hrZones: {
      title: string;
      subtitle: string;
      ageLabel: string;
      rhrLabel: string;
      rhrPlaceholder: string;
      rhrAutofillNote: string;
      methodKarvonen: string;
      methodTanaka: string;
      hrMaxLabel: string;
      zone2Label: string;
      zone2Hint: string;
      norwegianLabel: string;
      norwegianHint: string;
    };
    nutrition: {
      introTitle: string;
      personalTargetsTitle: string;
      proteinLabel: string;
      fiberLabel: string;
      waterLabel: string;
      plateTitle: string;
      templatesTitle: string;
      templatesSubtitle: string;
      filterAll: string;
      filterMorning: string;
      filterMain: string;
      filterQuick: string;
      proteinTag: string;
      plantsTag: string;
      pantryTitle: string;
      avoidTitle: string;
    };
    fmdIntroTitle: string;
    fmdPrintButton: string;
    fmdPrintTitle: string;
    fmdPrintSubtitle: string;
    fmdTimelineTitle: string;
    fmdContraindicationsTitle: string;
    fmdMenuTitle: string;
    fmdSoupsTitle: string;
    fmdRulesTitle: string;
    fmdShoppingTitle: string;
    fmdBatchTitle: string;
    fmdWorkoutTitle: string;
    fmdDay6AvoidTitle: string;
    shoppingCategories: {
      produce: string;
      healthy_fats: string;
      pantry: string;
      beverages_spices: string;
    };
    routineWhyTitle: string;
    routineThermalTitle: string;
    strengthHeader: string;
    cardioHeader: string;
    trainingHeader: string;
    thermalHeader: string;
    antiSabotageTitle: string;
    busyWeekSummary: string;
    checkedCount: string;
    timers: {
      intro: string;
      wakeLockNote: string;
      soundOn: string;
      soundMuted: string;
      start: string;
      pause: string;
      reset: string;
      skipPhase: string;
      completed: string;
      breathingShort: string;
      norwegianShort: string;
      coldShort: string;
      saunaShort: string;
      breathingTitle: string;
      breathingDesc: string;
      inhale: string;
      exhale: string;
      ready: string;
      cycleLabel: string;
      durationLabel: string;
      norwegianTitle: string;
      norwegianDesc: string;
      roundLabel: string;
      coldTitle: string;
      coldDesc: string;
      coldTip: string;
      saunaTitle: string;
      saunaDesc: string;
      saunaTip: string;
      phases: {
        warmup: string;
        work: string;
        recovery: string;
        cooldown: string;
      };
      phaseTips: {
        warmup: string;
        work: string;
        recovery: string;
        cooldown: string;
      };
    };
  };
  settings: {
    closeAria: string;
    themeSystem: string;
    themeLight: string;
    themeDark: string;
    unitConventional: string;
    unitSi: string;
    pwaInstallTitle: string;
    pwaInstallButton: string;
    pwaIosStep: string;
    pwaAndroidStep: string;
    localStatsTitle: string;
    statPanels: string;
    statBp: string;
    statWeeks: string;
    lastBackupLabel: string;
    lastBackupNever: string;
    backupDescription: string;
    exportEncryptedButton: string;
    encryptPasswordLabel: string;
    encryptPasswordPlaceholder: string;
    encryptConfirmLabel: string;
    encryptConfirmPlaceholder: string;
    encryptPasswordMin: string;
    encryptPasswordMismatch: string;
    confirmEncryptedExport: string;
    encryptedExportDone: string;
    exportError: string;
    decryptPromptTitle: string;
    decryptPasswordPlaceholder: string;
    decryptButton: string;
    decryptError: string;
    importConfirmTitle: string;
    importConfirmBody: string;
    importConfirmButton: string;
    importSuccess: string;
    importError: string;
    wipeConfirm2: string;
    wipeDone: string;
    wipeError: string;
    manifestTitle: string;
    manifestBody: string;
    sourcesTitle: string;
    sources: readonly string[];
    licenseLine: string;
  };
}

export const WEB_UI_COPY: Record<Locale, WebUiCopy> = {
  ro: {
    shell: {
      offlineBadge: 'Offline',
      offlineTitle: 'Funcționează 100% local, fără conexiune la internet',
      updateAvailable: 'Versiune nouă Protocol 0 disponibilă.',
      updateReload: 'Actualizează',
      mainNavAria: 'Navigare principală',
      mobileNavAria: 'Navigare mobilă',
      switchLanguageAria: 'Schimbă limba',
      storageUnavailable: 'Stocarea locală IndexedDB este blocată (ex. navigare privată). Modificările din această sesiune nu se vor salva.',
      runningTimerLabel: 'Timer activ',
    },
    disclaimerModal: {
      title: 'Bine ai venit în Protocol 0',
      body1:
        'Un instrument gratuit, open-source și lipsit de marketing pentru obiceiuri și analize preventive bazate pe studii umane.',
      body2: 'Înainte de a începe, reține 3 principii:',
      privacyPoint: '100% local și privat: datele tale nu părăsesc niciodată acest dispozitiv.',
      medicalPoint: 'Strict educațional: nu oferă diagnostic sau tratament. Discută analizele cu medicul.',
      evidencePoint: 'Fără hype: prioritizăm pilonii cu dovezi solide, accesibili oricui.',
      acceptButton: 'Am înțeles, continuă',
    },
    plan: {
      todayBadge: 'Astăzi',
      todayTrainingLabel: 'Mișcare',
      todayThermalLabel: 'Termic',
      todayBusyTag: 'Săptămână aglomerată',
      todayFmdActive: 'Ciclu FMD activ',
      todayFmdExpired: 'Ciclu FMD expirat (> 7 zile) — finalizează sau resetează',
      todayBp7d: 'TA 7 zile',
      todayQuickBreath: 'Respirație 4–6',
      todayQuickCold: 'Duș rece',
      todayQuickRoutine: 'Rutină',
      currentWeek: 'Săptămâna curentă',
      completedOf: 'bifat',
      levelTag: 'Nivel',
      openLabsLink: 'Deschide Decodor Analize',
      openBreathingTimer: 'Pornește Timer 4–6',
      open4x4Timer: 'Pornește Timer 4×4',
      openFmdGuide: 'Deschide Ghid FMD DIY',
      whyButton: 'De ce?',
      hideWhyButton: 'Ascunde',
      whyMechanismLabel: 'Ce face în organism',
      whyEvidenceLabel: 'Dovezi',
      plantsPickerOpen: 'Alege plantele săptămânii',
      plantsPickerClose: 'Închide lista de plante',
      plantsCustomPlaceholder: 'Adaugă altă plantă / condiment...',
      plantsAddButton: 'Adaugă',
      plantsClearButton: 'Resetează lista',
      plantCategories: {
        vegetables: 'Legume',
        fruits: 'Fructe & măsline',
        greens_herbs: 'Verdețuri',
        nuts_seeds: 'Nuci & semințe',
        legumes_grains: 'Leguminoase & cereale',
        spices_aromatics: 'Condimente & aromatice',
      },
      previousWeekAria: 'Săptămâna anterioară',
      nextWeekAria: 'Săptămâna următoare',
      decreaseAria: 'Scade',
      increaseAria: 'Crește',
    },
    labs: {
      newPanelTitle: 'Introdu analizele',
      editPanelTitle: 'Editează buletinul salvat',
      drawDate: 'Data recoltării',
      notesLabel: 'Notă (opțional)',
      notesPlaceholder: 'ex. după 3 luni de rutină',
      savePanel: 'Salvează în istoric local',
      updatePanel: 'Actualizează buletinul',
      cancelEdit: 'Renunță la editare',
      clearForm: 'Golește',
      loadSample: 'Încarcă buletin exemplu',
      sampleLoadedNotice: 'Mod exemplu (nesalvat): explorează barele, HOMA-IR, TG/HDL și legăturile către protocoale.',
      jumpToDecoding: 'Vezi decodarea live',
      liveDecoding: 'Interpretare live (100% offline)',
      emptyDecoding: 'Introdu cel puțin o valoare mai sus sau încarcă buletinul exemplu pentru a vedea zona optimă vs. standard.',
      invalidValueHint: 'Introdu o valoare numerică validă (> 0).',
      derivedTag: 'Calculat automat',
      oneTimeTag: 'Test unic în viață',
      sexNoteTag: 'Context sex biologic',
      optimalRangeLabel: 'Optim',
      standardRangeLabel: 'Standard',
      leversLabel: 'Pârghii educaționale din aplicație:',
      trendTitle: 'Evoluție biomarkeri (în timp)',
      trendSubtitle: 'Banda verde indică intervalul optim preventiv.',
      trendOptimalBand: 'Zonă optimă',
      historyTitle: 'Istoric buletine salvate',
      noHistory: 'Nu ai încă analize salvate. Datele rămân exclusiv pe acest dispozitiv.',
      previousDelta: 'Față de anterior',
      summaryOptimal: 'Optime',
      summaryStandard: 'Standard',
      summaryOutOfRange: 'Atenție',
      deleteConfirmInline: 'Confirmă ștergerea?',
      editAction: 'Editează',
      printAction: 'Printează / PDF',
      printCompareAction: 'PDF Comparativ',
      orderChecklist: {
        title: 'Fișă comandă pentru recepția laboratorului',
        subtitle: 'Selectează panoul și arată lista direct la recepție (fără să dictezi pe litere).',
        lpAAlreadyTested: 'Deja testat în istoric (unic în viață)',
        selectedCount: 'analize selectate',
        copyButton: 'Copiază lista',
        copiedButton: 'Copiat!',
        receptionModeButton: 'Mod ecran recepție',
        closeReceptionButton: 'Închide',
        receptionHeader: 'Lista analize de sânge (recoltare à jeun)',
        receptionHint: 'Arată acest ecran direct la recepția laboratorului.',
      },
      vitals: {
        title: 'Tensiune Arterială, Puls Repaus & Raport Talie/Înălțime',
        subtitle: 'Markeri zilnici de acasă (100% offline) între recoltările anuale de sânge.',
        bpTab: 'Tensiune & Puls (Media 7 zile)',
        whtrTab: 'Talie / Înălțime & Ținte',
        systolicLabel: 'Sistolică (mmHg)',
        diastolicLabel: 'Diastolică (mmHg)',
        rhrLabel: 'Puls repaus (opț.)',
        timeLabel: 'Moment',
        morning: 'Dimineața',
        evening: 'Seara',
        addBpButton: 'Adaugă măsurătoare',
        avg7dTitle: 'Media pe ultimele 7 zile',
        avg7dReadings: 'măsurători',
        noBpLogs: 'Nu ai măsurători salvate. Măsoară dimineața/seara după 5 min de repaus.',
        bpOptimalHint: 'Țintă preventivă ESC/AHA: < 120 / 80 mmHg. Pulsul de repaus se preia automat în calculatorul Zone Puls.',
        waistLabel: 'Talie (cm, la nivelul buricului)',
        heightLabel: 'Înălțime (cm)',
        targetWeightLabel: 'Greutate țintă (kg, pentru proteină)',
        profileSavedHint: 'Valorile introduse se salvează automat local în profilul tău.',
        whtrRatioLabel: 'Raport Talie / Înălțime (WHtR)',
        whtrMaxWaistLabel: 'Talie optimă (< 0,50)',
        whtrHint: 'WHtR < 0,50 (talia sub jumătate din înălțime) estimează grăsimea viscerală mai precis decât IMC.',
        nutritionTitle: 'Ținte zilnice orientative (fără numărat calorii)',
        proteinTargetLabel: 'Proteină zilnică (1,6–2,0 g/kg)',
        fiberTargetLabel: 'Fibre alimentare',
        waterTargetLabel: 'Hidratare de bază',
      },
      printSheet: {
        title: 'Protocol 0 — Fișă Rezumat Analize',
        compareTitle: 'Protocol 0 — Raport Comparativ Analize',
        generatedLocal: 'Generat 100% local (offline)',
        markerCol: 'Biomarker',
        previousCol: 'Anterior',
        currentCol: 'Curent',
        deltaCol: 'Delta',
        valueCol: 'Valoare',
        optimalCol: 'Țintă optimă',
        standardCol: 'Standard lab',
        statusCol: 'Zonă',
      },
    },
    supplements: {
      catalogTab: 'Filtru de Hype',
      calculatorsTab: 'Calculatoare',
      timingTab: 'Timing Zilnic',
      timingIntro: 'Când să iei suplimentele de Nivel 1 pentru absorbție maximă și zero interacțiuni.',
      searchPlaceholder: 'Caută supliment (ex. omega, creatină, magneziu, NMN)...',
      clearSearchAria: 'Șterge căutarea',
      noResults: 'Niciun supliment nu corespunde căutării curente.',
      dosageLabel: 'Doză uzuală',
      preferredLabel: 'Formă recomandată',
      avoidLabel: 'De evitat',
      evidenceLabel: 'Dovezi',
      shelfEconomicsTitle: 'Cost real pe lună la raft (opțional)',
      bottlePriceLabel: 'Preț flacon (lei / €)',
      bottlePriceExampleOmega3: 'ex. 90',
      bottlePriceExampleMag: 'ex. 60',
      capsulesPerBottleLabel: 'Capsule / flacon',
      daysPerBottleLabel: 'Ajunge un flacon',
      monthlyCostLabel: 'Cost real / 30 zile (doză țintă)',
      shelfCostHint: 'Compară întotdeauna costul lunar pentru doza activă, nu prețul de pe eticheta flaconului.',
      omega3: {
        totalOil: 'Ulei total / capsulă (mg)',
        epa: 'EPA / capsulă (mg)',
        dha: 'DHA / capsulă (mg)',
        form: 'Formă chimică',
        formUnknown: 'Nespecificată',
        concentration: 'Concentrație activă',
        activePerCap: 'EPA + DHA / capsulă',
        capsPerDay: 'Capsule/zi pentru 2.000 mg',
        ratingStrong: 'Bună (>= 65%)',
        ratingAcceptable: 'Acceptabilă (50–64%)',
        ratingWeak: 'Slabă (< 50%)',
        eeWarning: 'Atenție: forma EE (ester etilic) se absoarbe mai slab și se oxidează mai ușor decât rTG/TG.',
        invalidInput: 'EPA + DHA nu poate depăși greutatea totală a uleiului.',
      },
      magnesium: {
        elemental: 'Magneziu elemental / capsulă (mg)',
        form: 'Forma declarată pe față',
        forms: {
          bisglycinate: 'Bisglicinat (seara)',
          malate: 'Malat (dimineața)',
          citrate: 'Citrat',
          oxide: 'Oxid (de evitat)',
        },
        hasOxideToggle: 'Conține „oxid de magneziu” în lista de ingrediente?',
        capsPerDay: 'Capsule/zi pentru 300 mg elemental',
        absorptionLabel: 'Absorbție estimată',
        absorptionHigh: 'Foarte bună',
        absorptionModerate: 'Bună (efect laxativ la doze mari)',
        absorptionVeryLow: 'Foarte slabă (~4%)',
        bufferedAlert: 'Alertă formulă „buffered”: conține oxid de magneziu ieftin adăugat pentru a umfla cifra de elemental.',
        oxideAlert: 'Oxidul de magneziu are absorbție de ~4% și nu este eficient pentru corectarea deficitului.',
      },
      vitaminD: {
        inputLabel: 'Introdu doza',
        unitLabel: 'Unitate',
        resultLabel: 'Echivalent',
        k2Notice: 'Pentru doze >= 2.000 UI/zi, asociază cu Vitamina K2 (all-trans MK-7, 90–100 mcg).',
        fatNotice: 'Alege D3 (colecalciferol) în ulei (MCT/măsline) și administrează la o masă cu grăsimi.',
      },
    },
    protocols: {
      overview: {
        principleTitle: 'Regula Protocol 0: 90% impact, sub 5% cost',
        principleBody:
          'Am selectat exclusiv cele 6 protocoale cu dovezi clinice umane solide care acționează pe mecanisme complementare (somn, mușchi/mitocondrii/VO2 max, microbiom, autofagie, stres termic și nerv vag). Analizele și suplimentele din celelalte tab-uri verifică și completează țintit această bază.',
        pillarsHeading: 'Cele 6 protocoale fundamentale',
        whatItIsLabel: 'Ce este',
        whatItDoesLabel: 'Ce face în organism',
        whyChosenLabel: 'De ce l-am ales (dovezi umane)',
        replacesHypeLabel: 'Ce biohacking scump înlocuiește',
        howToApplyLabel: 'Cum îl aplici',
        precautionsLabel: 'Precauții',
        openFmdButton: 'Deschide ghidul FMD DIY',
        openRoutineButton: 'Deschide Rutina Săptămânală',
        openNutritionButton: 'Deschide Ghidul de Alimentație',
        openTimersButton: 'Deschide Cronometre',
        fastingCompareTitle: 'Comparație Post: TRE (16:8) vs. ADF vs. FMD',
        fastingCompareSubtitle:
          'Fiecare formă de post are un scop biologic diferit — alege-o pe cea potrivită obiectivului și programului tău.',
        structureLabel: 'Structură',
        proteinLabel: 'Aport proteic',
        autophagyLabel: 'Autofagie',
        muscleLabel: 'Impact pe masa musculară',
        goalLabel: 'Scop principal',
      },
      activeFmd: {
        title: 'Mod FMD Activ (Tracker 6 zile)',
        idleDescription: 'Pornește un ciclu activ ca să bifezi zilnic mesele, hidratarea (2,5–3 L) și electroliții. La finalizarea Zilei 6 se marchează automat ancora trimestrială în Plan.',
        startButton: 'Începe ciclu FMD (Ziua 1 azi)',
        dayLabel: 'Ziua',
        dayShortPrefix: 'Z',
        startedOn: 'Început pe',
        completedBadge: 'Ciclu finalizat & bifat în Plan',
        expiredBadge: 'Depășit (> 7 zile)',
        completeAndLogButton: 'Finalizează Ziua 6 & bifează în Plan',
        resetButton: 'Oprește / Resetează',
        tasks: {
          breakfast: 'Mic dejun conform fazei',
          lunch: 'Prânz conform fazei',
          snack: 'Gustare conform fazei',
          dinner: 'Cină conform fazei',
          water: 'Apă 2,5 – 3 L (fără calorii)',
          electrolytes: 'Praf de sare de mare (electroliți)',
        },
      },
      hrZones: {
        title: 'Calculator Zone Puls (Zona 2 & Norvegian 4×4)',
        subtitle: 'Calculează pragurile exacte în BPM folosind Tanaka (208 − 0,7 × vârstă) sau Karvonen dacă introduci pulsul de repaus.',
        ageLabel: 'Vârstă (ani — salvat local)',
        rhrLabel: 'Puls repaus (opțional)',
        rhrPlaceholder: 'ex. 60 BPM',
        rhrAutofillNote: 'Preluat din ultima măsurătoare de tensiune:',
        methodKarvonen: 'Karvonen (HRR)',
        methodTanaka: 'Tanaka (%HRmax)',
        hrMaxLabel: 'Puls maxim estimat',
        zone2Label: 'Zona 2 (60–70%)',
        zone2Hint: 'Poți purta o conversație în propoziții.',
        norwegianLabel: 'Norvegian 4×4 (85–95%)',
        norwegianHint: 'Efort greu susținut timp de 4 minute.',
      },
      nutrition: {
        introTitle: 'Alimentație Zilnică (fără numărat calorii)',
        personalTargetsTitle: 'Țintele tale zilnice (din greutatea țintă salvată)',
        proteinLabel: 'Proteină',
        fiberLabel: 'Fibre',
        waterLabel: 'Apă',
        plateTitle: 'Formula Farfuriei Protocol 0',
        templatesTitle: 'Mese-șablon de 10 minute (modulare)',
        templatesSubtitle: 'Combină ingrediente integrale pentru a atinge 30–40 g proteină și 5–8 plante per masă.',
        filterAll: 'Toate',
        filterMorning: 'Dimineața',
        filterMain: 'Prânz / Cină',
        filterQuick: 'Rapid',
        proteinTag: 'proteină',
        plantsTag: 'plante',
        pantryTitle: 'De păstrat mereu în casă (Cămară & Frigider)',
        avoidTitle: 'De evitat zilnic',
      },
      fmdIntroTitle: 'Ce este FMD DIY și de ce funcționează',
      fmdPrintButton: 'Fișă frigider (Print / PDF)',
      fmdPrintTitle: 'Protocol 0 — Fișă de Bucătărie FMD DIY (5 Zile + Tranziție)',
      fmdPrintSubtitle: 'Gramaje cântărite crud · Adaugă uleiul de măsline crud direct în farfurie',
      fmdTimelineTitle: 'Ce se întâmplă în corp în cele 6 zile',
      fmdContraindicationsTitle: 'Contraindicații și precauții importante',
      fmdMenuTitle: 'Meniu pe zile (cântărit crud)',
      fmdSoupsTitle: '3 variații de supe cremă',
      fmdRulesTitle: 'Reguli critice (Zilele 1–5)',
      fmdShoppingTitle: 'Listă cumpărături interactivă (5 zile / 1 pers.)',
      fmdBatchTitle: 'Cronologie Batch Cooking (Duminică, 60–75 min)',
      fmdWorkoutTitle: 'Ajustare antrenamente (Deload activ)',
      fmdDay6AvoidTitle: 'Ce eviți în Ziua 6 (Tranziție)',
      shoppingCategories: {
        produce: 'Legume proaspete și verdețuri',
        healthy_fats: 'Grăsimi sănătoase, nuci și semințe',
        pantry: 'Băcănie și conserve',
        beverages_spices: 'Băuturi și condimente',
      },
      routineWhyTitle: 'De ce combinăm Triada Mișcării (Forță + Zona 2 + 4×4)',
      routineThermalTitle: 'Logica sincronizării Căldură / Frig',
      strengthHeader: 'Forță',
      cardioHeader: 'Cardio & Mișcare',
      trainingHeader: 'Antrenament',
      thermalHeader: 'Căldură / Frig',
      antiSabotageTitle: '3 reguli anti-sabotaj',
      busyWeekSummary: '2× Full Body · 1× 4×4 · Ancore somn',
      checkedCount: 'bifate',
      timers: {
        intro: 'Cronometre offline precise (ceas real, fără drift) cu semnal audio local și Wake Lock.',
        wakeLockNote: 'Ecranul rămâne treaz automat cât timp cronometrul rulează.',
        soundOn: 'Sunet pornit',
        soundMuted: 'Sunet oprit',
        start: 'Pornește',
        pause: 'Pauză',
        reset: 'Resetează',
        skipPhase: 'Sari faza',
        completed: 'Sesiune finalizată!',
        breathingShort: 'Respirație 4–6',
        norwegianShort: 'Norvegian 4×4',
        coldShort: 'Duș rece',
        saunaShort: 'Saună',
        breathingTitle: 'Respirație lentă 4–6 (Activare vagală)',
        breathingDesc: '4 secunde inspir nazal lent · 6 secunde expir prelungit (~6 respirații/min).',
        inhale: 'Inspiră (pe nas)',
        exhale: 'Expiră lent',
        ready: 'Pregătit',
        cycleLabel: 'Ciclu',
        durationLabel: 'Durată',
        norwegianTitle: 'Protocol Norvegian 4×4 (VO2 max)',
        norwegianDesc: 'Încălzire 3m → 4 runde × (4:00 efort 85–95% + 3:00 mers ușor) → Revenire 2m.',
        roundLabel: 'Runda',
        coldTitle: 'Expunere controlată la frig (Duș rece)',
        coldDesc: 'Țintă săptămânală ~11 min cumulat (2–3 min dimineața, separat de antrenamentul de forță).',
        coldTip: 'Menține expirul lung și calm în primele 30 de secunde; nu face imediat după greutăți.',
        saunaTitle: 'Stres termic — Saună / Baie fierbinte',
        saunaDesc: 'Protocol finlandez: 15–20 min la 80–100°C (3–4×/săpt.) sau baie fierbinte ~40°C.',
        saunaTip: 'Rehidratează-te cu apă și un praf de sare/electroliți după sesiune.',
        phases: {
          warmup: 'Încălzire',
          work: 'Efort Intens (85–95%)',
          recovery: 'Recuperare Activă',
          cooldown: 'Revenire',
        },
        phaseTips: {
          warmup: 'Ritm ușor de mers / pedalat pentru a ridica treptat pulsul.',
          work: 'Ritm susținut greu (poți spune doar cuvinte scurte, nu propoziții).',
          recovery: 'Mers ușor continuu — nu te opri brusc; lasă pulsul să coboare.',
          cooldown: 'Mers lejer și respirație nazală lentă.',
        },
      },
    },
    settings: {
      closeAria: 'Închide',
      themeSystem: 'Sistem',
      themeLight: 'Luminos',
      themeDark: 'OLED Întunecat',
      unitConventional: 'Convențional (mg/dL)',
      unitSi: 'SI (mmol/L)',
      pwaInstallTitle: 'Instalează ca aplicație pe telefon (offline)',
      pwaInstallButton: 'Instalează aplicația acum',
      pwaIosStep: 'iPhone (Safari): apasă butonul Share (pătratul cu săgeată sus) → „Add to Home Screen”.',
      pwaAndroidStep: 'Android (Chrome): apasă meniul (⋮) → „Install app” / „Add to Home screen”.',
      localStatsTitle: 'Stare date locale (IndexedDB)',
      statPanels: 'buletine',
      statBp: 'măsurători TA',
      statWeeks: 'săptămâni',
      lastBackupLabel: 'Ultimul backup:',
      lastBackupNever: 'încă neexportat',
      backupDescription:
        'Toate datele tale sunt stocate exclusiv în browser. Poți exporta JSON simplu sau fișier criptat cu parolă (AES-256-GCM) pentru salvare sigură în cloud/email.',
      exportEncryptedButton: 'Backup Criptat (AES-256)',
      encryptPasswordLabel: 'Parolă pentru criptarea backup-ului (min. 8 caractere)',
      encryptPasswordPlaceholder: 'Introdu o parolă sigură...',
      encryptConfirmLabel: 'Confirmă parola',
      encryptConfirmPlaceholder: 'Repetă parola...',
      encryptPasswordMin: 'Parola trebuie să aibă cel puțin 8 caractere.',
      encryptPasswordMismatch: 'Parolele nu coincid.',
      confirmEncryptedExport: 'Criptează & Descarcă',
      encryptedExportDone: 'Backup criptat descărcat (.p0enc.json). Păstrează parola în siguranță.',
      exportError: 'Exportul a eșuat. Verifică permisiunile de stocare ale browserului.',
      decryptPromptTitle: 'Fișier criptat detectat — introdu parola de deblocare',
      decryptPasswordPlaceholder: 'Parola backup-ului...',
      decryptButton: 'Deblochează',
      decryptError: 'Parolă greșită sau fișier corupt.',
      importConfirmTitle: 'Confirmă importul backup-ului',
      importConfirmBody: 'Datele locale curente vor fi înlocuite atomic cu backup-ul din',
      importConfirmButton: 'Suprascrie datele locale',
      importSuccess: 'Backup importat cu succes.',
      importError: 'Fișier invalid. Asigură-te că este un backup valid Protocol 0.',
      wipeConfirm2: 'Confirmă ștergerea definitivă (ireversibilă fără backup)',
      wipeDone: 'Toate datele locale au fost șterse.',
      wipeError: 'Ștergerea datelor locale a eșuat. Încearcă din nou sau golește datele site-ului din browser.',
      manifestTitle: 'Manifest & Surse Științifice',
      manifestBody:
        'Protocol 0 oferă ~90% din beneficiile de longevitate și reducere a inflamației cu sub 5% din costul biohacking-ului comercial. Gratuit, open-source, fără reclame și fără colectare de date.',
      sourcesTitle: 'Studii cheie de referință',
      sources: [
        'Valter Longo et al. — Fasting-Mimicking Diet (FMD) clinical trials (USC)',
        'PREDIMED Study — Mediterranean Diet & cardiovascular prevention',
        'CALERIE Trial — Mild caloric restriction & DunedinPACE biological aging',
        'Kuopio Ischaemic Heart Disease Study — Finnish Sauna & all-cause mortality',
        'American Gut Project — 30+ plant species/week & microbiome diversity',
        'Norwegian 4×4 Protocol (NTNU) — VO2 max & longevity correlation',
      ],
      licenseLine: 'Cod: MIT License · Conținut educațional: CC BY-SA 4.0',
    },
  },
  en: {
    shell: {
      offlineBadge: 'Offline',
      offlineTitle: 'Running 100% locally without an internet connection',
      updateAvailable: 'A new version of Protocol 0 is ready.',
      updateReload: 'Reload',
      mainNavAria: 'Main navigation',
      mobileNavAria: 'Mobile navigation',
      switchLanguageAria: 'Switch language',
      storageUnavailable: 'Local IndexedDB storage is blocked (e.g. private browsing). Changes in this session will not persist.',
      runningTimerLabel: 'Active timer',
    },
    disclaimerModal: {
      title: 'Welcome to Protocol 0',
      body1:
        'A free, open-source, hype-free toolkit for preventive health habits and lab decoding backed by human clinical studies.',
      body2: 'Three principles before you start:',
      privacyPoint: '100% local & private: your data never leaves this device.',
      medicalPoint: 'Strictly educational: not medical diagnosis or treatment. Discuss results with a physician.',
      evidencePoint: 'Zero hype: focus on high-impact fundamentals accessible to everyone.',
      acceptButton: 'Understood, continue',
    },
    plan: {
      todayBadge: 'Today',
      todayTrainingLabel: 'Movement',
      todayThermalLabel: 'Thermal',
      todayBusyTag: 'Busy week',
      todayFmdActive: 'Active FMD cycle',
      todayFmdExpired: 'FMD cycle expired (> 7 days) — finish or reset',
      todayBp7d: '7d BP',
      todayQuickBreath: '4–6 Breath',
      todayQuickCold: 'Cold shower',
      todayQuickRoutine: 'Routine',
      currentWeek: 'Current week',
      completedOf: 'completed',
      levelTag: 'Level',
      openLabsLink: 'Open Lab Decoder',
      openBreathingTimer: 'Start 4–6 Timer',
      open4x4Timer: 'Start 4×4 Timer',
      openFmdGuide: 'Open DIY FMD Guide',
      whyButton: 'Why?',
      hideWhyButton: 'Hide',
      whyMechanismLabel: 'What it does in the body',
      whyEvidenceLabel: 'Evidence',
      plantsPickerOpen: 'Pick this week’s plants',
      plantsPickerClose: 'Close plant picker',
      plantsCustomPlaceholder: 'Add another plant / spice...',
      plantsAddButton: 'Add',
      plantsClearButton: 'Clear list',
      plantCategories: {
        vegetables: 'Vegetables',
        fruits: 'Fruits & olives',
        greens_herbs: 'Greens & herbs',
        nuts_seeds: 'Nuts & seeds',
        legumes_grains: 'Legumes & grains',
        spices_aromatics: 'Spices & aromatics',
      },
      previousWeekAria: 'Previous week',
      nextWeekAria: 'Next week',
      decreaseAria: 'Decrease',
      increaseAria: 'Increase',
    },
    labs: {
      newPanelTitle: 'Enter lab values',
      editPanelTitle: 'Edit saved lab panel',
      drawDate: 'Draw date',
      notesLabel: 'Note (optional)',
      notesPlaceholder: 'e.g. after 3 months of routine',
      savePanel: 'Save to local history',
      updatePanel: 'Update saved panel',
      cancelEdit: 'Cancel edit',
      clearForm: 'Clear',
      loadSample: 'Load sample panel',
      sampleLoadedNotice: 'Sample preview (not saved): explore 3-zone bars, HOMA-IR, TG/HDL, and protocol links.',
      jumpToDecoding: 'View live decoding',
      liveDecoding: 'Live decoding (100% offline)',
      emptyDecoding: 'Enter at least one value above or load the sample panel to see optimal vs. lab standard zones.',
      invalidValueHint: 'Enter a valid positive number (> 0).',
      derivedTag: 'Auto-calculated',
      oneTimeTag: 'Once-in-a-lifetime test',
      sexNoteTag: 'Biological sex context',
      optimalRangeLabel: 'Optimal',
      standardRangeLabel: 'Standard',
      leversLabel: 'Related educational levers in app:',
      trendTitle: 'Biomarker Trends (over time)',
      trendSubtitle: 'Shaded green band shows the preventive optimal range.',
      trendOptimalBand: 'Optimal zone',
      historyTitle: 'Saved lab panels',
      noHistory: 'No saved lab panels yet. All data stays exclusively on this device.',
      previousDelta: 'Vs. previous',
      summaryOptimal: 'Optimal',
      summaryStandard: 'Standard',
      summaryOutOfRange: 'Attention',
      deleteConfirmInline: 'Delete?',
      editAction: 'Edit',
      printAction: 'Print / PDF',
      printCompareAction: 'Compare PDF',
      orderChecklist: {
        title: 'Lab Reception Order Checklist',
        subtitle: 'Pick a preset and show the clean list at the clinic desk — no spelling out biomarker names.',
        lpAAlreadyTested: 'Already in history (once-in-a-lifetime)',
        selectedCount: 'markers selected',
        copyButton: 'Copy list',
        copiedButton: 'Copied!',
        receptionModeButton: 'Reception screen',
        closeReceptionButton: 'Close',
        receptionHeader: 'Fasting Blood Panel Request',
        receptionHint: 'Show this screen directly at the lab reception desk.',
      },
      vitals: {
        title: 'Blood Pressure, Resting HR & Waist-to-Height',
        subtitle: 'Simple home metrics (100% offline) between annual blood draws.',
        bpTab: 'BP & Resting HR (7-day avg)',
        whtrTab: 'Waist / Height & Targets',
        systolicLabel: 'Systolic (mmHg)',
        diastolicLabel: 'Diastolic (mmHg)',
        rhrLabel: 'Resting HR (opt.)',
        timeLabel: 'Time',
        morning: 'Morning',
        evening: 'Evening',
        addBpButton: 'Log reading',
        avg7dTitle: '7-day rolling average',
        avg7dReadings: 'readings',
        noBpLogs: 'No readings yet. Measure morning/evening after sitting quietly for 5 minutes.',
        bpOptimalHint: 'ESC/AHA preventive target: < 120 / 80 mmHg. Latest resting HR auto-feeds the Heart Rate Zone calculator.',
        waistLabel: 'Waist (cm, at navel level)',
        heightLabel: 'Height (cm)',
        targetWeightLabel: 'Target weight (kg, for protein)',
        profileSavedHint: 'Entered measurements are automatically saved locally to your profile.',
        whtrRatioLabel: 'Waist-to-Height Ratio (WHtR)',
        whtrMaxWaistLabel: 'Optimal waist (< 0.50)',
        whtrHint: 'WHtR < 0.50 (waist under half your height) predicts visceral fat risk more accurately than BMI.',
        nutritionTitle: 'Daily baseline targets (no calorie counting)',
        proteinTargetLabel: 'Daily protein (1.6–2.0 g/kg)',
        fiberTargetLabel: 'Dietary fiber',
        waterTargetLabel: 'Baseline hydration',
      },
      printSheet: {
        title: 'Protocol 0 — Lab Panel Summary',
        compareTitle: 'Protocol 0 — Comparative Lab Report',
        generatedLocal: 'Generated 100% locally (offline)',
        markerCol: 'Biomarker',
        previousCol: 'Previous',
        currentCol: 'Current',
        deltaCol: 'Delta',
        valueCol: 'Value',
        optimalCol: 'Optimal target',
        standardCol: 'Lab standard',
        statusCol: 'Zone',
      },
    },
    supplements: {
      catalogTab: 'Hype Filter',
      calculatorsTab: 'Calculators',
      timingTab: 'Daily Timing',
      timingIntro: 'When to take Tier 1 supplements for optimal absorption and zero interactions.',
      searchPlaceholder: 'Search supplement (e.g. omega, creatine, magnesium, NMN)...',
      clearSearchAria: 'Clear search',
      noResults: 'No supplements match your current search.',
      dosageLabel: 'Typical dosage',
      preferredLabel: 'Preferred form',
      avoidLabel: 'Avoid',
      evidenceLabel: 'Evidence',
      shelfEconomicsTitle: 'Real monthly shelf cost (optional)',
      bottlePriceLabel: 'Bottle price',
      bottlePriceExampleOmega3: 'e.g. 90',
      bottlePriceExampleMag: 'e.g. 60',
      capsulesPerBottleLabel: 'Capsules / bottle',
      daysPerBottleLabel: 'Bottle lasts',
      monthlyCostLabel: 'Real cost / 30 days (target dose)',
      shelfCostHint: 'Always compare monthly cost for the effective dose, not the sticker price on the bottle.',
      omega3: {
        totalOil: 'Total oil / capsule (mg)',
        epa: 'EPA / capsule (mg)',
        dha: 'DHA / capsule (mg)',
        form: 'Chemical form',
        formUnknown: 'Unspecified',
        concentration: 'Active concentration',
        activePerCap: 'EPA + DHA / capsule',
        capsPerDay: 'Capsules/day for 2,000 mg',
        ratingStrong: 'Strong (>= 65%)',
        ratingAcceptable: 'Acceptable (50–64%)',
        ratingWeak: 'Weak (< 50%)',
        eeWarning: 'Warning: Ethyl ester (EE) absorbs worse and oxidizes faster than rTG/TG.',
        invalidInput: 'EPA + DHA cannot exceed total oil weight.',
      },
      magnesium: {
        elemental: 'Elemental magnesium / capsule (mg)',
        form: 'Front-of-pack form',
        forms: {
          bisglycinate: 'Bisglycinate (evening)',
          malate: 'Malate (morning)',
          citrate: 'Citrate',
          oxide: 'Oxide (avoid)',
        },
        hasOxideToggle: 'Does the ingredient list include "magnesium oxide"?',
        capsPerDay: 'Capsules/day for 300 mg elemental',
        absorptionLabel: 'Estimated absorption',
        absorptionHigh: 'High',
        absorptionModerate: 'Moderate (laxative at high doses)',
        absorptionVeryLow: 'Very low (~4%)',
        bufferedAlert: 'Buffered formula alert: cheap magnesium oxide is mixed in to inflate the elemental number.',
        oxideAlert: 'Magnesium oxide has ~4% absorption and is ineffective for correcting deficiency.',
      },
      vitaminD: {
        inputLabel: 'Enter dosage',
        unitLabel: 'Unit',
        resultLabel: 'Equivalent',
        k2Notice: 'At doses >= 2,000 IU/day, pair with Vitamin K2 (all-trans MK-7, 90–100 mcg).',
        fatNotice: 'Choose D3 (cholecalciferol) in oil (MCT/olive) and take with a fat-containing meal.',
      },
    },
    protocols: {
      overview: {
        principleTitle: 'The Protocol 0 Rule: 90% impact, under 5% cost',
        principleBody:
          'We selected only the 6 protocols backed by robust human clinical evidence acting on complementary biological levers (sleep, muscle/mitochondria/VO2 max, microbiome, autophagy, thermal stress, and vagus nerve). Labs and Tier 1 supplements simply verify and support this base.',
        pillarsHeading: 'The 6 foundational protocols',
        whatItIsLabel: 'What it is',
        whatItDoesLabel: 'What it does in the body',
        whyChosenLabel: 'Why we chose it (human evidence)',
        replacesHypeLabel: 'Expensive biohacking it replaces',
        howToApplyLabel: 'How to apply',
        precautionsLabel: 'Precautions',
        openFmdButton: 'Open DIY FMD Guide',
        openRoutineButton: 'Open Weekly Routine',
        openNutritionButton: 'Open Daily Nutrition Guide',
        openTimersButton: 'Open Timers',
        fastingCompareTitle: 'Fasting Comparison: TRE (16:8) vs. ADF vs. FMD',
        fastingCompareSubtitle:
          'Each fasting approach triggers a different biological lever — pick the one that fits your goal and schedule.',
        structureLabel: 'Structure',
        proteinLabel: 'Protein intake',
        autophagyLabel: 'Autophagy',
        muscleLabel: 'Muscle mass impact',
        goalLabel: 'Primary goal',
      },
      activeFmd: {
        title: 'Active FMD Mode (6-Day Tracker)',
        idleDescription: 'Start an active cycle to check off daily meals, hydration (2.5–3 L), and electrolytes. Completing Day 6 automatically marks the quarterly FMD anchor in your Plan.',
        startButton: 'Start FMD cycle (Day 1 today)',
        dayLabel: 'Day',
        dayShortPrefix: 'D',
        startedOn: 'Started on',
        completedBadge: 'Cycle completed & logged in Plan',
        expiredBadge: 'Elapsed (> 7 days)',
        completeAndLogButton: 'Finish Day 6 & log in Plan',
        resetButton: 'Stop / Reset',
        tasks: {
          breakfast: 'Phase-matched breakfast',
          lunch: 'Phase-matched lunch',
          snack: 'Phase-matched snack',
          dinner: 'Phase-matched dinner',
          water: '2.5 – 3 L water (zero calories)',
          electrolytes: 'Pinch of sea salt (electrolytes)',
        },
      },
      hrZones: {
        title: 'Heart Rate Zones Calculator (Zone 2 & 4×4)',
        subtitle: 'Computes exact BPM ranges via Tanaka (208 − 0.7 × age) or Karvonen (HRR) when resting HR is included.',
        ageLabel: 'Age (years — saved locally)',
        rhrLabel: 'Resting HR (optional)',
        rhrPlaceholder: 'e.g. 60 BPM',
        rhrAutofillNote: 'Synced from latest BP log:',
        methodKarvonen: 'Karvonen (HRR)',
        methodTanaka: 'Tanaka (%HRmax)',
        hrMaxLabel: 'Estimated HRmax',
        zone2Label: 'Zone 2 (60–70%)',
        zone2Hint: 'Steady pace where full sentences are comfortable.',
        norwegianLabel: 'Norwegian 4×4 (85–95%)',
        norwegianHint: 'Hard sustained effort for 4-minute intervals.',
      },
      nutrition: {
        introTitle: 'Daily Nutrition (Zero Calorie Counting)',
        personalTargetsTitle: 'Your daily targets (from saved target weight)',
        proteinLabel: 'Protein',
        fiberLabel: 'Fiber',
        waterLabel: 'Water',
        plateTitle: 'The Protocol 0 Plate Formula',
        templatesTitle: '10-Minute Modular Meal Templates',
        templatesSubtitle: 'Combine whole ingredients to hit 30–40 g protein and 5–8 plant points per meal.',
        filterAll: 'All',
        filterMorning: 'Morning',
        filterMain: 'Lunch / Dinner',
        filterQuick: 'Quick',
        proteinTag: 'protein',
        plantsTag: 'plants',
        pantryTitle: 'Always Keep on Hand (Pantry & Fridge)',
        avoidTitle: 'Limit or Avoid Daily',
      },
      fmdIntroTitle: 'What DIY FMD is and why it works',
      fmdPrintButton: 'Fridge Sheet (Print / PDF)',
      fmdPrintTitle: 'Protocol 0 — DIY FMD Kitchen Sheet (5 Days + Transition)',
      fmdPrintSubtitle: 'Ingredients weighed raw · Add extra-virgin olive oil raw onto the plate',
      fmdTimelineTitle: 'What happens in your body over 6 days',
      fmdContraindicationsTitle: 'Contraindications & safety precautions',
      fmdMenuTitle: 'Daily menu (weighed raw)',
      fmdSoupsTitle: '3 cream soup variations',
      fmdRulesTitle: 'Critical rules (Days 1–5)',
      fmdShoppingTitle: 'Interactive shopping list (5 days / 1 person)',
      fmdBatchTitle: 'Sunday Batch Cooking Timeline (60–75 min)',
      fmdWorkoutTitle: 'Workout adjustments (Active deload)',
      fmdDay6AvoidTitle: 'What to avoid on Day 6 (Refeeding)',
      shoppingCategories: {
        produce: 'Fresh produce & greens',
        healthy_fats: 'Healthy fats, nuts & seeds',
        pantry: 'Pantry & canned goods',
        beverages_spices: 'Beverages & spices',
      },
      routineWhyTitle: 'Why we combine the Movement Triad (Strength + Zone 2 + 4×4)',
      routineThermalTitle: 'Heat & Cold timing logic',
      strengthHeader: 'Strength',
      cardioHeader: 'Cardio & Movement',
      trainingHeader: 'Training',
      thermalHeader: 'Heat / Cold',
      antiSabotageTitle: '3 anti-sabotage rules',
      busyWeekSummary: '2× Full Body · 1× 4×4 · Sleep anchors',
      checkedCount: 'checked',
      timers: {
        intro: 'Drift-free offline timers (wall-clock accurate) with local Web Audio chimes and Wake Lock.',
        wakeLockNote: 'Screen stays awake automatically while a timer is running.',
        soundOn: 'Sound on',
        soundMuted: 'Muted',
        start: 'Start',
        pause: 'Pause',
        reset: 'Reset',
        skipPhase: 'Skip phase',
        completed: 'Session complete!',
        breathingShort: '4–6 Breath',
        norwegianShort: '4×4 VO2',
        coldShort: 'Cold',
        saunaShort: 'Sauna',
        breathingTitle: 'Slow 4–6 Breathing (Vagal Tone)',
        breathingDesc: '4s slow nasal inhale · 6s extended exhale (~6 breaths/min).',
        inhale: 'Inhale (nasal)',
        exhale: 'Exhale slowly',
        ready: 'Ready',
        cycleLabel: 'Cycle',
        durationLabel: 'Duration',
        norwegianTitle: 'Norwegian 4×4 Protocol (VO2 max)',
        norwegianDesc: '3m warm-up → 4 rounds × (4:00 at 85–95% HR + 3:00 easy walk) → 2m cool-down.',
        roundLabel: 'Round',
        coldTitle: 'Controlled Cold Exposure (Cold Shower)',
        coldDesc: 'Weekly target ~11 min cumulative (2–3 min in the morning, separated from strength training).',
        coldTip: 'Keep exhales long and steady during the first 30s; avoid immediately post-lifting.',
        saunaTitle: 'Heat Stress — Sauna / Hot Bath',
        saunaDesc: 'Finnish protocol: 15–20 min at 80–100°C (3–4×/wk) or ~40°C hot bath.',
        saunaTip: 'Rehydrate with water and a pinch of sea salt / electrolytes afterward.',
        phases: {
          warmup: 'Warm-up',
          work: 'High Effort (85–95%)',
          recovery: 'Active Recovery',
          cooldown: 'Cool-down',
        },
        phaseTips: {
          warmup: 'Easy walk or spin to gradually raise heart rate.',
          work: 'Hard sustained effort (only short words possible, not sentences).',
          recovery: 'Keep walking lightly — do not stop abruptly; let HR drop.',
          cooldown: 'Easy pace and slow nasal breathing.',
        },
      },
    },
    settings: {
      closeAria: 'Close',
      themeSystem: 'System',
      themeLight: 'Light',
      themeDark: 'OLED Dark',
      unitConventional: 'Conventional (mg/dL)',
      unitSi: 'SI (mmol/L)',
      pwaInstallTitle: 'Install as an offline phone app',
      pwaInstallButton: 'Install app now',
      pwaIosStep: 'iPhone (Safari): tap the Share button (square with up arrow) → "Add to Home Screen".',
      pwaAndroidStep: 'Android (Chrome): open menu (⋮) → "Install app" / "Add to Home screen".',
      localStatsTitle: 'Local storage overview (IndexedDB)',
      statPanels: 'lab panels',
      statBp: 'BP readings',
      statWeeks: 'weeks',
      lastBackupLabel: 'Last backup:',
      lastBackupNever: 'not exported yet',
      backupDescription:
        'All your data stays exclusively in this browser. Export plain JSON or password-encrypted (AES-256-GCM) for safe cloud/email storage.',
      exportEncryptedButton: 'Encrypted Backup (AES-256)',
      encryptPasswordLabel: 'Encryption password (min. 8 characters)',
      encryptPasswordPlaceholder: 'Enter a strong password...',
      encryptConfirmLabel: 'Confirm password',
      encryptConfirmPlaceholder: 'Repeat password...',
      encryptPasswordMin: 'Password must be at least 8 characters.',
      encryptPasswordMismatch: 'Passwords do not match.',
      confirmEncryptedExport: 'Encrypt & Download',
      encryptedExportDone: 'Encrypted backup downloaded (.p0enc.json). Keep your password safe.',
      exportError: 'Export failed. Check browser storage permissions.',
      decryptPromptTitle: 'Encrypted backup detected — enter password to unlock',
      decryptPasswordPlaceholder: 'Backup password...',
      decryptButton: 'Unlock',
      decryptError: 'Incorrect password or corrupted file.',
      importConfirmTitle: 'Confirm backup restore',
      importConfirmBody: 'Current local data will be atomically replaced with the backup from',
      importConfirmButton: 'Overwrite local data',
      importSuccess: 'Backup imported successfully.',
      importError: 'Invalid file. Make sure it is a valid Protocol 0 backup.',
      wipeConfirm2: 'Confirm permanent deletion (irreversible without backup)',
      wipeDone: 'All local data has been wiped.',
      wipeError: 'Failed to wipe local data. Try again or clear site data in your browser.',
      manifestTitle: 'Manifesto & Scientific Sources',
      manifestBody:
        'Protocol 0 delivers ~90% of evidence-based longevity and anti-inflammatory benefits at under 5% of commercial biohacking costs. Free, open-source, zero ads, zero tracking.',
      sourcesTitle: 'Key reference studies',
      sources: [
        'Valter Longo et al. — Fasting-Mimicking Diet (FMD) clinical trials (USC)',
        'PREDIMED Study — Mediterranean Diet & cardiovascular prevention',
        'CALERIE Trial — Mild caloric restriction & DunedinPACE biological aging',
        'Kuopio Ischaemic Heart Disease Study — Finnish Sauna & all-cause mortality',
        'American Gut Project — 30+ plant species/week & microbiome diversity',
        'Norwegian 4×4 Protocol (NTNU) — VO2 max & longevity correlation',
      ],
      licenseLine: 'Code: MIT License · Educational content: CC BY-SA 4.0',
    },
  },
};
