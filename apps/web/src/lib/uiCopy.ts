import type { GroceryCategory, IcsReminderItem, Locale, PlantCategory } from '@protocol0/core';

export interface WebUiCopy {
  shell: {
    offlineBadge: string;
    offlineTitle: string;
    updateAvailable: string;
    updateReload: string;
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
  today: {
    title: string;
    subtitle: string;
    consistencyTitle: string;
    consecutiveDays: string;
    activeLast7: string;
    avgSleep7d: string;
    checklistTitle: string;
    habits: {
      morningLight: { title: string; detail: string };
      screensOff: { title: string; detail: string };
      postMealWalk: { title: string; detail: string };
      nsdr: { title: string; detail: string };
    };
    sleepTitle: string;
    sleepHoursLabel: string;
    sleepQualityLabel: string;
    sleepQualityLevels: readonly [string, string, string, string, string];
    remindersTitle: string;
    remindersSubtitle: string;
    remindersExportButton: string;
    remindersExported: string;
    reminderLabels: Record<IcsReminderItem['id'], string>;
    quickNsdrTimer: string;
    quickBreathTimer: string;
    quickWalkTimer: string;
    weeklyPlanToggleOpen: string;
    weeklyPlanToggleClose: string;
  };
  plan: {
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
  };
  meals: {
    title: string;
    subtitle: string;
    tabMenu: string;
    tabSupplements: string;
    glycemicTitle: string;
    glycemicSubtitle: string;
    walkTimerTitle: string;
    walkTimerDesc: string;
    walkTimerStart: string;
    walkTimerPause: string;
    walkTimerReset: string;
    walkTimerDone: string;
    walkTimerMarkToday: string;
    principlesTitle: string;
    menuTitle: string;
    breakfastLabel: string;
    lunchLabel: string;
    dinnerLabel: string;
    groceryTitle: string;
    groceryCategories: Record<GroceryCategory, string>;
    checkedCount: string;
  };
  fmd: {
    title: string;
    subtitle: string;
    gateTitle: string;
    gateSubtitle: string;
    gateQuestion: string;
    gateBlockedWarning: string;
    gateConfirmCheckbox: string;
    gateStartButton: string;
    gateCancelButton: string;
    gatePrivacyNote: string;
    days7To10Title: string;
  };
  training: {
    title: string;
    subtitle: string;
    tabPlan: string;
    tabLogger: string;
    tabTimers: string;
    weeklyTotalsTitle: string;
    sessionsLabel: string;
    tonnageLabel: string;
    zone2Label: string;
    newSessionTitle: string;
    templateLabel: string;
    repeatLastButton: string;
    sessionDateLabel: string;
    zone2MinutesLabel: string;
    exerciseCol: string;
    setsCol: string;
    repsCol: string;
    weightCol: string;
    addExerciseButton: string;
    newExercisePlaceholder: string;
    sessionTonnagePreview: string;
    saveSessionButton: string;
    historyTitle: string;
    noSessions: string;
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
    socialTitle: string;
    socialSubtitle: string;
    socialTodayLabel: string;
    socialWeekTotalLabel: string;
    socialHint: string;
    scienceDrawerTitle: string;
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
    noResults: string;
    dosageLabel: string;
    preferredLabel: string;
    avoidLabel: string;
    evidenceLabel: string;
    shelfEconomicsTitle: string;
    bottlePriceLabel: string;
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
      startedOn: string;
      completedBadge: string;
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
      nsdrShort: string;
      norwegianShort: string;
      coldShort: string;
      saunaShort: string;
      breathingTitle: string;
      breathingDesc: string;
      nsdrTitle: string;
      nsdrDesc: string;
      nsdrTip: string;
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
    themeSystem: string;
    themeLight: string;
    themeDark: string;
    unitConventional: string;
    unitSi: string;
    pwaInstallTitle: string;
    pwaInstallButton: string;
    pwaIosStep: string;
    pwaAndroidStep: string;
    pwaNotificationsIosNote: string;
    localStatsTitle: string;
    statPanels: string;
    statBp: string;
    statDays: string;
    statWorkouts: string;
    lastBackupLabel: string;
    lastBackupNever: string;
    backupDescription: string;
    exportEncryptedButton: string;
    encryptPasswordLabel: string;
    encryptPasswordPlaceholder: string;
    encryptPasswordMin: string;
    confirmEncryptedExport: string;
    encryptedExportDone: string;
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
    },
    disclaimerModal: {
      title: 'Bine ai venit în Protocol 0',
      body1:
        'Un instrument gratuit, open-source și lipsit de marketing pentru obiceiuri, nutriție, mișcare și analize preventive bazate pe studii umane.',
      body2: 'Înainte de a începe, reține 3 principii:',
      privacyPoint: '100% local și privat: datele tale nu părăsesc niciodată acest dispozitiv.',
      medicalPoint: 'Strict educațional: nu oferă diagnostic sau tratament. Discută analizele cu medicul.',
      evidencePoint: 'Fără hype: prioritizăm pilonii cu dovezi solide, accesibili oricui.',
      acceptButton: 'Am înțeles, continuă',
    },
    today: {
      title: 'Azi — Ritm Circadian',
      subtitle: 'Ancore zilnice, somn introdus manual și alarme offline în calendarul telefonului.',
      consistencyTitle: 'Consistență calmă',
      consecutiveDays: 'zile consecutive',
      activeLast7: 'din ultimele 7 zile',
      avgSleep7d: 'medie somn 7z',
      checklistTitle: 'Checklist zilnic',
      habits: {
        morningLight: {
          title: 'Lumină naturală dimineața (10–15 min)',
          detail: 'Afară, nu prin geam, în primele 60 min după trezire.',
        },
        screensOff: {
          title: 'Ecrane oprite & lumină caldă (-2h somn)',
          detail: 'Lumină caldă, intensitate joasă, protecție melatonină.',
        },
        postMealWalk: {
          title: 'Mișcare 10 min după masă',
          detail: 'Mers lejer sau genuflexiuni ușoare pentru captarea glucozei.',
        },
        nsdr: {
          title: 'NSDR / Respirație lentă 4–6 (10–15 min)',
          detail: 'Relaxare profundă fără somn pentru reglarea sistemului nervos.',
        },
      },
      sleepTitle: 'Somn (introdus manual)',
      sleepHoursLabel: 'Ore dormite',
      sleepQualityLabel: 'Calitate somn (1–5)',
      sleepQualityLevels: ['Slab', 'Fragmentat', 'Ok', 'Bun', 'Profund'],
      remindersTitle: 'Alarme în calendarul telefonului (.ics)',
      remindersSubtitle:
        'Exportă un fișier .ics recurent (100% offline, fără server). Se deschide direct în Apple Calendar (iOS) sau Google Calendar (Android) cu alarme native.',
      remindersExportButton: 'Descarcă alarme (.ics)',
      remindersExported: 'Fișier .ics descărcat — deschide-l pe telefon pentru a adăuga alarmele zilnice.',
      reminderLabels: {
        morning_light: 'Lumină dimineața',
        post_meal_walk: 'Plimbare 10m după prânz',
        nsdr: 'NSDR / Respirație 4–6',
        early_dinner: 'Închide bucătăria (-3h somn)',
        screens_off: 'Ecrane oprite (-2h somn)',
      },
      quickNsdrTimer: 'Timer NSDR',
      quickBreathTimer: 'Respirație 4–6',
      quickWalkTimer: 'Plimbare 10m',
      weeklyPlanToggleOpen: 'Deschide Plan Progresiv (Nivel 1–3) & 30 Plante',
      weeklyPlanToggleClose: 'Ascunde Plan Progresiv & 30 Plante',
    },
    plan: {
      currentWeek: 'Săptămâna curentă',
      completedOf: 'bifat',
      levelTag: 'Nivel',
      openLabsLink: 'Deschide Analize',
      openBreathingTimer: 'Pornește Timer 4–6',
      open4x4Timer: 'Pornește Timer 4×4',
      openFmdGuide: 'Deschide Ghid FMD',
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
    },
    meals: {
      title: 'Mese, Glicemie & Suplimente',
      subtitle: 'Ordinea alimentelor, plimbare 10 min post-masă, meniu 7 zile, cumpărături și filtrul de suplimente.',
      tabMenu: 'Glicemie & Meniu',
      tabSupplements: 'Suplimente',
      glycemicTitle: '5 Pârghii de Control Glicemic',
      glycemicSubtitle: 'Aplică ordinea simplă: Fibre → Proteine & Grăsimi → Carbohidrați.',
      walkTimerTitle: 'Timer 10 min plimbare postprandială',
      walkTimerDesc: 'Pornește după masă; ecranul rămâne treaz, cu semnal discret la final.',
      walkTimerStart: 'Pornește 10:00',
      walkTimerPause: 'Pauză',
      walkTimerReset: 'Resetează',
      walkTimerDone: '10 minute finalizate!',
      walkTimerMarkToday: 'Bifează automat în „Azi”',
      principlesTitle: 'Principii nutriționale & prag leucină',
      menuTitle: 'Meniu orientativ anti-inflamator (7 zile)',
      breakfastLabel: 'Mic dejun (sărat)',
      lunchLabel: 'Prânz',
      dinnerLabel: 'Cină (lejeră)',
      groceryTitle: 'Listă de cumpărături săptămânală',
      groceryCategories: {
        proteins: 'Proteine',
        legumes_plants: 'Leguminoase & cereale',
        veggies_greens: 'Legume & verdețuri',
        healthy_fats: 'Grăsimi sănătoase & nuci',
      },
      checkedCount: 'bifate',
    },
    fmd: {
      title: 'FMD DIY — Resetare 5 Zile',
      subtitle: 'Protocol vegetal low-protein (~1.100 kcal Z1, ~725–780 kcal Z2–5) + re-hrănire Zilele 6–10.',
      gateTitle: 'Verificare obligatorie de excludere (FMD)',
      gateSubtitle:
        'Bifează doar dacă NU te regăsești în niciuna dintre situațiile de mai jos. Răspunsurile medicale NU se salvează în baza de date.',
      gateQuestion: 'Se aplică vreuna dintre situațiile de mai jos în cazul tău?',
      gateBlockedWarning:
        'Protocolul FMD este contraindicat în situația selectată fără supraveghere medicală directă. Nu porni ciclul fără acordul medicului.',
      gateConfirmCheckbox:
        'Confirm că am citit excluderile, înțeleg că acest instrument este strict educațional și nu mă aflu în categoriile de contraindicație.',
      gateStartButton: 'Confirmă și pornește Ziua 1',
      gateCancelButton: 'Renunță',
      gatePrivacyNote: 'Confidențialitate: bifele de screening rămân doar în memoria temporară și nu sunt stocate.',
      days7To10Title: 'Ghid re-hrănire & regenerare (Zilele 7–10)',
    },
    training: {
      title: 'Antrenament & Cronometre',
      subtitle: 'Plan 60–85% 1RM / 40% 1RM + Zone 2 + 4×4, jurnal de sesiuni cu tonaj automat și cronometre offline.',
      tabPlan: 'Plan & Puls',
      tabLogger: 'Jurnal Sesiune',
      tabTimers: 'Cronometre',
      weeklyTotalsTitle: 'Totaluri săptămâna curentă',
      sessionsLabel: 'Sesiuni',
      tonnageLabel: 'Tonaj total',
      zone2Label: 'Minute Zone 2',
      newSessionTitle: 'Loghează sesiune de antrenament',
      templateLabel: 'Șablon editabil',
      repeatLastButton: 'Repetă ultima sesiune',
      sessionDateLabel: 'Data sesiunii',
      zone2MinutesLabel: 'Minute Cardio Zone 2',
      exerciseCol: 'Exercițiu',
      setsCol: 'Serii',
      repsCol: 'Rep',
      weightCol: 'Kg',
      addExerciseButton: 'Adaugă exercițiu',
      newExercisePlaceholder: 'Nume exercițiu (ex. Tracțiuni, Fandări)...',
      sessionTonnagePreview: 'Tonaj estimat sesiune',
      saveSessionButton: 'Salvează sesiunea',
      historyTitle: 'Istoric sesiuni salvate',
      noSessions: 'Nu ai sesiuni logate încă. Alege un șablon mai sus și salvează prima sesiune.',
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
      sampleLoadedNotice: 'Mod exemplu (nesalvat): bare informative pe 3 zone, HOMA-IR, TG/HDL și NLR.',
      jumpToDecoding: 'Vezi referințele live',
      liveDecoding: 'Referințe informative live (100% offline)',
      emptyDecoding: 'Introdu cel puțin o valoare mai sus sau încarcă buletinul exemplu pentru a compara cu referințele informative.',
      derivedTag: 'Calculat automat',
      oneTimeTag: 'Test unic în viață',
      sexNoteTag: 'Context sex biologic',
      optimalRangeLabel: 'Țintă informativă',
      standardRangeLabel: 'Standard lab',
      leversLabel: 'Pârghii educaționale conexe:',
      trendTitle: 'Evoluție biomarkeri (în timp)',
      trendSubtitle: 'Banda verde indică intervalul informativ de referință.',
      trendOptimalBand: 'Zonă informativă',
      historyTitle: 'Istoric buletine salvate',
      noHistory: 'Nu ai încă analize salvate. Datele rămân exclusiv pe acest dispozitiv.',
      previousDelta: 'Față de anterior',
      summaryOptimal: 'În țintă',
      summaryStandard: 'Standard',
      summaryOutOfRange: 'În afara ref.',
      deleteConfirmInline: 'Confirmă ștergerea?',
      editAction: 'Editează',
      printAction: 'Printează / PDF',
      printCompareAction: 'PDF Comparativ',
      socialTitle: 'Sănătate Socială — Interacțiuni zilnice',
      socialSubtitle: 'Micro-interacțiunile față în față reduc cortizolul și inflamația cronică (axa HPA).',
      socialTodayLabel: 'Interacțiuni reale azi',
      socialWeekTotalLabel: 'Total ultimele 7 zile',
      socialHint: 'Conversație reală cu familia, un prieten, un coleg sau vecin (față în față sau apel vocal).',
      scienceDrawerTitle: 'De ce & Știință — Cele 6 protocoale & Comparație Post',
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
        bpOptimalHint: 'Referință informativă ESC/AHA: < 120 / 80 mmHg. Pulsul de repaus se preia automat în Zone Puls.',
        waistLabel: 'Talie (cm, la nivelul buricului)',
        heightLabel: 'Înălțime (cm)',
        targetWeightLabel: 'Greutate țintă (kg, pentru proteină)',
        profileSavedHint: 'Valorile introduse se salvează automat local în profilul tău.',
        whtrRatioLabel: 'Raport Talie / Înălțime (WHtR)',
        whtrMaxWaistLabel: 'Talie țintă (< 0,50)',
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
        optimalCol: 'Țintă informativă',
        standardCol: 'Standard lab',
        statusCol: 'Referință',
      },
    },
    supplements: {
      catalogTab: 'Filtru de Hype',
      calculatorsTab: 'Calculatoare',
      timingTab: 'Timing Zilnic',
      timingIntro: 'Când să iei suplimentele de Nivel 1 pentru absorbție maximă și zero interacțiuni.',
      searchPlaceholder: 'Caută supliment (ex. omega, creatină, magneziu, NMN)...',
      noResults: 'Niciun supliment nu corespunde căutării curente.',
      dosageLabel: 'Doză uzuală',
      preferredLabel: 'Formă recomandată',
      avoidLabel: 'De evitat',
      evidenceLabel: 'Dovezi',
      shelfEconomicsTitle: 'Cost real pe lună la raft (opțional)',
      bottlePriceLabel: 'Preț flacon (lei / €)',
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
          'Am selectat exclusiv cele 6 protocoale cu dovezi clinice umane solide care acționează pe mecanisme complementare (somn, mușchi/mitocondrii/VO2 max, microbiom, autofagie, stres termic, nerv vag & conexiune socială).',
        pillarsHeading: 'Cele 6 protocoale fundamentale',
        whatItIsLabel: 'Ce este',
        whatItDoesLabel: 'Ce face în organism',
        whyChosenLabel: 'De ce l-am ales (dovezi umane)',
        replacesHypeLabel: 'Ce biohacking scump înlocuiește',
        howToApplyLabel: 'Cum îl aplici',
        precautionsLabel: 'Precauții',
        openFmdButton: 'Deschide tab-ul FMD',
        openRoutineButton: 'Deschide tab-ul Mișcare',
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
        idleDescription: 'Pornește un ciclu activ după verificarea obligatorie de excludere. Bifezi zilnic mesele, apa (2,5–3 L) și electroliții.',
        startButton: 'Verifică excluderi & începe FMD',
        dayLabel: 'Ziua',
        startedOn: 'Început pe',
        completedBadge: 'Ciclu finalizat & salvat',
        completeAndLogButton: 'Finalizează Ziua 6 & marchează în Plan',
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
        title: 'Calculator Zone Puls (Zone 2 & Norvegian 4×4)',
        subtitle: 'Calculează pragurile exacte în BPM folosind Tanaka (208 − 0,7 × vârstă) sau Karvonen dacă introduci pulsul de repaus.',
        ageLabel: 'Vârstă (ani — salvat local)',
        rhrLabel: 'Puls repaus (opțional)',
        rhrPlaceholder: 'ex. 60 BPM',
        rhrAutofillNote: 'Preluat din ultima măsurătoare de tensiune:',
        methodKarvonen: 'Karvonen (HRR)',
        methodTanaka: 'Tanaka (%HRmax)',
        hrMaxLabel: 'Puls maxim estimat',
        zone2Label: 'Zone 2 (60–70%)',
        zone2Hint: 'Poți purta o conversație în propoziții.',
        norwegianLabel: 'Norvegian 4×4 (85–95%)',
        norwegianHint: 'Efort greu susținut timp de 4 minute.',
      },
      fmdIntroTitle: 'Ce este FMD DIY și de ce funcționează',
      fmdPrintButton: 'Fișă frigider (Print / PDF)',
      fmdPrintTitle: 'Protocol 0 — Fișă de Bucătărie FMD DIY (5 Zile + Tranziție)',
      fmdPrintSubtitle: 'Gramaje cântărite crud · Adaugă uleiul de măsline crud direct în farfurie',
      fmdTimelineTitle: 'Ce se întâmplă în corp în cele 6–10 zile',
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
      routineWhyTitle: 'De ce combinăm Triada Mișcării (60–85% 1RM, 40% 1RM, Zone 2, 4×4)',
      routineThermalTitle: 'Logica sincronizării Căldură / Frig',
      strengthHeader: 'Forță',
      cardioHeader: 'Cardio & Mișcare',
      trainingHeader: 'Antrenament',
      thermalHeader: 'Căldură / Frig',
      antiSabotageTitle: '3 reguli anti-sabotaj',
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
        breathingShort: 'Resp. 4–6',
        nsdrShort: 'NSDR',
        norwegianShort: '4×4 VO2',
        coldShort: 'Duș rece',
        saunaShort: 'Saună',
        breathingTitle: 'Respirație lentă 4–6 (Activare vagală)',
        breathingDesc: '4 secunde inspir nazal lent · 6 secunde expir prelungit (~6 respirații/min).',
        nsdrTitle: 'NSDR — Odihnă profundă fără somn',
        nsdrDesc: '10–20 minute de relaxare cu ochii închiși pentru scăderea stresului simpatic și refacerea dopaminei.',
        nsdrTip: 'Întinde-te comod, relaxează maxilarul și umerii și scanează lent corpul din tălpi până la frunte cu expir prelungit.',
        inhale: 'Inspiră (pe nas)',
        exhale: 'Expiră lent',
        ready: 'Pregătit',
        cycleLabel: 'Ciclu',
        durationLabel: 'Durată',
        norwegianTitle: 'Protocol Norvegian 4×4 (VO2 max)',
        norwegianDesc: 'Încălzire 3m → 4 runde × (4:00 efort 85–95% + 3:00 mers ușor) → Revenire 2m.',
        roundLabel: 'Runda',
        coldTitle: 'Expunere controlată la frig (Duș rece)',
        coldDesc: 'Progresie 1 → 2 → 3 min dimineața (țintă ~11 min/săpt., separat de antrenamentul de forță).',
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
      themeSystem: 'Sistem',
      themeLight: 'Luminos',
      themeDark: 'OLED Întunecat',
      unitConventional: 'Convențional (mg/dL)',
      unitSi: 'SI (mmol/L)',
      pwaInstallTitle: 'Instalează ca aplicație PWA (iOS & Android)',
      pwaInstallButton: 'Instalează aplicația acum',
      pwaIosStep: 'iPhone (Safari): apasă Share (pătratul cu săgeată sus) → „Add to Home Screen”.',
      pwaAndroidStep: 'Android (Chrome): apasă meniul (⋮) → „Install app” / „Add to Home screen”.',
      pwaNotificationsIosNote:
        'Notificări & Alarme pe iOS: deoarece aplicația este 100% offline fără server, folosește exportul .ics din tab-ul „Azi” — deschis pe iPhone, adaugă alarme native zilnice în Apple Calendar (funcționează și fără internet).',
      localStatsTitle: 'Stare date locale (IndexedDB)',
      statPanels: 'buletine',
      statBp: 'măsurători TA',
      statDays: 'zile logate',
      statWorkouts: 'antrenamente',
      lastBackupLabel: 'Ultimul backup:',
      lastBackupNever: 'încă neexportat',
      backupDescription:
        'Toate datele tale sunt stocate exclusiv în browser. Poți exporta JSON simplu sau fișier criptat cu parolă (AES-256-GCM) pentru salvare sigură în cloud/email.',
      exportEncryptedButton: 'Backup Criptat (AES-256)',
      encryptPasswordLabel: 'Parolă pentru criptarea backup-ului (min. 6 caractere)',
      encryptPasswordPlaceholder: 'Introdu o parolă sigură...',
      encryptPasswordMin: 'Parola trebuie să aibă cel puțin 6 caractere.',
      confirmEncryptedExport: 'Criptează & Descarcă',
      encryptedExportDone: 'Backup criptat descărcat (.p0enc.json). Păstrează parola în siguranță.',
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
    },
    disclaimerModal: {
      title: 'Welcome to Protocol 0',
      body1:
        'A free, open-source, hype-free toolkit for preventive health habits, nutrition, training, and lab tracking backed by human clinical studies.',
      body2: 'Three principles before you start:',
      privacyPoint: '100% local & private: your data never leaves this device.',
      medicalPoint: 'Strictly educational: not medical diagnosis or treatment. Discuss results with a physician.',
      evidencePoint: 'Zero hype: focus on high-impact fundamentals accessible to everyone.',
      acceptButton: 'Understood, continue',
    },
    today: {
      title: 'Today — Circadian Rhythm',
      subtitle: 'Daily circadian anchors, manual sleep log, and offline phone calendar alarms.',
      consistencyTitle: 'Calm consistency',
      consecutiveDays: 'consecutive days',
      activeLast7: 'of last 7 days',
      avgSleep7d: '7d sleep avg',
      checklistTitle: 'Daily checklist',
      habits: {
        morningLight: {
          title: 'Morning natural light (10–15 min)',
          detail: 'Outdoors, not through glass, within 60 min of waking.',
        },
        screensOff: {
          title: 'Screens off & warm light (-2h sleep)',
          detail: 'Warm low lighting to protect natural melatonin release.',
        },
        postMealWalk: {
          title: '10-min post-meal walk',
          detail: 'Easy walking or light squats to blunt post-meal glucose spikes.',
        },
        nsdr: {
          title: 'NSDR / Slow 4–6 breathing (10–15 min)',
          detail: 'Non-sleep deep rest to downregulate sympathetic stress.',
        },
      },
      sleepTitle: 'Sleep (manual entry)',
      sleepHoursLabel: 'Hours slept',
      sleepQualityLabel: 'Sleep quality (1–5)',
      sleepQualityLevels: ['Poor', 'Fragmented', 'Fair', 'Good', 'Deep'],
      remindersTitle: 'Phone Calendar Alarms (.ics)',
      remindersSubtitle:
        'Export a recurring .ics calendar file (100% offline, zero servers). Opens natively in Apple Calendar (iOS) and Google Calendar (Android) with real alarms.',
      remindersExportButton: 'Download alarms (.ics)',
      remindersExported: '.ics file downloaded — open it on your phone to add daily calendar alarms.',
      reminderLabels: {
        morning_light: 'Morning sunlight',
        post_meal_walk: '10m post-lunch walk',
        nsdr: 'NSDR / 4–6 breathing',
        early_dinner: 'Close kitchen (-3h sleep)',
        screens_off: 'Screens off (-2h sleep)',
      },
      quickNsdrTimer: 'NSDR Timer',
      quickBreathTimer: '4–6 Breath',
      quickWalkTimer: '10m Walk',
      weeklyPlanToggleOpen: 'Open Progressive Plan (Level 1–3) & 30 Plants',
      weeklyPlanToggleClose: 'Hide Progressive Plan & 30 Plants',
    },
    plan: {
      currentWeek: 'Current week',
      completedOf: 'completed',
      levelTag: 'Level',
      openLabsLink: 'Open Labs',
      openBreathingTimer: 'Start 4–6 Timer',
      open4x4Timer: 'Start 4×4 Timer',
      openFmdGuide: 'Open FMD Guide',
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
    },
    meals: {
      title: 'Meals, Glycemia & Supplements',
      subtitle: 'Food sequencing, 10-min post-meal walk timer, 7-day menu, grocery list, and supplement filter.',
      tabMenu: 'Glycemia & Menu',
      tabSupplements: 'Supplements',
      glycemicTitle: '5 Glycemic Control Levers',
      glycemicSubtitle: 'Follow the simple order: Fiber → Protein & Fats → Carbohydrates.',
      walkTimerTitle: '10-Min Post-Meal Walk Timer',
      walkTimerDesc: 'Start after meals; screen stays awake with a gentle audio cue at 00:00.',
      walkTimerStart: 'Start 10:00',
      walkTimerPause: 'Pause',
      walkTimerReset: 'Reset',
      walkTimerDone: '10 minutes complete!',
      walkTimerMarkToday: 'Auto-check in "Today"',
      principlesTitle: 'Nutrition principles & leucine threshold',
      menuTitle: 'Anti-inflammatory 7-day sample menu',
      breakfastLabel: 'Breakfast (savory)',
      lunchLabel: 'Lunch',
      dinnerLabel: 'Dinner (light)',
      groceryTitle: 'Weekly grocery checklist',
      groceryCategories: {
        proteins: 'Proteins',
        legumes_plants: 'Legumes & whole grains',
        veggies_greens: 'Vegetables & greens',
        healthy_fats: 'Healthy fats & nuts',
      },
      checkedCount: 'checked',
    },
    fmd: {
      title: 'DIY FMD — 5-Day Reset',
      subtitle: 'Low-protein plant-based protocol (~1,100 kcal D1, ~725–780 kcal D2–5) + Days 6–10 refeeding.',
      gateTitle: 'Mandatory FMD Exclusion Screening',
      gateSubtitle:
        'Confirm none of the contraindications below apply before starting. Screening answers are NEVER saved to storage.',
      gateQuestion: 'Do any of the following apply to you right now?',
      gateBlockedWarning:
        'FMD is contraindicated under the selected condition without direct medical supervision. Do not start the cycle without physician approval.',
      gateConfirmCheckbox:
        'I confirm I read the exclusions, understand this tool is strictly educational, and none of the contraindications apply to me.',
      gateStartButton: 'Confirm & Start Day 1',
      gateCancelButton: 'Cancel',
      gatePrivacyNote: 'Privacy: screening selections stay strictly in temporary memory and are never persisted.',
      days7To10Title: 'Refeeding & Regeneration Guide (Days 7–10)',
    },
    training: {
      title: 'Training & Timers',
      subtitle: '60–85% 1RM / 40% 1RM + Zone 2 + 4×4 plan, session logger with automatic tonnage, and offline timers.',
      tabPlan: 'Plan & HR',
      tabLogger: 'Session Log',
      tabTimers: 'Timers',
      weeklyTotalsTitle: 'Current week totals',
      sessionsLabel: 'Sessions',
      tonnageLabel: 'Total tonnage',
      zone2Label: 'Zone 2 minutes',
      newSessionTitle: 'Log workout session',
      templateLabel: 'Editable template',
      repeatLastButton: 'Repeat last session',
      sessionDateLabel: 'Session date',
      zone2MinutesLabel: 'Zone 2 Cardio minutes',
      exerciseCol: 'Exercise',
      setsCol: 'Sets',
      repsCol: 'Reps',
      weightCol: 'Kg',
      addExerciseButton: 'Add exercise',
      newExercisePlaceholder: 'Exercise name (e.g. Pull-ups, Split squat)...',
      sessionTonnagePreview: 'Estimated session tonnage',
      saveSessionButton: 'Save session',
      historyTitle: 'Saved sessions history',
      noSessions: 'No workout sessions logged yet. Pick a template above and save your first session.',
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
      sampleLoadedNotice: 'Sample preview (not saved): visual 3-zone informational bars, HOMA-IR, TG/HDL, and NLR.',
      jumpToDecoding: 'View live references',
      liveDecoding: 'Live informational references (100% offline)',
      emptyDecoding: 'Enter at least one value above or load the sample panel to view informational reference ranges.',
      derivedTag: 'Auto-calculated',
      oneTimeTag: 'Once-in-a-lifetime test',
      sexNoteTag: 'Biological sex context',
      optimalRangeLabel: 'Informational target',
      standardRangeLabel: 'Lab standard',
      leversLabel: 'Related educational levers:',
      trendTitle: 'Biomarker Trends (over time)',
      trendSubtitle: 'Shaded green band shows the informational reference range.',
      trendOptimalBand: 'Reference zone',
      historyTitle: 'Saved lab panels',
      noHistory: 'No saved lab panels yet. All data stays exclusively on this device.',
      previousDelta: 'Vs. previous',
      summaryOptimal: 'In target',
      summaryStandard: 'Standard',
      summaryOutOfRange: 'Outside ref.',
      deleteConfirmInline: 'Delete?',
      editAction: 'Edit',
      printAction: 'Print / PDF',
      printCompareAction: 'Compare PDF',
      socialTitle: 'Social Health — Daily Interactions',
      socialSubtitle: 'Face-to-face micro-interactions calm the HPA stress axis and lower chronic inflammation.',
      socialTodayLabel: 'Real interactions today',
      socialWeekTotalLabel: 'Last 7 days total',
      socialHint: 'Meaningful in-person or voice conversation with family, a friend, colleague, or neighbor.',
      scienceDrawerTitle: 'Why & Science — The 6 Protocols & Fasting Comparison',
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
        bpOptimalHint: 'ESC/AHA informational reference: < 120 / 80 mmHg. Latest resting HR auto-feeds Heart Rate Zones.',
        waistLabel: 'Waist (cm, at navel level)',
        heightLabel: 'Height (cm)',
        targetWeightLabel: 'Target weight (kg, for protein)',
        profileSavedHint: 'Entered measurements are automatically saved locally to your profile.',
        whtrRatioLabel: 'Waist-to-Height Ratio (WHtR)',
        whtrMaxWaistLabel: 'Target waist (< 0.50)',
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
        optimalCol: 'Informational target',
        standardCol: 'Lab standard',
        statusCol: 'Reference',
      },
    },
    supplements: {
      catalogTab: 'Hype Filter',
      calculatorsTab: 'Calculators',
      timingTab: 'Daily Timing',
      timingIntro: 'When to take Tier 1 supplements for optimal absorption and zero interactions.',
      searchPlaceholder: 'Search supplement (e.g. omega, creatine, magnesium, NMN)...',
      noResults: 'No supplements match your current search.',
      dosageLabel: 'Typical dosage',
      preferredLabel: 'Preferred form',
      avoidLabel: 'Avoid',
      evidenceLabel: 'Evidence',
      shelfEconomicsTitle: 'Real monthly shelf cost (optional)',
      bottlePriceLabel: 'Bottle price',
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
          'We selected only the 6 protocols backed by robust human clinical evidence acting on complementary biological levers (sleep, muscle/mitochondria/VO2 max, microbiome, autophagy, thermal stress, vagus nerve & social health).',
        pillarsHeading: 'The 6 foundational protocols',
        whatItIsLabel: 'What it is',
        whatItDoesLabel: 'What it does in the body',
        whyChosenLabel: 'Why we chose it (human evidence)',
        replacesHypeLabel: 'Expensive biohacking it replaces',
        howToApplyLabel: 'How to apply',
        precautionsLabel: 'Precautions',
        openFmdButton: 'Open FMD tab',
        openRoutineButton: 'Open Training tab',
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
        idleDescription: 'Start an active cycle after completing the mandatory exclusion screening. Track daily meals, hydration (2.5–3 L), and electrolytes.',
        startButton: 'Check exclusions & start FMD',
        dayLabel: 'Day',
        startedOn: 'Started on',
        completedBadge: 'Cycle completed & logged',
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
      fmdIntroTitle: 'What DIY FMD is and why it works',
      fmdPrintButton: 'Fridge Sheet (Print / PDF)',
      fmdPrintTitle: 'Protocol 0 — DIY FMD Kitchen Sheet (5 Days + Transition)',
      fmdPrintSubtitle: 'Ingredients weighed raw · Add extra-virgin olive oil raw onto the plate',
      fmdTimelineTitle: 'What happens in your body over 6–10 days',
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
      routineWhyTitle: 'Why we combine the Movement Triad (60–85% 1RM, 40% 1RM, Zone 2, 4×4)',
      routineThermalTitle: 'Heat & Cold timing logic',
      strengthHeader: 'Strength',
      cardioHeader: 'Cardio & Movement',
      trainingHeader: 'Training',
      thermalHeader: 'Heat / Cold',
      antiSabotageTitle: '3 anti-sabotage rules',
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
        nsdrShort: 'NSDR',
        norwegianShort: '4×4 VO2',
        coldShort: 'Cold',
        saunaShort: 'Sauna',
        breathingTitle: 'Slow 4–6 Breathing (Vagal Tone)',
        breathingDesc: '4s slow nasal inhale · 6s extended exhale (~6 breaths/min).',
        nsdrTitle: 'NSDR — Non-Sleep Deep Rest',
        nsdrDesc: '10–20 minutes of eyes-closed relaxation to quiet sympathetic drive and restore focus.',
        nsdrTip: 'Lie back comfortably, unclench jaw and shoulders, and slowly body-scan from feet to forehead with long exhales.',
        inhale: 'Inhale (nasal)',
        exhale: 'Exhale slowly',
        ready: 'Ready',
        cycleLabel: 'Cycle',
        durationLabel: 'Duration',
        norwegianTitle: 'Norwegian 4×4 Protocol (VO2 max)',
        norwegianDesc: '3m warm-up → 4 rounds × (4:00 at 85–95% HR + 3:00 easy walk) → 2m cool-down.',
        roundLabel: 'Round',
        coldTitle: 'Controlled Cold Exposure (Cold Shower)',
        coldDesc: 'Progression 1 → 2 → 3 min in the morning (~11 min/wk total, separated from strength training).',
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
      themeSystem: 'System',
      themeLight: 'Light',
      themeDark: 'OLED Dark',
      unitConventional: 'Conventional (mg/dL)',
      unitSi: 'SI (mmol/L)',
      pwaInstallTitle: 'Install as an offline PWA (iOS & Android)',
      pwaInstallButton: 'Install app now',
      pwaIosStep: 'iPhone (Safari): tap Share (square with up arrow) → "Add to Home Screen".',
      pwaAndroidStep: 'Android (Chrome): open menu (⋮) → "Install app" / "Add to Home screen".',
      pwaNotificationsIosNote:
        'iOS Notifications & Alarms: because this app runs 100% offline with zero servers, use the .ics export in the "Today" tab — opening it on iPhone adds native daily alarms to Apple Calendar that fire reliably offline.',
      localStatsTitle: 'Local storage overview (IndexedDB)',
      statPanels: 'lab panels',
      statBp: 'BP readings',
      statDays: 'days logged',
      statWorkouts: 'workouts',
      lastBackupLabel: 'Last backup:',
      lastBackupNever: 'not exported yet',
      backupDescription:
        'All your data stays exclusively in this browser. Export plain JSON or password-encrypted (AES-256-GCM) for safe cloud/email storage.',
      exportEncryptedButton: 'Encrypted Backup (AES-256)',
      encryptPasswordLabel: 'Encryption password (min. 6 characters)',
      encryptPasswordPlaceholder: 'Enter a strong password...',
      encryptPasswordMin: 'Password must be at least 6 characters.',
      confirmEncryptedExport: 'Encrypt & Download',
      encryptedExportDone: 'Encrypted backup downloaded (.p0enc.json). Keep your password safe.',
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
