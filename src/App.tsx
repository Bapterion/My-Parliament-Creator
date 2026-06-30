/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import {
  languages,
  translations,
  TranslationSchema
} from "./messages/translations";
import {
  generateHemicycleSeats,
  Party,
  Coalition,
  SeatPoint
} from "./utils/hemicycle";
import {
  Plus,
  Trash2,
  Download,
  Upload,
  Play,
  Maximize2,
  Minimize2,
  RotateCcw,
  Sparkles,
  Layers,
  Palette,
  Settings,
  X,
  Check,
  Flag,
  ChevronRight,
  ChevronLeft,
  FileDown,
  Info,
  Menu,
  Bold,
  Italic,
  Underline,
  Strikethrough,
  AlignLeft,
  AlignCenter,
  AlignRight,
  List,
  ListOrdered,
  Eraser,
  ChevronUp,
  ChevronDown,
  Copy,
  BookOpen,
  Highlighter,
  Type,
  PenTool,
  CheckSquare,
  FileText,
  GripVertical
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Default Preset Colors for Political Parties
const PARTY_PRESETS = [
  { name: "Red", value: "#EF4444" },
  { name: "Blue", value: "#3B82F6" },
  { name: "Green", value: "#10B981" },
  { name: "Yellow", value: "#F59E0B" },
  { name: "Purple", value: "#8B5CF6" },
  { name: "Pink", value: "#EC4899" },
  { name: "Orange", value: "#F97316" },
  { name: "Navy", value: "#1E3A8A" },
  { name: "Teal", value: "#14B8A6" },
  { name: "Black", value: "#1E293B" }
];

// Default Political Assembly Configuration (French Assemblée Nationale inspired mock)
const DEFAULT_PARTIES: Party[] = [
  { id: "p1", name: "La Gauche Écologiste", seats: 92, color: "#10B981" },
  { id: "p2", name: "L'Union Sociale", seats: 124, color: "#EF4444" },
  { id: "p3", name: "Le Centre Démocrate", seats: 168, color: "#3B82F6" },
  { id: "p4", name: "Alliance Conservatrice", seats: 142, color: "#1E3A8A" },
  { id: "p5", name: "Droite Nationale", seats: 51, color: "#7C3AED" }
];

const DEFAULT_COALITIONS: Coalition[] = [
  { id: "c1", name: "Majorité de Progrès", partyIds: ["p2", "p3"] }
];

export default function App() {
  // -----------------------------------------
  // i18n & RTL Setup
  // -----------------------------------------
  const [locale, setLocale] = useState<string>("fr");
  const [isRtl, setIsRtl] = useState<boolean>(false);
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState<boolean>(false);

  // Detect default browser language on mount
  useEffect(() => {
    const savedLocale = localStorage.getItem("parliament_creator_locale");
    if (savedLocale && translations[savedLocale]) {
      setLocale(savedLocale);
    } else {
      const browserLang = navigator.language.slice(0, 2);
      const isBr = navigator.language === "pt-BR";
      const target = isBr ? "pt-BR" : browserLang;
      if (translations[target]) {
        setLocale(target);
      } else {
        setLocale("en"); // Default fallback
      }
    }
  }, []);

  // Update RTL status when locale changes
  useEffect(() => {
    const langObj = languages.find((l) => l.code === locale);
    const rtl = langObj?.rtl || false;
    setIsRtl(rtl);
    localStorage.setItem("parliament_creator_locale", locale);
    // Set document title according to locale
    document.title = translations[locale]?.metadata.title || "My Parliament Creator";
  }, [locale]);

  const t = translations[locale] || translations["en"];

  // -----------------------------------------
  // State variables
  // -----------------------------------------
  const [parties, setParties] = useState<Party[]>(() => {
    const saved = localStorage.getItem("parliament_creator_parties");
    return saved ? JSON.parse(saved) : DEFAULT_PARTIES;
  });

  const [coalitions, setCoalitions] = useState<Coalition[]>(() => {
    const saved = localStorage.getItem("parliament_creator_coalitions");
    return saved ? JSON.parse(saved) : DEFAULT_COALITIONS;
  });

  // Branding config
  const [chartTitle, setChartTitle] = useState<string>(() => {
    return localStorage.getItem("parliament_creator_title") || "";
  });
  const [chartSubtitle, setChartSubtitle] = useState<string>(() => {
    return localStorage.getItem("parliament_creator_subtitle") || "";
  });
  const [customLogo, setCustomLogo] = useState<string | null>(() => {
    return localStorage.getItem("parliament_creator_logo") || null;
  });
  const [showLogoOnExport, setShowLogoOnExport] = useState<boolean>(true);
  const [logoPosition, setLogoPosition] = useState<string>("bottom-right");

  // Options
  const [hemicycleStyle, setHemicycleStyle] = useState<string>("semiCircle");
  const [showLabels, setShowLabels] = useState<boolean>(true);
  const [showPercentages, setShowPercentages] = useState<boolean>(true);
  const [showTotalSeats, setShowTotalSeats] = useState<boolean>(true);
  const [showMajorityLine, setShowMajorityLine] = useState<boolean>(true);
  const [pointSize, setPointSize] = useState<number>(1.0);
  const [spacing, setSpacing] = useState<number>(1.0);

  // Layout tabs
  const [activeTab, setActiveTab] = useState<string>("parties");

  const [confirmDialog, setConfirmDialog] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
  } | null>(null);

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showConfirm = (title: string, message: string, onConfirm: () => void) => {
    setConfirmDialog({
      isOpen: true,
      title,
      message,
      onConfirm: () => {
        onConfirm();
        setConfirmDialog(null);
      }
    });
  };

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 4000);
  };

  // Onboarding modal
  const [showOnboarding, setShowOnboarding] = useState<boolean>(false);
  const [onboardingStep, setOnboardingStep] = useState<number>(0);

  // Check if onboarding was completed before
  useEffect(() => {
    const completed = localStorage.getItem("parliament_creator_onboarding_completed");
    if (!completed) {
      setShowOnboarding(true);
    }
  }, []);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem("parliament_creator_parties", JSON.stringify(parties));
  }, [parties]);

  useEffect(() => {
    localStorage.setItem("parliament_creator_coalitions", JSON.stringify(coalitions));
  }, [coalitions]);

  useEffect(() => {
    localStorage.setItem("parliament_creator_title", chartTitle);
  }, [chartTitle]);

  useEffect(() => {
    localStorage.setItem("parliament_creator_subtitle", chartSubtitle);
  }, [chartSubtitle]);

  useEffect(() => {
    if (customLogo) {
      localStorage.setItem("parliament_creator_logo", customLogo);
    } else {
      localStorage.removeItem("parliament_creator_logo");
    }
  }, [customLogo]);

  // -----------------------------------------
  // PWA & Installation Support
  // -----------------------------------------
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstallable, setIsInstallable] = useState<boolean>(false);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setIsInstallable(true);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => {
      window.removeEventListener("beforeinstallprompt", handler);
    };
  }, []);

  const handleInstallApp = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") {
      setDeferredPrompt(null);
      setIsInstallable(false);
    }
  };

  // -----------------------------------------
  // Presentation Mode & Fullscreen
  // -----------------------------------------
  const [isPresentationMode, setIsPresentationMode] = useState<boolean>(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsPresentationMode(false);
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => {
      window.removeEventListener("keydown", handleEsc);
    };
  }, []);

  // -----------------------------------------
  // Party state actions
  // -----------------------------------------
  const [newPartyName, setNewPartyName] = useState("");
  const [newPartySeats, setNewPartySeats] = useState<number>(10);
  const [newPartyColor, setNewPartyColor] = useState("#3B82F6");

  const handleAddParty = (e: React.FormEvent) => {
    e.preventDefault();
    const name = newPartyName.trim() || `${t.parties.name} ${parties.length + 1}`;
    const seats = Math.max(1, newPartySeats);
    const newParty: Party = {
      id: "p_" + Date.now(),
      name,
      seats,
      color: newPartyColor
    };
    setParties([...parties, newParty]);
    setNewPartyName("");
    setNewPartySeats(10);
  };

  const handleDeleteParty = (id: string) => {
    setParties(parties.filter((p) => p.id !== id));
    // Remove party from coalitions too
    setCoalitions(
      coalitions.map((c) => ({
        ...c,
        partyIds: c.partyIds.filter((pId) => pId !== id)
      }))
    );
  };

  const handleUpdatePartyColor = (id: string, color: string) => {
    setParties(parties.map((p) => (p.id === id ? { ...p, color } : p)));
  };

  const handleUpdatePartySeats = (id: string, seats: number) => {
    setParties(parties.map((p) => (p.id === id ? { ...p, seats: Math.max(1, seats) } : p)));
  };

  const handleUpdatePartyName = (id: string, name: string) => {
    setParties(parties.map((p) => (p.id === id ? { ...p, name } : p)));
  };

  // -----------------------------------------
  // Drag and Drop (Party Reordering)
  // -----------------------------------------
  const [draggedIdx, setDraggedIdx] = useState<number | null>(null);

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIdx(index);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIdx === null || draggedIdx === index) return;
    
    const reordered = [...parties];
    const draggedItem = reordered[draggedIdx];
    reordered.splice(draggedIdx, 1);
    reordered.splice(index, 0, draggedItem);
    setDraggedIdx(index);
    setParties(reordered);
  };

  const handleDragEnd = () => {
    setDraggedIdx(null);
  };

  // -----------------------------------------
  // Coalition state actions
  // -----------------------------------------
  const [newCoalitionName, setNewCoalitionName] = useState("");

  const handleCreateCoalition = (e: React.FormEvent) => {
    e.preventDefault();
    const name = newCoalitionName.trim() || `${t.coalitions.name} ${coalitions.length + 1}`;
    const newCoalition: Coalition = {
      id: "c_" + Date.now(),
      name,
      partyIds: []
    };
    setCoalitions([...coalitions, newCoalition]);
    setNewCoalitionName("");
  };

  const handleDeleteCoalition = (id: string) => {
    setCoalitions(coalitions.filter((c) => c.id !== id));
  };

  const handleTogglePartyInCoalition = (coalitionId: string, partyId: string) => {
    setCoalitions(
      coalitions.map((c) => {
        if (c.id !== coalitionId) return c;
        const exists = c.partyIds.includes(partyId);
        const partyIds = exists
          ? c.partyIds.filter((id) => id !== partyId)
          : [...c.partyIds, partyId];
        return { ...c, partyIds };
      })
    );
  };

  // -----------------------------------------
  // Calculate seating calculations
  // -----------------------------------------
  const totalSeats = parties.reduce((sum, p) => sum + p.seats, 0);
  const absoluteMajority = Math.floor(totalSeats / 2) + 1;

  // Render seats based on totalSeats
  const seatPoints = generateHemicycleSeats(
    totalSeats,
    hemicycleStyle,
    spacing,
    pointSize
  );

  // Assign each point to a political party based on their seats and order
  // To keep coalition seats grouped, we can either use standard ordering, or
  // if coalitions exist, reorder parties so coalition parties are adjacent.
  // We'll keep the drag & drop order as the absolute master order, but show
  // which parties belong to which coalition in the rendering!
  const assignedSeats = React.useMemo(() => {
    const result: { point: SeatPoint; party: Party; coalition?: Coalition }[] = [];
    let pointIdx = 0;

    parties.forEach((party) => {
      const partyCoalition = coalitions.find((c) => c.partyIds.includes(party.id));
      for (let s = 0; s < party.seats; s++) {
        const pt = seatPoints[pointIdx++];
        if (pt) {
          result.push({
            point: pt,
            party,
            coalition: partyCoalition
          });
        }
      }
    });

    return result;
  }, [parties, coalitions, seatPoints]);

  // Track hovered party/coalition for highlights
  const [hoveredPartyId, setHoveredPartyId] = useState<string | null>(null);
  const [hoveredCoalitionId, setHoveredCoalitionId] = useState<string | null>(null);
  const [hoveredSeat, setHoveredSeat] = useState<{
    x: number;
    y: number;
    partyName: string;
    coalitionName?: string;
  } | null>(null);

  // -----------------------------------------
  // File operations (Save/Load)
  // -----------------------------------------
  const handleNewProject = () => {
    const titleMsg = locale === "fr" ? "Nouveau projet" : "New Project";
    const confirmMsg = locale === "fr" 
      ? "Créer un nouveau projet ? Les données actuelles seront écrasées." 
      : "Create a new project? Current data will be overwritten.";

    showConfirm(titleMsg, confirmMsg, () => {
      setParties([
        { id: "p1", name: locale === "fr" ? "La Gauche" : "The Left", seats: 100, color: "#EF4444" },
        { id: "p2", name: locale === "fr" ? "Le Centre" : "The Centre", seats: 100, color: "#3B82F6" },
        { id: "p3", name: locale === "fr" ? "La Droite" : "The Right", seats: 100, color: "#1E3A8A" }
      ]);
      setCoalitions([]);
      setChartTitle("");
      setChartSubtitle("");
      setCustomLogo(null);
      showToast(locale === "fr" ? "Nouveau projet créé avec succès !" : "New project created successfully!");
    });
  };

  const handleSaveJson = () => {
    const config = {
      parties,
      coalitions,
      chartTitle,
      chartSubtitle,
      customLogo,
      showLogoOnExport,
      logoPosition,
      hemicycleStyle,
      showLabels,
      showPercentages,
      showTotalSeats,
      showMajorityLine,
      pointSize,
      spacing
    };
    const blob = new Blob([JSON.stringify(config, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `parliament_creator_export_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleLoadJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const config = JSON.parse(event.target?.result as string);
        if (config.parties) setParties(config.parties);
        if (config.coalitions) setCoalitions(config.coalitions);
        if (config.chartTitle !== undefined) setChartTitle(config.chartTitle);
        if (config.chartSubtitle !== undefined) setChartSubtitle(config.chartSubtitle);
        if (config.customLogo !== undefined) setCustomLogo(config.customLogo);
        if (config.showLogoOnExport !== undefined) setShowLogoOnExport(config.showLogoOnExport);
        if (config.logoPosition !== undefined) setLogoPosition(config.logoPosition);
        if (config.hemicycleStyle !== undefined) setHemicycleStyle(config.hemicycleStyle);
        if (config.showLabels !== undefined) setShowLabels(config.showLabels);
        if (config.showPercentages !== undefined) setShowPercentages(config.showPercentages);
        if (config.showTotalSeats !== undefined) setShowTotalSeats(config.showTotalSeats);
        if (config.showMajorityLine !== undefined) setShowMajorityLine(config.showMajorityLine);
        if (config.pointSize !== undefined) setPointSize(config.pointSize);
        if (config.spacing !== undefined) setSpacing(config.spacing);
      } catch (err) {
        showToast(locale === "fr" ? "Erreur lors du chargement du fichier JSON." : "Error loading JSON file.");
      }
    };
    reader.readAsText(file);
  };

  // -----------------------------------------
  // Logo Upload
  // -----------------------------------------
  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      setCustomLogo(event.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  // -----------------------------------------
  // PNG & SVG Exports
  // -----------------------------------------
  const svgRef = useRef<SVGSVGElement>(null);

  const handleExportSvg = () => {
    if (!svgRef.current) return;
    const serializer = new XMLSerializer();
    let source = serializer.serializeToString(svgRef.current);
    
    // Ensure XML declaration
    if (!source.match(/^<svg[^>]+xmlns="http:\/\/www\.w3\.org\/2000\/svg"/)) {
      source = source.replace(/^<svg/, '<svg xmlns="http://www.w3.org/2000/svg"');
    }
    
    const url = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(source);
    const a = document.createElement("a");
    a.href = url;
    a.download = `parliament_chart_${Date.now()}.svg`;
    a.click();
  };

  /**
   * High-resolution canvas-based PNG Export Engine (4K or 1080p)
   */
  const handleExportPng = (width: number, height: number, filename: string) => {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Background color
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, width, height);

    // Padding & Scale Factor relative to standard layout
    // Scale standard 800x500 box to requested resolution
    const padding = width * 0.08;
    const chartAreaWidth = width - padding * 2;
    const chartAreaHeight = height - padding * 2.5;
    
    // Scale math
    const scale = Math.min(chartAreaWidth / 800, chartAreaHeight / 500);
    const center_x = padding + chartAreaWidth / 2;
    // Bottom alignment for semi-circle arches, center alignment for Westminster/Full circle
    const isFullCircle = hemicycleStyle === "fullCircle";
    const center_y = isFullCircle 
      ? padding + chartAreaHeight / 2 
      : padding + chartAreaHeight * 0.72;

    // 1. Draw Titles
    ctx.textAlign = "center";
    ctx.fillStyle = "#0f172a"; // Slate 900
    
    // Title
    const titleText = chartTitle || `${t.metadata.title}`;
    const titleSize = Math.round(width * 0.022);
    ctx.font = `600 ${titleSize}px 'Space Grotesk', sans-serif`;
    ctx.fillText(titleText, width / 2, padding * 0.65);

    // Subtitle
    const subtitleText = chartSubtitle || `${t.parties.totalSeats}: ${totalSeats} | ${t.parties.majority}: ${absoluteMajority}`;
    const subtitleSize = Math.round(width * 0.012);
    ctx.font = `400 ${subtitleSize}px 'Inter', sans-serif`;
    ctx.fillStyle = "#64748b"; // Slate 500
    ctx.fillText(subtitleText, width / 2, padding * 0.65 + titleSize * 1.3);

    // 2. Draw Hemicycle Seats
    assignedSeats.forEach(({ point, party }) => {
      const x = center_x + point.x * scale;
      const y = center_y + point.y * scale;
      const baseRadius = 5.5 * pointSize * scale;

      // Seat circle
      ctx.beginPath();
      ctx.arc(x, y, baseRadius, 0, Math.PI * 2);
      ctx.fillStyle = party.color;
      ctx.fill();

      // Soft shadow/border
      ctx.lineWidth = 0.5 * scale;
      ctx.strokeStyle = "rgba(255,255,255,0.4)";
      ctx.stroke();
    });

    // 3. Draw Majority Line if applicable
    const hasMajorityArc = ["semiCircle", "horseshoe", "eu", "panemCapitol", "china", "shallowArc", "auditorium"].includes(hemicycleStyle);
    if (showMajorityLine && hasMajorityArc) {
      ctx.beginPath();
      // Draw a dotted arch representing majority
      const majRadius = 240 * scale; // Mid radius proxy
      ctx.arc(center_x, center_y, majRadius, Math.PI, 0);
      ctx.strokeStyle = "rgba(100, 116, 139, 0.45)";
      ctx.lineWidth = 2 * scale;
      ctx.setLineDash([6 * scale, 6 * scale]);
      ctx.stroke();
      ctx.setLineDash([]); // Reset line dash
    }

    // 4. Draw Total Seats inside (Classic semi-circle center)
    const canShowTotalCenter = hemicycleStyle !== "fullCircle" && hemicycleStyle !== "westminster" && hemicycleStyle !== "houseOfLords" && hemicycleStyle !== "oval" && hemicycleStyle !== "starfleetConcentric";
    if (showTotalSeats && canShowTotalCenter) {
      ctx.fillStyle = "#0f172a";
      ctx.textAlign = "center";
      
      const countSize = Math.round(width * 0.024);
      ctx.font = `700 ${countSize}px 'Space Grotesk', sans-serif`;
      ctx.fillText(totalSeats.toString(), center_x, center_y - 25 * scale);
      
      const labelSize = Math.round(width * 0.009);
      ctx.font = `500 ${labelSize}px 'Inter', sans-serif`;
      ctx.fillStyle = "#64748b";
      ctx.fillText(t.parties.totalSeats.toUpperCase(), center_x, center_y - 5 * scale);
    }

    // 5. Draw Legend (at the bottom or side, let's stack them nicely at the bottom)
    const legendY = height - padding * 0.9;
    const itemWidth = width / Math.min(6, parties.length);
    const legendTextSize = Math.round(width * 0.009);
    
    ctx.font = `500 ${legendTextSize}px 'Inter', sans-serif`;
    ctx.textAlign = "left";

    parties.forEach((party, idx) => {
      const col = idx % 6;
      const row = Math.floor(idx / 6);
      
      const xOffset = padding + col * (width - padding * 2) / Math.min(6, parties.length);
      const yOffset = legendY + row * legendTextSize * 2.2;

      // Color Box
      ctx.fillStyle = party.color;
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(xOffset, yOffset - legendTextSize * 0.8, legendTextSize, legendTextSize, 2 * scale) : ctx.rect(xOffset, yOffset - legendTextSize * 0.8, legendTextSize, legendTextSize);
      ctx.fill();

      // Label
      ctx.fillStyle = "#1e293b";
      const pct = totalSeats > 0 ? Math.round((party.seats / totalSeats) * 100) : 0;
      let label = `${party.name} (${party.seats}`;
      if (showPercentages) label += ` - ${pct}%`;
      label += `)`;

      ctx.fillText(label, xOffset + legendTextSize * 1.5, yOffset);
    });

    // 6. Draw Logo watermark in bottom margin
    const logoImg = new Image();
    logoImg.crossOrigin = "anonymous";
    
    const finishExport = () => {
      // Trigger download
      const imageURL = canvas.toDataURL("image/png");
      const a = document.createElement("a");
      a.href = imageURL;
      a.download = filename;
      a.click();
    };

    if (showLogoOnExport) {
      // Use uploaded logo or fallback to generated logo.png
      logoImg.src = customLogo || "/logo.png";
      logoImg.onload = () => {
        const size = Math.round(width * 0.05); // 5% of width
        let lx = width - padding - size;
        let ly = height - padding * 0.8;

        if (logoPosition === "bottom-left") {
          lx = padding;
        } else if (logoPosition === "top-right") {
          lx = width - padding - size;
          ly = padding * 0.4;
        }

        ctx.drawImage(logoImg, lx, ly, size, size);
        finishExport();
      };
      logoImg.onerror = () => {
        // Fallback if logo fails to load (e.g. CORS or file missing)
        finishExport();
      };
    } else {
      finishExport();
    }
  };

  return (
    <div
      ref={containerRef}
      className={`flex flex-col min-h-screen bg-slate-50 text-slate-900 ${
        isPresentationMode ? "overflow-hidden" : ""
      }`}
      dir={isRtl ? "rtl" : "ltr"}
      id="app-root"
    >
      {/* -----------------------------------------
          HEADER
          ----------------------------------------- */}
      {!isPresentationMode && (
        <header className="flex flex-wrap items-center justify-between px-6 py-4 bg-white border-b border-slate-200 shadow-xs z-10 gap-4" id="app-header">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="Parliament Creator Logo"
              className="w-10 h-10 object-contain rounded-lg border border-slate-100 shadow-xs"
              id="header-logo"
              referrerPolicy="no-referrer"
            />
            <div>
              <h1 className="text-xl font-bold font-display tracking-tight text-slate-900 flex items-center gap-2">
                My Parliament Creator
              </h1>
              <p className="text-xs text-slate-500 hidden sm:block">
                {t.metadata.description}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 ml-auto">
            {/* PWA Install Button */}
            {isInstallable && (
              <button
                onClick={handleInstallApp}
                className="flex items-center gap-2 px-3.5 py-1.5 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 border border-blue-200 transition-colors font-sans text-sm font-medium"
                id="install-pwa-btn"
              >
                <Sparkles className="w-4 h-4 text-blue-500 animate-pulse" />
                {t.buttons.install}
              </button>
            )}

            {/* Language Selector Dropdown */}
            <div 
              className="relative"
              onMouseLeave={() => setIsLangDropdownOpen(false)}
            >
              <button 
                onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
                className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg border border-slate-200 transition-colors text-sm font-medium cursor-pointer"
              >
                <span>{languages.find((l) => l.code === locale)?.flag || "🌐"}</span>
                <span className="hidden sm:inline">
                  {languages.find((l) => l.code === locale)?.name || "Language"}
                </span>
                <span className="text-3xs text-slate-400">▼</span>
              </button>
              
              {isLangDropdownOpen && (
                <div className="absolute right-0 top-full mt-1.5 w-48 bg-white border border-slate-200 rounded-xl shadow-lg z-50 py-1.5 max-h-96 overflow-y-auto">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLocale(lang.code);
                        setIsLangDropdownOpen(false);
                      }}
                      className={`flex items-center justify-between w-full px-4 py-2 text-sm text-left hover:bg-slate-50 transition-colors cursor-pointer ${
                        locale === lang.code ? "bg-slate-50 font-semibold text-blue-600" : "text-slate-700"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span>{lang.flag}</span>
                        <span>{lang.name}</span>
                      </span>
                      {locale === lang.code && <Check className="w-4 h-4" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Onboarding Trigger */}
            <button
              onClick={() => {
                setOnboardingStep(0);
                setShowOnboarding(true);
              }}
              className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg border border-slate-200 transition-colors"
              title="Welcome Tour"
            >
              <Info className="w-4.5 h-4.5" />
            </button>
          </div>
        </header>
      )}

      {/* -----------------------------------------
          MAIN CONTENT CONTAINER
          ----------------------------------------- */}
      <main className={`flex-1 flex flex-col md:flex-row min-h-0 ${isPresentationMode ? "p-0" : "p-4 sm:p-6"}`} id="app-workspace">
        
        {/* SIDEBAR TABS PANEL */}
        {!isPresentationMode && (
          <aside className="w-full md:w-80 flex flex-col bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden mb-6 md:mb-0 md:mr-6 shrink-0" id="sidebar-panel">
            {/* Sidebar Tabs Headers */}
            <div className="flex border-b border-slate-200 bg-slate-50">
              {(["parties", "coalitions", "branding", "options"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-3 text-center text-xs font-semibold border-b-2 transition-all cursor-pointer ${
                    activeTab === tab
                      ? "border-blue-600 text-blue-600 bg-white"
                      : "border-transparent text-slate-500 hover:text-slate-800"
                  }`}
                  id={`tab-btn-${tab}`}
                >
                  {t.tabs[tab]}
                </button>
              ))}
            </div>

            {/* Sidebar Content */}
            <div className="flex-1 overflow-y-auto p-5 space-y-5 max-h-[calc(100vh-220px)]">
              
              {/* TAB 1: PARTIES */}
              {activeTab === "parties" && (
                <div className="space-y-4" id="parties-panel-content">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                    <h3 className="font-semibold text-sm text-slate-800 flex items-center gap-2">
                      <Palette className="w-4.5 h-4.5 text-blue-500" />
                      {t.parties.title}
                    </h3>
                    <span className="text-xs bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-full font-semibold">
                      {parties.length} {t.tabs.parties}
                    </span>
                  </div>

                  {/* Add Party Form */}
                  <form onSubmit={handleAddParty} className="space-y-3.5 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        {t.parties.name}
                      </label>
                      <input
                        type="text"
                        value={newPartyName}
                        onChange={(e) => setNewPartyName(e.target.value)}
                        placeholder={t.parties.placeholderName}
                        className="w-full px-3 py-1.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">
                          {t.parties.seats}
                        </label>
                        <input
                          type="number"
                          value={newPartySeats}
                          onChange={(e) => setNewPartySeats(parseInt(e.target.value) || 0)}
                          className="w-full px-3 py-1.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none"
                          min="1"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-600 mb-1">
                          {t.parties.color}
                        </label>
                        <div className="flex gap-1.5 items-center">
                          <input
                            type="color"
                            value={newPartyColor}
                            onChange={(e) => setNewPartyColor(e.target.value)}
                            className="w-8 h-8 rounded-lg cursor-pointer border-0 p-0"
                          />
                          <span className="text-xs font-mono text-slate-500 uppercase">{newPartyColor}</span>
                        </div>
                      </div>
                    </div>

                    {/* Quick Preset Colors */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {PARTY_PRESETS.map((color) => (
                        <button
                          key={color.value}
                          type="button"
                          onClick={() => setNewPartyColor(color.value)}
                          className={`w-5 h-5 rounded-full border border-white shadow-xs transition-transform ${
                            newPartyColor === color.value ? "scale-120 ring-2 ring-blue-500" : "hover:scale-110"
                          }`}
                          style={{ backgroundColor: color.value }}
                          title={color.name}
                        />
                      ))}
                    </div>

                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-1.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-semibold transition-colors shadow-xs cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      {t.parties.addBtn}
                    </button>
                  </form>

                  {/* Draggable Parties List */}
                  <div className="space-y-2">
                    {parties.length === 0 ? (
                      <p className="text-xs text-slate-400 text-center py-6">{t.parties.noParties}</p>
                    ) : (
                      parties.map((party, index) => {
                        const pct = totalSeats > 0 ? ((party.seats / totalSeats) * 100).toFixed(1) : "0";
                        return (
                          <div
                            key={party.id}
                            draggable
                            onDragStart={(e) => handleDragStart(e, index)}
                            onDragOver={(e) => handleDragOver(e, index)}
                            onDragEnd={handleDragEnd}
                            className={`flex items-center justify-between p-3 bg-white border border-slate-200 rounded-xl hover:border-slate-300 shadow-2xs transition-all cursor-grab active:cursor-grabbing ${
                              draggedIdx === index ? "dragging" : ""
                            }`}
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <div
                                className="w-3.5 h-3.5 rounded-full shrink-0 shadow-2xs"
                                style={{ backgroundColor: party.color }}
                              />
                              <div className="min-w-0">
                                <input
                                  type="text"
                                  value={party.name}
                                  onChange={(e) => handleUpdatePartyName(party.id, e.target.value)}
                                  className="text-sm font-semibold text-slate-800 bg-transparent border-0 p-0 focus:outline-none focus:ring-1 focus:ring-blue-400 rounded px-1 w-32 truncate"
                                />
                                <div className="text-2xs text-slate-400 font-medium">
                                  {pct}%
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              <input
                                type="number"
                                value={party.seats}
                                onChange={(e) => handleUpdatePartySeats(party.id, parseInt(e.target.value) || 0)}
                                className="w-12 px-1.5 py-0.5 text-xs text-center border border-slate-200 rounded font-semibold text-slate-700"
                                min="1"
                              />
                              
                              <button
                                onClick={() => handleDeleteParty(party.id)}
                                className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                                title={t.buttons.delete}
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              )}

              {/* TAB 2: COALITIONS */}
              {activeTab === "coalitions" && (
                <div className="space-y-4" id="coalitions-panel-content">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                    <h3 className="font-semibold text-sm text-slate-800 flex items-center gap-2">
                      <Layers className="w-4.5 h-4.5 text-blue-500" />
                      {t.coalitions.title}
                    </h3>
                  </div>

                  {/* Create Coalition Form */}
                  <form onSubmit={handleCreateCoalition} className="flex gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <input
                      type="text"
                      value={newCoalitionName}
                      onChange={(e) => setNewCoalitionName(e.target.value)}
                      placeholder={t.coalitions.placeholderName}
                      className="flex-1 px-3 py-1.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold cursor-pointer"
                    >
                      {t.coalitions.addBtn}
                    </button>
                  </form>

                  {/* Coalitions List */}
                  <div className="space-y-4">
                    {coalitions.length === 0 ? (
                      <p className="text-xs text-slate-400 text-center py-6">{t.coalitions.noCoalitions}</p>
                    ) : (
                      coalitions.map((coalition) => {
                        // Calculate seats
                        const coalSeats = parties
                          .filter((p) => coalition.partyIds.includes(p.id))
                          .reduce((s, p) => s + p.seats, 0);
                        const isMajority = coalSeats >= absoluteMajority;

                        return (
                          <div
                            key={coalition.id}
                            className="bg-white border border-slate-200 rounded-xl p-3.5 shadow-2xs space-y-3"
                          >
                            <div className="flex items-center justify-between">
                              <h4 className="font-bold text-sm text-slate-800 flex items-center gap-1.5">
                                {coalition.name}
                                {isMajority && (
                                  <span className="text-[10px] bg-green-100 text-green-700 border border-green-200 px-1.5 py-0.5 rounded font-bold uppercase tracking-wide">
                                    MAJORITY
                                  </span>
                                )}
                              </h4>
                              <button
                                onClick={() => handleDeleteCoalition(coalition.id)}
                                className="p-1 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <div className="text-xs font-semibold text-slate-500 flex justify-between">
                              <span>{t.coalitions.seats}:</span>
                              <span className="text-slate-900 font-bold">{coalSeats} / {totalSeats}</span>
                            </div>

                            {/* Members Selection List */}
                            <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-150 space-y-1.5">
                              <span className="text-2xs font-semibold text-slate-400 block uppercase tracking-wider">
                                {t.coalitions.assign}
                              </span>
                              {parties.map((party) => {
                                const isChecked = coalition.partyIds.includes(party.id);
                                return (
                                  <label
                                    key={party.id}
                                    className="flex items-center justify-between text-xs text-slate-600 hover:bg-white p-1 rounded transition-colors cursor-pointer"
                                  >
                                    <div className="flex items-center gap-1.5">
                                      <input
                                        type="checkbox"
                                        checked={isChecked}
                                        onChange={() => handleTogglePartyInCoalition(coalition.id, party.id)}
                                        className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                                      />
                                      <span
                                        className="w-2 h-2 rounded-full inline-block"
                                        style={{ backgroundColor: party.color }}
                                      />
                                      <span className="truncate w-32 font-medium">{party.name}</span>
                                    </div>
                                    <span className="font-mono text-slate-400 text-2xs">{party.seats} seats</span>
                                  </label>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              )}

              {/* TAB 3: BRANDING */}
              {activeTab === "branding" && (
                <div className="space-y-4" id="branding-panel-content">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                    <h3 className="font-semibold text-sm text-slate-800 flex items-center gap-2">
                      <Sparkles className="w-4.5 h-4.5 text-blue-500" />
                      {t.branding.title}
                    </h3>
                  </div>

                  {/* Header/Chart Titles */}
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        {t.branding.chartTitle}
                      </label>
                      <input
                        type="text"
                        value={chartTitle}
                        onChange={(e) => setChartTitle(e.target.value)}
                        placeholder={t.branding.placeholderTitle}
                        className="w-full px-3 py-1.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1">
                        {t.branding.chartSubtitle}
                      </label>
                      <input
                        type="text"
                        value={chartSubtitle}
                        onChange={(e) => setChartSubtitle(e.target.value)}
                        placeholder={t.branding.placeholderSubtitle}
                        className="w-full px-3 py-1.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Custom Logo Upload */}
                  <div className="space-y-2.5">
                    <label className="block text-xs font-semibold text-slate-600">
                      {t.branding.uploadLogo}
                    </label>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-slate-100 border border-slate-200 rounded-lg flex items-center justify-center overflow-hidden shrink-0">
                        <img
                          src={customLogo || "/logo.png"}
                          alt="Logo preview"
                          className="w-full h-full object-contain"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <label className="flex items-center justify-center gap-1.5 px-3 py-1.5 border border-dashed border-slate-300 hover:border-blue-500 rounded-lg text-xs font-semibold text-slate-600 hover:text-blue-600 cursor-pointer transition-colors bg-white">
                          <Upload className="w-3.5 h-3.5" />
                          <span>Sélectionner</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleLogoUpload}
                            className="hidden"
                          />
                        </label>
                        {customLogo && (
                          <button
                            onClick={() => setCustomLogo(null)}
                            className="text-3xs text-red-500 hover:underline mt-1 block"
                          >
                            Réinitialiser au logo par défaut
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Export Options */}
                  <div className="pt-2 border-t border-slate-100 space-y-3.5">
                    <label className="flex items-center gap-2 text-xs font-semibold text-slate-600 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={showLogoOnExport}
                        onChange={(e) => setShowLogoOnExport(e.target.checked)}
                        className="rounded text-blue-600 focus:ring-blue-500"
                      />
                      <span>{t.branding.showLogo}</span>
                    </label>

                    {showLogoOnExport && (
                      <div>
                        <label className="block text-2xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                          {t.branding.logoPosition}
                        </label>
                        <select
                          value={logoPosition}
                          onChange={(e) => setLogoPosition(e.target.value)}
                          className="w-full text-xs bg-white border border-slate-200 rounded-lg p-2 focus:outline-none font-medium text-slate-700"
                        >
                          <option value="bottom-right">{t.branding.positions.bottomRight}</option>
                          <option value="bottom-left">{t.branding.positions.bottomLeft}</option>
                          <option value="top-right">{t.branding.positions.topRight}</option>
                        </select>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* TAB 4: OPTIONS D'AFFICHAGE */}
              {activeTab === "options" && (
                <div className="space-y-4" id="options-panel-content">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                    <h3 className="font-semibold text-sm text-slate-800 flex items-center gap-2">
                      <Settings className="w-4.5 h-4.5 text-blue-500" />
                      {t.options.title}
                    </h3>
                  </div>

                  {/* Hemicycle Style Selection */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1.5 flex items-center gap-1.5">
                        <span className="text-sm">🏛️</span>
                        <span>{locale === "fr" ? "Hémicycles Réels & Classiques" : "Real-World & Classical Hemicycles"}</span>
                      </label>
                      <select
                        value={["semiCircle", "horseshoe", "fullCircle", "westminster", "eu", "china", "shallowArc", "oval", "houseOfLords", "auditorium"].includes(hemicycleStyle) ? hemicycleStyle : ""}
                        onChange={(e) => {
                          if (e.target.value) {
                            setHemicycleStyle(e.target.value);
                          }
                        }}
                        className="w-full text-xs bg-white border border-slate-200 rounded-lg p-2.5 focus:outline-none font-medium text-slate-700"
                      >
                        {!["semiCircle", "horseshoe", "fullCircle", "westminster", "eu", "china", "shallowArc", "oval", "houseOfLords", "auditorium"].includes(hemicycleStyle) && (
                          <option value="">{locale === "fr" ? "— (Modèle fictionnel actif) —" : "— (Fictional model active) —"}</option>
                        )}
                        <option value="semiCircle">{locale === "fr" ? "Demi-cercle classique (180°)" : "Classic Semi-Circle (180°)"}</option>
                        <option value="horseshoe">{locale === "fr" ? "Fer à cheval (240°)" : "Horseshoe (240°)"}</option>
                        <option value="fullCircle">{locale === "fr" ? "Cercle complet (360°)" : "Full Circle (360°)"}</option>
                        <option value="westminster">{locale === "fr" ? "Westminster UK (Face-à-face)" : "Westminster UK (Face-to-Face)"}</option>
                        <option value="eu">{locale === "fr" ? "Union Européenne (Style Strasbourg)" : "European Union (Strasbourg Style)"}</option>
                        <option value="china">{locale === "fr" ? "ANP Chinoise (Matrice haute densité)" : "China NPC (High Density Square)"}</option>
                        <option value="shallowArc">{locale === "fr" ? "Sénat Américain (Arc peu profond)" : "US Senate Style (Shallow Arc)"}</option>
                        <option value="oval">{locale === "fr" ? "Ellipse bicamérale (Suède / Brésil)" : "Bicameral Ellipse / Oval (Sweden / Brazil)"}</option>
                        <option value="houseOfLords">{locale === "fr" ? "Face-à-face avec bancs transversaux (Lords)" : "Face-to-Face with Crossbenches (Lords)"}</option>
                        <option value="auditorium">{locale === "fr" ? "Gradins en éventail (Espagne / Auditorium)" : "Unicameral Fan / Auditorium"}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-600 mb-1.5 flex items-center gap-1.5">
                        <span className="text-sm">🎬</span>
                        <span>{locale === "fr" ? "Hémicycles Fictionnels (Films & Séries)" : "Fictional Hemicycles (TV & Movies)"}</span>
                      </label>
                      <select
                        value={["galacticSenate", "councilOfElrond", "citadelCouncil", "panemCapitol", "starfleetConcentric"].includes(hemicycleStyle) ? hemicycleStyle : ""}
                        onChange={(e) => {
                          if (e.target.value) {
                            setHemicycleStyle(e.target.value);
                          }
                        }}
                        className="w-full text-xs bg-white border border-slate-200 rounded-lg p-2.5 focus:outline-none font-medium text-slate-700"
                      >
                        {!["galacticSenate", "councilOfElrond", "citadelCouncil", "panemCapitol", "starfleetConcentric"].includes(hemicycleStyle) && (
                          <option value="">{locale === "fr" ? "— (Modèle réel actif) —" : "— (Real-world model active) —"}</option>
                        )}
                        <option value="galacticSenate">{locale === "fr" ? "🌌 Sénat Galactique (Star Wars)" : "🌌 Galactic Senate (Star Wars)"}</option>
                        <option value="councilOfElrond">{locale === "fr" ? "🌳 Conseil d'Elrond (Seigneur des Anneaux)" : "🌳 Council of Elrond (Lord of the Rings)"}</option>
                        <option value="citadelCouncil">{locale === "fr" ? "🪐 Conseil de la Citadelle (Mass Effect)" : "🪐 Citadel Council (Mass Effect)"}</option>
                        <option value="panemCapitol">{locale === "fr" ? "🏛️ Capitole de Panem (Hunger Games)" : "🏛️ Panem Capitol (Hunger Games)"}</option>
                        <option value="starfleetConcentric">{locale === "fr" ? "🛸 Conseil de Starfleet (Star Trek)" : "🛸 Starfleet Council (Star Trek)"}</option>
                      </select>
                    </div>
                  </div>

                  {/* Visual Toggles */}
                  <div className="space-y-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                    <label className="flex items-center justify-between text-xs font-semibold text-slate-600 cursor-pointer">
                      <span>{t.options.showLabels}</span>
                      <input
                        type="checkbox"
                        checked={showLabels}
                        onChange={(e) => setShowLabels(e.target.checked)}
                        className="rounded text-blue-600 focus:ring-blue-500"
                      />
                    </label>

                    <label className="flex items-center justify-between text-xs font-semibold text-slate-600 cursor-pointer">
                      <span>{t.options.showPercentages}</span>
                      <input
                        type="checkbox"
                        checked={showPercentages}
                        onChange={(e) => setShowPercentages(e.target.checked)}
                        className="rounded text-blue-600 focus:ring-blue-500"
                      />
                    </label>

                    <label className="flex items-center justify-between text-xs font-semibold text-slate-600 cursor-pointer">
                      <span>{t.options.showTotal}</span>
                      <input
                        type="checkbox"
                        checked={showTotalSeats}
                        onChange={(e) => setShowTotalSeats(e.target.checked)}
                        className="rounded text-blue-600 focus:ring-blue-500"
                      />
                    </label>

                    {hemicycleStyle !== "westminster" && hemicycleStyle !== "fullCircle" && (
                      <label className="flex items-center justify-between text-xs font-semibold text-slate-600 cursor-pointer">
                        <span>{t.options.showMajority}</span>
                        <input
                          type="checkbox"
                          checked={showMajorityLine}
                          onChange={(e) => setShowMajorityLine(e.target.checked)}
                          className="rounded text-blue-600 focus:ring-blue-500"
                        />
                      </label>
                    )}
                  </div>

                  {/* Sliders */}
                  <div className="space-y-4 pt-2">
                    <div>
                      <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                        <span>{t.options.pointSize}</span>
                        <span className="font-mono text-blue-600">{pointSize.toFixed(1)}x</span>
                      </div>
                      <input
                        type="range"
                        min="0.5"
                        max="2.0"
                        step="0.1"
                        value={pointSize}
                        onChange={(e) => setPointSize(parseFloat(e.target.value))}
                        className="w-full accent-blue-600"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
                        <span>{t.options.spacing}</span>
                        <span className="font-mono text-blue-600">{spacing.toFixed(1)}x</span>
                      </div>
                      <input
                        type="range"
                        min="0.5"
                        max="2.0"
                        step="0.1"
                        value={spacing}
                        onChange={(e) => setSpacing(parseFloat(e.target.value))}
                        className="w-full accent-blue-600"
                      />
                    </div>
                  </div>
                </div>
              )}

            </div>
          </aside>
        )}

        {/* -----------------------------------------
            CHART DISPLAY & ACTION PANEL (MAIN AREA)
            ----------------------------------------- */}
        <section className="flex-1 flex flex-col bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden p-6 relative" id="main-display-panel">
          
          {/* Action Toolbar above chart */}
          {!isPresentationMode && (
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 mb-6" id="action-toolbar">
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={handleNewProject}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold transition-all cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  {t.buttons.new}
                </button>
                <button
                  onClick={handleSaveJson}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold transition-all cursor-pointer"
                >
                  <FileDown className="w-3.5 h-3.5" />
                  {t.buttons.save}
                </button>
                <label className="flex items-center gap-1.5 px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold transition-all cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>{t.buttons.load}</span>
                  <input
                     type="file"
                     accept=".json"
                     onChange={handleLoadJson}
                     className="hidden"
                  />
                </label>
              </div>

              <div className="flex flex-wrap gap-2">
                {/* Fullscreen Button */}
                <button
                  onClick={() => setIsPresentationMode(true)}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 rounded-lg text-xs font-semibold transition-all border border-indigo-200 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" />
                  {t.buttons.presentation}
                </button>

                {/* PNG & SVG Download Dropdowns */}
                <div className="relative group">
                  <button className="flex items-center gap-1.5 px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold transition-all shadow-sm cursor-pointer">
                    <Download className="w-3.5 h-3.5" />
                    <span>Exporter</span>
                  </button>
                  <div className="absolute right-0 top-full mt-1.5 w-44 bg-white border border-slate-200 rounded-xl shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 z-50 py-1">
                    <button
                      onClick={() => handleExportPng(3840, 2160, `parliament_chart_4K_${Date.now()}.png`)}
                      className="flex items-center gap-2 w-full px-4 py-2 text-xs text-left hover:bg-slate-50 text-slate-700 font-medium"
                    >
                      PNG 4K (Ultra HD)
                    </button>
                    <button
                      onClick={() => handleExportPng(1920, 1080, `parliament_chart_1080p_${Date.now()}.png`)}
                      className="flex items-center gap-2 w-full px-4 py-2 text-xs text-left hover:bg-slate-50 text-slate-700 font-medium"
                    >
                      PNG 1080p (Full HD)
                    </button>
                    <button
                      onClick={handleExportSvg}
                      className="flex items-center gap-2 w-full px-4 py-2 text-xs text-left hover:bg-slate-50 text-slate-700 font-medium"
                    >
                      Vectoriel SVG
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Presentation Mode exit button floating */}
          {isPresentationMode && (
            <button
              onClick={() => setIsPresentationMode(false)}
              className="absolute top-5 right-5 z-50 flex items-center gap-2 px-4 py-2 bg-slate-900/90 hover:bg-slate-900 text-white text-xs font-bold rounded-full shadow-lg border border-slate-800 backdrop-blur-md transition-all cursor-pointer"
            >
              <Minimize2 className="w-4 h-4 text-red-400" />
              {t.buttons.exitPresentation}
            </button>
          )}

          {/* -----------------------------------------
              GRAPHIC CHASE AREA
              ----------------------------------------- */}
          <div className="flex-1 flex flex-col justify-between min-h-0" id="hemicycle-layout-grid">
            
            {/* Chart Header Info */}
            <div className="text-center mb-4 shrink-0">
              <h2 className="text-2xl font-bold font-display tracking-tight text-slate-900">
                {chartTitle || (locale === "fr" ? "Assemblée Nationale" : "National Assembly")}
              </h2>
              <p className="text-sm text-slate-500 font-medium mt-1">
                {chartSubtitle || (
                  `${t.parties.totalSeats}: ` + totalSeats + " | " + `${t.parties.majority}: ` + absoluteMajority
                )}
              </p>
            </div>

            {/* Primary Display Layout grid: Chart left + Legend Right */}
            <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center min-h-0">
              
              {/* SVG Hemicycle Visualization (Cols 1-8) */}
              <div className="lg:col-span-8 flex justify-center items-center relative select-none w-full h-full min-h-[300px]">
                
                <svg
                  ref={svgRef}
                  viewBox="-400 -280 800 500"
                  className="w-full h-full max-h-[460px] drop-shadow-sm filter"
                  id="hemicycle-svg"
                >
                  <defs>
                    <filter id="soft-glow" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur stdDeviation="3" result="blur" />
                      <feComposite in="SourceGraphic" in2="blur" operator="over" />
                    </filter>
                  </defs>

                  {/* 1. Dotted Majority Arc Line (Behind everything) */}
                  {showMajorityLine && (hemicycleStyle === "semiCircle" || hemicycleStyle === "horseshoe" || hemicycleStyle === "eu" || hemicycleStyle === "panemCapitol" || hemicycleStyle === "china" || hemicycleStyle === "shallowArc" || hemicycleStyle === "auditorium") && (
                    <path
                      d="M -240,0 A 240,240 0 0,1 240,0"
                      fill="none"
                      stroke="#cbd5e1"
                      strokeWidth="2"
                      strokeDasharray="5,5"
                    />
                  )}

                  {/* 2. Concentric Row guidelines if China style */}
                  {hemicycleStyle === "china" && (
                    <g opacity="0.05">
                      <rect x="-300" y="-300" width="600" height="340" fill="none" stroke="#000" strokeWidth="1" />
                      <rect x="-200" y="-200" width="400" height="240" fill="none" stroke="#000" strokeWidth="1" />
                      <rect x="-100" y="-100" width="200" height="140" fill="none" stroke="#000" strokeWidth="1" />
                    </g>
                  )}

                  {/* 3. Render seats */}
                  <g id="svg-seats-group">
                    {assignedSeats.map(({ point, party, coalition }) => {
                      const isHovered =
                        hoveredPartyId === party.id ||
                        (coalition && hoveredCoalitionId === coalition.id);
                      
                      const pointRadius = 6.5 * pointSize;

                      return (
                        <circle
                          key={point.id}
                          cx={point.x}
                          cy={point.y}
                          r={isHovered ? pointRadius * 1.35 : pointRadius}
                          fill={party.color}
                          className="transition-all duration-200 ease-out cursor-pointer hover:stroke-white hover:stroke-2"
                          stroke={isHovered ? "#ffffff" : "rgba(255,255,255,0.2)"}
                          strokeWidth={isHovered ? 2 : 0.5}
                          filter={isHovered ? "url(#soft-glow)" : ""}
                          onMouseEnter={(e) => {
                            setHoveredPartyId(party.id);
                            if (coalition) setHoveredCoalitionId(coalition.id);
                            // Set tooltip coordinates
                            const rect = e.currentTarget.getBoundingClientRect();
                            setHoveredSeat({
                              x: point.x,
                              y: point.y,
                              partyName: party.name,
                              coalitionName: coalition?.name
                            });
                          }}
                          onMouseLeave={() => {
                            setHoveredPartyId(null);
                            setHoveredCoalitionId(null);
                            setHoveredSeat(null);
                          }}
                        />
                      );
                    })}
                  </g>

                  {/* 4. Total Seats Indicator in the middle (for standard curves) */}
                  {showTotalSeats && hemicycleStyle !== "fullCircle" && hemicycleStyle !== "westminster" && hemicycleStyle !== "houseOfLords" && hemicycleStyle !== "oval" && hemicycleStyle !== "starfleetConcentric" && (
                    <g transform="translate(0, -10)" className="font-display">
                      <text
                        x="0"
                        y="0"
                        textAnchor="middle"
                        className="text-4xl font-extrabold fill-slate-900 select-none"
                        style={{ fontSize: "34px", fontWeight: "800" }}
                      >
                        {totalSeats}
                      </text>
                      <text
                        x="0"
                        y="20"
                        textAnchor="middle"
                        className="text-2xs font-bold fill-slate-400 select-none tracking-widest uppercase"
                        style={{ fontSize: "10px", fill: "#94a3b8" }}
                      >
                        {t.parties.totalSeats.toUpperCase()}
                      </text>
                    </g>
                  )}
                </svg>

                {/* Micro Interactive Tooltip inside SVG Area */}
                <AnimatePresence>
                  {hoveredSeat && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.12 }}
                      className="absolute bg-slate-950 text-white rounded-lg px-3.5 py-2 shadow-xl border border-slate-800 text-xs z-30 pointer-events-none font-sans"
                      style={{
                        // Math positioning relative to SVG coordinate center
                        left: `calc(50% + ${hoveredSeat.x * 0.7}px - 70px)`,
                        top: `calc(45% + ${hoveredSeat.y * 0.7}px - 60px)`
                      }}
                    >
                      <p className="font-bold">{hoveredSeat.partyName}</p>
                      {hoveredSeat.coalitionName && (
                        <p className="text-[10px] text-indigo-300 font-semibold mt-0.5">
                          {t.tabs.coalitions}: {hoveredSeat.coalitionName}
                        </p>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Dynamic legend (Cols 9-12) */}
              <div className="lg:col-span-4 bg-slate-50/50 p-5 rounded-2xl border border-slate-100 max-h-[380px] overflow-y-auto" id="legend-panel">
                <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400 mb-3">
                  {locale === "fr" ? "Légende de l'hémicycle" : "Legend"}
                </h4>
                
                <div className="space-y-2.5">
                  {parties.map((party) => {
                    const isHovered = hoveredPartyId === party.id;
                    const pct = totalSeats > 0 ? ((party.seats / totalSeats) * 100).toFixed(1) : "0";
                    
                    // Find assigned coalition
                    const coal = coalitions.find((c) => c.partyIds.includes(party.id));

                    return (
                      <div
                        key={party.id}
                        onMouseEnter={() => {
                          setHoveredPartyId(party.id);
                          if (coal) setHoveredCoalitionId(coal.id);
                        }}
                        onMouseLeave={() => {
                          setHoveredPartyId(null);
                          setHoveredCoalitionId(null);
                        }}
                        className={`flex items-start gap-3 p-2.5 rounded-xl border transition-all ${
                          isHovered
                            ? "bg-white border-blue-200 shadow-xs"
                            : "bg-transparent border-transparent"
                        }`}
                      >
                        <div
                          className="w-3.5 h-3.5 rounded-full shrink-0 shadow-2xs mt-0.5"
                          style={{ backgroundColor: party.color }}
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-bold text-slate-800 leading-tight">
                            {party.name}
                          </p>
                          <div className="flex flex-wrap gap-2 items-center text-xs text-slate-400 font-medium mt-1">
                            <span className="text-slate-700 font-bold">{party.seats} {t.parties.seats}</span>
                            {showPercentages && (
                              <>
                                <span>•</span>
                                <span>{pct}%</span>
                              </>
                            )}
                            {coal && (
                              <>
                                <span>•</span>
                                <span className="text-blue-600 font-semibold truncate bg-blue-50/70 border border-blue-100 px-1.5 py-0.2 rounded-sm text-[10px]">
                                  {coal.name}
                                </span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>



          </div>
        </section>
      </main>

      {/* -----------------------------------------
          ONBOARDING WELCOME MODAL
          ----------------------------------------- */}
      <AnimatePresence>
        {showOnboarding && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden border border-slate-100 text-slate-900 p-6 space-y-5 flex flex-col justify-between"
              dir={isRtl ? "rtl" : "ltr"}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="text-base font-bold font-display text-slate-900 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-blue-500 animate-pulse" />
                  {t.onboarding.welcome}
                </h3>
                <button
                  onClick={() => {
                    localStorage.setItem("parliament_creator_onboarding_completed", "true");
                    setShowOnboarding(false);
                  }}
                  className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Onboarding steps content */}
              <div className="py-4 space-y-4">
                {onboardingStep === 0 && (
                  <div className="space-y-2">
                    <h4 className="font-bold text-slate-800 text-base">{t.onboarding.step1Title}</h4>
                    <p className="text-sm text-slate-500 leading-relaxed">{t.onboarding.step1Desc}</p>
                    <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 mt-2 flex items-center justify-center">
                      <Palette className="w-12 h-12 text-emerald-500 animate-bounce" />
                    </div>
                  </div>
                )}

                {onboardingStep === 1 && (
                  <div className="space-y-2">
                    <h4 className="font-bold text-slate-800 text-base">{t.onboarding.step2Title}</h4>
                    <p className="text-sm text-slate-500 leading-relaxed">{t.onboarding.step2Desc}</p>
                    <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 mt-2 flex items-center justify-center">
                      <Layers className="w-12 h-12 text-blue-500 animate-pulse" />
                    </div>
                  </div>
                )}

                {onboardingStep === 2 && (
                  <div className="space-y-2">
                    <h4 className="font-bold text-slate-800 text-base">{t.onboarding.step3Title}</h4>
                    <p className="text-sm text-slate-500 leading-relaxed">{t.onboarding.step3Desc}</p>
                    <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 mt-2 flex items-center justify-center">
                      <Download className="w-12 h-12 text-indigo-500 animate-pulse" />
                    </div>
                  </div>
                )}
              </div>

              {/* Modal controls */}
              <div className="flex justify-between items-center pt-3 border-t border-slate-100 mt-4">
                <button
                  onClick={() => {
                    localStorage.setItem("parliament_creator_onboarding_completed", "true");
                    setShowOnboarding(false);
                  }}
                  className="text-xs text-slate-400 hover:text-slate-600 font-semibold"
                >
                  {t.buttons.dontShowAgain}
                </button>

                <div className="flex gap-2">
                  {onboardingStep > 0 && (
                    <button
                      onClick={() => setOnboardingStep(onboardingStep - 1)}
                      className="flex items-center gap-1 px-3 py-1.5 border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-lg text-xs font-semibold cursor-pointer"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                      {t.buttons.back}
                    </button>
                  )}

                  {onboardingStep < 2 ? (
                    <button
                      onClick={() => setOnboardingStep(onboardingStep + 1)}
                      className="flex items-center gap-1 px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold cursor-pointer"
                    >
                      <span>{t.buttons.next}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        localStorage.setItem("parliament_creator_onboarding_completed", "true");
                        setShowOnboarding(false);
                      }}
                      className="px-5 py-1.5 bg-green-600 hover:bg-green-700 text-white rounded-lg text-xs font-semibold cursor-pointer"
                    >
                      {t.buttons.start}
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* CUSTOM CONFIRMATION MODAL (Bypasses sandboxed iframe blocks) */}
      <AnimatePresence>
        {confirmDialog && confirmDialog.isOpen && (
          <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-[9999]" id="custom-confirm-modal-overlay">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl p-5 max-w-sm w-full shadow-2xl border border-slate-100 flex flex-col gap-3.5 text-slate-900"
            >
              <h4 className="font-bold text-slate-900 text-base flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shrink-0 animate-pulse" />
                {confirmDialog.title}
              </h4>
              <p className="text-xs text-slate-600 leading-normal font-medium">
                {confirmDialog.message}
              </p>
              <div className="flex justify-end gap-2 mt-2 pt-3 border-t border-slate-100">
                <button
                  onClick={() => setConfirmDialog(null)}
                  className="px-3.5 py-1.5 text-xs font-bold text-slate-500 hover:bg-slate-100 rounded-xl border border-slate-200 cursor-pointer transition-colors"
                >
                  {locale === "fr" ? "Annuler" : "Cancel"}
                </button>
                <button
                  onClick={confirmDialog.onConfirm}
                  className="px-4 py-1.5 text-xs font-bold text-white bg-red-600 hover:bg-red-700 rounded-xl shadow-xs cursor-pointer transition-colors"
                >
                  {locale === "fr" ? "Confirmer" : "Confirm"}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* FLOATING ACTION TOAST NOTIFICATIONS (Bypasses sandbox window.alert) */}
      <AnimatePresence>
        {toastMessage && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[9999] pointer-events-none px-4 w-full max-w-md" id="custom-toast-container">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              className="bg-slate-900/95 text-white py-2.5 px-4 rounded-xl shadow-lg border border-slate-800 flex items-center gap-2.5 justify-center text-xs font-bold pointer-events-auto"
            >
              <span className="w-2 h-2 rounded-full bg-blue-400 shrink-0 animate-pulse" />
              <span>{toastMessage}</span>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
