import {
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵtext
} from "./chunk-INBR2VCD.js";
import "./chunk-VUJOFXKG.js";

// src/app/features/admin/dashboard/pages/dashboard/dashboard.ts
var Dashboard = class _Dashboard {
  static \u0275fac = function Dashboard_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Dashboard)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Dashboard, selectors: [["app-dashboard"]], decls: 120, vars: 0, consts: [[1, "px-4", "sm:px-6", "pt-6", "pb-10", "max-[760px]:px-3", "max-[480px]:px-2.5"], [1, "flex", "flex-col", "sm:flex-row", "items-start", "sm:items-center", "justify-between", "gap-4", "mb-6"], [1, "text-[10px]", "font-bold", "tracking-[.08em]", "text-[#087457]", "mb-1"], [1, "text-[28px]", "font-extrabold", "text-[#143d35]", "leading-[1.15]", "tracking-[-.03em]", "mb-2"], [1, "text-[13px]", "text-[#687776]", "leading-[1.4]"], ["href", "#", 1, "inline-flex", "items-center", "gap-2", "rounded-lg", "bg-[#075340]", "text-white", "text-[12px]", "font-semibold", "px-4", "py-2.5", "shadow-[0_2px_6px_rgb(7_83_64/20%)]", "hover:bg-[#064d3e]", "transition-colors", "shrink-0"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round", 1, "w-4", "h-4"], ["d", "M4 20h16"], ["d", "M4 12h16"], ["d", "M4 4h16"], ["cx", "9", "cy", "9", "r", "2"], ["cx", "15", "cy", "9", "r", "2"], ["cx", "9", "cy", "15", "r", "2"], ["cx", "15", "cy", "15", "r", "2"], [1, "grid", "grid-cols-1", "xs:grid-cols-2", "lg:grid-cols-4", "gap-4", "mb-6"], [1, "rounded-2xl", "bg-white", "border", "border-[#e8efef]", "shadow-[0_2px_10px_rgb(25_51_62/3%)]", "p-5"], [1, "flex", "items-center", "justify-between", "mb-4"], [1, "text-[11px]", "font-bold", "tracking-[.06em]", "text-[#485756]"], [1, "w-8", "h-8", "rounded-full", "bg-[#e6f3ec]", "text-[#087457]", "flex", "items-center", "justify-center"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", 1, "w-4", "h-4"], ["d", "M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"], ["points", "3.27 6.96 12 12.01 20.73 6.96"], ["x1", "12", "y1", "22.08", "x2", "12", "y2", "12"], [1, "flex", "items-center", "gap-3", "mb-1"], [1, "w-8", "h-0.75", "rounded-full", "bg-[#075340]"], [1, "text-[13px]", "font-semibold", "text-[#173f36]"], [1, "text-[11px]", "text-[#788582]"], ["d", "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"], ["points", "9 22 9 12 15 12 15 22"], [1, "w-8", "h-[3px]", "rounded-full", "bg-[#075340]"], ["d", "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"], ["points", "9 12 11 14 15 10"], [1, "w-8", "h-[3px]", "rounded-full", "bg-[#087457]"], ["x", "2", "y", "3", "width", "20", "height", "14", "rx", "2", "ry", "2"], ["x1", "8", "y1", "21", "x2", "16", "y2", "21"], ["x1", "12", "y1", "17", "x2", "12", "y2", "21"], [1, "grid", "grid-cols-1", "lg:grid-cols-2", "gap-4", "mb-6"], [1, "rounded-2xl", "bg-white", "border", "border-[#e8efef]", "shadow-[0_2px_10px_rgb(25_51_62/3%)]", "p-6"], [1, "flex", "items-center", "justify-between", "mb-3"], [1, "text-[18px]", "font-extrabold", "text-[#143d35]", "tracking-[-.02em]"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "bg-[#e6f3ec]", "text-[#087457]", "text-[10px]", "font-bold", "px-2.5", "py-1"], [1, "text-[12px]", "text-[#788582]", "mb-5"], [1, "text-center", "py-10"], [1, "text-[13px]", "font-semibold", "text-[#b03030]", "mb-2"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "border-[#dde6ed]", "text-[#064d3e]", "text-[11px]", "font-semibold", "px-3", "py-1.5", "hover:bg-[#f4f7f9]", "transition-colors"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", 1, "w-5", "h-5", "text-[#087457]"], [1, "flex", "flex-col", "sm:flex-row", "items-start", "sm:items-center", "justify-between", "gap-3", "mb-3"], [1, "text-[12px]", "text-[#788582]"], ["href", "#", 1, "text-[13px]", "font-bold", "text-[#075340]", "underline", "underline-offset-2", "shrink-0"], [1, "text-center", "py-8", "border-t", "border-[#f0f2f4]"], [1, "text-[13px]", "font-mono", "text-[#b03030]", "mb-3"], [1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "border-[#dde6ed]", "text-[#064d3e]", "text-[11px]", "font-semibold", "px-4", "py-2", "hover:bg-[#f4f7f9]", "transition-colors"]], template: function Dashboard_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "div", 2);
      \u0275\u0275text(4, "OPERATIONS OVERVIEW");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(5, "h1", 3);
      \u0275\u0275text(6, "Dashboard Overview");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(7, "p", 4);
      \u0275\u0275text(8, "Monitor material catalog coverage, junkshop verification, and buying price records.");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(9, "a", 5);
      \u0275\u0275namespaceSVG();
      \u0275\u0275domElementStart(10, "svg", 6);
      \u0275\u0275domElement(11, "path", 7)(12, "path", 8)(13, "path", 9)(14, "circle", 10)(15, "circle", 11)(16, "circle", 12)(17, "circle", 13);
      \u0275\u0275domElementEnd();
      \u0275\u0275text(18, " Catalog ");
      \u0275\u0275domElementEnd()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275domElementStart(19, "div", 14)(20, "div", 15)(21, "div", 16)(22, "h3", 17);
      \u0275\u0275text(23, "ACTIVE MATERIALS");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(24, "span", 18);
      \u0275\u0275namespaceSVG();
      \u0275\u0275domElementStart(25, "svg", 19);
      \u0275\u0275domElement(26, "path", 20)(27, "polyline", 21)(28, "line", 22);
      \u0275\u0275domElementEnd()()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275domElementStart(29, "div", 23);
      \u0275\u0275domElement(30, "div", 24);
      \u0275\u0275domElementStart(31, "span", 25);
      \u0275\u0275text(32, "Grades");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(33, "p", 26);
      \u0275\u0275text(34, "Catalog data unavailable");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(35, "div", 15)(36, "div", 16)(37, "h3", 17);
      \u0275\u0275text(38, "ACTIVE JUNKSHOPS");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(39, "span", 18);
      \u0275\u0275namespaceSVG();
      \u0275\u0275domElementStart(40, "svg", 19);
      \u0275\u0275domElement(41, "path", 27)(42, "polyline", 28);
      \u0275\u0275domElementEnd()()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275domElementStart(43, "div", 23);
      \u0275\u0275domElement(44, "div", 29);
      \u0275\u0275domElementStart(45, "span", 25);
      \u0275\u0275text(46, "Hubs");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(47, "p", 26);
      \u0275\u0275text(48, "Junkshop data unavailable");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(49, "div", 15)(50, "div", 16)(51, "h3", 17);
      \u0275\u0275text(52, "VERIFIED JUNKSHOPS");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(53, "span", 18);
      \u0275\u0275namespaceSVG();
      \u0275\u0275domElementStart(54, "svg", 19);
      \u0275\u0275domElement(55, "path", 30)(56, "polyline", 31);
      \u0275\u0275domElementEnd()()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275domElementStart(57, "div", 23);
      \u0275\u0275domElement(58, "div", 32);
      \u0275\u0275domElementStart(59, "span", 25);
      \u0275\u0275text(60, "Partners");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(61, "p", 26);
      \u0275\u0275text(62, "Verification data unavailable");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(63, "div", 15)(64, "div", 16)(65, "h3", 17);
      \u0275\u0275text(66, "BUYING PRICE RECORDS");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(67, "span", 18);
      \u0275\u0275namespaceSVG();
      \u0275\u0275domElementStart(68, "svg", 19);
      \u0275\u0275domElement(69, "rect", 33)(70, "line", 34)(71, "line", 35);
      \u0275\u0275domElementEnd()()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275domElementStart(72, "div", 23);
      \u0275\u0275domElement(73, "div", 29);
      \u0275\u0275domElementStart(74, "span", 25);
      \u0275\u0275text(75, "Records");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(76, "p", 26);
      \u0275\u0275text(77, "Price data unavailable");
      \u0275\u0275domElementEnd()()();
      \u0275\u0275domElementStart(78, "div", 36)(79, "div", 37)(80, "div", 38)(81, "h2", 39);
      \u0275\u0275text(82, "Material Catalog Summary");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(83, "span", 40);
      \u0275\u0275text(84, "\u2014 Active Grades");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(85, "p", 41);
      \u0275\u0275text(86, "Active recyclable grades registered by category.");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(87, "div", 42)(88, "p", 43);
      \u0275\u0275text(89, "The material request could not be completed.");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(90, "button", 44);
      \u0275\u0275text(91, "Retry");
      \u0275\u0275domElementEnd()()();
      \u0275\u0275domElementStart(92, "div", 37)(93, "div", 38)(94, "h2", 39);
      \u0275\u0275text(95, "Verified Junkshop Network");
      \u0275\u0275domElementEnd();
      \u0275\u0275namespaceSVG();
      \u0275\u0275domElementStart(96, "svg", 45);
      \u0275\u0275domElement(97, "path", 27)(98, "polyline", 28);
      \u0275\u0275domElementEnd()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275domElementStart(99, "p", 41);
      \u0275\u0275text(100, "Active, verified facilities in Tagum City.");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(101, "div", 42)(102, "p", 43);
      \u0275\u0275text(103, "The junkshop request could not be completed.");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(104, "button", 44);
      \u0275\u0275text(105, "Retry");
      \u0275\u0275domElementEnd()()()();
      \u0275\u0275domElementStart(106, "div", 37)(107, "div", 46)(108, "div")(109, "h2", 39);
      \u0275\u0275text(110, "Recent Buying Prices");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(111, "p", 47);
      \u0275\u0275text(112, "Latest price observations from Tagum City junkshops.");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(113, "a", 48);
      \u0275\u0275text(114, "View all prices \u2192");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(115, "div", 49)(116, "p", 50);
      \u0275\u0275text(117, '<!DOCTYPE html> <html lang="en"> <head> <meta charset="utf-8"> <title>Error</title> </head> <body> <pre>Cannot GET /api/v1/admin/material-prices</pre> </body> </html>');
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(118, "button", 51);
      \u0275\u0275text(119, "Retry");
      \u0275\u0275domElementEnd()()()();
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Dashboard, [{
    type: Component,
    args: [{ selector: "app-dashboard", imports: [], template: '<div class="px-4 sm:px-6 pt-6 pb-10 max-[760px]:px-3 max-[480px]:px-2.5">\n  <!-- Header -->\n  <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">\n    <div>\n      <div class="text-[10px] font-bold tracking-[.08em] text-[#087457] mb-1">OPERATIONS OVERVIEW</div>\n      <h1 class="text-[28px] font-extrabold text-[#143d35] leading-[1.15] tracking-[-.03em] mb-2">Dashboard Overview</h1>\n      <p class="text-[13px] text-[#687776] leading-[1.4]">Monitor material catalog coverage, junkshop verification, and buying price records.</p>\n    </div>\n    <a href="#" class="inline-flex items-center gap-2 rounded-lg bg-[#075340] text-white text-[12px] font-semibold px-4 py-2.5 shadow-[0_2px_6px_rgb(7_83_64/20%)] hover:bg-[#064d3e] transition-colors shrink-0">\n      <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h16"/><path d="M4 12h16"/><path d="M4 4h16"/><circle cx="9" cy="9" r="2"/><circle cx="15" cy="9" r="2"/><circle cx="9" cy="15" r="2"/><circle cx="15" cy="15" r="2"/></svg>\n      Catalog\n    </a>\n  </div>\n\n  <!-- Top metrics -->\n  <div class="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">\n    <!-- Active Materials -->\n    <div class="rounded-2xl bg-white border border-[#e8efef] shadow-[0_2px_10px_rgb(25_51_62/3%)] p-5">\n      <div class="flex items-center justify-between mb-4">\n        <h3 class="text-[11px] font-bold tracking-[.06em] text-[#485756]">ACTIVE MATERIALS</h3>\n        <span class="w-8 h-8 rounded-full bg-[#e6f3ec] text-[#087457] flex items-center justify-center"><svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg></span>\n      </div>\n      <div class="flex items-center gap-3 mb-1">\n        <div class="w-8 h-0.75 rounded-full bg-[#075340]"></div>\n        <span class="text-[13px] font-semibold text-[#173f36]">Grades</span>\n      </div>\n      <p class="text-[11px] text-[#788582]">Catalog data unavailable</p>\n    </div>\n\n    <!-- Active Junkshops -->\n    <div class="rounded-2xl bg-white border border-[#e8efef] shadow-[0_2px_10px_rgb(25_51_62/3%)] p-5">\n      <div class="flex items-center justify-between mb-4">\n        <h3 class="text-[11px] font-bold tracking-[.06em] text-[#485756]">ACTIVE JUNKSHOPS</h3>\n        <span class="w-8 h-8 rounded-full bg-[#e6f3ec] text-[#087457] flex items-center justify-center"><svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg></span>\n      </div>\n      <div class="flex items-center gap-3 mb-1">\n        <div class="w-8 h-[3px] rounded-full bg-[#075340]"></div>\n        <span class="text-[13px] font-semibold text-[#173f36]">Hubs</span>\n      </div>\n      <p class="text-[11px] text-[#788582]">Junkshop data unavailable</p>\n    </div>\n\n    <!-- Verified Junkshops -->\n    <div class="rounded-2xl bg-white border border-[#e8efef] shadow-[0_2px_10px_rgb(25_51_62/3%)] p-5">\n      <div class="flex items-center justify-between mb-4">\n        <h3 class="text-[11px] font-bold tracking-[.06em] text-[#485756]">VERIFIED JUNKSHOPS</h3>\n        <span class="w-8 h-8 rounded-full bg-[#e6f3ec] text-[#087457] flex items-center justify-center"><svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg></span>\n      </div>\n      <div class="flex items-center gap-3 mb-1">\n        <div class="w-8 h-[3px] rounded-full bg-[#087457]"></div>\n        <span class="text-[13px] font-semibold text-[#173f36]">Partners</span>\n      </div>\n      <p class="text-[11px] text-[#788582]">Verification data unavailable</p>\n    </div>\n\n    <!-- Buying Price Records -->\n    <div class="rounded-2xl bg-white border border-[#e8efef] shadow-[0_2px_10px_rgb(25_51_62/3%)] p-5">\n      <div class="flex items-center justify-between mb-4">\n        <h3 class="text-[11px] font-bold tracking-[.06em] text-[#485756]">BUYING PRICE RECORDS</h3>\n        <span class="w-8 h-8 rounded-full bg-[#e6f3ec] text-[#087457] flex items-center justify-center"><svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg></span>\n      </div>\n      <div class="flex items-center gap-3 mb-1">\n        <div class="w-8 h-[3px] rounded-full bg-[#075340]"></div>\n        <span class="text-[13px] font-semibold text-[#173f36]">Records</span>\n      </div>\n      <p class="text-[11px] text-[#788582]">Price data unavailable</p>\n    </div>\n  </div>\n\n  <!-- Middle cards -->\n  <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">\n    <!-- Material Catalog Summary -->\n    <div class="rounded-2xl bg-white border border-[#e8efef] shadow-[0_2px_10px_rgb(25_51_62/3%)] p-6">\n      <div class="flex items-center justify-between mb-3">\n        <h2 class="text-[18px] font-extrabold text-[#143d35] tracking-[-.02em]">Material Catalog Summary</h2>\n        <span class="inline-flex items-center gap-1.5 rounded-full bg-[#e6f3ec] text-[#087457] text-[10px] font-bold px-2.5 py-1">\u2014 Active Grades</span>\n      </div>\n      <p class="text-[12px] text-[#788582] mb-5">Active recyclable grades registered by category.</p>\n      <div class="text-center py-10">\n        <p class="text-[13px] font-semibold text-[#b03030] mb-2">The material request could not be completed.</p>\n        <button class="inline-flex items-center gap-1.5 rounded-full border border-[#dde6ed] text-[#064d3e] text-[11px] font-semibold px-3 py-1.5 hover:bg-[#f4f7f9] transition-colors">Retry</button>\n      </div>\n    </div>\n\n    <!-- Verified Junkshop Network -->\n    <div class="rounded-2xl bg-white border border-[#e8efef] shadow-[0_2px_10px_rgb(25_51_62/3%)] p-6">\n      <div class="flex items-center justify-between mb-3">\n        <h2 class="text-[18px] font-extrabold text-[#143d35] tracking-[-.02em]">Verified Junkshop Network</h2>\n        <svg class="w-5 h-5 text-[#087457]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>\n      </div>\n      <p class="text-[12px] text-[#788582] mb-5">Active, verified facilities in Tagum City.</p>\n      <div class="text-center py-10">\n        <p class="text-[13px] font-semibold text-[#b03030] mb-2">The junkshop request could not be completed.</p>\n        <button class="inline-flex items-center gap-1.5 rounded-full border border-[#dde6ed] text-[#064d3e] text-[11px] font-semibold px-3 py-1.5 hover:bg-[#f4f7f9] transition-colors">Retry</button>\n      </div>\n    </div>\n  </div>\n\n  <!-- Bottom card -->\n  <div class="rounded-2xl bg-white border border-[#e8efef] shadow-[0_2px_10px_rgb(25_51_62/3%)] p-6">\n    <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-3">\n      <div>\n        <h2 class="text-[18px] font-extrabold text-[#143d35] tracking-[-.02em]">Recent Buying Prices</h2>\n        <p class="text-[12px] text-[#788582]">Latest price observations from Tagum City junkshops.</p>\n      </div>\n      <a href="#" class="text-[13px] font-bold text-[#075340] underline underline-offset-2 shrink-0">View all prices \u2192</a>\n    </div>\n    <div class="text-center py-8 border-t border-[#f0f2f4]">\n      <p class="text-[13px] font-mono text-[#b03030] mb-3">&lt;!DOCTYPE html&gt; &lt;html lang="en"&gt; &lt;head&gt; &lt;meta charset="utf-8"&gt; &lt;title&gt;Error&lt;/title&gt; &lt;/head&gt; &lt;body&gt; &lt;pre&gt;Cannot GET /api/v1/admin/material-prices&lt;/pre&gt; &lt;/body&gt; &lt;/html&gt;</p>\n      <button class="inline-flex items-center gap-1.5 rounded-full border border-[#dde6ed] text-[#064d3e] text-[11px] font-semibold px-4 py-2 hover:bg-[#f4f7f9] transition-colors">Retry</button>\n    </div>\n  </div>\n</div>\n' }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Dashboard, { className: "Dashboard", filePath: "src/app/features/admin/dashboard/pages/dashboard/dashboard.ts", lineNumber: 9 });
})();
export {
  Dashboard
};
//# sourceMappingURL=chunk-AWQC4UMQ.js.map
