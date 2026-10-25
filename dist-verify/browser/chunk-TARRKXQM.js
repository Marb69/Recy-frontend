import {
  RouterLink,
  RouterLinkActive,
  RouterOutlet
} from "./chunk-D2W3YCTZ.js";
import {
  BehaviorSubject,
  Component,
  HostListener,
  Injectable,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵresetView,
  ɵɵresolveDocument,
  ɵɵrestoreView,
  ɵɵtext
} from "./chunk-INBR2VCD.js";
import "./chunk-VUJOFXKG.js";

// src/app/shared/services/sidebar-state.service.ts
var SidebarStateService = class _SidebarStateService {
  open$ = new BehaviorSubject(false);
  isOpen = this.open$.asObservable();
  toggle() {
    this.open$.next(!this.open$.value);
  }
  openSidebar() {
    this.open$.next(true);
  }
  closeSidebar() {
    this.open$.next(false);
  }
  static \u0275fac = function SidebarStateService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _SidebarStateService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _SidebarStateService, factory: _SidebarStateService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SidebarStateService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

// src/app/shared/layout/admin-layout/admin-sidebar/admin-sidebar.ts
var _c0 = () => ({ exact: true });
var AdminSidebar = class _AdminSidebar {
  sidebarState;
  isOpen = false;
  sub;
  constructor(sidebarState) {
    this.sidebarState = sidebarState;
    this.sub = this.sidebarState.isOpen.subscribe((open) => {
      this.isOpen = open;
      if (open) {
        document.body.classList.add("overflow-hidden");
      } else {
        document.body.classList.remove("overflow-hidden");
      }
    });
  }
  toggle() {
    this.sidebarState.toggle();
  }
  close() {
    this.sidebarState.closeSidebar();
  }
  onEscape() {
    if (this.isOpen)
      this.close();
  }
  ngOnDestroy() {
    this.sub.unsubscribe();
    document.body.classList.remove("overflow-hidden");
  }
  static \u0275fac = function AdminSidebar_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminSidebar)(\u0275\u0275directiveInject(SidebarStateService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminSidebar, selectors: [["app-admin-sidebar"]], hostBindings: function AdminSidebar_HostBindings(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275listener("keydown.escape", function AdminSidebar_keydown_escape_HostBindingHandler() {
        return ctx.onEscape();
      }, \u0275\u0275resolveDocument);
    }
  }, decls: 71, vars: 4, consts: [[1, "sticky", "top-0", "flex", "h-screen", "min-h-155", "flex-col", "border-r", "border-[#e6edf1]", "bg-[#eef3f7]", "px-3.5", "pt-5.5", "pb-4.5", "text-[#172a2a]", "overflow-y-auto"], ["type", "button", "aria-label", "Close menu", 1, "max-[760px]:flex", "hidden", "absolute", "top-3", "right-3", "w-8", "h-8", "rounded-full", "bg-white/90", "text-[#173f36]", "items-center", "justify-center", "shadow-sm", "z-20", "hover:bg-white", 3, "click"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2.5", 1, "w-4", "h-4"], ["d", "M18 6 6 18M6 6l12 12"], ["routerLink", "/admin/overview", "aria-label", "RecyLens admin home", 1, "mb-4.75", "flex", "items-center", "gap-2.25", "px-1.25", "text-[#143d35]", "no-underline"], ["aria-hidden", "true", 1, "brand-mark"], ["viewBox", "0 0 24 24", "fill", "none", 1, "h-5.5", "w-5.5"], ["d", "M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3"], ["cx", "12", "cy", "12", "r", "2.2"], [1, "text-lg", "font-bold", "leading-[1.15]"], [1, "mt-0.75", "block", "text-[10px]", "font-semibold", "tracking-wider", "text-[#687776]"], [1, "mb-2.25", "px-1.5", "text-[10px]", "font-bold", "tracking-[.08em]", "text-[#71807f]"], ["aria-label", "Admin navigation", 1, "grid", "gap-1", "max-[760px]:h-auto", "max-[760px]:w-full", "max-[760px]:grid-cols-1", "max-[760px]:gap-1"], ["routerLink", "/admin/overview", "routerLinkActive", "active", 1, "group", "flex", "min-h-10.75", "items-center", "gap-2.5", "rounded-lg", "px-2.5", "text-[13px]", "font-medium", "text-[#485756]", "no-underline", "transition-colors", "duration-150", "hover:bg-[#e2ebe9]", "hover:text-[#064d3e]", "[&.active]:bg-[#075340]", "[&.active]:text-white", "[&.active]:font-semibold", "max-[760px]:flex-row", "max-[760px]:items-center", "max-[760px]:gap-2.5", "max-[760px]:rounded-lg", "max-[760px]:px-2.5", "max-[760px]:py-2.5", "max-[760px]:text-[13px]", "max-[760px]:leading-[1.3]", "max-[760px]:text-left", "max-[760px]:text-[#485756]", "max-[760px]:[&.active]:bg-[#075340]", "max-[760px]:[&.active]:text-white", "max-[760px]:[&.active]:font-semibold", 3, "click", "routerLinkActiveOptions"], ["viewBox", "0 0 24 24", "aria-hidden", "true", 1, "h-4", "w-4", "shrink-0", "fill-none", "text-[#6c7c7a]", "stroke-current", "[stroke-linecap:round]", "[stroke-linejoin:round]", "stroke-[1.8]", "group-[.active]:text-white", "max-[760px]:h-4", "max-[760px]:w-4", "max-[760px]:group-[.active]:text-white"], ["x", "4", "y", "4", "width", "6", "height", "6"], ["x", "14", "y", "4", "width", "6", "height", "6"], ["x", "4", "y", "14", "width", "6", "height", "6"], ["x", "14", "y", "14", "width", "6", "height", "6"], ["routerLink", "/admin/materials", "routerLinkActive", "active", 1, "group", "flex", "min-h-10.75", "items-center", "gap-2.5", "rounded-lg", "px-2.5", "text-[13px]", "font-medium", "text-[#485756]", "no-underline", "transition-colors", "duration-150", "hover:bg-[#e2ebe9]", "hover:text-[#064d3e]", "[&.active]:bg-[#075340]", "[&.active]:text-white", "[&.active]:font-semibold", "max-[760px]:flex-row", "max-[760px]:items-center", "max-[760px]:gap-2.5", "max-[760px]:rounded-lg", "max-[760px]:px-2.5", "max-[760px]:py-2.5", "max-[760px]:text-[13px]", "max-[760px]:leading-[1.3]", "max-[760px]:text-left", "max-[760px]:text-[#485756]", "max-[760px]:[&.active]:bg-[#075340]", "max-[760px]:[&.active]:text-white", "max-[760px]:[&.active]:font-semibold", 3, "click"], ["d", "m12 3 9 6-9 6-9-6 9-6Z"], ["d", "m3 14 9 6 9-6"], ["routerLink", "/admin/junkshops", "routerLinkActive", "active", 1, "group", "flex", "min-h-10.75", "items-center", "gap-2.5", "rounded-lg", "px-2.5", "text-[13px]", "font-medium", "text-[#485756]", "no-underline", "transition-colors", "duration-150", "hover:bg-[#e2ebe9]", "hover:text-[#064d3e]", "[&.active]:bg-[#075340]", "[&.active]:text-white", "[&.active]:font-semibold", "max-[760px]:flex-row", "max-[760px]:items-center", "max-[760px]:gap-2.5", "max-[760px]:rounded-lg", "max-[760px]:px-2.5", "max-[760px]:py-2.5", "max-[760px]:text-[13px]", "max-[760px]:leading-[1.3]", "max-[760px]:text-left", "max-[760px]:text-[#485756]", "max-[760px]:[&.active]:bg-[#075340]", "max-[760px]:[&.active]:text-white", "max-[760px]:[&.active]:font-semibold", 3, "click"], ["d", "M4 10h16v10H4zM3 10l2-6h14l2 6"], ["d", "M3 10a2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0"], ["d", "M9 20v-5h6v5"], ["routerLink", "/admin/buying-prices", "routerLinkActive", "active", 1, "group", "flex", "min-h-10.75", "items-center", "gap-2.5", "rounded-lg", "px-2.5", "text-[13px]", "font-medium", "text-[#485756]", "no-underline", "transition-colors", "duration-150", "hover:bg-[#e2ebe9]", "hover:text-[#064d3e]", "[&.active]:bg-[#075340]", "[&.active]:text-white", "[&.active]:font-semibold", "max-[760px]:flex-row", "max-[760px]:items-center", "max-[760px]:gap-2.5", "max-[760px]:rounded-lg", "max-[760px]:px-2.5", "max-[760px]:py-2.5", "max-[760px]:text-[13px]", "max-[760px]:leading-[1.3]", "max-[760px]:text-left", "max-[760px]:text-[#485756]", "max-[760px]:[&.active]:bg-[#075340]", "max-[760px]:[&.active]:text-white", "max-[760px]:[&.active]:font-semibold", 3, "click"], ["x", "3", "y", "6", "width", "18", "height", "13", "rx", "2"], ["d", "M7 6V4h10v2M3 10h4"], ["cx", "13", "cy", "12.5", "r", "3.2"], ["d", "M17 15h1"], ["routerLink", "/admin/access-control", "routerLinkActive", "active", 1, "group", "flex", "min-h-10.75", "items-center", "gap-2.5", "rounded-lg", "px-2.5", "text-[13px]", "font-medium", "text-[#485756]", "no-underline", "transition-colors", "duration-150", "hover:bg-[#e2ebe9]", "hover:text-[#064d3e]", "[&.active]:bg-[#075340]", "[&.active]:text-white", "[&.active]:font-semibold", "max-[760px]:flex-row", "max-[760px]:items-center", "max-[760px]:gap-2.5", "max-[760px]:rounded-lg", "max-[760px]:px-2.5", "max-[760px]:py-2.5", "max-[760px]:text-[13px]", "max-[760px]:leading-[1.3]", "max-[760px]:text-left", "max-[760px]:text-[#485756]", "max-[760px]:[&.active]:bg-[#075340]", "max-[760px]:[&.active]:text-white", "max-[760px]:[&.active]:font-semibold", 3, "click"], ["d", "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"], ["d", "M9 12l2 2 4-4"], ["routerLink", "/admin/audit", "routerLinkActive", "active", 1, "group", "flex", "min-h-10.75", "items-center", "gap-2.5", "rounded-lg", "px-2.5", "text-[13px]", "font-medium", "text-[#485756]", "no-underline", "transition-colors", "duration-150", "hover:bg-[#e2ebe9]", "hover:text-[#064d3e]", "[&.active]:bg-[#075340]", "[&.active]:text-white", "[&.active]:font-semibold", "max-[760px]:flex-row", "max-[760px]:items-center", "max-[760px]:gap-2.5", "max-[760px]:rounded-lg", "max-[760px]:px-2.5", "max-[760px]:py-2.5", "max-[760px]:text-[13px]", "max-[760px]:leading-[1.3]", "max-[760px]:text-left", "max-[760px]:text-[#485756]", "max-[760px]:[&.active]:bg-[#075340]", "max-[760px]:[&.active]:text-white", "max-[760px]:[&.active]:font-semibold", 3, "click"], ["d", "M12 3 20 6v6c0 5-3.4 8-8 10-4.6-2-8-5-8-10V6l8-3Z"], ["d", "m9 12 2 2 4-4"], ["routerLink", "/admin/settings", "routerLinkActive", "active", 1, "group", "flex", "min-h-10.75", "items-center", "gap-2.5", "rounded-lg", "px-2.5", "text-[13px]", "font-medium", "text-[#485756]", "no-underline", "transition-colors", "duration-150", "hover:bg-[#e2ebe9]", "hover:text-[#064d3e]", "[&.active]:bg-[#075340]", "[&.active]:text-white", "[&.active]:font-semibold", "max-[760px]:flex-row", "max-[760px]:items-center", "max-[760px]:gap-2.5", "max-[760px]:rounded-lg", "max-[760px]:px-2.5", "max-[760px]:py-2.5", "max-[760px]:text-[13px]", "max-[760px]:leading-[1.3]", "max-[760px]:text-left", "max-[760px]:text-[#485756]", "max-[760px]:[&.active]:bg-[#075340]", "max-[760px]:[&.active]:text-white", "max-[760px]:[&.active]:font-semibold", 3, "click"], ["d", "M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z"], ["d", "m19.4 15 .1.1 1.3 1-1.5 2.6-1.6-.6a8 8 0 0 1-1.7 1l-.3 1.7h-3l-.3-1.7a8 8 0 0 1-1.7-1l-1.6.6-1.5-2.6 1.3-1a7 7 0 0 1 0-2l-1.3-1 1.5-2.6 1.6.6a8 8 0 0 1 1.7-1l.3-1.7h3l.3 1.7a8 8 0 0 1 1.7 1l1.6-.6 1.5 2.6-1.3 1a7 7 0 0 1-.1 1.9Z", "transform", "translate(-1.5 -1.5)"], [1, "mt-auto", "rounded-lg", "border", "border-[#e1e9ed]", "bg-[#f4f7f9]", "px-2.75", "py-3.25"], [1, "flex", "items-center", "justify-between", "gap-1", "text-[10px]"], [1, "font-bold", "text-[#53615f]"], [1, "text-[10px]", "text-[#06755b]"], [1, "mt-1.5", "text-[11px]", "leading-[1.4]", "text-[#687776]"]], template: function AdminSidebar_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "aside", 0)(1, "button", 1);
      \u0275\u0275listener("click", function AdminSidebar_Template_button_click_1_listener() {
        return ctx.close();
      });
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(2, "svg", 2);
      \u0275\u0275element(3, "path", 3);
      \u0275\u0275elementEnd()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(4, "a", 4)(5, "span", 5);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(6, "svg", 6);
      \u0275\u0275element(7, "path", 7)(8, "circle", 8);
      \u0275\u0275elementEnd()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(9, "span", 9);
      \u0275\u0275text(10, " RecyLens ");
      \u0275\u0275elementStart(11, "small", 10);
      \u0275\u0275text(12, "ADMIN PORTAL");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(13, "div", 11);
      \u0275\u0275text(14, " OPERATIONS CORE ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "nav", 12)(16, "a", 13);
      \u0275\u0275listener("click", function AdminSidebar_Template_a_click_16_listener() {
        return ctx.close();
      });
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(17, "svg", 14);
      \u0275\u0275element(18, "rect", 15)(19, "rect", 16)(20, "rect", 17)(21, "rect", 18);
      \u0275\u0275elementEnd();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(22, "span");
      \u0275\u0275text(23, "Overview");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(24, "a", 19);
      \u0275\u0275listener("click", function AdminSidebar_Template_a_click_24_listener() {
        return ctx.close();
      });
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(25, "svg", 14);
      \u0275\u0275element(26, "path", 20)(27, "path", 21);
      \u0275\u0275elementEnd();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(28, "span");
      \u0275\u0275text(29, "Material Management");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(30, "a", 22);
      \u0275\u0275listener("click", function AdminSidebar_Template_a_click_30_listener() {
        return ctx.close();
      });
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(31, "svg", 14);
      \u0275\u0275element(32, "path", 23)(33, "path", 24)(34, "path", 25);
      \u0275\u0275elementEnd();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(35, "span");
      \u0275\u0275text(36, "Junkshop Management");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(37, "a", 26);
      \u0275\u0275listener("click", function AdminSidebar_Template_a_click_37_listener() {
        return ctx.close();
      });
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(38, "svg", 14);
      \u0275\u0275element(39, "rect", 27)(40, "path", 28)(41, "circle", 29)(42, "path", 30);
      \u0275\u0275elementEnd();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(43, "span");
      \u0275\u0275text(44, "Buying Price Management");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(45, "a", 31);
      \u0275\u0275listener("click", function AdminSidebar_Template_a_click_45_listener() {
        return ctx.close();
      });
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(46, "svg", 14);
      \u0275\u0275element(47, "path", 32)(48, "path", 33);
      \u0275\u0275elementEnd();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(49, "span");
      \u0275\u0275text(50, "Access Control");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(51, "a", 34);
      \u0275\u0275listener("click", function AdminSidebar_Template_a_click_51_listener() {
        return ctx.close();
      });
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(52, "svg", 14);
      \u0275\u0275element(53, "path", 35)(54, "path", 36);
      \u0275\u0275elementEnd();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(55, "span");
      \u0275\u0275text(56, "Audit & Compliance");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(57, "a", 37);
      \u0275\u0275listener("click", function AdminSidebar_Template_a_click_57_listener() {
        return ctx.close();
      });
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(58, "svg", 14);
      \u0275\u0275element(59, "path", 38)(60, "path", 39);
      \u0275\u0275elementEnd();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(61, "span");
      \u0275\u0275text(62, "System Settings");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(63, "div", 40)(64, "div", 41)(65, "span", 42);
      \u0275\u0275text(66, "MODEL WEIGHTS");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(67, "strong", 43);
      \u0275\u0275text(68, "v3.8 \xB7 BioVision");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(69, "p", 44);
      \u0275\u0275text(70, " Edge inference live across recycling zones. ");
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275classProp("open", ctx.isOpen);
      \u0275\u0275advance(16);
      \u0275\u0275property("routerLinkActiveOptions", \u0275\u0275pureFunction0(3, _c0));
    }
  }, dependencies: [RouterLink, RouterLinkActive], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n}\naside[_ngcontent-%COMP%] {\n  overscroll-behavior: contain;\n}\n@media (max-width: 760px) {\n  aside[_ngcontent-%COMP%] {\n    position: fixed;\n    top: 0;\n    left: 0;\n    z-index: 50;\n    width: min(260px, 85vw);\n    height: 100vh;\n    height: 100dvh;\n    min-height: 0;\n    box-shadow: 4px 0 16px rgb(25 51 62 / 12%);\n    transform: translateX(-100%);\n    visibility: hidden;\n    transition: transform 200ms ease, visibility 0s linear 200ms;\n  }\n  aside.open[_ngcontent-%COMP%] {\n    transform: translateX(0);\n    visibility: visible;\n    transition: transform 200ms ease, visibility 0s linear 0s;\n  }\n}\n/*# sourceMappingURL=admin-sidebar.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminSidebar, [{
    type: Component,
    args: [{ selector: "app-admin-sidebar", imports: [RouterLink, RouterLinkActive], template: '<aside\n  class="sticky top-0 flex h-screen min-h-155 flex-col border-r border-[#e6edf1] bg-[#eef3f7] px-3.5 pt-5.5 pb-4.5 text-[#172a2a] overflow-y-auto"\n  [class.open]="isOpen"\n>\n  <!-- Mobile Close Button -->\n  <button (click)="close()" type="button" aria-label="Close menu" class="max-[760px]:flex hidden absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-[#173f36] items-center justify-center shadow-sm z-20 hover:bg-white">\n    <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 6 6 18M6 6l12 12"/></svg>\n  </button>\n  <a\n    class="mb-4.75 flex items-center gap-2.25 px-1.25 text-[#143d35] no-underline"\n    routerLink="/admin/overview"\n    aria-label="RecyLens admin home"\n  >\n    <span class="brand-mark" aria-hidden="true">\n      <svg class="h-5.5 w-5.5" viewBox="0 0 24 24" fill="none">\n        <path d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3" />\n        <circle cx="12" cy="12" r="2.2" />\n      </svg>\n    </span>\n    <span class="text-lg font-bold leading-[1.15]">\n      RecyLens\n      <small class="mt-0.75 block text-[10px] font-semibold tracking-wider text-[#687776]">ADMIN PORTAL</small>\n    </span>\n  </a>\n\n  <div class="mb-2.25 px-1.5 text-[10px] font-bold tracking-[.08em] text-[#71807f]">\n    OPERATIONS CORE\n  </div>\n  <nav\n    class="grid gap-1 max-[760px]:h-auto max-[760px]:w-full max-[760px]:grid-cols-1 max-[760px]:gap-1"\n    aria-label="Admin navigation"\n  >\n    <a\n      class="group flex min-h-10.75 items-center gap-2.5 rounded-lg px-2.5 text-[13px] font-medium text-[#485756] no-underline transition-colors duration-150 hover:bg-[#e2ebe9] hover:text-[#064d3e] [&.active]:bg-[#075340] [&.active]:text-white [&.active]:font-semibold max-[760px]:flex-row max-[760px]:items-center max-[760px]:gap-2.5 max-[760px]:rounded-lg max-[760px]:px-2.5 max-[760px]:py-2.5 max-[760px]:text-[13px] max-[760px]:leading-[1.3] max-[760px]:text-left max-[760px]:text-[#485756] max-[760px]:[&.active]:bg-[#075340] max-[760px]:[&.active]:text-white max-[760px]:[&.active]:font-semibold"\n      (click)="close()"\n      routerLink="/admin/overview"\n      routerLinkActive="active"\n      [routerLinkActiveOptions]="{ exact: true }"\n    >\n      <svg class="h-4 w-4 shrink-0 fill-none text-[#6c7c7a] stroke-current [stroke-linecap:round] [stroke-linejoin:round] stroke-[1.8] group-[.active]:text-white max-[760px]:h-4 max-[760px]:w-4 max-[760px]:group-[.active]:text-white" viewBox="0 0 24 24" aria-hidden="true">\n        <rect x="4" y="4" width="6" height="6" />\n        <rect x="14" y="4" width="6" height="6" />\n        <rect x="4" y="14" width="6" height="6" />\n        <rect x="14" y="14" width="6" height="6" />\n      </svg>\n      <span>Overview</span>\n    </a>\n    <a\n      class="group flex min-h-10.75 items-center gap-2.5 rounded-lg px-2.5 text-[13px] font-medium text-[#485756] no-underline transition-colors duration-150 hover:bg-[#e2ebe9] hover:text-[#064d3e] [&.active]:bg-[#075340] [&.active]:text-white [&.active]:font-semibold max-[760px]:flex-row max-[760px]:items-center max-[760px]:gap-2.5 max-[760px]:rounded-lg max-[760px]:px-2.5 max-[760px]:py-2.5 max-[760px]:text-[13px] max-[760px]:leading-[1.3] max-[760px]:text-left max-[760px]:text-[#485756] max-[760px]:[&.active]:bg-[#075340] max-[760px]:[&.active]:text-white max-[760px]:[&.active]:font-semibold"\n      (click)="close()"\n      routerLink="/admin/materials"\n      routerLinkActive="active"\n    >\n      <svg class="h-4 w-4 shrink-0 fill-none text-[#6c7c7a] stroke-current [stroke-linecap:round] [stroke-linejoin:round] stroke-[1.8] group-[.active]:text-white max-[760px]:h-4 max-[760px]:w-4 max-[760px]:group-[.active]:text-white" viewBox="0 0 24 24" aria-hidden="true">\n        <path d="m12 3 9 6-9 6-9-6 9-6Z" />\n        <path d="m3 14 9 6 9-6" />\n      </svg>\n      <span>Material Management</span>\n    </a>\n    <a\n      class="group flex min-h-10.75 items-center gap-2.5 rounded-lg px-2.5 text-[13px] font-medium text-[#485756] no-underline transition-colors duration-150 hover:bg-[#e2ebe9] hover:text-[#064d3e] [&.active]:bg-[#075340] [&.active]:text-white [&.active]:font-semibold max-[760px]:flex-row max-[760px]:items-center max-[760px]:gap-2.5 max-[760px]:rounded-lg max-[760px]:px-2.5 max-[760px]:py-2.5 max-[760px]:text-[13px] max-[760px]:leading-[1.3] max-[760px]:text-left max-[760px]:text-[#485756] max-[760px]:[&.active]:bg-[#075340] max-[760px]:[&.active]:text-white max-[760px]:[&.active]:font-semibold"\n      (click)="close()"\n      routerLink="/admin/junkshops"\n      routerLinkActive="active"\n    >\n      <svg class="h-4 w-4 shrink-0 fill-none text-[#6c7c7a] stroke-current [stroke-linecap:round] [stroke-linejoin:round] stroke-[1.8] group-[.active]:text-white max-[760px]:h-4 max-[760px]:w-4 max-[760px]:group-[.active]:text-white" viewBox="0 0 24 24" aria-hidden="true">\n        <path d="M4 10h16v10H4zM3 10l2-6h14l2 6" />\n        <path d="M3 10a2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0" />\n        <path d="M9 20v-5h6v5" />\n      </svg>\n      <span>Junkshop Management</span>\n    </a>\n    <a\n      class="group flex min-h-10.75 items-center gap-2.5 rounded-lg px-2.5 text-[13px] font-medium text-[#485756] no-underline transition-colors duration-150 hover:bg-[#e2ebe9] hover:text-[#064d3e] [&.active]:bg-[#075340] [&.active]:text-white [&.active]:font-semibold max-[760px]:flex-row max-[760px]:items-center max-[760px]:gap-2.5 max-[760px]:rounded-lg max-[760px]:px-2.5 max-[760px]:py-2.5 max-[760px]:text-[13px] max-[760px]:leading-[1.3] max-[760px]:text-left max-[760px]:text-[#485756] max-[760px]:[&.active]:bg-[#075340] max-[760px]:[&.active]:text-white max-[760px]:[&.active]:font-semibold"\n      (click)="close()"\n      routerLink="/admin/buying-prices"\n      routerLinkActive="active"\n    >\n      <svg class="h-4 w-4 shrink-0 fill-none text-[#6c7c7a] stroke-current [stroke-linecap:round] [stroke-linejoin:round] stroke-[1.8] group-[.active]:text-white max-[760px]:h-4 max-[760px]:w-4 max-[760px]:group-[.active]:text-white" viewBox="0 0 24 24" aria-hidden="true">\n        <rect x="3" y="6" width="18" height="13" rx="2" />\n        <path d="M7 6V4h10v2M3 10h4" />\n        <circle cx="13" cy="12.5" r="3.2" />\n        <path d="M17 15h1" />\n      </svg>\n      <span>Buying Price Management</span>\n    </a>\n    <a\n      class="group flex min-h-10.75 items-center gap-2.5 rounded-lg px-2.5 text-[13px] font-medium text-[#485756] no-underline transition-colors duration-150 hover:bg-[#e2ebe9] hover:text-[#064d3e] [&.active]:bg-[#075340] [&.active]:text-white [&.active]:font-semibold max-[760px]:flex-row max-[760px]:items-center max-[760px]:gap-2.5 max-[760px]:rounded-lg max-[760px]:px-2.5 max-[760px]:py-2.5 max-[760px]:text-[13px] max-[760px]:leading-[1.3] max-[760px]:text-left max-[760px]:text-[#485756] max-[760px]:[&.active]:bg-[#075340] max-[760px]:[&.active]:text-white max-[760px]:[&.active]:font-semibold"\n      (click)="close()"\n      routerLink="/admin/access-control"\n      routerLinkActive="active"\n    >\n      <svg class="h-4 w-4 shrink-0 fill-none text-[#6c7c7a] stroke-current [stroke-linecap:round] [stroke-linejoin:round] stroke-[1.8] group-[.active]:text-white max-[760px]:h-4 max-[760px]:w-4 max-[760px]:group-[.active]:text-white" viewBox="0 0 24 24" aria-hidden="true">\n        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />\n        <path d="M9 12l2 2 4-4" />\n      </svg>\n      <span>Access Control</span>\n    </a>\n    <a\n      class="group flex min-h-10.75 items-center gap-2.5 rounded-lg px-2.5 text-[13px] font-medium text-[#485756] no-underline transition-colors duration-150 hover:bg-[#e2ebe9] hover:text-[#064d3e] [&.active]:bg-[#075340] [&.active]:text-white [&.active]:font-semibold max-[760px]:flex-row max-[760px]:items-center max-[760px]:gap-2.5 max-[760px]:rounded-lg max-[760px]:px-2.5 max-[760px]:py-2.5 max-[760px]:text-[13px] max-[760px]:leading-[1.3] max-[760px]:text-left max-[760px]:text-[#485756] max-[760px]:[&.active]:bg-[#075340] max-[760px]:[&.active]:text-white max-[760px]:[&.active]:font-semibold"\n      (click)="close()"\n      routerLink="/admin/audit"\n      routerLinkActive="active"\n    >\n      <svg class="h-4 w-4 shrink-0 fill-none text-[#6c7c7a] stroke-current [stroke-linecap:round] [stroke-linejoin:round] stroke-[1.8] group-[.active]:text-white max-[760px]:h-4 max-[760px]:w-4 max-[760px]:group-[.active]:text-white" viewBox="0 0 24 24" aria-hidden="true">\n        <path d="M12 3 20 6v6c0 5-3.4 8-8 10-4.6-2-8-5-8-10V6l8-3Z" />\n        <path d="m9 12 2 2 4-4" />\n      </svg>\n      <span>Audit &amp; Compliance</span>\n    </a>\n    <a\n      class="group flex min-h-10.75 items-center gap-2.5 rounded-lg px-2.5 text-[13px] font-medium text-[#485756] no-underline transition-colors duration-150 hover:bg-[#e2ebe9] hover:text-[#064d3e] [&.active]:bg-[#075340] [&.active]:text-white [&.active]:font-semibold max-[760px]:flex-row max-[760px]:items-center max-[760px]:gap-2.5 max-[760px]:rounded-lg max-[760px]:px-2.5 max-[760px]:py-2.5 max-[760px]:text-[13px] max-[760px]:leading-[1.3] max-[760px]:text-left max-[760px]:text-[#485756] max-[760px]:[&.active]:bg-[#075340] max-[760px]:[&.active]:text-white max-[760px]:[&.active]:font-semibold"\n      (click)="close()"\n      routerLink="/admin/settings"\n      routerLinkActive="active"\n    >\n      <svg class="h-4 w-4 shrink-0 fill-none text-[#6c7c7a] stroke-current [stroke-linecap:round] [stroke-linejoin:round] stroke-[1.8] group-[.active]:text-white max-[760px]:h-4 max-[760px]:w-4 max-[760px]:group-[.active]:text-white" viewBox="0 0 24 24" aria-hidden="true">\n        <path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z" />\n        <path d="m19.4 15 .1.1 1.3 1-1.5 2.6-1.6-.6a8 8 0 0 1-1.7 1l-.3 1.7h-3l-.3-1.7a8 8 0 0 1-1.7-1l-1.6.6-1.5-2.6 1.3-1a7 7 0 0 1 0-2l-1.3-1 1.5-2.6 1.6.6a8 8 0 0 1 1.7-1l.3-1.7h3l.3 1.7a8 8 0 0 1 1.7 1l1.6-.6 1.5 2.6-1.3 1a7 7 0 0 1-.1 1.9Z" transform="translate(-1.5 -1.5)" />\n      </svg>\n      <span>System Settings</span>\n    </a>\n  </nav>\n\n  <div class="mt-auto rounded-lg border border-[#e1e9ed] bg-[#f4f7f9] px-2.75 py-3.25">\n    <div class="flex items-center justify-between gap-1 text-[10px]">\n      <span class="font-bold text-[#53615f]">MODEL WEIGHTS</span>\n      <strong class="text-[10px] text-[#06755b]">v3.8 \xB7 BioVision</strong>\n    </div>\n    <p class="mt-1.5 text-[11px] leading-[1.4] text-[#687776]">\n      Edge inference live across recycling zones.\n    </p>\n  </div>\n</aside>\n', styles: ["/* src/app/shared/layout/admin-layout/admin-sidebar/admin-sidebar.css */\n:host {\n  display: block;\n}\naside {\n  overscroll-behavior: contain;\n}\n@media (max-width: 760px) {\n  aside {\n    position: fixed;\n    top: 0;\n    left: 0;\n    z-index: 50;\n    width: min(260px, 85vw);\n    height: 100vh;\n    height: 100dvh;\n    min-height: 0;\n    box-shadow: 4px 0 16px rgb(25 51 62 / 12%);\n    transform: translateX(-100%);\n    visibility: hidden;\n    transition: transform 200ms ease, visibility 0s linear 200ms;\n  }\n  aside.open {\n    transform: translateX(0);\n    visibility: visible;\n    transition: transform 200ms ease, visibility 0s linear 0s;\n  }\n}\n/*# sourceMappingURL=admin-sidebar.css.map */\n"] }]
  }], () => [{ type: SidebarStateService }], { onEscape: [{
    type: HostListener,
    args: ["document:keydown.escape"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminSidebar, { className: "AdminSidebar", filePath: "src/app/shared/layout/admin-layout/admin-sidebar/admin-sidebar.ts", lineNumber: 12 });
})();

// src/app/shared/layout/admin-layout/admin-topbar/admin-topbar.ts
function AdminTopbar_Conditional_47_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 40)(1, "button", 41);
    \u0275\u0275listener("click", function AdminTopbar_Conditional_47_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.logout());
    });
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(2, "svg", 42);
    \u0275\u0275element(3, "path", 43)(4, "polyline", 44)(5, "line", 45);
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, " Logout ");
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(7, "div", 46);
    \u0275\u0275listener("click", function AdminTopbar_Conditional_47_Template_div_click_7_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeUserMenu());
    });
    \u0275\u0275elementEnd();
  }
}
var AdminTopbar = class _AdminTopbar {
  sidebarState;
  userMenuOpen = false;
  constructor(sidebarState) {
    this.sidebarState = sidebarState;
  }
  toggleSidebar() {
    this.sidebarState.toggle();
  }
  toggleUserMenu() {
    this.userMenuOpen = !this.userMenuOpen;
  }
  closeUserMenu() {
    this.userMenuOpen = false;
  }
  logout() {
    console.log("Logout triggered");
    this.closeUserMenu();
  }
  static \u0275fac = function AdminTopbar_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminTopbar)(\u0275\u0275directiveInject(SidebarStateService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminTopbar, selectors: [["app-admin-topbar"]], decls: 48, vars: 2, consts: [[1, "sticky", "top-0", "z-30", "flex", "min-h-15.5", "items-center", "gap-3.5", "px-6", "py-2.5", "border-b", "border-[#eaf0f3]", "bg-[rgba(246,246,247,0.94)]", "backdrop-blur-md", "max-[1050px]:gap-2", "max-[1050px]:px-4", "max-[1050px]:py-2.25", "max-[760px]:grid", "max-[760px]:grid-cols-[auto_minmax(84px,1fr)_30px_30px]", "max-[760px]:gap-1.5", "max-[760px]:min-h-15.5", "max-[760px]:px-3.5", "max-[760px]:py-2", "max-[380px]:grid-cols-[auto_minmax(72px,1fr)_27px_27px]", "max-[380px]:gap-1", "max-[380px]:px-1.75", "max-[380px]:py-2", "max-[760px]:bg-[rgb(248_251_253/96%)]"], ["type", "button", "aria-label", "Open menu", 1, "flex", "items-center", "justify-center", "w-8.5", "h-8.5", "rounded-lg", "bg-[#075340]", "text-white", "shrink-0", "max-[760px]:flex", "min-[761px]:hidden", 3, "click"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", 1, "w-4", "h-4"], ["d", "M3 12h18M3 6h18M3 18h18"], ["routerLink", "/admin/overview", "aria-label", "RecyLens admin home", 1, "hidden", "max-[760px]:flex", "min-w-0", "items-center", "gap-1.75", "text-[#173f36]", "font-bold", "leading-[1.1]", "no-underline", "max-[760px]:col-2", "max-[760px]:row-1", "max-[760px]:gap-1.75"], ["aria-hidden", "true", 1, "brand-mark", "flex", "items-center", "justify-center", "w-8.5", "h-8.5", "rounded-[9px]", "text-white", "bg-[#064d3e]", "text-[12px]", "font-extrabold"], ["viewBox", "0 0 24 24", "fill", "none", 1, "w-5.25", "h-5.25", "stroke-current", "stroke-[1.8]", "[stroke-linecap:round]", "[stroke-linejoin:round]"], ["d", "M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3"], ["cx", "12", "cy", "12", "r", "2.2"], [1, "block"], [1, "block", "mb-0.5", "text-[#087457]", "text-[7px]", "font-semibold", "tracking-wider"], [1, "block", "text-[#283a38]", "text-[17px]", "font-semibold"], ["type", "button", 1, "flex", "items-center", "gap-2", "w-53.5", "min-h-9.5", "px-2.5", "py-1.25", "rounded-lg", "bg-[#edf2f5]", "text-[#273837]", "text-[10px]", "text-left", "border-0", "cursor-pointer", "max-[1050px]:w-43.75", "min-[761px]:w-62.5", "min-[761px]:text-[12px]", "max-[760px]:hidden"], ["viewBox", "0 0 24 24", "aria-hidden", "true", 1, "w-3.5", "h-3.5", "text-[#087254]", "shrink-0", "fill-none", "stroke-current", "stroke-[1.8]", "[stroke-linecap:round]", "[stroke-linejoin:round]"], ["d", "M4 20h16M6 20V9l6-5 6 5v11"], ["d", "M9 20v-5h6v5M9 10h.01M15 10h.01"], [1, "hidden", "min-[761px]:inline", "text-[#53625f]", "font-semibold", "truncate"], [1, "inline", "min-[761px]:hidden", "text-[#53625f]", "font-semibold", "truncate"], ["viewBox", "0 0 24 24", "aria-hidden", "true", 1, "w-3.25", "h-3.25", "text-[#74817f]", "ml-auto", "shrink-0", "fill-none", "stroke-current", "stroke-[1.8]", "[stroke-linecap:round]", "[stroke-linejoin:round]"], ["d", "m7 10 5 5 5-5"], [1, "flex", "items-center", "gap-1.5", "px-3", "py-2", "rounded-full", "text-[#087253]", "bg-[#c7f7e8]", "text-[9px]", "font-bold", "whitespace-nowrap", "min-[761px]:text-[11px]", "max-[760px]:hidden"], ["aria-hidden", "true", 1, "w-1.5", "h-1.5", "rounded-full", "bg-[#07996b]", "inline-block"], [1, "flex", "items-center", "gap-2", "flex-1", "min-w-0", "border", "border-[#e2e9ed]", "rounded-lg", "bg-[#f0f4f6]", "text-[#7a8987]", "min-h-9", "mx-1.5", "px-2.5", "py-0", "max-[760px]:hidden"], ["viewBox", "0 0 24 24", "aria-hidden", "true", 1, "w-3.75", "h-3.75", "text-[#667673]", "shrink-0", "fill-none", "stroke-current", "stroke-[1.8]", "[stroke-linecap:round]", "[stroke-linejoin:round]"], ["cx", "10.8", "cy", "10.8", "r", "6.3"], ["d", "m16 16 4 4"], ["type", "search", "placeholder", "Search lots, hubs, materials...", "aria-label", "Search admin portal", 1, "w-full", "min-w-0", "border-0", "outline-0", "bg-transparent", "text-[#263635]", "text-[10px]", "min-[761px]:text-[12px]"], ["type", "button", "aria-label", "Notifications", 1, "relative", "flex", "items-center", "justify-center", "w-8.5", "h-8.5", "rounded-lg", "bg-[#eef2f4]", "text-[#273837]", "border-0", "cursor-pointer", "max-[760px]:w-7.25", "max-[760px]:h-7.25", "max-[760px]:col-3", "max-[760px]:row-1", "max-[760px]:justify-self-end"], ["viewBox", "0 0 24 24", "aria-hidden", "true", 1, "w-3.75", "h-3.75", "text-[#455653]", "shrink-0", "fill-none", "stroke-current", "stroke-[1.8]", "[stroke-linecap:round]", "[stroke-linejoin:round]"], ["d", "M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"], ["d", "M10 21h4"], ["aria-hidden", "true", 1, "absolute", "top-2", "right-2", "w-1.25", "h-1.25", "rounded-full", "bg-[#d94444]"], [1, "relative"], ["type", "button", "aria-label", "User menu", 1, "flex", "items-center", "gap-2", "text-[#273837]", "bg-transparent", "border-0", "font-bold", "text-[9px]", "text-right", "cursor-pointer", "max-[760px]:grid", "max-[760px]:col-4", "max-[760px]:row-1", "max-[760px]:justify-self-end", "min-[761px]:font-[11px]", "hover:opacity-80", "transition-opacity", 3, "click"], [1, "block", "max-[760px]:hidden"], [1, "block", "mt-0.75", "text-[#647371]", "text-[8px]", "font-medium", "min-[761px]:text-[10px]"], ["aria-hidden", "true", 1, "grid", "w-7.25", "h-7.25", "place-items-center", "rounded-full", "text-white", "bg-[#075340]", "max-[760px]:w-6.75", "max-[760px]:h-6.75"], ["viewBox", "0 0 24 24", 1, "w-4.25", "h-4.25", "fill-none", "stroke-current", "stroke-[1.7]", "[stroke-linecap:round]", "[stroke-linejoin:round]"], ["cx", "12", "cy", "8", "r", "3"], ["d", "M5.5 20a6.5 6.5 0 0 1 13 0"], ["role", "menu", "aria-orientation", "vertical", 1, "absolute", "top-full", "right-0", "mt-1.5", "w-48", "rounded-lg", "bg-white", "border", "border-[#e2e9ed]", "shadow-[0_4px_12px_rgb(25_51_62/12%)]", "z-50"], ["role", "menuitem", "type", "button", 1, "w-full", "flex", "items-center", "gap-2.5", "px-4", "py-3", "text-[13px]", "font-medium", "text-[#b03030]", "hover:bg-[#fef2f2]", "transition-colors", "border-0", "cursor-pointer", "text-left", 3, "click"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round", 1, "w-4", "h-4", "shrink-0"], ["d", "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"], ["points", "16 17 21 12 16 7"], ["x1", "21", "y1", "12", "x2", "9", "y2", "12"], ["role", "presentation", 1, "fixed", "inset-0", "z-40", 3, "click"]], template: function AdminTopbar_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "header", 0)(1, "button", 1);
      \u0275\u0275listener("click", function AdminTopbar_Template_button_click_1_listener() {
        return ctx.toggleSidebar();
      });
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(2, "svg", 2);
      \u0275\u0275element(3, "path", 3);
      \u0275\u0275elementEnd()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(4, "a", 4)(5, "span", 5);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(6, "svg", 6);
      \u0275\u0275element(7, "path", 7)(8, "circle", 8);
      \u0275\u0275elementEnd()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(9, "span", 9)(10, "small", 10);
      \u0275\u0275text(11, "RECYLENS");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "strong", 11);
      \u0275\u0275text(13, "Admin");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(14, "button", 12);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(15, "svg", 13);
      \u0275\u0275element(16, "path", 14)(17, "path", 15);
      \u0275\u0275elementEnd();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(18, "span", 16);
      \u0275\u0275text(19, "Austin Metro Circular Network");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "span", 17);
      \u0275\u0275text(21, "Austin Metro");
      \u0275\u0275elementEnd();
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(22, "svg", 18);
      \u0275\u0275element(23, "path", 19);
      \u0275\u0275elementEnd()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(24, "span", 20);
      \u0275\u0275element(25, "i", 21);
      \u0275\u0275text(26, " All 42 Hubs Active ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "label", 22);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(28, "svg", 23);
      \u0275\u0275element(29, "circle", 24)(30, "path", 25);
      \u0275\u0275elementEnd();
      \u0275\u0275namespaceHTML();
      \u0275\u0275element(31, "input", 26);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(32, "button", 27);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(33, "svg", 28);
      \u0275\u0275element(34, "path", 29)(35, "path", 30);
      \u0275\u0275elementEnd();
      \u0275\u0275namespaceHTML();
      \u0275\u0275element(36, "i", 31);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(37, "div", 32)(38, "button", 33);
      \u0275\u0275listener("click", function AdminTopbar_Template_button_click_38_listener() {
        return ctx.toggleUserMenu();
      });
      \u0275\u0275elementStart(39, "span", 34);
      \u0275\u0275text(40, "Marcus H.");
      \u0275\u0275elementStart(41, "small", 35);
      \u0275\u0275text(42, "Resource Recovery Dir.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(43, "span", 36);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(44, "svg", 37);
      \u0275\u0275element(45, "circle", 38)(46, "path", 39);
      \u0275\u0275elementEnd()()();
      \u0275\u0275conditionalCreate(47, AdminTopbar_Conditional_47_Template, 8, 0);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(38);
      \u0275\u0275attribute("aria-expanded", ctx.userMenuOpen);
      \u0275\u0275advance(9);
      \u0275\u0275conditional(ctx.userMenuOpen ? 47 : -1);
    }
  }, dependencies: [RouterLink], styles: ["\n[_nghost-%COMP%] {\n  display: contents;\n}\n[role=menu][_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_slideDown 150ms ease-out;\n}\n@keyframes _ngcontent-%COMP%_slideDown {\n  from {\n    opacity: 0;\n    transform: translateY(-8px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n[role=menuitem][_ngcontent-%COMP%] {\n  transition: background-color 150ms ease, color 150ms ease;\n}\n[role=menuitem][_ngcontent-%COMP%]:hover {\n  background-color: rgb(254 242 242);\n}\n[role=menuitem][_ngcontent-%COMP%]:active {\n  background-color: rgb(254 226 226);\n}\n/*# sourceMappingURL=admin-topbar.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminTopbar, [{
    type: Component,
    args: [{ selector: "app-admin-topbar", imports: [RouterLink], template: '<header class="sticky top-0 z-30 flex min-h-15.5 items-center gap-3.5 px-6 py-2.5 border-b border-[#eaf0f3] bg-[rgba(246,246,247,0.94)] backdrop-blur-md max-[1050px]:gap-2 max-[1050px]:px-4 max-[1050px]:py-2.25 max-[760px]:grid max-[760px]:grid-cols-[auto_minmax(84px,1fr)_30px_30px] max-[760px]:gap-1.5 max-[760px]:min-h-15.5 max-[760px]:px-3.5 max-[760px]:py-2 max-[380px]:grid-cols-[auto_minmax(72px,1fr)_27px_27px] max-[380px]:gap-1 max-[380px]:px-1.75 max-[380px]:py-2 max-[760px]:bg-[rgb(248_251_253/96%)]">\n  <button (click)="toggleSidebar()" type="button" aria-label="Open menu" class="flex items-center justify-center w-8.5 h-8.5 rounded-lg bg-[#075340] text-white shrink-0 max-[760px]:flex min-[761px]:hidden">\n    <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12h18M3 6h18M3 18h18"/></svg>\n  </button>\n\n  <a class="hidden max-[760px]:flex min-w-0 items-center gap-1.75 text-[#173f36] font-bold leading-[1.1] no-underline max-[760px]:col-2 max-[760px]:row-1 max-[760px]:gap-1.75" routerLink="/admin/overview" aria-label="RecyLens admin home">\n    <span class="brand-mark flex items-center justify-center w-8.5 h-8.5 rounded-[9px] text-white bg-[#064d3e] text-[12px] font-extrabold" aria-hidden="true">\n      <svg viewBox="0 0 24 24" fill="none" class="w-5.25 h-5.25 stroke-current stroke-[1.8] [stroke-linecap:round] [stroke-linejoin:round]">\n        <path d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3" />\n        <circle cx="12" cy="12" r="2.2" />\n      </svg>\n    </span>\n    <span class="block">\n      <small class="block mb-0.5 text-[#087457] text-[7px] font-semibold tracking-wider">RECYLENS</small>\n      <strong class="block text-[#283a38] text-[17px] font-semibold">Admin</strong>\n    </span>\n  </a>\n\n  <button class="flex items-center gap-2 w-53.5 min-h-9.5 px-2.5 py-1.25 rounded-lg bg-[#edf2f5] text-[#273837] text-[10px] text-left border-0 cursor-pointer max-[1050px]:w-43.75 min-[761px]:w-62.5 min-[761px]:text-[12px] max-[760px]:hidden" type="button">\n    <svg class="w-3.5 h-3.5 text-[#087254] shrink-0 fill-none stroke-current stroke-[1.8] [stroke-linecap:round] [stroke-linejoin:round]" viewBox="0 0 24 24" aria-hidden="true">\n      <path d="M4 20h16M6 20V9l6-5 6 5v11" />\n      <path d="M9 20v-5h6v5M9 10h.01M15 10h.01" />\n    </svg>\n    <span class="hidden min-[761px]:inline text-[#53625f] font-semibold truncate">Austin Metro Circular Network</span>\n    <span class="inline min-[761px]:hidden text-[#53625f] font-semibold truncate">Austin Metro</span>\n    <svg class="w-3.25 h-3.25 text-[#74817f] ml-auto shrink-0 fill-none stroke-current stroke-[1.8] [stroke-linecap:round] [stroke-linejoin:round]" viewBox="0 0 24 24" aria-hidden="true">\n      <path d="m7 10 5 5 5-5" />\n    </svg>\n  </button>\n\n  <span class="flex items-center gap-1.5 px-3 py-2 rounded-full text-[#087253] bg-[#c7f7e8] text-[9px] font-bold whitespace-nowrap min-[761px]:text-[11px] max-[760px]:hidden">\n    <i class="w-1.5 h-1.5 rounded-full bg-[#07996b] inline-block" aria-hidden="true"></i>\n    All 42 Hubs Active\n  </span>\n\n  <label class="flex items-center gap-2 flex-1 min-w-0 border border-[#e2e9ed] rounded-lg bg-[#f0f4f6] text-[#7a8987] min-h-9 mx-1.5 px-2.5 py-0 max-[760px]:hidden">\n    <svg class="w-3.75 h-3.75 text-[#667673] shrink-0 fill-none stroke-current stroke-[1.8] [stroke-linecap:round] [stroke-linejoin:round]" viewBox="0 0 24 24" aria-hidden="true">\n      <circle cx="10.8" cy="10.8" r="6.3" />\n      <path d="m16 16 4 4" />\n    </svg>\n    <input type="search" placeholder="Search lots, hubs, materials..." aria-label="Search admin portal" class="w-full min-w-0 border-0 outline-0 bg-transparent text-[#263635] text-[10px] min-[761px]:text-[12px]" />\n  </label>\n\n  <button class="relative flex items-center justify-center w-8.5 h-8.5 rounded-lg bg-[#eef2f4] text-[#273837] border-0 cursor-pointer max-[760px]:w-7.25 max-[760px]:h-7.25 max-[760px]:col-3 max-[760px]:row-1 max-[760px]:justify-self-end" type="button" aria-label="Notifications">\n    <svg class="w-3.75 h-3.75 text-[#455653] shrink-0 fill-none stroke-current stroke-[1.8] [stroke-linecap:round] [stroke-linejoin:round]" viewBox="0 0 24 24" aria-hidden="true">\n      <path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />\n      <path d="M10 21h4" />\n    </svg>\n    <i class="absolute top-2 right-2 w-1.25 h-1.25 rounded-full bg-[#d94444]" aria-hidden="true"></i>\n  </button>\n\n  <div class="relative">\n    <button (click)="toggleUserMenu()" class="flex items-center gap-2 text-[#273837] bg-transparent border-0 font-bold text-[9px] text-right cursor-pointer max-[760px]:grid max-[760px]:col-4 max-[760px]:row-1 max-[760px]:justify-self-end min-[761px]:font-[11px] hover:opacity-80 transition-opacity" type="button" aria-label="User menu" [attr.aria-expanded]="userMenuOpen">\n      <span class="block max-[760px]:hidden">Marcus H.<small class="block mt-0.75 text-[#647371] text-[8px] font-medium min-[761px]:text-[10px]">Resource Recovery Dir.</small></span>\n      <span class="grid w-7.25 h-7.25 place-items-center rounded-full text-white bg-[#075340] max-[760px]:w-6.75 max-[760px]:h-6.75" aria-hidden="true">\n        <svg viewBox="0 0 24 24" class="w-4.25 h-4.25 fill-none stroke-current stroke-[1.7] [stroke-linecap:round] [stroke-linejoin:round]">\n          <circle cx="12" cy="8" r="3" />\n          <path d="M5.5 20a6.5 6.5 0 0 1 13 0" />\n        </svg>\n      </span>\n    </button>\n\n    <!-- User dropdown menu -->\n    @if (userMenuOpen) {\n      <div class="absolute top-full right-0 mt-1.5 w-48 rounded-lg bg-white border border-[#e2e9ed] shadow-[0_4px_12px_rgb(25_51_62/12%)] z-50" role="menu" aria-orientation="vertical">\n        <button (click)="logout()" class="w-full flex items-center gap-2.5 px-4 py-3 text-[13px] font-medium text-[#b03030] hover:bg-[#fef2f2] transition-colors border-0 cursor-pointer text-left" role="menuitem" type="button">\n          <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">\n            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />\n            <polyline points="16 17 21 12 16 7" />\n            <line x1="21" y1="12" x2="9" y2="12" />\n          </svg>\n          Logout\n        </button>\n      </div>\n\n      <!-- Close menu when clicking outside -->\n      <div (click)="closeUserMenu()" class="fixed inset-0 z-40" role="presentation"></div>\n    }\n  </div>\n</header>\n', styles: ["/* src/app/shared/layout/admin-layout/admin-topbar/admin-topbar.css */\n:host {\n  display: contents;\n}\n[role=menu] {\n  animation: slideDown 150ms ease-out;\n}\n@keyframes slideDown {\n  from {\n    opacity: 0;\n    transform: translateY(-8px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n[role=menuitem] {\n  transition: background-color 150ms ease, color 150ms ease;\n}\n[role=menuitem]:hover {\n  background-color: rgb(254 242 242);\n}\n[role=menuitem]:active {\n  background-color: rgb(254 226 226);\n}\n/*# sourceMappingURL=admin-topbar.css.map */\n"] }]
  }], () => [{ type: SidebarStateService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminTopbar, { className: "AdminTopbar", filePath: "src/app/shared/layout/admin-layout/admin-topbar/admin-topbar.ts", lineNumber: 11 });
})();

// src/app/shared/layout/admin-layout/admin-root-layout/admin-root-layout.ts
function AdminRootLayout_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275listener("click", function AdminRootLayout_Conditional_1_Template_div_click_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeSidebar());
    });
    \u0275\u0275elementEnd();
  }
}
var AdminRootLayout = class _AdminRootLayout {
  sidebarState;
  sidebarOpen = false;
  constructor(sidebarState) {
    this.sidebarState = sidebarState;
    this.sidebarState.isOpen.subscribe((open) => {
      this.sidebarOpen = open;
    });
  }
  closeSidebar() {
    this.sidebarState.closeSidebar();
  }
  static \u0275fac = function AdminRootLayout_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _AdminRootLayout)(\u0275\u0275directiveInject(SidebarStateService));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AdminRootLayout, selectors: [["app-admin-root-layout"]], decls: 7, vars: 1, consts: [[1, "grid", "min-h-screen", "grid-cols-[248px_minmax(0,1fr)]", "bg-[#f4f8fb]", "text-[#172a2a]", "max-[1050px]:grid-cols-[205px_minmax(0,1fr)]", "max-[760px]:block"], ["role", "presentation", 1, "admin-backdrop"], [1, "min-w-0"], [1, "mx-auto", "box-border", "w-full", "max-w-[1600px]", "px-6", "pt-6", "pb-[var(--admin-content-bottom-space)]", "max-[1050px]:px-[18px]", "max-[1050px]:pt-[18px]", "max-[760px]:min-w-0", "max-[760px]:px-3", "max-[760px]:pt-[14px]", "max-[480px]:px-[10px]", "max-[360px]:pr-[15px]"], ["role", "presentation", 1, "admin-backdrop", 3, "click"]], template: function AdminRootLayout_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275conditionalCreate(1, AdminRootLayout_Conditional_1_Template, 1, 0, "div", 1);
      \u0275\u0275element(2, "app-admin-sidebar");
      \u0275\u0275elementStart(3, "div", 2);
      \u0275\u0275element(4, "app-admin-topbar");
      \u0275\u0275elementStart(5, "main", 3);
      \u0275\u0275element(6, "router-outlet");
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.sidebarOpen ? 1 : -1);
    }
  }, dependencies: [AdminSidebar, AdminTopbar, RouterOutlet], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n  min-height: 100vh;\n  --admin-content-bottom-space: 24px;\n}\n.admin-backdrop[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  z-index: 40;\n  background: rgb(0 0 0 / 40%);\n  -webkit-backdrop-filter: blur(2px);\n  backdrop-filter: blur(2px);\n}\n@media (min-width: 761px) {\n  .admin-backdrop[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n@media (max-width: 760px) {\n  [_nghost-%COMP%] {\n    --admin-content-bottom-space: calc(74px + env(safe-area-inset-bottom));\n  }\n}\n/*# sourceMappingURL=admin-root-layout.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AdminRootLayout, [{
    type: Component,
    args: [{ selector: "app-admin-root-layout", imports: [AdminSidebar, AdminTopbar, RouterOutlet], template: '<div\n  class="grid min-h-screen grid-cols-[248px_minmax(0,1fr)] bg-[#f4f8fb] text-[#172a2a] max-[1050px]:grid-cols-[205px_minmax(0,1fr)] max-[760px]:block"\n>\n  <!-- Mobile backdrop (only exists while drawer is open) -->\n  @if (sidebarOpen) {\n    <div class="admin-backdrop" role="presentation" (click)="closeSidebar()"></div>\n  }\n\n  <app-admin-sidebar />\n  <div class="min-w-0">\n    <app-admin-topbar />\n    <main\n      class="mx-auto box-border w-full max-w-[1600px] px-6 pt-6 pb-[var(--admin-content-bottom-space)] max-[1050px]:px-[18px] max-[1050px]:pt-[18px] max-[760px]:min-w-0 max-[760px]:px-3 max-[760px]:pt-[14px] max-[480px]:px-[10px] max-[360px]:pr-[15px]"\n    >\n      <router-outlet />\n    </main>\n  </div>\n</div>\n', styles: ["/* src/app/shared/layout/admin-layout/admin-root-layout/admin-root-layout.css */\n:host {\n  display: block;\n  min-height: 100vh;\n  --admin-content-bottom-space: 24px;\n}\n.admin-backdrop {\n  position: fixed;\n  inset: 0;\n  z-index: 40;\n  background: rgb(0 0 0 / 40%);\n  -webkit-backdrop-filter: blur(2px);\n  backdrop-filter: blur(2px);\n}\n@media (min-width: 761px) {\n  .admin-backdrop {\n    display: none;\n  }\n}\n@media (max-width: 760px) {\n  :host {\n    --admin-content-bottom-space: calc(74px + env(safe-area-inset-bottom));\n  }\n}\n/*# sourceMappingURL=admin-root-layout.css.map */\n"] }]
  }], () => [{ type: SidebarStateService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AdminRootLayout, { className: "AdminRootLayout", filePath: "src/app/shared/layout/admin-layout/admin-root-layout/admin-root-layout.ts", lineNumber: 13 });
})();

// src/app/features/admin/admin.routes.ts
var ADMINROUTES = [
  {
    path: "",
    component: AdminRootLayout,
    children: [
      {
        path: "",
        pathMatch: "full",
        redirectTo: "overview"
      },
      {
        path: "overview",
        loadComponent: () => import("./chunk-AWQC4UMQ.js").then((m) => m.Dashboard)
      },
      {
        path: "materials",
        loadComponent: () => import("./chunk-IFBJK7ZZ.js").then((m) => m.MaterialManagement)
      },
      {
        path: "buying-prices",
        loadComponent: () => import("./chunk-7SJV2HEU.js").then((m) => m.PriceManagment)
      },
      {
        path: "junkshops",
        loadComponent: () => import("./chunk-BT7IHIQD.js").then((m) => m.JunkshopManagement)
      },
      {
        path: "access-control",
        loadComponent: () => import("./chunk-MUDYI546.js").then((m) => m.AccessControl)
      }
    ]
  }
];
export {
  ADMINROUTES
};
//# sourceMappingURL=chunk-TARRKXQM.js.map
