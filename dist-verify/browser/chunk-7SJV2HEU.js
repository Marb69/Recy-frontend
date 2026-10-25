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

// src/app/features/admin/price-material-management/pages/price-managment/price-managment.ts
var PriceManagment = class _PriceManagment {
  static \u0275fac = function PriceManagment_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PriceManagment)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PriceManagment, selectors: [["app-price-managment"]], decls: 124, vars: 0, consts: [[1, "px-4", "sm:px-6", "pt-6", "pb-10", "max-[760px]:px-3", "max-[480px]:px-2.5"], [1, "flex", "flex-col", "sm:flex-row", "items-start", "sm:items-center", "justify-between", "gap-4", "mb-6"], [1, "text-[10px]", "font-bold", "tracking-[.08em]", "text-[#087457]", "mb-1"], [1, "text-[28px]", "font-extrabold", "text-[#143d35]", "leading-[1.15]", "tracking-[-.03em]", "mb-2"], [1, "text-[13px]", "text-[#687776]", "leading-[1.4]"], [1, "cursor-pointer", "inline-flex", "items-center", "gap-2", "rounded-lg", "bg-[#075340]", "text-white", "text-[12px]", "font-semibold", "px-4", "py-2.5", "shadow-[0_2px_6px_rgb(7_83_64/20%)]", "hover:bg-[#064d3e]", "transition-colors", "shrink-0"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round", 1, "w-4", "h-4"], ["x1", "12", "y1", "5", "x2", "12", "y2", "19"], ["x1", "5", "y1", "12", "x2", "19", "y2", "12"], [1, "grid", "grid-cols-1", "sm:grid-cols-2", "lg:grid-cols-4", "gap-4", "mb-6"], [1, "rounded-2xl", "bg-white", "border", "border-[#e8efef]", "shadow-[0_2px_10px_rgb(25_51_62/3%)]", "p-5"], [1, "flex", "items-center", "justify-between", "mb-4"], [1, "text-[11px]", "font-bold", "tracking-[.06em]", "text-[#485756]"], [1, "w-8", "h-8", "rounded-full", "bg-[#f0f2f4]", "text-[#687776]", "flex", "items-center", "justify-center"], ["d", "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"], ["points", "14 2 14 8 20 8"], ["x1", "16", "y1", "13", "x2", "8", "y2", "13"], ["x1", "16", "y1", "17", "x2", "8", "y2", "17"], ["points", "10 9 9 9 8 9"], [1, "text-[32px]", "font-extrabold", "text-[#143d35]", "leading-none", "mb-2"], [1, "text-[11px]", "text-[#788582]"], [1, "w-8", "h-8", "rounded-full", "bg-[#e6f3ec]", "text-[#087457]", "flex", "items-center", "justify-center"], ["x1", "12", "y1", "1", "x2", "12", "y2", "23"], ["d", "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"], ["d", "M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"], ["points", "3.27 6.96 12 12.01 20.73 6.96"], ["x1", "12", "y1", "22.08", "x2", "12", "y2", "12"], ["d", "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"], ["points", "9 22 9 12 15 12 15 22"], [1, "flex", "flex-col", "sm:flex-row", "gap-3", "mb-5"], [1, "relative", "flex-1"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round", 1, "absolute", "left-3", "top-1/2", "-translate-y-1/2", "w-4", "h-4", "text-[#687776]"], ["cx", "11", "cy", "11", "r", "8"], ["d", "m21 21-4.35-4.35"], ["type", "text", "placeholder", "Search material, grade, or junkshop...", 1, "w-full", "pl-10", "pr-4", "py-2.5", "rounded-lg", "border", "border-[#dde6ed]", "bg-white", "text-[13px]", "text-[#172a2a]", "placeholder:text-[#9ba8a8]", "focus:outline-none", "focus:border-[#087457]", "focus:ring-1", "focus:ring-[#087457]"], [1, "relative", "sm:w-[160px]"], [1, "cursor-pointer", "w-full", "appearance-none", "pl-3", "pr-9", "py-2.5", "rounded-lg", "border", "border-[#dde6ed]", "bg-white", "text-[13px]", "text-[#172a2a]", "focus:outline-none", "focus:border-[#087457]", "focus:ring-1", "focus:ring-[#087457]"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round", 1, "absolute", "right-3", "top-1/2", "-translate-y-1/2", "w-4", "h-4", "text-[#687776]", "pointer-events-none"], ["points", "6 9 12 15 18 9"], [1, "rounded-2xl", "bg-white", "border", "border-[#e8efef]", "shadow-[0_2px_10px_rgb(25_51_62/3%)]", "overflow-hidden"], [1, "grid", "grid-cols-[2fr_1fr_1fr_1fr_1fr_100px]", "gap-4", "px-6", "py-3.5", "bg-[#f8fafb]", "border-b", "border-[#e8efef]", "max-[1000px]:hidden"], [1, "text-center", "py-16", "px-6"], [1, "text-[13px]", "font-semibold", "text-[#b03030]", "mb-3"], [1, "cursor-pointer", "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "border-[#dde6ed]", "text-[#064d3e]", "text-[11px]", "font-semibold", "px-4", "py-2", "hover:bg-[#f4f7f9]", "transition-colors"]], template: function PriceManagment_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "div", 2);
      \u0275\u0275text(4, "PRICE TRACKING");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(5, "h1", 3);
      \u0275\u0275text(6, "Price Management");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(7, "p", 4);
      \u0275\u0275text(8, "Monitor and update buying prices from registered junkshops across Tagum City.");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(9, "button", 5);
      \u0275\u0275namespaceSVG();
      \u0275\u0275domElementStart(10, "svg", 6);
      \u0275\u0275domElement(11, "line", 7)(12, "line", 8);
      \u0275\u0275domElementEnd();
      \u0275\u0275text(13, " Add Price Record ");
      \u0275\u0275domElementEnd()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275domElementStart(14, "div", 9)(15, "div", 10)(16, "div", 11)(17, "h3", 12);
      \u0275\u0275text(18, "TOTAL RECORDS");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(19, "span", 13);
      \u0275\u0275namespaceSVG();
      \u0275\u0275domElementStart(20, "svg", 6);
      \u0275\u0275domElement(21, "path", 14)(22, "polyline", 15)(23, "line", 16)(24, "line", 17)(25, "polyline", 18);
      \u0275\u0275domElementEnd()()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275domElementStart(26, "div", 19);
      \u0275\u0275text(27, "0");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(28, "p", 20);
      \u0275\u0275text(29, "0 this month");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(30, "div", 10)(31, "div", 11)(32, "h3", 12);
      \u0275\u0275text(33, "AVG. PRICE/KG");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(34, "span", 21);
      \u0275\u0275namespaceSVG();
      \u0275\u0275domElementStart(35, "svg", 6);
      \u0275\u0275domElement(36, "line", 22)(37, "path", 23);
      \u0275\u0275domElementEnd()()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275domElementStart(38, "div", 19);
      \u0275\u0275text(39, "\u20B10");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(40, "p", 20);
      \u0275\u0275text(41, "Across all materials");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(42, "div", 10)(43, "div", 11)(44, "h3", 12);
      \u0275\u0275text(45, "MATERIALS TRACKED");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(46, "span", 21);
      \u0275\u0275namespaceSVG();
      \u0275\u0275domElementStart(47, "svg", 6);
      \u0275\u0275domElement(48, "path", 24)(49, "polyline", 25)(50, "line", 26);
      \u0275\u0275domElementEnd()()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275domElementStart(51, "div", 19);
      \u0275\u0275text(52, "0");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(53, "p", 20);
      \u0275\u0275text(54, "Unique grade types");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(55, "div", 10)(56, "div", 11)(57, "h3", 12);
      \u0275\u0275text(58, "CONTRIBUTING SHOPS");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(59, "span", 21);
      \u0275\u0275namespaceSVG();
      \u0275\u0275domElementStart(60, "svg", 6);
      \u0275\u0275domElement(61, "path", 27)(62, "polyline", 28);
      \u0275\u0275domElementEnd()()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275domElementStart(63, "div", 19);
      \u0275\u0275text(64, "0");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(65, "p", 20);
      \u0275\u0275text(66, "With price entries");
      \u0275\u0275domElementEnd()()();
      \u0275\u0275domElementStart(67, "div", 29)(68, "div", 30);
      \u0275\u0275namespaceSVG();
      \u0275\u0275domElementStart(69, "svg", 31);
      \u0275\u0275domElement(70, "circle", 32)(71, "path", 33);
      \u0275\u0275domElementEnd();
      \u0275\u0275namespaceHTML();
      \u0275\u0275domElement(72, "input", 34);
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(73, "div", 35)(74, "select", 36)(75, "option");
      \u0275\u0275text(76, "Category: All");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(77, "option");
      \u0275\u0275text(78, "Plastic");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(79, "option");
      \u0275\u0275text(80, "Metal");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(81, "option");
      \u0275\u0275text(82, "Paper");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(83, "option");
      \u0275\u0275text(84, "Glass");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(85, "option");
      \u0275\u0275text(86, "E-Waste");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(87, "option");
      \u0275\u0275text(88, "Fabric");
      \u0275\u0275domElementEnd()();
      \u0275\u0275namespaceSVG();
      \u0275\u0275domElementStart(89, "svg", 37);
      \u0275\u0275domElement(90, "polyline", 38);
      \u0275\u0275domElementEnd()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275domElementStart(91, "div", 35)(92, "select", 36)(93, "option");
      \u0275\u0275text(94, "Date: All time");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(95, "option");
      \u0275\u0275text(96, "Today");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(97, "option");
      \u0275\u0275text(98, "This week");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(99, "option");
      \u0275\u0275text(100, "This month");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(101, "option");
      \u0275\u0275text(102, "Last 3 months");
      \u0275\u0275domElementEnd()();
      \u0275\u0275namespaceSVG();
      \u0275\u0275domElementStart(103, "svg", 37);
      \u0275\u0275domElement(104, "polyline", 38);
      \u0275\u0275domElementEnd()()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275domElementStart(105, "div", 39)(106, "div", 40)(107, "div", 12);
      \u0275\u0275text(108, "MATERIAL & GRADE");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(109, "div", 12);
      \u0275\u0275text(110, "JUNKSHOP");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(111, "div", 12);
      \u0275\u0275text(112, "PRICE/KG");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(113, "div", 12);
      \u0275\u0275text(114, "UNIT");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(115, "div", 12);
      \u0275\u0275text(116, "LAST UPDATED");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(117, "div", 12);
      \u0275\u0275text(118, "ACTIONS");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(119, "div", 41)(120, "p", 42);
      \u0275\u0275text(121, "The price request could not be completed.");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(122, "button", 43);
      \u0275\u0275text(123, "Retry");
      \u0275\u0275domElementEnd()()()();
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PriceManagment, [{
    type: Component,
    args: [{ selector: "app-price-managment", imports: [], template: '<div class="px-4 sm:px-6 pt-6 pb-10 max-[760px]:px-3 max-[480px]:px-2.5">\n  <!-- Header -->\n  <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">\n    <div>\n      <div class="text-[10px] font-bold tracking-[.08em] text-[#087457] mb-1">PRICE TRACKING</div>\n      <h1 class="text-[28px] font-extrabold text-[#143d35] leading-[1.15] tracking-[-.03em] mb-2">Price Management</h1>\n      <p class="text-[13px] text-[#687776] leading-[1.4]">Monitor and update buying prices from registered junkshops across Tagum City.</p>\n    </div>\n    <button class="cursor-pointer inline-flex items-center gap-2 rounded-lg bg-[#075340] text-white text-[12px] font-semibold px-4 py-2.5 shadow-[0_2px_6px_rgb(7_83_64/20%)] hover:bg-[#064d3e] transition-colors shrink-0">\n      <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>\n      Add Price Record\n    </button>\n  </div>\n\n  <!-- Metrics cards -->\n  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">\n    <!-- Total records -->\n    <div class="rounded-2xl bg-white border border-[#e8efef] shadow-[0_2px_10px_rgb(25_51_62/3%)] p-5">\n      <div class="flex items-center justify-between mb-4">\n        <h3 class="text-[11px] font-bold tracking-[.06em] text-[#485756]">TOTAL RECORDS</h3>\n        <span class="w-8 h-8 rounded-full bg-[#f0f2f4] text-[#687776] flex items-center justify-center">\n          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>\n        </span>\n      </div>\n      <div class="text-[32px] font-extrabold text-[#143d35] leading-none mb-2">0</div>\n      <p class="text-[11px] text-[#788582]">0 this month</p>\n    </div>\n\n    <!-- Average price -->\n    <div class="rounded-2xl bg-white border border-[#e8efef] shadow-[0_2px_10px_rgb(25_51_62/3%)] p-5">\n      <div class="flex items-center justify-between mb-4">\n        <h3 class="text-[11px] font-bold tracking-[.06em] text-[#485756]">AVG. PRICE/KG</h3>\n        <span class="w-8 h-8 rounded-full bg-[#e6f3ec] text-[#087457] flex items-center justify-center">\n          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>\n        </span>\n      </div>\n      <div class="text-[32px] font-extrabold text-[#143d35] leading-none mb-2">\u20B10</div>\n      <p class="text-[11px] text-[#788582]">Across all materials</p>\n    </div>\n\n    <!-- Active materials -->\n    <div class="rounded-2xl bg-white border border-[#e8efef] shadow-[0_2px_10px_rgb(25_51_62/3%)] p-5">\n      <div class="flex items-center justify-between mb-4">\n        <h3 class="text-[11px] font-bold tracking-[.06em] text-[#485756]">MATERIALS TRACKED</h3>\n        <span class="w-8 h-8 rounded-full bg-[#e6f3ec] text-[#087457] flex items-center justify-center">\n          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>\n        </span>\n      </div>\n      <div class="text-[32px] font-extrabold text-[#143d35] leading-none mb-2">0</div>\n      <p class="text-[11px] text-[#788582]">Unique grade types</p>\n    </div>\n\n    <!-- Contributing shops -->\n    <div class="rounded-2xl bg-white border border-[#e8efef] shadow-[0_2px_10px_rgb(25_51_62/3%)] p-5">\n      <div class="flex items-center justify-between mb-4">\n        <h3 class="text-[11px] font-bold tracking-[.06em] text-[#485756]">CONTRIBUTING SHOPS</h3>\n        <span class="w-8 h-8 rounded-full bg-[#e6f3ec] text-[#087457] flex items-center justify-center">\n          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>\n        </span>\n      </div>\n      <div class="text-[32px] font-extrabold text-[#143d35] leading-none mb-2">0</div>\n      <p class="text-[11px] text-[#788582]">With price entries</p>\n    </div>\n  </div>\n\n  <!-- Search and filters bar -->\n  <div class="flex flex-col sm:flex-row gap-3 mb-5">\n    <div class="relative flex-1">\n      <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#687776]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>\n      <input \n        type="text" \n        placeholder="Search material, grade, or junkshop..." \n        class="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#dde6ed] bg-white text-[13px] text-[#172a2a] placeholder:text-[#9ba8a8] focus:outline-none focus:border-[#087457] focus:ring-1 focus:ring-[#087457]"\n      />\n    </div>\n    <div class="relative sm:w-[160px]">\n      <select class="cursor-pointer w-full appearance-none pl-3 pr-9 py-2.5 rounded-lg border border-[#dde6ed] bg-white text-[13px] text-[#172a2a] focus:outline-none focus:border-[#087457] focus:ring-1 focus:ring-[#087457]">\n        <option>Category: All</option>\n        <option>Plastic</option>\n        <option>Metal</option>\n        <option>Paper</option>\n        <option>Glass</option>\n        <option>E-Waste</option>\n        <option>Fabric</option>\n      </select>\n      <svg class="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#687776] pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>\n    </div>\n    <div class="relative sm:w-[160px]">\n      <select class="cursor-pointer w-full appearance-none pl-3 pr-9 py-2.5 rounded-lg border border-[#dde6ed] bg-white text-[13px] text-[#172a2a] focus:outline-none focus:border-[#087457] focus:ring-1 focus:ring-[#087457]">\n        <option>Date: All time</option>\n        <option>Today</option>\n        <option>This week</option>\n        <option>This month</option>\n        <option>Last 3 months</option>\n      </select>\n      <svg class="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#687776] pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>\n    </div>\n  </div>\n\n  <!-- Table -->\n  <div class="rounded-2xl bg-white border border-[#e8efef] shadow-[0_2px_10px_rgb(25_51_62/3%)] overflow-hidden">\n    <!-- Table header -->\n    <div class="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_100px] gap-4 px-6 py-3.5 bg-[#f8fafb] border-b border-[#e8efef] max-[1000px]:hidden">\n      <div class="text-[11px] font-bold tracking-[.06em] text-[#485756]">MATERIAL & GRADE</div>\n      <div class="text-[11px] font-bold tracking-[.06em] text-[#485756]">JUNKSHOP</div>\n      <div class="text-[11px] font-bold tracking-[.06em] text-[#485756]">PRICE/KG</div>\n      <div class="text-[11px] font-bold tracking-[.06em] text-[#485756]">UNIT</div>\n      <div class="text-[11px] font-bold tracking-[.06em] text-[#485756]">LAST UPDATED</div>\n      <div class="text-[11px] font-bold tracking-[.06em] text-[#485756]">ACTIONS</div>\n    </div>\n\n    <!-- Empty state / Error -->\n    <div class="text-center py-16 px-6">\n      <p class="text-[13px] font-semibold text-[#b03030] mb-3">The price request could not be completed.</p>\n      <button class="cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-[#dde6ed] text-[#064d3e] text-[11px] font-semibold px-4 py-2 hover:bg-[#f4f7f9] transition-colors">Retry</button>\n    </div>\n  </div>\n</div>\n' }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PriceManagment, { className: "PriceManagment", filePath: "src/app/features/admin/price-material-management/pages/price-managment/price-managment.ts", lineNumber: 9 });
})();
export {
  PriceManagment
};
//# sourceMappingURL=chunk-7SJV2HEU.js.map
