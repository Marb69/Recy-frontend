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

// src/app/features/admin/access-control/pages/access-control/access-control.ts
var AccessControl = class _AccessControl {
  static \u0275fac = function AccessControl_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AccessControl)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AccessControl, selectors: [["app-access-control"]], decls: 106, vars: 0, consts: [[1, "px-4", "sm:px-6", "pt-6", "pb-10", "max-[760px]:px-3", "max-[480px]:px-2.5"], [1, "flex", "flex-col", "sm:flex-row", "items-start", "sm:items-center", "justify-between", "gap-4", "mb-6"], [1, "text-[10px]", "font-bold", "tracking-[.08em]", "text-[#087457]", "mb-1"], [1, "text-[28px]", "font-extrabold", "text-[#143d35]", "leading-[1.15]", "tracking-[-.03em]", "mb-2"], [1, "text-[13px]", "text-[#687776]", "leading-[1.4]"], [1, "cursor-pointer", "inline-flex", "items-center", "gap-2", "rounded-lg", "bg-[#075340]", "text-white", "text-[12px]", "font-semibold", "px-4", "py-2.5", "shadow-[0_2px_6px_rgb(7_83_64/20%)]", "hover:bg-[#064d3e]", "transition-colors", "shrink-0"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round", 1, "w-4", "h-4"], ["d", "M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"], ["cx", "8.5", "cy", "7", "r", "4"], ["x1", "20", "y1", "8", "x2", "20", "y2", "14"], ["x1", "23", "y1", "11", "x2", "17", "y2", "11"], [1, "grid", "grid-cols-1", "sm:grid-cols-2", "lg:grid-cols-3", "gap-4", "mb-6"], [1, "rounded-2xl", "bg-white", "border", "border-[#e8efef]", "shadow-[0_2px_10px_rgb(25_51_62/3%)]", "p-5"], [1, "flex", "items-center", "justify-between", "mb-4"], [1, "text-[11px]", "font-bold", "tracking-[.06em]", "text-[#485756]"], [1, "w-8", "h-8", "rounded-full", "bg-[#f0f2f4]", "text-[#687776]", "flex", "items-center", "justify-center"], ["d", "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"], ["cx", "9", "cy", "7", "r", "4"], ["d", "M23 21v-2a4 4 0 0 0-3-3.87"], ["d", "M16 3.13a4 4 0 0 1 0 7.75"], [1, "text-[32px]", "font-extrabold", "text-[#143d35]", "leading-none", "mb-2"], [1, "text-[11px]", "text-[#788582]"], [1, "w-8", "h-8", "rounded-full", "bg-[#e6f3ec]", "text-[#087457]", "flex", "items-center", "justify-center"], ["d", "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"], ["d", "M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"], ["points", "10 17 15 12 10 7"], ["x1", "15", "y1", "12", "x2", "3", "y2", "12"], [1, "flex", "flex-col", "sm:flex-row", "gap-3", "mb-5"], [1, "relative", "flex-1"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round", 1, "absolute", "left-3", "top-1/2", "-translate-y-1/2", "w-4", "h-4", "text-[#687776]"], ["cx", "11", "cy", "11", "r", "8"], ["d", "m21 21-4.35-4.35"], ["type", "text", "placeholder", "Search user name, email, or role...", 1, "w-full", "pl-10", "pr-4", "py-2.5", "rounded-lg", "border", "border-[#dde6ed]", "bg-white", "text-[13px]", "text-[#172a2a]", "placeholder:text-[#9ba8a8]", "focus:outline-none", "focus:border-[#087457]", "focus:ring-1", "focus:ring-[#087457]"], [1, "relative", "sm:w-[160px]"], [1, "cursor-pointer", "w-full", "appearance-none", "pl-3", "pr-9", "py-2.5", "rounded-lg", "border", "border-[#dde6ed]", "bg-white", "text-[13px]", "text-[#172a2a]", "focus:outline-none", "focus:border-[#087457]", "focus:ring-1", "focus:ring-[#087457]"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round", 1, "absolute", "right-3", "top-1/2", "-translate-y-1/2", "w-4", "h-4", "text-[#687776]", "pointer-events-none"], ["points", "6 9 12 15 18 9"], [1, "rounded-2xl", "bg-white", "border", "border-[#e8efef]", "shadow-[0_2px_10px_rgb(25_51_62/3%)]", "overflow-hidden"], [1, "grid", "grid-cols-[2fr_1.5fr_1fr_1fr_1fr_100px]", "gap-4", "px-6", "py-3.5", "bg-[#f8fafb]", "border-b", "border-[#e8efef]", "max-[1000px]:hidden"], [1, "text-center", "py-16", "px-6"], [1, "text-[13px]", "font-semibold", "text-[#b03030]", "mb-3"], [1, "cursor-pointer", "inline-flex", "items-center", "gap-1.5", "rounded-full", "border", "border-[#dde6ed]", "text-[#064d3e]", "text-[11px]", "font-semibold", "px-4", "py-2", "hover:bg-[#f4f7f9]", "transition-colors"]], template: function AccessControl_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "div", 0)(1, "div", 1)(2, "div")(3, "div", 2);
      \u0275\u0275text(4, "SYSTEM SECURITY");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(5, "h1", 3);
      \u0275\u0275text(6, "Access Control");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(7, "p", 4);
      \u0275\u0275text(8, "Manage user roles, admin permissions, and system access logs.");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(9, "button", 5);
      \u0275\u0275namespaceSVG();
      \u0275\u0275domElementStart(10, "svg", 6);
      \u0275\u0275domElement(11, "path", 7)(12, "circle", 8)(13, "line", 9)(14, "line", 10);
      \u0275\u0275domElementEnd();
      \u0275\u0275text(15, " Add Admin User ");
      \u0275\u0275domElementEnd()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275domElementStart(16, "div", 11)(17, "div", 12)(18, "div", 13)(19, "h3", 14);
      \u0275\u0275text(20, "TOTAL USERS");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(21, "span", 15);
      \u0275\u0275namespaceSVG();
      \u0275\u0275domElementStart(22, "svg", 6);
      \u0275\u0275domElement(23, "path", 16)(24, "circle", 17)(25, "path", 18)(26, "path", 19);
      \u0275\u0275domElementEnd()()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275domElementStart(27, "div", 20);
      \u0275\u0275text(28, "0");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(29, "p", 21);
      \u0275\u0275text(30, "Registered accounts");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(31, "div", 12)(32, "div", 13)(33, "h3", 14);
      \u0275\u0275text(34, "ADMINISTRATORS");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(35, "span", 22);
      \u0275\u0275namespaceSVG();
      \u0275\u0275domElementStart(36, "svg", 6);
      \u0275\u0275domElement(37, "path", 23);
      \u0275\u0275domElementEnd()()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275domElementStart(38, "div", 20);
      \u0275\u0275text(39, "0");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(40, "p", 21);
      \u0275\u0275text(41, "Privileged accounts");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(42, "div", 12)(43, "div", 13)(44, "h3", 14);
      \u0275\u0275text(45, "ACTIVE SESSIONS");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(46, "span", 22);
      \u0275\u0275namespaceSVG();
      \u0275\u0275domElementStart(47, "svg", 6);
      \u0275\u0275domElement(48, "path", 24)(49, "polyline", 25)(50, "line", 26);
      \u0275\u0275domElementEnd()()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275domElementStart(51, "div", 20);
      \u0275\u0275text(52, "0");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(53, "p", 21);
      \u0275\u0275text(54, "Currently online");
      \u0275\u0275domElementEnd()()();
      \u0275\u0275domElementStart(55, "div", 27)(56, "div", 28);
      \u0275\u0275namespaceSVG();
      \u0275\u0275domElementStart(57, "svg", 29);
      \u0275\u0275domElement(58, "circle", 30)(59, "path", 31);
      \u0275\u0275domElementEnd();
      \u0275\u0275namespaceHTML();
      \u0275\u0275domElement(60, "input", 32);
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(61, "div", 33)(62, "select", 34)(63, "option");
      \u0275\u0275text(64, "Role: All roles");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(65, "option");
      \u0275\u0275text(66, "Super Admin");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(67, "option");
      \u0275\u0275text(68, "Admin");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(69, "option");
      \u0275\u0275text(70, "Moderator");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(71, "option");
      \u0275\u0275text(72, "User");
      \u0275\u0275domElementEnd()();
      \u0275\u0275namespaceSVG();
      \u0275\u0275domElementStart(73, "svg", 35);
      \u0275\u0275domElement(74, "polyline", 36);
      \u0275\u0275domElementEnd()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275domElementStart(75, "div", 33)(76, "select", 34)(77, "option");
      \u0275\u0275text(78, "Status: All status");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(79, "option");
      \u0275\u0275text(80, "Active");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(81, "option");
      \u0275\u0275text(82, "Suspended");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(83, "option");
      \u0275\u0275text(84, "Pending");
      \u0275\u0275domElementEnd()();
      \u0275\u0275namespaceSVG();
      \u0275\u0275domElementStart(85, "svg", 35);
      \u0275\u0275domElement(86, "polyline", 36);
      \u0275\u0275domElementEnd()()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275domElementStart(87, "div", 37)(88, "div", 38)(89, "div", 14);
      \u0275\u0275text(90, "USER & EMAIL");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(91, "div", 14);
      \u0275\u0275text(92, "ROLE");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(93, "div", 14);
      \u0275\u0275text(94, "STATUS");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(95, "div", 14);
      \u0275\u0275text(96, "LAST LOGIN");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(97, "div", 14);
      \u0275\u0275text(98, "CREATED");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(99, "div", 14);
      \u0275\u0275text(100, "ACTIONS");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(101, "div", 39)(102, "p", 40);
      \u0275\u0275text(103, "The user access request could not be completed.");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(104, "button", 41);
      \u0275\u0275text(105, "Retry");
      \u0275\u0275domElementEnd()()()();
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AccessControl, [{
    type: Component,
    args: [{ selector: "app-access-control", standalone: true, imports: [], template: '<div class="px-4 sm:px-6 pt-6 pb-10 max-[760px]:px-3 max-[480px]:px-2.5">\n  <!-- Header -->\n  <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">\n    <div>\n      <div class="text-[10px] font-bold tracking-[.08em] text-[#087457] mb-1">SYSTEM SECURITY</div>\n      <h1 class="text-[28px] font-extrabold text-[#143d35] leading-[1.15] tracking-[-.03em] mb-2">Access Control</h1>\n      <p class="text-[13px] text-[#687776] leading-[1.4]">Manage user roles, admin permissions, and system access logs.</p>\n    </div>\n    <button class="cursor-pointer inline-flex items-center gap-2 rounded-lg bg-[#075340] text-white text-[12px] font-semibold px-4 py-2.5 shadow-[0_2px_6px_rgb(7_83_64/20%)] hover:bg-[#064d3e] transition-colors shrink-0">\n      <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>\n      Add Admin User\n    </button>\n  </div>\n\n  <!-- Metrics cards -->\n  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">\n    <!-- Total users -->\n    <div class="rounded-2xl bg-white border border-[#e8efef] shadow-[0_2px_10px_rgb(25_51_62/3%)] p-5">\n      <div class="flex items-center justify-between mb-4">\n        <h3 class="text-[11px] font-bold tracking-[.06em] text-[#485756]">TOTAL USERS</h3>\n        <span class="w-8 h-8 rounded-full bg-[#f0f2f4] text-[#687776] flex items-center justify-center">\n          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>\n        </span>\n      </div>\n      <div class="text-[32px] font-extrabold text-[#143d35] leading-none mb-2">0</div>\n      <p class="text-[11px] text-[#788582]">Registered accounts</p>\n    </div>\n\n    <!-- Active administrators -->\n    <div class="rounded-2xl bg-white border border-[#e8efef] shadow-[0_2px_10px_rgb(25_51_62/3%)] p-5">\n      <div class="flex items-center justify-between mb-4">\n        <h3 class="text-[11px] font-bold tracking-[.06em] text-[#485756]">ADMINISTRATORS</h3>\n        <span class="w-8 h-8 rounded-full bg-[#e6f3ec] text-[#087457] flex items-center justify-center">\n          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>\n        </span>\n      </div>\n      <div class="text-[32px] font-extrabold text-[#143d35] leading-none mb-2">0</div>\n      <p class="text-[11px] text-[#788582]">Privileged accounts</p>\n    </div>\n\n    <!-- Active sessions -->\n    <div class="rounded-2xl bg-white border border-[#e8efef] shadow-[0_2px_10px_rgb(25_51_62/3%)] p-5">\n      <div class="flex items-center justify-between mb-4">\n        <h3 class="text-[11px] font-bold tracking-[.06em] text-[#485756]">ACTIVE SESSIONS</h3>\n        <span class="w-8 h-8 rounded-full bg-[#e6f3ec] text-[#087457] flex items-center justify-center">\n          <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg>\n        </span>\n      </div>\n      <div class="text-[32px] font-extrabold text-[#143d35] leading-none mb-2">0</div>\n      <p class="text-[11px] text-[#788582]">Currently online</p>\n    </div>\n  </div>\n\n  <!-- Search and filters bar -->\n  <div class="flex flex-col sm:flex-row gap-3 mb-5">\n    <div class="relative flex-1">\n      <svg class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#687776]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>\n      <input \n        type="text" \n        placeholder="Search user name, email, or role..." \n        class="w-full pl-10 pr-4 py-2.5 rounded-lg border border-[#dde6ed] bg-white text-[13px] text-[#172a2a] placeholder:text-[#9ba8a8] focus:outline-none focus:border-[#087457] focus:ring-1 focus:ring-[#087457]"\n      />\n    </div>\n    <div class="relative sm:w-[160px]">\n      <select class="cursor-pointer w-full appearance-none pl-3 pr-9 py-2.5 rounded-lg border border-[#dde6ed] bg-white text-[13px] text-[#172a2a] focus:outline-none focus:border-[#087457] focus:ring-1 focus:ring-[#087457]">\n        <option>Role: All roles</option>\n        <option>Super Admin</option>\n        <option>Admin</option>\n        <option>Moderator</option>\n        <option>User</option>\n      </select>\n      <svg class="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#687776] pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>\n    </div>\n    <div class="relative sm:w-[160px]">\n      <select class="cursor-pointer w-full appearance-none pl-3 pr-9 py-2.5 rounded-lg border border-[#dde6ed] bg-white text-[13px] text-[#172a2a] focus:outline-none focus:border-[#087457] focus:ring-1 focus:ring-[#087457]">\n        <option>Status: All status</option>\n        <option>Active</option>\n        <option>Suspended</option>\n        <option>Pending</option>\n      </select>\n      <svg class="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#687776] pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>\n    </div>\n  </div>\n\n  <!-- Table -->\n  <div class="rounded-2xl bg-white border border-[#e8efef] shadow-[0_2px_10px_rgb(25_51_62/3%)] overflow-hidden">\n    <!-- Table header -->\n    <div class="grid grid-cols-[2fr_1.5fr_1fr_1fr_1fr_100px] gap-4 px-6 py-3.5 bg-[#f8fafb] border-b border-[#e8efef] max-[1000px]:hidden">\n      <div class="text-[11px] font-bold tracking-[.06em] text-[#485756]">USER & EMAIL</div>\n      <div class="text-[11px] font-bold tracking-[.06em] text-[#485756]">ROLE</div>\n      <div class="text-[11px] font-bold tracking-[.06em] text-[#485756]">STATUS</div>\n      <div class="text-[11px] font-bold tracking-[.06em] text-[#485756]">LAST LOGIN</div>\n      <div class="text-[11px] font-bold tracking-[.06em] text-[#485756]">CREATED</div>\n      <div class="text-[11px] font-bold tracking-[.06em] text-[#485756]">ACTIONS</div>\n    </div>\n\n    <!-- Empty state / Error -->\n    <div class="text-center py-16 px-6">\n      <p class="text-[13px] font-semibold text-[#b03030] mb-3">The user access request could not be completed.</p>\n      <button class="cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-[#dde6ed] text-[#064d3e] text-[11px] font-semibold px-4 py-2 hover:bg-[#f4f7f9] transition-colors">Retry</button>\n    </div>\n  </div>\n</div>\n' }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AccessControl, { className: "AccessControl", filePath: "src/app/features/admin/access-control/pages/access-control/access-control.ts", lineNumber: 10 });
})();
export {
  AccessControl
};
//# sourceMappingURL=chunk-MUDYI546.js.map
