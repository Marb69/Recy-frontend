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

// src/app/features/admin/junkshop-management/pages/junkshop-management/junkshop-management.ts
var JunkshopManagement = class _JunkshopManagement {
  static \u0275fac = function JunkshopManagement_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _JunkshopManagement)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _JunkshopManagement, selectors: [["app-junkshop-management"]], decls: 98, vars: 0, consts: [[1, "px-4", "sm:px-6", "pt-6", "pb-10", "max-[760px]:px-3", "max-[480px]:px-2.5"], [1, "flex", "flex-col", "sm:flex-row", "items-start", "sm:items-center", "justify-between", "gap-4", "mb-6"], [1, "text-[10px]", "font-bold", "tracking-[.08em]", "text-[#087457]", "mb-1"], [1, "text-[28px]", "font-extrabold", "text-[#143d35]", "leading-[1.15]", "tracking-[-.03em]", "mb-2"], [1, "text-[13px]", "text-[#687776]", "leading-[1.4]"], [1, "cursor-pointer", "inline-flex", "items-center", "gap-2", "rounded-lg", "bg-[#075340]", "text-white", "text-[12px]", "font-semibold", "px-4", "py-2.5", "shadow-[0_2px_6px_rgb(7_83_64/20%)]", "hover:bg-[#064d3e]", "transition-colors", "shrink-0"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round", 1, "w-4", "h-4"], ["cx", "12", "cy", "12", "r", "10"], ["x1", "12", "y1", "8", "x2", "12", "y2", "16"], ["x1", "8", "y1", "12", "x2", "16", "y2", "12"], [1, "grid", "grid-cols-1", "sm:grid-cols-2", "lg:grid-cols-3", "gap-4", "mb-6"], [1, "rounded-2xl", "bg-white", "border", "border-[#e8efef]", "shadow-[0_2px_10px_rgb(25_51_62/3%)]", "p-5"], [1, "flex", "items-center", "justify-between", "mb-4"], [1, "text-[11px]", "font-bold", "tracking-[.06em]", "text-[#485756]"], [1, "w-8", "h-8", "rounded-full", "bg-[#f0f2f4]", "text-[#687776]", "flex", "items-center", "justify-center"], ["d", "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"], ["points", "9 22 9 12 15 12 15 22"], [1, "text-[32px]", "font-extrabold", "text-[#143d35]", "leading-none", "mb-2"], [1, "text-[11px]", "text-[#788582]"], [1, "w-8", "h-8", "rounded-full", "bg-[#e6f3ec]", "text-[#087457]", "flex", "items-center", "justify-center"], ["points", "20 6 9 17 4 12"], ["d", "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"], ["points", "9 12 11 14 15 10"], [1, "flex", "flex-col", "sm:flex-row", "gap-3", "mb-5"], [1, "relative", "flex-1"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round", 1, "absolute", "left-3", "top-1/2", "-translate-y-1/2", "w-4", "h-4", "text-[#687776]"], ["cx", "11", "cy", "11", "r", "8"], ["d", "m21 21-4.35-4.35"], ["type", "text", "placeholder", "Search name, address, barangay...", 1, "w-full", "pl-10", "pr-4", "py-2.5", "rounded-lg", "border", "border-[#dde6ed]", "bg-white", "text-[13px]", "text-[#172a2a]", "placeholder:text-[#9ba8a8]", "focus:outline-none", "focus:border-[#087457]", "focus:ring-1", "focus:ring-[#087457]"], [1, "relative", "sm:w-[160px]"], [1, "cursor-pointer", "w-full", "appearance-none", "pl-3", "pr-9", "py-2.5", "rounded-lg", "border", "border-[#dde6ed]", "bg-white", "text-[13px]", "text-[#172a2a]", "focus:outline-none", "focus:border-[#087457]", "focus:ring-1", "focus:ring-[#087457]"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round", 1, "absolute", "right-3", "top-1/2", "-translate-y-1/2", "w-4", "h-4", "text-[#687776]", "pointer-events-none"], ["points", "6 9 12 15 18 9"], [1, "relative", "sm:w-[180px]"], [1, "rounded-2xl", "bg-white", "border", "border-[#e8efef]", "shadow-[0_2px_10px_rgb(25_51_62/3%)]", "overflow-hidden"], [1, "grid", "grid-cols-[2fr_1fr_1.5fr_1fr_1fr_100px]", "gap-4", "px-6", "py-3.5", "bg-[#f8fafb]", "border-b", "border-[#e8efef]", "max-[1100px]:hidden"], [1, "text-center", "py-16", "px-6"], [1, "text-[13px]", "font-semibold", "text-[#b03030]", "mb-3"], [1, "cursor-pointer", "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "border-[#dde6ed]", "text-[#064d3e]", "text-[11px]", "font-semibold", "px-4", "py-2", "hover:bg-[#f4f7f9]", "transition-colors"]], template: function JunkshopManagement_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "div", 2);
      \u0275\u0275text(4, "FACILITY DIRECTORY");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(5, "h1", 3);
      \u0275\u0275text(6, "Junkshop Management");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(7, "p", 4);
      \u0275\u0275text(8, "Directory of registered junkshops and recycling partners in Tagum City.");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(9, "button", 5);
      \u0275\u0275namespaceSVG();
      \u0275\u0275domElementStart(10, "svg", 6);
      \u0275\u0275domElement(11, "circle", 7)(12, "line", 8)(13, "line", 9);
      \u0275\u0275domElementEnd();
      \u0275\u0275text(14, " Register Junkshop ");
      \u0275\u0275domElementEnd()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275domElementStart(15, "div", 10)(16, "div", 11)(17, "div", 12)(18, "h3", 13);
      \u0275\u0275text(19, "TOTAL REGISTERED SHOPS");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(20, "span", 14);
      \u0275\u0275namespaceSVG();
      \u0275\u0275domElementStart(21, "svg", 6);
      \u0275\u0275domElement(22, "path", 15)(23, "polyline", 16);
      \u0275\u0275domElementEnd()()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275domElementStart(24, "div", 17);
      \u0275\u0275text(25, "0");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(26, "p", 18);
      \u0275\u0275text(27, "0 active now");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(28, "div", 11)(29, "div", 12)(30, "h3", 13);
      \u0275\u0275text(31, "ACTIVE SHOPS");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(32, "span", 19);
      \u0275\u0275namespaceSVG();
      \u0275\u0275domElementStart(33, "svg", 6);
      \u0275\u0275domElement(34, "polyline", 20);
      \u0275\u0275domElementEnd()()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275domElementStart(35, "div", 17);
      \u0275\u0275text(36, "0");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(37, "p", 18);
      \u0275\u0275text(38, "0 inactive");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(39, "div", 11)(40, "div", 12)(41, "h3", 13);
      \u0275\u0275text(42, "VERIFIED PARTNERS");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(43, "span", 19);
      \u0275\u0275namespaceSVG();
      \u0275\u0275domElementStart(44, "svg", 6);
      \u0275\u0275domElement(45, "path", 21)(46, "polyline", 22);
      \u0275\u0275domElementEnd()()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275domElementStart(47, "div", 17);
      \u0275\u0275text(48, "0");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(49, "p", 18);
      \u0275\u0275text(50, "0 awaiting verification");
      \u0275\u0275domElementEnd()()();
      \u0275\u0275domElementStart(51, "div", 23)(52, "div", 24);
      \u0275\u0275namespaceSVG();
      \u0275\u0275domElementStart(53, "svg", 25);
      \u0275\u0275domElement(54, "circle", 26)(55, "path", 27);
      \u0275\u0275domElementEnd();
      \u0275\u0275namespaceHTML();
      \u0275\u0275domElement(56, "input", 28);
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(57, "div", 29)(58, "select", 30)(59, "option");
      \u0275\u0275text(60, "Status: All status");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(61, "option");
      \u0275\u0275text(62, "Active");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(63, "option");
      \u0275\u0275text(64, "Inactive");
      \u0275\u0275domElementEnd()();
      \u0275\u0275namespaceSVG();
      \u0275\u0275domElementStart(65, "svg", 31);
      \u0275\u0275domElement(66, "polyline", 32);
      \u0275\u0275domElementEnd()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275domElementStart(67, "div", 33)(68, "select", 30)(69, "option");
      \u0275\u0275text(70, "Verification: All verification");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(71, "option");
      \u0275\u0275text(72, "Verified");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(73, "option");
      \u0275\u0275text(74, "Pending");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(75, "option");
      \u0275\u0275text(76, "Rejected");
      \u0275\u0275domElementEnd()();
      \u0275\u0275namespaceSVG();
      \u0275\u0275domElementStart(77, "svg", 31);
      \u0275\u0275domElement(78, "polyline", 32);
      \u0275\u0275domElementEnd()()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275domElementStart(79, "div", 34)(80, "div", 35)(81, "div", 13);
      \u0275\u0275text(82, "JUNKSHOP & LOCATION");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(83, "div", 13);
      \u0275\u0275text(84, "CONTACT NUMBER");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(85, "div", 13);
      \u0275\u0275text(86, "ACCEPTED MATERIALS");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(87, "div", 13);
      \u0275\u0275text(88, "OPERATING HOURS");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(89, "div", 13);
      \u0275\u0275text(90, "STATUS");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(91, "div", 13);
      \u0275\u0275text(92, "ACTIONS");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(93, "div", 36)(94, "p", 37);
      \u0275\u0275text(95, "The junkshop request could not be completed.");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(96, "button", 38);
      \u0275\u0275text(97, "Retry");
      \u0275\u0275domElementEnd()()()();
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(JunkshopManagement, [{
    type: Component,
    args: [{ selector: "app-junkshop-management", imports: [], template: '<div class="px-4 sm:px-6 pt-6 pb-10 max-[760px]:px-3 max-[480px]:px-2.5">\n  <!-- Header -->\n  <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">\n    <div>\n      <div class="text-[10px] font-bold tracking-[.08em] text-[#087457] mb-1">FACILITY DIRECTORY</div>\n      <h1 class="text-[28px] font-extrabold text-[#143d35] leading-[1.15] tracking-[-.03em] mb-2">Junkshop Management</h1>\n      <p class="text-[13px] text-[#687776] leading-[1.4]">Directory of registered junkshops and recycling partners in Tagum City.</p>\n    </div>\n    <button class="cursor-pointer inline-flex items-center gap-2 rounded-lg bg-[#075340] text-white text-[12px] font-semibold px-4 py-2.5 shadow-[0_2px_6px_rgb(7_83_64/20%)] hover:bg-[#064d3e] transition-colors shrink-0">\n      <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>\n      Register Junkshop\n    </button>\n  </div>\n\n  <!-- Metrics cards -->\n  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">\n    <!-- Total registered shops -->\n    <div class="rounded-2xl bg-white border border-[#e8efef] shadow-[0_2px_10px_rgb(25_51_62/3%)] p-5">\n      <div class="flex items-center justify-between mb-4">\n        <h3 class="text-[11px] font-bold tracking-[.06em] text-[#485756]">TOTAL REGISTERED SHOPS</h3>\n        <span class="w-8 h-8 rounded-full bg-[#f0f2f4] text-[#687776] flex items-center justify-center">\n          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>\n        </span>\n      </div>\n      <div class="text-[32px] font-extrabold text-[#143d35] leading-none mb-2">0</div>\n      <p class="text-[11px] text-[#788582]">0 active now</p>\n    </div>\n\n    <!-- Active shops -->\n    <div class="rounded-2xl bg-white border border-[#e8efef] shadow-[0_2px_10px_rgb(25_51_62/3%)] p-5">\n      <div class="flex items-center justify-between mb-4">\n        <h3 class="text-[11px] font-bold tracking-[.06em] text-[#485756]">ACTIVE SHOPS</h3>\n        <span class="w-8 h-8 rounded-full bg-[#e6f3ec] text-[#087457] flex items-center justify-center">\n          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>\n        </span>\n      </div>\n      <div class="text-[32px] font-extrabold text-[#143d35] leading-none mb-2">0</div>\n      <p class="text-[11px] text-[#788582]">0 inactive</p>\n    </div>\n\n    <!-- Verified partners -->\n    <div class="rounded-2xl bg-white border border-[#e8efef] shadow-[0_2px_10px_rgb(25_51_62/3%)] p-5">\n      <div class="flex items-center justify-between mb-4">\n        <h3 class="text-[11px] font-bold tracking-[.06em] text-[#485756]">VERIFIED PARTNERS</h3>\n        <span class="w-8 h-8 rounded-full bg-[#e6f3ec] text-[#087457] flex items-center justify-center">\n          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>\n        </span>\n      </div>\n      <div class="text-[32px] font-extrabold text-[#143d35] leading-none mb-2">0</div>\n      <p class="text-[11px] text-[#788582]">0 awaiting verification</p>\n    </div>\n  </div>\n\n  <!-- Search and filters bar -->\n  <div class="flex flex-col sm:flex-row gap-3 mb-5">\n    <div class="relative flex-1">\n      <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#687776]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>\n      <input \n        type="text" \n        placeholder="Search name, address, barangay..." \n        class="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#dde6ed] bg-white text-[13px] text-[#172a2a] placeholder:text-[#9ba8a8] focus:outline-none focus:border-[#087457] focus:ring-1 focus:ring-[#087457]"\n      />\n    </div>\n    <div class="relative sm:w-[160px]">\n      <select class="cursor-pointer w-full appearance-none pl-3 pr-9 py-2.5 rounded-lg border border-[#dde6ed] bg-white text-[13px] text-[#172a2a] focus:outline-none focus:border-[#087457] focus:ring-1 focus:ring-[#087457]">\n        <option>Status: All status</option>\n        <option>Active</option>\n        <option>Inactive</option>\n      </select>\n      <svg class="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#687776] pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>\n    </div>\n    <div class="relative sm:w-[180px]">\n      <select class="cursor-pointer w-full appearance-none pl-3 pr-9 py-2.5 rounded-lg border border-[#dde6ed] bg-white text-[13px] text-[#172a2a] focus:outline-none focus:border-[#087457] focus:ring-1 focus:ring-[#087457]">\n        <option>Verification: All verification</option>\n        <option>Verified</option>\n        <option>Pending</option>\n        <option>Rejected</option>\n      </select>\n      <svg class="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#687776] pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>\n    </div>\n  </div>\n\n  <!-- Table -->\n  <div class="rounded-2xl bg-white border border-[#e8efef] shadow-[0_2px_10px_rgb(25_51_62/3%)] overflow-hidden">\n    <!-- Table header -->\n    <div class="grid grid-cols-[2fr_1fr_1.5fr_1fr_1fr_100px] gap-4 px-6 py-3.5 bg-[#f8fafb] border-b border-[#e8efef] max-[1100px]:hidden">\n      <div class="text-[11px] font-bold tracking-[.06em] text-[#485756]">JUNKSHOP & LOCATION</div>\n      <div class="text-[11px] font-bold tracking-[.06em] text-[#485756]">CONTACT NUMBER</div>\n      <div class="text-[11px] font-bold tracking-[.06em] text-[#485756]">ACCEPTED MATERIALS</div>\n      <div class="text-[11px] font-bold tracking-[.06em] text-[#485756]">OPERATING HOURS</div>\n      <div class="text-[11px] font-bold tracking-[.06em] text-[#485756]">STATUS</div>\n      <div class="text-[11px] font-bold tracking-[.06em] text-[#485756]">ACTIONS</div>\n    </div>\n\n    <!-- Empty state / Error -->\n    <div class="text-center py-16 px-6">\n      <p class="text-[13px] font-semibold text-[#b03030] mb-3">The junkshop request could not be completed.</p>\n      <button class="cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-[#dde6ed] text-[#064d3e] text-[11px] font-semibold px-4 py-2 hover:bg-[#f4f7f9] transition-colors">Retry</button>\n    </div>\n  </div>\n</div>\n' }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(JunkshopManagement, { className: "JunkshopManagement", filePath: "src/app/features/admin/junkshop-management/pages/junkshop-management/junkshop-management.ts", lineNumber: 9 });
})();
export {
  JunkshopManagement
};
//# sourceMappingURL=chunk-BT7IHIQD.js.map
