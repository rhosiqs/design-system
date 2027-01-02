/* @ds-bundle: {"format":4,"namespace":"AcadBioinfo","components":[{"name":"DeckTemplate"},{"name":"PaperTemplate"},{"name":"SpecSlides"},{"name":"Slide"},{"name":"CoverSlide"},{"name":"OutlineSlide"},{"name":"SectionSlide"},{"name":"MatrixSlide"},{"name":"ChartSlide"},{"name":"FigureSlide"},{"name":"PanelsSlide"},{"name":"TableSlide"},{"name":"TextSlide"},{"name":"CompareSlide"},{"name":"WorkflowSlide"},{"name":"ScheduleSlide"},{"name":"MessageSlide"},{"name":"ReferencesSlide"},{"name":"ClosingSlide"},{"name":"DocPage"},{"name":"DocTitle"},{"name":"Abstract"},{"name":"DocHeading"},{"name":"DocFigure"},{"name":"LineChart"},{"name":"Histogram"},{"name":"BarChart"},{"name":"MatrixChart"},{"name":"AlignmentRows"},{"name":"HeatMap"},{"name":"DataTable"},{"name":"Callout"},{"name":"BulletList"},{"name":"Icon"}]} */
/* acad-bioinfo 1.2.0, MIT License, (c) 2026 Rhosiqs. Needs React 18. */
(function () {
  var R = window.React, h = R.createElement, F = R.Fragment;
  var ART = {"cover":"<rect x=\"1735\" y=\"1055\" width=\"38\" height=\"38\" rx=\"0\" style=\"fill:var(--callout)\"/><rect x=\"1735\" y=\"1015\" width=\"38\" height=\"38\" rx=\"0\" style=\"fill:var(--cell-1)\"/><rect x=\"1775\" y=\"1055\" width=\"38\" height=\"38\" rx=\"0\" style=\"fill:var(--cell-1)\"/><rect x=\"1775\" y=\"1015\" width=\"38\" height=\"38\" rx=\"0\" style=\"fill:var(--callout)\"/><rect x=\"1775\" y=\"975\" width=\"38\" height=\"38\" rx=\"0\" style=\"fill:var(--cell-1)\"/><rect x=\"1815\" y=\"1055\" width=\"38\" height=\"38\" rx=\"0\" style=\"fill:var(--cell-1)\"/><rect x=\"1815\" y=\"1015\" width=\"38\" height=\"38\" rx=\"0\" style=\"fill:var(--cell-1)\"/><rect x=\"1815\" y=\"975\" width=\"38\" height=\"38\" rx=\"0\" style=\"fill:var(--callout)\"/><rect x=\"1815\" y=\"935\" width=\"38\" height=\"38\" rx=\"0\" style=\"fill:var(--callout)\"/><rect x=\"1855\" y=\"1055\" width=\"38\" height=\"38\" rx=\"0\" style=\"fill:var(--panel)\"/><rect x=\"1855\" y=\"1015\" width=\"38\" height=\"38\" rx=\"0\" style=\"fill:var(--cell-1)\"/><rect x=\"1855\" y=\"975\" width=\"38\" height=\"38\" rx=\"0\" style=\"fill:var(--cell-1)\"/><rect x=\"1855\" y=\"935\" width=\"38\" height=\"38\" rx=\"0\" style=\"fill:var(--cell-1)\"/><rect x=\"1855\" y=\"895\" width=\"38\" height=\"38\" rx=\"0\" style=\"fill:var(--callout)\"/><rect x=\"1895\" y=\"1055\" width=\"38\" height=\"38\" rx=\"0\" style=\"fill:var(--panel)\"/><rect x=\"1895\" y=\"1015\" width=\"38\" height=\"38\" rx=\"0\" style=\"fill:var(--panel)\"/><rect x=\"1895\" y=\"975\" width=\"38\" height=\"38\" rx=\"0\" style=\"fill:var(--cell-1)\"/><rect x=\"1895\" y=\"935\" width=\"38\" height=\"38\" rx=\"0\" style=\"fill:var(--cell-1)\"/><rect x=\"1895\" y=\"895\" width=\"38\" height=\"38\" rx=\"0\" style=\"fill:var(--cell-1)\"/><rect x=\"1895\" y=\"855\" width=\"38\" height=\"38\" rx=\"0\" style=\"fill:var(--callout)\"/><path d=\"M1754 1074L1794 1034L1834 994L1834 954L1874 914L1914 874\" fill=\"none\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--series-2)\"/><circle cx=\"1754\" cy=\"1074\" r=\"5.5\" style=\"fill:var(--series-2)\"/><circle cx=\"1794\" cy=\"1034\" r=\"5.5\" style=\"fill:var(--series-2)\"/><circle cx=\"1834\" cy=\"994\" r=\"5.5\" style=\"fill:var(--series-2)\"/><circle cx=\"1834\" cy=\"954\" r=\"5.5\" style=\"fill:var(--series-2)\"/><circle cx=\"1874\" cy=\"914\" r=\"5.5\" style=\"fill:var(--series-2)\"/><circle cx=\"1914\" cy=\"874\" r=\"5.5\" style=\"fill:var(--series-2)\"/>","icons":{"Matrix":"<rect x=\"-73.5\" y=\"-73.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-4)\"/><rect x=\"-43.5\" y=\"-73.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-3)\"/><rect x=\"-13.5\" y=\"-73.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-2)\"/><rect x=\"16.5\" y=\"-73.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-1)\"/><rect x=\"46.5\" y=\"-73.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-1)\"/><rect x=\"-73.5\" y=\"-43.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-3)\"/><rect x=\"-43.5\" y=\"-43.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-4)\"/><rect x=\"-13.5\" y=\"-43.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-3)\"/><rect x=\"16.5\" y=\"-43.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-2)\"/><rect x=\"46.5\" y=\"-43.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-1)\"/><rect x=\"-73.5\" y=\"-13.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-2)\"/><rect x=\"-43.5\" y=\"-13.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-3)\"/><rect x=\"-13.5\" y=\"-13.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-4)\"/><rect x=\"16.5\" y=\"-13.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-3)\"/><rect x=\"46.5\" y=\"-13.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-2)\"/><rect x=\"-73.5\" y=\"16.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-1)\"/><rect x=\"-43.5\" y=\"16.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-2)\"/><rect x=\"-13.5\" y=\"16.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-3)\"/><rect x=\"16.5\" y=\"16.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-4)\"/><rect x=\"46.5\" y=\"16.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-3)\"/><rect x=\"-73.5\" y=\"46.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-1)\"/><rect x=\"-43.5\" y=\"46.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-1)\"/><rect x=\"-13.5\" y=\"46.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-2)\"/><rect x=\"16.5\" y=\"46.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-3)\"/><rect x=\"46.5\" y=\"46.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-4)\"/>","Alignment":"<rect x=\"-73.5\" y=\"-31.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-3)\"/><rect x=\"-73.5\" y=\"4.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-3)\"/><rect x=\"-43.5\" y=\"-31.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-3)\"/><rect x=\"-43.5\" y=\"4.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-3)\"/><rect x=\"-13.5\" y=\"-31.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--panel)\"/><rect x=\"-13.5\" y=\"4.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-3)\"/><rect x=\"16.5\" y=\"-31.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-3)\"/><rect x=\"16.5\" y=\"4.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--active)\"/><rect x=\"46.5\" y=\"-31.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-3)\"/><rect x=\"46.5\" y=\"4.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-3)\"/>","Traceback":"<rect x=\"-73.5\" y=\"-73.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--active)\"/><rect x=\"-43.5\" y=\"-73.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-2)\"/><rect x=\"-13.5\" y=\"-73.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-2)\"/><rect x=\"16.5\" y=\"-73.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-2)\"/><rect x=\"46.5\" y=\"-73.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-2)\"/><rect x=\"-73.5\" y=\"-43.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-2)\"/><rect x=\"-43.5\" y=\"-43.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--active)\"/><rect x=\"-13.5\" y=\"-43.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--active)\"/><rect x=\"16.5\" y=\"-43.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-2)\"/><rect x=\"46.5\" y=\"-43.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-2)\"/><rect x=\"-73.5\" y=\"-13.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-2)\"/><rect x=\"-43.5\" y=\"-13.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-2)\"/><rect x=\"-13.5\" y=\"-13.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-2)\"/><rect x=\"16.5\" y=\"-13.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--active)\"/><rect x=\"46.5\" y=\"-13.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-2)\"/><rect x=\"-73.5\" y=\"16.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-2)\"/><rect x=\"-43.5\" y=\"16.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-2)\"/><rect x=\"-13.5\" y=\"16.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-2)\"/><rect x=\"16.5\" y=\"16.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-2)\"/><rect x=\"46.5\" y=\"16.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--active)\"/><rect x=\"-73.5\" y=\"46.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-2)\"/><rect x=\"-43.5\" y=\"46.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-2)\"/><rect x=\"-13.5\" y=\"46.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-2)\"/><rect x=\"16.5\" y=\"46.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-2)\"/><rect x=\"46.5\" y=\"46.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--active)\"/><path d=\"M-60 -60L-30 -30L0 -30L30 0L60 30L60 60\" fill=\"none\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--series-3)\"/>","Band":"<rect x=\"-73.5\" y=\"-73.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-3)\"/><rect x=\"-43.5\" y=\"-73.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-3)\"/><rect x=\"-13.5\" y=\"-73.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--panel)\"/><rect x=\"16.5\" y=\"-73.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--panel)\"/><rect x=\"46.5\" y=\"-73.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--panel)\"/><rect x=\"-73.5\" y=\"-43.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-3)\"/><rect x=\"-43.5\" y=\"-43.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-3)\"/><rect x=\"-13.5\" y=\"-43.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-3)\"/><rect x=\"16.5\" y=\"-43.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--panel)\"/><rect x=\"46.5\" y=\"-43.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--panel)\"/><rect x=\"-73.5\" y=\"-13.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--panel)\"/><rect x=\"-43.5\" y=\"-13.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-3)\"/><rect x=\"-13.5\" y=\"-13.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-3)\"/><rect x=\"16.5\" y=\"-13.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-3)\"/><rect x=\"46.5\" y=\"-13.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--panel)\"/><rect x=\"-73.5\" y=\"16.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--panel)\"/><rect x=\"-43.5\" y=\"16.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--panel)\"/><rect x=\"-13.5\" y=\"16.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-3)\"/><rect x=\"16.5\" y=\"16.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-3)\"/><rect x=\"46.5\" y=\"16.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-3)\"/><rect x=\"-73.5\" y=\"46.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--panel)\"/><rect x=\"-43.5\" y=\"46.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--panel)\"/><rect x=\"-13.5\" y=\"46.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--panel)\"/><rect x=\"16.5\" y=\"46.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-3)\"/><rect x=\"46.5\" y=\"46.5\" width=\"27\" height=\"27\" rx=\"0\" style=\"fill:var(--cell-3)\"/>","Sequence":"<rect x=\"-73.5\" y=\"-26\" width=\"27\" height=\"52\" rx=\"0\" style=\"fill:var(--cell-3)\"/><rect x=\"-43.5\" y=\"-26\" width=\"27\" height=\"52\" rx=\"0\" style=\"fill:var(--cell-2)\"/><rect x=\"-13.5\" y=\"-26\" width=\"27\" height=\"52\" rx=\"0\" style=\"fill:var(--cell-4)\"/><rect x=\"16.5\" y=\"-26\" width=\"27\" height=\"52\" rx=\"0\" style=\"fill:var(--active)\"/><rect x=\"46.5\" y=\"-26\" width=\"27\" height=\"52\" rx=\"0\" style=\"fill:var(--cell-2)\"/>","k-mers":"<rect x=\"-73.5\" y=\"-66.5\" width=\"21\" height=\"21\" rx=\"0\" style=\"fill:var(--cell-3)\"/><rect x=\"-49.5\" y=\"-66.5\" width=\"21\" height=\"21\" rx=\"0\" style=\"fill:var(--cell-3)\"/><rect x=\"-25.5\" y=\"-66.5\" width=\"21\" height=\"21\" rx=\"0\" style=\"fill:var(--cell-3)\"/><rect x=\"-53.5\" y=\"-38.5\" width=\"21\" height=\"21\" rx=\"0\" style=\"fill:var(--cell-3)\"/><rect x=\"-29.5\" y=\"-38.5\" width=\"21\" height=\"21\" rx=\"0\" style=\"fill:var(--cell-3)\"/><rect x=\"-5.5\" y=\"-38.5\" width=\"21\" height=\"21\" rx=\"0\" style=\"fill:var(--cell-3)\"/><rect x=\"-33.5\" y=\"-10.5\" width=\"21\" height=\"21\" rx=\"0\" style=\"fill:var(--active)\"/><rect x=\"-9.5\" y=\"-10.5\" width=\"21\" height=\"21\" rx=\"0\" style=\"fill:var(--active)\"/><rect x=\"14.5\" y=\"-10.5\" width=\"21\" height=\"21\" rx=\"0\" style=\"fill:var(--active)\"/><rect x=\"-13.5\" y=\"17.5\" width=\"21\" height=\"21\" rx=\"0\" style=\"fill:var(--cell-3)\"/><rect x=\"10.5\" y=\"17.5\" width=\"21\" height=\"21\" rx=\"0\" style=\"fill:var(--cell-3)\"/><rect x=\"34.5\" y=\"17.5\" width=\"21\" height=\"21\" rx=\"0\" style=\"fill:var(--cell-3)\"/><rect x=\"6.5\" y=\"45.5\" width=\"21\" height=\"21\" rx=\"0\" style=\"fill:var(--cell-3)\"/><rect x=\"30.5\" y=\"45.5\" width=\"21\" height=\"21\" rx=\"0\" style=\"fill:var(--cell-3)\"/><rect x=\"54.5\" y=\"45.5\" width=\"21\" height=\"21\" rx=\"0\" style=\"fill:var(--cell-3)\"/>","Graph":"<line x1=\"-60\" y1=\"0\" x2=\"-6\" y2=\"-48\" stroke-width=\"5\" stroke-linecap=\"round\" style=\"stroke:var(--title)\"/><line x1=\"-60\" y1=\"0\" x2=\"-6\" y2=\"48\" stroke-width=\"5\" stroke-linecap=\"round\" style=\"stroke:var(--title)\"/><line x1=\"-6\" y1=\"-48\" x2=\"56\" y2=\"-22\" stroke-width=\"5\" stroke-linecap=\"round\" style=\"stroke:var(--title)\"/><line x1=\"-6\" y1=\"48\" x2=\"56\" y2=\"-22\" stroke-width=\"5\" stroke-linecap=\"round\" style=\"stroke:var(--title)\"/><line x1=\"-6\" y1=\"48\" x2=\"56\" y2=\"40\" stroke-width=\"5\" stroke-linecap=\"round\" style=\"stroke:var(--title)\"/><rect x=\"-77\" y=\"-17\" width=\"34\" height=\"34\" rx=\"0\" stroke-width=\"4\" style=\"fill:var(--cell-3);stroke:var(--title)\"/><rect x=\"-23\" y=\"-65\" width=\"34\" height=\"34\" rx=\"0\" stroke-width=\"4\" style=\"fill:var(--cell-3);stroke:var(--title)\"/><rect x=\"-23\" y=\"31\" width=\"34\" height=\"34\" rx=\"0\" stroke-width=\"4\" style=\"fill:var(--cell-3);stroke:var(--title)\"/><rect x=\"39\" y=\"-39\" width=\"34\" height=\"34\" rx=\"0\" stroke-width=\"4\" style=\"fill:var(--active);stroke:var(--title)\"/><rect x=\"39\" y=\"23\" width=\"34\" height=\"34\" rx=\"0\" stroke-width=\"4\" style=\"fill:var(--cell-3);stroke:var(--title)\"/>","Tree":"<path d=\"M40 -60H-10V-20H40M-10 -40.0H-40\" fill=\"none\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--title)\"/><path d=\"M40 20H10V60H40M10 40.0H-40\" fill=\"none\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--title)\"/><path d=\"M-40 -40V40M-40 0H-70\" fill=\"none\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" style=\"stroke:var(--title)\"/><rect x=\"40\" y=\"-75\" width=\"30\" height=\"30\" rx=\"0\" style=\"fill:var(--active)\"/><rect x=\"40\" y=\"-35\" width=\"30\" height=\"30\" rx=\"0\" style=\"fill:var(--cell-3)\"/><rect x=\"40\" y=\"5\" width=\"30\" height=\"30\" rx=\"0\" style=\"fill:var(--cell-3)\"/><rect x=\"40\" y=\"45\" width=\"30\" height=\"30\" rx=\"0\" style=\"fill:var(--cell-3)\"/>","Workflow":"<rect x=\"-78\" y=\"-24\" width=\"44\" height=\"48\" rx=\"0\" stroke-width=\"4\" style=\"fill:var(--cell-3);stroke:var(--title)\"/><rect x=\"-22\" y=\"-24\" width=\"44\" height=\"48\" rx=\"0\" stroke-width=\"4\" style=\"fill:var(--cell-3);stroke:var(--title)\"/><rect x=\"34\" y=\"-24\" width=\"44\" height=\"48\" rx=\"0\" stroke-width=\"4\" style=\"fill:var(--active);stroke:var(--title)\"/><line x1=\"-34\" y1=\"0\" x2=\"-22\" y2=\"0\" stroke-width=\"5\" stroke-linecap=\"round\" style=\"stroke:var(--title)\"/><line x1=\"22\" y1=\"0\" x2=\"34\" y2=\"0\" stroke-width=\"5\" stroke-linecap=\"round\" style=\"stroke:var(--title)\"/>","Histogram":"<rect x=\"-73.5\" y=\"36\" width=\"27\" height=\"36\" rx=\"0\" style=\"fill:var(--cell-3)\"/><rect x=\"-43.5\" y=\"-24\" width=\"27\" height=\"96\" rx=\"0\" style=\"fill:var(--cell-3)\"/><rect x=\"-13.5\" y=\"-66\" width=\"27\" height=\"138\" rx=\"0\" style=\"fill:var(--active)\"/><rect x=\"16.5\" y=\"-12\" width=\"27\" height=\"84\" rx=\"0\" style=\"fill:var(--cell-3)\"/><rect x=\"46.5\" y=\"24\" width=\"27\" height=\"48\" rx=\"0\" style=\"fill:var(--cell-3)\"/><line x1=\"-78\" y1=\"74\" x2=\"78\" y2=\"74\" stroke-width=\"5\" stroke-linecap=\"round\" style=\"stroke:var(--title)\"/>","Database":"<rect x=\"-66\" y=\"-66\" width=\"132\" height=\"38\" rx=\"0\" stroke-width=\"4\" style=\"fill:var(--cell-3);stroke:var(--title)\"/><rect x=\"34\" y=\"-54\" width=\"16\" height=\"16\" rx=\"0\" style=\"fill:var(--active)\"/><rect x=\"-66\" y=\"-20\" width=\"132\" height=\"38\" rx=\"0\" stroke-width=\"4\" style=\"fill:var(--cell-3);stroke:var(--title)\"/><rect x=\"34\" y=\"-8\" width=\"16\" height=\"16\" rx=\"0\" style=\"fill:var(--panel)\"/><rect x=\"-66\" y=\"26\" width=\"132\" height=\"38\" rx=\"0\" stroke-width=\"4\" style=\"fill:var(--cell-3);stroke:var(--title)\"/><rect x=\"34\" y=\"38\" width=\"16\" height=\"16\" rx=\"0\" style=\"fill:var(--panel)\"/>","Index":"<rect x=\"-70\" y=\"-75\" width=\"34\" height=\"30\" rx=\"0\" style=\"fill:var(--cell-3)\"/><line x1=\"-30\" y1=\"-60\" x2=\"-8\" y2=\"-60\" stroke-width=\"5\" stroke-linecap=\"round\" style=\"stroke:var(--title)\"/><rect x=\"-2\" y=\"-75\" width=\"72\" height=\"30\" rx=\"0\" style=\"fill:var(--cell-2)\"/><rect x=\"-70\" y=\"-35\" width=\"34\" height=\"30\" rx=\"0\" style=\"fill:var(--active)\"/><line x1=\"-30\" y1=\"-20\" x2=\"-8\" y2=\"-20\" stroke-width=\"5\" stroke-linecap=\"round\" style=\"stroke:var(--title)\"/><rect x=\"-2\" y=\"-35\" width=\"40\" height=\"30\" rx=\"0\" style=\"fill:var(--cell-2)\"/><rect x=\"-70\" y=\"5\" width=\"34\" height=\"30\" rx=\"0\" style=\"fill:var(--cell-3)\"/><line x1=\"-30\" y1=\"20\" x2=\"-8\" y2=\"20\" stroke-width=\"5\" stroke-linecap=\"round\" style=\"stroke:var(--title)\"/><rect x=\"-2\" y=\"5\" width=\"58\" height=\"30\" rx=\"0\" style=\"fill:var(--cell-2)\"/><rect x=\"-70\" y=\"45\" width=\"34\" height=\"30\" rx=\"0\" style=\"fill:var(--cell-3)\"/><line x1=\"-30\" y1=\"60\" x2=\"-8\" y2=\"60\" stroke-width=\"5\" stroke-linecap=\"round\" style=\"stroke:var(--title)\"/><rect x=\"-2\" y=\"45\" width=\"30\" height=\"30\" rx=\"0\" style=\"fill:var(--cell-2)\"/>"}};
  var SAMPLE = {"hist":[[5,17],[6,572],[7,1548],[8,1423],[9,810],[10,371],[11,161],[12,49],[13,31],[14,7],[15,9],[16,1],[19,1]],"rel":49,"sub":26,"ident":[[100],[90,100],[71,71,100],[70,70,82,100]]};
  var COLORS = {"ground":"#F4F9F9","panel":"#DEEEED","callout":"#FAD8CB","title":"#262B5E","text":"#232839","text-small":"#3A4055","source":"#7F7F7F","head":"#BEDFD9","active":"#F6B6A1","grid":"#D6E3E2","rule":"#B0D1CD","cell-0":"#E6F1EF","cell-1":"#D8EBE7","cell-2":"#BEDFD9","cell-3":"#97CBC3","cell-4":"#6FB2AA","series-1":"#262B5E","series-2":"#2F7F78","series-3":"#CF5636","series-2-text":"#1F625C","series-3-text":"#A83F22"};
  /* advance widths of the title face, 1/1000 em, for characters 32 to 126: they decide whether a title fits on one line. */
  var ADV = [235,309,367,857,604,902,781,197,405,405,513,579,246,576,252,427,704,364,577,603,650,622,634,537,633,635,254,278,579,579,579,538,1046,709,638,738,707,583,556,778,714,272,541,653,558,886,729,784,614,784,631,604,597,685,706,1018,670,635,577,377,427,377,677,725,235,586,655,607,655,602,371,596,618,274,274,578,267,941,617,610,655,655,409,532,433,616,565,820,571,604,490,470,272,470,579];
  var MID = .341; /* from the middle of a line of text to its baseline, in em */

  function cx() { return Array.prototype.filter.call(arguments, Boolean).join(' '); }
  function px(n) { return 'calc(' + n + ' * var(--u))'; }
  function box(x, y, w, hgt) { var s = { left: px(x), top: px(y), width: px(w) }; if (hgt != null) s.height = px(hgt); return s; }
  function n1(v) { return Math.round(v * 10) / 10; }
  function n2(v) { return String(Math.round(v * 100) / 100); }
  function comma(v) { return String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function textOf(n) {
    if (n == null || n === true || n === false) return '';
    if (Array.isArray(n)) return n.map(textOf).join('');
    if (typeof n === 'object') return textOf(n.props && n.props.children);
    return String(n);
  }
  function widthOf(n) {
    var s = textOf(n), w = 0;
    for (var i = 0; i < s.length; i++) { var c = s.charCodeAt(i); w += c > 0x2E80 ? 1000 : ADV[c - 32] || 560; }
    return w / 1000;
  }
  /* a statistic such as "n = 3" never breaks across lines */
  function keep(n) {
    if (typeof n === 'string') return n.replace(/\b([nNpPrR]) ([=<>\u2264\u2265]) (?=[\d.])/g, '$1\u00a0$2\u00a0');
    if (Array.isArray(n)) return n.map(keep);
    if (n && n.props && n.props.children != null) return R.cloneElement.apply(R, [n, null].concat([].concat(n.props.children).map(keep)));
    return n;
  }
  function lines(t) { return Array.isArray(t) ? t : [t]; }
  function each(t) { return lines(t).map(function (s, i) { return h('span', { key: i, className: 'ab-line' }, s); }); }
  function Svg(p) { return h('svg', { className: 'ab-art', viewBox: '0 0 1920 1080', 'aria-hidden': 'true', dangerouslySetInnerHTML: { __html: p.html } }); }

  /* ── the slide: ground, title, source line, page number ── */
  function Slide(p) {
    var two = Array.isArray(p.title) ? p.title.length > 1 : widthOf(p.title) * 84 > 1800;
    return h('section', { className: cx('ab-slide', p.className), lang: p.lang || 'en', style: p.style },
      p.under && h(Svg, { html: p.under }),
      p.title != null && h('h2', { className: cx('ab-title', two && 'ab-title-two') }, each(p.title)),
      p.children,
      p.source && h('p', { className: 'ab-source' }, p.source),
      p.number != null && h(PageNumber, null, p.number));
  }

  /* ── small parts ── */
  function Callout(p) {
    return h('div', { className: cx('ab-callout', p.className), style: p.style }, p.title && h('h3', null, p.title), p.children && h('div', { className: 'ab-callout-text' }, p.children));
  }
  function BulletList(p) { return h('ul', { className: cx('ab-bullets', p.className) }, (p.items || []).map(function (t, i) { return h('li', { key: i }, t); })); }
  function Icon(p) {
    var s = p.size || 240;
    return h('svg', { className: 'ab-icon', viewBox: '-120 -120 240 240', style: { width: px(s), height: px(s) }, role: p.label ? 'img' : undefined, 'aria-label': p.label, 'aria-hidden': p.label ? undefined : 'true', dangerouslySetInnerHTML: { __html: ART.icons[p.name] || '' } });
  }
  function DataTable(p) {
    var C = p.columns || [], Q = p.rows || [], H = p.rowHeight;
    return h('table', { className: cx('ab-table', p.total && 'ab-total') },
      h('colgroup', null, C.map(function (c, i) { return h('col', { key: i, style: c.width ? { width: c.width } : undefined }); })),
      h('thead', null, h('tr', null, C.map(function (c, i) { return h('th', { key: i, scope: 'col', className: c.align === 'right' ? 'ab-right' : undefined }, c.label); }))),
      h('tbody', null, Q.map(function (r, k) { return h('tr', { key: k, className: p.highlight === k + 1 ? 'ab-on' : undefined }, C.map(function (c, i) { return h('td', { key: i, style: H ? { height: px(k === Q.length - 1 ? H - 2 : H) } : undefined, className: c.align === 'right' ? 'ab-right' : undefined }, r[c.key]); })); })));
  }

  /* ── charts: one SVG each. On a slide they are drawn in slide px, so 52 is 26 pt; with "doc" they are drawn in page px, so 16 is 12 pt ── */
  var S = { fs: 52, line: 3, plot: 8, r: 15, dot: 12, halo: 2 }, D = { fs: 16, line: 1.2, plot: 2.8, r: 5.6, dot: 4.6, halo: 0.8 };
  /* one line of text; y is its vertical middle */
  function T(x, y, s, o) {
    o = o || {};
    return h('text', { key: o.key, x: n1(x), y: n1(y + MID * (o.size || 52)), className: cx('ab-t', o.quiet && 'ab-quiet', o.bold && 'ab-bold', o.semi && 'ab-semi', o.color && 'ab-f-' + o.color), textAnchor: o.a || 'start', fontSize: o.size || 52 }, s);
  }
  function L(d, c, w, o) { return h('path', Object.assign({ d: d, className: 'ab-s-' + c, fill: 'none', strokeWidth: w }, o)); }
  function B(x, y, w, hgt, c, o) { return h('rect', Object.assign({ x: n1(x), y: n1(y), width: n1(w), height: n1(hgt), className: 'ab-f-' + c }, o)); }
  function chart(p, w, hgt, kids) { return h('svg', { className: 'ab-chart', viewBox: '0 0 ' + w + ' ' + hgt, role: 'img', 'aria-label': p.label || 'Chart' }, kids); }
  /* the marker of a series: circle, square, triangle */
  function mark(k, x, y, r, key, halo, c) {
    var o = { key: key, className: 'ab-f-' + (c || 'series-' + (k + 1)) + (halo ? ' ab-halo' : ''), strokeWidth: halo || undefined };
    if (k === 0) return h('circle', Object.assign({ cx: n1(x), cy: n1(y), r: r }, o));
    if (k === 1) return h('rect', Object.assign({ x: n1(x - r * 0.9), y: n1(y - r * 0.9), width: n1(r * 1.8), height: n1(r * 1.8) }, o));
    return h('path', Object.assign({ d: 'M' + n1(x) + ' ' + n1(y - r * 1.21) + 'L' + n1(x + r * 1.155) + ' ' + n1(y + r * 0.825) + 'H' + n1(x - r * 1.155) + 'Z' }, o));
  }
  function range(a, b, s) { var o = []; for (var v = a; v <= b + 1e-9; v += s) o.push(Math.round(v * 1e6) / 1e6); return o; }
  /* moves labels apart when they would touch */
  function apart(Y, gap) {
    var I = Y.map(function (y, i) { return { i: i, y: y }; }).sort(function (a, b) { return a.y - b.y; }), n, i, m, o = [];
    for (n = 0; n < 40; n++) for (i = 1; i < I.length; i++) if (I[i].y - I[i - 1].y < gap) { m = (I[i].y + I[i - 1].y) / 2; I[i - 1].y = m - gap / 2; I[i].y = m + gap / 2; }
    I.forEach(function (q) { o[q.i] = q.y; }); return o;
  }

  /* ── slides that both systems of this pair build in the same way ── */
  function aside(p, kids) {
    var right = p.side === 'right', x = right ? 672 : 56;
    return h(Slide, { title: p.title, number: p.number, source: p.source, lang: p.lang },
      h('div', { className: 'ab-abs', style: box(x, 158, 1200) }, p.chart),
      h('div', { className: 'ab-abs ab-side', style: { left: px(right ? 56 : 1300), width: px(564) } }, kids),
      p.caption && h('p', { className: 'ab-abs ab-caption', style: box(x, 936.7, 1864 - x) }, keep(p.caption)));
  }
  function FigureSlide(p) {
    return h(Slide, { title: p.title, number: p.number, source: p.source, lang: p.lang },
      h('div', { className: 'ab-abs ab-figure', style: box(56, 158, 1808, 764) }, p.src ? h('img', { src: p.src, alt: p.alt || '' }) : p.children),
      p.caption && h('p', { className: 'ab-abs ab-caption', style: box(56, 936.7, 1808) }, keep(p.caption)));
  }
  function TableSlide(p) {
    var n = Math.max(1, (p.rows || []).length);
    return h(Slide, { title: p.title, number: p.number, source: p.source, lang: p.lang },
      p.caption && h('p', { className: 'ab-abs ab-caption', style: box(56, 146.7, 1808) }, keep(p.caption)),
      h('div', { className: 'ab-abs', style: box(56, 224, 1808) },
        h(DataTable, { columns: p.columns, rows: p.rows, highlight: p.highlight, total: p.total, rowHeight: Math.min(136, Math.floor((p.note ? 624 : 690) / n)) }),
        p.note && h('p', { className: 'ab-caption ab-table-note' }, p.note)));
  }
  function TextSlide(p) {
    return h(Slide, { title: p.title, number: p.number, source: p.source, lang: p.lang },
      p.items && h('div', { className: 'ab-abs ab-text', style: box(56, 157.6, 1808) }, h(BulletList, { items: p.items })), p.children,
      p.callout && h(Callout, { title: p.callout.title, className: 'ab-abs ab-text-callout' }, p.callout.text));
  }
  function MessageSlide(p) {
    return h(Slide, { number: p.number, source: p.source, lang: p.lang }, h('div', { className: 'ab-abs ab-message' }, h('h2', null, each(p.message)), p.subtitle && h('p', null, p.subtitle)));
  }
  function ReferencesSlide(p) {
    return h(Slide, { title: p.title || 'References', number: p.number, source: p.source, lang: p.lang }, h('ul', { className: 'ab-abs ab-refs' }, (p.items || []).map(function (t, i) { return h('li', { key: i }, t); })));
  }
  /* thanks and one line; the two columns and the box of 1.0.0 come back when acknowledgements or questions are given */
  function ClosingSlide(p) {
    if (!p.acknowledgements && !p.questions) return h(Slide, { number: p.number, source: p.source, lang: p.lang }, h('div', { className: 'ab-abs ab-thanks' }, h('h2', null, p.title || 'Thank you'), p.contact && h('p', null, Array.isArray(p.contact) ? p.contact[0] : p.contact)));
    var col = function (x, t, a) { return a && h('div', { className: 'ab-abs ab-close-col', style: { left: px(x) } }, h('h3', null, t), [].concat(a).map(function (q, i) { return h('p', { key: i }, q); })); };
    return h(Slide, { title: p.title || 'Thank you', number: p.number, source: p.source, lang: p.lang },
      col(56, p.leftTitle || 'Acknowledgements', p.acknowledgements), col(1090, p.rightTitle || 'Contact', p.contact), p.questions && h('div', { className: 'ab-abs ab-ask' }, p.questions));
  }

  /* ── A4 pages ── */
  function DocPage(p) {
    return h('article', { className: cx('ab-page', p.className), lang: p.lang || 'en' }, h('div', { className: 'ab-page-body', style: p.top ? { paddingTop: px(p.top) } : undefined }, p.children),
      p.note && h('p', { className: 'ab-page-note' }, p.note), p.number != null && h('p', { className: 'ab-page-number' }, p.number));
  }
  function DocTitle(p) {
    return h('header', { className: 'ab-doc-title' }, h('h1', null, each(p.title)), p.authors && h('p', { className: 'ab-authors' }, p.authors), p.affiliations && h('p', { className: 'ab-affil' }, p.affiliations), p.contact && h('p', { className: 'ab-affil' }, p.contact));
  }
  function Abstract(p) {
    return h('section', { className: 'ab-abstract' }, h('h2', null, p.title || 'Abstract'), h('p', null, p.children), p.keywords && h('p', { className: 'ab-keywords' }, h('b', null, (p.keywordsLabel || 'Keywords') + ':'), ' ', p.keywords));
  }
  function DocHeading(p) { return h(p.level === 2 ? 'h3' : 'h2', { className: p.level === 2 ? 'ab-doc-h2' : 'ab-doc-h1' }, p.number && h('span', null, p.number, '\u2002'), p.children); }
  function DocFigure(p) { return h('figure', { className: cx('ab-doc-figure', p.above && 'ab-above') }, p.above && p.caption && h('figcaption', null, keep(p.caption)), p.children, !p.above && p.caption && h('figcaption', null, keep(p.caption)), p.note && h('p', null, p.note)); }

  /* ── the system on its own slides: icons, type sizes, colors ── */
  function At(p) { /* one line of text, y is its vertical middle */
    var s = { top: px(n2(p.y - p.s / 2)), fontSize: px(p.s), lineHeight: 1, fontWeight: p.w || 400, color: 'var(--' + (p.c || 'text') + ')', fontFamily: p.f ? 'var(--font-' + p.f + ')' : undefined };
    if (p.a === 'r') { s.right = px((p.pw || 1920) - p.x); s.textAlign = 'right'; } else if (p.a === 'c') { s.left = px(p.x - 400); s.width = px(800); s.textAlign = 'center'; } else s.left = px(p.x);
    return h('span', { className: 'ab-abs ab-at', style: s, lang: p.lang }, p.children);
  }
  /* who made the system and where it is kept, on the line of the page number */
  function credit() { return h('p', { key: 'credit', className: 'ab-abs ab-credit' }, 'Designed by Rhosiqs \u00b7 ', h('a', { href: 'https://github.com/rhosiqs/design-system' }, 'github.com/rhosiqs/design-system')); }
  function rule(y, key) { return h('div', { key: key, className: 'ab-abs ab-spec-rule', style: box(56, y - 1.5, 1808, 3) }); }
  /* rows: [height, [[x, sample, size, weight, color, family, lang]…], [[font, size]…]] */
  function typeSlide(key, number, title, rows, xf, xp) {
    var y = 228, k = [rule(228, 'r')];
    rows.forEach(function (q, i) {
      var m = y + q[0] / 2;
      q[1].forEach(function (s, j) { k.push(h(At, { key: i + 's' + j, x: s[0], y: m, s: s[2], w: s[3], c: s[4], f: s[5], lang: s[6] }, s[1])); });
      q[2].forEach(function (f, j) {
        var yy = m + (j - (q[2].length - 1) / 2) * 70.7;
        if (Array.isArray(f[0])) f[0].forEach(function (s, z) { k.push(h(At, { key: i + 'f' + j + z, x: xf, y: yy + (z ? 31 : -31), s: 52 }, s)); });
        else k.push(h(At, { key: i + 'f' + j, x: xf, y: yy, s: 52 }, f[0]));
        k.push(h(At, { key: i + 'p' + j, x: xp, y: yy, s: 52, a: 'r' }, n2(f[1] / 2)), h(At, { key: i + 'c' + j, x: 1864, y: yy, s: 52, a: 'r' }, n2(f[1] * 0.75)));
      });
      y += q[0]; if (i < rows.length - 1) k.push(rule(y, 'r' + i));
    });
    return h(Slide, { key: key, number: number, title: title },
      h(At, { x: 56, y: 186, s: 52, c: 'text-small' }, '13.33 in slide, 1920 px in Canva'), h(At, { x: xp, y: 186, s: 52, w: 700, a: 'r' }, 'PowerPoint'), h(At, { x: 1864, y: 186, s: 52, w: 700, a: 'r' }, 'Canva'), k, credit());
  }
  function colorSlide(key, number, title, names, edged) {
    var w = 576;
    return h(Slide, { key: key, number: number, title: title }, names.map(function (q, i) {
      var x = 56 + (i % 3) * (w + 40), y = 158 + Math.floor(i / 3) * 288;
      return h(F, { key: i }, h('div', { className: cx('ab-abs', edged.indexOf(q[0]) >= 0 && 'ab-spec-edge'), style: Object.assign(box(x, y, w, 118), { background: 'var(--' + q[0] + ')' }) }),
        h(At, { x: x, y: y + 160, s: 52, w: 700 }, q[1]), h(At, { x: x + w, y: y + 160, s: 52, a: 'r' }, COLORS[q[0]]), h(At, { x: x, y: y + 226, s: 52, c: 'text-small' }, q[2]));
    }), credit());
  }
  function iconSlide(key, number, note, names) {
    return h(Slide, { key: key, number: number, title: 'Icons and page number accent' }, Object.keys(ART.icons).map(function (n, i) {
      var x = 56 + 1808 / 12 + (i % 6) * 1808 / 6, y = 290 + Math.floor(i / 6) * 400, s = 388.8;
      return h(F, { key: n }, h('div', { className: 'ab-abs', style: box(n2(x - s / 2), n2(y - s / 2), s) }, h(Icon, { name: n, size: s })), h(At, { x: n1(x), y: y + 182, s: 52, a: 'c' }, names && names[n] || n));
    }), h(At, { x: 56, y: 970, s: 52 }, note));
  }
  /* rows: [sample, size, weight, color, family, font, lang] */
  function typePage(number, rows, notes) {
    var H = rows.map(function (r) { return r[1] >= 32 ? 74 : r[1] >= 26 ? 66 : r[1] >= 18 ? 56 : 50; }), k = Math.min(1.35, 808 / H.reduce(function (a, b) { return a + b; }, 0));
    return h(DocPage, { key: 'spec', number: number || 6 }, h('h1', { className: 'ab-spec-title' }, 'Type sizes for A4 documents'), h('p', { className: 'ab-spec-intro' }, 'The same sizes apply in Word and on an A4 page in Canva.'),
      h('table', { className: 'ab-table ab-spec-table' }, h('colgroup', null, h('col', { style: { width: '55%' } }), h('col', { style: { width: '31%' } }), h('col', null)),
        h('thead', null, h('tr', null, h('th', null, 'Sample'), h('th', null, 'Font'), h('th', { className: 'ab-right' }, 'Size'))),
        h('tbody', null, rows.map(function (r, i) {
          return h('tr', { key: i }, h('td', { style: { height: px(n2(H[i] * k)) } }, h('span', { lang: r[6], style: { fontSize: px(r[1]), fontWeight: r[2], color: 'var(--' + r[3] + ')', fontFamily: r[4] ? 'var(--font-' + r[4] + ')' : undefined, lineHeight: 1 } }, r[0])), h('td', null, r[5]), h('td', { className: 'ab-right' }, n2(Math.round(r[1] * 1.5) / 2) + '\u00a0pt'));
        }))),
      h('div', { className: 'ab-spec-foot' }, notes.map(function (s, i) { return h('p', { key: i }, s); })));
  }

  /* ── sample words and data, made up ── */
  function i(s) { return h('i', null, s); }
  function b(s) { return h('b', null, s); }
  function join() { return h.apply(null, [F, null].concat(Array.prototype.slice.call(arguments))); }
  var nb = '\u00a0', en = '\u2013', mi = '\u2212';
  var CITE = join('Author, A., & Author, B. (2025). ', i('Journal Title, 12'), '(3), 101\u2013115.'), NOTREAL = 'Sample data, not real research.';
  var SRC = join(NOTREAL, ' ', CITE), SRCZH = join('示範資料，不是真實研究。', CITE);
  var MONTHS = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
  function P(t) { return h('p', null, t); }
  var AUTHORS = join('First Author', h('sup', null, '1'), ', Second Author', h('sup', null, '1,2'), ' and Third Author', h('sup', null, '2,'), '*');
  var AFFIL = join(h('sup', null, '1'), ' Department or institute, University \u00a0 ', h('sup', null, '2'), ' Department or institute, University');

  /* ================= acad-bioinfo ================= */
  var NAME = ['series-1', 'series-2-text', 'series-3-text'];
  function PageNumber(p) {
    return h('p', { className: 'ab-number' }, h('svg', { viewBox: '0 0 56 56', 'aria-hidden': 'true' }, B(29, 1, 26, 26, 'cell-2'), B(1, 29, 26, 26, 'cell-2'), B(29, 29, 26, 26, 'cell-3')), h('span', { style: String(p.children).length > 2 ? { width: px(112) } : undefined }, p.children));
  }

  /* ── global alignment, so that a matrix always shows true scores ── */
  function align(a, c, s) {
    s = s || {}; var ma = s.match == null ? 1 : s.match, mm = s.mismatch == null ? -1 : s.mismatch, ga = s.gap == null ? -1 : s.gap, n = a.length, m = c.length, M = [], r, q, path = [[n, m]], x = '', y = '';
    for (r = 0; r <= n; r++) { M.push([]); for (q = 0; q <= m; q++) M[r].push(!r ? q * ga : !q ? r * ga : Math.max(M[r - 1][q - 1] + (a[r - 1] === c[q - 1] ? ma : mm), M[r - 1][q] + ga, M[r][q - 1] + ga)); }
    r = n; q = m;
    while (r || q) {
      if (r && q && M[r][q] === M[r - 1][q - 1] + (a[r - 1] === c[q - 1] ? ma : mm)) { x = a[--r] + x; y = c[--q] + y; }
      else if (r && M[r][q] === M[r - 1][q] + ga) { x = a[--r] + x; y = en + y; }
      else { x = en + x; y = c[--q] + y; }
      path.push([r, q]);
    }
    var hit = 0, gaps = 0; for (r = 0; r < x.length; r++) { if (x[r] === en || y[r] === en) gaps++; else if (x[r] === y[r]) hit++; }
    return { matrix: M, path: path, rows: [x, y], score: M[n][m], matches: hit, gaps: gaps };
  }

  /* ── charts ── */
  /* x: the values along the axis; series: [{ name, values, style, dy }…]; markAt: where to put markers */
  function LineChart(p) {
    var z = p.doc ? D : S, W = p.width || (p.doc ? 658 : 1200), H = p.height || (p.doc ? 336 : 764), G = (p.series || []).slice(0, 3), x = p.x || [], l = p.left == null ? (p.doc ? 50 : 152) : p.left, r = p.right == null ? (p.doc ? 92 : 260) : p.right, t = p.top == null ? (p.yLabel ? (p.doc ? 44 : 92) : 28) : p.top, bt = p.xLabel ? (p.doc ? 56 : 142) : (p.doc ? 28 : 70), by = H - bt, k = [];
    var x0 = x[0], x1 = x[x.length - 1], ys = p.yTicks || [], y0 = ys[0] || 0, y1 = ys[ys.length - 1], xs = p.xTicks || x, at = p.markAt || x;
    var X = function (v) { return l + (v - x0) / (x1 - x0) * (W - l - r); }, Y = function (v) { return by - (v - y0) / (y1 - y0) * (by - t); }, tx = function (a, c, s, o) { k.push(T(a, c, s, Object.assign({ size: z.fs }, o))); };
    if (p.yLabel) tx(0, t - (p.doc ? 24 : 66), p.yLabel, { key: 'yl', quiet: 1 });
    ys.forEach(function (v) { k.push(L('M' + l + ' ' + n1(Y(v)) + 'H' + (W - r), v === y0 ? 'text-small' : 'grid', z.line, { key: 'g' + v })); tx(l - (p.doc ? 9 : 20), Y(v), comma(v), { key: 'y' + v, quiet: 1, a: 'end' }); });
    xs.forEach(function (v) { tx(X(v), by + (p.doc ? 17 : 44), comma(v), { key: 'x' + v, quiet: 1, a: 'middle' }); });
    if (p.xLabel) tx((l + W - r) / 2, by + (p.doc ? 40 : 116), p.xLabel, { key: 'xl', quiet: 1, a: 'middle' });
    G.forEach(function (s, n) {
      var j = s.style ? s.style - 1 : n;
      k.push(L('M' + s.values.map(function (v, m) { return n1(X(x[m])) + ' ' + n1(Y(v)); }).join('L'), 'series-' + (j + 1), z.plot, { key: 'l' + j, strokeLinejoin: 'round' }));
      s.values.forEach(function (v, m) { if (at.indexOf(x[m]) >= 0) k.push(mark(j, X(x[m]), Y(v), z.r, 'm' + j + '-' + m, p.doc ? 1.2 : 3)); });
    });
    var ends = G.map(function (s) { return Y(s.values[s.values.length - 1]); }), free = G.some(function (s) { return s.dy != null; }) ? ends.map(function (v, j) { return v + (G[j].dy || 0); }) : apart(ends, z.fs * 1.15);
    G.forEach(function (s, j) { if (s.name) tx(W - r + (p.doc ? 13 : 28), free[j], s.name, { key: 'n' + j, bold: !p.doc, semi: p.doc, color: NAME[s.style ? s.style - 1 : j] }); });
    return chart(p, W, H, k);
  }
  /* bins: [[value, count]…]; cut: { at, title, text } draws a line; point: { at, title, text } marks one value */
  function Histogram(p) {
    var W = p.width || 1808, H = p.height || 764, Q = p.bins || [], l = 140, t = 124, by = H - 144, x0 = p.xMin, x1 = p.xMax, ys = p.yTicks || [], ym = ys[ys.length - 1], k = [], w = (W - l) / (x1 - x0);
    var X = function (v) { return l + (v - x0) * w; }, Y = function (v) { return by - v / ym * (by - t); };
    if (p.yLabel) k.push(T(0, t - 62, p.yLabel, { key: 'yl', quiet: 1 }));
    ys.forEach(function (v) { k.push(L('M' + l + ' ' + n1(Y(v)) + 'H' + W, v ? 'grid' : 'text-small', 3, { key: 'g' + v }), T(l - 20, Y(v), comma(v), { key: 'y' + v, quiet: 1, a: 'end' })); });
    Q.forEach(function (q) { k.push(B(X(q[0]) - w / 2 + 1.5, Y(q[1]), w - 3, by - Y(q[1]), p.cut && q[0] > p.cut.at ? 'cell-3' : 'series-2', { key: 'b' + q[0] })); });
    (p.xTicks || []).forEach(function (v) { k.push(T(X(v), by + 44, String(v), { key: 'x' + v, quiet: 1, a: 'middle' })); });
    if (p.cut) { var c = X(p.cut.at + 0.5); k.push(L('M' + n1(c) + ' ' + by + 'V' + n1(by - 0.8625 * (by - t)), 'title', 5, { key: 'c', strokeLinecap: 'round' }), T(c + 24, by - 0.83125 * (by - t), p.cut.title, { key: 'ct', size: 60, bold: 1, color: 'title' }), T(c + 24, by - 0.83125 * (by - t) + 74, p.cut.text, { key: 'cx', size: 60 })); }
    if (p.point) { var a = X(p.point.at); k.push(mark(2, a, by - 24, 26, 'p', 3), T(a + 40, by - 168, p.point.title, { key: 'pt', size: 60, bold: 1, a: 'end', color: 'series-3-text' }), T(a + 40, by - 96, p.point.text, { key: 'px', size: 60, a: 'end' })); }
    if (p.xLabel) k.push(T((l + W) / 2, by + 116, p.xLabel, { key: 'xl', quiet: 1, a: 'middle' }));
    return chart(p, W, H, k);
  }
  function BarChart(p) {
    var I = p.items || [], W = p.width || 868, l = 256, max = p.max || Math.max.apply(null, I.map(function (d) { return d.value; })), k = [], room = W - l - 172;
    I.forEach(function (d, j) { var y = 44 + j * 92, w = Math.max(4, room * d.value / max); k.push(T(l - 24, y, d.name, { key: 'n' + j, a: 'end' }), B(l, y - 32, w, 64, d.highlight ? 'series-3' : 'series-2', { key: 'b' + j }), T(l + w + 18, y, d.text || comma(d.value), { key: 'v' + j, semi: 1 })); });
    return chart(p, W, I.length * 92, k);
  }
  /* a shade between two cell colors: the darker one laid over the lighter one */
  var STEPS = [['cell-0'], ['cell-1'], ['cell-1', 'cell-2', 0.5], ['cell-2'], ['cell-2', 'cell-3', 0.333], ['cell-2', 'cell-3', 0.667], ['cell-3']];
  function shade(x, y, w, hgt, s, key) { var q = STEPS[s], o = [B(x, y, w, hgt, q[0], { key: key })]; if (q[1]) o.push(B(x, y, w, hgt, q[1], { key: key + 'o', fillOpacity: q[2] })); return o; }
  /* the matrix of a global alignment, scored here from a and b, with its best path */
  function MatrixChart(p) {
    var a = p.a || '', c = p.b || '', R_ = align(a, c, p.scores), M = R_.matrix, all = [].concat.apply([], M), lo = Math.min.apply(null, all), hi = Math.max.apply(null, all), W = p.width || 960, H = p.height || 848, w = W / (c.length + 2), t = H / (a.length + 2), k = [], on = {}, fs = Math.min(60, t * 0.57, (w - 12) / (0.58 * Math.max(String(lo).length, String(hi).length))), at = function (x, y, s, o) { k.push(T(x, y, s, Object.assign({ size: fs, a: 'middle' }, o))); };
    R_.path.forEach(function (q) { on[q[0] + '-' + q[1]] = 1; });
    M.forEach(function (row, r) { row.forEach(function (v, q) { var x = (q + 1) * w, y = (r + 1) * t, id = r + '-' + q; k = k.concat(on[id] ? [B(x + 2, y + 2, w - 4, t - 4, 'active', { key: id })] : shade(x + 2, y + 2, w - 4, t - 4, Math.round((v - lo) / (hi - lo || 1) * 6), id)); at(x + w / 2, y + t / 2, String(v).replace('-', mi), { key: 't' + id, bold: on[id] }); }); });
    c.split('').forEach(function (s, q) { at((q + 2.5) * w, t / 2, s, { key: 'c' + q, bold: 1, color: 'title' }); });
    a.split('').forEach(function (s, r) { at(w / 2, (r + 2.5) * t, s, { key: 'r' + r, bold: 1, color: 'title' }); });
    return chart(p, W, H, k);
  }
  /* two aligned sequences in cells: rows as text, with an en dash for a gap, or a and b to align them here */
  function AlignmentRows(p) {
    var Q = p.rows || align(p.a || '', p.b || '', p.scores).rows, W = p.width || 774, t = p.cell || 116, n = Q[0].length, w = W / n, k = [], step = t + 4;
    Q.forEach(function (s, r) { s.split('').forEach(function (ch, j) { var o = Q[1 - r][j]; k.push(B(j * w + 2, r * step, w - 4, t, ch === en ? 'callout' : ch === o ? 'cell-2' : 'panel', { key: r + '-' + j }), T((j + 0.5) * w, r * step + t / 2, ch, { key: 't' + r + '-' + j, size: p.size || 68, bold: 1, a: 'middle' })); }); });
    return chart(p, W, 2 * step - 4, k);
  }
  /* the lower half of a table of similarities, as shades: values[row] holds the row up to its own column */
  function HeatMap(p) {
    var N = p.names || [], V = p.values || [], W = p.width || 868, l = 178, w = Math.min(164, (W - l) / Math.max(1, N.length)), cut = p.breaks || [], C = ['cell-0', 'cell-1', 'cell-2', 'cell-3'], k = [];
    N.forEach(function (s, r) {
      var y = 32 + r * 68; k.push(T(l - 24, y, s, { key: 'n' + r, a: 'end' }));
      V[r].forEach(function (v, j) { var on = j === r; k.push(B(l + j * w + 2, y - 32, w - 4, 64, on ? 'active' : C[cut.filter(function (q) { return v >= q; }).length], { key: r + '-' + j }), T(l + (j + 0.5) * w, y, String(v), { key: 't' + r + '-' + j, a: 'middle', semi: on })); });
    });
    return chart(p, W, N.length * 68 - 4, k);
  }

  /* ── slides ── */
  function CoverSlide(p) {
    var Q = lines(p.title), n = Q.length, wide = Q.reduce(function (m, s) { return Math.max(m, widthOf(s)); }, 0), size = n <= 2 && wide * 144 < 1780 ? 2 : n === 3 && wide * 164 < 1700 ? 3 : 4;
    return h('section', { className: 'ab-slide', lang: p.lang || 'en' }, p.art !== false && h(Svg, { html: ART.cover }),
      h('div', { className: 'ab-abs ab-cover ab-cover-' + size }, h('h1', null, each(p.title)), p.subtitle && h('p', null, p.subtitle)),
      h('div', { className: 'ab-abs ab-names' }, h('span', null, p.presenter), h('span', null, p.affiliation), h('span', null, p.date)), p.note && h('p', { className: 'ab-source' }, p.note));
  }
  function SectionSlide(p) {
    return h(Slide, { number: p.page, source: p.source, lang: p.lang }, h('div', { className: 'ab-abs ab-section' }, p.number != null && h('p', { className: 'ab-section-n' }, p.number), h('h2', null, p.title), p.subtitle && h('p', null, p.subtitle)));
  }
  function OutlineSlide(p) {
    var I = p.items || [], H = Math.min(214, Math.floor(856 / Math.max(1, I.length)));
    return h(Slide, { title: p.title || 'Outline', number: p.number, source: p.source, lang: p.lang }, h('ol', { className: 'ab-abs ab-outline' }, I.map(function (q, j) {
      var on = j + 1 === p.current;
      return h('li', { key: j, className: on ? 'ab-on' : undefined, 'aria-current': on ? 'step' : undefined, style: { height: px(H - 4), marginBottom: px(4) } }, h('span', { className: 'ab-outline-n' }, h('span', null, j + 1)), h('span', { className: 'ab-outline-r' }, h('span', { className: 'ab-outline-t' }, q.title), h('span', { className: 'ab-outline-d' }, q.note)));
    })));
  }
  function ChartSlide(p) {
    return aside(p, h(F, null, p.callout && h(Callout, { title: p.callout.title, className: 'ab-small' }, each(p.callout.text)), p.items && h(BulletList, { items: p.items, className: 'ab-small' }), p.aside));
  }
  function MatrixSlide(p) {
    var R_ = align(p.a || '', p.b || '', p.scores), s = Object.assign({ match: 1, mismatch: -1, gap: -1 }, p.scores), sg = function (v) { return (v > 0 ? '+' : v < 0 ? mi : '') + Math.abs(v); };
    return h(Slide, { title: p.title, number: p.number, source: p.source, lang: p.lang }, h('div', { className: 'ab-abs', style: box(56, 152, 960) }, h(MatrixChart, { a: p.a, b: p.b, scores: p.scores, label: p.label || 'Scoring matrix of ' + p.a + ' against ' + p.b + ', with the best path marked. The score is ' + R_.score + '.' })),
      h('div', { className: 'ab-abs ab-result', style: box(1090, 162, 774) }, h('h3', null, p.resultTitle || 'Best alignment'), h(AlignmentRows, { rows: R_.rows, label: R_.rows.join(' against ') }), h('p', null, p.result || 'Score ' + String(R_.score).replace('-', mi) + ': ' + R_.matches + (R_.matches === 1 ? ' match, ' : ' matches, ') + R_.gaps + (R_.gaps === 1 ? ' gap' : ' gaps')),
        h('h3', { className: 'ab-result-2' }, p.scoresTitle || 'Scores'), h('dl', null, [['Match', s.match], ['Mismatch', s.mismatch], ['Gap', s.gap]].map(function (q, j) { return h('div', { key: j }, h('dt', null, (p.scoreLabels || [])[j] || q[0]), h('dd', null, sg(q[1]))); }))));
  }
  function PanelsSlide(p) {
    return h(Slide, { title: p.title, number: p.number, source: p.source, lang: p.lang }, (p.panels || []).slice(0, 4).map(function (q, j) {
      return h('figure', { key: j, className: 'ab-abs ab-panel', style: box(j % 2 ? 996 : 56, j > 1 ? 570 : 148, 868) }, h('figcaption', null, h('b', null, 'ABCD'[j]), h('span', null, q.title)), q.content, q.note && h('p', null, q.note));
    }), p.caption && h('p', { className: 'ab-abs ab-caption', style: box(56, 936.7, 1808) }, keep(p.caption)));
  }
  function CompareSlide(p) {
    return h(Slide, { title: p.title, number: p.number, source: p.source, lang: p.lang }, [p.left, p.right].map(function (q, j) {
      return q && h('div', { key: j, className: cx('ab-abs ab-compare', j && 'ab-on'), style: box(j ? 968 : 56, 156, 896) }, h('h3', null, q.title), h('div', null, h(BulletList, { items: (q.items || []).slice(0, 4) })));
    }));
  }
  function WorkflowSlide(p) {
    var Q = (p.steps || []).slice(0, 5), w = 1808 / Math.max(1, Q.length);
    return h(Slide, { title: p.title, number: p.number, source: p.source, lang: p.lang }, Q.map(function (q, j) {
      return h('div', { key: j, className: cx('ab-abs ab-step', p.current === j + 1 && 'ab-on'), style: box(n1(56 + j * w + 2), 156, n1(w - 4)) }, h('p', { className: 'ab-step-n' }, j + 1, j < Q.length - 1 && h('svg', { viewBox: '0 0 88 40', 'aria-hidden': 'true' }, h('path', { d: 'M4 20H56', className: 'ab-s-title', strokeWidth: 8, strokeLinecap: 'round' }), h('path', { d: 'M86 20L58 3.4V36.6Z', className: 'ab-f-title' }))), h('div', null, h('h3', null, q.title), h('p', null, q.text)));
    }));
  }
  function ScheduleSlide(p) {
    var C = p.columns || [], Q = (p.rows || []).slice(0, 5), x0 = 470, w = 1394 / Math.max(1, C.length), y = function (m) { return 230 + m * 136; };
    return h(Slide, { title: p.title, number: p.number, source: p.source, lang: p.lang },
      h('svg', { className: 'ab-art', viewBox: '0 0 1920 1080', 'aria-hidden': 'true' }, Q.map(function (q, m) { return h('g', { key: m }, C.map(function (c, j) { return B(x0 + j * w + 2, y(m), w - 4, 128, 'panel', { key: j }); }), B(x0 + q.start * w + 2, y(m), (q.end - q.start) * w - 4, 128, q.now ? 'active' : 'cell-3')); })),
      C.map(function (c, m) { return h(At, { key: 'c' + m, x: n1(x0 + (m + 0.5) * w), y: 186, s: 52, c: 'text-small', a: 'c' }, c); }),
      Q.map(function (q, m) { return h(F, { key: m }, h(At, { x: 56, y: y(m) + 64, s: 60, w: q.now ? 700 : 400 }, q.label), q.now && h(At, { x: n1(x0 + (q.start + q.end) / 2 * w), y: y(m) + 64, s: 60, w: 700, a: 'c' }, typeof q.now === 'string' ? q.now : 'Now')); }),
      p.note && h(At, { x: 56, y: y(Q.length) + 50, s: 60 }, p.note));
  }

  /* ── sample deck and paper ── */
  var RNG = range(0, 1000, 20), AT = [200, 400, 600, 800, 1000];
  /* cells filled, in thousands, for two sequences of n bases: the whole matrix, or a band of k cells to each side of the diagonal */
  function cells(n, k) { if (k == null) return n * n / 1000; var s = 0; for (var q = 1; q <= n; q++) s += Math.min(n, q + k) - Math.max(1, q - k) + 1; return s / 1000; }
  function bands(o, names) { var N = names || ['Full', 'Band 100', 'Band 50'], K = [null, 100, 50]; return h(LineChart, Object.assign({ x: RNG, markAt: AT, xTicks: range(0, 1000, 200), yTicks: range(0, 1000, 200), series: K.map(function (k, j) { return { name: N[j], values: RNG.map(function (n) { return n ? cells(n, k) : 0; }), dy: o && o.doc ? [0, -7, 9][j] : [0, -12, 18][j] }; }), yLabel: 'Cells filled (thousands)', xLabel: 'Sequence length (bases)', label: 'Cells filled for two sequences of equal length, from 0 to 1,000 bases. The full matrix reaches 1 million, a band of 100 reaches 191 thousand, a band of 50 reaches 98 thousand.' }, o)); }
  function ON(s) { return join(i('O'), '(', i(s), ')'); }
  var COLS = [{ key: 'a', label: 'Method', width: '23.3%' }, { key: 'b', label: 'Aligns', width: '41.7%' }, { key: 'c', label: 'Time', align: 'right', width: '14.4%' }, { key: 'd', label: 'Memory', align: 'right', width: '20.6%' }];
  var ROWS = [{ a: 'Global', b: 'Whole sequences', c: ON('mn'), d: ON('mn') }, { a: 'Local', b: 'Best matching region', c: ON('mn'), d: ON('mn') }, { a: 'Linear space', b: 'Whole sequences', c: ON('mn'), d: join(i('O'), '(', i('m'), ' + ', i('n'), ')') }, { a: 'Banded', b: 'Whole, near the diagonal', c: ON('kn'), d: ON('kn') }];
  function sampleDeck() {
    var k = 0, S_ = function (C, p) { k++; return h(C, Object.assign({ key: k }, p)); }, main = { title: 'A band fills far fewer cells', callout: { title: '10% of the cells', text: 'A band of 50 fills 98,000 of the 1' + nb + 'million cells.' }, items: ['A wider band is safer but slower.', 'A path outside the band is missed.'], source: SRC };
    return [
      S_(CoverSlide, { title: ['Aligning sequences with', 'dynamic programming'], subtitle: 'Scoring, traceback and gap penalties', presenter: 'Presenter name', affiliation: 'Department or institute', date: 'December 2026', note: NOTREAL }),
      S_(OutlineSlide, { number: 2, current: 2, items: [{ title: 'Scoring', note: 'Matches, mismatches and gaps' }, { title: 'Filling the matrix', note: 'Three neighbors for every cell' }, { title: 'Traceback', note: 'From the last cell to the first' }, { title: 'Faster variants', note: 'Bands and linear space' }], source: NOTREAL }),
      S_(SectionSlide, { page: 3, number: 2, title: 'Filling the matrix', subtitle: 'Every cell takes the best of three neighbors', source: NOTREAL }),
      S_(MatrixSlide, { number: 4, title: 'Traceback recovers the best alignment', a: 'GATTCA', b: 'GTTACA', source: join('Global alignment, scores computed for this sample. Author, A. (2025). ', i('Journal Title, 12'), '(3), 101\u2013115.') }),
      S_(ChartSlide, Object.assign({ number: 5, chart: bands(), caption: join(b('Fig. 1.'), ' Cells filled for two sequences of equal length') }, main)),
      S_(ChartSlide, Object.assign({ number: 6, side: 'right', chart: bands({ right: 310 }), caption: join(b('Fig. 1.'), ' Cells filled for sequences of equal length') }, main)),
      S_(FigureSlide, { number: 7, title: ['Random pairs rarely score above 12, while', 'a related pair of the same length reaches 49'], caption: join(b('Fig. 2.'), ' 5,000 random pairs of 100 bases, and one pair with ' + SAMPLE.sub + ' differences'), source: 'Simulated sequences. Match +1, mismatch \u22121, gap \u22122.',
        children: h(Histogram, { bins: SAMPLE.hist, xMin: 3, xMax: 52, xTicks: [5, 10, 20, 30, 40, 50], yTicks: [0, 400, 800, 1200, 1600], yLabel: 'Pairs', xLabel: 'Best local score', cut: { at: 12, title: '99% of random pairs', text: 'score 12 or less' }, point: { at: SAMPLE.rel, title: 'Related pair', text: 'scores ' + SAMPLE.rel }, label: 'Best local scores of 5,000 random pairs lie between 5 and 19, 99% of them at 12 or less. One related pair scores 49.' }) }),
      S_(PanelsSlide, { number: 8, title: 'Four views of pairwise alignment', caption: join(b('Fig. 3.'), ' Cost, gaps, identity and one alignment'), source: join('Panel C: simulated sequences. ', CITE), panels: [
        { title: 'Cells at 1,000 bases (thousands)', content: h(BarChart, { items: [{ name: 'Full', value: 1000 }, { name: 'Band 100', value: Math.round(cells(1000, 100)) }, { name: 'Band 50', value: Math.round(cells(1000, 50)), highlight: true }], label: 'Full matrix 1,000 thousand cells, band 100 191 thousand, band 50 98 thousand' }) },
        { title: 'Cost of a gap, by its length', content: h(LineChart, { x: [1, 10], xTicks: [1, 5, 10], yTicks: [0, 10, 20], width: 868, height: 322, left: 84, right: 188, series: [{ name: 'Linear', values: [2, 20], style: 2 }, { name: 'Affine', values: [5, 14], style: 3 }], label: 'A linear cost grows from 2 to 20, an affine cost from 5 to 14' }) },
        { title: 'Identity of four sequences (%)', content: h(HeatMap, { names: ['Seq 1', 'Seq 2', 'Seq 3', 'Seq 4'], values: SAMPLE.ident, breaks: [71, 80, 88], label: 'Identity between four sequences, from 70 to 90 percent' }) },
        { title: 'Best global alignment', content: h(AlignmentRows, { a: 'GATTCA', b: 'GTTACA', width: 868, cell: 100, size: 60, label: 'GATT, gap, CA against G, gap, TTACA' }), note: '5 matches and 2 gaps, score 3' }] }),
      S_(TableSlide, { number: 9, title: 'Only a band cuts the running time', caption: join(b('Table 1.'), ' Pairwise alignment by dynamic programming'), columns: COLS, rows: ROWS, highlight: 4, note: join(i('m'), ' and ', i('n'), ' are the sequence lengths, ', i('k'), ' is the band width.'), source: SRC }),
      S_(TextSlide, { number: 10, title: 'What dynamic programming guarantees', items: ['The score is the best possible one for the chosen values of match, mismatch and gap.', 'Each cell needs only three neighbors: above, left and diagonal.', 'A tie in the traceback gives several equally good alignments.', 'The guarantee covers the score, not the biology behind it.'], callout: { title: 'Next step', text: 'Use a band when the two sequences are known to be similar, and widen it until the score stops changing.' }, source: SRC }),
      S_(CompareSlide, { number: 11, title: 'Global and local alignment', left: { title: 'Global alignment', items: ['Aligns both sequences from end to end', 'Edges hold the gap costs', 'Traces from the last cell', 'Suits similar lengths'] }, right: { title: 'Local alignment', items: ['Aligns only the best matching region', 'Edges are all zero', 'Traces from the top score', 'Suits one shared part'] }, source: SRC }),
      S_(WorkflowSlide, { number: 12, title: 'From two sequences to one alignment', current: 4, steps: [{ title: 'Score', text: 'Set values for match, mismatch and gap.' }, { title: 'Set up', text: 'Fill the first row and the first column.' }, { title: 'Fill', text: 'Take the best of three neighbors each time.' }, { title: 'Trace', text: 'Walk back from the last cell to the first.' }, { title: 'Report', text: 'Write both sequences in two rows.' }], source: NOTREAL }),
      S_(ScheduleSlide, { number: 13, title: 'Project schedule, 2027', columns: MONTHS, rows: [{ label: 'Collect data', start: 0, end: 3 }, { label: 'Implement', start: 2, end: 6 }, { label: 'Benchmark', start: 5, end: 8, now: true }, { label: 'Validate', start: 7, end: 10 }, { label: 'Write up', start: 9, end: 12 }], note: 'Validation starts while the benchmark is still running.', source: 'Sample schedule, not a real project.' }),
      S_(MessageSlide, { number: 14, message: ['The best alignment of', 'two sequences is one', 'path through a matrix'], subtitle: 'The time to find that path grows with the product of the two lengths.', source: NOTREAL }),
      S_(ChartSlide, { number: 15, lang: 'zh-Hant', title: '帶狀比對少填九成的格子', chart: bands({ yLabel: '填入的格數（千格）', xLabel: '序列長度（鹼基）', label: '兩條等長序列需要填入的格數，長度 0 到 1,000' }, ['完整', '帶寬 100', '帶寬 50']), caption: join(b('圖 1.'), ' 兩條等長序列需要填入的格數'), callout: { title: '只填 10% 的格子', text: ['長度 1,000 時，完整', '矩陣要填 100 萬格，', '帶寬 50 填 9.8 萬。'] }, items: [join('帶子越寬越可靠，', h('br'), '但也越慢。'), join('路徑超出帶子時，', h('br'), '就找不到最佳比對。')], source: SRCZH }),
      S_(ReferencesSlide, { number: 16, items: REFS, source: 'Sample references, not real publications.' }),
      S_(ClosingSlide, { number: 17, contact: 'name@example.org' })
    ];
  }
  var REFS = [
    join('Author, A., & Author, B. (2023). Title of a sample article on sequence alignment. ', i('Journal Title, 10'), '(2), 45\u201358.'),
    join('Author, C., Author, D., & Author, E. (2024). Title of a sample article on scoring schemes and gap costs. ', i('Journal Title, 11'), '(4), 201\u2013219.'),
    join('Author, A., & Author, B. (2025). Title of a sample article on banded alignment of long sequences. ', i('Journal Title, 12'), '(3), 101\u2013115.'),
    join('Author, F. (2026). ', i('Title of a sample book on algorithms'), ' (2nd ed.). Publisher.'),
    join('Author, G., & Author, H. (2026). Title of a sample article on linear space. ', i('Journal Title, 13'), '(1), 12\u201327.')];
  function samplePaper() {
    return [
      h(DocPage, { key: 1, number: 1, note: 'Sample text and data, not real research.' },
        h(DocTitle, { title: ['Aligning sequences with dynamic', 'programming and narrow bands'], authors: AUTHORS, affiliations: AFFIL, contact: '* Corresponding author: name@example.org' }),
        h(Abstract, { keywords: 'alignment, scoring matrix, traceback, band' }, 'Dynamic programming finds the best alignment of two sequences by filling a matrix, so its cost grows with the product of their lengths. This sample abstract compares a full matrix with two bands. For two sequences of 1,000 bases, a band of 50 cells to each side of the diagonal fills 98 thousand cells instead of 1 million.'),
        h(DocHeading, { number: '1' }, 'Introduction'),
        P('An alignment writes two sequences in two rows and adds gaps where one of them has no partner. The number of possible alignments grows too fast to list them all. A matrix solves this, because every cell depends on only three neighbors (Author & Author, 2023).'),
        P('A full matrix is wasteful when the sequences are similar, because the best path then stays close to the diagonal. A band leaves out the cells far from it. The price is a risk: a path that leaves the band is never found, and nothing in the score shows it.'),
        h(DocHeading, { number: '2' }, 'Methods'), h(DocHeading, { number: '2.1', level: 2 }, 'Scoring'),
        P('Matches scored +1, mismatches \u22121 and gaps \u22121 for each base. The first row and column were filled with gap costs, and the traceback started in the last cell. Where two moves gave the same score, the diagonal one was kept.'),
        h(DocHeading, { number: '2.2', level: 2 }, 'Bands'),
        P('Bands of 50 and 100 cells to each side of the diagonal were compared with the full matrix for two sequences of equal length, from 200 to 1,000 bases. The count of filled cells was exact, not an estimate, and left out the first row and column.'),
        h(DocHeading, { number: '2.3', level: 2 }, 'Random pairs'),
        P('Local scores were computed for 5,000 random pairs of 100 bases, with a match of +1, a mismatch of \u22121 and a gap of \u22122.')),
      h(DocPage, { key: 2, number: 5, top: 40, note: join('Author, A., & Author, B. (2025). Title of a sample article on bands. ', i('Journal Title, 12'), '(3), 101\u2013115.') },
        h(DocHeading, { number: '3' }, 'Results'), h(DocHeading, { number: '3.1', level: 2 }, 'Cells filled'),
        P('A band of 50 filled 98 thousand cells at 1,000 bases, about 10% of the full matrix (Fig. 1). A band of 100 filled 191 thousand.'),
        h(DocFigure, { caption: join(b('Fig. 1.'), ' Cells filled for two sequences of equal length.') }, bands({ doc: true })),
        h(DocHeading, { number: '3.2', level: 2 }, 'Methods compared'), P('Only the band lowers the running time (Table 1). The linear space method saves memory but still visits every cell (Author & Author, 2025).'),
        h(DocFigure, { above: true, caption: join(b('Table 1.'), ' Pairwise alignment by dynamic programming.'), note: join(i('m'), ' and ', i('n'), ' are the sequence lengths, ', i('k'), ' is the band width.') }, h(DataTable, { columns: COLS, rows: ROWS })),
        h(DocHeading, { number: '4' }, 'Discussion'), P('A narrow band is worth using when two sequences are known to be similar. When they are not, double it until the score stops changing.'))
    ];
  }
  var ZH = 'zh-Hant';
  function specDeck(first) {
    var n = first || 1, d = 'DM Sans Bold', r = 'DM Sans Regular', z = 'Noto Sans TC ';
    return [
      iconSlide('icons', n, 'The page number sits in the last cells of a matrix.', { 'k-mers': join(i('k'), '-mers') }),
      typeSlide('type1', n + 1, 'Type on covers and sections', [
        [176, [[56, 'Cover title', 144, 700, 'title']], [[d, 144]]], [158, [[56, 'Long title', 128, 700, 'title']], [[d, 128]]], [110, [[56, 'Subtitle', 72, 400]], [[r, 72]]], [96, [[56, 'Names, date', 48, 400]], [[r, 48]]],
        [230, [[56, '2', 176, 700, 'title'], [206, 'Section', 200, 700, 'title']], [['Number, Bold', 176], ['Section, Bold', 200]]]], 1010, 1620),
      typeSlide('type2', n + 2, 'Type on slides', [
        [100, [[56, 'Slide title', 84, 700, 'title']], [[d, 84]]], [86, [[56, 'Title on two lines', 68, 700, 'title']], [[d, 68]]], [80, [[56, 'Body text, tables', 60, 400]], [[r, 60]]], [80, [[56, 'Callout title, table head', 60, 700, 'title']], [[d, 60]]], [78, [[56, join(b('Fig. 1.'), ' Captions, chart text'), 52, 400]], [[r, 52]]],
        [76, [[56, join('12', h('span', { style: { fontWeight: 400, color: 'var(--text)' } }, '\u2002Page number')), 48, 700, 'title']], [[d, 48]]], [76, [[56, join(h('span', { style: { fontSize: px(20), color: 'var(--source)' } }, 'Author, A. (2025).'), '\u2002Citation'), 52, 400, 'text-small']], [[r, 20]]], [106, [[56, '投影片標題', 80, 700, 'title', undefined, ZH]], [[z + 'Bold', 80]]], [84, [[56, '內文、圖說', 52, 400, 'text', undefined, ZH]], [[z + 'Regular', 52]]]], 1010, 1620),
      colorSlide('color1', n + 3, 'Colors for pages and text', [['ground', 'Ground', 'Every page'], ['panel', 'Panel', 'Boxes, plain cells'], ['callout', 'Callout', 'Boxes, page number'], ['title', 'Titles', 'Titles, box titles'], ['text', 'Body text', 'Text, captions'], ['text-small', 'Small text', 'Axis numbers'], ['head', 'Table head', 'Heads, number cells'], ['active', 'Active cell', 'Current item'], ['grid', 'Grid line', 'Charts, light lines']], ['ground', 'panel']),
      colorSlide('color2', n + 4, 'Colors for cells and charts', [['cell-1', 'Cell 1', 'Low values'], ['cell-2', 'Cell 2', 'Below the middle'], ['cell-3', 'Cell 3', 'Above the middle'], ['cell-4', 'Cell 4', 'High values'], ['active', 'Path cell', 'Best path'], ['series-3', 'Path line', 'Series 3, triangles'], ['series-1', 'Series 1', 'Circles'], ['series-2', 'Series 2', 'Squares'], ['series-3-text', 'Series 3 text', 'Series 2 text: ' + COLORS['series-2-text']]], ['cell-1'])
    ];
  }
  function specPage(number) {
    var d = 'DM Sans Bold', r = 'DM Sans Regular';
    return typePage(number, [['Paper title', 32, 700, 'title', '', d], ['1\u2002Section heading', 80 / 3, 700, 'title', '', d], ['Abstract title', 20, 700, 'title', '', d], ['2.1\u2002Subheading', 56 / 3, 700, 'text', '', d], ['Author names', 52 / 3, 600, 'text', '', 'DM Sans SemiBold'], ['Body text, abstract, captions', 16, 400, 'text', '', r], ['Keywords, table heads', 16, 700, 'text', '', d], ['Affiliations, references, notes', 14, 400, 'text-small', '', r], ['Page number', 16, 400, 'title', '', r], ['論文標題', 32, 700, 'title', '', 'Noto Sans TC Bold', ZH], ['內文、圖說', 16, 400, 'text', '', 'Noto Sans TC Regular', ZH]],
      ['Side margins are 18 mm on every A4 page.']);
  }
  function SpecSlides() { return h('div', { className: 'ab-deck' }, specDeck(18)); }
  function DeckTemplate() { return h('div', { className: 'ab-deck' }, sampleDeck(), specDeck(18)); }
  function PaperTemplate() { return h('div', { className: 'ab-deck ab-paper' }, samplePaper(), specPage(6)); }

  window.AcadBioinfo = { Slide: Slide, CoverSlide: CoverSlide, OutlineSlide: OutlineSlide, SectionSlide: SectionSlide, MatrixSlide: MatrixSlide, ChartSlide: ChartSlide, FigureSlide: FigureSlide, PanelsSlide: PanelsSlide, TableSlide: TableSlide, TextSlide: TextSlide, CompareSlide: CompareSlide, WorkflowSlide: WorkflowSlide, ScheduleSlide: ScheduleSlide, MessageSlide: MessageSlide, ReferencesSlide: ReferencesSlide, ClosingSlide: ClosingSlide,
    DocPage: DocPage, DocTitle: DocTitle, Abstract: Abstract, DocHeading: DocHeading, DocFigure: DocFigure,
    LineChart: LineChart, Histogram: Histogram, BarChart: BarChart, MatrixChart: MatrixChart, AlignmentRows: AlignmentRows, HeatMap: HeatMap, DataTable: DataTable, Callout: Callout, BulletList: BulletList, Icon: Icon,
    DeckTemplate: DeckTemplate, PaperTemplate: PaperTemplate, SpecSlides: SpecSlides, align: align, specDeck: specDeck, specPage: specPage, iconNames: Object.keys(ART.icons), sampleDeck: sampleDeck, samplePaper: samplePaper };
})();
