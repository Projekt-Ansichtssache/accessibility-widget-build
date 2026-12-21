"use strict";
(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __esm = (fn, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err = [e], e;
    }
  };
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };

  // src/core/config.ts
  var CONFIG, DEFAULTS, STEPPERS, PROFILE_IDS;
  var init_config = __esm({
    "src/core/config.ts"() {
      "use strict";
      CONFIG = {
        storageKey: "a11y-widget-state",
        widgetId: "a11y-widget-root",
        textSelectors: "p, li, blockquote, figcaption, td, th",
        widgetPosition: "bottom-left",
        offsetX: 20,
        offsetY: 20,
        zIndex: 999999
      };
      DEFAULTS = {
        language: "auto",
        widgetTheme: "system",
        simpleView: false,
        largeTargets: false,
        keyboardNavigation: false,
        profile: null,
        contrast: "normal",
        textSize: 100,
        lineHeight: 100,
        letterSpacing: 100,
        textAlign: "standard",
        linkHighlight: false,
        headingHighlight: false,
        focusMode: false,
        reduceDistractions: false,
        hideDistractions: false,
        bionicReading: false,
        wordSpacing: 100,
        readingFont: "system",
        constrainLineWidth: false,
        highlightParagraph: false,
        highlightSentence: false,
        grayscale: false,
        readingRuler: false,
        rulerMovement: "snap",
        readingProgress: false,
        readingMagnifier: false,
        speechRate: 1,
        speechVoice: "auto",
        readingTime: false,
        pomodoroEnabled: false,
        pomodoroMinutes: 25,
        pomodoroSeconds: 0,
        breakMinutes: 5,
        breakSeconds: 0,
        timerSound: false,
        summaryMode: false,
        collapseLongParagraphs: false,
        colorTheme: "normal",
        reducedSaturation: false,
        calmNotifications: true,
        rulerHeight: 100,
        // Motor accessibility additions
        widgetPosition: CONFIG.widgetPosition,
        widgetPositionX: null,
        widgetPositionY: null,
        closeOnOutsideClick: true,
        largeCursor: false,
        strongFocusRing: false,
        targetSpacing: false,
        doubleClickProtection: false,
        dwellClick: false,
        dwellTime: 1200
      };
      STEPPERS = {
        textSize: { step: 10, min: 60, max: 400 },
        lineHeight: { step: 10, min: 60, max: 200 },
        letterSpacing: { step: 5, min: 50, max: 200 }
      };
      PROFILE_IDS = [
        "vision",
        "dyslexie",
        "adhs",
        "motor",
        "kognitiv",
        "epilepsie"
      ];
    }
  });

  // src/core/events.ts
  function onMotionPreferenceChange(handler) {
    window.addEventListener(MOTION_PREFERENCE_EVENT, handler);
  }
  function dispatchMotionPreferenceChange() {
    window.dispatchEvent(new Event(MOTION_PREFERENCE_EVENT));
  }
  var MOTION_PREFERENCE_EVENT;
  var init_events = __esm({
    "src/core/events.ts"() {
      "use strict";
      MOTION_PREFERENCE_EVENT = "a11y-motion-preference-change";
    }
  });

  // src/i18n/de-DE.json
  var de_DE_default;
  var init_de_DE = __esm({
    "src/i18n/de-DE.json"() {
      de_DE_default = {
        openSettings: "Barrierefreiheits-Einstellungen öffnen",
        closeSettings: "Barrierefreiheits-Einstellungen schließen",
        settingsDialog: "Barrierefreiheits-Einstellungen",
        widgetTitle: "Barrierefreiheits-Widget",
        settings: "Einstellungen",
        closePanel: "Panel schließen",
        close: "Schließen",
        settingsCategories: "Einstellungs-Kategorien",
        panelViewMode: "Einstellungsansicht",
        simpleView: "Einfache Ansicht",
        allSettings: "Alle Einstellungen",
        profiles: "Profile",
        display: "Darstellung",
        readingAids: "Lesehilfen",
        presets: "Vorlagen",
        language: "Sprache",
        widgetAppearance: "Darstellung des Widgets",
        cognitiveSettings: "Kognitive Einstellungen",
        automatic: "Automatisch",
        german: "Deutsch",
        english: "English",
        visualImpairment: "Sehkomfort / Senioren",
        enableVisualProfile: "Profil Sehkomfort aktivieren",
        dyslexia: "Lesehilfe / Dyslexie",
        enableDyslexiaProfile: "Profil Lesehilfe / Dyslexie aktivieren",
        adhdMode: "ADHS · Fokus & Orientierung",
        enableAdhdMode: "Profil Fokus & Orientierung aktivieren",
        motorSkills: "Motorik",
        enableMotorProfile: "Profil Motorik aktivieren",
        largeTargets: "Größere Bedienelemente",
        enableLargeTargets: "Bedienelemente auf der Seite vergrößern",
        largeCursor: "Großer Mauszeiger",
        enableLargeCursor: "Einen größeren Mauszeiger auf der Seite verwenden",
        strongFocusRing: "Deutlicher Fokusring",
        enableStrongFocusRing: "Einen auffälligen Fokusring anzeigen",
        targetSpacing: "Abstand zwischen Zielen",
        enableTargetSpacing: "Abstand um interaktive Elemente hinzufügen",
        doubleClickProtection: "Doppelklick-Schutz",
        enableDoubleClickProtection: "Schnelle wiederholte Klicks auf Seitenelemente verhindern",
        dwellClick: "Verweil-Klick",
        enableDwellClick: "Ein Seitenelement durch Verweilen darüber aktivieren",
        dwellTime: "Verweilzeit",
        keyboardNavigation: "Tastaturbedienung ergänzen",
        enableKeyboardNavigation: "Tastaturbedienung für markierte Seitenelemente ergänzen",
        keyboardNavigationDescription: "Ergänzt Tastaturbedienung für erkannte eigene Links und Schaltflächen (Tab, Enter/Leertaste). Nicht alle Website-Elemente werden erkannt.",
        cognitive: "Kognitiv",
        enableCognitiveProfile: "Profil Kognitiv aktivieren",
        reduceMotionProfile: "Bewegung & Reize reduzieren",
        profileEnabled: "Profil aktiviert: {profile}",
        profileDisabled: "Profil deaktiviert: {profile}",
        contrast: "Kontrast",
        normal: "Normal",
        dark: "Dunkel",
        light: "Hell",
        highContrast: "Hoher Kontrast",
        textSize: "Textgröße",
        decreaseTextSize: "− Textgröße verkleinern",
        increaseTextSize: "+ Textgröße vergrößern",
        resetTextSize: "↺ Textgröße zurücksetzen",
        reset: "Zurücksetzen",
        lineHeight: "Zeilenabstand",
        decreaseLineHeight: "− Zeilenabstand verkleinern",
        increaseLineHeight: "+ Zeilenabstand vergrößern",
        resetLineHeight: "↺ Zeilenabstand zurücksetzen",
        letterSpacing: "Buchstabenabstand",
        decreaseLetterSpacing: "− Buchstabenabstand verkleinern",
        increaseLetterSpacing: "+ Buchstabenabstand vergrößern",
        resetLetterSpacing: "↺ Buchstabenabstand zurücksetzen",
        textAlign: "Textausrichtung",
        default: "Standard",
        left: "Links",
        centered: "Zentriert",
        generalReadingAids: "Allgemeine Lesehilfen",
        readingProgress: "Lesefortschritt",
        showReadingProgress: "Lesefortschritt anzeigen",
        showReadingTime: "Lesezeit anzeigen",
        showEstimatedReadingTime: "Geschätzte Lesezeit anzeigen",
        estimatedReadingTime: "Geschätzte Lesezeit",
        calculating: "Wird berechnet",
        readingRuler: "Leselineal",
        enableReadingRuler: "Leselineal aktivieren",
        rulerMovement: "Bewegung der Leseleiste",
        snapToLines: "Zeilenweise einrasten",
        followPointer: "Mauszeiger folgen",
        highlightLinks: "Links hervorheben",
        highlightLinksDescription: "Hebt Links farblich und durch eine stärkere Schrift hervor.",
        markHeadings: "Überschriften markieren",
        highlightHeadings: "Überschriften hervorheben",
        grayscale: "Graustufen",
        enableGrayscale: "Graustufen aktivieren",
        readingMagnifier: "Leselupe",
        enableReadingMagnifier: "Leselupe aktivieren",
        readAloud: "Vorlesen",
        readAloudSelection: "Markierten Text vorlesen",
        pauseReading: "Vorlesen pausieren",
        pause: "Pause",
        stopReading: "Vorlesen beenden",
        stop: "Stopp",
        speechRate: "Sprechtempo",
        speechVoice: "Stimme für Vorlesen",
        speechVoiceAutomatic: "Automatisch (beste verfügbare Stimme)",
        speechLocalVoiceUnavailable: "Keine passende Offline-Stimme verfügbar. Installiere eine lokale Stimme in Browser oder Betriebssystem.",
        fontSize: "Schriftgröße",
        fontSizeVisual: "Schriftgröße für Sehbehinderung",
        lineHeightVisual: "Zeilenabstand für Sehbehinderung",
        letterSpacingVisual: "Buchstabenabstand für Sehbehinderung",
        readingFont: "Leseschrift",
        readingFontCognitive: "Leseschrift für kognitive Unterstützung",
        lineHeightCognitive: "Zeilenabstand für kognitive Unterstützung",
        letterSpacingCognitive: "Buchstabenabstand für kognitive Unterstützung",
        wordSpacingCognitive: "Wortabstand für kognitive Unterstützung",
        fontSizeCognitive: "Schriftgröße für kognitive Unterstützung",
        limitTextWidthCognitive: "Textbreite für kognitive Unterstützung begrenzen",
        stopAnimationsCognitive: "CSS-Animationen stoppen und automatisch startende Videos für kognitive Unterstützung pausieren; nicht alle bewegten Inhalte werden erfasst",
        textAlignCognitive: "Textausrichtung für kognitive Unterstützung",
        readingFontVisual: "Leseschrift für Sehbehinderung",
        dyslexiaFont: "Dyslexie-Leseschrift",
        system: "System",
        wordSpacing: "Wortabstand",
        limitLongLines: "Lange Textzeilen begrenzen",
        backgroundColor: "Hintergrundfarbe",
        cream: "Creme",
        lightBlue: "Hellblau",
        dyslexiaSettings: "Dyslexie-Einstellungen",
        orientation: "Orientierung",
        focusTools: "Fokus und Orientierung",
        visualReadingAids: "Visuelle Lesehilfen",
        focusMask: "Fokusmaske",
        enableFocusMask: "Fokusmaske aktivieren",
        maskHeight: "Höhe der Lesemaske",
        distractions: "Ablenkungen",
        stopAnimations: "CSS-Animationen stoppen und automatisch startende Videos pausieren; nicht alle bewegten Inhalte werden erfasst",
        hideBanners: "Banner und Seitenleisten ausblenden",
        reading: "Lesen",
        bionicReading: "Bionic Reading",
        enableBionicReading: "Bionic Reading aktivieren",
        limitWidth60: "Textbreite auf 60 Zeichen begrenzen",
        limitTextWidth: "Textbreite begrenzen",
        highlightCurrentParagraph: "Aktuellen Absatz hervorheben",
        highlightSentenceWhileReading: "Satz beim Vorlesen hervorheben",
        highlightSentence: "Satz hervorheben",
        readingTimeAndTimer: "Lesezeit und Fokus-Timer",
        enableFocusTimer: "Fokus-Timer einschalten",
        focusMinutes: "Fokus (Min.:Sek.)",
        breakMinutes: "Pause (Min.:Sek.)",
        focusDuration: "Fokusdauer in Minuten",
        breakDuration: "Pausendauer in Minuten",
        focusSeconds: "Fokus (Sek.)",
        breakSeconds: "Pause (Sek.)",
        focusSecondsDuration: "Fokusdauer in Sekunden",
        breakSecondsDuration: "Pausendauer in Sekunden",
        timerDurationRequired: "Stelle eine Timerdauer von mindestens einer Sekunde ein.",
        start: "Start",
        closeNotice: "Hinweis schließen",
        timerTone: "Sanften Ton am Timerende",
        enableTimerTone: "Timer-Ton aktivieren",
        summaryStructure: "Kurzfassung und Struktur",
        showOutline: "Inhaltsverzeichnis anzeigen",
        collapsibleParagraphs: "Lange Absätze einklappbar machen",
        calmAppearance: "Ruhige Darstellung",
        colorScheme: "Farbschema",
        muted: "Gedämpft",
        sepia: "Sepia",
        reduceSaturation: "Farbsättigung reduzieren",
        calmNotices: "Timer-Hinweise ruhiger anzeigen",
        enableCalmNotices: "Ruhigere Timer-Hinweise aktivieren",
        resetEverything: "Alles zurücksetzen",
        magnifierTitle: "Ausschnitt unter dem Zeiger · 2×",
        readingProgressLabel: "Lesefortschritt 0%",
        readingProgressPercentLabel: "Lesefortschritt {percent}%",
        readingProgressPercentAria: "{percent} Prozent",
        saved: "Gespeichert",
        saveFailed: "Speichern nicht möglich",
        speechUnsupported: "Vorlesen wird von diesem Browser nicht unterstützt.",
        speechResumed: "Vorlesen fortgesetzt.",
        noReadableText: "Bitte markiere zuerst eine Textstelle.",
        speechFinished: "Vorlesen beendet.",
        speechStartFailed: "Vorlesen konnte nicht gestartet werden.",
        speechRunning: "Vorlesen läuft.",
        speechPaused: "Vorlesen pausiert.",
        speechStopped: "Vorlesen gestoppt.",
        focusFinished: "Fokuszeit beendet. Zeit für eine Pause.",
        breakFinished: "Pause beendet. Du kannst weiterarbeiten.",
        focus: "Fokus",
        break: "Pause",
        showMore: "Mehr anzeigen",
        showLess: "Weniger anzeigen",
        fontAtkinson: "Atkinson Hyperlegible",
        fontLexend: "Lexend",
        fontOpenDyslexic: "OpenDyslexic",
        visualHighlightLinks: "Links für Sehbehinderung hervorheben",
        visualHighlightHeadings: "Überschriften für Sehbehinderung hervorheben",
        visualLimitLines: "Lange Textzeilen für Sehbehinderung begrenzen",
        visualGrayscale: "Graustufen für Sehbehinderung aktivieren",
        readingTimeApprox: "ca. {minutes} Min.",
        searchSettings: "Einstellungen suchen",
        noSettingsFound: "Keine passenden Einstellungen gefunden",
        speechStartHint: "Markiere die gewünschte Textstelle, um sie vorzulesen.",
        decreaseValue: "− Wert verringern",
        increaseValue: "+ Wert erhöhen",
        widgetPosition: "Widget-Position",
        positionBottomLeft: "Unten links",
        positionBottomRight: "Unten rechts",
        positionTopLeft: "Oben links",
        positionTopRight: "Oben rechts",
        closePanelOnOutsideClick: "Panel bei Klick außerhalb schließen",
        visualImpairmentDescription: "Vergrößert Text und Abstände, erhöht den Kontrast, hebt Links und Überschriften hervor und verbessert Fokus und Zielabstände.",
        dyslexiaDescription: "Nutzt OpenDyslexic, größere und weiter gesetzte Texte, Linksbündigkeit und ein cremefarbenes Farbschema.",
        adhdModeDescription: "Aktiviert den Fokusmodus, reduziert Ablenkungen, zeigt den Lesefortschritt und beruhigt Benachrichtigungen.",
        cognitiveDescription: "Nutzt Atkinson Hyperlegible, größere und weiter gesetzte linkbündige Texte, begrenzt Zeilen und reduziert Ablenkungen.",
        motorSkillsDescription: "Verstärkt Fokusanzeige, vergrößert und trennt Ziele, schützt vor Doppelklicks und lässt das Panel geöffnet.",
        reduceMotionProfileDescription: "Reduziert Ablenkungen und Farbsättigung, blendet Ablenkungen aus und beruhigt Benachrichtigungen."
      };
    }
  });

  // src/i18n/en-US.json
  var en_US_default;
  var init_en_US = __esm({
    "src/i18n/en-US.json"() {
      en_US_default = {
        openSettings: "Open accessibility settings",
        closeSettings: "Close accessibility settings",
        settingsDialog: "Accessibility settings",
        widgetTitle: "Accessibility widget",
        settings: "Settings",
        closePanel: "Close panel",
        close: "Close",
        settingsCategories: "Settings categories",
        panelViewMode: "Settings view",
        simpleView: "Simple view",
        allSettings: "All settings",
        profiles: "Profiles",
        display: "Display",
        readingAids: "Reading aids",
        presets: "Presets",
        language: "Language",
        widgetAppearance: "Widget appearance",
        cognitiveSettings: "Cognitive settings",
        automatic: "Automatic",
        german: "German",
        english: "English",
        visualImpairment: "Visual comfort / older adults",
        enableVisualProfile: "Enable visual comfort profile",
        dyslexia: "Reading support / dyslexia",
        enableDyslexiaProfile: "Enable reading support / dyslexia profile",
        adhdMode: "ADHD · focus & orientation",
        enableAdhdMode: "Enable focus & orientation profile",
        motorSkills: "Motor skills",
        enableMotorProfile: "Enable motor skills profile",
        largeTargets: "Larger controls",
        enableLargeTargets: "Make page controls larger",
        largeCursor: "Large cursor",
        enableLargeCursor: "Use a larger cursor on the page",
        strongFocusRing: "Strong focus ring",
        enableStrongFocusRing: "Show a prominent focus ring",
        targetSpacing: "Space between targets",
        enableTargetSpacing: "Add space around interactive targets",
        doubleClickProtection: "Double-click protection",
        enableDoubleClickProtection: "Prevent rapid repeated clicks on page controls",
        dwellClick: "Dwell click",
        enableDwellClick: "Activate a page control by hovering over it",
        dwellTime: "Dwell time",
        keyboardNavigation: "Improve keyboard access",
        enableKeyboardNavigation: "Enable keyboard support for marked page controls",
        keyboardNavigationDescription: "Adds keyboard support to recognized custom links and buttons (Tab, Enter/Space). Some site controls may remain inaccessible.",
        cognitive: "Cognitive",
        enableCognitiveProfile: "Enable cognitive profile",
        reduceMotionProfile: "Motion & sensory reduction",
        profileEnabled: "Profile activated: {profile}",
        profileDisabled: "Profile deactivated: {profile}",
        contrast: "Contrast",
        normal: "Normal",
        dark: "Dark",
        light: "Light",
        highContrast: "High contrast",
        textSize: "Text size",
        decreaseTextSize: "− Decrease text size",
        increaseTextSize: "+ Increase text size",
        resetTextSize: "↺ Reset text size",
        reset: "Reset",
        lineHeight: "Line height",
        decreaseLineHeight: "− Decrease line height",
        increaseLineHeight: "+ Increase line height",
        resetLineHeight: "↺ Reset line height",
        letterSpacing: "Letter spacing",
        decreaseLetterSpacing: "− Decrease letter spacing",
        increaseLetterSpacing: "+ Increase letter spacing",
        resetLetterSpacing: "↺ Reset letter spacing",
        textAlign: "Text alignment",
        default: "Default",
        left: "Left",
        centered: "Centered",
        generalReadingAids: "General reading aids",
        readingProgress: "Reading progress",
        showReadingProgress: "Show reading progress",
        showReadingTime: "Show reading time",
        showEstimatedReadingTime: "Show estimated reading time",
        estimatedReadingTime: "Estimated reading time",
        calculating: "Calculating",
        readingRuler: "Reading ruler",
        enableReadingRuler: "Enable reading ruler",
        rulerMovement: "Reading ruler movement",
        snapToLines: "Snap to lines",
        followPointer: "Follow pointer",
        highlightLinks: "Highlight links",
        highlightLinksDescription: "Highlights links with color and stronger text.",
        markHeadings: "Mark headings",
        highlightHeadings: "Highlight headings",
        grayscale: "Grayscale",
        enableGrayscale: "Enable grayscale",
        readingMagnifier: "Reading magnifier",
        enableReadingMagnifier: "Enable reading magnifier",
        readAloud: "Read aloud",
        readAloudSelection: "Read selected text aloud",
        pauseReading: "Pause reading",
        pause: "Pause",
        stopReading: "Stop reading",
        stop: "Stop",
        speechRate: "Speech rate",
        speechVoice: "Reading voice",
        speechVoiceAutomatic: "Automatic (best available voice)",
        speechLocalVoiceUnavailable: "No matching offline voice is available. Install a local voice in your browser or operating system.",
        fontSize: "Font size",
        fontSizeVisual: "Font size for visual impairment",
        lineHeightVisual: "Line height for visual impairment",
        letterSpacingVisual: "Letter spacing for visual impairment",
        readingFont: "Reading font",
        readingFontCognitive: "Reading font for cognitive support",
        lineHeightCognitive: "Line height for cognitive support",
        letterSpacingCognitive: "Letter spacing for cognitive support",
        wordSpacingCognitive: "Word spacing for cognitive support",
        fontSizeCognitive: "Font size for cognitive support",
        limitTextWidthCognitive: "Limit text width for cognitive support",
        stopAnimationsCognitive: "Reduce animations and pause autoplaying videos for cognitive support",
        textAlignCognitive: "Text alignment for cognitive support",
        readingFontVisual: "Reading font for visual impairment",
        dyslexiaFont: "Dyslexia reading font",
        system: "System",
        wordSpacing: "Word spacing",
        limitLongLines: "Limit long text lines",
        backgroundColor: "Background color",
        cream: "Cream",
        lightBlue: "Light blue",
        dyslexiaSettings: "Dyslexia settings",
        orientation: "Orientation",
        focusTools: "Focus and orientation",
        visualReadingAids: "Visual reading aids",
        focusMask: "Focus mask",
        enableFocusMask: "Enable focus mask",
        maskHeight: "Focus mask height",
        distractions: "Distractions",
        stopAnimations: "Reduce animations and pause autoplaying videos",
        hideBanners: "Hide banners and sidebars",
        reading: "Reading",
        bionicReading: "Bionic Reading",
        enableBionicReading: "Enable Bionic Reading",
        limitWidth60: "Limit text width to 60 characters",
        limitTextWidth: "Limit text width",
        highlightCurrentParagraph: "Highlight current paragraph",
        highlightSentenceWhileReading: "Highlight sentence while reading",
        highlightSentence: "Highlight sentence",
        readingTimeAndTimer: "Reading time and focus timer",
        enableFocusTimer: "Enable focus timer",
        focusMinutes: "Focus (min:sec)",
        breakMinutes: "Break (min:sec)",
        focusDuration: "Focus duration in minutes",
        breakDuration: "Break duration in minutes",
        focusSeconds: "Focus (sec)",
        breakSeconds: "Break (sec)",
        focusSecondsDuration: "Focus duration in seconds",
        breakSecondsDuration: "Break duration in seconds",
        timerDurationRequired: "Set a timer duration of at least one second.",
        start: "Start",
        closeNotice: "Close notice",
        timerTone: "Play a gentle sound when timer ends",
        enableTimerTone: "Enable timer sound",
        summaryStructure: "Summary and structure",
        showOutline: "Show table of contents",
        collapsibleParagraphs: "Make long paragraphs collapsible",
        calmAppearance: "Calm appearance",
        colorScheme: "Color scheme",
        muted: "Muted",
        sepia: "Sepia",
        reduceSaturation: "Reduce color saturation",
        calmNotices: "Use calmer timer notices",
        enableCalmNotices: "Enable calmer timer notices",
        resetEverything: "Reset everything",
        magnifierTitle: "Section beneath pointer · 2×",
        readingProgressLabel: "Reading progress 0%",
        readingProgressPercentLabel: "Reading progress {percent}%",
        readingProgressPercentAria: "{percent} percent",
        saved: "Saved",
        saveFailed: "Unable to save",
        speechUnsupported: "Reading aloud is not supported by this browser.",
        speechResumed: "Reading resumed.",
        noReadableText: "Select text to read aloud.",
        speechFinished: "Reading finished.",
        speechStartFailed: "Reading could not be started.",
        speechRunning: "Reading is in progress.",
        speechPaused: "Reading paused.",
        speechStopped: "Reading stopped.",
        focusFinished: "Focus time finished. Time for a break.",
        breakFinished: "Break finished. You can continue working.",
        focus: "Focus",
        break: "Break",
        showMore: "Show more",
        showLess: "Show less",
        fontAtkinson: "Atkinson Hyperlegible",
        fontLexend: "Lexend",
        fontOpenDyslexic: "OpenDyslexic",
        visualHighlightLinks: "Highlight links for visual impairment",
        visualHighlightHeadings: "Highlight headings for visual impairment",
        visualLimitLines: "Limit long text lines for visual impairment",
        visualGrayscale: "Enable grayscale for visual impairment",
        readingTimeApprox: "approx. {minutes} min",
        searchSettings: "Search settings",
        noSettingsFound: "No matching settings found",
        speechStartHint: "Select the text you want read aloud, then press Read aloud.",
        decreaseValue: "− Decrease value",
        increaseValue: "+ Increase value",
        widgetPosition: "Widget position",
        positionBottomLeft: "Bottom left",
        positionBottomRight: "Bottom right",
        positionTopLeft: "Top left",
        positionTopRight: "Top right",
        closePanelOnOutsideClick: "Close panel when clicking outside",
        visualImpairmentDescription: "Increases text size and spacing, raises contrast, highlights links and headings, and improves focus and target spacing.",
        dyslexiaDescription: "Uses OpenDyslexic with larger, more spaced text, left alignment, and a cream color theme.",
        adhdModeDescription: "Enables focus mode, reduces distractions, shows reading progress, and uses calmer notifications.",
        cognitiveDescription: "Uses Atkinson Hyperlegible with larger, spaced, left-aligned text, limits line width, and reduces distractions.",
        motorSkillsDescription: "Strengthens focus indication, spaces and enlarges targets, prevents double clicks, and keeps the panel open outside clicks.",
        reduceMotionProfileDescription: "Reduces distractions and saturation, hides distractions, and uses calmer notifications."
      };
    }
  });

  // src/i18n/es-ES.json
  var es_ES_default;
  var init_es_ES = __esm({
    "src/i18n/es-ES.json"() {
      es_ES_default = {
        openSettings: "Abrir ajustes de accesibilidad",
        closeSettings: "Cerrar ajustes de accesibilidad",
        settingsDialog: "Ajustes de accesibilidad",
        widgetTitle: "Widget de accesibilidad",
        settings: "Ajustes",
        closePanel: "Cerrar panel",
        close: "Cerrar",
        settingsCategories: "Categorías de ajustes",
        panelViewMode: "Vista de ajustes",
        simpleView: "Vista sencilla",
        allSettings: "Todos los ajustes",
        profiles: "Perfiles",
        display: "Visualización",
        readingAids: "Ayudas de lectura",
        presets: "Preajustes",
        language: "Idioma",
        widgetAppearance: "Apariencia del widget",
        cognitiveSettings: "Ajustes cognitivos",
        automatic: "Automático",
        german: "Alemán",
        english: "Inglés",
        visualImpairment: "Discapacidad visual",
        enableVisualProfile: "Activar perfil de discapacidad visual",
        dyslexia: "Dislexia",
        enableDyslexiaProfile: "Activar perfil de dislexia",
        adhdMode: "Modo TDAH",
        enableAdhdMode: "Activar modo TDAH",
        motorSkills: "Habilidades motoras",
        enableMotorProfile: "Activar perfil de habilidades motoras",
        largeTargets: "Controles más grandes",
        enableLargeTargets: "Ampliar los controles de la página",
        largeCursor: "Cursor grande",
        enableLargeCursor: "Usar un cursor más grande en la página",
        strongFocusRing: "Indicador de foco destacado",
        enableStrongFocusRing: "Mostrar un indicador de foco destacado",
        targetSpacing: "Espacio entre objetivos",
        enableTargetSpacing: "Añadir espacio alrededor de los objetivos interactivos",
        doubleClickProtection: "Protección contra dobles clics",
        enableDoubleClickProtection: "Evitar clics repetidos rápidos en los controles de la página",
        dwellClick: "Clic por permanencia",
        enableDwellClick: "Activar un control de la página al mantener el cursor encima",
        dwellTime: "Tiempo de permanencia",
        keyboardNavigation: "Mejorar el acceso con teclado",
        enableKeyboardNavigation: "Activar el teclado para controles identificados de la página",
        keyboardNavigationDescription: "Añade soporte de teclado a enlaces y botones personalizados reconocidos (Tabulador, Intro/Espacio). Algunos controles del sitio podrían seguir sin ser accesibles.",
        cognitive: "Cognitivo",
        enableCognitiveProfile: "Activar perfil cognitivo",
        reduceMotionProfile: "Reducir movimiento",
        profileEnabled: "Perfil activado: {profile}",
        profileDisabled: "Perfil desactivado: {profile}",
        contrast: "Contraste",
        normal: "Normal",
        dark: "Oscuro",
        light: "Claro",
        highContrast: "Alto contraste",
        textSize: "Tamaño del texto",
        decreaseTextSize: "− Reducir tamaño del texto",
        increaseTextSize: "+ Aumentar tamaño del texto",
        resetTextSize: "↺ Restablecer tamaño del texto",
        reset: "Restablecer",
        lineHeight: "Altura de línea",
        decreaseLineHeight: "− Reducir altura de línea",
        increaseLineHeight: "+ Aumentar altura de línea",
        resetLineHeight: "↺ Restablecer altura de línea",
        letterSpacing: "Espaciado entre letras",
        decreaseLetterSpacing: "− Reducir espaciado entre letras",
        increaseLetterSpacing: "+ Aumentar espaciado entre letras",
        resetLetterSpacing: "↺ Restablecer espaciado entre letras",
        textAlign: "Alineación del texto",
        default: "Predeterminado",
        left: "Izquierda",
        centered: "Centrado",
        generalReadingAids: "Ayudas generales de lectura",
        readingProgress: "Progreso de lectura",
        showReadingProgress: "Mostrar progreso de lectura",
        showReadingTime: "Mostrar tiempo de lectura",
        showEstimatedReadingTime: "Mostrar tiempo de lectura estimado",
        estimatedReadingTime: "Tiempo de lectura estimado",
        calculating: "Calculando",
        readingRuler: "Regla de lectura",
        enableReadingRuler: "Activar regla de lectura",
        rulerMovement: "Movimiento de la regla de lectura",
        snapToLines: "Ajustar a las líneas",
        followPointer: "Seguir el puntero",
        highlightLinks: "Resaltar enlaces",
        highlightLinksDescription: "Resalta los enlaces con color y texto más fuerte.",
        markHeadings: "Marcar encabezados",
        highlightHeadings: "Resaltar encabezados",
        grayscale: "Escala de grises",
        enableGrayscale: "Activar escala de grises",
        readingMagnifier: "Lupa de lectura",
        enableReadingMagnifier: "Activar lupa de lectura",
        readAloud: "Leer en voz alta",
        readAloudSelection: "Leer en voz alta el texto seleccionado",
        pauseReading: "Pausar lectura",
        pause: "Pausar",
        stopReading: "Detener lectura",
        stop: "Detener",
        speechRate: "Velocidad de lectura",
        speechVoice: "Voz de lectura",
        speechVoiceAutomatic: "Automática (mejor voz disponible)",
        speechLocalVoiceUnavailable: "No hay una voz sin conexión adecuada. Instala una voz local en el navegador o el sistema operativo.",
        fontSize: "Tamaño de fuente",
        fontSizeVisual: "Tamaño de fuente para discapacidad visual",
        lineHeightVisual: "Altura de línea para discapacidad visual",
        letterSpacingVisual: "Espaciado entre letras para discapacidad visual",
        readingFont: "Tipo de letra de lectura",
        readingFontCognitive: "Tipo de letra para apoyo cognitivo",
        lineHeightCognitive: "Altura de línea para apoyo cognitivo",
        letterSpacingCognitive: "Espaciado entre letras para apoyo cognitivo",
        wordSpacingCognitive: "Espaciado entre palabras para apoyo cognitivo",
        fontSizeCognitive: "Tamaño de fuente para apoyo cognitivo",
        limitTextWidthCognitive: "Limitar el ancho del texto para apoyo cognitivo",
        stopAnimationsCognitive: "Reducir animaciones y pausar vídeos con reproducción automática para apoyo cognitivo",
        textAlignCognitive: "Alineación del texto para apoyo cognitivo",
        readingFontVisual: "Tipo de letra para discapacidad visual",
        dyslexiaFont: "Tipo de letra para dislexia",
        system: "Sistema",
        wordSpacing: "Espaciado entre palabras",
        limitLongLines: "Limitar líneas largas de texto",
        backgroundColor: "Color de fondo",
        cream: "Crema",
        lightBlue: "Azul claro",
        dyslexiaSettings: "Ajustes de dislexia",
        orientation: "Orientación",
        focusTools: "Herramientas de enfoque y orientación",
        visualReadingAids: "Ayudas visuales de lectura",
        focusMask: "Máscara de enfoque",
        enableFocusMask: "Activar máscara de enfoque",
        maskHeight: "Altura de la máscara de enfoque",
        distractions: "Distracciones",
        stopAnimations: "Reducir animaciones y pausar vídeos con reproducción automática",
        hideBanners: "Ocultar banners y barras laterales",
        reading: "Lectura",
        bionicReading: "Lectura biónica",
        enableBionicReading: "Activar lectura biónica",
        limitWidth60: "Limitar el texto a 60 caracteres",
        limitTextWidth: "Limitar ancho del texto",
        highlightCurrentParagraph: "Resaltar el párrafo actual",
        highlightSentenceWhileReading: "Resaltar la frase durante la lectura",
        highlightSentence: "Resaltar frase",
        readingTimeAndTimer: "Tiempo de lectura y temporizador",
        enableFocusTimer: "Activar temporizador de concentración",
        focusMinutes: "Concentración (min:seg)",
        breakMinutes: "Descanso (min:seg)",
        focusDuration: "Duración de concentración en minutos",
        breakDuration: "Duración del descanso en minutos",
        focusSeconds: "Concentración (seg)",
        breakSeconds: "Descanso (seg)",
        focusSecondsDuration: "Duración de concentración en segundos",
        breakSecondsDuration: "Duración del descanso en segundos",
        timerDurationRequired: "Configura una duración del temporizador de al menos un segundo.",
        start: "Iniciar",
        closeNotice: "Cerrar aviso",
        timerTone: "Reproducir un sonido suave al finalizar",
        enableTimerTone: "Activar sonido del temporizador",
        summaryStructure: "Resumen y estructura",
        showOutline: "Mostrar índice",
        collapsibleParagraphs: "Permitir plegar párrafos largos",
        calmAppearance: "Apariencia tranquila",
        colorScheme: "Esquema de colores",
        muted: "Apagado",
        sepia: "Sepia",
        reduceSaturation: "Reducir saturación de color",
        calmNotices: "Mostrar avisos del temporizador de forma más discreta",
        enableCalmNotices: "Activar avisos más discretos del temporizador",
        resetEverything: "Restablecer todo",
        magnifierTitle: "Sección bajo el puntero · 2×",
        readingProgressLabel: "Progreso de lectura 0%",
        readingProgressPercentLabel: "Progreso de lectura {percent}%",
        readingProgressPercentAria: "{percent} por ciento",
        saved: "Guardado",
        saveFailed: "No se pudo guardar",
        speechUnsupported: "Este navegador no admite la lectura en voz alta.",
        speechResumed: "Lectura reanudada.",
        noReadableText: "Selecciona el texto que quieres escuchar.",
        speechFinished: "Lectura finalizada.",
        speechStartFailed: "No se pudo iniciar la lectura.",
        speechRunning: "La lectura está en curso.",
        speechPaused: "Lectura pausada.",
        speechStopped: "Lectura detenida.",
        focusFinished: "Finalizó el tiempo de concentración. Es hora de descansar.",
        breakFinished: "Finalizó el descanso. Puedes continuar.",
        focus: "Concentración",
        break: "Descanso",
        showMore: "Mostrar más",
        showLess: "Mostrar menos",
        fontAtkinson: "Atkinson Hyperlegible",
        fontLexend: "Lexend",
        fontOpenDyslexic: "OpenDyslexic",
        visualHighlightLinks: "Resaltar enlaces por discapacidad visual",
        visualHighlightHeadings: "Resaltar encabezados por discapacidad visual",
        visualLimitLines: "Limitar líneas largas por discapacidad visual",
        visualGrayscale: "Activar escala de grises por discapacidad visual",
        readingTimeApprox: "aprox. {minutes} min",
        searchSettings: "Buscar ajustes",
        noSettingsFound: "No se encontraron ajustes",
        speechStartHint: "Selecciona el texto que quieres escuchar y pulsa «Leer en voz alta».",
        decreaseValue: "− Disminuir valor",
        increaseValue: "+ Aumentar valor",
        widgetPosition: "Posición del widget",
        positionBottomLeft: "Abajo a la izquierda",
        positionBottomRight: "Abajo a la derecha",
        positionTopLeft: "Arriba a la izquierda",
        positionTopRight: "Arriba a la derecha",
        closePanelOnOutsideClick: "Cerrar el panel al hacer clic fuera",
        visualImpairmentDescription: "Aumenta el tamaño y el espaciado del texto, el contraste y resalta enlaces y títulos; mejora el foco y los objetivos.",
        dyslexiaDescription: "Usa OpenDyslexic, texto más grande y espaciado, alineación izquierda y un tema de color crema.",
        adhdModeDescription: "Activa el modo de enfoque, reduce distracciones, muestra el progreso de lectura y suaviza avisos.",
        cognitiveDescription: "Usa Atkinson Hyperlegible, texto más grande y espaciado, limita líneas y reduce distracciones.",
        motorSkillsDescription: "Refuerza el foco, amplía y separa objetivos, evita dobles clics y mantiene abierto el panel.",
        reduceMotionProfileDescription: "Reduce distracciones y saturación, oculta elementos distractores y suaviza avisos."
      };
    }
  });

  // src/i18n/fr-FR.json
  var fr_FR_default;
  var init_fr_FR = __esm({
    "src/i18n/fr-FR.json"() {
      fr_FR_default = {
        openSettings: "Ouvrir les paramètres d'accessibilité",
        closeSettings: "Fermer les paramètres d'accessibilité",
        settingsDialog: "Paramètres d'accessibilité",
        widgetTitle: "Widget d'accessibilité",
        settings: "Paramètres",
        closePanel: "Fermer le panneau",
        close: "Fermer",
        settingsCategories: "Catégories de paramètres",
        panelViewMode: "Affichage des paramètres",
        simpleView: "Vue simplifiée",
        allSettings: "Tous les paramètres",
        profiles: "Profils",
        display: "Affichage",
        readingAids: "Aides à la lecture",
        presets: "Préréglages",
        language: "Langue",
        widgetAppearance: "Apparence du widget",
        cognitiveSettings: "Paramètres cognitifs",
        automatic: "Automatique",
        german: "Allemand",
        english: "Anglais",
        visualImpairment: "Déficience visuelle",
        enableVisualProfile: "Activer le profil de déficience visuelle",
        dyslexia: "Dyslexie",
        enableDyslexiaProfile: "Activer le profil dyslexie",
        adhdMode: "Mode TDAH",
        enableAdhdMode: "Activer le mode TDAH",
        motorSkills: "Habiletés motrices",
        enableMotorProfile: "Activer le profil moteur",
        largeTargets: "Commandes plus grandes",
        enableLargeTargets: "Agrandir les commandes de la page",
        largeCursor: "Grand curseur",
        enableLargeCursor: "Utiliser un curseur plus grand sur la page",
        strongFocusRing: "Contour de focus renforcé",
        enableStrongFocusRing: "Afficher un contour de focus bien visible",
        targetSpacing: "Espacement des éléments",
        enableTargetSpacing: "Ajouter de l’espace autour des éléments interactifs",
        doubleClickProtection: "Protection contre les doubles clics",
        enableDoubleClickProtection: "Éviter les clics répétés rapides sur les commandes",
        dwellClick: "Clic par survol",
        enableDwellClick: "Activer une commande en maintenant le curseur dessus",
        dwellTime: "Durée de survol",
        keyboardNavigation: "Améliorer l’accès au clavier",
        enableKeyboardNavigation: "Activer le clavier pour les commandes identifiées de la page",
        keyboardNavigationDescription: "Ajoute la navigation au clavier aux liens et boutons personnalisés détectés (Tabulation, Entrée/Espace). Certains contrôles du site peuvent rester inaccessibles.",
        cognitive: "Cognitif",
        enableCognitiveProfile: "Activer le profil cognitif",
        reduceMotionProfile: "Réduire les mouvements",
        profileEnabled: "Profil activé : {profile}",
        profileDisabled: "Profil désactivé : {profile}",
        contrast: "Contraste",
        normal: "Normal",
        dark: "Sombre",
        light: "Clair",
        highContrast: "Contraste élevé",
        textSize: "Taille du texte",
        decreaseTextSize: "− Diminuer la taille du texte",
        increaseTextSize: "+ Augmenter la taille du texte",
        resetTextSize: "↺ Réinitialiser la taille du texte",
        reset: "Réinitialiser",
        lineHeight: "Interligne",
        decreaseLineHeight: "− Diminuer l'interligne",
        increaseLineHeight: "+ Augmenter l'interligne",
        resetLineHeight: "↺ Réinitialiser l'interligne",
        letterSpacing: "Espacement des lettres",
        decreaseLetterSpacing: "− Diminuer l'espacement des lettres",
        increaseLetterSpacing: "+ Augmenter l'espacement des lettres",
        resetLetterSpacing: "↺ Réinitialiser l'espacement des lettres",
        textAlign: "Alignement du texte",
        default: "Par défaut",
        left: "Gauche",
        centered: "Centré",
        generalReadingAids: "Aides générales à la lecture",
        readingProgress: "Progression de lecture",
        showReadingProgress: "Afficher la progression de lecture",
        showReadingTime: "Afficher le temps de lecture",
        showEstimatedReadingTime: "Afficher le temps de lecture estimé",
        estimatedReadingTime: "Temps de lecture estimé",
        calculating: "Calcul en cours",
        readingRuler: "Règle de lecture",
        enableReadingRuler: "Activer la règle de lecture",
        rulerMovement: "Déplacement de la règle de lecture",
        snapToLines: "S'aligner sur les lignes",
        followPointer: "Suivre le pointeur",
        highlightLinks: "Surligner les liens",
        highlightLinksDescription: "Surligne les liens avec une couleur et un texte plus marqué.",
        markHeadings: "Marquer les titres",
        highlightHeadings: "Surligner les titres",
        grayscale: "Niveaux de gris",
        enableGrayscale: "Activer les niveaux de gris",
        readingMagnifier: "Loupe de lecture",
        enableReadingMagnifier: "Activer la loupe de lecture",
        readAloud: "Lire à voix haute",
        readAloudSelection: "Lire le texte sélectionné à voix haute",
        pauseReading: "Mettre la lecture en pause",
        pause: "Pause",
        stopReading: "Arrêter la lecture",
        stop: "Arrêter",
        speechRate: "Vitesse de lecture",
        speechVoice: "Voix de lecture",
        speechVoiceAutomatic: "Automatique (meilleure voix disponible)",
        speechLocalVoiceUnavailable: "Aucune voix hors ligne adaptée. Installez une voix locale dans le navigateur ou le système d’exploitation.",
        fontSize: "Taille de police",
        fontSizeVisual: "Taille de police pour déficience visuelle",
        lineHeightVisual: "Interligne pour déficience visuelle",
        letterSpacingVisual: "Espacement des lettres pour déficience visuelle",
        readingFont: "Police de lecture",
        readingFontCognitive: "Police de lecture pour l'aide cognitive",
        lineHeightCognitive: "Interligne pour l'aide cognitive",
        letterSpacingCognitive: "Espacement des lettres pour l'aide cognitive",
        wordSpacingCognitive: "Espacement des mots pour l'aide cognitive",
        fontSizeCognitive: "Taille de police pour l'aide cognitive",
        limitTextWidthCognitive: "Limiter la largeur du texte pour l'aide cognitive",
        stopAnimationsCognitive: "Réduire les animations et mettre en pause les vidéos en lecture automatique pour l'aide cognitive",
        textAlignCognitive: "Alignement du texte pour l'aide cognitive",
        readingFontVisual: "Police de lecture pour déficience visuelle",
        dyslexiaFont: "Police de lecture pour dyslexie",
        system: "Système",
        wordSpacing: "Espacement des mots",
        limitLongLines: "Limiter les longues lignes de texte",
        backgroundColor: "Couleur d'arrière-plan",
        cream: "Crème",
        lightBlue: "Bleu clair",
        dyslexiaSettings: "Paramètres de dyslexie",
        orientation: "Orientation",
        focusTools: "Concentration et orientation",
        visualReadingAids: "Aides visuelles à la lecture",
        focusMask: "Masque de concentration",
        enableFocusMask: "Activer le masque de concentration",
        maskHeight: "Hauteur du masque de concentration",
        distractions: "Distractions",
        stopAnimations: "Réduire les animations et mettre en pause les vidéos en lecture automatique",
        hideBanners: "Masquer les bannières et barres latérales",
        reading: "Lecture",
        bionicReading: "Lecture bionique",
        enableBionicReading: "Activer la lecture bionique",
        limitWidth60: "Limiter le texte à 60 caractères",
        limitTextWidth: "Limiter la largeur du texte",
        highlightCurrentParagraph: "Surligner le paragraphe actuel",
        highlightSentenceWhileReading: "Surligner la phrase pendant la lecture",
        highlightSentence: "Surligner la phrase",
        readingTimeAndTimer: "Temps de lecture et minuteur",
        enableFocusTimer: "Activer le minuteur de concentration",
        focusMinutes: "Concentration (min:sec)",
        breakMinutes: "Pause (min:sec)",
        focusDuration: "Durée de concentration en minutes",
        breakDuration: "Durée de la pause en minutes",
        focusSeconds: "Concentration (sec)",
        breakSeconds: "Pause (sec)",
        focusSecondsDuration: "Durée de concentration en secondes",
        breakSecondsDuration: "Durée de la pause en secondes",
        timerDurationRequired: "Réglez une durée de minuteur d'au moins une seconde.",
        start: "Démarrer",
        closeNotice: "Fermer l'avis",
        timerTone: "Émettre un son doux à la fin du minuteur",
        enableTimerTone: "Activer le son du minuteur",
        summaryStructure: "Résumé et structure",
        showOutline: "Afficher le sommaire",
        collapsibleParagraphs: "Rendre les longs paragraphes repliables",
        calmAppearance: "Apparence calme",
        colorScheme: "Palette de couleurs",
        muted: "Atténué",
        sepia: "Sépia",
        reduceSaturation: "Réduire la saturation des couleurs",
        calmNotices: "Présenter les alertes du minuteur de façon plus discrète",
        enableCalmNotices: "Activer les alertes plus discrètes du minuteur",
        resetEverything: "Tout réinitialiser",
        magnifierTitle: "Section sous le pointeur · 2×",
        readingProgressLabel: "Progression de lecture 0%",
        readingProgressPercentLabel: "Progression de lecture {percent}%",
        readingProgressPercentAria: "{percent} pour cent",
        saved: "Enregistré",
        saveFailed: "Impossible d'enregistrer",
        speechUnsupported: "La lecture à voix haute n'est pas prise en charge par ce navigateur.",
        speechResumed: "Lecture reprise.",
        noReadableText: "Sélectionnez le texte à lire à voix haute.",
        speechFinished: "Lecture terminée.",
        speechStartFailed: "La lecture n'a pas pu démarrer.",
        speechRunning: "Lecture en cours.",
        speechPaused: "Lecture mise en pause.",
        speechStopped: "Lecture arrêtée.",
        focusFinished: "Temps de concentration terminé. Place à une pause.",
        breakFinished: "Pause terminée. Vous pouvez continuer.",
        focus: "Concentration",
        break: "Pause",
        showMore: "Afficher plus",
        showLess: "Afficher moins",
        fontAtkinson: "Atkinson Hyperlegible",
        fontLexend: "Lexend",
        fontOpenDyslexic: "OpenDyslexic",
        visualHighlightLinks: "Surligner les liens pour déficience visuelle",
        visualHighlightHeadings: "Surligner les titres pour déficience visuelle",
        visualLimitLines: "Limiter les longues lignes pour déficience visuelle",
        visualGrayscale: "Activer les niveaux de gris pour déficience visuelle",
        readingTimeApprox: "env. {minutes} min",
        searchSettings: "Rechercher dans les paramètres",
        noSettingsFound: "Aucun paramètre correspondant",
        speechStartHint: "Sélectionnez le texte à lire, puis appuyez sur « Lire à voix haute ».",
        decreaseValue: "− Diminuer la valeur",
        increaseValue: "+ Augmenter la valeur",
        widgetPosition: "Position du widget",
        positionBottomLeft: "En bas à gauche",
        positionBottomRight: "En bas à droite",
        positionTopLeft: "En haut à gauche",
        positionTopRight: "En haut à droite",
        closePanelOnOutsideClick: "Fermer le panneau lors d’un clic extérieur",
        visualImpairmentDescription: "Agrandit le texte et les espacements, renforce le contraste, souligne liens et titres, et améliore le focus.",
        dyslexiaDescription: "Utilise OpenDyslexic, un texte plus grand et espacé, aligné à gauche, avec un thème crème.",
        adhdModeDescription: "Active le mode focus, réduit les distractions, affiche la progression de lecture et apaise les notifications.",
        cognitiveDescription: "Utilise Atkinson Hyperlegible, agrandit et espace le texte, limite les lignes et réduit les distractions.",
        motorSkillsDescription: "Renforce le focus, agrandit et espace les cibles, évite les doubles clics et garde le panneau ouvert.",
        reduceMotionProfileDescription: "Réduit distractions et saturation, masque les éléments distrayants et apaise les notifications."
      };
    }
  });

  // src/i18n/nl-NL.json
  var nl_NL_default;
  var init_nl_NL = __esm({
    "src/i18n/nl-NL.json"() {
      nl_NL_default = {
        openSettings: "Toegankelijkheidsinstellingen openen",
        closeSettings: "Toegankelijkheidsinstellingen sluiten",
        settingsDialog: "Toegankelijkheidsinstellingen",
        widgetTitle: "Toegankelijkheidswidget",
        settings: "Instellingen",
        closePanel: "Paneel sluiten",
        close: "Sluiten",
        settingsCategories: "Instellingcategorieën",
        panelViewMode: "Instellingenweergave",
        simpleView: "Eenvoudige weergave",
        allSettings: "Alle instellingen",
        profiles: "Profielen",
        display: "Weergave",
        readingAids: "Leeshulpmiddelen",
        presets: "Voorinstellingen",
        language: "Taal",
        widgetAppearance: "Uiterlijk van widget",
        cognitiveSettings: "Cognitieve instellingen",
        automatic: "Automatisch",
        german: "Duits",
        english: "Engels",
        visualImpairment: "Visueel comfort / senioren",
        enableVisualProfile: "Profiel voor visueel comfort inschakelen",
        dyslexia: "Leeshulp / dyslexie",
        enableDyslexiaProfile: "Profiel voor leeshulp / dyslexie inschakelen",
        adhdMode: "ADHD · focus en oriëntatie",
        enableAdhdMode: "Profiel focus en oriëntatie inschakelen",
        motorSkills: "Motoriek",
        enableMotorProfile: "Motorisch profiel inschakelen",
        largeTargets: "Grotere bedieningselementen",
        enableLargeTargets: "Bedieningselementen op de pagina vergroten",
        largeCursor: "Grote cursor",
        enableLargeCursor: "Een grotere cursor op de pagina gebruiken",
        strongFocusRing: "Duidelijke focusrand",
        enableStrongFocusRing: "Een opvallende focusrand tonen",
        targetSpacing: "Ruimte tussen doelen",
        enableTargetSpacing: "Ruimte toevoegen rond interactieve elementen",
        doubleClickProtection: "Bescherming tegen dubbelklikken",
        enableDoubleClickProtection: "Snel herhaald klikken op bedieningselementen voorkomen",
        dwellClick: "Klikken door stilhouden",
        enableDwellClick: "Een bedieningselement activeren door de cursor erboven stil te houden",
        dwellTime: "Stilhoudduur",
        keyboardNavigation: "Toetsenbordbediening verbeteren",
        enableKeyboardNavigation: "Toetsenbordbediening voor herkende elementen inschakelen",
        keyboardNavigationDescription: "Voegt toetsenbordbediening toe aan herkende aangepaste links en knoppen (Tab, Enter/Spatie). Sommige bedieningselementen blijven mogelijk ontoegankelijk.",
        cognitive: "Cognitief",
        enableCognitiveProfile: "Cognitief profiel inschakelen",
        reduceMotionProfile: "Beweging en prikkels verminderen",
        profileEnabled: "Profiel geactiveerd: {profile}",
        profileDisabled: "Profiel gedeactiveerd: {profile}",
        contrast: "Contrast",
        normal: "Normaal",
        dark: "Donker",
        light: "Licht",
        highContrast: "Hoog contrast",
        textSize: "Tekstgrootte",
        decreaseTextSize: "− Tekst kleiner maken",
        increaseTextSize: "+ Tekst groter maken",
        resetTextSize: "↺ Tekstgrootte resetten",
        reset: "Resetten",
        lineHeight: "Regelhoogte",
        decreaseLineHeight: "− Regelhoogte verkleinen",
        increaseLineHeight: "+ Regelhoogte vergroten",
        resetLineHeight: "↺ Regelhoogte resetten",
        letterSpacing: "Letterafstand",
        decreaseLetterSpacing: "− Letterafstand verkleinen",
        increaseLetterSpacing: "+ Letterafstand vergroten",
        resetLetterSpacing: "↺ Letterafstand resetten",
        textAlign: "Tekstuitlijning",
        default: "Standaard",
        left: "Links",
        centered: "Gecentreerd",
        generalReadingAids: "Algemene leeshulpmiddelen",
        readingProgress: "Leesvoortgang",
        showReadingProgress: "Leesvoortgang tonen",
        showReadingTime: "Leestijd tonen",
        showEstimatedReadingTime: "Geschatte leestijd tonen",
        estimatedReadingTime: "Geschatte leestijd",
        calculating: "Berekenen",
        readingRuler: "Leesliniaal",
        enableReadingRuler: "Leesliniaal inschakelen",
        rulerMovement: "Beweging leesliniaal",
        snapToLines: "Uitlijnen op regels",
        followPointer: "Volgen met aanwijzer",
        highlightLinks: "Links markeren",
        highlightLinksDescription: "Markeert links met kleur en vettere tekst.",
        markHeadings: "Koppen markeren",
        highlightHeadings: "Koppen accentueren",
        grayscale: "Grijstinten",
        enableGrayscale: "Grijstinten inschakelen",
        readingMagnifier: "Leesvergrootglas",
        enableReadingMagnifier: "Leesvergrootglas inschakelen",
        readAloud: "Voorlezen",
        readAloudSelection: "Geselecteerde tekst voorlezen",
        pauseReading: "Voorlezen pauzeren",
        pause: "Pauze",
        stopReading: "Voorlezen stoppen",
        stop: "Stoppen",
        speechRate: "Snelheid",
        speechVoice: "Voorleesstem",
        speechVoiceAutomatic: "Automatisch (beste beschikbare stem)",
        speechLocalVoiceUnavailable: "Geen passende offline stem beschikbaar. Installeer een lokale stem in de browser of het besturingssysteem.",
        fontSize: "Tekstgrootte",
        fontSizeVisual: "Tekstgrootte voor visuele beperking",
        lineHeightVisual: "Regelhoogte voor visuele beperking",
        letterSpacingVisual: "Letterafstand voor visuele beperking",
        readingFont: "Leesletter",
        readingFontCognitive: "Leesletter voor cognitieve ondersteuning",
        lineHeightCognitive: "Regelhoogte voor cognitieve ondersteuning",
        letterSpacingCognitive: "Letterafstand voor cognitieve ondersteuning",
        wordSpacingCognitive: "Woordafstand voor cognitieve ondersteuning",
        fontSizeCognitive: "Tekstgrootte voor cognitieve ondersteuning",
        limitTextWidthCognitive: "Tekstbreedte voor cognitieve ondersteuning beperken",
        stopAnimationsCognitive: "CSS-animaties stoppen en video's die automatisch afspelen pauzeren voor cognitieve ondersteuning; niet alle bewegende inhoud wordt herkend",
        textAlignCognitive: "Tekstuitlijning voor cognitieve ondersteuning",
        readingFontVisual: "Leesletter voor visuele beperking",
        dyslexiaFont: "Leesletter voor dyslexie",
        system: "Systeem",
        wordSpacing: "Woordafstand",
        limitLongLines: "Lange tekstregels beperken",
        backgroundColor: "Achtergrondkleur",
        cream: "Crème",
        lightBlue: "Lichtblauw",
        dyslexiaSettings: "Dyslexie-instellingen",
        orientation: "Oriëntatie",
        focusTools: "Focus en oriëntatie",
        visualReadingAids: "Visuele leeshulpmiddelen",
        focusMask: "Focusmasker",
        enableFocusMask: "Focusmasker inschakelen",
        maskHeight: "Hoogte van focusmasker",
        distractions: "Afleidingen",
        stopAnimations: "CSS-animaties stoppen en video's die automatisch afspelen pauzeren; niet alle bewegende inhoud wordt herkend",
        hideBanners: "Banners en zijbalken verbergen",
        reading: "Lezen",
        bionicReading: "Bionic Reading",
        enableBionicReading: "Bionic Reading inschakelen",
        limitWidth60: "Tekstbreedte tot 60 tekens beperken",
        limitTextWidth: "Tekstbreedte beperken",
        highlightCurrentParagraph: "Huidige alinea markeren",
        highlightSentenceWhileReading: "Zin tijdens het voorlezen markeren",
        highlightSentence: "Zin markeren",
        readingTimeAndTimer: "Leestijd en focustimer",
        enableFocusTimer: "Focustimer inschakelen",
        focusMinutes: "Focus (min:sec)",
        breakMinutes: "Pauze (min:sec)",
        focusDuration: "Focustijd in minuten",
        breakDuration: "Pauzeduur in minuten",
        focusSeconds: "Focus (sec)",
        breakSeconds: "Pauze (sec)",
        focusSecondsDuration: "Focustijd in seconden",
        breakSecondsDuration: "Pauzeduur in seconden",
        timerDurationRequired: "Stel een timerduur van minimaal één seconde in.",
        start: "Start",
        closeNotice: "Melding sluiten",
        timerTone: "Speel aan het einde een zacht geluid af",
        enableTimerTone: "Timergeluid inschakelen",
        summaryStructure: "Samenvatting en structuur",
        showOutline: "Inhoudsopgave tonen",
        collapsibleParagraphs: "Lange alinea's inklapbaar maken",
        calmAppearance: "Kalme weergave",
        colorScheme: "Kleurschema",
        muted: "Gedempt",
        sepia: "Sepia",
        reduceSaturation: "Kleurverzadiging verminderen",
        calmNotices: "Timer-meldingen rustiger weergeven",
        enableCalmNotices: "Rustigere timer-meldingen inschakelen",
        resetEverything: "Alles resetten",
        magnifierTitle: "Sectie onder aanwijzer · 2×",
        readingProgressLabel: "Leesvoortgang 0%",
        readingProgressPercentLabel: "Leesvoortgang {percent}%",
        readingProgressPercentAria: "{percent} procent",
        saved: "Opgeslagen",
        saveFailed: "Opslaan mislukt",
        speechUnsupported: "Voorlezen wordt niet ondersteund door deze browser.",
        speechResumed: "Voorlezen hervat.",
        noReadableText: "Selecteer tekst om voor te lezen.",
        speechFinished: "Voorlezen voltooid.",
        speechStartFailed: "Voorlezen kon niet worden gestart.",
        speechRunning: "Voorlezen wordt uitgevoerd.",
        speechPaused: "Voorlezen gepauzeerd.",
        speechStopped: "Voorlezen gestopt.",
        focusFinished: "Focustijd afgelopen. Tijd voor een pauze.",
        breakFinished: "Pauze afgelopen. Je kunt doorgaan.",
        focus: "Focus",
        break: "Pauze",
        showMore: "Meer tonen",
        showLess: "Minder tonen",
        fontAtkinson: "Atkinson Hyperlegible",
        fontLexend: "Lexend",
        fontOpenDyslexic: "OpenDyslexic",
        visualHighlightLinks: "Links voor visuele beperking markeren",
        visualHighlightHeadings: "Koppen voor visuele beperking markeren",
        visualLimitLines: "Lange regels voor visuele beperking beperken",
        visualGrayscale: "Grijstinten voor visuele beperking inschakelen",
        readingTimeApprox: "ca. {minutes} min",
        searchSettings: "Instellingen zoeken",
        noSettingsFound: "Geen overeenkomende instellingen gevonden",
        speechStartHint: "Selecteer de tekst die je wilt horen en druk op ‘Voorlezen’.",
        decreaseValue: "− Waarde verlagen",
        increaseValue: "+ Waarde verhogen",
        widgetPosition: "Widgetpositie",
        positionBottomLeft: "Onder links",
        positionBottomRight: "Onder rechts",
        positionTopLeft: "Boven links",
        positionTopRight: "Boven rechts",
        closePanelOnOutsideClick: "Paneel sluiten bij klikken buiten het paneel",
        visualImpairmentDescription: "Vergroot tekst en afstand, verhoogt contrast, markeert links en koppen en verbetert focus en doelruimte.",
        dyslexiaDescription: "Gebruikt OpenDyslexic, grotere en ruimer gespatieerde tekst, links uitgelijnd, met een crèmekleurig thema.",
        adhdModeDescription: "Activeert focusmodus, vermindert afleiding, toont leesvoortgang en maakt meldingen rustiger.",
        cognitiveDescription: "Gebruikt Atkinson Hyperlegible, grotere en ruimere tekst, begrenst regels en vermindert afleiding.",
        motorSkillsDescription: "Versterkt focus, vergroot en spreidt doelen, voorkomt dubbelklikken en houdt het paneel open.",
        reduceMotionProfileDescription: "Vermindert afleiding en verzadiging, verbergt afleiding en maakt meldingen rustiger."
      };
    }
  });

  // src/i18n/locales.ts
  function isLocaleCode(value) {
    return typeof value === "string" && Object.prototype.hasOwnProperty.call(dictionaries, value);
  }
  var DEFAULT_LOCALE, dictionaries, AVAILABLE_LOCALES;
  var init_locales = __esm({
    "src/i18n/locales.ts"() {
      "use strict";
      init_de_DE();
      init_en_US();
      init_es_ES();
      init_fr_FR();
      init_nl_NL();
      DEFAULT_LOCALE = "en-US";
      dictionaries = {
        "de-DE": de_DE_default,
        "en-US": en_US_default,
        "es-ES": es_ES_default,
        "fr-FR": fr_FR_default,
        "nl-NL": nl_NL_default
      };
      AVAILABLE_LOCALES = Object.keys(
        dictionaries
      ).sort();
    }
  });

  // src/core/language.ts
  function normalizeTag(value) {
    return value.split(";")[0]?.trim().replace(/_/g, "-") ?? "";
  }
  function primarySubtag(value) {
    return normalizeTag(value).split("-")[0]?.toLowerCase() ?? "";
  }
  function findExactLocale(value) {
    const normalized = normalizeTag(value).toLowerCase();
    if (!normalized) return null;
    return AVAILABLE_LOCALES.find((locale) => locale.toLowerCase() === normalized) ?? null;
  }
  function findUniquePrefixLocale(value) {
    const normalized = normalizeTag(value).toLowerCase();
    if (!normalized) return null;
    const parts = normalized.split("-");
    for (let length = parts.length; length >= 1; length -= 1) {
      const prefix = parts.slice(0, length).join("-");
      const matches = AVAILABLE_LOCALES.filter((locale) => {
        const candidate = locale.toLowerCase();
        return candidate === prefix || candidate.startsWith(`${prefix}-`);
      });
      if (matches.length === 1) return matches[0];
      if (matches.length > 1) break;
    }
    return null;
  }
  function getBrowserLanguages() {
    const nav = globalThis.navigator;
    if (!nav) return [];
    return nav.languages?.length ? [...nav.languages] : nav.language ? [nav.language] : [];
  }
  function resolveLocale(value) {
    return findExactLocale(value) ?? findUniquePrefixLocale(value);
  }
  function normalizeLanguage(value) {
    if (typeof value !== "string") return "auto";
    if (value.trim().toLowerCase() === "auto") return "auto";
    return resolveLocale(value) ?? "auto";
  }
  function detectLanguage(language) {
    if (language !== "auto") {
      const manual = resolveLocale(language);
      if (manual) return manual;
    }
    if (typeof document !== "undefined") {
      const pageLanguage = document.documentElement?.lang;
      if (pageLanguage) {
        const pageLocale = resolveLocale(pageLanguage);
        if (pageLocale) return pageLocale;
      }
    }
    const browserLanguages = getBrowserLanguages().map(normalizeTag).filter(Boolean);
    for (const value of browserLanguages) {
      const exact = findExactLocale(value);
      if (exact) return exact;
    }
    for (const value of browserLanguages) {
      const prefix = findUniquePrefixLocale(value);
      if (prefix) return prefix;
    }
    return DEFAULT_LOCALE;
  }
  function fallbackLanguageName(locale) {
    return LANGUAGE_NAME_FALLBACKS[primarySubtag(locale)] ?? locale;
  }
  function getLanguageName(locale, displayLocale) {
    if (typeof Intl.DisplayNames === "function") {
      return new Intl.DisplayNames([displayLocale], { type: "language" }).of(locale) ?? fallbackLanguageName(locale);
    }
    return fallbackLanguageName(locale);
  }
  function getLanguageOptions(displayLocale) {
    return AVAILABLE_LOCALES.map((value) => ({
      value,
      label: getLanguageName(value, displayLocale)
    })).sort((a, b) => a.label.localeCompare(b.label, displayLocale));
  }
  var LANGUAGE_NAME_FALLBACKS;
  var init_language = __esm({
    "src/core/language.ts"() {
      "use strict";
      init_locales();
      LANGUAGE_NAME_FALLBACKS = {
        ar: "العربية",
        bg: "Български",
        ca: "Català",
        cs: "Čeština",
        da: "Dansk",
        de: "Deutsch",
        el: "Ελληνικά",
        en: "English",
        es: "Español",
        et: "Eesti",
        fi: "Suomi",
        fr: "Français",
        he: "עברית",
        hi: "हिन्दी",
        hr: "Hrvatski",
        hu: "Magyar",
        id: "Bahasa Indonesia",
        it: "Italiano",
        ja: "日本語",
        ko: "한국어",
        lt: "Lietuvių",
        lv: "Latviešu",
        nl: "Nederlands",
        no: "Norsk",
        pl: "Polski",
        pt: "Português",
        ro: "Română",
        ru: "Русский",
        sk: "Slovenčina",
        sl: "Slovenščina",
        sr: "Српски",
        sv: "Svenska",
        th: "ไทย",
        tr: "Türkçe",
        uk: "Українська",
        vi: "Tiếng Việt",
        zh: "中文"
      };
    }
  });

  // src/core/storage.ts
  function readStoredState() {
    try {
      const raw = localStorage.getItem(CONFIG.storageKey);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }
  function writeStoredState(state2) {
    try {
      localStorage.setItem(CONFIG.storageKey, JSON.stringify(state2));
      return true;
    } catch {
      return false;
    }
  }
  var init_storage = __esm({
    "src/core/storage.ts"() {
      "use strict";
      init_config();
    }
  });

  // src/presets/accessibility.ts
  var PROFILE_PRESETS, PREVIOUS_DYSLEXIA_PRESETS;
  var init_accessibility = __esm({
    "src/presets/accessibility.ts"() {
      "use strict";
      PROFILE_PRESETS = {
        vision: {
          textSize: 150,
          lineHeight: 130,
          letterSpacing: 105,
          contrast: "high",
          linkHighlight: true,
          headingHighlight: true,
          readingFont: "atkinson",
          constrainLineWidth: true,
          strongFocusRing: true,
          targetSpacing: true,
          largeTargets: true
        },
        adhs: {
          focusMode: true,
          readingRuler: false,
          reduceDistractions: true,
          hideDistractions: false,
          bionicReading: false,
          lineHeight: 130,
          letterSpacing: 100,
          wordSpacing: 100,
          textAlign: "left",
          highlightParagraph: false,
          highlightSentence: false,
          readingProgress: true,
          readingTime: false,
          summaryMode: false,
          collapseLongParagraphs: false,
          constrainLineWidth: false,
          readingFont: "system",
          pomodoroEnabled: false,
          rulerHeight: 100,
          colorTheme: "normal",
          reducedSaturation: false,
          grayscale: false,
          calmNotifications: true
        },
        dyslexie: {
          readingFont: "opendyslexic",
          textSize: 110,
          lineHeight: 120,
          letterSpacing: 110,
          wordSpacing: 105,
          textAlign: "left",
          focusMode: false,
          constrainLineWidth: false,
          colorTheme: "cream"
        },
        kognitiv: {
          readingFont: "atkinson",
          textSize: 110,
          lineHeight: 130,
          letterSpacing: 105,
          wordSpacing: 105,
          textAlign: "left",
          constrainLineWidth: true,
          reduceDistractions: true,
          calmNotifications: true
        },
        motor: {
          strongFocusRing: true,
          targetSpacing: true,
          largeTargets: true,
          doubleClickProtection: true,
          reduceDistractions: false,
          closeOnOutsideClick: false,
          lineHeight: 130
        },
        epilepsie: {
          reduceDistractions: true,
          hideDistractions: true,
          reducedSaturation: true,
          calmNotifications: true
        }
      };
      PREVIOUS_DYSLEXIA_PRESETS = [
        {
          textSize: 120,
          lineHeight: 170,
          letterSpacing: 160,
          wordSpacing: 150,
          constrainLineWidth: false
        },
        {
          textSize: 115,
          lineHeight: 150,
          letterSpacing: 115,
          wordSpacing: 110,
          constrainLineWidth: true
        }
      ];
    }
  });

  // src/core/state.ts
  function oneOf(value, allowed, fallback) {
    return typeof value === "string" && allowed.includes(value) ? value : fallback;
  }
  function nullableOneOf(value, allowed) {
    return typeof value === "string" && allowed.includes(value) ? value : null;
  }
  function numberValue(value, fallback) {
    if (typeof value === "number" && Number.isFinite(value)) return value;
    if (typeof value === "string" && value.trim() !== "" && Number.isFinite(Number(value))) {
      return Number(value);
    }
    return fallback;
  }
  function secondsValue(value, fallback) {
    return Math.min(59, Math.max(0, Math.trunc(numberValue(value, fallback))));
  }
  function booleanValue(value, fallback) {
    return typeof value === "boolean" ? value : fallback;
  }
  function nullablePosition(value) {
    return typeof value === "number" && Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : null;
  }
  function normalizeState(raw) {
    const source = typeof raw === "object" && raw !== null ? raw : {};
    return {
      language: source.language === void 0 ? DEFAULTS.language : normalizeLanguage(source.language),
      widgetTheme: oneOf(
        source.widgetTheme,
        ["system", "light", "dark"],
        DEFAULTS.widgetTheme
      ),
      simpleView: booleanValue(source.simpleView, DEFAULTS.simpleView),
      largeTargets: booleanValue(source.largeTargets, DEFAULTS.largeTargets),
      keyboardNavigation: booleanValue(
        source.keyboardNavigation,
        DEFAULTS.keyboardNavigation
      ),
      profile: nullableOneOf(source.profile, PROFILE_IDS),
      contrast: oneOf(
        source.contrast,
        ["normal", "dark", "light", "high"],
        DEFAULTS.contrast
      ),
      textSize: numberValue(source.textSize, DEFAULTS.textSize),
      lineHeight: numberValue(source.lineHeight, DEFAULTS.lineHeight),
      letterSpacing: numberValue(source.letterSpacing, DEFAULTS.letterSpacing),
      textAlign: oneOf(
        source.textAlign,
        ["standard", "left", "center"],
        DEFAULTS.textAlign
      ),
      linkHighlight: booleanValue(source.linkHighlight, DEFAULTS.linkHighlight),
      headingHighlight: booleanValue(
        source.headingHighlight,
        DEFAULTS.headingHighlight
      ),
      focusMode: booleanValue(source.focusMode, DEFAULTS.focusMode),
      reduceDistractions: booleanValue(
        source.reduceDistractions,
        DEFAULTS.reduceDistractions
      ),
      hideDistractions: booleanValue(
        source.hideDistractions,
        DEFAULTS.hideDistractions
      ),
      bionicReading: booleanValue(source.bionicReading, DEFAULTS.bionicReading),
      wordSpacing: numberValue(source.wordSpacing, DEFAULTS.wordSpacing),
      readingFont: oneOf(
        source.readingFont,
        ["system", "atkinson", "lexend", "opendyslexic"],
        DEFAULTS.readingFont
      ),
      constrainLineWidth: booleanValue(
        source.constrainLineWidth,
        DEFAULTS.constrainLineWidth
      ),
      highlightParagraph: booleanValue(
        source.highlightParagraph,
        DEFAULTS.highlightParagraph
      ),
      highlightSentence: booleanValue(
        source.highlightSentence,
        DEFAULTS.highlightSentence
      ),
      grayscale: booleanValue(source.grayscale, DEFAULTS.grayscale),
      readingRuler: booleanValue(source.readingRuler, DEFAULTS.readingRuler),
      rulerMovement: oneOf(
        source.rulerMovement,
        ["snap", "pointer"],
        DEFAULTS.rulerMovement
      ),
      readingProgress: booleanValue(
        source.readingProgress,
        DEFAULTS.readingProgress
      ),
      readingMagnifier: booleanValue(
        source.readingMagnifier,
        DEFAULTS.readingMagnifier
      ),
      speechRate: numberValue(source.speechRate, DEFAULTS.speechRate),
      speechVoice: typeof source.speechVoice === "string" && source.speechVoice.length <= 512 ? source.speechVoice : DEFAULTS.speechVoice,
      readingTime: booleanValue(source.readingTime, DEFAULTS.readingTime),
      pomodoroEnabled: booleanValue(
        source.pomodoroEnabled,
        DEFAULTS.pomodoroEnabled
      ),
      pomodoroMinutes: numberValue(
        source.pomodoroMinutes,
        DEFAULTS.pomodoroMinutes
      ),
      pomodoroSeconds: secondsValue(
        source.pomodoroSeconds,
        DEFAULTS.pomodoroSeconds
      ),
      breakMinutes: numberValue(source.breakMinutes, DEFAULTS.breakMinutes),
      breakSeconds: secondsValue(source.breakSeconds, DEFAULTS.breakSeconds),
      timerSound: booleanValue(source.timerSound, DEFAULTS.timerSound),
      summaryMode: booleanValue(source.summaryMode, DEFAULTS.summaryMode),
      collapseLongParagraphs: booleanValue(
        source.collapseLongParagraphs,
        DEFAULTS.collapseLongParagraphs
      ),
      colorTheme: oneOf(
        source.colorTheme,
        ["normal", "soft", "sepia", "dark", "cream", "lightblue"],
        DEFAULTS.colorTheme
      ),
      reducedSaturation: booleanValue(
        source.reducedSaturation,
        DEFAULTS.reducedSaturation
      ),
      calmNotifications: booleanValue(
        source.calmNotifications,
        DEFAULTS.calmNotifications
      ),
      rulerHeight: numberValue(source.rulerHeight, DEFAULTS.rulerHeight),
      // Motor accessibility additions
      widgetPosition: oneOf(
        source.widgetPosition,
        ["bottom-left", "bottom-right", "top-left", "top-right"],
        DEFAULTS.widgetPosition
      ),
      widgetPositionX: nullablePosition(source.widgetPositionX),
      widgetPositionY: nullablePosition(source.widgetPositionY),
      closeOnOutsideClick: booleanValue(
        source.closeOnOutsideClick,
        DEFAULTS.closeOnOutsideClick
      ),
      largeCursor: booleanValue(source.largeCursor, DEFAULTS.largeCursor),
      strongFocusRing: booleanValue(
        source.strongFocusRing,
        DEFAULTS.strongFocusRing
      ),
      targetSpacing: booleanValue(source.targetSpacing, DEFAULTS.targetSpacing),
      doubleClickProtection: booleanValue(
        source.doubleClickProtection,
        DEFAULTS.doubleClickProtection
      ),
      dwellClick: booleanValue(source.dwellClick, DEFAULTS.dwellClick),
      dwellTime: Math.min(
        3e3,
        Math.max(500, numberValue(source.dwellTime, DEFAULTS.dwellTime))
      )
    };
  }
  function migrateState(current) {
    let migrated = false;
    if (current.rulerHeight < 60 || current.rulerHeight > 240) {
      current.rulerHeight = Math.min(240, Math.max(60, current.rulerHeight));
      migrated = true;
    }
    if (current.profile === "adhs" && current.colorTheme === "soft") {
      current.colorTheme = DEFAULTS.colorTheme;
      migrated = true;
    }
    if (current.profile === "dyslexie") {
      const usesDefaultTypography = current.readingFont === DEFAULTS.readingFont && current.textSize === DEFAULTS.textSize && current.lineHeight === DEFAULTS.lineHeight && current.letterSpacing === DEFAULTS.letterSpacing && current.wordSpacing === DEFAULTS.wordSpacing;
      const usesPreviousPreset = PREVIOUS_DYSLEXIA_PRESETS.some(
        (preset) => Object.entries(preset).every(
          ([key, value]) => current[key] === value
        )
      );
      if (usesDefaultTypography || usesPreviousPreset) {
        Object.assign(current, PROFILE_PRESETS.dyslexie);
        migrated = true;
      }
    }
    if (current.profile === "epilepsie") {
      const epilepsyPreset = PROFILE_PRESETS.epilepsie;
      const presetKeys = Object.keys(epilepsyPreset ?? {});
      const allDefaults = presetKeys.every(
        (key) => current[key] === DEFAULTS[key]
      );
      if (allDefaults) {
        Object.assign(current, epilepsyPreset);
        migrated = true;
      }
    }
    return migrated;
  }
  function getState() {
    return state;
  }
  function setSetting(key, value) {
    state[key] = value;
  }
  function setValidatedSetting(key, value) {
    if (!Object.prototype.hasOwnProperty.call(DEFAULTS, key)) return;
    const field = key;
    const current = state[field];
    if (typeof current === "number" && typeof value === "number" && Number.isFinite(value)) {
      Object.assign(state, { [field]: value });
    } else if (typeof current === "string" && typeof value === "string") {
      Object.assign(state, { [field]: value });
    }
  }
  function toggleBooleanSetting(key) {
    if (!Object.prototype.hasOwnProperty.call(DEFAULTS, key)) return;
    const field = key;
    if (typeof state[field] !== "boolean") return;
    Object.assign(state, { [field]: !state[field] });
  }
  function loadState() {
    const stored = readStoredState();
    if (stored === null) return;
    state = normalizeState(stored);
    const resetWidgetPosition = state.widgetPosition !== DEFAULTS.widgetPosition || state.widgetPositionX !== null || state.widgetPositionY !== null;
    state.widgetPosition = DEFAULTS.widgetPosition;
    state.widgetPositionX = null;
    state.widgetPositionY = null;
    if (migrateState(state) || resetWidgetPosition) writeStoredState(state);
  }
  function setSaveStatusHandler(handler) {
    saveStatusHandler = handler;
  }
  function saveState() {
    const success = writeStoredState(state);
    saveStatusHandler?.(success);
  }
  function resetState() {
    state = {
      ...DEFAULTS,
      language: state.language,
      simpleView: state.simpleView
    };
  }
  var state, saveStatusHandler;
  var init_state = __esm({
    "src/core/state.ts"() {
      "use strict";
      init_config();
      init_language();
      init_storage();
      init_accessibility();
      state = { ...DEFAULTS };
      saveStatusHandler = null;
    }
  });

  // src/features/motion-reduction.ts
  function getAnimationTarget(animation) {
    const effect = animation.effect;
    if (!effect || !("target" in effect)) return null;
    return effect.target instanceof Element ? effect.target : null;
  }
  function createMotionReduction(getState2, getHost) {
    const pausedVideos = /* @__PURE__ */ new Map();
    const pausedAnimations = /* @__PURE__ */ new Set();
    const pausedCarousels = /* @__PURE__ */ new Map();
    let mediaObserver = null;
    function shouldReduceMotion() {
      const prefersReducedMotion = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      return getState2().profile === "epilepsie" || getState2().reduceDistractions || prefersReducedMotion;
    }
    function updateWidgetMotionState() {
      getHost()?.toggleAttribute("data-reduced-motion", shouldReduceMotion());
    }
    function elementsMatching2(root, selector) {
      const elements = [];
      if (root instanceof Element && root.matches(selector)) elements.push(root);
      const parent = root;
      if (typeof parent.querySelectorAll === "function") {
        elements.push(...parent.querySelectorAll(selector));
      }
      return elements;
    }
    function pauseAutoplayMedia(root = document) {
      if (!shouldReduceMotion()) {
        pausedVideos.forEach((state2, video) => {
          video.setAttribute("autoplay", state2.autoplayAttribute);
          if (!state2.wasPlaying) return;
          try {
            void video.play().catch((error) => {
              console.warn(
                "[accessibility-widget] Could not resume autoplay video.",
                error
              );
            });
          } catch (error) {
            console.warn(
              "[accessibility-widget] Could not resume autoplay video.",
              error
            );
          }
        });
        pausedVideos.clear();
        return;
      }
      elementsMatching2(root, "video[autoplay]").forEach((element) => {
        if (!(element instanceof HTMLVideoElement)) return;
        if (!pausedVideos.has(element)) {
          const autoplayAttribute = element.getAttribute("autoplay");
          if (autoplayAttribute === null) return;
          pausedVideos.set(element, {
            autoplayAttribute,
            wasPlaying: !element.paused && !element.ended
          });
        }
        element.pause();
        element.removeAttribute("autoplay");
      });
    }
    function updateMediaObserver() {
      if (!shouldReduceMotion()) {
        mediaObserver?.disconnect();
        mediaObserver = null;
        return;
      }
      if (mediaObserver) return;
      mediaObserver = new MutationObserver((records) => {
        if (!shouldReduceMotion()) return;
        records.forEach(
          (record) => record.addedNodes.forEach((node) => {
            if (node.nodeType === Node.ELEMENT_NODE) pauseAutoplayMedia(node);
          })
        );
      });
      mediaObserver.observe(document.documentElement, {
        childList: true,
        subtree: true
      });
    }
    function applyGlobal() {
      updateWidgetMotionState();
      pauseAutoplayMedia();
      updateMediaObserver();
    }
    function pauseWithin(root) {
      pauseAutoplayMedia(root);
    }
    function pauseAnimationsWithin(root) {
      elementsMatching2(root, CAROUSEL_SELECTOR).forEach((element) => {
        const swiper = element.swiper;
        if (swiper?.autoplay?.running && !pausedCarousels.has(element)) {
          swiper.autoplay.stop?.();
          pausedCarousels.set(element, () => swiper.autoplay?.start?.());
        }
        const jquery = window.jQuery;
        if (jquery?.fn?.slick && jquery(element).hasClass("slick-initialized") && !pausedCarousels.has(element)) {
          const slider = jquery(element).slick("getSlick");
          if (slider?.slickPause) {
            slider.slickPause();
            pausedCarousels.set(element, () => slider.slickPlay?.());
          }
        }
      });
      if (!document.getAnimations) return;
      document.getAnimations().forEach((animation) => {
        const target = getAnimationTarget(animation);
        const insideRoot = target !== null && (root === document || target === root || root.contains && root.contains(target));
        if (insideRoot && animation.playState === "running") {
          animation.pause();
          pausedAnimations.add(animation);
        }
      });
    }
    function resume() {
      if (shouldReduceMotion()) return;
      pauseAutoplayMedia();
      updateMediaObserver();
      pausedAnimations.forEach((animation) => {
        if (animation.playState === "paused") animation.play();
      });
      pausedAnimations.clear();
      pausedCarousels.forEach((resumeCarousel) => resumeCarousel());
      pausedCarousels.clear();
    }
    return {
      shouldReduceMotion,
      applyGlobal,
      pauseWithin,
      pauseAnimationsWithin,
      resume
    };
  }
  var CAROUSEL_SELECTOR;
  var init_motion_reduction = __esm({
    "src/features/motion-reduction.ts"() {
      "use strict";
      CAROUSEL_SELECTOR = '[data-carousel], [class*="carousel"], [class*="slider"], [class*="swiper"]';
    }
  });

  // src/features/contrast.ts
  function parseColor(value) {
    const hex = value.match(/^#([0-9a-f]{3,8})$/i)?.[1];
    if (hex) {
      const expanded = hex.length === 3 || hex.length === 4 ? Array.from(hex, (character) => character + character).join("") : hex;
      if (expanded.length === 6 || expanded.length === 8) {
        return {
          color: [
            parseInt(expanded.slice(0, 2), 16),
            parseInt(expanded.slice(2, 4), 16),
            parseInt(expanded.slice(4, 6), 16)
          ],
          alpha: expanded.length === 8 ? parseInt(expanded.slice(6, 8), 16) / 255 : 1
        };
      }
      return null;
    }
    const channels = value.match(/[\d.]+/g)?.map(Number);
    if (!channels || channels.length < 3) return null;
    return {
      color: [channels[0], channels[1], channels[2]],
      alpha: channels.length > 3 ? Math.max(0, Math.min(1, channels[3])) : 1
    };
  }
  function relativeLuminance(color) {
    const linear = color.map((channel) => {
      const value = channel / 255;
      return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
    });
    return linear[0] * 0.2126 + linear[1] * 0.7152 + linear[2] * 0.0722;
  }
  function contrastRatio(first, second) {
    const luminances = [relativeLuminance(first), relativeLuminance(second)].sort(
      (a, b) => b - a
    );
    return (luminances[0] + 0.05) / (luminances[1] + 0.05);
  }
  function getHighContrastPalette(background) {
    const black = [0, 0, 0];
    const white = [255, 255, 255];
    const useBlack = contrastRatio(black, background) >= contrastRatio(white, background);
    return useBlack ? { foreground: "#000000", outline: "#ffffff" } : { foreground: "#ffffff", outline: "#000000" };
  }
  function sampleGradient(backgroundImage) {
    if (!backgroundImage.includes("gradient(")) return null;
    const colorValues = backgroundImage.match(/rgba?\([^)]*\)|#[\da-f]{3,8}\b/gi) ?? [];
    const colors = colorValues.map(parseColor).filter((layer) => layer !== null);
    if (colors.length === 0) return null;
    return {
      color: [0, 1, 2].map(
        (channel) => Math.round(
          colors.reduce((sum, layer) => sum + layer.color[channel], 0) / colors.length
        )
      ),
      alpha: colors.reduce((sum, layer) => sum + layer.alpha, 0) / colors.length
    };
  }
  function createContrastAdjustments(getState2) {
    const surfaces = /* @__PURE__ */ new Map();
    function restoreSurfaces() {
      surfaces.forEach(({ value, priority }, element) => {
        if (value) element.style.setProperty("background-color", value, priority);
        else element.style.removeProperty("background-color");
      });
      surfaces.clear();
    }
    function adjustSurfaces(mode) {
      const text2 = mode === "dark" ? [255, 255, 255] : [0, 0, 0];
      const surface = mode === "dark" ? "#121212" : "#ffffff";
      [
        document.documentElement,
        ...Array.from(document.querySelectorAll(CONTRAST_TARGETS))
      ].forEach((element) => {
        if (surfaces.has(element)) return;
        const layer = parseColor(getComputedStyle(element).backgroundColor);
        if (!layer || layer.alpha <= 0.3) return;
        if (contrastRatio(text2, layer.color) >= 7) return;
        surfaces.set(element, {
          value: element.style.getPropertyValue("background-color"),
          priority: element.style.getPropertyPriority("background-color")
        });
        element.style.setProperty("background-color", surface, "important");
      });
    }
    const originals = /* @__PURE__ */ new Map();
    const sampledImages = /* @__PURE__ */ new WeakMap();
    const watchedImages = /* @__PURE__ */ new WeakSet();
    const requestedBackgroundImages = /* @__PURE__ */ new Map();
    const resolvedBackgroundImages = /* @__PURE__ */ new Map();
    let canvas = null;
    let context = null;
    let imageSamplesForApply = /* @__PURE__ */ new Map();
    let watching = false;
    let observer = null;
    let refreshTimer = null;
    function restoreElement(element, original) {
      if (original.borderColor) {
        element.style.setProperty(
          "border-color",
          original.borderColor,
          original.borderPriority
        );
      } else {
        element.style.removeProperty("border-color");
      }
      if (original.contrastColor) {
        element.style.setProperty(
          CONTRAST_COLOR_PROPERTY,
          original.contrastColor,
          original.contrastPriority
        );
      } else {
        element.style.removeProperty(CONTRAST_COLOR_PROPERTY);
      }
      if (original.contrastLinkColor) {
        element.style.setProperty(
          CONTRAST_LINK_COLOR_PROPERTY,
          original.contrastLinkColor,
          original.contrastLinkPriority
        );
      } else {
        element.style.removeProperty(CONTRAST_LINK_COLOR_PROPERTY);
      }
      if (original.contrastOutline) {
        element.style.setProperty(
          CONTRAST_OUTLINE_PROPERTY,
          original.contrastOutline,
          original.contrastOutlinePriority
        );
      } else {
        element.style.removeProperty(CONTRAST_OUTLINE_PROPERTY);
      }
      for (const [property, value, priority] of [
        ["-webkit-text-stroke", original.textStroke, original.textStrokePriority],
        ["paint-order", original.paintOrder, original.paintOrderPriority],
        ["text-shadow", original.textShadow, original.textShadowPriority]
      ]) {
        if (value) element.style.setProperty(property, value, priority);
        else element.style.removeProperty(property);
      }
    }
    function restore() {
      restoreSurfaces();
      stopWatching();
      originals.forEach((original, element) => {
        if (element.isConnected) restoreElement(element, original);
      });
      originals.clear();
    }
    function sampleImage(image, point) {
      const src = image.currentSrc || image.src;
      const cached = sampledImages.get(image);
      if (!point && cached?.src === src) return cached.color;
      if (!image.complete || !image.naturalWidth || !image.naturalHeight) {
        if (!watchedImages.has(image)) {
          watchedImages.add(image);
          image.addEventListener(
            "load",
            () => {
              sampledImages.delete(image);
              if (["dark", "light", "high"].includes(getState2().contrast))
                apply();
            },
            { once: true }
          );
        }
        return null;
      }
      canvas ?? (canvas = document.createElement("canvas"));
      canvas.width = 1;
      canvas.height = 1;
      context = canvas.getContext("2d", { willReadFrequently: true });
      if (!context)
        throw new Error(
          "Unable to create a canvas context for contrast sampling."
        );
      let color;
      try {
        if (point) {
          context.drawImage(image, point.x, point.y, 1, 1, 0, 0, 1, 1);
        } else {
          context.drawImage(image, 0, 0, 1, 1);
        }
        const [red, green, blue, alpha] = context.getImageData(0, 0, 1, 1).data;
        color = { color: [red, green, blue], alpha: alpha / 255 };
      } catch (error) {
        if (error instanceof DOMException && error.name === "SecurityError") {
          color = null;
        } else {
          throw error;
        }
      }
      if (!point) sampledImages.set(image, { src, color });
      return color;
    }
    function getBackgroundImagePoint(element, x, y, image) {
      const rect = element.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return null;
      const style = getComputedStyle(element);
      let width = image.naturalWidth;
      let height = image.naturalHeight;
      let positionValue;
      let repeat = "no-repeat";
      if (element.tagName === "IMG") {
        const fit = style.objectFit ?? "fill";
        if (fit !== "fill" && fit !== "none") {
          const scale = fit === "cover" ? Math.max(rect.width / width, rect.height / height) : Math.min(rect.width / width, rect.height / height);
          const fittedScale = fit === "scale-down" ? Math.min(1, scale) : scale;
          width *= fittedScale;
          height *= fittedScale;
        } else if (fit === "fill") {
          width = rect.width;
          height = rect.height;
        }
        positionValue = style.objectPosition ?? "50% 50%";
      } else {
        const size = style.backgroundSize?.split(",")[0]?.trim() ?? "auto";
        const sizeParts = size.split(/\s+/);
        if (size === "cover" || size === "contain") {
          const scale = size === "cover" ? Math.max(rect.width / width, rect.height / height) : Math.min(rect.width / width, rect.height / height);
          width *= scale;
          height *= scale;
        } else if (sizeParts.length > 0) {
          const resolveSize = (value, available, natural) => {
            if (value === "auto") return natural;
            if (value.endsWith("%")) return available * parseFloat(value) / 100;
            if (value.endsWith("px")) return parseFloat(value);
            return natural;
          };
          const naturalWidth = image.naturalWidth;
          const naturalHeight = image.naturalHeight;
          width = resolveSize(sizeParts[0], rect.width, width);
          height = resolveSize(sizeParts[1] ?? "auto", rect.height, height);
          if (sizeParts.length > 1 && sizeParts[1] === "auto") {
            height = width * naturalHeight / naturalWidth;
          } else if (sizeParts[0] === "auto" && sizeParts.length > 1) {
            width = height * naturalWidth / naturalHeight;
          }
        }
        positionValue = style.backgroundPosition?.split(",")[0] ?? "0% 0%";
        repeat = style.backgroundRepeat?.split(",")[0]?.trim() ?? "repeat";
      }
      const position = positionValue.trim().split(/\s+/);
      const resolvePosition = (value, freeSpace) => {
        if (!value || value === "center") return freeSpace / 2;
        if (value === "left" || value === "top") return 0;
        if (value === "right" || value === "bottom") return freeSpace;
        if (value.endsWith("%")) return freeSpace * parseFloat(value) / 100;
        if (value.endsWith("px")) return parseFloat(value);
        return 0;
      };
      const offsetX = resolvePosition(position[0], rect.width - width);
      const offsetY = resolvePosition(position[1], rect.height - height);
      let imageX = (x - rect.left - offsetX) / (width / image.naturalWidth);
      let imageY = (y - rect.top - offsetY) / (height / image.naturalHeight);
      const repeatsX = repeat !== "no-repeat" && repeat !== "repeat-y";
      const repeatsY = repeat !== "no-repeat" && repeat !== "repeat-x";
      if (imageX < 0 || imageX >= image.naturalWidth) {
        if (!repeatsX) return null;
        imageX = (imageX % image.naturalWidth + image.naturalWidth) % image.naturalWidth;
      }
      if (imageY < 0 || imageY >= image.naturalHeight) {
        if (!repeatsY) return null;
        imageY = (imageY % image.naturalHeight + image.naturalHeight) % image.naturalHeight;
      }
      return { x: Math.floor(imageX), y: Math.floor(imageY) };
    }
    function findLoadedImage(url) {
      return Array.from(document.images).find(
        (image) => image.currentSrc === url || image.src === url
      ) ?? null;
    }
    function loadSameOriginBackgroundImage(url) {
      if (requestedBackgroundImages.has(url) || resolvedBackgroundImages.has(url) || new URL(url, document.baseURI).origin !== window.location.origin) {
        return;
      }
      const image = new Image();
      requestedBackgroundImages.set(url, image);
      image.onload = () => {
        requestedBackgroundImages.delete(url);
        resolvedBackgroundImages.set(url, image);
        if (["dark", "light", "high"].includes(getState2().contrast)) apply();
      };
      image.onerror = () => {
        requestedBackgroundImages.delete(url);
        resolvedBackgroundImages.set(url, null);
      };
      image.src = url;
    }
    function sampleBackgroundImage(backgroundImage, owner, point) {
      const urlMatch = backgroundImage.match(
        /url\(\s*(?:"([^"]+)"|'([^']+)'|([^)]*))\s*\)/i
      );
      if (urlMatch) {
        const rawUrl = (urlMatch[1] ?? urlMatch[2] ?? urlMatch[3]).trim();
        const url = new URL(rawUrl, document.baseURI).href;
        const loadedImage = findLoadedImage(url);
        const image = loadedImage ?? resolvedBackgroundImages.get(url) ?? null;
        if (!image && !resolvedBackgroundImages.has(url)) {
          loadSameOriginBackgroundImage(url);
        }
        const imagePoint = image && owner && point ? getBackgroundImagePoint(owner, point.x, point.y, image) : void 0;
        if (image && owner && point && !imagePoint) return null;
        const cacheKey = `${url}:${imagePoint?.x ?? "avg"}:${imagePoint?.y ?? "avg"}`;
        if (imageSamplesForApply.has(cacheKey))
          return imageSamplesForApply.get(cacheKey) ?? null;
        const color = image ? sampleImage(image, imagePoint ?? void 0) : null;
        imageSamplesForApply.set(cacheKey, color);
        return color;
      }
      return sampleGradient(backgroundImage);
    }
    function getElementBackgroundLayer(element, point) {
      const computed = getComputedStyle(element);
      if (element.tagName === "IMG") {
        const imageElement = element;
        const image2 = sampleImage(
          imageElement,
          point ? getBackgroundImagePoint(element, point.x, point.y, imageElement) ?? void 0 : void 0
        );
        if (image2) return image2;
      }
      const image = sampleBackgroundImage(
        computed.backgroundImage,
        element,
        point
      );
      if (image) return image;
      const color = parseColor(computed.backgroundColor);
      return color && color.alpha > 0 ? color : null;
    }
    function isImageBackground(element) {
      return element.tagName === "IMG" || /url\(/i.test(getComputedStyle(element).backgroundImage);
    }
    function getBackgroundColor(element) {
      const backgrounds = [];
      let hasImage = false;
      const bounds = element.getBoundingClientRect();
      const point = {
        x: bounds.left + bounds.width / 2,
        y: bounds.top + bounds.height / 2
      };
      let opaqueHitLayer = false;
      if (bounds.width > 0 && bounds.height > 0) {
        const hitCandidates = document.elementsFromPoint(point.x, point.y);
        const elementIndex = hitCandidates.indexOf(element);
        if (elementIndex >= 0) {
          for (const candidate of hitCandidates.slice(elementIndex)) {
            if (candidate.closest(`#${CONFIG.widgetId}`)) continue;
            if (isImageBackground(candidate)) hasImage = true;
            const layer = getElementBackgroundLayer(candidate, point);
            if (layer) {
              if (layer.alpha >= 1) {
                backgrounds.push(layer);
                opaqueHitLayer = true;
                break;
              }
            }
          }
        }
      }
      if (!opaqueHitLayer) {
        for (let ancestor = element; ancestor; ancestor = ancestor.parentElement) {
          if (isImageBackground(ancestor)) hasImage = true;
          const layer = getElementBackgroundLayer(ancestor, point);
          if (layer) {
            backgrounds.push(layer);
            if (layer.alpha >= 1) break;
          }
        }
      }
      let background = [255, 255, 255];
      for (let index = backgrounds.length - 1; index >= 0; index -= 1) {
        const layer = backgrounds[index];
        background = background.map(
          (channel, channelIndex) => layer.color[channelIndex] * layer.alpha + channel * (1 - layer.alpha)
        );
      }
      return { color: background, hasImage };
    }
    function processElement(element) {
      const tagName = element.tagName?.toUpperCase();
      const directText = Array.from(element.childNodes ?? []).some(
        (node) => node.nodeType === 3 && typeof node.nodeValue === "string" && node.nodeValue.trim().length > 0
      );
      if (tagName && TEXT_CONTAINER_TAGS.has(tagName) === false && directText === false && isImageBackground(element) === false) {
        return;
      }
      if (!originals.has(element)) {
        originals.set(element, {
          borderColor: element.style.getPropertyValue("border-color"),
          borderPriority: element.style.getPropertyPriority("border-color"),
          contrastColor: element.style.getPropertyValue(CONTRAST_COLOR_PROPERTY),
          contrastPriority: element.style.getPropertyPriority(
            CONTRAST_COLOR_PROPERTY
          ),
          contrastLinkColor: element.style.getPropertyValue(
            CONTRAST_LINK_COLOR_PROPERTY
          ),
          contrastLinkPriority: element.style.getPropertyPriority(
            CONTRAST_LINK_COLOR_PROPERTY
          ),
          contrastOutline: element.style.getPropertyValue(
            CONTRAST_OUTLINE_PROPERTY
          ),
          contrastOutlinePriority: element.style.getPropertyPriority(
            CONTRAST_OUTLINE_PROPERTY
          ),
          textStroke: element.style.getPropertyValue("-webkit-text-stroke"),
          textStrokePriority: element.style.getPropertyPriority(
            "-webkit-text-stroke"
          ),
          paintOrder: element.style.getPropertyValue("paint-order"),
          paintOrderPriority: element.style.getPropertyPriority("paint-order"),
          textShadow: element.style.getPropertyValue("text-shadow"),
          textShadowPriority: element.style.getPropertyPriority("text-shadow")
        });
      }
      const background = getBackgroundColor(element);
      const palette = getHighContrastPalette(background.color);
      element.style.setProperty(
        CONTRAST_COLOR_PROPERTY,
        palette.foreground,
        "important"
      );
      if (element.tagName === "A") {
        element.style.setProperty(
          CONTRAST_LINK_COLOR_PROPERTY,
          palette.foreground === "#000000" ? "#005fcc" : "#ffeb3b",
          "important"
        );
      }
      element.style.setProperty(
        CONTRAST_OUTLINE_PROPERTY,
        palette.outline,
        "important"
      );
      if (background.hasImage) {
        const fontSize = parseFloat(getComputedStyle(element).fontSize);
        const baseStrokeWidth = Math.max(2, Math.round(fontSize / 10));
        const strokeWidth = fontSize >= 20 ? Math.max(2, baseStrokeWidth * 0.8) : baseStrokeWidth;
        element.style.setProperty(
          "-webkit-text-stroke",
          `${strokeWidth}px var(--a11y-high-contrast-outline-color, #000)`,
          "important"
        );
        element.style.setProperty("paint-order", "stroke fill", "important");
        element.style.setProperty("text-shadow", "none", "important");
      } else {
        element.style.setProperty(
          "-webkit-text-stroke",
          "0 transparent",
          "important"
        );
        element.style.setProperty("text-shadow", "none", "important");
      }
      element.style.setProperty("border-color", palette.foreground, "important");
    }
    function isNearViewport(element) {
      const bounds = element.getBoundingClientRect();
      if (bounds.width <= 0 || bounds.height <= 0) return false;
      const buffer = 300;
      return bounds.bottom >= -buffer && bounds.top <= window.innerHeight + buffer && bounds.right >= -buffer && bounds.left <= window.innerWidth + buffer;
    }
    function refreshVisible() {
      const mode = getState2().contrast;
      if (mode === "dark" || mode === "light") {
        adjustSurfaces(mode);
        return;
      }
      if (mode !== "high") return;
      imageSamplesForApply = /* @__PURE__ */ new Map();
      const root = document.documentElement;
      const highContrastWasActive = root.classList.contains("a11y-contrast-high");
      if (highContrastWasActive) root.classList.remove("a11y-contrast-high");
      try {
        document.querySelectorAll(CONTRAST_TARGETS).forEach((element) => {
          if (isNearViewport(element)) processElement(element);
        });
      } finally {
        if (highContrastWasActive) root.classList.add("a11y-contrast-high");
      }
    }
    function scheduleRefresh() {
      if (refreshTimer !== null) return;
      refreshTimer = window.setTimeout(() => {
        refreshTimer = null;
        refreshVisible();
      }, 150);
    }
    function startWatching() {
      if (watching || typeof window === "undefined" || typeof MutationObserver === "undefined" || !document.body) {
        return;
      }
      watching = true;
      window.addEventListener("scroll", scheduleRefresh, {
        passive: true,
        capture: true
      });
      window.addEventListener("resize", scheduleRefresh);
      window.addEventListener("load", scheduleRefresh, true);
      observer = new MutationObserver((records) => {
        const widgetRoot = document.getElementById(CONFIG.widgetId);
        const isWithinWidget = (node) => widgetRoot !== null && widgetRoot.contains(node);
        const hasPageMutation = records.some((record) => {
          if (isWithinWidget(record.target)) return false;
          const changedNodes = [
            ...Array.from(record.addedNodes),
            ...Array.from(record.removedNodes)
          ];
          return changedNodes.length === 0 || !changedNodes.every(isWithinWidget);
        });
        if (hasPageMutation) scheduleRefresh();
      });
      observer.observe(document.body, { childList: true, subtree: true });
    }
    function stopWatching() {
      if (watching && typeof window !== "undefined") {
        window.removeEventListener("scroll", scheduleRefresh, true);
        window.removeEventListener("resize", scheduleRefresh);
        window.removeEventListener("load", scheduleRefresh, true);
      }
      watching = false;
      observer?.disconnect();
      observer = null;
      if (refreshTimer !== null && typeof window !== "undefined") {
        window.clearTimeout(refreshTimer);
      }
      refreshTimer = null;
    }
    function apply() {
      const contrastMode = getState2().contrast;
      if (contrastMode === "dark" || contrastMode === "light") {
        restore();
        adjustSurfaces(contrastMode);
        startWatching();
        return;
      }
      if (contrastMode !== "high") {
        restore();
        return;
      }
      restoreSurfaces();
      startWatching();
      const root = document.documentElement;
      const highContrastWasActive = root.classList.contains("a11y-contrast-high");
      if (highContrastWasActive) root.classList.remove("a11y-contrast-high");
      originals.forEach((original, element) => {
        if (element.isConnected) restoreElement(element, original);
        else originals.delete(element);
      });
      imageSamplesForApply = /* @__PURE__ */ new Map();
      try {
        document.querySelectorAll(CONTRAST_TARGETS).forEach(processElement);
      } finally {
        if (highContrastWasActive) root.classList.add("a11y-contrast-high");
      }
    }
    return { apply, restore };
  }
  var CONTRAST_TARGETS, CONTRAST_COLOR_PROPERTY, CONTRAST_LINK_COLOR_PROPERTY, CONTRAST_OUTLINE_PROPERTY, TEXT_CONTAINER_TAGS;
  var init_contrast = __esm({
    "src/features/contrast.ts"() {
      "use strict";
      init_config();
      CONTRAST_TARGETS = `body, body > :not(#${CONFIG.widgetId}), body > :not(#${CONFIG.widgetId}) *`;
      CONTRAST_COLOR_PROPERTY = "--a11y-high-contrast-color";
      CONTRAST_LINK_COLOR_PROPERTY = "--a11y-high-contrast-link-color";
      CONTRAST_OUTLINE_PROPERTY = "--a11y-high-contrast-outline-color";
      TEXT_CONTAINER_TAGS = /* @__PURE__ */ new Set([
        "A",
        "BUTTON",
        "INPUT",
        "TEXTAREA",
        "SELECT",
        "LABEL",
        "OPTION",
        "P",
        "LI",
        "H1",
        "H2",
        "H3",
        "H4",
        "H5",
        "H6",
        "SPAN",
        "STRONG",
        "EM",
        "SMALL",
        "TD",
        "TH"
      ]);
    }
  });

  // src/styles/global.ts
  function buildGlobalCSS(state2, t2) {
    const txtScale = state2.textSize / 100;
    const lh = state2.lineHeight / 100;
    const wordSpacing = (state2.wordSpacing / 100 - 1) * 0.25;
    const fontFamilies = {
      system: "Arial, Helvetica, sans-serif",
      atkinson: '"Atkinson Hyperlegible", Arial, sans-serif',
      lexend: "Lexend, Arial, sans-serif",
      opendyslexic: '"OpenDyslexic", Arial, sans-serif'
    };
    const readingFontFamily = fontFamilies[state2.readingFont] || fontFamilies.system;
    const pageFilters = [];
    if (state2.profile === "vision") pageFilters.push("contrast(1.2)");
    if (state2.grayscale) pageFilters.push("grayscale(1)");
    if (state2.colorTheme === "sepia") pageFilters.push("sepia(0.35)");
    if (state2.colorTheme === "dark")
      pageFilters.push("invert(0.92) hue-rotate(180deg)");
    if (state2.colorTheme === "soft") pageFilters.push("saturate(0.72)");
    if (state2.reducedSaturation) pageFilters.push("saturate(0.55)");
    const pageFilter = pageFilters.join(" ") || "none";
    return `
/* ── A11y Widget Global Styles ─────────────────────────────── */

/* Text sizing & spacing on html */
html.a11y-active {
  font-size: ${Math.round(txtScale * 100) / 100 * 100}% !important;
}
${state2.lineHeight !== 100 ? `
html.a11y-active {
  line-height: ${lh} !important;
}
` : ""}

body:is(
    .a11y-profile-vision,
    .a11y-profile-motor,
    .a11y-keyboard-navigation
  )
  ${EXCLUDE}:focus-visible {
  outline: 3px solid #005fcc !important;
  outline-offset: 3px !important;
}

body ${EXCLUDE}[data-a11y-double-click-armed] {
  outline: 3px solid #ff6600 !important;
  outline-offset: 3px !important;
}

${state2.strongFocusRing ? `
body ${EXCLUDE}:focus-visible {
  outline: 4px solid #ff6600 !important;
  outline-offset: 4px !important;
}` : ""}

${state2.largeCursor ? `
body ${EXCLUDE},
body ${EXCLUDE} * {
  cursor: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'%3E%3Cpath d='M8 3v34l9-9 7 15 7-3-7-15h14z' fill='white' stroke='black' stroke-width='3' stroke-linejoin='round'/%3E%3C/svg%3E") 8 3, auto !important;
}` : ""}

${state2.targetSpacing ? `
body ${EXCLUDE}:is(${INTERACTIVE_TARGETS}) {
  margin: 0.25em !important;
}` : ""}

/* ── Profiles ──────────────────────────────────────────────── */

/* Page filters remain limited to page content. */
html.a11y-page-filter body > :not(#a11y-widget-root) {
  filter: ${pageFilter};
}

/* Dyslexia */
body.a11y-profile-dyslexie${EXCLUDE},
body.a11y-profile-dyslexie ${EXCLUDE} {
  font-family: ${readingFontFamily} !important;
  word-spacing: ${wordSpacing}em !important;
  line-height: ${lh} !important;
  text-align: left !important;
}

${state2.largeTargets && state2.profile !== "motor" ? `
/* Larger targets – keep the standalone setting independent of Motor. */
body.a11y-large-targets ${EXCLUDE}:is(${LARGE_CONTROL_TARGETS}):not(
    input[type="checkbox"]
  ):not(input[type="radio"]):not(input[type="hidden"]):not(a[href]):not(
    [role="link"]
  ) {
  box-sizing: border-box !important;
  min-block-size: 48px !important;
  min-inline-size: 48px !important;
  touch-action: manipulation !important;
}
body.a11y-large-targets ${EXCLUDE}:is(a[href], [role="link"]) {
  padding-block: max(0.75em, 12px) !important;
  padding-inline: max(0.5em, 8px) !important;
  touch-action: manipulation !important;
}
` : ""}

/* Motor – enlarge detected page targets without changing the widget shadow DOM. */
${MOTOR_TARGET_SCOPE} [data-a11y-target="block"]:not(#a11y-widget-root),
${MOTOR_TARGET_SCOPE} [data-a11y-target="inline-box"]:not(#a11y-widget-root) {
  box-sizing: border-box !important;
  min-height: 48px !important;
  min-width: 48px !important;
  padding: 12px 18px !important;
  font-size: max(1.15em, 18px) !important;
  line-height: 1.3 !important;
  margin: 4px !important;
  max-width: 100% !important;
  overflow: visible !important;
  white-space: normal !important;
}
${MOTOR_TARGET_SCOPE} [data-a11y-target="inline-box"]:not(#a11y-widget-root) {
  display: inline-flex !important;
  align-items: center !important;
}
${MOTOR_TARGET_SCOPE} [data-a11y-target="inline"]:not(#a11y-widget-root) {
  display: inline !important;
  padding: 0.3em 0.25em !important;
  box-decoration-break: clone !important;
  -webkit-box-decoration-break: clone !important;
  font-size: 1.15em !important;
  font-weight: 700 !important;
  text-decoration: underline !important;
  text-decoration-thickness: 2px !important;
  text-underline-offset: 3px !important;
}
${MOTOR_TARGET_SCOPE} [data-a11y-target="check"]:not(#a11y-widget-root) {
  width: 28px !important;
  height: 28px !important;
  min-width: 28px !important;
  margin: 8px !important;
  cursor: pointer !important;
  accent-color: #005fcc !important;
}
${MOTOR_TARGET_SCOPE} :is(
    label[data-a11y-target="block"],
    label[data-a11y-target="inline"],
    label[data-a11y-target="inline-box"]
  )
  :is(input[type="checkbox"], input[type="radio"]) {
  width: 28px !important;
  height: 28px !important;
  min-width: 28px !important;
  margin: 8px !important;
  cursor: pointer !important;
  accent-color: #005fcc !important;
}
${MOTOR_TARGET_SCOPE} [data-a11y-target][data-a11y-icon-target="true"]:not(
    #a11y-widget-root
  ) {
  min-width: 48px !important;
  min-height: 48px !important;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
}
/* Cognitive */
body.a11y-profile-kognitiv${EXCLUDE},
body.a11y-profile-kognitiv${EXCLUDE} *:not(#a11y-widget-root) {
  font-family: ${readingFontFamily} !important;
  line-height: ${lh} !important;
}
body.a11y-profile-kognitiv ${EXCLUDE} img {
  max-width: 100%;
  height: auto;
}

/* Epilepsy – kill animations */
/* animation: none stops animations completely (no animationend fires).
 * transition-duration stays at 0.001s so transitionend handlers still run.
 */
body.a11y-profile-epilepsie > :not(#a11y-widget-root),
body.a11y-profile-epilepsie > :not(#a11y-widget-root) *,
body.a11y-profile-epilepsie > :not(#a11y-widget-root) *::before,
body.a11y-profile-epilepsie > :not(#a11y-widget-root) *::after,
body.a11y-profile-epilepsie > :not(#a11y-widget-root) *::marker {
  animation: none !important;
  transition-duration: 0.001s !important;
  transition-delay: 0s !important;
  scroll-behavior: auto !important;
}
body.a11y-profile-epilepsie > :not(#a11y-widget-root) video,
body.a11y-profile-epilepsie > :not(#a11y-widget-root) iframe {
  animation: none !important;
}
/* Neutralize parallax and scrolling effects under epilepsy profile */
body.a11y-profile-epilepsie ${EXCLUDE} :is([data-parallax], [class*="parallax"]) {
  background-attachment: scroll !important;
  transform: none !important;
}
/* Stop marquee/blink under epilepsy profile */
body.a11y-profile-epilepsie ${EXCLUDE} marquee,
body.a11y-profile-epilepsie ${EXCLUDE} blink {
  animation: none !important;
  scroll-behavior: auto !important;
}

@media (prefers-reduced-motion: reduce) {
  body > :not(#a11y-widget-root),
  body > :not(#a11y-widget-root) *,
  body > :not(#a11y-widget-root) *::before,
  body > :not(#a11y-widget-root) *::after,
  body > :not(#a11y-widget-root) *::marker {
    animation: none !important;
    transition-duration: 0.001s !important;
    transition-delay: 0s !important;
    scroll-behavior: auto !important;
  }
}

/* ── Contrast modes ────────────────────────────────────────── */
html.a11y-contrast-dark {
  background-color: #000 !important;
  transition: none !important;
}
html.a11y-contrast-dark body {
  background-color: #000 !important;
  color: var(--a11y-high-contrast-color, #fff) !important;
  transition: none !important;
}
html.a11y-contrast-dark body > :not(#a11y-widget-root),
html.a11y-contrast-dark body > :not(#a11y-widget-root) * {
  color: var(--a11y-high-contrast-color, #fff) !important;
  border-color: var(--a11y-high-contrast-color, #fff) !important;
  transition: none !important;
}
html.a11y-contrast-dark body > :not(#a11y-widget-root) a {
  color: var(--a11y-high-contrast-link-color, #8ab4f8) !important;
}

html.a11y-contrast-light {
  background-color: #fff !important;
  transition: none !important;
}
html.a11y-contrast-light body {
  background-color: #fff !important;
  color: var(--a11y-high-contrast-color, #000) !important;
  transition: none !important;
}
html.a11y-contrast-light body > :not(#a11y-widget-root),
html.a11y-contrast-light body > :not(#a11y-widget-root) * {
  color: var(--a11y-high-contrast-color, #000) !important;
  border-color: var(--a11y-high-contrast-color, #000) !important;
  transition: none !important;
}
html.a11y-contrast-light body > :not(#a11y-widget-root) a {
  color: var(--a11y-high-contrast-link-color, #005fcc) !important;
}

html.a11y-contrast-high body {
  color: var(--a11y-high-contrast-color, #ff0) !important;
}
html.a11y-contrast-high body > :not(#a11y-widget-root),
html.a11y-contrast-high body > :not(#a11y-widget-root) * {
  color: var(--a11y-high-contrast-color, #ff0) !important;
  border-color: var(--a11y-high-contrast-color, #ff0) !important;
  box-shadow: none !important;
  filter: none !important;
}
html.a11y-contrast-high body ${EXCLUDE} a {
  color: var(--a11y-high-contrast-color, #0ff) !important;
  font-weight: 700 !important;
  text-decoration: underline !important;
  text-decoration-thickness: 3px !important;
  text-underline-offset: 3px !important;
}
html.a11y-contrast-high body > :not(#a11y-widget-root):focus-visible,
html.a11y-contrast-high body > :not(#a11y-widget-root) :focus-visible {
  outline: 4px solid var(--a11y-high-contrast-color, #ff0) !important;
  outline-offset: 3px !important;
}
html.a11y-contrast-high body > :not(#a11y-widget-root) ::placeholder {
  color: var(--a11y-high-contrast-color, #ff0) !important;
  opacity: 1 !important;
}
html.a11y-contrast-high body > :not(#a11y-widget-root) ::selection {
  background-color: #ff0 !important;
  color: #000 !important;
}

html.a11y-page-filter body > :not(#a11y-widget-root) {
  filter: ${pageFilter} !important;
}

/* ── Text alignment ────────────────────────────────────────── */
body.a11y-align-left ${EXCLUDE} *:not(img):not(picture):not(svg):not(video):not(canvas):not(iframe):not(object):not(embed):not(:has(img, picture, svg, video, canvas, iframe, object, embed)) {
  text-align: left !important;
}
body.a11y-align-center ${EXCLUDE} *:not(img):not(picture):not(svg):not(video):not(canvas):not(iframe):not(object):not(embed):not(:has(img, picture, svg, video, canvas, iframe, object, embed)) {
  text-align: center !important;
}

/* ── Link highlight ────────────────────────────────────────── */
html.a11y-link-highlight body${EXCLUDE} a,
html.a11y-link-highlight body${EXCLUDE} a * {
  color: #006b5f !important;
  font-weight: 650 !important;
  text-decoration: underline !important;
  text-decoration-thickness: 2px !important;
  text-underline-offset: 2px !important;
  background-color: transparent !important;
  border-bottom: none !important;
  padding-bottom: 0 !important;
  border-radius: 0 !important;
}
html.a11y-link-highlight.a11y-contrast-dark body${EXCLUDE} a,
html.a11y-link-highlight.a11y-contrast-dark body${EXCLUDE} a * {
  color: var(--a11y-high-contrast-link-color, #8ab4f8) !important;
}
html.a11y-link-highlight.a11y-contrast-light body${EXCLUDE} a,
html.a11y-link-highlight.a11y-contrast-light body${EXCLUDE} a * {
  color: var(--a11y-high-contrast-link-color, #005fcc) !important;
}
html.a11y-link-highlight.a11y-contrast-high body${EXCLUDE} a,
html.a11y-link-highlight.a11y-contrast-high body${EXCLUDE} a * {
  color: var(--a11y-high-contrast-link-color, #ffeb3b) !important;
}

/* ── Heading highlight ─────────────────────────────────────── */
body.a11y-heading-highlight ${EXCLUDE} h1,
body.a11y-heading-highlight ${EXCLUDE} h2,
body.a11y-heading-highlight ${EXCLUDE} h3,
body.a11y-heading-highlight ${EXCLUDE} h4,
body.a11y-heading-highlight ${EXCLUDE} h5,
body.a11y-heading-highlight ${EXCLUDE} h6 {
  border-left: 5px solid #ff6600 !important;
  background-color: rgba(255, 102, 0, 0.10) !important;
  padding: 8px 14px !important;
  margin: 12px 0 !important;
  border-radius: 0 8px 8px 0 !important;
}

body.a11y-reduce-distractions > :not(#a11y-widget-root),
body.a11y-reduce-distractions > :not(#a11y-widget-root) *,
body.a11y-reduce-distractions > :not(#a11y-widget-root) *::before,
body.a11y-reduce-distractions > :not(#a11y-widget-root) *::after {
  animation-duration: 0.001s !important;
  animation-delay: 0s !important;
  animation-iteration-count: 1 !important;
  animation-play-state: paused !important;
  transition-duration: 0.001s !important;
  scroll-behavior: auto !important;
}
body.a11y-hide-distractions ${EXCLUDE} :is(aside, [role="dialog"], [aria-modal="true"], [class*="cookie"], [class*="banner"], [class*="popup"], [class*="newsletter"], [class*="sidebar"]) {
  display: none !important;
}
body.a11y-reduce-distractions ${EXCLUDE} :is([data-parallax], [class*="parallax"]) {
  background-attachment: scroll !important;
  transform: none !important;
}
body.a11y-reduce-distractions ${EXCLUDE} :is([data-carousel], [class*="carousel"], [class*="slider"], [class*="swiper"], marquee, blink) {
  animation-play-state: paused !important;
  scroll-behavior: auto !important;
}
body.a11y-bionic ${EXCLUDE} .a11y-bionic-word strong {
  font-weight: 800 !important;
}
body.a11y-font-atkinson ${EXCLUDE} :is(p, li, blockquote, figcaption, td, th) {
  font-family: "Atkinson Hyperlegible", Arial, sans-serif !important;
}
body.a11y-font-lexend ${EXCLUDE} :is(p, li, blockquote, figcaption, td, th) {
  font-family: Lexend, Arial, sans-serif !important;
}
body.a11y-font-opendyslexic ${EXCLUDE} :is(p, li, blockquote, figcaption, td, th) {
  font-family: "OpenDyslexic", Arial, sans-serif !important;
}
body.a11y-background-cream {
  background-color: #f5f0df !important;
  color: #20252b !important;
}
body.a11y-background-cream ${EXCLUDE} * {
  color: #20252b !important;
}
body.a11y-background-cream ${EXCLUDE} :is(p, li, blockquote) {
  background-color: #f5f0df !important;
}
body.a11y-background-lightblue {
  background-color: #eaf4fb !important;
  color: #1c2833 !important;
}
body.a11y-background-lightblue ${EXCLUDE} * {
  color: #1c2833 !important;
}
body.a11y-background-lightblue ${EXCLUDE} :is(p, li, blockquote) {
  background-color: #eaf4fb !important;
}
body.a11y-word-spacing ${EXCLUDE} :is(p, li, blockquote, figcaption, td, th) {
  word-spacing: ${wordSpacing}em !important;
}
body.a11y-limit-width ${EXCLUDE} :is(p, li, blockquote, figcaption, td, th) {
  max-width: 60ch !important;
  margin-inline: auto !important;
}
body.a11y-highlight-paragraph ${EXCLUDE} :is(p, li, blockquote, figcaption, td, th):not([data-a11y-current-paragraph]) {
  opacity: 0.55 !important;
}
body.a11y-highlight-paragraph ${EXCLUDE} [data-a11y-current-paragraph] {
  background-color: rgba(255, 220, 80, 0.22) !important;
  outline: 2px solid rgba(120, 90, 0, 0.55) !important;
  outline-offset: 3px !important;
  opacity: 1 !important;
}
body.a11y-collapse-long ${EXCLUDE} p.a11y-collapsible:not([aria-expanded="true"]) {
  max-height: 7em !important;
  overflow: hidden !important;
  position: relative !important;
  padding-bottom: 1.7em !important;
  cursor: pointer;
}
body.a11y-collapse-long ${EXCLUDE} p.a11y-collapsible::after {
  content: "${t2("showMore")}";
  position: absolute;
  right: 0;
  bottom: 0;
  left: 0;
  padding: 6px 0 0;
  background: inherit;
  color: #004b9b;
  font-weight: 700;
  text-decoration: underline;
}
body.a11y-collapse-long ${EXCLUDE} p.a11y-collapsible[aria-expanded="true"]::after {
  content: "${t2("showLess")}";
}
body.a11y-collapse-long ${EXCLUDE} p.a11y-collapsible:focus-visible {
  outline: 3px solid #005fcc !important;
  outline-offset: 3px !important;
}
::highlight(a11y-speech) {
  background-color: #ffe66d;
  color: #111;
}

`;
  }
  var EXCLUDE, INTERACTIVE_TARGETS, LARGE_CONTROL_TARGETS, MOTOR_TARGET_SCOPE;
  var init_global = __esm({
    "src/styles/global.ts"() {
      "use strict";
      EXCLUDE = ":not(#a11y-widget-root)";
      INTERACTIVE_TARGETS = 'a[href], area[href], button, input, select, textarea, summary, [role="button"], [role="link"], [role="checkbox"], [role="radio"], [role="switch"], [role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"], [role="option"], [role="tab"], [role="slider"], [role="spinbutton"], [role="combobox"], [role="listbox"], [role="treeitem"], [onclick], [tabindex]:not([tabindex="-1"])';
      LARGE_CONTROL_TARGETS = 'button, input:not([type="checkbox"]):not([type="radio"]):not([type="hidden"]), select, textarea, summary, [role="button"], [role="checkbox"], [role="radio"], [role="switch"], [role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"], [role="option"], [role="tab"], [role="slider"], [role="spinbutton"], [role="combobox"], [role="listbox"], [role="treeitem"], [onclick], [tabindex]:not([tabindex="-1"])';
      MOTOR_TARGET_SCOPE = "body.a11y-profile-motor, body.a11y-large-targets";
    }
  });

  // src/styles/fonts.ts
  function ensureElement(tagName) {
    if (fontElement?.tagName.toLowerCase() !== tagName) {
      fontElement?.remove();
      fontElement = document.createElement(tagName);
      fontElement.id = FONT_STYLESHEET_ID;
      if (tagName === "link") {
        fontElement.rel = "stylesheet";
      }
      document.head.appendChild(fontElement);
    }
    return fontElement;
  }
  function updateReadingFontStylesheet(font) {
    if (font === "opendyslexic") {
      const style = ensureElement("style");
      style.textContent = OPEN_DYSLEXIC_FACES;
      return;
    }
    const href = GOOGLE_FONTS[font];
    if (!href) {
      clearReadingFontStylesheet();
      return;
    }
    const link = ensureElement("link");
    if (link.href !== href) link.href = href;
  }
  function clearReadingFontStylesheet() {
    fontElement?.remove();
    fontElement = null;
  }
  var FONT_STYLESHEET_ID, GOOGLE_FONTS, OPEN_DYSLEXIC_FACES, fontElement;
  var init_fonts = __esm({
    "src/styles/fonts.ts"() {
      FONT_STYLESHEET_ID = "a11y-reading-fonts";
      GOOGLE_FONTS = {
        atkinson: "https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&display=swap",
        lexend: "https://fonts.googleapis.com/css2?family=Lexend:wght@400;700&display=swap"
      };
      OPEN_DYSLEXIC_FACES = `
  @font-face {
    font-family: "OpenDyslexic";
    src: url("https://raw.githubusercontent.com/antijingoist/opendyslexic/master/compiled/OpenDyslexic-Regular.woff2") format("woff2");
    font-style: normal;
    font-weight: 400;
    font-display: swap;
  }
  @font-face {
    font-family: "OpenDyslexic";
    src: url("https://raw.githubusercontent.com/antijingoist/opendyslexic/master/compiled/OpenDyslexic-Bold.woff2") format("woff2");
    font-style: normal;
    font-weight: 700;
    font-display: swap;
  }
`;
      fontElement = null;
    }
  });

  // src/features/text-adjustments.ts
  function createGlobalStyles(getState2, t2, motion) {
    const contrast = createContrastAdjustments(getState2);
    const originalTextStyles = /* @__PURE__ */ new Map();
    let styleElement = null;
    function restoreTextStyles() {
      originalTextStyles.forEach((original, element) => {
        ["font-size", "line-height", "letter-spacing"].forEach((property) => {
          const value = original.inline[property];
          if (value)
            element.style.setProperty(
              property,
              value,
              original.priority[property]
            );
          else element.style.removeProperty(property);
        });
      });
      originalTextStyles.clear();
    }
    function applyTextAdjustments(root = document.body) {
      const state2 = getState2();
      const active = state2.textSize !== 100 || state2.lineHeight !== 100 || state2.letterSpacing !== 100;
      if (!active) {
        restoreTextStyles();
        return;
      }
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          const element = node.parentElement;
          if (!node.nodeValue?.trim() || !element || element.closest(`#${CONFIG.widgetId}, script, style, noscript`)) {
            return NodeFilter.FILTER_REJECT;
          }
          return NodeFilter.FILTER_ACCEPT;
        }
      });
      const textElements = /* @__PURE__ */ new Set();
      while (walker.nextNode()) {
        const parent = walker.currentNode.parentElement;
        if (parent instanceof HTMLElement) textElements.add(parent);
      }
      textElements.forEach((element) => {
        if (originalTextStyles.has(element)) return;
        const computed = getComputedStyle(element);
        let inheritedStyles;
        let ancestor = element.parentElement;
        while (ancestor && !inheritedStyles) {
          const original = originalTextStyles.get(ancestor);
          if (original)
            inheritedStyles = { original, computed: getComputedStyle(ancestor) };
          ancestor = ancestor.parentElement;
        }
        const inheritedOriginal = inheritedStyles?.original;
        const inheritedComputed = inheritedStyles?.computed;
        const currentFontSize = parseFloat(computed.fontSize) || inheritedOriginal?.fontSize || 16;
        const fontSize = inheritedOriginal && inheritedComputed && computed.fontSize === inheritedComputed.fontSize ? inheritedOriginal.fontSize : currentFontSize;
        const currentLineHeight = computed.lineHeight === "normal" ? fontSize * 1.5 : parseFloat(computed.lineHeight);
        const lineHeight = inheritedOriginal && inheritedComputed && computed.lineHeight === inheritedComputed.lineHeight ? inheritedOriginal.lineHeight : currentLineHeight;
        const currentLetterSpacing = computed.letterSpacing === "normal" ? 0 : parseFloat(computed.letterSpacing);
        const letterSpacing = inheritedOriginal && inheritedComputed && computed.letterSpacing === inheritedComputed.letterSpacing ? inheritedOriginal.letterSpacing : currentLetterSpacing;
        originalTextStyles.set(element, {
          fontSize,
          lineHeight: Number.isFinite(lineHeight) ? lineHeight : fontSize * 1.5,
          letterSpacing: Number.isFinite(letterSpacing) ? letterSpacing : 0,
          inline: {
            "font-size": element.style.getPropertyValue("font-size"),
            "line-height": element.style.getPropertyValue("line-height"),
            "letter-spacing": element.style.getPropertyValue("letter-spacing")
          },
          priority: {
            "font-size": element.style.getPropertyPriority("font-size"),
            "line-height": element.style.getPropertyPriority("line-height"),
            "letter-spacing": element.style.getPropertyPriority("letter-spacing")
          }
        });
      });
      originalTextStyles.forEach((original, element) => {
        element.style.setProperty(
          "font-size",
          `${original.fontSize * state2.textSize / 100}px`,
          "important"
        );
        if (state2.lineHeight === 100) {
          const value = original.inline["line-height"];
          if (value)
            element.style.setProperty(
              "line-height",
              value,
              original.priority["line-height"]
            );
          else element.style.removeProperty("line-height");
        } else {
          element.style.setProperty(
            "line-height",
            `${original.lineHeight * state2.lineHeight / 100}px`,
            "important"
          );
        }
        if (state2.letterSpacing === 100) {
          const value = original.inline["letter-spacing"];
          if (value) {
            element.style.setProperty(
              "letter-spacing",
              value,
              original.priority["letter-spacing"]
            );
          } else {
            element.style.removeProperty("letter-spacing");
          }
        } else {
          const spacing = original.letterSpacing + (state2.letterSpacing / 100 - 1) * 0.5 * original.fontSize;
          element.style.setProperty(
            "letter-spacing",
            `${Number(spacing.toFixed(2))}px`,
            "important"
          );
        }
      });
    }
    function ensureStyleElement() {
      if (!styleElement) {
        styleElement = document.createElement("style");
        styleElement.id = "a11y-global-styles";
        document.head.appendChild(styleElement);
      }
      return styleElement;
    }
    function apply() {
      const state2 = getState2();
      ensureStyleElement().textContent = buildGlobalCSS(state2, t2);
      updateReadingFontStylesheet(state2.readingFont);
      applyTextAdjustments();
      const htmlRoot = document.documentElement;
      htmlRoot.classList.toggle(
        "a11y-active",
        state2.textSize !== 100 || state2.lineHeight !== 100 || state2.letterSpacing !== 100
      );
      document.body.classList.remove(...PROFILE_CLASSES);
      if (state2.profile)
        document.body.classList.add(`a11y-profile-${state2.profile}`);
      document.body.classList.toggle("a11y-large-targets", state2.largeTargets);
      document.body.classList.toggle(
        "a11y-keyboard-navigation",
        state2.keyboardNavigation
      );
      htmlRoot.classList.remove(...CONTRAST_CLASSES);
      htmlRoot.classList.add(`a11y-contrast-${state2.contrast}`);
      htmlRoot.classList.toggle("a11y-link-highlight", !!state2.linkHighlight);
      htmlRoot.classList.toggle("a11y-grayscale", !!state2.grayscale);
      htmlRoot.classList.toggle(
        "a11y-page-filter",
        state2.profile === "vision" || state2.grayscale || ["soft", "sepia", "dark"].includes(state2.colorTheme) || state2.reducedSaturation
      );
      contrast.apply();
      document.body.classList.remove("a11y-align-left", "a11y-align-center");
      if (state2.textAlign !== "standard") {
        document.body.classList.add(`a11y-align-${state2.textAlign}`);
      }
      document.body.classList.toggle(
        "a11y-heading-highlight",
        !!state2.headingHighlight
      );
      document.body.classList.toggle("a11y-focus-mode", !!state2.focusMode);
      document.body.classList.toggle(
        "a11y-reduce-distractions",
        !!state2.reduceDistractions
      );
      document.body.classList.toggle(
        "a11y-hide-distractions",
        !!state2.hideDistractions
      );
      document.body.classList.toggle("a11y-bionic", !!state2.bionicReading);
      document.body.classList.toggle(
        "a11y-limit-width",
        !!state2.constrainLineWidth
      );
      document.body.classList.toggle(
        "a11y-highlight-paragraph",
        !!state2.highlightParagraph
      );
      document.body.classList.toggle(
        "a11y-font-atkinson",
        state2.readingFont === "atkinson"
      );
      document.body.classList.toggle(
        "a11y-font-lexend",
        state2.readingFont === "lexend"
      );
      document.body.classList.toggle(
        "a11y-font-opendyslexic",
        state2.readingFont === "opendyslexic"
      );
      document.body.classList.toggle(
        "a11y-word-spacing",
        state2.wordSpacing !== 100
      );
      document.body.classList.toggle(
        "a11y-background-cream",
        state2.colorTheme === "cream"
      );
      document.body.classList.toggle(
        "a11y-background-lightblue",
        state2.colorTheme === "lightblue"
      );
      document.body.classList.toggle(
        "a11y-collapse-long",
        !!state2.collapseLongParagraphs
      );
      htmlRoot.classList.remove("a11y-large-cursor");
      motion.applyGlobal();
    }
    function applyDynamic(root) {
      const state2 = getState2();
      if (state2.textSize === 100 && state2.lineHeight === 100 && state2.letterSpacing === 100)
        return;
      applyTextAdjustments(root);
    }
    return { apply, applyDynamic };
  }
  var PROFILE_CLASSES, CONTRAST_CLASSES;
  var init_text_adjustments = __esm({
    "src/features/text-adjustments.ts"() {
      "use strict";
      init_config();
      init_contrast();
      init_global();
      init_fonts();
      PROFILE_CLASSES = [
        "a11y-profile-vision",
        "a11y-profile-dyslexie",
        "a11y-profile-adhs",
        "a11y-profile-motor",
        "a11y-profile-kognitiv",
        "a11y-profile-epilepsie"
      ];
      CONTRAST_CLASSES = [
        "a11y-contrast-normal",
        "a11y-contrast-dark",
        "a11y-contrast-light",
        "a11y-contrast-high"
      ];
    }
  });

  // src/i18n/index.ts
  function isTranslationKey(value) {
    return typeof value === "string" && Object.prototype.hasOwnProperty.call(fallbackDictionary, value);
  }
  function t(key, params, language) {
    const dictionary = language && isLocaleCode(language) ? dictionariesByLocale[language] : void 0;
    const template = dictionary?.[key] ?? fallbackDictionary[key] ?? String(key);
    if (!params) return template;
    return template.replace(/\{(\w+)\}/g, (match, name) => {
      const value = params[name];
      return value === void 0 ? match : String(value);
    });
  }
  function applyTranslations(root, language = DEFAULT_LOCALE) {
    root.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.dataset.i18n;
      if (isTranslationKey(key))
        element.textContent = t(key, void 0, language);
    });
    attributeBindings.forEach(([dataAttribute, domAttribute]) => {
      root.querySelectorAll(`[${dataAttribute}]`).forEach((element) => {
        const key = element.getAttribute(dataAttribute);
        if (key !== null && isTranslationKey(key)) {
          element.setAttribute(domAttribute, t(key, void 0, language));
        }
      });
    });
  }
  var fallbackDictionary, dictionariesByLocale, attributeBindings;
  var init_i18n = __esm({
    "src/i18n/index.ts"() {
      "use strict";
      init_locales();
      fallbackDictionary = dictionaries[DEFAULT_LOCALE];
      dictionariesByLocale = dictionaries;
      attributeBindings = [
        ["data-i18n-label", "aria-label"],
        ["data-i18n-title", "title"],
        ["data-i18n-valuetext", "aria-valuetext"],
        ["data-i18n-placeholder", "placeholder"]
      ];
    }
  });

  // src/features/bionic-reading.ts
  function createBionicReading() {
    const originals = /* @__PURE__ */ new Map();
    function apply(root) {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          const parent = node.parentElement;
          if (!node.nodeValue?.trim() || !parent || parent.closest(EXCLUDED_TEXT_SELECTOR)) {
            return NodeFilter.FILTER_REJECT;
          }
          return NodeFilter.FILTER_ACCEPT;
        }
      });
      const textNodes = [];
      while (walker.nextNode()) {
        if (walker.currentNode instanceof Text)
          textNodes.push(walker.currentNode);
      }
      textNodes.forEach((textNode) => {
        const parts = textNode.nodeValue?.match(/\s+|[^\s]+/g);
        if (!parts || !textNode.parentNode) return;
        const container = document.createElement("span");
        container.className = "a11y-bionic-word";
        parts.forEach((part) => {
          if (/^\s+$/.test(part)) {
            container.appendChild(document.createTextNode(part));
            return;
          }
          const boldLength = Math.max(1, Math.ceil(part.length * 0.4));
          const bold = document.createElement("strong");
          bold.textContent = part.slice(0, boldLength);
          container.append(bold, document.createTextNode(part.slice(boldLength)));
        });
        originals.set(container, textNode);
        textNode.replaceWith(container);
      });
    }
    function restore() {
      originals.forEach((original, container) => {
        if (container.parentNode) container.replaceWith(original);
      });
      originals.clear();
    }
    return { apply, restore };
  }
  var EXCLUDED_TEXT_SELECTOR;
  var init_bionic_reading = __esm({
    "src/features/bionic-reading.ts"() {
      "use strict";
      init_config();
      EXCLUDED_TEXT_SELECTOR = `#${CONFIG.widgetId}, script, style, noscript, input, textarea, select, [contenteditable], a[href^="mailto:"], [id^="cloak"], [class*="cloak"], [data-email-cloak], .a11y-bionic-word, [aria-hidden="true"]`;
    }
  });

  // src/features/page-outline.ts
  function elementsMatching(root, selector) {
    const elements = [];
    if (root instanceof Element && root.matches(selector)) elements.push(root);
    const parent = root;
    if (typeof parent.querySelectorAll === "function") {
      elements.push(...parent.querySelectorAll(selector));
    }
    return elements;
  }
  function createPageOutline(outline, getState2, motion) {
    const headingSelector2 = "h1, h2, h3, h4, h5, h6";
    const outlineSelector = `${headingSelector2}, main, nav, search, footer, [role="search"]`;
    const generatedHeadingIds = /* @__PURE__ */ new Map();
    let intersectionObserver = null;
    let resizeHandler = null;
    let currentLink = null;
    function isVisible(element) {
      let current = element;
      while (current) {
        if (current.hasAttribute("hidden")) return false;
        const style = typeof getComputedStyle === "function" ? getComputedStyle(current) : null;
        if (style?.display === "none" || style?.visibility === "hidden")
          return false;
        current = current.parentElement;
      }
      return true;
    }
    function getEntryLabel(element) {
      const ariaLabel = element.getAttribute("aria-label")?.trim();
      if (ariaLabel) return ariaLabel;
      const labelledBy = element.getAttribute("aria-labelledby");
      if (labelledBy) {
        const label = labelledBy.split(/\s+/).map((id) => document.getElementById(id)?.textContent?.trim() ?? "").filter(Boolean).join(" ");
        if (label) return label;
      }
      const heading = /^H[1-6]$/.test(element.tagName);
      if (heading) return element.textContent?.trim() ?? "";
      const labels = {
        MAIN: "Main content",
        NAV: "Navigation",
        SEARCH: "Search",
        FOOTER: "Footer"
      };
      return labels[element.tagName] ?? "Search";
    }
    function clearCurrentLink() {
      currentLink?.removeAttribute("aria-current");
      currentLink?.classList.remove("current");
      currentLink = null;
    }
    function updateCurrentLink(headings, links) {
      if (!headings.length) {
        clearCurrentLink();
        return;
      }
      let activeHeading = null;
      let firstVisibleHeading = null;
      headings.forEach((heading) => {
        const bounds = heading.getBoundingClientRect();
        if (firstVisibleHeading === null && bounds.bottom > 0 && bounds.top < window.innerHeight) {
          firstVisibleHeading = heading;
        }
        if (bounds.top <= 1) activeHeading = heading;
      });
      activeHeading = activeHeading ?? firstVisibleHeading;
      const nextLink = activeHeading ? links.get(activeHeading) ?? null : null;
      if (nextLink === currentLink) return;
      clearCurrentLink();
      currentLink = nextLink;
      currentLink?.setAttribute("aria-current", "location");
      currentLink?.classList.add("current");
    }
    function stopTracking() {
      intersectionObserver?.disconnect();
      intersectionObserver = null;
      if (resizeHandler) window.removeEventListener("resize", resizeHandler);
      resizeHandler = null;
      clearCurrentLink();
    }
    function startTracking(headings, links) {
      if (typeof IntersectionObserver === "undefined") return;
      const observe = () => {
        intersectionObserver?.disconnect();
        const bottomInset = Math.max(0, window.innerHeight - 1);
        intersectionObserver = new IntersectionObserver(
          () => updateCurrentLink(headings, links),
          { rootMargin: `0px 0px -${bottomInset}px 0px`, threshold: 0 }
        );
        headings.forEach((heading) => intersectionObserver?.observe(heading));
      };
      resizeHandler = observe;
      window.addEventListener("resize", resizeHandler);
      observe();
    }
    function update() {
      outline.replaceChildren();
      outline.hidden = !getState2().summaryMode;
      if (!getState2().summaryMode) {
        stopTracking();
        generatedHeadingIds.forEach((originalId, heading) => {
          if (originalId === null && heading.id.startsWith("a11y-heading-")) {
            heading.removeAttribute("id");
          }
        });
        generatedHeadingIds.clear();
        return;
      }
      stopTracking();
      const headings = Array.from(
        document.querySelectorAll(outlineSelector)
      ).filter(
        (heading) => !heading.closest(`#${CONFIG.widgetId}`) && isVisible(heading) && getEntryLabel(heading)
      );
      const links = /* @__PURE__ */ new Map();
      headings.forEach((heading, index) => {
        if (!heading.id) {
          let id = `a11y-heading-${index + 1}`;
          while (document.getElementById(id)) id += "-x";
          generatedHeadingIds.set(heading, null);
          heading.id = id;
        }
        const link = document.createElement("a");
        link.href = `#${encodeURIComponent(heading.id)}`;
        link.textContent = getEntryLabel(heading);
        const level = /^H[1-6]$/.test(heading.tagName) ? Number(heading.tagName.slice(1)) : 1;
        link.style.paddingInlineStart = `${(level - 1) * 10}px`;
        link.addEventListener("click", (event) => {
          event.preventDefault();
          heading.scrollIntoView({
            behavior: motion.shouldReduceMotion() ? "auto" : "smooth",
            block: "start"
          });
          const hadTabIndex = heading.hasAttribute("tabindex");
          if (!hadTabIndex) heading.setAttribute("tabindex", "-1");
          heading.focus({ preventScroll: true });
          if (!hadTabIndex) {
            heading.addEventListener(
              "blur",
              () => heading.removeAttribute("tabindex"),
              { once: true }
            );
          }
        });
        links.set(heading, link);
        outline.appendChild(link);
      });
      updateCurrentLink(headings, links);
      startTracking(headings, links);
    }
    return { update };
  }
  function createCollapsibleParagraphs(getState2) {
    const originals = /* @__PURE__ */ new Map();
    function restore() {
      originals.forEach((original, paragraph) => {
        paragraph.classList.remove("a11y-collapsible");
        if (original.role === null) paragraph.removeAttribute("role");
        else paragraph.setAttribute("role", original.role);
        if (original.tabIndex === null) paragraph.removeAttribute("tabindex");
        else paragraph.setAttribute("tabindex", original.tabIndex);
        if (original.expanded === null)
          paragraph.removeAttribute("aria-expanded");
        else paragraph.setAttribute("aria-expanded", original.expanded);
      });
      originals.clear();
    }
    function update(root = document.body) {
      if (!getState2().collapseLongParagraphs) {
        restore();
        return;
      }
      elementsMatching(root, "p").forEach((paragraph) => {
        if (paragraph.closest(`#${CONFIG.widgetId}`) || originals.has(paragraph))
          return;
        if (paragraph.querySelector(
          "a, button, input, select, textarea, [tabindex]"
        ))
          return;
        if ((paragraph.textContent?.trim().split(/\s+/).length ?? 0) < 90) return;
        originals.set(paragraph, {
          role: paragraph.getAttribute("role"),
          tabIndex: paragraph.getAttribute("tabindex"),
          expanded: paragraph.getAttribute("aria-expanded")
        });
        paragraph.classList.add("a11y-collapsible");
        paragraph.setAttribute("role", "button");
        if (!paragraph.hasAttribute("tabindex"))
          paragraph.setAttribute("tabindex", "0");
        paragraph.setAttribute("aria-expanded", "false");
      });
    }
    function toggle(paragraph) {
      if (!paragraph || !paragraph.classList.contains("a11y-collapsible")) return;
      const expanded = paragraph.getAttribute("aria-expanded") === "true";
      paragraph.setAttribute("aria-expanded", String(!expanded));
    }
    return { update, restore, toggle };
  }
  var init_page_outline = __esm({
    "src/features/page-outline.ts"() {
      "use strict";
      init_config();
    }
  });

  // src/features/dynamic-content.ts
  function containsRelevantHeading(node) {
    const element = node instanceof Element ? node : node.parentElement;
    if (!element) return false;
    if (element.closest(widgetSelector)) return false;
    return element.matches(headingSelector) || element.closest(headingSelector) !== null || !!element.querySelector(headingSelector);
  }
  function hasHeadingChanges(records) {
    return records.some((record) => {
      if (record.target instanceof Element && record.target.closest(widgetSelector)) {
        return false;
      }
      return [
        ...record.type === "characterData" ? [record.target] : [],
        ...record.addedNodes,
        ...record.removedNodes
      ].some(containsRelevantHeading);
    });
  }
  function createDynamicContent({
    getState: getState2,
    motion,
    textAdjustments,
    bionic,
    collapsible,
    motorTargets,
    outline,
    readingTime
  }) {
    let bionicActive = false;
    let distractionsPaused = false;
    let summaryActive = false;
    let observer = null;
    let mutationFrame = null;
    const pendingMutationNodes = /* @__PURE__ */ new Set();
    const pendingHeadingUpdate = { value: false };
    let outlineFrame = null;
    let currentParagraph = null;
    let motorRefreshTimer = null;
    let motorRefreshListenersActive = false;
    function cancelOutlineUpdate() {
      if (outlineFrame === null) return;
      window.cancelAnimationFrame(outlineFrame);
      outlineFrame = null;
    }
    function scheduleOutlineUpdate() {
      if (outlineFrame !== null) return;
      outlineFrame = window.requestAnimationFrame(() => {
        outlineFrame = null;
        if (getState2().summaryMode) outline.update();
      });
    }
    function isWithinWidget(node) {
      const widget = document.getElementById(CONFIG.widgetId);
      return widget !== null && (node === widget || widget.contains(node));
    }
    function isBionicContent(node) {
      if (!(node instanceof Element)) return false;
      return node.matches(".a11y-bionic-word") || node.closest(".a11y-bionic-word") !== null;
    }
    function getPageElement(node) {
      if (isWithinWidget(node) || isBionicContent(node)) return null;
      if (node.nodeType === Node.ELEMENT_NODE) return node;
      if (node.nodeType === Node.TEXT_NODE) {
        const parent = node.parentElement;
        if (parent && !isWithinWidget(parent) && !isBionicContent(parent))
          return parent;
      }
      return null;
    }
    function processPendingMutations() {
      mutationFrame = null;
      const nodes = [...pendingMutationNodes];
      pendingMutationNodes.clear();
      const updateOutline = pendingHeadingUpdate.value;
      pendingHeadingUpdate.value = false;
      if (getState2().summaryMode && updateOutline) scheduleOutlineUpdate();
      if (!nodes.length) return;
      nodes.forEach((node) => {
        const element = getPageElement(node);
        if (!element) return;
        const current = getState2();
        if (current.profile === "motor" || current.largeTargets)
          motorTargets.update(element);
        if (current.textSize !== 100 || current.lineHeight !== 100 || current.letterSpacing !== 100) {
          textAdjustments.applyDynamic(element);
        }
        if (current.bionicReading) bionic.apply(element);
        if (motion.shouldReduceMotion()) {
          motion.pauseWithin(element);
          motion.pauseAnimationsWithin(element);
        }
        if (current.collapseLongParagraphs) collapsible.update(element);
      });
      readingTime.schedule();
    }
    function scheduleMutationProcessing(records) {
      records.forEach((record) => {
        if (record.target instanceof Element && isWithinWidget(record.target))
          return;
        const addedNodes = Array.from(record.addedNodes);
        const removedNodes = Array.from(record.removedNodes);
        const isBionicReplacement = addedNodes.length > 0 && addedNodes.every(isBionicContent) && removedNodes.every((node) => node.nodeType === Node.TEXT_NODE);
        if (isBionicReplacement) return;
        const changedNodes = record.type === "characterData" ? [record.target] : [...addedNodes, ...removedNodes];
        const pageNodes = changedNodes.map(getPageElement).filter((node) => node !== null);
        if (!pageNodes.length) return;
        pageNodes.forEach((node) => pendingMutationNodes.add(node));
        pendingHeadingUpdate.value || (pendingHeadingUpdate.value = hasHeadingChanges([record]));
      });
      if (pendingMutationNodes.size && mutationFrame === null) {
        mutationFrame = window.requestAnimationFrame(processPendingMutations);
      }
    }
    function cancelMutationProcessing() {
      if (mutationFrame !== null) window.cancelAnimationFrame(mutationFrame);
      mutationFrame = null;
      pendingMutationNodes.clear();
      pendingHeadingUpdate.value = false;
    }
    function scheduleMotorRefresh() {
      const state2 = getState2();
      if (state2.profile !== "motor" && !state2.largeTargets || motorRefreshTimer !== null)
        return;
      motorRefreshTimer = window.setTimeout(() => {
        motorRefreshTimer = null;
        const current = getState2();
        if (current.profile === "motor" || current.largeTargets)
          motorTargets.update(document.body);
      }, 150);
    }
    function startMotorRefreshListeners() {
      if (motorRefreshListenersActive) return;
      motorRefreshListenersActive = true;
      window.addEventListener("scroll", scheduleMotorRefresh, { passive: true });
      window.addEventListener("load", scheduleMotorRefresh, true);
    }
    function stopMotorRefreshListeners() {
      if (motorRefreshTimer !== null) {
        window.clearTimeout(motorRefreshTimer);
        motorRefreshTimer = null;
      }
      if (!motorRefreshListenersActive) return;
      motorRefreshListenersActive = false;
      window.removeEventListener("scroll", scheduleMotorRefresh);
      window.removeEventListener("load", scheduleMotorRefresh, true);
    }
    function updateParagraphHighlight(target) {
      const state2 = getState2();
      if (!state2.highlightParagraph || !(target instanceof Element)) {
        currentParagraph?.removeAttribute("data-a11y-current-paragraph");
        currentParagraph = null;
        return;
      }
      const next = target.closest(CONFIG.textSelectors);
      if (!next || next.closest(`#${CONFIG.widgetId}`)) {
        currentParagraph?.removeAttribute("data-a11y-current-paragraph");
        currentParagraph = null;
        return;
      }
      if (next === currentParagraph) return;
      currentParagraph?.removeAttribute("data-a11y-current-paragraph");
      currentParagraph = next;
      currentParagraph.setAttribute("data-a11y-current-paragraph", "true");
    }
    function update() {
      const state2 = getState2();
      const shouldMarkMotorTargets = state2.profile === "motor" || state2.largeTargets;
      if (shouldMarkMotorTargets) {
        startMotorRefreshListeners();
        motorTargets.update(document.body);
      } else {
        stopMotorRefreshListeners();
        motorTargets.restore();
      }
      if (state2.bionicReading && !bionicActive) {
        bionic.apply(document.body);
        bionicActive = true;
      } else if (!state2.bionicReading && bionicActive) {
        bionic.restore();
        bionicActive = false;
      }
      const reduceMotion = motion.shouldReduceMotion();
      if (reduceMotion && !distractionsPaused) {
        motion.pauseWithin(document);
        motion.pauseAnimationsWithin(document);
        distractionsPaused = true;
      } else if (!reduceMotion && distractionsPaused) {
        motion.resume();
        distractionsPaused = false;
      }
      const shouldObserve = state2.bionicReading || reduceMotion || state2.readingTime || state2.collapseLongParagraphs || state2.summaryMode || shouldMarkMotorTargets;
      if (shouldObserve && !observer) {
        observer = new MutationObserver(scheduleMutationProcessing);
        observer.observe(document.body, {
          childList: true,
          characterData: true,
          subtree: true
        });
      } else if (!shouldObserve && observer) {
        observer.disconnect();
        observer = null;
        cancelMutationProcessing();
        cancelOutlineUpdate();
      }
      collapsible.update(document.body);
      if (state2.summaryMode !== summaryActive) {
        summaryActive = state2.summaryMode;
        if (!summaryActive) cancelOutlineUpdate();
        outline.update();
      }
      if (!state2.highlightParagraph && currentParagraph) {
        currentParagraph.removeAttribute("data-a11y-current-paragraph");
        currentParagraph = null;
      }
    }
    return {
      update,
      updateParagraphHighlight,
      getCurrentParagraph: () => currentParagraph
    };
  }
  var headingSelector, widgetSelector;
  var init_dynamic_content = __esm({
    "src/features/dynamic-content.ts"() {
      "use strict";
      init_config();
      headingSelector = "h1, h2, h3, h4, h5, h6";
      widgetSelector = `#${CONFIG.widgetId}`;
    }
  });

  // src/features/focus-mode.ts
  function createFocusMode(overlay) {
    function clear() {
      overlay.classList.remove("visible");
      overlay.style.removeProperty("--focus-mask-top");
      overlay.style.removeProperty("--focus-mask-bottom");
    }
    function update(top, height) {
      overlay.style.setProperty("--focus-mask-top", `${top}px`);
      overlay.style.setProperty("--focus-mask-bottom", `${top + height}px`);
      overlay.classList.add("visible");
    }
    return { update, clear };
  }
  var init_focus_mode = __esm({
    "src/features/focus-mode.ts"() {
      "use strict";
    }
  });

  // src/features/keyboard-navigation.ts
  function createKeyboardNavigation() {
    const enhanced = /* @__PURE__ */ new Map();
    let observer = null;
    let enabled = false;
    function isMarkedInteractive(element) {
      const role = element.getAttribute("role")?.trim().toLowerCase().split(/\s+/)[0] ?? null;
      const original = enhanced.get(element);
      if (original?.assignedRole === role && !element.hasAttribute("onclick")) {
        return false;
      }
      if (role && role !== "button" && role !== "link") return false;
      return element.hasAttribute("onclick") || role === "button" || role === "link";
    }
    function isDisabled(element) {
      return element.hasAttribute("disabled") || element.getAttribute("aria-disabled") === "true";
    }
    function enhance(element) {
      if (enhanced.has(element) || element.hasAttribute("tabindex") || element.matches(NATIVE_CONTROL_SELECTOR) || element.closest(`#${CONFIG.widgetId}`) || isDisabled(element) || !isMarkedInteractive(element)) {
        return;
      }
      const originalRole = element.getAttribute("role");
      const assignedRole = originalRole === null || !originalRole.trim() ? "button" : null;
      if (assignedRole) element.setAttribute("role", assignedRole);
      element.setAttribute("tabindex", "0");
      const keydown = (event) => {
        if (event.target !== element || isDisabled(element)) {
          return;
        }
        const role = element.getAttribute("role");
        if (event.key === "Enter") {
          event.preventDefault();
          if (!event.repeat) element.click();
        } else if (role === "button" && event.key === " ") {
          event.preventDefault();
        }
      };
      const keyup = (event) => {
        if (event.target === element && event.key === " " && element.getAttribute("role") === "button" && !isDisabled(element)) {
          event.preventDefault();
          element.click();
        }
      };
      element.addEventListener("keydown", keydown);
      element.addEventListener("keyup", keyup);
      enhanced.set(element, {
        originalRole,
        assignedRole,
        keydown,
        keyup
      });
    }
    function scan(root) {
      if (root !== document.body) enhance(root);
      root.querySelectorAll(CUSTOM_CONTROL_SELECTOR).forEach(enhance);
    }
    function restore(element) {
      const original = enhanced.get(element);
      if (!original) return;
      element.removeEventListener("keydown", original.keydown);
      element.removeEventListener("keyup", original.keyup);
      if (element.getAttribute("tabindex") === "0") {
        element.removeAttribute("tabindex");
      }
      if (original.assignedRole && element.getAttribute("role") === original.assignedRole) {
        if (original.originalRole === null) element.removeAttribute("role");
        else element.setAttribute("role", original.originalRole);
      }
      enhanced.delete(element);
    }
    function restoreTree(root) {
      enhanced.forEach((_original, element) => {
        if (element === root || root.contains(element)) restore(element);
      });
    }
    function setEnabled(nextEnabled) {
      if (enabled === nextEnabled) return;
      enabled = nextEnabled;
      if (!enabled) {
        observer?.disconnect();
        observer = null;
        enhanced.forEach((_original, element) => restore(element));
        return;
      }
      scan(document.body);
      observer = new MutationObserver((records) => {
        records.forEach((record) => {
          if (record.type === "attributes" && record.target instanceof HTMLElement) {
            const element = record.target;
            if (enhanced.has(element) && (!isMarkedInteractive(element) || isDisabled(element))) {
              restore(element);
            } else {
              enhance(element);
            }
            return;
          }
          record.removedNodes.forEach((node) => {
            if (node instanceof HTMLElement) restoreTree(node);
          });
          record.addedNodes.forEach((node) => {
            if (node instanceof HTMLElement) scan(node);
          });
        });
      });
      observer.observe(document.body, {
        attributes: true,
        attributeFilter: ["aria-disabled", "disabled", "onclick", "role"],
        childList: true,
        subtree: true
      });
    }
    return { setEnabled };
  }
  var CUSTOM_CONTROL_SELECTOR, NATIVE_CONTROL_SELECTOR;
  var init_keyboard_navigation = __esm({
    "src/features/keyboard-navigation.ts"() {
      "use strict";
      init_config();
      CUSTOM_CONTROL_SELECTOR = '[onclick], [role="button"], [role="link"]';
      NATIVE_CONTROL_SELECTOR = 'a[href], button, input, select, textarea, summary, audio[controls], video[controls], [contenteditable]:not([contenteditable="false"])';
    }
  });

  // src/features/motor-targets.ts
  function createMotorTargets(getState2) {
    const markedElements = /* @__PURE__ */ new Set();
    let originalMarkers = /* @__PURE__ */ new WeakMap();
    let pendingElements = [];
    let pendingIndex = 0;
    const pendingSet = /* @__PURE__ */ new Set();
    let batchFrame = null;
    function isEnabled() {
      const state2 = getState2();
      return state2.profile === "motor" || state2.largeTargets;
    }
    function restoreElement(element) {
      const original = originalMarkers.get(element);
      if (!original) return;
      if (original.target === null) element.removeAttribute(TARGET_ATTRIBUTE);
      else element.setAttribute(TARGET_ATTRIBUTE, original.target);
      if (original.icon === null) element.removeAttribute(ICON_ATTRIBUTE);
      else element.setAttribute(ICON_ATTRIBUTE, original.icon);
      originalMarkers.delete(element);
      markedElements.delete(element);
    }
    function cancelBatch() {
      if (batchFrame !== null) {
        window.cancelAnimationFrame(batchFrame);
        batchFrame = null;
      }
      pendingElements = [];
      pendingIndex = 0;
      pendingSet.clear();
    }
    function restore() {
      cancelBatch();
      markedElements.forEach(restoreElement);
      markedElements.clear();
      originalMarkers = /* @__PURE__ */ new WeakMap();
    }
    function isVisible(element, style) {
      if (style.display === "none" || style.visibility === "hidden") return false;
      const bounds = element.getBoundingClientRect();
      return bounds.width > 0 && bounds.height > 0;
    }
    function isCheckControl(element) {
      if (element.tagName !== "INPUT") return false;
      const type = element.getAttribute("type")?.toLowerCase();
      return type === "checkbox" || type === "radio";
    }
    function isIconOnly(element) {
      if (element.tagName !== "BUTTON" && element.tagName !== "A") return false;
      return !element.textContent?.trim() && !!element.querySelector("svg, img");
    }
    function unmark(element) {
      restoreElement(element);
    }
    function processElement(element) {
      if (element.closest(WIDGET_SELECTOR)) {
        unmark(element);
        return;
      }
      const markedAncestor = element.closest(`[${TARGET_ATTRIBUTE}]`);
      if (markedAncestor && markedAncestor !== element) {
        unmark(element);
        return;
      }
      const style = getComputedStyle(element);
      const isSemanticControl = element.matches(INTERACTIVE_SELECTOR);
      const hasPointerCursor = element.matches(POINTER_SCAN_SELECTOR) && style.cursor === "pointer";
      if (!isSemanticControl && !hasPointerCursor) {
        unmark(element);
        return;
      }
      if (!isVisible(element, style)) {
        unmark(element);
        return;
      }
      if (originalMarkers.has(element)) return;
      let target;
      if (isCheckControl(element)) {
        target = "check";
      } else if (style.display === "inline") {
        target = element.closest(TEXT_FLOW_SELECTOR) ? "inline" : "inline-box";
      } else {
        target = "block";
      }
      originalMarkers.set(element, {
        target: element.getAttribute(TARGET_ATTRIBUTE),
        icon: element.getAttribute(ICON_ATTRIBUTE)
      });
      markedElements.add(element);
      element.setAttribute(TARGET_ATTRIBUTE, target);
      if (isIconOnly(element)) element.setAttribute(ICON_ATTRIBUTE, "true");
      else element.removeAttribute(ICON_ATTRIBUTE);
    }
    function scheduleBatch() {
      if (batchFrame !== null) return;
      batchFrame = window.requestAnimationFrame(() => {
        batchFrame = null;
        if (!isEnabled()) {
          restore();
          return;
        }
        const end = Math.min(pendingIndex + BATCH_SIZE, pendingElements.length);
        while (pendingIndex < end) {
          const element = pendingElements[pendingIndex];
          pendingIndex += 1;
          pendingSet.delete(element);
          processElement(element);
        }
        if (pendingIndex < pendingElements.length) {
          scheduleBatch();
        } else {
          pendingElements = [];
          pendingIndex = 0;
          pendingSet.clear();
        }
      });
    }
    function collectCandidates(root) {
      const candidates = /* @__PURE__ */ new Set();
      if (root.nodeType === Node.ELEMENT_NODE && root.matches(CANDIDATE_SELECTOR)) {
        candidates.add(root);
      }
      const queryRoot = root;
      if (typeof queryRoot.querySelectorAll === "function") {
        queryRoot.querySelectorAll(CANDIDATE_SELECTOR).forEach((element) => candidates.add(element));
      }
      return [...candidates];
    }
    function update(root = document.body) {
      if (!isEnabled()) {
        restore();
        return;
      }
      const candidates = collectCandidates(root);
      const batchInProgress = batchFrame !== null || pendingIndex < pendingElements.length;
      if (!batchInProgress && candidates.length <= BATCH_THRESHOLD) {
        candidates.forEach(processElement);
        return;
      }
      candidates.forEach((element) => {
        if (pendingSet.has(element)) return;
        pendingSet.add(element);
        pendingElements.push(element);
      });
      scheduleBatch();
    }
    return { update, restore };
  }
  var INTERACTIVE_SELECTOR, POINTER_SCAN_SELECTOR, CANDIDATE_SELECTOR, TEXT_FLOW_SELECTOR, TARGET_ATTRIBUTE, ICON_ATTRIBUTE, WIDGET_SELECTOR, BATCH_THRESHOLD, BATCH_SIZE;
  var init_motor_targets = __esm({
    "src/features/motor-targets.ts"() {
      "use strict";
      init_config();
      INTERACTIVE_SELECTOR = [
        "a[href]",
        "button",
        'input:not([type="hidden"])',
        "select",
        "textarea",
        "summary",
        "label",
        '[role="button"]',
        '[role="link"]',
        '[role="tab"]',
        '[role="menuitem"]',
        '[role="option"]',
        '[role="switch"]',
        '[role="checkbox"]',
        '[role="radio"]',
        '[tabindex]:not([tabindex="-1"])',
        "[onclick]",
        '[contenteditable="true"]'
      ].join(", ");
      POINTER_SCAN_SELECTOR = "div, span, li, img, svg, p, td, figure";
      CANDIDATE_SELECTOR = `${INTERACTIVE_SELECTOR}, ${POINTER_SCAN_SELECTOR}`;
      TEXT_FLOW_SELECTOR = "p, li, td, th, dd, blockquote, figcaption, h1, h2, h3, h4, h5, h6, label";
      TARGET_ATTRIBUTE = "data-a11y-target";
      ICON_ATTRIBUTE = "data-a11y-icon-target";
      WIDGET_SELECTOR = `#${CONFIG.widgetId}`;
      BATCH_THRESHOLD = 500;
      BATCH_SIZE = 200;
    }
  });

  // src/features/dwell-click.ts
  function createDwellClick(getState2, doc = document, schedule = setTimeout, cancel = clearTimeout) {
    let enabled = false;
    let timer = null;
    let timerGeneration = 0;
    let pendingTarget = null;
    let activatedTarget = null;
    let startX = 0;
    let startY = 0;
    function clearPending() {
      timerGeneration++;
      if (timer !== null) cancel(timer);
      timer = null;
      pendingTarget = null;
    }
    function targetFromEvent(event) {
      const path = event.composedPath();
      if (path.some(
        (part) => part instanceof Element && part.matches(WIDGET_SELECTOR2)
      )) {
        return null;
      }
      for (const part of path) {
        if (!(part instanceof Element)) continue;
        const target = part.closest(CLICKABLE_SELECTOR);
        if (!target) continue;
        if (target.matches(":disabled, [aria-disabled='true']")) return null;
        return target;
      }
      return null;
    }
    function onPointerMove(event) {
      if (!enabled || event.pointerType !== "mouse" && event.pointerType !== "pen") {
        clearPending();
        return;
      }
      const target = targetFromEvent(event);
      if (!target) {
        clearPending();
        activatedTarget = null;
        return;
      }
      if (target !== activatedTarget && activatedTarget) activatedTarget = null;
      if (target === activatedTarget) return;
      const moved = Math.hypot(event.clientX - startX, event.clientY - startY) > 8;
      if (pendingTarget === target && !moved) return;
      clearPending();
      pendingTarget = target;
      startX = event.clientX;
      startY = event.clientY;
      const generation = ++timerGeneration;
      timer = schedule(() => {
        if (generation !== timerGeneration) return;
        timer = null;
        if (!enabled || !getState2().dwellClick || pendingTarget !== target || !target.isConnected || target.matches(":disabled, [aria-disabled='true']")) {
          clearPending();
          return;
        }
        pendingTarget = null;
        activatedTarget = target;
        target.click();
      }, getState2().dwellTime);
    }
    function onPointerDown(event) {
      clearPending();
      activatedTarget = targetFromEvent(event);
    }
    function setEnabled(nextEnabled) {
      if (enabled === nextEnabled) return;
      enabled = nextEnabled;
      if (enabled) {
        doc.addEventListener("pointermove", onPointerMove);
        doc.addEventListener("pointerdown", onPointerDown);
      } else {
        doc.removeEventListener("pointermove", onPointerMove);
        doc.removeEventListener("pointerdown", onPointerDown);
        clearPending();
        activatedTarget = null;
      }
    }
    return { setEnabled };
  }
  var CLICKABLE_SELECTOR, WIDGET_SELECTOR2;
  var init_dwell_click = __esm({
    "src/features/dwell-click.ts"() {
      "use strict";
      init_config();
      CLICKABLE_SELECTOR = 'a[href], button, [role="button"], [role="link"], [onclick]';
      WIDGET_SELECTOR2 = `#${CONFIG.widgetId}`;
    }
  });

  // src/features/click-guard.ts
  function createClickGuard(getState2, doc = document) {
    let enabled = false;
    let lastTarget = null;
    let lastClickAt = 0;
    let armedLink = null;
    let armedIndicator = null;
    let armedLinkAt = 0;
    let armedTimer = null;
    function clearArmedLink() {
      armedIndicator?.removeAttribute(ARMED_LINK_ATTRIBUTE);
      armedLink = null;
      armedIndicator = null;
      armedLinkAt = 0;
      if (armedTimer !== null) {
        doc.defaultView?.clearTimeout(armedTimer);
        armedTimer = null;
      }
    }
    function onClick(event) {
      if (!enabled || !getState2().doubleClickProtection || event.detail === 0 || event.button !== 0)
        return;
      const path = event.composedPath();
      if (path.some(
        (part) => part instanceof Element && part.matches(WIDGET_SELECTOR3)
      )) {
        clearArmedLink();
        return;
      }
      const source = path.find(
        (part) => part instanceof Element
      );
      const imageTarget = path.find(
        (part) => part instanceof Element && part.tagName === "IMG"
      ) ?? null;
      const linkTarget = source?.closest(LINK_SELECTOR) ?? null;
      const target = linkTarget ?? source?.closest(CLICKABLE_SELECTOR2) ?? imageTarget;
      if (!target || target.matches(":disabled, [aria-disabled='true']")) {
        clearArmedLink();
        return;
      }
      const now = Date.now();
      const imageInteraction = !linkTarget && imageTarget !== null && !target.matches(BUTTON_CONTROL_SELECTOR);
      if (linkTarget || imageInteraction) {
        if (target === armedLink && now - armedLinkAt >= 0 && now - armedLinkAt < DOUBLE_CLICK_WINDOW) {
          clearArmedLink();
          return;
        }
        clearArmedLink();
        armedLink = target;
        armedLinkAt = now;
        armedIndicator = target.tagName === "AREA" ? imageTarget ?? target : target;
        armedIndicator.setAttribute(ARMED_LINK_ATTRIBUTE, "");
        const view = doc.defaultView;
        if (view) {
          armedTimer = view.setTimeout(() => {
            if (armedLink === target) clearArmedLink();
          }, DOUBLE_CLICK_WINDOW);
        }
        event.preventDefault();
        event.stopImmediatePropagation();
        return;
      }
      clearArmedLink();
      if (target === lastTarget && now - lastClickAt >= 0 && now - lastClickAt < DOUBLE_CLICK_WINDOW) {
        event.preventDefault();
        event.stopImmediatePropagation();
        return;
      }
      lastTarget = target;
      lastClickAt = now;
    }
    function setEnabled(nextEnabled) {
      if (enabled === nextEnabled) return;
      enabled = nextEnabled;
      if (enabled) doc.addEventListener("click", onClick, true);
      else {
        doc.removeEventListener("click", onClick, true);
        lastTarget = null;
        lastClickAt = 0;
        clearArmedLink();
      }
    }
    return { setEnabled };
  }
  var CLICKABLE_SELECTOR2, LINK_SELECTOR, BUTTON_CONTROL_SELECTOR, WIDGET_SELECTOR3, DOUBLE_CLICK_WINDOW, ARMED_LINK_ATTRIBUTE;
  var init_click_guard = __esm({
    "src/features/click-guard.ts"() {
      "use strict";
      init_config();
      CLICKABLE_SELECTOR2 = 'a[href], button, input, select, textarea, [role="button"], [role="link"], [onclick]';
      LINK_SELECTOR = 'a[href], area[href], [role="link"]';
      BUTTON_CONTROL_SELECTOR = "button, input, select, textarea, [role='button']";
      WIDGET_SELECTOR3 = `#${CONFIG.widgetId}`;
      DOUBLE_CLICK_WINDOW = 1200;
      ARMED_LINK_ATTRIBUTE = "data-a11y-double-click-armed";
    }
  });

  // src/features/pomodoro.ts
  function formatTimer(seconds) {
    const minutes = Math.floor(seconds / 60).toString().padStart(2, "0");
    const remainder = Math.max(0, seconds % 60).toString().padStart(2, "0");
    return `${minutes}:${remainder}`;
  }
  function configuredDuration(phase, state2) {
    return phase === "focus" ? state2.pomodoroMinutes * 60 + state2.pomodoroSeconds : state2.breakMinutes * 60 + state2.breakSeconds;
  }
  function createPomodoro(elements, getState2, t2) {
    let interval = null;
    let audioContext = null;
    let deadline = 0;
    let remaining = configuredDuration("focus", getState2());
    let started = false;
    let phase = "focus";
    let noticeKey = null;
    function updateDisplay() {
      const text2 = `${formatTimer(remaining)} ${t2(phase)}`;
      elements.status.textContent = text2;
      elements.floatingText.textContent = text2;
      elements.floatingStatus.hidden = !getState2().pomodoroEnabled || !started;
      elements.floatingPauseButton.hidden = interval === null;
    }
    function prepareTone() {
      if (!getState2().timerSound) return false;
      const audioWindow = window;
      const AudioContextClass = window.AudioContext || audioWindow.webkitAudioContext;
      if (!AudioContextClass) {
        console.warn(
          "[accessibility-widget] Timer sound is unavailable: Web Audio is not supported."
        );
        return false;
      }
      try {
        if (!audioContext || audioContext.state === "closed") {
          audioContext = new AudioContextClass();
        }
        if (audioContext.state === "suspended") {
          void audioContext.resume().catch((error) => {
            console.warn(
              "[accessibility-widget] Could not resume timer audio.",
              error
            );
          });
        }
        return true;
      } catch (error) {
        console.warn(
          "[accessibility-widget] Could not prepare timer audio.",
          error
        );
        return false;
      }
    }
    function playTone() {
      if (!getState2().timerSound || !prepareTone() || !audioContext) return;
      try {
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();
        oscillator.type = "sine";
        oscillator.frequency.value = 660;
        gain.gain.setValueAtTime(0.12, audioContext.currentTime);
        gain.gain.exponentialRampToValueAtTime(
          1e-3,
          audioContext.currentTime + 0.35
        );
        oscillator.connect(gain);
        gain.connect(audioContext.destination);
        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.35);
      } catch (error) {
        console.warn("[accessibility-widget] Could not play timer sound.", error);
      }
    }
    function showNotice(key) {
      noticeKey = key;
      elements.noticeText.textContent = t2(key);
      elements.notice.hidden = false;
      elements.notice.classList.toggle(
        "assertive",
        !getState2().calmNotifications
      );
      elements.notice.setAttribute(
        "aria-live",
        getState2().calmNotifications ? "polite" : "assertive"
      );
      if (key !== "timerDurationRequired") playTone();
    }
    function start() {
      if (!getState2().pomodoroEnabled || interval) return;
      if (remaining <= 0) {
        remaining = configuredDuration(phase, getState2());
      }
      if (remaining <= 0) {
        showNotice("timerDurationRequired");
        return;
      }
      prepareTone();
      started = true;
      deadline = Date.now() + remaining * 1e3;
      interval = window.setInterval(() => {
        remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1e3));
        updateDisplay();
        if (remaining === 0) {
          const currentInterval = interval;
          if (currentInterval !== null) window.clearInterval(currentInterval);
          interval = null;
          showNotice(phase === "focus" ? "focusFinished" : "breakFinished");
          started = false;
          phase = phase === "focus" ? "break" : "focus";
          remaining = configuredDuration(phase, getState2());
          updateDisplay();
        }
      }, 1e3);
      updateDisplay();
    }
    function pause() {
      if (!interval) return;
      remaining = Math.max(0, Math.ceil((deadline - Date.now()) / 1e3));
      window.clearInterval(interval);
      interval = null;
      updateDisplay();
    }
    function reset() {
      if (interval) window.clearInterval(interval);
      interval = null;
      phase = "focus";
      remaining = configuredDuration("focus", getState2());
      started = false;
      noticeKey = null;
      elements.notice.hidden = true;
      updateDisplay();
    }
    function sync() {
      elements.controls.hidden = !getState2().pomodoroEnabled;
      if (!getState2().pomodoroEnabled && interval) pause();
      updateDisplay();
    }
    return {
      start,
      pause,
      reset,
      sync,
      updateDisplay,
      prepareTone,
      hideNotice: () => {
        noticeKey = null;
        elements.notice.hidden = true;
      },
      refreshText: () => {
        updateDisplay();
        if (!elements.notice.hidden && noticeKey)
          elements.noticeText.textContent = t2(noticeKey);
      },
      resetAfterSettingsChange: () => {
        if (!interval && phase === "focus") {
          remaining = configuredDuration("focus", getState2());
          updateDisplay();
        }
      }
    };
  }
  var init_pomodoro = __esm({
    "src/features/pomodoro.ts"() {
      "use strict";
    }
  });

  // src/features/reading-magnifier.ts
  function createReadingMagnifier(container, viewport, content, getState2) {
    let source = null;
    let clone = null;
    let sourceText = "";
    let sourceWidth = 0;
    let sourceHeight = 0;
    function clear() {
      container.classList.remove("visible");
      source = null;
      clone = null;
      sourceText = "";
      sourceWidth = 0;
      sourceHeight = 0;
      content.replaceChildren();
    }
    function copyComputedStyles(original, copy) {
      const computed = getComputedStyle(original);
      MAGNIFIER_STYLE_PROPERTIES.forEach((property) => {
        copy.style.setProperty(
          property,
          computed.getPropertyValue(property),
          "important"
        );
      });
      Array.from(original.children).forEach((child, index) => {
        const childCopy = copy.children[index];
        if (childCopy) copyComputedStyles(child, childCopy);
      });
    }
    function update(x, y) {
      if (!getState2().readingMagnifier) return;
      const target = document.elementFromPoint(x, y);
      if (!target || target.closest(
        `#${CONFIG.widgetId}, script, style, noscript, iframe, video, audio`
      )) {
        clear();
        return;
      }
      const nextSource = target.closest(MAGNIFIER_SOURCE_SELECTOR) || target;
      const bounds = nextSource.getBoundingClientRect();
      if (!bounds.width || !bounds.height) {
        clear();
        return;
      }
      const text2 = nextSource.textContent ?? "";
      if (nextSource !== source || text2 !== sourceText || bounds.width !== sourceWidth || bounds.height !== sourceHeight) {
        source = nextSource;
        clone = source.cloneNode(true);
        copyComputedStyles(source, clone);
        clone.setAttribute("aria-hidden", "true");
        clone.setAttribute("inert", "");
        const cloneStyle = clone.style;
        cloneStyle.setProperty("position", "absolute", "important");
        cloneStyle.setProperty("left", "0", "important");
        cloneStyle.setProperty("top", "0", "important");
        cloneStyle.setProperty("width", `${bounds.width}px`, "important");
        cloneStyle.setProperty("height", `${bounds.height}px`, "important");
        cloneStyle.setProperty("max-width", "none", "important");
        cloneStyle.setProperty("max-height", "none", "important");
        cloneStyle.setProperty("margin", "0", "important");
        cloneStyle.setProperty("transform-origin", "top left", "important");
        content.replaceChildren(clone);
        sourceText = text2;
        sourceWidth = bounds.width;
        sourceHeight = bounds.height;
      }
      const scale = 2;
      const localX = Math.max(0, Math.min(bounds.width, x - bounds.left));
      const localY = Math.max(0, Math.min(bounds.height, y - bounds.top));
      clone?.style.setProperty("transform", `scale(${scale})`, "important");
      clone?.style.setProperty(
        "left",
        `${viewport.clientWidth / 2 - localX * scale}px`,
        "important"
      );
      clone?.style.setProperty(
        "top",
        `${viewport.clientHeight / 2 - localY * scale}px`,
        "important"
      );
      const lensBounds = container.getBoundingClientRect();
      const lensWidth = lensBounds.width || 300;
      const lensHeight = lensBounds.height || 160;
      const gap = 20;
      const maxLeft = Math.max(8, window.innerWidth - lensWidth - 8);
      const maxTop = Math.max(8, window.innerHeight - lensHeight - 8);
      const preferredLeft = x + gap + lensWidth <= window.innerWidth - 8 ? x + gap : x - gap - lensWidth;
      const preferredTop = y + gap + lensHeight <= window.innerHeight - 8 ? y + gap : y - gap - lensHeight;
      const lensLeft = Math.max(8, Math.min(maxLeft, preferredLeft));
      const lensTop = Math.max(8, Math.min(maxTop, preferredTop));
      container.style.left = `${lensLeft}px`;
      container.style.top = `${lensTop}px`;
      container.classList.add("visible");
    }
    function sync() {
      if (!getState2().readingMagnifier) {
        clear();
        container.setAttribute("aria-hidden", "true");
        return;
      }
      container.classList.toggle("visible", !!clone);
      container.setAttribute("aria-hidden", "false");
    }
    return { update, sync, clear };
  }
  var MAGNIFIER_SOURCE_SELECTOR, MAGNIFIER_STYLE_PROPERTIES;
  var init_reading_magnifier = __esm({
    "src/features/reading-magnifier.ts"() {
      "use strict";
      init_config();
      MAGNIFIER_SOURCE_SELECTOR = "p, li, h1, h2, h3, h4, h5, h6, blockquote, figcaption, td, th, label, article, section, div";
      MAGNIFIER_STYLE_PROPERTIES = [
        "color",
        "font-family",
        "font-size",
        "font-style",
        "font-weight",
        "font-variant",
        "line-height",
        "letter-spacing",
        "word-spacing",
        "text-align",
        "text-decoration",
        "text-transform",
        "white-space",
        "direction",
        "display",
        "vertical-align",
        "text-shadow",
        "background-color",
        "opacity"
      ];
    }
  });

  // src/features/reading-progress.ts
  function createReadingProgress(container, fill, label, getState2, t2) {
    function update() {
      container.classList.toggle("visible", !!getState2().readingProgress);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      const percent = Math.round(progress * 100);
      fill.style.width = `${percent}%`;
      container.setAttribute("aria-valuenow", String(percent));
      container.setAttribute(
        "aria-valuetext",
        t2("readingProgressPercentAria", { percent })
      );
      label.textContent = percent === 0 ? t2("readingProgressLabel") : t2("readingProgressPercentLabel", { percent });
    }
    return { update, refreshText: update };
  }
  var init_reading_progress = __esm({
    "src/features/reading-progress.ts"() {
      "use strict";
    }
  });

  // src/features/reading-ruler.ts
  function createReadingRuler(ruler, focusMode, getState2) {
    let bandHeight = 0;
    let lastTop = 0;
    function clearBand() {
      bandHeight = 0;
      ruler.classList.remove("visible");
      ruler.style.removeProperty("height");
      ruler.style.removeProperty("top");
      focusMode.clear();
    }
    function getReadingLineRect(x, y) {
      const target = document.elementFromPoint(x, y);
      if (!target || target.closest(`#${CONFIG.widgetId}`)) return null;
      const image = target.closest("img");
      if (image) {
        const bounds2 = image.getBoundingClientRect();
        if (bounds2.height > 0) {
          return { top: bounds2.top, height: bounds2.height, isImage: true };
        }
      }
      let caretRect = null;
      let textElement = null;
      if (document.caretRangeFromPoint) {
        const range = document.caretRangeFromPoint(x, y);
        if (range) {
          caretRect = range.getBoundingClientRect();
          textElement = range.startContainer.nodeType === Node.ELEMENT_NODE ? range.startContainer : range.startContainer.parentElement;
        }
      } else if (document.caretPositionFromPoint) {
        const position2 = document.caretPositionFromPoint(x, y);
        if (position2) {
          const range = document.createRange();
          range.setStart(position2.offsetNode, position2.offset);
          range.collapse(true);
          caretRect = range.getBoundingClientRect();
          textElement = position2.offsetNode.nodeType === Node.ELEMENT_NODE ? position2.offsetNode : position2.offsetNode.parentElement;
        }
      }
      if (caretRect && caretRect.height && textElement) {
        const style2 = getComputedStyle(textElement);
        const lineHeight2 = parseFloat(style2.lineHeight) || parseFloat(style2.fontSize) * 1.2;
        return {
          top: caretRect.top + caretRect.height / 2 - lineHeight2 / 2,
          height: lineHeight2,
          isImage: false
        };
      }
      const bounds = target.getBoundingClientRect();
      const style = getComputedStyle(target);
      const lineHeight = parseFloat(style.lineHeight) || parseFloat(style.fontSize) * 1.2;
      const lineIndex = Math.max(0, Math.floor((y - bounds.top) / lineHeight));
      return {
        top: bounds.top + lineIndex * lineHeight,
        height: lineHeight,
        isImage: false
      };
    }
    function position(x, y) {
      const state2 = getState2();
      if (!state2.readingRuler && !state2.focusMode) {
        clearBand();
        return;
      }
      const line = getReadingLineRect(x, y);
      if (!line) return;
      const viewportHeight = window.innerHeight;
      const bandHeightValue = line.isImage ? line.height : line.height * state2.rulerHeight / 100;
      if (!viewportHeight || !Number.isFinite(bandHeightValue) || bandHeightValue <= 0) {
        clearBand();
        return;
      }
      const minimumBand = state2.focusMode ? 16 : 1;
      bandHeight = Math.min(
        Math.max(bandHeightValue, minimumBand),
        viewportHeight
      );
      const centerY = line.isImage || state2.rulerMovement === "snap" ? line.top + line.height / 2 : y;
      const top = centerY - bandHeight / 2;
      const boundedTop = Math.max(0, Math.min(viewportHeight - bandHeight, top));
      lastTop = boundedTop;
      ruler.style.height = `${bandHeight}px`;
      ruler.style.top = `${boundedTop}px`;
      ruler.classList.toggle(
        "visible",
        !!state2.readingRuler || !!state2.focusMode
      );
      if (state2.focusMode) focusMode.update(boundedTop, bandHeight);
      else focusMode.clear();
    }
    function step(event) {
      const state2 = getState2();
      if (!state2.readingRuler && !state2.focusMode || !bandHeight) return;
      if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
      if (event.target instanceof Element && event.target.closest(
        `#${CONFIG.widgetId}, input, textarea, select, [contenteditable="true"]`
      )) {
        return;
      }
      event.preventDefault();
      const direction = event.key === "ArrowDown" ? 1 : -1;
      const nextTop = Math.max(
        0,
        Math.min(
          window.innerHeight - bandHeight,
          lastTop + direction * bandHeight
        )
      );
      lastTop = nextTop;
      ruler.style.top = `${nextTop}px`;
      ruler.classList.toggle(
        "visible",
        !!state2.readingRuler || !!state2.focusMode
      );
      if (state2.focusMode) focusMode.update(nextTop, bandHeight);
      else focusMode.clear();
    }
    function update() {
      const state2 = getState2();
      const rulerActive = !!state2.readingRuler || !!state2.focusMode;
      const hasBand = rulerActive && Number.isFinite(bandHeight) && bandHeight > 0;
      ruler.classList.toggle("visible", hasBand);
      if (!hasBand) {
        clearBand();
        return;
      }
      if (state2.focusMode) focusMode.update(lastTop, bandHeight);
      else focusMode.clear();
    }
    return { position, step, update, clearBand };
  }
  var init_reading_ruler = __esm({
    "src/features/reading-ruler.ts"() {
      "use strict";
      init_config();
    }
  });

  // src/features/reading-time.ts
  function createReadingTime(row, output, getState2, t2) {
    let currentScope = null;
    let frame = 0;
    function calculate(scope = null) {
      const source = scope || currentScope || document.querySelector("main, [role='main'], article") || document.body;
      const words = source.textContent?.trim().split(/\s+/).filter(Boolean).length ?? 0;
      const minutes = Math.max(1, Math.ceil(words / 200));
      output.textContent = t2("readingTimeApprox", { minutes });
    }
    function updateScope(target) {
      if (!getState2().readingTime || !(target instanceof Element)) return;
      const nextScope = target.closest("section, article, main, [role='main']");
      if (nextScope === currentScope) return;
      currentScope = nextScope;
      calculate(nextScope);
    }
    function schedule() {
      if (!getState2().readingTime || frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        calculate();
      });
    }
    function sync() {
      row.hidden = !getState2().readingTime;
      if (getState2().readingTime) calculate();
    }
    function resetScope() {
      currentScope = null;
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      calculate();
    }
    return {
      calculate,
      updateScope,
      schedule,
      sync,
      resetScope,
      refreshText: () => calculate()
    };
  }
  var init_reading_time = __esm({
    "src/features/reading-time.ts"() {
      "use strict";
    }
  });

  // src/features/text-to-speech.ts
  function preferredVoice(voices, language, selectedVoice) {
    const selected = voices.find(
      (voice) => voice.localService && voice.voiceURI === selectedVoice
    );
    if (selected) return selected;
    const normalizedLanguage = language.replace(/_/g, "-").toLowerCase();
    const languagePrefix = normalizedLanguage.split("-")[0];
    const candidates = voices.map((voice) => {
      if (!voice.localService) return { voice, score: 0 };
      const voiceLanguage = voice.lang.replace(/_/g, "-").toLowerCase();
      if (voiceLanguage !== languagePrefix && !voiceLanguage.startsWith(`${languagePrefix}-`)) {
        return { voice, score: 0 };
      }
      const name = `${voice.name} ${voice.voiceURI}`.toLowerCase();
      let score = voiceLanguage === normalizedLanguage ? 11 : 1;
      if (/natural|neural/.test(name)) score += 100;
      if (/premium|enhanced/.test(name)) score += 70;
      if (/google/.test(name)) score += 30;
      if (/microsoft/.test(name)) score += 25;
      return { voice, score };
    }).filter((candidate) => candidate.score > 0).sort((a, b) => b.score - a.score);
    return candidates[0]?.voice;
  }
  function createTextRange(root, start, end) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        return parent && !parent.closest(
          `#${CONFIG.widgetId}, script, style, noscript, [aria-hidden="true"]`
        ) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    let offset = 0;
    let startNode = null;
    let endNode = null;
    let startOffset = 0;
    let endOffset = 0;
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const nextOffset = offset + (node.nodeValue ?? "").length;
      if (!startNode && start <= nextOffset) {
        startNode = node;
        startOffset = Math.max(0, start - offset);
      }
      if (startNode && end <= nextOffset) {
        endNode = node;
        endOffset = Math.max(0, end - offset);
        break;
      }
      offset = nextOffset;
    }
    if (!startNode || !endNode) return null;
    const range = document.createRange();
    range.setStart(
      startNode,
      Math.min(startOffset, startNode.nodeValue?.length ?? 0)
    );
    range.setEnd(endNode, Math.min(endOffset, endNode.nodeValue?.length ?? 0));
    return range;
  }
  function createTextToSpeech(status, getState2, t2, getCurrentParagraph = () => null) {
    let utterance = null;
    let speechRoot = null;
    let baseOffset = 0;
    let sentences = [];
    let statusKey = null;
    function setStatus(key) {
      statusKey = key;
      status.textContent = t2(key);
    }
    function clearHighlight() {
      const css = window.CSS;
      css?.highlights?.delete("a11y-speech");
    }
    function highlightSentence(charIndex) {
      const css = window.CSS;
      const HighlightClass = window.Highlight;
      if (!getState2().highlightSentence || baseOffset < 0 || !css?.highlights || !HighlightClass) {
        return;
      }
      const sentence = sentences.find(
        (item) => charIndex >= item.start && charIndex <= item.end
      );
      if (!sentence || !speechRoot) return;
      const range = createTextRange(
        speechRoot,
        baseOffset + sentence.start,
        baseOffset + sentence.end
      );
      if (range) css.highlights.set("a11y-speech", new HighlightClass(range));
    }
    function getSource() {
      const selection = window.getSelection();
      if (selection?.rangeCount && !selection.isCollapsed && selection.toString().trim()) {
        const range = selection.getRangeAt(0);
        const ancestor = range.commonAncestorContainer;
        const element = ancestor.nodeType === Node.ELEMENT_NODE ? ancestor : ancestor.parentElement;
        const root = element?.closest(CONFIG.textSelectors) || element?.closest("main, [role='main'], article") || document.body;
        let offset = -1;
        try {
          const prefix = document.createRange();
          prefix.selectNodeContents(root);
          prefix.setEnd(range.startContainer, range.startOffset);
          offset = prefix.toString().length;
        } catch {
        }
        return {
          root,
          text: selection.toString(),
          offset,
          languageElement: element?.closest("[lang]") ?? null
        };
      }
      const paragraph = getCurrentParagraph();
      const text2 = paragraph?.textContent ?? "";
      if (paragraph && text2.trim()) {
        return {
          root: paragraph,
          text: text2,
          offset: 0,
          languageElement: paragraph.closest("[lang]")
        };
      }
      return {
        root: document.body,
        text: "",
        offset: -1,
        languageElement: null
      };
    }
    function start() {
      if (!window.speechSynthesis || typeof SpeechSynthesisUtterance === "undefined") {
        setStatus("speechUnsupported");
        return;
      }
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
        setStatus("speechResumed");
        return;
      }
      if (window.speechSynthesis.speaking) return;
      const source = getSource();
      if (!source.text.trim()) {
        setStatus("noReadableText");
        return;
      }
      speechRoot = source.root;
      baseOffset = source.offset;
      sentences = [];
      const sentencePattern = /[^.!?。！？]+(?:[.!?。！？]+|$)/g;
      let match;
      while (match = sentencePattern.exec(source.text)) {
        sentences.push({
          start: match.index,
          end: match.index + match[0].length
        });
      }
      utterance = new SpeechSynthesisUtterance(source.text);
      utterance.lang = source.languageElement?.getAttribute("lang")?.trim() || detectLanguage(getState2().language);
      const voices = window.speechSynthesis.getVoices();
      const voice = preferredVoice(
        voices,
        utterance.lang,
        getState2().speechVoice
      );
      if (!voice) {
        setStatus("speechLocalVoiceUnavailable");
        return;
      }
      utterance.voice = voice;
      utterance.rate = getState2().speechRate;
      utterance.onboundary = (event) => highlightSentence(event.charIndex || 0);
      utterance.onend = () => {
        clearHighlight();
        setStatus("speechFinished");
      };
      utterance.onerror = () => {
        clearHighlight();
        setStatus("speechStartFailed");
      };
      window.speechSynthesis.speak(utterance);
      setStatus("speechRunning");
    }
    function pause() {
      if (!window.speechSynthesis?.speaking) return;
      window.speechSynthesis.pause();
      setStatus("speechPaused");
    }
    function stop() {
      window.speechSynthesis?.cancel();
      clearHighlight();
      setStatus("speechStopped");
    }
    function syncHighlight() {
      if (!getState2().highlightSentence) clearHighlight();
    }
    return {
      start,
      pause,
      stop,
      getVoices: () => window.speechSynthesis?.getVoices() ?? [],
      clearHighlight,
      syncHighlight,
      refreshText: () => {
        if (statusKey) status.textContent = t2(statusKey);
      }
    };
  }
  var init_text_to_speech = __esm({
    "src/features/text-to-speech.ts"() {
      "use strict";
      init_config();
      init_language();
    }
  });

  // src/styles/widget.ts
  function widgetCSS() {
    return `
      :host {
        all: initial;
        --panel-neutral-text: #000;
        font-family: system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
        font-size: 16px;
        line-height: 1.4;
        color: #1a1a2e;
      }

      :host([data-large-cursor]),
      :host([data-large-cursor]) * {
        cursor: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='48' height='48' viewBox='0 0 48 48'%3E%3Cpath d='M8 3v34l9-9 7 15 7-3-7-15h14z' fill='white' stroke='black' stroke-width='3' stroke-linejoin='round'/%3E%3C/svg%3E") 8 3, auto !important;
      }
      :host([data-strong-focus-ring]) :focus-visible {
        outline: 4px solid #ff6600 !important;
        outline-offset: 4px !important;
      }
      :host([data-target-spacing]) :is(button, input, select, textarea, [role="button"]) {
        margin: 0.25em !important;
      }
      :host([data-large-targets]) :is(button, input:not([type="checkbox"]):not([type="radio"]):not([type="hidden"]), select, textarea, [role="button"], [onclick]):not(a[href]):not([role="link"]) {
        box-sizing: border-box !important;
        min-block-size: 48px !important;
        min-inline-size: 48px !important;
        touch-action: manipulation !important;
      }
      :host([data-large-targets]) :is(a[href], [role="link"]) {
        padding-block: max(0.75em, 12px) !important;
        padding-inline: max(0.5em, 8px) !important;
        touch-action: manipulation !important;
      }

      *, *::before, *::after {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }
      [hidden] {
        display: none !important;
      }

      .wrapper {
        position: absolute;
        width: 56px;
        height: 56px;
        z-index: 999999;
        pointer-events: none;
      }
      .trigger-btn,
      .panel {
        pointer-events: auto;
      }

      :host([data-reduced-motion]) *,
      :host([data-reduced-motion]) *::before,
      :host([data-reduced-motion]) *::after,
      :host([data-reduced-motion]) *::marker {
        /* animation: none stops widget-internal animations completely under
         * reduced motion; transitions keep 0.001ms so transitionend still fires.
         */
        animation: none !important;
        transition-duration: 0.001ms !important;
        transition-delay: 0ms !important;
        scroll-behavior: auto !important;
      }

      @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after {
          animation-duration: 0.001ms !important;
          animation-delay: 0ms !important;
          animation-iteration-count: 1 !important;
          transition-duration: 0.001ms !important;
          scroll-behavior: auto !important;
        }
      }

      .reading-progress {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 10px;
        background: #e2e8f0;
        visibility: hidden;
        pointer-events: none;
        z-index: 999998;
      }
      .reading-progress-fill {
        width: 0;
        height: 100%;
        background: #005fcc;
        box-shadow: 0 1px 5px rgba(0, 95, 204, 0.45);
        transition: width 0.12s linear;
      }
      .reading-progress-label {
        position: absolute;
        top: 16px;
        left: 12px;
        padding: 6px 10px;
        border: 1px solid #cbd5e1;
        border-radius: 6px;
        background: #fff;
        color: #172033;
        font-family: "Atkinson Hyperlegible", Arial, Helvetica, sans-serif;
        font-size: 18px;
        font-weight: 700;
        line-height: 1.4;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.16);
      }
      .reading-progress.visible,
      .reading-ruler.visible,
      .reading-magnifier.visible {
        visibility: visible;
      }
      .focus-mask-overlay {
        position: fixed;
        inset: 0;
        background: linear-gradient(
          to bottom,
          rgba(0, 0, 0, 0.58) 0,
          rgba(0, 0, 0, 0.58) var(--focus-mask-top, 0px),
          transparent var(--focus-mask-top, 0px),
          transparent var(--focus-mask-bottom, 0px),
          rgba(0, 0, 0, 0.58) var(--focus-mask-bottom, 0px),
          rgba(0, 0, 0, 0.58) 100%
        );
        visibility: hidden;
        pointer-events: none;
        z-index: 999996;
      }
      .focus-mask-overlay.visible {
        visibility: visible;
      }
      .reading-ruler {
        position: fixed;
        left: 0;
        right: 0;
        background: rgba(255, 235, 59, 0.18);
        border-block: 1px solid rgba(0, 0, 0, 0.45);
        visibility: hidden;
        pointer-events: none;
        z-index: 999997;
      }
      .reading-magnifier {
        position: fixed;
        width: min(300px, calc(100vw - 16px));
        height: 160px;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        gap: 5px;
        padding: 8px;
        border: 3px solid #005fcc;
        border-radius: 14px;
        background: #fff;
        color: #172033;
        font-family: "Atkinson Hyperlegible", Arial, Helvetica, sans-serif;
        font-size: 28px;
        font-weight: 600;
        line-height: 1.45;
        box-shadow: 0 8px 28px rgba(0, 0, 0, 0.28);
        visibility: hidden;
        pointer-events: none;
        z-index: 999996;
      }
      .reading-magnifier-title {
        color: #005fcc;
        font-size: 16px;
        font-weight: 800;
        text-transform: uppercase;
      }
      .reading-magnifier-viewport {
        position: relative;
        flex: 1;
        overflow: hidden;
        border: 1px solid #cbd5e1;
        background: #fff;
      }
      .reading-magnifier-content {
        position: absolute;
        top: 0;
        left: 0;
        transform-origin: top left;
        pointer-events: none;
      }

      /* ── Trigger Button ─────────────────────────────────────── */
      .trigger-btn {
        width: 56px;
        height: 56px;
        touch-action: none;
        border-radius: 50%;
        border: none;
        background: #005fcc;
        color: #fff;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        box-shadow: 0 4px 14px rgba(0,0,0,0.25);
        transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
      }
      .trigger-btn {
        cursor: grab;
      }
      .trigger-btn.dragging {
        cursor: grabbing;
        transition: none;
      }
      .trigger-btn:hover {
        background: #004ba3;
        transform: scale(1.06);
        box-shadow: 0 6px 20px rgba(0,0,0,0.30);
      }
      .trigger-btn:focus-visible {
        outline: 3px solid #ff6600;
        outline-offset: 3px;
      }
      .trigger-btn svg {
        pointer-events: none;
      }

      /* ── Panel ──────────────────────────────────────────────── */
      .panel {
        position: absolute;
        width: min(380px, calc(100vw - 40px));
        height: min(80vh, calc(100vh - 112px));
        max-height: min(80vh, calc(100vh - 112px));
        height: min(80dvh, calc(100dvh - 112px));
        max-height: min(80dvh, calc(100dvh - 112px));
        background: #ffffff;
        border-radius: 14px;
        box-shadow: 0 12px 40px rgba(0,0,0,0.18);
        border: 1px solid #e2e2e2;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        overscroll-behavior: contain;
        animation: a11y-slide-up 0.22s ease-out;
      }
      .panel.hidden {
        display: none !important;
      }

      @keyframes a11y-slide-up {
        from { opacity: 0; transform: translateY(12px); }
        to   { opacity: 1; transform: translateY(0); }
      }

      /* ── Panel Header ───────────────────────────────────────── */
      .panel-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 14px 18px;
        background: #f7f8fa;
        border-bottom: 1px solid #e5e5e5;
      }
      .panel-title {
        font-weight: 700;
        font-size: 15px;
        color: #1a1a2e;
      }
      .panel-heading {
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .save-status {
        min-height: 1em;
        color: #276749;
        font-size: 14px;
        font-weight: 600;
        visibility: hidden;
      }
      .save-status.visible {
        visibility: visible;
      }
      .save-status.error {
        color: #9b1c1c;
      }
      .icon-btn {
        width: 44px;
        height: 44px;
        border: none;
        background: transparent;
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        color: #555;
        transition: background 0.15s;
      }
      .icon-btn:hover {
        background: #e8e8e8;
      }
      .icon-btn:focus-visible {
        outline: 3px solid #ff6600;
        outline-offset: 2px;
      }

      /* ── Panel Body ─────────────────────────────────────────── */
      .panel-body {
        overflow-y: auto;
        overscroll-behavior-y: contain;
        -webkit-overflow-scrolling: touch;
        padding: 16px 18px 20px;
        flex: 1;
      }

      .view-mode-switch {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 4px;
        margin-bottom: 12px;
        padding: 4px;
        border-radius: 10px;
        background: #f0f1f3;
      }
      .view-mode-btn {
        min-height: 44px;
        padding: 8px;
        border: 1px solid #d6dae1;
        border-radius: 8px;
        background: #fff;
        color: #333;
        font: inherit;
        font-weight: 600;
        cursor: pointer;
        transition: background 0.15s, border-color 0.15s, color 0.15s;
      }
      .view-mode-btn.active {
        border-color: #005fcc;
        background: #e6f0ff;
        color: #005fcc;
      }
      .view-mode-btn:focus-visible {
        outline: 3px solid #ff6600;
        outline-offset: 2px;
      }
      .speech-status:empty {
        display: none;
      }

      /* ── Settings Search ────────────────────────────────────── */
      .settings-search {
        display: flex;
        align-items: center;
        gap: 8px;
        height: 44px;
        margin: 14px 0 12px;
        padding: 0 11px;
        border: 2px solid #d6dae1;
        border-radius: 10px;
        background: #fff;
        color: #667085;
      }
      .settings-search:focus-within {
        border-color: #005fcc;
        outline: 3px solid rgba(0, 95, 204, 0.18);
      }
      .settings-search input {
        min-width: 0;
        min-height: 44px;
        flex: 1;
        border: none;
        outline: none;
        background: transparent;
        color: #1a1a2e;
        font: inherit;
        font-size: 16px;
      }
      .settings-search input::placeholder {
        color: #667085;
        opacity: 1;
      }
      .settings-search-empty {
        margin: 8px 0 14px;
        padding: 12px;
        border-radius: 8px;
        background: #f2f4f7;
        color: #475467;
        text-align: center;
      }

      /* ── Tabs ───────────────────────────────────────────────── */
      .tabs {
        display: flex;
        gap: 4px;
        margin-bottom: 16px;
        background: #f0f1f3;
        border-radius: 10px;
        padding: 4px;
      }
      .tab {
        flex: 1;
        min-height: 44px;
        padding: 8px 6px;
        border: none;
        background: transparent;
        border-radius: 8px;
        font-size: 16px;
        font-weight: 600;
        color: #555;
        cursor: pointer;
        transition: background 0.15s, color 0.15s;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .tab:hover {
        color: #1a1a2e;
      }
      .tab.active {
        background: #fff;
        color: #005fcc;
        box-shadow: 0 1px 4px rgba(0,0,0,0.08);
      }
      .tab:focus-visible {
        outline: 3px solid #ff6600;
        outline-offset: 2px;
      }

      /* ── Tab Panels ─────────────────────────────────────────── */
      .tab-panel.hidden { display: none !important; }
      .simple-view-options {
        display: none;
        margin-top: 16px;
      }
      .simple-view-options .range-row,
      .simple-view-options .toggle-row {
        margin-bottom: 8px;
        padding: 10px;
        border: 1px solid #e3e8ef;
        border-radius: 8px;
        background: #f8fafc;
      }
      .simple-view-options .contrast-grid {
        margin-bottom: 12px;
      }
      #a11y-panel[data-simple-view="true"]:not(.searching) .language-row,
      #a11y-panel[data-simple-view="true"]:not(.searching) .widget-theme-row,
      #a11y-panel[data-simple-view="true"]:not(.searching) .tabs,
      #a11y-panel[data-simple-view="true"]:not(.searching) #tab-display,
      #a11y-panel[data-simple-view="true"]:not(.searching) #tab-reading {
        display: none !important;
      }
      #a11y-panel[data-simple-view="true"]:not(.searching) #simple-profile-options {
        display: block !important;
      }
      #a11y-panel[data-simple-view="true"]:not(.searching) #simple-view-options {
        display: block;
      }

      /* ── Section Labels ─────────────────────────────────────── */
      .section-label {
        font-size: 14px;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        color: #888;
        margin-bottom: 10px;
        margin-top: 16px;
      }
      .section-label:first-child { margin-top: 0; }

      /* ── Profile Grid ───────────────────────────────────────── */
      .profile-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
      }
      .profile-btn {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
        padding: 14px 6px;
        border: 2px solid #e8e8e8;
        background: #fafbfc;
        border-radius: 10px;
        cursor: pointer;
        transition: border-color 0.15s, background 0.15s, transform 0.1s;
      }
      .profile-btn:hover {
        border-color: #005fcc;
        background: #f0f7ff;
      }
      .profile-btn.active {
        border-color: #005fcc;
        background: #e6f0ff;
        box-shadow: 0 0 0 1px #005fcc inset;
      }
      .profile-btn:focus-visible {
        outline: 3px solid #ff6600;
        outline-offset: 2px;
      }
      .profile-tooltip {
        position: absolute;
        z-index: 20;
        inset-block-end: 100%;
        inset-inline-start: 0;
        display: block;
        inline-size: max-content;
        max-inline-size: min(280px, calc(100vw - 48px));
        padding: 10px 12px;
        border: 1px solid #e2e2e2;
        border-radius: 8px;
        background: #ffffff;
        color: #111827;
        box-shadow: 0 4px 14px rgb(0 0 0 / 24%);
        font-size: 14px;
        font-weight: 700;
        line-height: 1.4;
        text-align: start;
        white-space: normal;
        overflow-wrap: anywhere;
        pointer-events: auto;
        visibility: hidden;
        opacity: 0;
      }
      .profile-btn[data-profile="dyslexie"] .profile-tooltip,
      .profile-btn[data-profile="motor"] .profile-tooltip,
      .profile-btn[data-profile="epilepsie"] .profile-tooltip {
        inset-inline-start: auto;
        inset-inline-end: 0;
      }
      .profile-btn[data-tooltip-open="true"] .profile-tooltip {
        visibility: visible;
        opacity: 1;
      }
      :host([data-dark-theme]) .profile-tooltip {
        border-color: #4a4a4a;
        background: #242424;
        color: #f1f5f9;
      }
      @media (prefers-reduced-motion: no-preference) {
        .profile-tooltip { transition: opacity 100ms ease-out; }
      }
      .profile-icon {
        font-size: 22px;
        line-height: 1;
      }
      .profile-name {
        font-size: 14px;
        font-weight: 600;
        color: #333;
        text-align: center;
      }

      /* ── Contrast Grid ──────────────────────────────────────── */
      .contrast-grid {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr 1fr;
        gap: 6px;
      }
      .contrast-btn {
        min-height: 44px;
        padding: 8px 4px;
        border: 2px solid #e8e8e8;
        background: #fafbfc;
        border-radius: 8px;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        transition: border-color 0.15s, background 0.15s;
        color: #333;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .contrast-btn:hover {
        border-color: #005fcc;
      }
      .contrast-btn.active {
        border-color: #005fcc;
        background: #e6f0ff;
        color: #005fcc;
      }
      .contrast-btn:focus-visible {
        outline: 3px solid #ff6600;
        outline-offset: 2px;
      }

      /* ── Steppers ───────────────────────────────────────────── */
      .stepper-row {
        display: flex;
        align-items: center;
        gap: 8px;
      }
      .stepper-btn {
        width: 44px;
        height: 44px;
        border: 2px solid #ddd;
        background: #fafbfc;
        border-radius: 8px;
        font-size: 18px;
        font-weight: 700;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #333;
        transition: border-color 0.15s, background 0.15s;
      }
      .stepper-btn:hover {
        border-color: #005fcc;
        background: #f0f7ff;
      }
      .stepper-btn:focus-visible {
        outline: 3px solid #ff6600;
        outline-offset: 2px;
      }
      .stepper-btn.reset {
        margin-left: auto;
        width: 44px;
        height: 44px;
        font-size: 16px;
        color: #888;
        border-color: transparent;
        background: transparent;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .stepper-btn.reset:hover {
        color: #d33;
        border-color: transparent;
        background: #fff0f0;
      }
      .range-stepper-btn {
        width: 44px;
        height: 44px;
        border: 2px solid #ddd;
        background: #fafbfc;
        border-radius: 8px;
        font-size: 18px;
        font-weight: 700;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #333;
        transition: border-color 0.15s, background 0.15s;
      }
      .range-stepper-btn:hover {
        border-color: #005fcc;
        background: #f0f7ff;
      }
      .range-stepper-btn:focus-visible {
        outline: 3px solid #ff6600;
        outline-offset: 2px;
      }
      .range-stepper-btn:disabled {
        opacity: 0.5;
        cursor: not-allowed;
        border-color: #ddd;
        background: #f0f0f0;
      }
      .stepper-value {
        min-width: 60px;
        text-align: center;
        font-weight: 700;
        font-size: 16px;
        color: #1a1a2e;
      }

      /* ── Alignment Row ──────────────────────────────────────── */
      .align-row {
        display: flex;
        gap: 6px;
      }
      .align-btn {
        flex: 1;
        min-height: 44px;
        padding: 8px 6px;
        border: 2px solid #e8e8e8;
        background: #fafbfc;
        border-radius: 8px;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
        transition: border-color 0.15s, background 0.15s;
        color: #333;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .align-btn:hover {
        border-color: #005fcc;
      }
      .align-btn.active {
        border-color: #005fcc;
        background: #e6f0ff;
        color: #005fcc;
      }
      .align-btn:focus-visible {
        outline: 3px solid #ff6600;
        outline-offset: 2px;
      }

      /* ── Toggle Switches ────────────────────────────────────── */
      .toggle-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 12px 0;
        border-bottom: 1px solid #f0f0f0;
      }
      .toggle-row:last-child {
        border-bottom: none;
      }
      .toggle-label {
        font-weight: 600;
        font-size: 16px;
        color: #333;
      }
      .toggle-description {
        display: block;
        max-width: 34rem;
        margin-top: 4px;
        color: #555;
        font-size: 15px;
        font-weight: 400;
        line-height: 1.4;
        hyphens: auto;
      }
      .toggle {
        width: 48px;
        height: 44px;
        border: none;
        border-radius: 22px;
        background: #ccc;
        position: relative;
        cursor: pointer;
        transition: background 0.2s;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .toggle.on {
        background: #005fcc;
      }
      .toggle:focus-visible {
        outline: 3px solid #ff6600;
        outline-offset: 3px;
      }
      .toggle-thumb {
        position: absolute;
        top: 12px;
        left: 4px;
        width: 20px;
        height: 20px;
        background: #fff;
        border-radius: 50%;
        box-shadow: 0 1px 4px rgba(0,0,0,0.2);
        transition: transform 0.2s;
        pointer-events: none;
      }
      .toggle.on .toggle-thumb {
        transform: translateX(20px);
      }

      .range-row,
      .select-row,
      .info-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 10px 0;
        color: #333;
        font-size: 15px;
        font-weight: 600;
      }
      .range-row {
        flex-wrap: wrap;
      }
      .range-row span {
        display: flex;
        justify-content: space-between;
        width: 100%;
      }
      .range-controls {
        display: grid;
        grid-template-columns: minmax(44px, 1fr) 44px 44px;
        align-items: center;
        gap: 8px;
        width: 100%;
      }
      .range-control {
        width: 100%;
        min-height: 44px;
        accent-color: #005fcc;
      }
      .select-row select,
      .timer-settings input {
        min-height: 44px;
        max-width: 62%;
        padding: 6px 8px;
        border: 1px solid #767676;
        border-radius: 6px;
        background: #fff;
        color: #222;
        font: inherit;
      }
      .action-row {
        display: flex;
        gap: 8px;
        margin: 8px 0;
      }
      .speech-hint {
        margin: 0 0 10px;
        color: #555;
        font-size: 15px;
        line-height: 1.4;
      }
      .action-btn,
      .reset-all-btn {
        min-height: 44px;
        padding: 8px 12px;
        border: 1px solid #005fcc;
        border-radius: 6px;
        background: #fff;
        color: #004b9b;
        font: inherit;
        font-weight: 700;
        cursor: pointer;
      }
      .action-btn {
        flex: 1;
      }
      .reset-all-btn {
        width: 100%;
        margin-top: 16px;
      }
      .action-btn:hover,
      .reset-all-btn:hover {
        background: #edf5ff;
      }
      .action-btn:focus-visible,
      .reset-all-btn:focus-visible,
      .range-control:focus-visible,
      .select-row select:focus-visible,
      .timer-settings input:focus-visible,
      .calm-notice button:focus-visible {
        outline: 3px solid #ff6600;
        outline-offset: 2px;
      }
      .timer-settings {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(112px, 128px);
        align-items: center;
        gap: 8px;
        padding: 8px 0;
      }
      .timer-settings label {
        font-size: 15px;
        font-weight: 600;
      }
      .timer-settings input {
        max-width: none;
        width: 100%;
      }
      .timer-duration-input {
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
        align-items: center;
        gap: 4px;
      }
      .timer-duration-input input {
        min-width: 0;
        padding-inline: 4px;
        text-align: center;
      }
      .timer-duration-separator {
        font-size: 18px;
        font-variant-numeric: tabular-nums;
      }
      .inline-status {
        min-height: 24px;
        color: #333;
        font-size: 14px;
      }
      .timer-floating-status {
        position: fixed;
        top: 16px;
        right: 16px;
        z-index: 999999;
        display: flex;
        align-items: center;
        gap: 10px;
        max-width: calc(100vw - 32px);
        padding: 10px 14px;
        border: 1px solid #005fcc;
        border-radius: 8px;
        background: #fff;
        color: #172033;
        font-size: 18px;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
        line-height: 1.4;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
        pointer-events: none;
      }
      .timer-floating-status button {
        pointer-events: auto;
      }
      .timer-floating-status .timer-floating-pause {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex: 0 0 auto;
        width: 44px;
        min-width: 44px;
        min-height: 44px;
        padding: 0;
      }
      .calm-notice {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 8px;
        margin: 8px 0;
        padding: 8px 10px;
        border-left: 3px solid #005fcc;
        background: #eef5fc;
        color: #222;
        font-size: 14px;
      }
      .calm-notice button {
        min-height: 44px;
        border: 0;
        background: transparent;
        color: #004b9b;
        font: inherit;
        font-weight: 700;
        cursor: pointer;
      }
      .calm-notice.assertive {
        border-left-color: #9b1c1c;
        background: #fff0f0;
      }
      .page-outline {
        max-height: 220px;
        overflow: auto;
        border-left: 2px solid #c5d7eb;
        padding: 4px 0 4px 12px;
      }
      .page-outline a {
        display: block;
        padding: 6px 0;
        color: #004b9b;
        text-decoration: underline;
        overflow-wrap: anywhere;
      }
      .page-outline a.current {
        border-radius: 4px;
        background: #e6f0ff;
        color: #003b7a;
        font-weight: 700;
        text-decoration-thickness: 2px;
      }
      .profile-disclosure {
        margin: 16px 0;
        border: 1px solid #aebdce;
        border-radius: 6px;
        background: #fff;
      }
      .profile-disclosure summary {
        min-height: 48px;
        padding: 12px;
        color: #222;
        font-size: 16px;
        font-weight: 700;
        cursor: pointer;
      }
      .profile-disclosure summary:focus-visible {
        outline: 3px solid #ff6600;
        outline-offset: 2px;
      }
      .profile-settings-content {
        padding: 0 12px 12px;
      }
      .reading-aids-grid {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: 8px;
        align-items: start;
      }
      .reading-aids-grid > .section-label {
        margin: 14px 0 2px;
        padding-bottom: 6px;
        border-bottom: 1px solid #d5dee8;
        color: #526173;
        font-size: 14px;
      }
      .reading-aids-grid > .toggle-row,
      .reading-aids-grid > .select-row {
        min-width: 0;
        box-sizing: border-box;
        margin: 0;
        padding: 10px;
        border: 1px solid #e3e8ef;
        border-radius: 8px;
        background: #f8fafc;
      }
      .reading-aids-grid > .select-row {
        grid-column: 1 / -1;
      }
      .reading-aids-grid > .toggle-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        min-height: 56px;
      }
      .reading-aids-grid > .range-row,
      .reading-aids-grid > .info-row {
        padding: 10px;
        border: 1px solid #e3e8ef;
        border-radius: 8px;
        background: #f8fafc;
      }
      .reading-aids-grid > .link-highlight-setting {
        grid-column: 1 / -1;
      }
      .reading-aids-grid .link-highlight-setting .toggle-label {
        display: flex;
        flex-direction: column;
        gap: 4px;
      }
      .reading-aids-grid .toggle-label {
        display: block;
        flex: 1;
        width: auto;
        min-width: 0;
        overflow-wrap: normal;
        hyphens: auto;
        font-size: 14px;
        line-height: 1.4;
      }
      .link-highlight-description {
        color: #526173;
        font-size: 14px;
        font-weight: 400;
        line-height: 1.4;
      }
      .link-highlight-setting .toggle-label,
      .link-highlight-description {
        font-size: 16px;
      }
      .reading-aids-grid > .section-label,
      .reading-aids-grid > .range-row,
      .reading-aids-grid > .action-row,
      .reading-aids-grid > .inline-status,
      .reading-aids-grid > .info-row,
      .reading-aids-grid > .page-outline,
      .reading-aids-grid > #timer-controls {
        grid-column: 1 / -1;
      }
      .reading-aids-grid > .select-row {
        flex-direction: column;
        align-items: stretch;
        gap: 4px;
      }
      .reading-aids-grid > .select-row span {
        min-width: 0;
        overflow-wrap: anywhere;
        font-size: 14px;
        line-height: 1.35;
      }
      .reading-aids-grid > .select-row select {
        width: 100%;
        max-width: none;
        min-width: 0;
        box-sizing: border-box;
      }
      @media (max-width: 480px) {
        .reading-progress-label {
          top: 120px;
          right: 12px;
          left: auto;
        }
      }

      @media (max-width: 768px) {
        .panel {
          width: min(380px, calc(100vw - 32px - env(safe-area-inset-left, 0px) - env(safe-area-inset-right, 0px)));
          max-height: min(80dvh, calc(100dvh - 32px - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px)));
        }
      }

      :host([data-dark-theme]) {
        --panel-neutral-text: #fff;
        color: #f1f5f9;
        color-scheme: dark;
      }
      :host([data-dark-theme]) .panel {
        background: #242424;
        border-color: #4a4a4a;
        color: #f1f5f9;
      }
      :host([data-dark-theme]) .panel-header {
        background: #303030;
        border-bottom-color: #4a4a4a;
      }
      :host([data-dark-theme]) .settings-search {
        border-color: #5a5a5a;
        background: #1c1c1c;
        color: #cbd5e1;
      }
      :host([data-dark-theme]) .settings-search input {
        color: #f1f5f9;
      }
      :host([data-dark-theme]) .settings-search input::placeholder {
        color: #aeb8c6;
      }
      :host([data-dark-theme]) .view-mode-switch {
        background: #181818;
      }
      :host([data-dark-theme]) .view-mode-btn {
        border-color: #5a5a5a;
        background: #242424;
        color: #cbd5e1;
      }
      :host([data-dark-theme]) .view-mode-btn.active {
        border-color: #93c5fd;
        background: #505050;
        color: #fff;
      }
      :host([data-dark-theme]) .panel-title,
      :host([data-dark-theme]) .stepper-value {
        color: #f1f5f9;
      }
      :host([data-dark-theme]) .icon-btn {
        color: #cbd5e1;
      }
      :host([data-dark-theme]) .icon-btn:hover,
      :host([data-dark-theme]) .tabs,
      :host([data-dark-theme]) .profile-btn,
      :host([data-dark-theme]) .contrast-btn,
      :host([data-dark-theme]) .stepper-btn,
      :host([data-dark-theme]) .align-btn,
      :host([data-dark-theme]) .reading-aids-grid > .toggle-row,
      :host([data-dark-theme]) .reading-aids-grid > .select-row,
      :host([data-dark-theme]) .reading-aids-grid > .range-row,
      :host([data-dark-theme]) .reading-aids-grid > .info-row {
        background: #383838;
      }
      :host([data-dark-theme]) .simple-view-options .range-row,
      :host([data-dark-theme]) .simple-view-options .toggle-row {
        border-color: #4a4a4a;
        background: #383838;
      }
      :host([data-dark-theme]) .icon-btn:hover {
        background: #4a4a4a;
      }
      :host([data-dark-theme]) .tabs {
        background: #181818;
      }
      :host([data-dark-theme]) .tab,
      :host([data-dark-theme]) .section-label,
      :host([data-dark-theme]) .profile-name,
      :host([data-dark-theme]) .contrast-btn,
      :host([data-dark-theme]) .stepper-btn,
      :host([data-dark-theme]) .align-btn,
      :host([data-dark-theme]) .toggle-label,
      :host([data-dark-theme]) .toggle-description,
      :host([data-dark-theme]) .range-row,
      :host([data-dark-theme]) .select-row,
      :host([data-dark-theme]) .info-row,
      :host([data-dark-theme]) .timer-settings label,
      :host([data-dark-theme]) .inline-status {
        color: #cbd5e1;
      }
      :host([data-dark-theme]) .timer-floating-status {
        border-color: #93c5fd;
        background: #242424;
        color: #f1f5f9;
      }
      :host([data-dark-theme]) .tab:hover {
        color: #f1f5f9;
      }
      :host([data-dark-theme]) .tab.active,
      :host([data-dark-theme]) .profile-btn.active,
      :host([data-dark-theme]) .contrast-btn.active,
      :host([data-dark-theme]) .align-btn.active {
        background: #505050;
        color: #fff;
      }
      :host([data-dark-theme]) .profile-btn,
      :host([data-dark-theme]) .contrast-btn,
      :host([data-dark-theme]) .stepper-btn,
      :host([data-dark-theme]) .align-btn {
        border-color: #5a5a5a;
      }
      :host([data-dark-theme]) .profile-btn:hover,
      :host([data-dark-theme]) .stepper-btn:hover {
        background: #4a4a4a;
      }
      :host([data-dark-theme]) .toggle-row {
        border-bottom-color: #475569;
      }
      :host([data-dark-theme]) .stepper-btn.reset {
        background: transparent;
      }
      :host([data-dark-theme]) .stepper-btn.reset:hover {
        background: #450a0a;
      }
      :host([data-dark-theme]) .select-row select,
      :host([data-dark-theme]) .timer-settings input {
        background: #1c1c1c;
        border-color: #5a5a5a;
        color: #f1f5f9;
      }
      :host([data-dark-theme]) .action-btn,
      :host([data-dark-theme]) .reset-all-btn {
        background: #242424;
        color: #e0e0e0;
      }
      :host([data-dark-theme]) .action-btn:hover,
      :host([data-dark-theme]) .reset-all-btn:hover {
        background: #4a4a4a;
        color: #fff;
      }
      :host([data-dark-theme]) .calm-notice {
        background: #333;
        color: #f0f0f0;
      }
      :host([data-dark-theme]) .calm-notice button,
      :host([data-dark-theme]) .page-outline a {
        color: #e0e0e0;
      }
      :host([data-dark-theme]) .page-outline a.current {
        background: #383838;
        color: #93c5fd;
      }
      :host([data-dark-theme]) .calm-notice.assertive {
        background: #450a0a;
      }
      :host([data-dark-theme]) .page-outline {
        border-left-color: #5a5a5a;
      }
      :host([data-dark-theme]) .profile-disclosure {
        background: #292929;
        border-color: #5a5a5a;
      }
      :host([data-dark-theme]) .profile-disclosure summary {
        color: #f1f5f9;
      }
      :host([data-dark-theme]) .reading-aids-grid > .toggle-row,
      :host([data-dark-theme]) .reading-aids-grid > .select-row,
      :host([data-dark-theme]) .reading-aids-grid > .range-row,
      :host([data-dark-theme]) .reading-aids-grid > .info-row {
        border-color: #4a4a4a;
      }
      :host([data-dark-theme]) .reading-aids-grid > .section-label {
        border-bottom-color: #4a4a4a;
      }
      :host([data-dark-theme]) .link-highlight-description {
        color: #bdbdbd;
      }

      .panel :is(
        .icon-btn,
        .panel-title,
        .view-mode-btn:not(.active),
        .settings-search,
        .settings-search input,
        .settings-search-empty,
        .tab:not(.active),
        .section-label,
        .profile-name,
        .contrast-btn:not(.active),
        .stepper-btn,
        .stepper-value,
        .align-btn:not(.active),
        .toggle-label,
        .toggle-description,
        .range-row,
        .select-row,
        .info-row,
        .speech-hint,
        .timer-settings label,
        .inline-status,
        .calm-notice,
        .profile-disclosure summary,
        .link-highlight-description
      ) {
        color: var(--panel-neutral-text);
      }
      .panel .settings-search input::placeholder {
        color: var(--panel-neutral-text);
      }
      :host([data-dark-theme]) .panel .settings-search input::placeholder,
      :host([data-dark-theme]) .panel .action-btn,
      :host([data-dark-theme]) .panel .reset-all-btn,
      :host([data-dark-theme]) .panel .calm-notice button,
      :host([data-dark-theme]) .panel .page-outline a:not(.current) {
        color: var(--panel-neutral-text);
      }

      @media (max-width: 420px) {
        .profile-grid,
        .contrast-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
        .panel-body {
          padding: 14px 12px 18px;
        }
        .panel-header {
          padding: 12px;
        }
      }
    `;
  }
  var init_widget = __esm({
    "src/styles/widget.ts"() {
      "use strict";
    }
  });

  // src/ui/panel.ts
  function text(key, t2) {
    return `<span data-i18n="${key}">${t2(key)}</span>`;
  }
  function selectedAttribute(state2, setting, value) {
    return String(state2[setting]) === value ? " selected" : "";
  }
  function escapeHtml(value) {
    return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function languageOptions(state2, t2, displayLanguage) {
    const automatic = `<option value="auto"${selectedAttribute(state2, "language", "auto")} data-i18n="automatic">${t2("automatic")}</option>`;
    const locales = getLanguageOptions(displayLanguage).map(
      ({ value, label }) => `<option value="${escapeHtml(value)}"${selectedAttribute(state2, "language", value)}>${escapeHtml(label)}</option>`
    ).join("");
    return `${automatic}${locales}`;
  }
  function updateLanguageOptions(select, state2, displayLanguage, t2) {
    select.innerHTML = languageOptions(state2, t2, displayLanguage);
    select.value = String(state2.language);
  }
  function syncProfileButtons(root, profile) {
    root.querySelectorAll(".profile-btn").forEach((button) => {
      const active = button.dataset.profile === profile;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }
  function setupProfileTooltips(root) {
    root.querySelectorAll(".profile-btn").forEach((button) => {
      let hovered = false;
      let focused = false;
      let dismissed = false;
      if (!button.querySelector("[role='tooltip']")) return;
      const render = () => {
        button.dataset.tooltipOpen = String(!dismissed && (hovered || focused));
        if (!hovered && !focused) dismissed = false;
      };
      button.addEventListener("pointerenter", (event) => {
        if (event.pointerType === "touch") return;
        hovered = true;
        render();
      });
      const tooltip = button.querySelector("[role='tooltip']");
      button.addEventListener("pointerleave", (event) => {
        if (event.relatedTarget && tooltip?.contains(event.relatedTarget))
          return;
        hovered = false;
        render();
      });
      tooltip?.addEventListener("pointerenter", () => {
        hovered = true;
        render();
      });
      tooltip?.addEventListener("pointerleave", () => {
        hovered = false;
        render();
      });
      button.addEventListener("focus", () => {
        focused = true;
        render();
      });
      button.addEventListener("blur", () => {
        focused = false;
        render();
      });
      button.addEventListener("click", () => {
        dismissed = true;
        button.dataset.tooltipOpen = "false";
      });
      button.addEventListener("keydown", (event) => {
        if (event.key !== "Escape" || button.dataset.tooltipOpen !== "true")
          return;
        dismissed = true;
        button.dataset.tooltipOpen = "false";
        event.preventDefault();
        event.stopPropagation();
      });
    });
  }
  function syncViewMode(root, simpleView) {
    const panel = root.querySelector("#a11y-panel");
    if (panel) panel.dataset.simpleView = String(simpleView);
    root.querySelectorAll("[data-view-mode]").forEach((button) => {
      const active = button.dataset.viewMode === (simpleView ? "simple" : "all");
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }
  function selectRow(state2, t2, options) {
    const className = options.extraClass ? ` ${options.extraClass}` : "";
    const choices = options.options.map(
      (option) => `<option value="${option.value}"${selectedAttribute(state2, options.setting, option.value)} data-i18n="${option.labelKey}">${t2(option.labelKey)}</option>`
    ).join("");
    return `
    <label class="select-row${className}" for="${options.id}">
      ${text(options.labelKey, t2)}
      <select id="${options.id}" data-setting="${options.setting}" data-i18n-label="${options.ariaKey}" aria-label="${t2(options.ariaKey)}">
        ${choices}
      </select>
    </label>`;
  }
  function rangeRow(state2, t2, options) {
    const output = options.setting === "speechRate" ? `${Number(state2[options.setting]).toFixed(1)}×` : options.setting === "dwellTime" ? `${String(state2[options.setting])} ms` : `${String(state2[options.setting])}%`;
    return `
    <div class="range-row">
      <span><label for="${options.id}">${text(options.labelKey, t2)}</label> <output data-value-for="${options.setting}">${output}</output></span>
      <div class="range-controls">
        <input id="${options.id}" class="range-control" type="range" min="${options.min}" max="${options.max}" step="${options.step}" data-setting="${options.setting}" value="${String(state2[options.setting])}" data-i18n-label="${options.ariaKey}" aria-label="${t2(options.ariaKey)}">
        <button type="button" class="range-stepper-btn" data-action="${options.setting}-down" data-i18n-label="decreaseValue" aria-label="${t2("decreaseValue")}">−</button>
        <button type="button" class="range-stepper-btn" data-action="${options.setting}-up" data-i18n-label="increaseValue" aria-label="${t2("increaseValue")}">+</button>
      </div>
    </div>`;
  }
  function toggleRow(state2, t2, options) {
    const className = options.extraClass ? ` ${options.extraClass}` : "";
    const description = options.descriptionKey ? `<span class="toggle-description" id="${options.setting}-description" data-i18n="${options.descriptionKey}">${t2(options.descriptionKey)}</span>` : options.extraClass ? `<span class="link-highlight-description" id="link-highlight-description" data-i18n="highlightLinksDescription">${t2("highlightLinksDescription")}</span>` : "";
    const describedBy = options.descriptionKey ? ` aria-describedby="${options.setting}-description"` : options.extraClass ? ' aria-describedby="link-highlight-description"' : "";
    return `
    <div class="toggle-row${className}">
      <span class="toggle-label">${text(options.labelKey, t2)}${description}</span>
      <button class="toggle" role="switch" aria-checked="${state2[options.setting]}" data-toggle="${options.setting}" data-i18n-label="${options.ariaKey}" aria-label="${t2(options.ariaKey)}"${describedBy}>
        <span class="toggle-thumb"></span>
      </button>
    </div>`;
  }
  function stepper(state2, t2, options) {
    return `
    <div class="section-label" data-i18n="${options.labelKey}">${t2(options.labelKey)}</div>
    <div class="stepper-row">
      <button class="stepper-btn" data-action="${options.setting}-down" data-i18n-label="${options.downKey}" aria-label="${t2(options.downKey)}">−</button>
      <span class="stepper-value" id="${options.setting}-val">${String(state2[options.setting])}%</span>
      <button class="stepper-btn" data-action="${options.setting}-up" data-i18n-label="${options.upKey}" aria-label="${t2(options.upKey)}">+</button>
      <button class="stepper-btn reset" data-action="${options.setting}-reset" data-i18n-label="${options.resetKey}" aria-label="${t2(options.resetKey)}" data-i18n-title="reset" title="${t2("reset")}">↺</button>
    </div>`;
  }
  function buildPanelMarkup(state2, t2, displayLanguage = detectLanguage(state2.language)) {
    return `
      <style id="a11y-widget-style"></style>
      <div id="wrapper" class="wrapper">
        <button
          id="a11y-trigger"
          class="trigger-btn"
          data-i18n-label="openSettings"
          aria-label="${t2("openSettings")}"
          aria-expanded="false"
          aria-controls="a11y-panel"
          data-i18n-title="widgetTitle"
          title="${t2("widgetTitle")}"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="28" height="28" aria-hidden="true" focusable="false">
            <circle cx="32" cy="32" r="30" fill="none" stroke="currentColor" stroke-width="4"/>
            <circle cx="32" cy="14" r="5" fill="currentColor"/>
            <path d="M20 30 h24 M32 18 v12 M24 42 l-4 12 M40 42 l4 12" stroke="currentColor" stroke-width="4" stroke-linecap="round" fill="none"/>
          </svg>
        </button>

        <div id="a11y-panel" class="panel hidden" data-simple-view="${state2.simpleView}" role="dialog" data-i18n-label="settingsDialog" aria-label="${t2("settingsDialog")}" tabindex="-1">
          <div class="panel-header">
            <div class="panel-heading">
              <span class="panel-title" data-i18n="settings">${t2("settings")}</span>
              <span id="save-status" class="save-status" role="status" aria-live="polite" aria-atomic="true"></span>
              <span id="profile-status" class="save-status" role="status" aria-live="polite" aria-atomic="true"></span>
            </div>
            <button id="a11y-close" class="icon-btn" data-i18n-label="closePanel" aria-label="${t2("closePanel")}" data-i18n-title="close" title="${t2("close")}">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
                <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/>
              </svg>
            </button>
          </div>
          <div class="panel-body">
            <div class="view-mode-switch" role="group" data-i18n-label="panelViewMode" aria-label="${t2("panelViewMode")}">
              <button class="view-mode-btn" type="button" data-view-mode="simple" aria-pressed="${state2.simpleView}" data-i18n="simpleView">${t2("simpleView")}</button>
              <button class="view-mode-btn" type="button" data-view-mode="all" aria-pressed="${!state2.simpleView}" data-i18n="allSettings">${t2("allSettings")}</button>
            </div>
            <div id="speech-status" class="inline-status speech-status" role="status" aria-live="polite"></div>

            <label class="select-row language-row" for="language-select">
              ${text("language", t2)}
              <select id="language-select" data-i18n-label="language" aria-label="${t2("language")}">
                ${languageOptions(state2, t2, displayLanguage)}
              </select>
            </label>

            ${selectRow(state2, t2, {
      id: "widget-theme",
      labelKey: "widgetAppearance",
      setting: "widgetTheme",
      ariaKey: "widgetAppearance",
      extraClass: "widget-theme-row",
      options: [
        { value: "system", labelKey: "system" },
        { value: "light", labelKey: "light" },
        { value: "dark", labelKey: "dark" }
      ]
    })}

            <div class="settings-search">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
                <circle cx="10.5" cy="10.5" r="5.5" fill="none" stroke="currentColor" stroke-width="2"/>
                <path d="m14.5 14.5 5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
              <input id="settings-search" type="search" data-i18n-placeholder="searchSettings" placeholder="${t2("searchSettings")}" data-i18n-label="searchSettings" aria-label="${t2("searchSettings")}" autocomplete="off">
            </div>
            <p id="settings-search-empty" class="settings-search-empty" role="status" aria-live="polite" aria-atomic="true" hidden data-i18n="noSettingsFound">${t2("noSettingsFound")}</p>

            <nav class="tabs" role="tablist" data-i18n-label="settingsCategories" aria-label="${t2("settingsCategories")}">
              <button class="tab" role="tab" aria-selected="false" aria-controls="tab-display" id="btn-display" tabindex="-1" data-i18n="display">${t2("display")}</button>
              <button class="tab active" role="tab" aria-selected="true" aria-controls="tab-reading" id="btn-reading" tabindex="0" data-i18n="readingAids">${t2("readingAids")}</button>
            </nav>

            <div class="tab-panel hidden" id="simple-profile-options">
              <div class="section-label" data-i18n="presets">${t2("presets")}</div>
              <div class="profile-grid">
                <button class="profile-btn" data-profile="vision" aria-pressed="${state2.profile === "vision"}" data-i18n-label="visualImpairment" aria-label="${t2("visualImpairment")}" aria-describedby="profile-tooltip-vision">
                  <span class="profile-icon">👁</span><span class="profile-name" data-i18n="visualImpairment">${t2("visualImpairment")}</span><span class="profile-tooltip" id="profile-tooltip-vision" role="tooltip" data-i18n="visualImpairmentDescription">${t2("visualImpairmentDescription")}</span>
                </button>
                <button class="profile-btn" data-profile="dyslexie" aria-pressed="${state2.profile === "dyslexie"}" data-i18n-label="dyslexia" aria-label="${t2("dyslexia")}" aria-describedby="profile-tooltip-dyslexie">
                  <span class="profile-icon">📖</span><span class="profile-name" data-i18n="dyslexia">${t2("dyslexia")}</span><span class="profile-tooltip" id="profile-tooltip-dyslexie" role="tooltip" data-i18n="dyslexiaDescription">${t2("dyslexiaDescription")}</span>
                </button>
                <button class="profile-btn" data-profile="adhs" aria-pressed="${state2.profile === "adhs"}" data-i18n-label="adhdMode" aria-label="${t2("adhdMode")}" aria-describedby="profile-tooltip-adhs">
                  <span class="profile-icon">🧠</span><span class="profile-name" data-i18n="adhdMode">${t2("adhdMode")}</span><span class="profile-tooltip" id="profile-tooltip-adhs" role="tooltip" data-i18n="adhdModeDescription">${t2("adhdModeDescription")}</span>
                </button>
                <button class="profile-btn" data-profile="motor" aria-pressed="${state2.profile === "motor"}" data-i18n-label="motorSkills" aria-label="${t2("motorSkills")}" aria-describedby="profile-tooltip-motor">
                  <span class="profile-icon">🖱</span><span class="profile-name" data-i18n="motorSkills">${t2("motorSkills")}</span><span class="profile-tooltip" id="profile-tooltip-motor" role="tooltip" data-i18n="motorSkillsDescription">${t2("motorSkillsDescription")}</span>
                </button>
                <button class="profile-btn" data-profile="kognitiv" aria-pressed="${state2.profile === "kognitiv"}" data-i18n-label="cognitive" aria-label="${t2("cognitive")}" aria-describedby="profile-tooltip-kognitiv">
                  <span class="profile-icon">💡</span><span class="profile-name" data-i18n="cognitive">${t2("cognitive")}</span><span class="profile-tooltip" id="profile-tooltip-kognitiv" role="tooltip" data-i18n="cognitiveDescription">${t2("cognitiveDescription")}</span>
                </button>
                <button class="profile-btn" data-profile="epilepsie" aria-pressed="${state2.profile === "epilepsie"}" data-i18n-label="reduceMotionProfile" aria-label="${t2("reduceMotionProfile")}" aria-describedby="profile-tooltip-epilepsie">
                  <span class="profile-icon">⚡</span><span class="profile-name" data-i18n="reduceMotionProfile">${t2("reduceMotionProfile")}</span><span class="profile-tooltip" id="profile-tooltip-epilepsie" role="tooltip" data-i18n="reduceMotionProfileDescription">${t2("reduceMotionProfileDescription")}</span>
                </button>
              </div>
              ${toggleRow(state2, t2, { labelKey: "largeTargets", setting: "largeTargets", ariaKey: "largeTargets" })}
            </div>

            <div id="simple-view-options" class="simple-view-options">
              ${rangeRow(state2, t2, { id: "simple-text-size", labelKey: "textSize", setting: "textSize", ariaKey: "textSize", min: 60, max: 400, step: 10 })}
              ${rangeRow(state2, t2, { id: "simple-line-height", labelKey: "lineHeight", setting: "lineHeight", ariaKey: "lineHeight", min: 60, max: 220, step: 5 })}
              <div class="section-label" data-i18n="contrast">${t2("contrast")}</div>
              <div class="contrast-grid">
                <button class="contrast-btn${state2.contrast === "normal" ? " active" : ""}" data-contrast="normal" aria-pressed="${state2.contrast === "normal"}" data-i18n="normal">${t2("normal")}</button>
                <button class="contrast-btn${state2.contrast === "dark" ? " active" : ""}" data-contrast="dark" aria-pressed="${state2.contrast === "dark"}" data-i18n="dark">${t2("dark")}</button>
                <button class="contrast-btn${state2.contrast === "light" ? " active" : ""}" data-contrast="light" aria-pressed="${state2.contrast === "light"}" data-i18n="light">${t2("light")}</button>
                <button class="contrast-btn${state2.contrast === "high" ? " active" : ""}" data-contrast="high" aria-pressed="${state2.contrast === "high"}" data-i18n="highContrast">${t2("highContrast")}</button>
              </div>
              ${toggleRow(state2, t2, { labelKey: "keyboardNavigation", setting: "keyboardNavigation", ariaKey: "keyboardNavigation", descriptionKey: "keyboardNavigationDescription" })}
              ${toggleRow(state2, t2, { labelKey: "stopAnimations", setting: "reduceDistractions", ariaKey: "stopAnimations" })}
              <div class="section-label" data-i18n="readAloud">${t2("readAloud")}</div>
              <div class="action-row">
                <button class="action-btn" type="button" data-speech="play" data-i18n-label="readAloud" aria-label="${t2("readAloud")}" data-i18n="readAloud">${t2("readAloud")}</button>
                <button class="action-btn" type="button" data-speech="pause" data-i18n-label="pauseReading" aria-label="${t2("pauseReading")}" data-i18n="pause">${t2("pause")}</button>
                <button class="action-btn" type="button" data-speech="stop" data-i18n-label="stopReading" aria-label="${t2("stopReading")}" data-i18n="stop">${t2("stop")}</button>
              </div>
              <p class="speech-hint" data-i18n="speechStartHint">${t2("speechStartHint")}</p>
            </div>

            <div class="tab-panel hidden" id="tab-display" role="tabpanel" aria-labelledby="btn-display">
              <div class="section-label" data-i18n="contrast">${t2("contrast")}</div>
              <div class="contrast-grid">
                <button class="contrast-btn${state2.contrast === "normal" ? " active" : ""}" data-contrast="normal" aria-pressed="${state2.contrast === "normal"}" data-i18n="normal">${t2("normal")}</button>
                <button class="contrast-btn${state2.contrast === "dark" ? " active" : ""}" data-contrast="dark" aria-pressed="${state2.contrast === "dark"}" data-i18n="dark">${t2("dark")}</button>
                <button class="contrast-btn${state2.contrast === "light" ? " active" : ""}" data-contrast="light" aria-pressed="${state2.contrast === "light"}" data-i18n="light">${t2("light")}</button>
                <button class="contrast-btn${state2.contrast === "high" ? " active" : ""}" data-contrast="high" aria-pressed="${state2.contrast === "high"}" data-i18n="highContrast">${t2("highContrast")}</button>
              </div>

              ${stepper(state2, t2, { setting: "textSize", labelKey: "textSize", downKey: "decreaseTextSize", upKey: "increaseTextSize", resetKey: "resetTextSize" })}
              ${stepper(state2, t2, { setting: "lineHeight", labelKey: "lineHeight", downKey: "decreaseLineHeight", upKey: "increaseLineHeight", resetKey: "resetLineHeight" })}
              ${stepper(state2, t2, { setting: "letterSpacing", labelKey: "letterSpacing", downKey: "decreaseLetterSpacing", upKey: "increaseLetterSpacing", resetKey: "resetLetterSpacing" })}

              <div class="section-label" data-i18n="textAlign">${t2("textAlign")}</div>
              <div class="align-row">
                ${ALIGN_OPTIONS.map(
      (option) => `<button class="align-btn${String(state2.textAlign) === option.value ? " active" : ""}" data-align="${option.value}" aria-pressed="${String(state2.textAlign) === option.value}" data-i18n="${option.labelKey}">${t2(option.labelKey)}</button>`
    ).join("")}
              </div>
            </div>

            <div class="tab-panel" id="tab-reading" role="tabpanel" aria-labelledby="btn-reading">
              <details class="profile-disclosure" data-profile-settings="general">
                <summary data-i18n="generalReadingAids">${t2("generalReadingAids")}</summary>
                <div class="profile-settings-content reading-aids-grid">
                  <div class="section-label" data-i18n="reading">${t2("reading")}</div>
                  ${rangeRow(state2, t2, { id: "general-text-size", labelKey: "fontSize", setting: "textSize", ariaKey: "fontSize", min: 60, max: 400, step: 10 })}
                  ${toggleRow(state2, t2, { labelKey: "readingProgress", setting: "readingProgress", ariaKey: "showReadingProgress" })}
                  ${toggleRow(state2, t2, { labelKey: "showReadingTime", setting: "readingTime", ariaKey: "showReadingTime" })}
                  <div id="reading-time-row" class="info-row"><span data-i18n="estimatedReadingTime">${t2("estimatedReadingTime")}</span><strong id="reading-time">${t2("calculating")}</strong></div>

                  <div class="section-label" data-i18n="focusTools">${t2("focusTools")}</div>
                  ${toggleRow(state2, t2, { labelKey: "readingRuler", setting: "readingRuler", ariaKey: "enableReadingRuler" })}
                  ${selectRow(state2, t2, {
      id: "ruler-movement",
      labelKey: "rulerMovement",
      setting: "rulerMovement",
      ariaKey: "rulerMovement",
      options: [
        { value: "snap", labelKey: "snapToLines" },
        { value: "pointer", labelKey: "followPointer" }
      ]
    })}

                  <div class="section-label" data-i18n="visualReadingAids">${t2("visualReadingAids")}</div>
                  ${toggleRow(state2, t2, { labelKey: "highlightLinks", setting: "linkHighlight", ariaKey: "highlightLinks", extraClass: "link-highlight-setting" })}
                  ${toggleRow(state2, t2, { labelKey: "markHeadings", setting: "headingHighlight", ariaKey: "markHeadings" })}
                  ${toggleRow(state2, t2, { labelKey: "grayscale", setting: "grayscale", ariaKey: "enableGrayscale" })}
                  ${toggleRow(state2, t2, { labelKey: "readingMagnifier", setting: "readingMagnifier", ariaKey: "enableReadingMagnifier" })}

                  ${selectRow(state2, t2, {
      id: "widget-position",
      labelKey: "widgetPosition",
      setting: "widgetPosition",
      ariaKey: "widgetPosition",
      options: [
        { value: "bottom-left", labelKey: "positionBottomLeft" },
        {
          value: "bottom-right",
          labelKey: "positionBottomRight"
        },
        { value: "top-left", labelKey: "positionTopLeft" },
        { value: "top-right", labelKey: "positionTopRight" }
      ]
    })}
                  ${toggleRow(state2, t2, {
      labelKey: "closePanelOnOutsideClick",
      setting: "closeOnOutsideClick",
      ariaKey: "closePanelOnOutsideClick"
    })}

                  <div class="section-label" data-i18n="readAloud">${t2("readAloud")}</div>
                  <div class="action-row">
                    <button class="action-btn" type="button" data-speech="play" data-i18n-label="readAloud" aria-label="${t2("readAloud")}" data-i18n="readAloud">${t2("readAloud")}</button>
                    <button class="action-btn" type="button" data-speech="pause" data-i18n-label="pauseReading" aria-label="${t2("pauseReading")}" data-i18n="pause">${t2("pause")}</button>
                    <button class="action-btn" type="button" data-speech="stop" data-i18n-label="stopReading" aria-label="${t2("stopReading")}" data-i18n="stop">${t2("stop")}</button>
                  </div>
                  <p class="speech-hint" data-i18n="speechStartHint">${t2("speechStartHint")}</p>
                  ${selectRow(state2, t2, { id: "speech-voice", labelKey: "speechVoice", setting: "speechVoice", ariaKey: "speechVoice", options: [{ value: "auto", labelKey: "speechVoiceAutomatic" }] })}
                  ${rangeRow(state2, t2, { id: "speech-rate", labelKey: "speechRate", setting: "speechRate", ariaKey: "speechRate", min: 0.7, max: 1.5, step: 0.1 })}
                </div>
              </details>

              <details class="profile-disclosure" data-profile-settings="vision">
                <summary data-i18n="visualImpairment">${t2("visualImpairment")}</summary>
                <div class="profile-settings-content reading-aids-grid">
                  ${rangeRow(state2, t2, { id: "vision-text-size", labelKey: "fontSize", setting: "textSize", ariaKey: "fontSizeVisual", min: 80, max: 400, step: 5 })}
                  ${rangeRow(state2, t2, { id: "vision-line-height", labelKey: "lineHeight", setting: "lineHeight", ariaKey: "lineHeightVisual", min: 100, max: 220, step: 5 })}
                  ${rangeRow(state2, t2, { id: "vision-letter-spacing", labelKey: "letterSpacing", setting: "letterSpacing", ariaKey: "letterSpacingVisual", min: 100, max: 180, step: 5 })}
                  ${selectRow(state2, t2, { id: "vision-font", labelKey: "readingFont", setting: "readingFont", ariaKey: "readingFontVisual", options: FONT_OPTIONS })}
                  ${toggleRow(state2, t2, { labelKey: "highlightLinks", setting: "linkHighlight", ariaKey: "visualHighlightLinks" })}
                  ${toggleRow(state2, t2, { labelKey: "highlightHeadings", setting: "headingHighlight", ariaKey: "visualHighlightHeadings" })}
                  ${toggleRow(state2, t2, { labelKey: "limitLongLines", setting: "constrainLineWidth", ariaKey: "visualLimitLines" })}
                  ${toggleRow(state2, t2, { labelKey: "grayscale", setting: "grayscale", ariaKey: "visualGrayscale" })}
                  ${toggleRow(state2, t2, { labelKey: "readingMagnifier", setting: "readingMagnifier", ariaKey: "enableReadingMagnifier" })}
                </div>
              </details>

              <details class="profile-disclosure" data-profile-settings="dyslexie">
                <summary data-i18n="dyslexiaSettings">${t2("dyslexiaSettings")}</summary>
                <div class="profile-settings-content reading-aids-grid">
                  ${selectRow(state2, t2, { id: "dyslexie-font", labelKey: "readingFont", setting: "readingFont", ariaKey: "dyslexiaFont", options: DYSLEXIA_FONT_OPTIONS })}
                  ${rangeRow(state2, t2, { id: "dyslexie-text-size", labelKey: "fontSize", setting: "textSize", ariaKey: "fontSize", min: 80, max: 200, step: 10 })}
                  ${rangeRow(state2, t2, { id: "dyslexie-line-height", labelKey: "lineHeight", setting: "lineHeight", ariaKey: "lineHeight", min: 100, max: 220, step: 10 })}
                  ${rangeRow(state2, t2, { id: "dyslexie-letter-spacing", labelKey: "letterSpacing", setting: "letterSpacing", ariaKey: "letterSpacing", min: 100, max: 180, step: 5 })}
                  ${rangeRow(state2, t2, { id: "dyslexie-word-spacing", labelKey: "wordSpacing", setting: "wordSpacing", ariaKey: "wordSpacing", min: 80, max: 180, step: 5 })}
                  ${toggleRow(state2, t2, { labelKey: "limitLongLines", setting: "constrainLineWidth", ariaKey: "limitLongLines" })}
                  ${selectRow(state2, t2, {
      id: "dyslexie-background",
      labelKey: "backgroundColor",
      setting: "colorTheme",
      ariaKey: "backgroundColor",
      options: [
        { value: "normal", labelKey: "default" },
        { value: "cream", labelKey: "cream" },
        { value: "lightblue", labelKey: "lightBlue" }
      ]
    })}
                </div>
              </details>

              <details class="profile-disclosure" data-profile-settings="kognitiv">
                <summary data-i18n="cognitiveSettings">${t2("cognitiveSettings")}</summary>
                <div class="profile-settings-content reading-aids-grid">
                  ${selectRow(state2, t2, { id: "kognitiv-font", labelKey: "readingFont", setting: "readingFont", ariaKey: "readingFontCognitive", options: FONT_OPTIONS })}
                  ${rangeRow(state2, t2, { id: "kognitiv-text-size", labelKey: "fontSize", setting: "textSize", ariaKey: "fontSizeCognitive", min: 80, max: 200, step: 10 })}
                  ${rangeRow(state2, t2, { id: "kognitiv-line-height", labelKey: "lineHeight", setting: "lineHeight", ariaKey: "lineHeightCognitive", min: 100, max: 220, step: 10 })}
                  ${rangeRow(state2, t2, { id: "kognitiv-letter-spacing", labelKey: "letterSpacing", setting: "letterSpacing", ariaKey: "letterSpacingCognitive", min: 100, max: 180, step: 5 })}
                  ${rangeRow(state2, t2, { id: "kognitiv-word-spacing", labelKey: "wordSpacing", setting: "wordSpacing", ariaKey: "wordSpacingCognitive", min: 80, max: 180, step: 5 })}
                  ${selectRow(state2, t2, { id: "kognitiv-text-align", labelKey: "textAlign", setting: "textAlign", ariaKey: "textAlignCognitive", options: ALIGN_OPTIONS })}
                  ${toggleRow(state2, t2, { labelKey: "limitLongLines", setting: "constrainLineWidth", ariaKey: "limitLongLines" })}
                  ${toggleRow(state2, t2, { labelKey: "stopAnimations", setting: "reduceDistractions", ariaKey: "stopAnimationsCognitive" })}
                  ${toggleRow(state2, t2, { labelKey: "calmNotices", setting: "calmNotifications", ariaKey: "calmNotices" })}
                </div>
              </details>

              <details class="profile-disclosure" data-profile-settings="adhs">
                <summary data-i18n="adhdMode">${t2("adhdMode")}</summary>
                <div class="profile-settings-content reading-aids-grid">
                  <div class="section-label" data-i18n="orientation">${t2("orientation")}</div>
                  ${toggleRow(state2, t2, { labelKey: "focusMask", setting: "focusMode", ariaKey: "enableFocusMask" })}
                  ${rangeRow(state2, t2, { id: "ruler-height", labelKey: "maskHeight", setting: "rulerHeight", ariaKey: "maskHeight", min: 60, max: 240, step: 10 })}

                  <div class="section-label" data-i18n="distractions">${t2("distractions")}</div>
                  ${toggleRow(state2, t2, { labelKey: "stopAnimations", setting: "reduceDistractions", ariaKey: "stopAnimations" })}
                  ${toggleRow(state2, t2, { labelKey: "hideBanners", setting: "hideDistractions", ariaKey: "hideBanners" })}

                  <div class="section-label" data-i18n="reading">${t2("reading")}</div>
                  ${toggleRow(state2, t2, { labelKey: "bionicReading", setting: "bionicReading", ariaKey: "enableBionicReading" })}
                  ${selectRow(state2, t2, { id: "reading-font", labelKey: "readingFont", setting: "readingFont", ariaKey: "readingFont", options: ADHD_FONT_OPTIONS })}
                  ${rangeRow(state2, t2, { id: "word-spacing", labelKey: "wordSpacing", setting: "wordSpacing", ariaKey: "wordSpacing", min: 80, max: 180, step: 5 })}
                  ${toggleRow(state2, t2, { labelKey: "limitWidth60", setting: "constrainLineWidth", ariaKey: "limitWidth60" })}
                  ${toggleRow(state2, t2, { labelKey: "highlightCurrentParagraph", setting: "highlightParagraph", ariaKey: "highlightCurrentParagraph" })}
                  ${toggleRow(state2, t2, { labelKey: "highlightSentenceWhileReading", setting: "highlightSentence", ariaKey: "highlightSentenceWhileReading" })}

                  <div class="section-label" data-i18n="readingTimeAndTimer">${t2("readingTimeAndTimer")}</div>
                  ${toggleRow(state2, t2, { labelKey: "enableFocusTimer", setting: "pomodoroEnabled", ariaKey: "enableFocusTimer" })}
                  <div id="timer-controls"${state2.pomodoroEnabled ? "" : " hidden"}>
                    <div class="timer-settings">
                      <label for="pomodoro-minutes" data-i18n="focusMinutes">${t2("focusMinutes")}</label>
                      <div class="timer-duration-input">
                        <input id="pomodoro-minutes" type="number" min="0" max="90" data-setting="pomodoroMinutes" value="${String(state2.pomodoroMinutes).padStart(2, "0")}" data-i18n-label="focusMinutes" aria-label="${t2("focusMinutes")}">
                        <span class="timer-duration-separator" aria-hidden="true">:</span>
                        <input id="pomodoro-seconds" type="number" min="0" max="59" step="1" data-setting="pomodoroSeconds" value="${String(state2.pomodoroSeconds).padStart(2, "0")}" data-i18n-label="focusSeconds" aria-label="${t2("focusSeconds")}">
                      </div>
                      <label for="break-minutes" data-i18n="breakMinutes">${t2("breakMinutes")}</label>
                      <div class="timer-duration-input">
                        <input id="break-minutes" type="number" min="0" max="30" data-setting="breakMinutes" value="${String(state2.breakMinutes).padStart(2, "0")}" data-i18n-label="breakMinutes" aria-label="${t2("breakMinutes")}">
                        <span class="timer-duration-separator" aria-hidden="true">:</span>
                        <input id="break-seconds" type="number" min="0" max="59" step="1" data-setting="breakSeconds" value="${String(state2.breakSeconds).padStart(2, "0")}" data-i18n-label="breakSeconds" aria-label="${t2("breakSeconds")}">
                      </div>
                    </div>
                    <div class="action-row">
                      <button class="action-btn" type="button" data-timer="start" data-i18n="start">${t2("start")}</button>
                      <button class="action-btn" type="button" data-timer="pause" data-i18n="pause">${t2("pause")}</button>
                      <button class="action-btn" type="button" data-timer="reset" data-i18n="reset">${t2("reset")}</button>
                    </div>
                    <div id="timer-status" class="inline-status" role="timer" aria-live="off">${String(state2.pomodoroMinutes).padStart(2, "0")}:${String(state2.pomodoroSeconds).padStart(2, "0")} ${t2("focus")}</div>
                    <div id="timer-notice" class="calm-notice" role="status" aria-live="polite" hidden>
                      <span id="timer-notice-text"></span>
                      <button type="button" data-dismiss="timer-notice" data-i18n-label="closeNotice" aria-label="${t2("closeNotice")}" data-i18n="close">${t2("close")}</button>
                    </div>
                    ${toggleRow(state2, t2, { labelKey: "timerTone", setting: "timerSound", ariaKey: "timerTone" })}
                  </div>

                  <div class="section-label" data-i18n="summaryStructure">${t2("summaryStructure")}</div>
                  ${toggleRow(state2, t2, { labelKey: "showOutline", setting: "summaryMode", ariaKey: "showOutline" })}
                  <div id="page-outline" class="page-outline" hidden></div>
                  ${toggleRow(state2, t2, { labelKey: "collapsibleParagraphs", setting: "collapseLongParagraphs", ariaKey: "collapsibleParagraphs" })}

                  <div class="section-label" data-i18n="calmAppearance">${t2("calmAppearance")}</div>
                  ${selectRow(state2, t2, {
      id: "color-theme",
      labelKey: "colorScheme",
      setting: "colorTheme",
      ariaKey: "colorScheme",
      options: [
        { value: "normal", labelKey: "default" },
        { value: "soft", labelKey: "muted" },
        { value: "sepia", labelKey: "sepia" },
        { value: "dark", labelKey: "dark" },
        { value: "cream", labelKey: "cream" },
        { value: "lightblue", labelKey: "lightBlue" }
      ]
    })}
                  ${toggleRow(state2, t2, { labelKey: "reduceSaturation", setting: "reducedSaturation", ariaKey: "reduceSaturation" })}
                  ${toggleRow(state2, t2, { labelKey: "calmNotices", setting: "calmNotifications", ariaKey: "calmNotices" })}
                </div>
              </details>

              <details class="profile-disclosure" data-profile-settings="motor">
                <summary data-i18n="motorSkills">${t2("motorSkills")}</summary>
                <div class="profile-settings-content reading-aids-grid">
                  ${toggleRow(state2, t2, { labelKey: "largeCursor", setting: "largeCursor", ariaKey: "largeCursor" })}
                  ${toggleRow(state2, t2, { labelKey: "strongFocusRing", setting: "strongFocusRing", ariaKey: "strongFocusRing" })}
                  ${toggleRow(state2, t2, { labelKey: "targetSpacing", setting: "targetSpacing", ariaKey: "targetSpacing" })}
                  ${toggleRow(state2, t2, { labelKey: "doubleClickProtection", setting: "doubleClickProtection", ariaKey: "doubleClickProtection" })}
                  ${toggleRow(state2, t2, { labelKey: "dwellClick", setting: "dwellClick", ariaKey: "dwellClick" })}
                  ${rangeRow(state2, t2, { id: "dwell-time", labelKey: "dwellTime", setting: "dwellTime", ariaKey: "dwellTime", min: 500, max: 3e3, step: 100 })}
                </div>
              </details>
            </div>
            <button id="reset-all" class="reset-all-btn" type="button" data-i18n="resetEverything">${t2("resetEverything")}</button>
          </div>
        </div>
        <div id="timer-floating-status" class="timer-floating-status" hidden>
          <span id="timer-floating-text" role="timer" aria-live="off"></span>
          <button id="timer-floating-pause" class="action-btn timer-floating-pause" type="button" data-timer="pause" data-i18n-label="pause" aria-label="${t2("pause")}" data-i18n-title="pause" title="${t2("pause")}">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
              <path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/>
            </svg>
          </button>
        </div>
      </div>
      <div id="reading-progress" class="reading-progress" role="progressbar" data-i18n-label="readingProgress" aria-label="${t2("readingProgress")}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-valuetext="${t2("readingProgressPercentAria", { percent: 0 })}">
        <div class="reading-progress-fill" id="reading-progress-fill"></div>
        <span class="reading-progress-label" id="reading-progress-label">${t2("readingProgressLabel")}</span>
      </div>
      <div id="focus-mask-overlay" class="focus-mask-overlay" aria-hidden="true"></div>
      <div id="reading-ruler" class="reading-ruler" aria-hidden="true"></div>
      <div id="reading-magnifier" class="reading-magnifier" aria-hidden="true">
        <span class="reading-magnifier-title" data-i18n="magnifierTitle">${t2("magnifierTitle")}</span>
        <div id="reading-magnifier-viewport" class="reading-magnifier-viewport">
          <div id="reading-magnifier-content" class="reading-magnifier-content"></div>
        </div>
      </div>
    `;
  }
  var SYSTEM_FONT, ATKINSON_FONT, LEXEND_FONT, OPEN_DYSLEXIC_FONT, FONT_OPTIONS, DYSLEXIA_FONT_OPTIONS, ADHD_FONT_OPTIONS, ALIGN_OPTIONS;
  var init_panel = __esm({
    "src/ui/panel.ts"() {
      "use strict";
      init_language();
      SYSTEM_FONT = { value: "system", labelKey: "system" };
      ATKINSON_FONT = {
        value: "atkinson",
        labelKey: "fontAtkinson"
      };
      LEXEND_FONT = {
        value: "lexend",
        labelKey: "fontLexend"
      };
      OPEN_DYSLEXIC_FONT = {
        value: "opendyslexic",
        labelKey: "fontOpenDyslexic"
      };
      FONT_OPTIONS = [
        SYSTEM_FONT,
        ATKINSON_FONT,
        LEXEND_FONT,
        OPEN_DYSLEXIC_FONT
      ];
      DYSLEXIA_FONT_OPTIONS = [
        SYSTEM_FONT,
        OPEN_DYSLEXIC_FONT,
        LEXEND_FONT,
        ATKINSON_FONT
      ];
      ADHD_FONT_OPTIONS = [
        SYSTEM_FONT,
        OPEN_DYSLEXIC_FONT,
        ATKINSON_FONT,
        LEXEND_FONT
      ];
      ALIGN_OPTIONS = [
        { value: "standard", labelKey: "default" },
        { value: "left", labelKey: "left" },
        { value: "center", labelKey: "centered" }
      ];
    }
  });

  // src/ui/controls.ts
  function setupControls(ctx, hooks) {
    const { shadow } = ctx;
    function markProfileCustom() {
      if (getState().profile !== null) setSetting("profile", null);
    }
    const searchInput = shadow.querySelector("#settings-search");
    const searchEmpty = shadow.querySelector(
      "#settings-search-empty"
    );
    const panel = shadow.querySelector("#a11y-panel");
    const viewModeButtons = Array.from(
      shadow.querySelectorAll("[data-view-mode]")
    );
    const tabButtons = Array.from(
      shadow.querySelectorAll("button.tab")
    );
    const tabPanels = Array.from(
      shadow.querySelectorAll(".tab-panel")
    );
    const originalDetails = /* @__PURE__ */ new Map();
    const searchableSelector = ".profile-btn, .toggle-row, .range-row, .select-row, .stepper-row, .contrast-btn, .align-btn, .action-row, .timer-settings, .info-row, .section-label, .profile-disclosure > summary";
    viewModeButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const mode = button.dataset.viewMode;
        if (mode !== "simple" && mode !== "all") return;
        setSetting("simpleView", mode === "simple");
        hooks.applyChange();
        hooks.onViewModeChange(mode);
      });
    });
    function updateSearchEmpty(noResults) {
      if (!searchEmpty) return;
      if (noResults && searchEmpty.hidden) {
        searchEmpty.hidden = false;
        searchEmpty.textContent = ctx.t("noSettingsFound");
      } else if (!noResults && !searchEmpty.hidden) {
        searchEmpty.textContent = "";
        searchEmpty.hidden = true;
      }
    }
    searchInput?.addEventListener("input", () => {
      const query = searchInput.value.trim().toLocaleLowerCase();
      panel?.classList.toggle("searching", Boolean(query));
      if (!query) {
        updateSearchEmpty(false);
        tabButtons.forEach((button) => {
          button.hidden = false;
        });
        tabPanels.forEach((panel2) => {
          panel2.hidden = false;
        });
        shadow.querySelectorAll(searchableSelector).forEach((element) => {
          element.hidden = false;
        });
        shadow.querySelectorAll(".profile-disclosure").forEach((details) => {
          details.hidden = false;
          details.open = originalDetails.get(details) ?? false;
        });
        const activeTab = tabButtons.find(
          (button) => button.classList.contains("active")
        );
        tabPanels.forEach((panel2) => {
          panel2.classList.toggle(
            "hidden",
            panel2.id !== activeTab?.getAttribute("aria-controls")
          );
        });
        return;
      }
      const candidates = Array.from(
        shadow.querySelectorAll(searchableSelector)
      );
      const matches = /* @__PURE__ */ new Set();
      candidates.forEach((candidate) => {
        const haystack = `${candidate.textContent ?? ""} ${candidate.getAttribute("aria-label") ?? ""}`.toLocaleLowerCase();
        const matched = haystack.includes(query);
        candidate.hidden = !matched;
        if (matched) matches.add(candidate);
      });
      shadow.querySelectorAll(".profile-disclosure").forEach((details) => {
        if (!originalDetails.has(details)) {
          originalDetails.set(details, details.open);
        }
        const summary = details.querySelector("summary");
        const summaryMatched = summary && `${summary.textContent ?? ""} ${summary.getAttribute("aria-label") ?? ""}`.toLocaleLowerCase().includes(query);
        const childMatches = candidates.filter(
          (candidate) => details.contains(candidate) && matches.has(candidate)
        );
        const matched = Boolean(summaryMatched) || childMatches.length > 0;
        details.hidden = !matched;
        if (matched) details.open = true;
        if (summaryMatched) {
          candidates.forEach((candidate) => {
            if (details.contains(candidate)) {
              candidate.hidden = false;
              matches.add(candidate);
            }
          });
        }
      });
      tabButtons.forEach((button) => {
        button.hidden = false;
      });
      let firstMatchingPanel = null;
      tabPanels.forEach((panel2) => {
        const tabButton = tabButtons.find(
          (button) => button.getAttribute("aria-controls") === panel2.id
        );
        const tabMatches = tabButton ? `${tabButton.textContent ?? ""}`.toLocaleLowerCase().includes(query) : false;
        const hasMatch = tabMatches || Array.from(
          panel2.querySelectorAll(searchableSelector)
        ).some((candidate) => matches.has(candidate));
        panel2.hidden = !hasMatch;
        panel2.classList.toggle("hidden", !hasMatch);
        if (hasMatch && !firstMatchingPanel) firstMatchingPanel = panel2;
      });
      const matchingTabButton = firstMatchingPanel ? tabButtons.find(
        (button) => button.getAttribute("aria-controls") === firstMatchingPanel?.id
      ) : void 0;
      if (matchingTabButton) {
        tabButtons.forEach((button) => {
          const active = button === matchingTabButton;
          button.classList.toggle("active", active);
          button.setAttribute("aria-selected", String(active));
          button.setAttribute("tabindex", active ? "0" : "-1");
        });
      }
      updateSearchEmpty(firstMatchingPanel === null);
    });
    ctx.shadow.querySelector("#language-select")?.addEventListener("change", (event) => {
      const value = event.currentTarget.value;
      const language = value === "auto" || isLocaleCode(value) ? value : "auto";
      setSetting("language", language);
      hooks.onLanguageChange(language);
    });
    shadow.querySelectorAll(".profile-btn").forEach((button) => {
      button.addEventListener("click", () => {
        const profile = button.dataset.profile;
        if (!profile) return;
        const profileName = button.querySelector(".profile-name")?.textContent?.trim() || profile;
        const preset = PROFILE_PRESETS[profile];
        const state2 = getState();
        if (preset) {
          if (state2.profile === profile) {
            Object.keys(preset).forEach((key) => {
              Object.assign(state2, {
                [key]: DEFAULTS[key]
              });
            });
            state2.profile = null;
          } else {
            const previous = state2.profile ? PROFILE_PRESETS[state2.profile] : void 0;
            if (previous) {
              const newKeys = new Set(Object.keys(preset));
              Object.keys(previous).forEach((key) => {
                if (!newKeys.has(key)) {
                  Object.assign(state2, {
                    [key]: DEFAULTS[key]
                  });
                }
              });
            }
            state2.profile = profile;
            Object.assign(state2, preset);
          }
        } else {
          const previous = state2.profile ? PROFILE_PRESETS[state2.profile] : void 0;
          if (previous) {
            Object.keys(previous).forEach((key) => {
              Object.assign(state2, {
                [key]: DEFAULTS[key]
              });
            });
          }
          state2.profile = state2.profile === profile ? null : profile;
        }
        shadow.querySelectorAll("[data-profile-settings]").forEach((details) => {
          details.toggleAttribute("open", false);
        });
        hooks.applyChange();
        hooks.onProfileChange(profileName, state2.profile === profile);
        if (preset && state2.profile === profile) hooks.onPresetApplied(null);
      });
    });
    shadow.querySelector("#reset-all")?.addEventListener("click", hooks.onReset);
    shadow.querySelectorAll("button[data-speech]").forEach((button) => {
      button.addEventListener("click", () => {
        const action = button.dataset.speech;
        if (action === "play" || action === "pause" || action === "stop")
          hooks.onSpeech(action);
      });
    });
    shadow.querySelectorAll("button[data-timer]").forEach((button) => {
      button.addEventListener("click", () => {
        const action = button.dataset.timer;
        if (action === "start" || action === "pause" || action === "reset")
          hooks.onTimer(action);
      });
    });
    shadow.querySelector('[data-dismiss="timer-notice"]')?.addEventListener("click", hooks.onDismissNotice);
    shadow.querySelectorAll(".contrast-btn").forEach((button) => {
      button.addEventListener("click", () => {
        const value = button.dataset.contrast;
        if (value === "normal" || value === "dark" || value === "light" || value === "high") {
          setSetting("contrast", value);
          markProfileCustom();
          hooks.applyChange();
        }
      });
    });
    shadow.querySelectorAll(".stepper-btn").forEach((button) => {
      button.addEventListener("click", () => {
        const [rawKey, action] = (button.dataset.action ?? "").split("-");
        if (rawKey !== "textSize" && rawKey !== "lineHeight" && rawKey !== "letterSpacing")
          return;
        const key = rawKey;
        const limits = STEPPERS[key];
        const current = getState()[key];
        if (action === "reset") setSetting(key, DEFAULTS[key]);
        else if (action === "up")
          setSetting(key, Math.min(current + limits.step, limits.max));
        else if (action === "down")
          setSetting(key, Math.max(current - limits.step, limits.min));
        else return;
        markProfileCustom();
        hooks.applyChange();
      });
    });
    shadow.querySelectorAll(".range-stepper-btn").forEach((button) => {
      button.addEventListener("click", () => {
        const [rawKey, action] = (button.dataset.action ?? "").split("-");
        if (!rawKey || !action) return;
        const input = shadow.querySelector(
          `input.range-control[data-setting="${rawKey}"]`
        );
        if (!input) return;
        const min = Number(input.min) || 0;
        const max = Number(input.max) || 100;
        const step = Number(input.step) || 1;
        const current = Number(getState()[rawKey]) || 0;
        if (action === "up") {
          setValidatedSetting(rawKey, Math.min(max, current + step));
        } else if (action === "down") {
          setValidatedSetting(rawKey, Math.max(min, current - step));
        } else {
          return;
        }
        markProfileCustom();
        hooks.applyChange();
      });
    });
    shadow.querySelectorAll(".align-btn").forEach((button) => {
      button.addEventListener("click", () => {
        const value = button.dataset.align;
        if (value === "standard" || value === "left" || value === "center") {
          setSetting("textAlign", value);
          markProfileCustom();
          hooks.applyChange();
        }
      });
    });
    shadow.querySelectorAll("[data-setting]").forEach((input) => {
      const updateSetting = () => {
        const key = input.dataset.setting;
        if (!key) return;
        if (input instanceof HTMLInputElement && (input.type === "range" || input.type === "number")) {
          const numeric = Number(input.value);
          const min = input.min === "" ? numeric : Number(input.min);
          const max = input.max === "" ? numeric : Number(input.max);
          const bounded = Math.min(max, Math.max(min, numeric));
          const value = key === "pomodoroSeconds" || key === "breakSeconds" ? Math.trunc(bounded) : bounded;
          setValidatedSetting(key, value);
        } else {
          setValidatedSetting(key, input.value);
        }
        if (key === "widgetPosition") {
          setSetting("widgetPositionX", null);
          setSetting("widgetPositionY", null);
        }
        markProfileCustom();
        if (key === "pomodoroMinutes" || key === "pomodoroSeconds" || key === "breakMinutes" || key === "breakSeconds") {
          hooks.onTimerSettingChange();
        }
        hooks.applyChange();
      };
      input.addEventListener(
        input instanceof HTMLInputElement && input.type === "range" ? "input" : "change",
        updateSetting
      );
    });
    shadow.querySelectorAll("button.toggle").forEach((button) => {
      button.addEventListener("click", () => {
        const key = button.dataset.toggle;
        if (!key) return;
        toggleBooleanSetting(key);
        markProfileCustom();
        if (key === "timerSound") hooks.onTimerSoundChange();
        if (key === "readingRuler" && !getState().readingRuler)
          setSetting("focusMode", false);
        hooks.applyChange();
      });
    });
  }
  var init_controls = __esm({
    "src/ui/controls.ts"() {
      "use strict";
      init_config();
      init_state();
      init_i18n();
      init_accessibility();
    }
  });

  // src/ui/tabs.ts
  function setupTabs(shadow) {
    const tabButtons = Array.from(
      shadow.querySelectorAll("button.tab")
    );
    const panels = Array.from(shadow.querySelectorAll(".tab-panel"));
    function switchTab(button) {
      tabButtons.forEach((candidate) => {
        candidate.classList.remove("active");
        candidate.setAttribute("aria-selected", "false");
        candidate.setAttribute("tabindex", "-1");
      });
      panels.forEach((panel) => panel.classList.add("hidden"));
      button.classList.add("active");
      button.setAttribute("aria-selected", "true");
      button.setAttribute("tabindex", "0");
      const controls = button.getAttribute("aria-controls");
      const target = controls ? shadow.getElementById(controls) : null;
      if (target) target.classList.remove("hidden");
    }
    tabButtons.forEach((button) => {
      button.addEventListener("click", () => switchTab(button));
      button.addEventListener("keydown", (event) => {
        const index = tabButtons.indexOf(button);
        let next = -1;
        if (event.key === "ArrowRight") next = (index + 1) % tabButtons.length;
        if (event.key === "ArrowLeft")
          next = (index - 1 + tabButtons.length) % tabButtons.length;
        if (next >= 0) {
          event.preventDefault();
          tabButtons[next].focus();
          switchTab(tabButtons[next]);
        }
      });
    });
    return {
      switchTab(id) {
        const button = shadow.getElementById(id);
        if (button instanceof HTMLButtonElement) switchTab(button);
      }
    };
  }
  var init_tabs = __esm({
    "src/ui/tabs.ts"() {
      "use strict";
    }
  });

  // src/ui/theme.ts
  function setupWidgetTheme(host, getState2) {
    const systemScheme = window.matchMedia?.("(prefers-color-scheme: dark)") ?? null;
    function update() {
      const dark = getState2().widgetTheme === "dark" || getState2().widgetTheme === "system" && !!systemScheme?.matches;
      host.toggleAttribute("data-dark-theme", dark);
    }
    if (systemScheme?.addEventListener) {
      systemScheme.addEventListener("change", update);
    } else if (systemScheme?.addListener) {
      systemScheme.addListener(update);
    }
    return { update };
  }
  var init_theme = __esm({
    "src/ui/theme.ts"() {
      "use strict";
    }
  });

  // src/ui/widget.ts
  function get(root, selector) {
    const element = root.querySelector(selector);
    if (!element)
      throw new Error(`Accessibility widget element missing: ${selector}`);
    return element;
  }
  function syncWidgetPosition(host, wrapper, panel, position, x = null, y = null, offsetX = CONFIG.offsetX, offsetY = CONFIG.offsetY) {
    let opensDown = position.startsWith("top");
    let opensRight = position.endsWith("left");
    host.style.top = "0";
    host.style.right = "0";
    host.style.bottom = "0";
    host.style.left = "0";
    if (x !== null && y !== null) {
      const bounds = wrapper.getBoundingClientRect();
      const left = Math.round(
        Math.min(1, Math.max(0, x)) * Math.max(0, window.innerWidth - bounds.width)
      );
      const top = Math.round(
        Math.min(1, Math.max(0, y)) * Math.max(0, window.innerHeight - bounds.height)
      );
      opensDown = top + bounds.height / 2 < window.innerHeight / 2;
      opensRight = left + bounds.width / 2 < window.innerWidth / 2;
      wrapper.style.top = `${top}px`;
      wrapper.style.bottom = "";
      wrapper.style.left = `${left}px`;
      wrapper.style.right = "";
    } else {
      wrapper.style.top = opensDown ? `${offsetY}px` : "";
      wrapper.style.bottom = opensDown ? "" : `${offsetY}px`;
      wrapper.style.left = opensRight ? `${offsetX}px` : "";
      wrapper.style.right = opensRight ? "" : `${offsetX}px`;
    }
    panel.style.top = opensDown ? "70px" : "";
    panel.style.bottom = opensDown ? "" : "70px";
    panel.style.left = opensRight ? "0" : "";
    panel.style.right = opensRight ? "" : "0";
  }
  function createWidget(globalStyles, motion) {
    document.getElementById(CONFIG.widgetId)?.remove();
    const host = document.createElement("div");
    host.id = CONFIG.widgetId;
    host.style.cssText = `position:fixed;inset:0;z-index:${CONFIG.zIndex};pointer-events:none;`;
    host.toggleAttribute("data-reduced-motion", motion.shouldReduceMotion());
    document.body.appendChild(host);
    const shadow = host.attachShadow({ mode: "open" });
    const language = () => detectLanguage(getState().language);
    const t2 = (key, params) => t(key, params, language());
    const ctx = {
      host,
      shadow,
      getState,
      language,
      t: t2,
      save: saveState,
      motion
    };
    shadow.innerHTML = buildPanelMarkup(getState(), t2, language());
    get(shadow, "#a11y-widget-style").textContent = widgetCSS();
    applyTranslations(shadow, language());
    setupProfileTooltips(shadow);
    host.lang = language();
    setSaveStatusHandler((success) => {
      const status = shadow.getElementById("save-status");
      if (!status) return;
      status.textContent = t2(success ? "saved" : "saveFailed");
      status.classList.remove("error");
      status.classList.toggle("visible", true);
      if (!success) status.classList.add("error");
    });
    const trigger = get(shadow, "#a11y-trigger");
    const panel = get(shadow, "#a11y-panel");
    const wrapper = get(shadow, "#wrapper");
    const languageSelect = get(shadow, "#language-select");
    const progress = createReadingProgress(
      get(shadow, "#reading-progress"),
      get(shadow, "#reading-progress-fill"),
      get(shadow, "#reading-progress-label"),
      getState,
      t2
    );
    const focusMask = createFocusMode(
      get(shadow, "#focus-mask-overlay")
    );
    const ruler = createReadingRuler(
      get(shadow, "#reading-ruler"),
      focusMask,
      getState
    );
    const magnifier = createReadingMagnifier(
      get(shadow, "#reading-magnifier"),
      get(shadow, "#reading-magnifier-viewport"),
      get(shadow, "#reading-magnifier-content"),
      getState
    );
    const readingTime = createReadingTime(
      get(shadow, "#reading-time-row"),
      get(shadow, "#reading-time"),
      getState,
      t2
    );
    const pomodoro = createPomodoro(
      {
        controls: get(shadow, "#timer-controls"),
        status: get(shadow, "#timer-status"),
        floatingStatus: get(shadow, "#timer-floating-status"),
        floatingText: get(shadow, "#timer-floating-text"),
        floatingPauseButton: get(
          shadow,
          "#timer-floating-pause"
        ),
        notice: get(shadow, "#timer-notice"),
        noticeText: get(shadow, "#timer-notice-text")
      },
      getState,
      t2
    );
    const bionic = createBionicReading();
    const motorTargets = createMotorTargets(getState);
    const collapsible = createCollapsibleParagraphs(getState);
    const outline = createPageOutline(
      get(shadow, "#page-outline"),
      getState,
      motion
    );
    const dynamic = createDynamicContent({
      getState,
      motion,
      textAdjustments: { applyDynamic: globalStyles.applyDynamic },
      bionic,
      collapsible,
      motorTargets,
      outline,
      readingTime
    });
    const speech = createTextToSpeech(
      get(shadow, "#speech-status"),
      getState,
      t2,
      dynamic.getCurrentParagraph
    );
    const speechVoiceSelect = get(shadow, "#speech-voice");
    function updateSpeechVoiceOptions() {
      const selected = getState().speechVoice;
      const options = [
        new Option(t2("speechVoiceAutomatic"), "auto"),
        ...speech.getVoices().filter((voice) => voice.localService && voice.voiceURI).sort(
          (a, b) => a.lang.localeCompare(b.lang) || a.name.localeCompare(b.name)
        ).map(
          (voice) => new Option(`${voice.name} (${voice.lang})`, voice.voiceURI)
        )
      ];
      speechVoiceSelect.replaceChildren(...options);
      speechVoiceSelect.value = options.some(
        (option) => option.value === selected
      ) ? selected : "auto";
    }
    updateSpeechVoiceOptions();
    window.speechSynthesis?.addEventListener(
      "voiceschanged",
      updateSpeechVoiceOptions
    );
    const tabs = setupTabs(shadow);
    const theme = setupWidgetTheme(host, getState);
    const keyboardNavigation = createKeyboardNavigation();
    const dwellClick = createDwellClick(getState);
    const clickGuard = createClickGuard(getState);
    function refreshDynamicText() {
      pomodoro.refreshText();
      readingTime.refreshText();
      progress.refreshText();
      speech.refreshText();
      globalStyles.apply();
    }
    function syncUI() {
      theme.update();
      syncWidgetPosition(
        host,
        wrapper,
        panel,
        getState().widgetPosition,
        getState().widgetPositionX,
        getState().widgetPositionY,
        CONFIG.offsetX,
        CONFIG.offsetY
      );
      host.toggleAttribute("data-large-cursor", getState().largeCursor);
      host.toggleAttribute("data-strong-focus-ring", getState().strongFocusRing);
      host.toggleAttribute("data-target-spacing", getState().targetSpacing);
      host.toggleAttribute("data-large-targets", getState().largeTargets);
      keyboardNavigation.setEnabled(getState().keyboardNavigation);
      dwellClick.setEnabled(getState().dwellClick);
      clickGuard.setEnabled(getState().doubleClickProtection);
      updateLanguageOptions(languageSelect, getState(), language(), t2);
      syncViewMode(shadow, getState().simpleView);
      syncProfileButtons(shadow, getState().profile);
      shadow.querySelectorAll(".contrast-btn").forEach((button) => {
        const active = button.dataset.contrast === getState().contrast;
        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));
      });
      shadow.querySelectorAll(".stepper-value").forEach((value) => {
        const key = value.id.replace("-val", "");
        value.textContent = `${getState()[key]}%`;
      });
      shadow.querySelectorAll(".align-btn").forEach((button) => {
        const active = button.dataset.align === getState().textAlign;
        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));
      });
      shadow.querySelectorAll("button.toggle").forEach((button) => {
        const key = button.dataset.toggle;
        const on = !!getState()[key];
        button.setAttribute("aria-checked", String(on));
        button.classList.toggle("on", on);
      });
      shadow.querySelectorAll("[data-setting]").forEach((input) => {
        const key = input.dataset.setting;
        const value = String(getState()[key]);
        input.value = key === "pomodoroMinutes" || key === "pomodoroSeconds" || key === "breakMinutes" || key === "breakSeconds" ? value.padStart(2, "0") : value;
        shadow.querySelectorAll(`[data-value-for="${key}"]`).forEach((output) => {
          output.textContent = key === "speechRate" ? `${Number(getState()[key]).toFixed(1)}×` : key === "dwellTime" ? `${String(getState()[key])} ms` : `${String(getState()[key])}%`;
        });
      });
      shadow.querySelectorAll("input.range-control").forEach((input) => {
        const key = input.dataset.setting;
        if (!key) return;
        const current = Number(getState()[key]) || 0;
        const min = Number(input.min) || 0;
        const max = Number(input.max) || 100;
        shadow.querySelectorAll(
          `.range-stepper-btn[data-action="${key}-down"]`
        ).forEach((button) => {
          button.disabled = current <= min;
        });
        shadow.querySelectorAll(
          `.range-stepper-btn[data-action="${key}-up"]`
        ).forEach((button) => {
          button.disabled = current >= max;
        });
      });
      readingTime.sync();
      pomodoro.sync();
      progress.update();
      magnifier.sync();
      ruler.update();
      dynamic.update();
      speech.syncHighlight();
    }
    function applyChange() {
      syncUI();
      globalStyles.apply();
      ctx.save();
    }
    setupControls(ctx, {
      applyChange,
      onViewModeChange: () => {
        if (!panel.classList.contains("searching")) {
          tabs.switchTab("btn-reading");
        }
      },
      onLanguageChange: () => {
        const current = language();
        const profileStatus = shadow.getElementById("profile-status");
        if (profileStatus) {
          profileStatus.textContent = "";
          profileStatus.classList.remove("visible");
        }
        host.lang = current;
        applyTranslations(shadow, current);
        updateSpeechVoiceOptions();
        updateLanguageOptions(languageSelect, getState(), current, t2);
        refreshDynamicText();
        ctx.save();
      },
      onReset: () => {
        speech.stop();
        resetState();
        const profileStatus = shadow.getElementById("profile-status");
        if (profileStatus) {
          profileStatus.textContent = "";
          profileStatus.classList.remove("visible");
        }
        pomodoro.reset();
        magnifier.clear();
        readingTime.resetScope();
        host.lang = language();
        shadow.querySelectorAll("[data-profile-settings]").forEach((details) => {
          details.open = false;
        });
        tabs.switchTab("btn-reading");
        applyTranslations(shadow, language());
        syncUI();
        refreshDynamicText();
        ctx.save();
      },
      onPresetApplied: (scrollTarget) => {
        if (getState().simpleView) return;
        tabs.switchTab("btn-reading");
        if (!scrollTarget) return;
        window.requestAnimationFrame(() => {
          scrollTarget.scrollIntoView({
            block: "nearest",
            behavior: motion.shouldReduceMotion() ? "auto" : "smooth"
          });
        });
      },
      onProfileChange: (profileName, enabled) => {
        const status = shadow.getElementById("profile-status");
        if (!status) return;
        status.textContent = t2(enabled ? "profileEnabled" : "profileDisabled", {
          profile: profileName
        });
        status.classList.add("visible");
      },
      onSpeech: (action) => {
        if (action === "play") speech.start();
        if (action === "pause") speech.pause();
        if (action === "stop") speech.stop();
      },
      onTimer: (action) => {
        if (action === "start") pomodoro.start();
        if (action === "pause") pomodoro.pause();
        if (action === "reset") pomodoro.reset();
      },
      onTimerSettingChange: () => {
        pomodoro.resetAfterSettingsChange();
        pomodoro.updateDisplay();
      },
      onTimerSoundChange: () => pomodoro.prepareTone(),
      onDismissNotice: () => pomodoro.hideNotice()
    });
    let panelOpen = false;
    function openPanel() {
      syncWidgetPosition(
        host,
        wrapper,
        panel,
        getState().widgetPosition,
        getState().widgetPositionX,
        getState().widgetPositionY,
        CONFIG.offsetX,
        CONFIG.offsetY
      );
      panelOpen = true;
      panel.classList.remove("hidden");
      trigger.setAttribute("aria-expanded", "true");
      trigger.setAttribute("data-i18n-label", "closeSettings");
      trigger.setAttribute("aria-label", t2("closeSettings"));
      panel.focus();
    }
    function closePanel() {
      panelOpen = false;
      panel.classList.add("hidden");
      trigger.setAttribute("aria-expanded", "false");
      trigger.setAttribute("data-i18n-label", "openSettings");
      trigger.setAttribute("aria-label", t2("openSettings"));
      trigger.focus();
    }
    let dragPointerId = null;
    let dragStart = null;
    let dragged = false;
    let suppressTriggerClick = false;
    trigger.addEventListener("pointerdown", (event) => {
      if (!event.isPrimary || event.pointerType === "mouse" && event.button !== 0)
        return;
      const bounds = wrapper.getBoundingClientRect();
      dragPointerId = event.pointerId;
      dragStart = {
        x: event.clientX,
        y: event.clientY,
        left: bounds.left,
        top: bounds.top
      };
      dragged = false;
    });
    document.addEventListener("pointermove", (event) => {
      if (event.pointerId !== dragPointerId || !dragStart) return;
      const deltaX = event.clientX - dragStart.x;
      const deltaY = event.clientY - dragStart.y;
      if (!dragged && Math.hypot(deltaX, deltaY) < 6) return;
      dragged = true;
      trigger.classList.add("dragging");
      const bounds = wrapper.getBoundingClientRect();
      const maxLeft = Math.max(0, window.innerWidth - bounds.width);
      const maxTop = Math.max(0, window.innerHeight - bounds.height);
      const left = Math.min(maxLeft, Math.max(0, dragStart.left + deltaX));
      const top = Math.min(maxTop, Math.max(0, dragStart.top + deltaY));
      syncWidgetPosition(
        host,
        wrapper,
        panel,
        getState().widgetPosition,
        maxLeft ? left / maxLeft : 0,
        maxTop ? top / maxTop : 0,
        CONFIG.offsetX,
        CONFIG.offsetY
      );
    });
    function finishWidgetDrag(event) {
      if (event.pointerId !== dragPointerId) return;
      dragPointerId = null;
      trigger.classList.remove("dragging");
      if (dragged) {
        const bounds = wrapper.getBoundingClientRect();
        const maxLeft = Math.max(0, window.innerWidth - bounds.width);
        const maxTop = Math.max(0, window.innerHeight - bounds.height);
        setSetting(
          "widgetPositionX",
          maxLeft ? Math.min(1, Math.max(0, bounds.left / maxLeft)) : 0
        );
        setSetting(
          "widgetPositionY",
          maxTop ? Math.min(1, Math.max(0, bounds.top / maxTop)) : 0
        );
        ctx.save();
        suppressTriggerClick = event.type === "pointerup";
        if (suppressTriggerClick) {
          window.setTimeout(() => {
            suppressTriggerClick = false;
          }, 0);
        }
      }
      dragStart = null;
      dragged = false;
    }
    document.addEventListener("pointerup", finishWidgetDrag);
    document.addEventListener("pointercancel", finishWidgetDrag);
    trigger.addEventListener("click", () => {
      if (suppressTriggerClick) {
        suppressTriggerClick = false;
        return;
      }
      if (panelOpen) closePanel();
      else openPanel();
    });
    get(shadow, "#a11y-close").addEventListener(
      "click",
      closePanel
    );
    document.addEventListener("click", (event) => {
      if (panelOpen && getState().closeOnOutsideClick && !event.composedPath().includes(wrapper))
        closePanel();
    });
    shadow.addEventListener("keydown", (event) => {
      if (event instanceof KeyboardEvent && event.key === "Escape" && panelOpen)
        closePanel();
    });
    panel.addEventListener("keydown", (event) => {
      if (event.key !== "Tab" || !panelOpen) return;
      const focusable = Array.from(
        panel.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((element) => element.getClientRects().length > 0);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && (shadow.activeElement === first || shadow.activeElement === panel)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && shadow.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
    let pointerFrame = 0;
    let lastPointer = null;
    let pendingPointer = null;
    function handlePointerPosition(event) {
      lastPointer = { x: event.clientX, y: event.clientY };
      pendingPointer = {
        x: event.clientX,
        y: event.clientY,
        target: event.target
      };
      if (pointerFrame) return;
      pointerFrame = window.requestAnimationFrame(() => {
        pointerFrame = 0;
        const pointer = pendingPointer;
        pendingPointer = null;
        if (!pointer) return;
        if (getState().readingRuler || getState().focusMode) {
          ruler.position(pointer.x, pointer.y);
        }
        if (getState().highlightParagraph) {
          dynamic.updateParagraphHighlight(pointer.target);
        }
        readingTime.updateScope(pointer.target);
        if (getState().readingMagnifier) magnifier.update(pointer.x, pointer.y);
      });
    }
    document.addEventListener("pointermove", handlePointerPosition, {
      passive: true
    });
    document.addEventListener("pointerdown", handlePointerPosition, {
      passive: true
    });
    document.addEventListener("focusin", (event) => {
      if (!(event.target instanceof Element)) return;
      const bounds = event.target.getBoundingClientRect();
      const x = bounds.left + bounds.width / 2;
      const y = bounds.top + bounds.height / 2;
      if (getState().readingRuler || getState().focusMode) ruler.position(x, y);
      if (getState().highlightParagraph)
        dynamic.updateParagraphHighlight(event.target);
      readingTime.updateScope(event.target);
      if (getState().readingMagnifier) magnifier.update(x, y);
    });
    document.addEventListener("click", (event) => {
      if (!(event.target instanceof Element)) return;
      const paragraph = event.target.closest("p.a11y-collapsible");
      if (!paragraph || event.target.closest("a, button, input, select, textarea"))
        return;
      collapsible.toggle(paragraph);
    });
    document.addEventListener("keydown", (event) => {
      if (event.altKey && !event.ctrlKey && !event.metaKey && event.key.toLowerCase() === "a") {
        event.preventDefault();
        if (panelOpen) closePanel();
        else openPanel();
        return;
      }
      if (event.altKey && !event.ctrlKey && !event.metaKey && event.key.toLowerCase() === "r") {
        event.preventDefault();
        setSetting("readingRuler", !getState().readingRuler);
        applyChange();
        return;
      }
      if (!(event.target instanceof Element) || !event.target.matches("p.a11y-collapsible"))
        return;
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      collapsible.toggle(event.target);
    });
    document.addEventListener("keydown", ruler.step);
    window.addEventListener(
      "scroll",
      () => {
        progress.update();
        ruler.update();
        if (lastPointer && getState().readingMagnifier) {
          magnifier.update(lastPointer.x, lastPointer.y);
        } else {
          magnifier.sync();
        }
      },
      { passive: true }
    );
    window.addEventListener("resize", () => {
      progress.update();
      ruler.update();
      if (lastPointer && getState().readingMagnifier) {
        magnifier.update(lastPointer.x, lastPointer.y);
      } else {
        magnifier.sync();
      }
    });
    onMotionPreferenceChange(() => {
      motion.applyGlobal();
      dynamic.update();
    });
    syncUI();
  }
  var init_widget2 = __esm({
    "src/ui/widget.ts"() {
      "use strict";
      init_config();
      init_events();
      init_language();
      init_state();
      init_bionic_reading();
      init_page_outline();
      init_dynamic_content();
      init_focus_mode();
      init_keyboard_navigation();
      init_motor_targets();
      init_dwell_click();
      init_click_guard();
      init_pomodoro();
      init_reading_magnifier();
      init_reading_progress();
      init_reading_ruler();
      init_reading_time();
      init_text_to_speech();
      init_i18n();
      init_widget();
      init_panel();
      init_controls();
      init_tabs();
      init_theme();
    }
  });

  // src/index.ts
  var require_index = __commonJS({
    "src/index.ts"() {
      init_config();
      init_events();
      init_language();
      init_state();
      init_motion_reduction();
      init_text_adjustments();
      init_i18n();
      init_widget2();
      var initializationKey = /* @__PURE__ */ Symbol.for(
        "projekt-ansichtssache.accessibility-widget.initialized"
      );
      function init() {
        const initializedWindow = window;
        if (initializedWindow[initializationKey]) return;
        loadState();
        const translator = (key, params) => t(key, params, detectLanguage(getState().language));
        const motion = createMotionReduction(
          getState,
          () => document.getElementById(CONFIG.widgetId)
        );
        const globalStyles = createGlobalStyles(getState, translator, motion);
        const motionPreference = window.matchMedia?.("(prefers-reduced-motion: reduce)") ?? null;
        const handleMotionPreferenceChange = () => {
          motion.applyGlobal();
          dispatchMotionPreferenceChange();
        };
        if (motionPreference?.addEventListener) {
          motionPreference.addEventListener("change", handleMotionPreferenceChange);
        } else if (motionPreference?.addListener) {
          motionPreference.addListener(handleMotionPreferenceChange);
        }
        globalStyles.apply();
        createWidget(globalStyles, motion);
        initializedWindow[initializationKey] = true;
      }
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init, { once: true });
      } else {
        init();
      }
    }
  });
  require_index();
})();
