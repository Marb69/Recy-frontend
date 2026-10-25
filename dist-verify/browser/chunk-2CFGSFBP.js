import {
  LucideArrowRight,
  LucideMenu,
  LucideScanLine,
  LucideX
} from "./chunk-KDPXG3XI.js";
import {
  RouterLink
} from "./chunk-D2W3YCTZ.js";
import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  HostListener,
  afterNextRender,
  computed,
  inject,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomProperty,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵresolveWindow,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-INBR2VCD.js";
import "./chunk-VUJOFXKG.js";

// src/app/shared/layout/landing-layout/landing-navbar/landing-navbar.ts
function LandingNavbar_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "svg", 19);
  }
}
function LandingNavbar_Conditional_28_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "svg", 20);
  }
}
function LandingNavbar_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 21)(1, "nav", 22)(2, "a", 23);
    \u0275\u0275listener("click", function LandingNavbar_Conditional_29_Template_a_click_2_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeMenu());
    });
    \u0275\u0275text(3, "Features");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "a", 24);
    \u0275\u0275listener("click", function LandingNavbar_Conditional_29_Template_a_click_4_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeMenu());
    });
    \u0275\u0275text(5, "How it works");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "a", 25);
    \u0275\u0275listener("click", function LandingNavbar_Conditional_29_Template_a_click_6_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeMenu());
    });
    \u0275\u0275text(7, "Materials");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "a", 26);
    \u0275\u0275listener("click", function LandingNavbar_Conditional_29_Template_a_click_8_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeMenu());
    });
    \u0275\u0275text(9, "Reuse ideas");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "a", 27);
    \u0275\u0275listener("click", function LandingNavbar_Conditional_29_Template_a_click_10_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeMenu());
    });
    \u0275\u0275text(11, "Junkshops");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "a", 28);
    \u0275\u0275listener("click", function LandingNavbar_Conditional_29_Template_a_click_12_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.closeMenu());
    });
    \u0275\u0275text(13, "Get started");
    \u0275\u0275elementEnd()();
  }
}
var LandingNavbar = class _LandingNavbar {
  document = inject(DOCUMENT);
  scrolled = signal(false, ...ngDevMode ? [{ debugName: "scrolled" }] : (
    /* istanbul ignore next */
    []
  ));
  menuOpen = signal(false, ...ngDevMode ? [{ debugName: "menuOpen" }] : (
    /* istanbul ignore next */
    []
  ));
  onWindowScroll() {
    this.scrolled.set((this.document.defaultView?.scrollY ?? 0) > 12);
  }
  toggleMenu() {
    this.menuOpen.update((open) => !open);
  }
  closeMenu() {
    this.menuOpen.set(false);
  }
  static \u0275fac = function LandingNavbar_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LandingNavbar)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LandingNavbar, selectors: [["app-landing-navbar"]], hostBindings: function LandingNavbar_HostBindings(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275listener("scroll", function LandingNavbar_scroll_HostBindingHandler() {
        return ctx.onWindowScroll();
      }, \u0275\u0275resolveWindow);
    }
  }, decls: 30, vars: 8, consts: [[1, "sticky", "top-0", "z-50", "border-b", "bg-paper", "transition-colors", "duration-200"], [1, "wrap", "flex", "min-h-19", "items-center", "justify-between", "gap-6"], ["routerLink", "/", "aria-label", "RecycLens home", 1, "inline-flex", "items-center", "gap-[.6rem]", "no-underline", 3, "click"], ["aria-hidden", "true", 1, "grid", "h-9.5", "w-9.5", "place-items-center", "rounded-[9px]", "bg-forest", "text-mint"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", 1, "h-5.5", "w-5.5"], ["d", "M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3"], ["cx", "12", "cy", "12", "r", "2.2"], [1, "text-[1.375rem]", "font-extrabold", "tracking-tighter", "text-forest"], [1, "text-leaf"], ["aria-label", "Primary", 1, "flex", "gap-[1.7rem]", "max-[1100px]:gap-[1.2rem]", "max-[900px]:hidden"], ["href", "#features", 1, "text-[.9rem]", "font-semibold", "text-muted-ink", "no-underline", "transition-colors", "duration-150", "hover:text-leaf"], ["href", "#how-it-works", 1, "text-[.9rem]", "font-semibold", "text-muted-ink", "no-underline", "transition-colors", "duration-150", "hover:text-leaf"], ["href", "#materials", 1, "text-[.9rem]", "font-semibold", "text-muted-ink", "no-underline", "transition-colors", "duration-150", "hover:text-leaf"], ["href", "#junkshops", 1, "text-[.9rem]", "font-semibold", "text-muted-ink", "no-underline", "transition-colors", "duration-150", "hover:text-leaf"], [1, "flex", "items-center", "gap-[1.2rem]"], ["routerLink", "/login", 1, "text-[.9rem]", "font-semibold", "text-muted-ink", "no-underline", "transition-colors", "duration-150", "hover:text-leaf", "max-[900px]:hidden"], ["routerLink", "/register", 1, "inline-flex", "min-h-11", "items-center", "justify-center", "gap-[.6rem]", "rounded-full", "border", "border-transparent", "bg-leaf", "px-5", "text-sm", "font-bold", "leading-none", "text-white", "no-underline", "transition-[background-color,color,border-color,transform]", "duration-180", "hover:bg-forest", "max-[640px]:hidden"], ["lucideArrowRight", "", "aria-hidden", "true", 1, "h-4.5", "w-4.5"], ["type", "button", "aria-controls", "mobile-menu", 1, "hidden", "h-11", "w-11", "cursor-pointer", "place-items-center", "rounded-full", "border-0", "bg-transparent", "max-[900px]:grid", 3, "click"], ["lucideX", "", "aria-hidden", "true", 1, "h-6", "w-6", "text-forest"], ["lucideMenu", "", "aria-hidden", "true", 1, "h-6", "w-6", "text-forest"], ["id", "mobile-menu", 1, "hidden", "border-t", "border-line", "px-(--rl-gutter)", "pb-6", "max-[900px]:block"], ["aria-label", "Mobile", 1, "grid"], ["href", "#features", 1, "border-b", "border-line", "py-[.95rem]", "font-bold", "text-forest", "no-underline", 3, "click"], ["href", "#how-it-works", 1, "border-b", "border-line", "py-[.95rem]", "font-bold", "text-forest", "no-underline", 3, "click"], ["href", "#materials", 1, "border-b", "border-line", "py-[.95rem]", "font-bold", "text-forest", "no-underline", 3, "click"], ["href", "#reuse", 1, "border-b", "border-line", "py-[.95rem]", "font-bold", "text-forest", "no-underline", 3, "click"], ["href", "#junkshops", 1, "border-b", "border-line", "py-[.95rem]", "font-bold", "text-forest", "no-underline", 3, "click"], ["routerLink", "/register", 1, "mt-5", "inline-flex", "min-h-13", "w-full", "items-center", "justify-center", "rounded-full", "border", "border-transparent", "bg-leaf", "px-[1.6rem]", "text-base", "font-bold", "leading-none", "text-white", "no-underline", "transition-[background-color,color,border-color,transform]", "duration-180", "hover:bg-forest", 3, "click"]], template: function LandingNavbar_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "header", 0)(1, "div", 1)(2, "a", 2);
      \u0275\u0275listener("click", function LandingNavbar_Template_a_click_2_listener() {
        return ctx.closeMenu();
      });
      \u0275\u0275elementStart(3, "span", 3);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(4, "svg", 4);
      \u0275\u0275element(5, "path", 5)(6, "circle", 6);
      \u0275\u0275elementEnd()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(7, "span", 7);
      \u0275\u0275text(8, " Recyc");
      \u0275\u0275elementStart(9, "span", 8);
      \u0275\u0275text(10, "Lens");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(11, "nav", 9)(12, "a", 10);
      \u0275\u0275text(13, "Features");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "a", 11);
      \u0275\u0275text(15, "How it works");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "a", 12);
      \u0275\u0275text(17, "Materials");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "a", 13);
      \u0275\u0275text(19, "Junkshops");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(20, "div", 14)(21, "a", 15);
      \u0275\u0275text(22, "Sign in");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "a", 16);
      \u0275\u0275text(24, " Get started ");
      \u0275\u0275namespaceSVG();
      \u0275\u0275element(25, "svg", 17);
      \u0275\u0275elementEnd();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(26, "button", 18);
      \u0275\u0275listener("click", function LandingNavbar_Template_button_click_26_listener() {
        return ctx.toggleMenu();
      });
      \u0275\u0275conditionalCreate(27, LandingNavbar_Conditional_27_Template, 1, 0, ":svg:svg", 19)(28, LandingNavbar_Conditional_28_Template, 1, 0, ":svg:svg", 20);
      \u0275\u0275elementEnd()()();
      \u0275\u0275conditionalCreate(29, LandingNavbar_Conditional_29_Template, 14, 0, "div", 21);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      \u0275\u0275classProp("border-transparent", !ctx.scrolled())("border-line", ctx.scrolled());
      \u0275\u0275advance(26);
      \u0275\u0275attribute("aria-expanded", ctx.menuOpen())("aria-label", ctx.menuOpen() ? "Close menu" : "Open menu");
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.menuOpen() ? 27 : 28);
      \u0275\u0275advance(2);
      \u0275\u0275conditional(ctx.menuOpen() ? 29 : -1);
    }
  }, dependencies: [
    RouterLink,
    LucideArrowRight,
    LucideMenu,
    LucideX
  ], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n}\n/*# sourceMappingURL=landing-navbar.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LandingNavbar, [{
    type: Component,
    args: [{ selector: "app-landing-navbar", standalone: true, imports: [
      RouterLink,
      LucideArrowRight,
      LucideMenu,
      LucideX
    ], template: `<header
  class="sticky top-0 z-50 border-b bg-paper transition-colors duration-200"
  [class.border-transparent]="!scrolled()"
  [class.border-line]="scrolled()"
>
  <div class="wrap flex min-h-19 items-center justify-between gap-6">
    <a
      class="inline-flex items-center gap-[.6rem] no-underline"
      routerLink="/"
      aria-label="RecycLens home"
      (click)="closeMenu()"
    >
      <span
        class="grid h-9.5 w-9.5 place-items-center rounded-[9px] bg-forest text-mint"
        aria-hidden="true"
      >
        <svg class="h-5.5 w-5.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3" />
          <circle cx="12" cy="12" r="2.2" />
        </svg>
      </span>
      <span class="text-[1.375rem] font-extrabold tracking-tighter text-forest">
        Recyc<span class="text-leaf">Lens</span>
      </span>
    </a>

    <nav
      class="flex gap-[1.7rem] max-[1100px]:gap-[1.2rem] max-[900px]:hidden"
      aria-label="Primary"
    >
      <a
        class="text-[.9rem] font-semibold text-muted-ink no-underline transition-colors duration-150 hover:text-leaf"
        href="#features"
        >Features</a
      >
      <a
        class="text-[.9rem] font-semibold text-muted-ink no-underline transition-colors duration-150 hover:text-leaf"
        href="#how-it-works"
        >How it works</a
      >
      <a
        class="text-[.9rem] font-semibold text-muted-ink no-underline transition-colors duration-150 hover:text-leaf"
        href="#materials"
        >Materials</a
      >
      <a
        class="text-[.9rem] font-semibold text-muted-ink no-underline transition-colors duration-150 hover:text-leaf"
        href="#junkshops"
        >Junkshops</a
      >
    </nav>

   <div class="flex items-center gap-[1.2rem]">
      <a
        class="text-[.9rem] font-semibold text-muted-ink no-underline transition-colors duration-150 hover:text-leaf max-[900px]:hidden"
        routerLink="/login"
        >Sign in</a
      >
<a
          class="inline-flex min-h-11 items-center justify-center gap-[.6rem] rounded-full border border-transparent bg-leaf px-5 text-sm font-bold leading-none text-white no-underline transition-[background-color,color,border-color,transform] duration-180 hover:bg-forest max-[640px]:hidden"
          routerLink="/register"
        >
          Get started
        <svg class="h-4.5 w-4.5" lucideArrowRight aria-hidden="true"> </svg>
      </a>
      <button
        class="hidden h-11 w-11 cursor-pointer place-items-center rounded-full border-0 bg-transparent max-[900px]:grid"
        type="button"
        (click)="toggleMenu()"
        [attr.aria-expanded]="menuOpen()"
        aria-controls="mobile-menu"
        [attr.aria-label]="menuOpen() ? 'Close menu' : 'Open menu'"
      >
        @if (menuOpen()) {
          <svg class="h-6 w-6 text-forest" lucideX aria-hidden="true"></svg>
        } @else {
          <svg class="h-6 w-6 text-forest" lucideMenu aria-hidden="true"></svg>
        }
      </button>
    </div>
  </div>

  @if (menuOpen()) {
    <div class="hidden border-t border-line px-(--rl-gutter) pb-6 max-[900px]:block" id="mobile-menu">
      <nav class="grid" aria-label="Mobile">
        <a
          class="border-b border-line py-[.95rem] font-bold text-forest no-underline"
          href="#features"
          (click)="closeMenu()"
          >Features</a
        >
        <a
          class="border-b border-line py-[.95rem] font-bold text-forest no-underline"
          href="#how-it-works"
          (click)="closeMenu()"
          >How it works</a
        >
        <a
          class="border-b border-line py-[.95rem] font-bold text-forest no-underline"
          href="#materials"
          (click)="closeMenu()"
          >Materials</a
        >
        <a
          class="border-b border-line py-[.95rem] font-bold text-forest no-underline"
          href="#reuse"
          (click)="closeMenu()"
          >Reuse ideas</a
        >
        <a
          class="border-b border-line py-[.95rem] font-bold text-forest no-underline"
          href="#junkshops"
          (click)="closeMenu()"
          >Junkshops</a
        >
      </nav>
<a
          class="mt-5 inline-flex min-h-13 w-full items-center justify-center rounded-full border border-transparent bg-leaf px-[1.6rem] text-base font-bold leading-none text-white no-underline transition-[background-color,color,border-color,transform] duration-180 hover:bg-forest"
          routerLink="/register"
          (click)="closeMenu()"
        >Get started</a
      >
    </div>
  }
</header>`, styles: ["/* src/app/shared/layout/landing-layout/landing-navbar/landing-navbar.css */\n:host {\n  display: block;\n}\n/*# sourceMappingURL=landing-navbar.css.map */\n"] }]
  }], null, { onWindowScroll: [{
    type: HostListener,
    args: ["window:scroll"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LandingNavbar, { className: "LandingNavbar", filePath: "src/app/shared/layout/landing-layout/landing-navbar/landing-navbar.ts", lineNumber: 25 });
})();

// src/app/shared/layout/landing-layout/landing-footer/landing-footer.ts
var LandingFooter = class _LandingFooter {
  currentYear = (/* @__PURE__ */ new Date()).getFullYear();
  static \u0275fac = function LandingFooter_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LandingFooter)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LandingFooter, selectors: [["app-landing-footer"]], decls: 104, vars: 1, consts: [[1, "bg-paper", "pb-6", "pt-[clamp(3rem,6vw,4.5rem)]"], [1, "wrap"], ["data-reveal", "", 1, "grid", "grid-cols-[1.6fr_.7fr_.7fr_1.2fr]", "gap-8", "max-[900px]:grid-cols-2", "max-[640px]:grid-cols-1"], [1, "max-[900px]:col-span-full", "max-[640px]:col-span-1"], ["routerLink", "/", "aria-label", "RecycLens home", 1, "mb-4", "inline-flex", "items-center", "gap-[.6rem]", "no-underline"], ["aria-hidden", "true", 1, "grid", "h-9.5", "w-9.5", "place-items-center", "rounded-[9px]", "bg-forest", "text-mint"], ["viewBox", "0 0 32 32", "fill", "none", 1, "h-6", "w-6"], ["cx", "14", "cy", "14", "r", "7.5", "stroke", "currentColor", "stroke-width", "2"], ["d", "M20 20l6 6", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round"], ["d", "M14 9.5c2.2 0 4 1.8 4 4 0 2.2-1.8 4-4 4-1.7 0-3.1-1-3.7-2.4", "stroke", "currentColor", "stroke-width", "1.6", "stroke-linecap", "round"], [1, "text-[1.375rem]", "font-extrabold", "tracking-tighter", "text-forest"], [1, "text-leaf"], [1, "max-w-[34ch]", "text-base", "leading-[1.55]", "text-muted-ink"], [1, "mt-[.9rem]", "flex", "items-center", "gap-[.4rem]", "text-sm", "font-semibold", "text-forest"], ["lucideMapPin", "", "aria-hidden", "true", 1, "h-3.75", "w-3.75", "text-leaf"], ["aria-labelledby", "footer-product"], ["id", "footer-product", 1, "mb-4", "text-sm", "font-extrabold", "text-forest"], [1, "grid", "gap-[.65rem]"], ["href", "#features", 1, "text-base", "text-muted-ink", "no-underline", "hover:text-leaf", "hover:underline", "hover:underline-offset-2"], ["href", "#how-it-works", 1, "text-base", "text-muted-ink", "no-underline", "hover:text-leaf", "hover:underline", "hover:underline-offset-2"], ["href", "#materials", 1, "text-base", "text-muted-ink", "no-underline", "hover:text-leaf", "hover:underline", "hover:underline-offset-2"], ["href", "#junkshops", 1, "text-base", "text-muted-ink", "no-underline", "hover:text-leaf", "hover:underline", "hover:underline-offset-2"], ["aria-labelledby", "footer-account"], ["id", "footer-account", 1, "mb-4", "text-sm", "font-extrabold", "text-forest"], ["routerLink", "/login", 1, "text-base", "text-muted-ink", "no-underline", "hover:text-leaf", "hover:underline", "hover:underline-offset-2"], ["routerLink", "/register", 1, "text-base", "text-muted-ink", "no-underline", "hover:text-leaf", "hover:underline", "hover:underline-offset-2"], ["href", "#reuse", 1, "text-base", "text-muted-ink", "no-underline", "hover:text-leaf", "hover:underline", "hover:underline-offset-2"], [1, "mb-4", "text-sm", "font-extrabold", "text-forest"], [1, "text-sm", "leading-normal", "text-muted-ink"], [1, "mt-[.7rem]", "text-sm", "leading-normal", "text-muted-ink"], [1, "mt-10", "flex", "flex-wrap", "items-start", "justify-between", "gap-6"], [1, "text-[.8125rem]", "text-muted-ink"], [1, "max-w-180", "text-[.8125rem]", "text-muted-ink"], [1, "cursor-pointer", "font-bold", "text-forest"], [1, "mt-[.6rem]", "leading-normal"], [1, "mt-[.6rem]", "grid", "gap-[.35rem]"], ["href", "https://commons.wikimedia.org/wiki/File:Bales_of_PET_bottles_closeup.jpg", "target", "_blank", "rel", "noopener noreferrer", 1, "underline", "underline-offset-2", "hover:text-leaf"], ["href", "https://commons.wikimedia.org/wiki/File:FLAKES.jpg", "target", "_blank", "rel", "noopener noreferrer", 1, "underline", "underline-offset-2", "hover:text-leaf"], ["href", "https://commons.wikimedia.org/wiki/File:Cardboard_boxes_by_Henry_S%C3%B6derlund.jpg", "target", "_blank", "rel", "noopener noreferrer", 1, "underline", "underline-offset-2", "hover:text-leaf"], ["href", "https://commons.wikimedia.org/wiki/File:Glass_jars_and_bottles_20190217.jpg", "target", "_blank", "rel", "noopener noreferrer", 1, "underline", "underline-offset-2", "hover:text-leaf"], ["href", "https://commons.wikimedia.org/wiki/File:Heap_of_cans_South_Korea_Pavilion_Expo_2015.JPG", "target", "_blank", "rel", "noopener noreferrer", 1, "underline", "underline-offset-2", "hover:text-leaf"], ["href", "https://commons.wikimedia.org/wiki/File:Roadside_Bulake%C3%B1o_shoemaker_at_work_in_shoe_repair_shop_04.jpg", "target", "_blank", "rel", "noopener noreferrer", 1, "underline", "underline-offset-2", "hover:text-leaf"], ["href", "https://wordpress.org/photos/photo/6665bf56b5/", "target", "_blank", "rel", "noopener noreferrer", 1, "underline", "underline-offset-2", "hover:text-leaf"], ["href", "https://commons.wikimedia.org/wiki/File:Bamboo_bags_products_Davao_City2.jpg", "target", "_blank", "rel", "noopener noreferrer", 1, "underline", "underline-offset-2", "hover:text-leaf"], ["href", "https://commons.wikimedia.org/wiki/File:Arm%27s_Junk_Shop.jpg", "target", "_blank", "rel", "noopener noreferrer", 1, "underline", "underline-offset-2", "hover:text-leaf"], ["href", "https://commons.wikimedia.org/wiki/File:PET_bottles.jpg", "target", "_blank", "rel", "noopener noreferrer", 1, "underline", "underline-offset-2", "hover:text-leaf"]], template: function LandingFooter_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "footer", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "a", 4)(5, "span", 5);
      \u0275\u0275namespaceSVG();
      \u0275\u0275elementStart(6, "svg", 6);
      \u0275\u0275element(7, "circle", 7)(8, "path", 8)(9, "path", 9);
      \u0275\u0275elementEnd()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(10, "span", 10);
      \u0275\u0275text(11, " Recyc");
      \u0275\u0275elementStart(12, "span", 11);
      \u0275\u0275text(13, "Lens");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(14, "p", 12);
      \u0275\u0275text(15, " Waste identification, preparation guidance, and reuse ideas for everyday items in Tagum City. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(16, "p", 13);
      \u0275\u0275namespaceSVG();
      \u0275\u0275element(17, "svg", 14);
      \u0275\u0275text(18, " Tagum City, Davao del Norte ");
      \u0275\u0275elementEnd()();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(19, "nav", 15)(20, "h3", 16);
      \u0275\u0275text(21, "Product");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "ul", 17)(23, "li")(24, "a", 18);
      \u0275\u0275text(25, "Identify waste");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(26, "li")(27, "a", 19);
      \u0275\u0275text(28, "How it works");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(29, "li")(30, "a", 20);
      \u0275\u0275text(31, "Materials");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(32, "li")(33, "a", 21);
      \u0275\u0275text(34, "Junkshops");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(35, "nav", 22)(36, "h3", 23);
      \u0275\u0275text(37, "Account");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(38, "ul", 17)(39, "li")(40, "a", 24);
      \u0275\u0275text(41, "Sign in");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(42, "li")(43, "a", 25);
      \u0275\u0275text(44, "Create account");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(45, "li")(46, "a", 26);
      \u0275\u0275text(47, "Reuse ideas");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(48, "div")(49, "h3", 27);
      \u0275\u0275text(50, "Good to know");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(51, "p", 28);
      \u0275\u0275text(52, " RecycLens offers guidance, not a guarantee. Local rules and junkshop acceptance can change. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(53, "p", 29);
      \u0275\u0275text(54, " Prices, when shown, are set by individual junkshops. ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(55, "div", 30)(56, "p", 31);
      \u0275\u0275text(57);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(58, "details", 32)(59, "summary", 33);
      \u0275\u0275text(60, "Photography credits");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(61, "p", 34);
      \u0275\u0275text(62, " Photography is used under CC BY-SA 4.0, CC BY 4.0, CC BY 2.0, and CC0. Follow each source link for license details and full attribution. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(63, "ul", 35)(64, "li")(65, "a", 36);
      \u0275\u0275text(66, "PET bottle bales");
      \u0275\u0275elementEnd();
      \u0275\u0275text(67, " \u2014 Grendelkhan, CC BY-SA 4.0 ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(68, "li")(69, "a", 37);
      \u0275\u0275text(70, "PET flakes");
      \u0275\u0275elementEnd();
      \u0275\u0275text(71, " \u2014 TOP PLASTIC, CC BY-SA 4.0 ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(72, "li")(73, "a", 38);
      \u0275\u0275text(74, "Cardboard boxes");
      \u0275\u0275elementEnd();
      \u0275\u0275text(75, " \u2014 Henry S\xF6derlund, CC BY 2.0 ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(76, "li")(77, "a", 39);
      \u0275\u0275text(78, "Glass jars and bottles");
      \u0275\u0275elementEnd();
      \u0275\u0275text(79, " \u2014 Santeri Viinam\xE4ki, CC BY-SA 4.0 ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(80, "li")(81, "a", 40);
      \u0275\u0275text(82, "Heap of cans");
      \u0275\u0275elementEnd();
      \u0275\u0275text(83, " \u2014 Gzzz, CC BY-SA 4.0 ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(84, "li")(85, "a", 41);
      \u0275\u0275text(86, "Shoemaker at work");
      \u0275\u0275elementEnd();
      \u0275\u0275text(87, " \u2014 FBenjr123, CC BY-SA 4.0 ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(88, "li")(89, "a", 42);
      \u0275\u0275text(90, "Upcycled glass bottle light");
      \u0275\u0275elementEnd();
      \u0275\u0275text(91, " \u2014 Vachan Kudmule, CC0 ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(92, "li")(93, "a", 43);
      \u0275\u0275text(94, "Bamboo bags, Davao City");
      \u0275\u0275elementEnd();
      \u0275\u0275text(95, " \u2014 Wikimedia Commons contributor, CC BY 4.0 ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(96, "li")(97, "a", 44);
      \u0275\u0275text(98, "Arm's Junk Shop");
      \u0275\u0275elementEnd();
      \u0275\u0275text(99, " \u2014 Bj\xF6rn S\xF6derlund / Sw3dPix, CC BY-SA 4.0 ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(100, "li")(101, "a", 45);
      \u0275\u0275text(102, "PET bottles");
      \u0275\u0275elementEnd();
      \u0275\u0275text(103, " \u2014 SusuGeo, CC BY-SA 4.0 ");
      \u0275\u0275elementEnd()()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(57);
      \u0275\u0275textInterpolate1(" \xA9 ", ctx.currentYear, " RecycLens. Built for better everyday waste decisions. ");
    }
  }, dependencies: [RouterLink], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n}\n/*# sourceMappingURL=landing-footer.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LandingFooter, [{
    type: Component,
    args: [{ selector: "app-landing-footer", standalone: true, imports: [RouterLink], template: `
<footer class="bg-paper pb-6 pt-[clamp(3rem,6vw,4.5rem)]">
  <div class="wrap">
    <div
      class="grid grid-cols-[1.6fr_.7fr_.7fr_1.2fr] gap-8 max-[900px]:grid-cols-2 max-[640px]:grid-cols-1"
      data-reveal
    >
      <div class="max-[900px]:col-span-full max-[640px]:col-span-1">
        <a class="mb-4 inline-flex items-center gap-[.6rem] no-underline" routerLink="/" aria-label="RecycLens home">
          <span
            class="grid h-9.5 w-9.5 place-items-center rounded-[9px] bg-forest text-mint"
            aria-hidden="true"
          >
            <svg class="h-6 w-6" viewBox="0 0 32 32" fill="none">
              <circle cx="14" cy="14" r="7.5" stroke="currentColor" stroke-width="2" />
              <path d="M20 20l6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
              <path
                d="M14 9.5c2.2 0 4 1.8 4 4 0 2.2-1.8 4-4 4-1.7 0-3.1-1-3.7-2.4"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
              />
            </svg>
          </span>
          <span class="text-[1.375rem] font-extrabold tracking-tighter text-forest">
            Recyc<span class="text-leaf">Lens</span>
          </span>
        </a>
        <p class="max-w-[34ch] text-base leading-[1.55] text-muted-ink">
          Waste identification, preparation guidance, and reuse ideas for everyday items in Tagum City.
        </p>
        <p class="mt-[.9rem] flex items-center gap-[.4rem] text-sm font-semibold text-forest">
          <svg class="h-3.75 w-3.75 text-leaf" lucideMapPin aria-hidden="true"></svg>
          Tagum City, Davao del Norte
        </p>
      </div>

      <nav aria-labelledby="footer-product">
        <h3 id="footer-product" class="mb-4 text-sm font-extrabold text-forest">Product</h3>
        <ul class="grid gap-[.65rem]">
          <li>
            <a class="text-base text-muted-ink no-underline hover:text-leaf hover:underline hover:underline-offset-2" href="#features"
              >Identify waste</a
            >
          </li>
          <li>
            <a class="text-base text-muted-ink no-underline hover:text-leaf hover:underline hover:underline-offset-2" href="#how-it-works"
              >How it works</a
            >
          </li>
          <li>
            <a class="text-base text-muted-ink no-underline hover:text-leaf hover:underline hover:underline-offset-2" href="#materials"
              >Materials</a
            >
          </li>
          <li>
            <a class="text-base text-muted-ink no-underline hover:text-leaf hover:underline hover:underline-offset-2" href="#junkshops"
              >Junkshops</a
            >
          </li>
        </ul>
      </nav>

      <nav aria-labelledby="footer-account">
        <h3 id="footer-account" class="mb-4 text-sm font-extrabold text-forest">Account</h3>
        <ul class="grid gap-[.65rem]">
          <li>
            <a class="text-base text-muted-ink no-underline hover:text-leaf hover:underline hover:underline-offset-2" routerLink="/login"
              >Sign in</a
            >
          </li>
          <li>
            <a class="text-base text-muted-ink no-underline hover:text-leaf hover:underline hover:underline-offset-2" routerLink="/register"
              >Create account</a
            >
          </li>
          <li>
            <a class="text-base text-muted-ink no-underline hover:text-leaf hover:underline hover:underline-offset-2" href="#reuse"
              >Reuse ideas</a
            >
          </li>
        </ul>
      </nav>

      <div>
        <h3 class="mb-4 text-sm font-extrabold text-forest">Good to know</h3>
        <p class="text-sm leading-normal text-muted-ink">
          RecycLens offers guidance, not a guarantee. Local rules and junkshop acceptance can change.
        </p>
        <p class="mt-[.7rem] text-sm leading-normal text-muted-ink">
          Prices, when shown, are set by individual junkshops.
        </p>
      </div>
    </div>

    <div class="mt-10 flex flex-wrap items-start justify-between gap-6">
      <p class="text-[.8125rem] text-muted-ink">
        \xA9 {{ currentYear }} RecycLens. Built for better everyday waste decisions.
      </p>
      <details class="max-w-180 text-[.8125rem] text-muted-ink">
        <summary class="cursor-pointer font-bold text-forest">Photography credits</summary>
        <p class="mt-[.6rem] leading-normal">
          Photography is used under CC BY-SA 4.0, CC BY 4.0, CC BY 2.0, and CC0. Follow each source link for
          license details and full attribution.
        </p>
        <ul class="mt-[.6rem] grid gap-[.35rem]">
          <li>
            <a
              class="underline underline-offset-2 hover:text-leaf"
              href="https://commons.wikimedia.org/wiki/File:Bales_of_PET_bottles_closeup.jpg"
              target="_blank"
              rel="noopener noreferrer"
              >PET bottle bales</a
            >
            \u2014 Grendelkhan, CC BY-SA 4.0
          </li>
          <li>
            <a
              class="underline underline-offset-2 hover:text-leaf"
              href="https://commons.wikimedia.org/wiki/File:FLAKES.jpg"
              target="_blank"
              rel="noopener noreferrer"
              >PET flakes</a
            >
            \u2014 TOP PLASTIC, CC BY-SA 4.0
          </li>
          <li>
            <a
              class="underline underline-offset-2 hover:text-leaf"
              href="https://commons.wikimedia.org/wiki/File:Cardboard_boxes_by_Henry_S%C3%B6derlund.jpg"
              target="_blank"
              rel="noopener noreferrer"
              >Cardboard boxes</a
            >
            \u2014 Henry S\xF6derlund, CC BY 2.0
          </li>
          <li>
            <a
              class="underline underline-offset-2 hover:text-leaf"
              href="https://commons.wikimedia.org/wiki/File:Glass_jars_and_bottles_20190217.jpg"
              target="_blank"
              rel="noopener noreferrer"
              >Glass jars and bottles</a
            >
            \u2014 Santeri Viinam\xE4ki, CC BY-SA 4.0
          </li>
          <li>
            <a
              class="underline underline-offset-2 hover:text-leaf"
              href="https://commons.wikimedia.org/wiki/File:Heap_of_cans_South_Korea_Pavilion_Expo_2015.JPG"
              target="_blank"
              rel="noopener noreferrer"
              >Heap of cans</a
            >
            \u2014 Gzzz, CC BY-SA 4.0
          </li>
          <li>
            <a
              class="underline underline-offset-2 hover:text-leaf"
              href="https://commons.wikimedia.org/wiki/File:Roadside_Bulake%C3%B1o_shoemaker_at_work_in_shoe_repair_shop_04.jpg"
              target="_blank"
              rel="noopener noreferrer"
              >Shoemaker at work</a
            >
            \u2014 FBenjr123, CC BY-SA 4.0
          </li>
          <li>
            <a
              class="underline underline-offset-2 hover:text-leaf"
              href="https://wordpress.org/photos/photo/6665bf56b5/"
              target="_blank"
              rel="noopener noreferrer"
              >Upcycled glass bottle light</a
            >
            \u2014 Vachan Kudmule, CC0
          </li>
          <li>
            <a
              class="underline underline-offset-2 hover:text-leaf"
              href="https://commons.wikimedia.org/wiki/File:Bamboo_bags_products_Davao_City2.jpg"
              target="_blank"
              rel="noopener noreferrer"
              >Bamboo bags, Davao City</a
            >
            \u2014 Wikimedia Commons contributor, CC BY 4.0
          </li>
          <li>
            <a
              class="underline underline-offset-2 hover:text-leaf"
              href="https://commons.wikimedia.org/wiki/File:Arm%27s_Junk_Shop.jpg"
              target="_blank"
              rel="noopener noreferrer"
              >Arm's Junk Shop</a
            >
            \u2014 Bj\xF6rn S\xF6derlund / Sw3dPix, CC BY-SA 4.0
          </li>
          <li>
            <a
              class="underline underline-offset-2 hover:text-leaf"
              href="https://commons.wikimedia.org/wiki/File:PET_bottles.jpg"
              target="_blank"
              rel="noopener noreferrer"
              >PET bottles</a
            >
            \u2014 SusuGeo, CC BY-SA 4.0
          </li>
        </ul>
      </details>
    </div>
  </div>
</footer>`, styles: ["/* src/app/shared/layout/landing-layout/landing-footer/landing-footer.css */\n:host {\n  display: block;\n}\n/*# sourceMappingURL=landing-footer.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LandingFooter, { className: "LandingFooter", filePath: "src/app/shared/layout/landing-layout/landing-footer/landing-footer.ts", lineNumber: 11 });
})();

// src/app/features/landing/pages/landing-story/landing-story.ts
var _forTrack0 = ($index, $item) => $item.key;
function LandingStory_For_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "article", 20);
    \u0275\u0275domElement(1, "img", 49);
    \u0275\u0275domElementStart(2, "div", 50)(3, "h3", 51);
    \u0275\u0275text(4);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(5, "p", 52);
    \u0275\u0275text(6);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(7, "p", 53);
    \u0275\u0275text(8);
    \u0275\u0275domElementEnd()()();
  }
  if (rf & 2) {
    const material_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275domProperty("src", material_r1.image, \u0275\u0275sanitizeUrl)("alt", material_r1.alt);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(material_r1.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(material_r1.examples);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", material_r1.prep, " ");
  }
}
var MATERIALS = [
  {
    key: "plastic",
    name: "Plastic",
    examples: "Bottles, containers, sachets",
    prep: "Rinse and dry. Caps and labels may need separating.",
    image: "images/landing/plastic-bottles.jpg",
    alt: "Clear plastic bottles waiting to be recycled"
  },
  {
    key: "paper",
    name: "Paper",
    examples: "Cardboard, office paper, newsprint",
    prep: "Keep dry and clean. Flatten boxes before the trip.",
    image: "images/landing/paper-cardboard.jpg",
    alt: "Cardboard boxes stacked for recycling"
  },
  {
    key: "glass",
    name: "Glass",
    examples: "Jars, bottles, food containers",
    prep: "Rinse, remove lids, and handle broken pieces safely.",
    image: "images/landing/glass-jars.jpg",
    alt: "Glass jars and bottles on a shelf"
  },
  {
    key: "metal",
    name: "Metal",
    examples: "Cans, tins, scrap metal",
    prep: "Empty and rinse. Sharp edges need wrapping.",
    image: "images/landing/metal-cans.jpg",
    alt: "Used metal cans piled together"
  }
];
var LandingStory = class _LandingStory {
  materials = MATERIALS;
  static \u0275fac = function LandingStory_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LandingStory)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LandingStory, selectors: [["app-landing-story"]], decls: 108, vars: 0, consts: [["id", "how-it-works", "aria-labelledby", "how-title", 1, "section-dark", "scroll-mt-22.5", "bg-forest", "py-[clamp(2.5rem,5vw,4.5rem)]", "text-paper"], [1, "wrap", "grid", "grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)]", "items-center", "gap-[clamp(2rem,5vw,4.5rem)]", "max-[900px]:grid-cols-1"], ["data-reveal", "", 1, "relative", "max-[900px]:max-w-120"], ["src", "images/landing/plastic-flakes.jpg", "alt", "Sorted PET plastic flakes ready for processing", "width", "1920", "height", "1280", "loading", "lazy", 1, "relative", "z-1", "aspect-4/5", "h-auto", "w-full", "object-cover"], [1, "mt-[.8rem]", "text-[.8125rem]", "text-[#9eb8ad]"], ["data-reveal", ""], ["id", "how-title", 1, "max-w-[14ch]", "text-[clamp(2.2rem,4vw,3.9rem)]", "text-paper"], [1, "mt-5", "max-w-[50ch]", "text-[1.125rem]", "leading-[1.65]", "text-[#b9cec5]"], [1, "mt-[2.2rem]", "grid", "gap-6"], [1, "grid", "grid-cols-[44px_1fr]", "items-start", "gap-4", "max-[640px]:grid-cols-[38px_1fr]", "max-[640px]:gap-[.8rem]"], [1, "grid", "h-11", "w-11", "place-items-center", "rounded-full", "border", "border-[rgba(108,248,187,.35)]", "font-display", "text-[1.35rem]", "text-mint", "max-[640px]:h-9.5", "max-[640px]:w-9.5", "max-[640px]:text-[1.2rem]"], [1, "text-[1.02rem]", "text-white"], [1, "mt-[.2rem]", "text-base", "leading-normal", "text-[#b7ccc3]"], [1, "mt-[2.2rem]", "max-w-[52ch]", "text-sm", "leading-normal", "text-[#9eb8ad]"], ["id", "materials", "aria-labelledby", "materials-title", 1, "scroll-mt-22.5", "py-[clamp(2.5rem,5vw,4.5rem)]"], [1, "wrap"], ["data-reveal", "", 1, "mb-[2.2rem]", "grid", "grid-cols-[1.15fr_.85fr]", "items-end", "gap-8", "max-[900px]:grid-cols-1"], ["id", "materials-title", 1, "max-w-[13ch]", "text-[clamp(2.2rem,4vw,3.9rem)]"], [1, "max-w-[44ch]", "justify-self-end", "text-[1.125rem]", "leading-[1.6]", "text-muted-ink", "max-[900px]:justify-self-start"], [1, "material-strip", "flex", "h-130", "max-[900px]:grid", "max-[900px]:h-auto", "max-[900px]:grid-cols-2", "max-[900px]:gap-[.9rem]"], ["tabindex", "0", "data-reveal", "", 1, "material-panel", "group", "relative", "flex", "min-w-0", "flex-1", "flex-col", "overflow-hidden", "bg-forest", "hover:grow-[1.7]", "focus-visible:grow-[1.7]"], [1, "mt-[1.2rem]", "max-w-[72ch]", "text-sm", "leading-normal", "text-[#5c6a64]"], ["id", "reuse", "aria-labelledby", "reuse-title", 1, "scroll-mt-22.5", "py-[clamp(2.5rem,4.5vw,4rem)]"], [1, "wrap", "grid", "grid-cols-[minmax(0,.95fr)_minmax(0,1.05fr)]", "items-center", "gap-[clamp(2rem,5vw,5rem)]", "max-[900px]:grid-cols-1"], ["id", "reuse-title", 1, "max-w-[13ch]", "text-[clamp(2.2rem,4vw,3.9rem)]"], [1, "mt-5", "max-w-[50ch]", "text-[1.125rem]", "leading-[1.65]", "text-muted-ink"], [1, "mt-[1.9rem]", "grid", "gap-[1.15rem]"], [1, "font-display", "text-[1.375rem]", "text-forest"], [1, "mt-[.2rem]", "text-base", "leading-normal", "text-muted-ink"], ["data-reveal", "", 1, "relative", "grid", "grid-cols-[minmax(0,1.4fr)_minmax(0,.6fr)]", "items-start", "gap-4", "max-[900px]:max-w-140", "max-[640px]:grid-cols-2"], [1, "relative", "z-1", "max-[640px]:col-span-full"], ["src", "images/landing/reuse-repair.jpg", "alt", "A shoemaker repairing a shoe at a roadside workbench", "width", "1920", "height", "1525", "loading", "lazy", 1, "aspect-5/4", "h-auto", "w-full", "object-cover"], [1, "mt-[.65rem]", "text-[.8125rem]", "text-[#5c6a64]"], [1, "relative", "z-1", "mt-14", "grid", "gap-4", "max-[640px]:col-span-full", "max-[640px]:mt-0", "max-[640px]:grid-cols-2"], ["src", "images/landing/reuse-lamp.jpg", "alt", "A pendant lamp made from an upcycled glass bottle", "width", "2048", "height", "1536", "loading", "lazy", 1, "aspect-square", "h-auto", "w-full", "object-cover"], ["src", "images/landing/reuse-craft.jpg", "alt", "Handmade bags and products at a local craft display", "width", "1920", "height", "1440", "loading", "lazy", 1, "aspect-square", "h-auto", "w-full", "object-cover"], ["id", "junkshops", "aria-labelledby", "junkshops-title", 1, "section-dark", "grid", "scroll-mt-22.5", "grid-cols-2", "bg-forest", "text-paper", "max-[900px]:grid-cols-1"], ["data-reveal", "", 1, "relative", "min-h-160", "overflow-hidden", "max-[900px]:min-h-105", "max-[640px]:min-h-75"], ["src", "images/landing/junkshop.jpg", "alt", "A junkshop yard filled with sorted scrap materials", "width", "1920", "height", "1095", "loading", "lazy", 1, "h-full", "w-full", "object-cover"], [1, "absolute", "bottom-[1.1rem]", "left-[clamp(1.25rem,4vw,3.5rem)]", "bg-[rgba(0,53,39,.9)]", "px-[.6rem]", "py-[.4rem]", "text-[.8125rem]", "text-[#c7d8d0]"], ["data-reveal", "", 1, "flex", "flex-col", "justify-center", "px-[clamp(1.5rem,5vw,4.5rem)]", "py-[clamp(3rem,6vw,5.5rem)]", "max-[640px]:px-5", "max-[640px]:py-10"], ["id", "junkshops-title", 1, "max-w-[15ch]", "text-[clamp(2.2rem,4vw,3.9rem)]", "text-paper"], [1, "mt-[1.8rem]", "grid", "gap-[.85rem]"], [1, "relative", "pl-5", "text-base", "leading-normal", "text-[#d2e2da]", "before:absolute", "before:left-0", "before:top-[.5em]", "before:h-2", "before:w-2", "before:bg-mint", "before:content-['']"], [1, "mt-8", "flex", "flex-wrap", "items-center", "gap-x-6", "gap-y-4"], ["routerLink", "/login", 1, "inline-flex", "min-h-13", "items-center", "justify-center", "gap-[.6rem]", "rounded-full", "border", "border-transparent", "bg-mint", "px-[1.6rem]", "text-base", "font-bold", "leading-none", "text-forest", "no-underline", "transition-[background-color,color,border-color,transform]", "duration-180", "hover:bg-white"], ["lucideArrowRight", "", "aria-hidden", "true", 1, "h-4.5", "w-4.5"], [1, "text-sm", "text-[#a8c1b7]"], [1, "mt-[1.8rem]", "max-w-[50ch]", "text-sm", "leading-[1.55]", "text-[#9eb8ad]"], ["width", "1200", "height", "1500", "loading", "lazy", 1, "min-h-0", "w-full", "flex-1", "object-cover", "transition-transform", "duration-600", "group-hover:scale-[1.04]", "group-focus-visible:scale-[1.04]", "max-[900px]:aspect-4/5", "max-[900px]:h-auto", 3, "src", "alt"], [1, "bg-forest", "px-[1.2rem]", "pb-[1.3rem]", "pt-[1.15rem]", "text-paper"], [1, "font-display", "text-2xl", "leading-none", "text-white"], [1, "mt-[.3rem]", "text-[.8125rem]", "font-bold", "text-mint"], [1, "material-prep", "mt-0", "max-h-0", "overflow-hidden", "text-[.875rem]", "leading-[1.45]", "text-[#b7ccc3]", "opacity-[0]", "transition-[max-height,opacity,margin]", "duration-350", "group-hover:mt-[.45rem]", "group-hover:max-h-20", "group-hover:opacity-100", "group-focus-visible:mt-[.45rem]", "group-focus-visible:max-h-20", "group-focus-visible:opacity-100", "max-[900px]:mt-[.45rem]", "max-[900px]:max-h-none", "max-[900px]:opacity-100", "[@media(hover:none)]:mt-[.45rem]", "[@media(hover:none)]:max-h-none", "[@media(hover:none)]:opacity-100"]], template: function LandingStory_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "section", 0)(1, "div", 1)(2, "figure", 2);
      \u0275\u0275domElement(3, "img", 3);
      \u0275\u0275domElementStart(4, "figcaption", 4);
      \u0275\u0275text(5, " Sorted PET flakes. Photo: TOP PLASTIC, CC BY-SA 4.0. ");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(6, "div", 5)(7, "h2", 6);
      \u0275\u0275text(8, " From a photo to a clearer next step. ");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(9, "p", 7);
      \u0275\u0275text(10, " No guesswork in the bin. RecycLens walks you through the same three questions every time. ");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(11, "ol", 8)(12, "li", 9)(13, "span", 10);
      \u0275\u0275text(14, "1");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(15, "div")(16, "h3", 11);
      \u0275\u0275text(17, "Frame the item");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(18, "p", 12);
      \u0275\u0275text(19, " Take a clear photo against a plain background. Include the base, label, or cap when it helps. ");
      \u0275\u0275domElementEnd()()();
      \u0275\u0275domElementStart(20, "li", 9)(21, "span", 10);
      \u0275\u0275text(22, "2");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(23, "div")(24, "h3", 11);
      \u0275\u0275text(25, "Read the guidance");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(26, "p", 12);
      \u0275\u0275text(27, " See the likely material and the preparation steps that give it the best chance of being accepted. ");
      \u0275\u0275domElementEnd()()();
      \u0275\u0275domElementStart(28, "li", 9)(29, "span", 10);
      \u0275\u0275text(30, "3");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(31, "div")(32, "h3", 11);
      \u0275\u0275text(33, "Choose what happens next");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(34, "p", 12);
      \u0275\u0275text(35, " Recycle it, reuse it, repair it, or set it aside for a junkshop. The decision stays yours. ");
      \u0275\u0275domElementEnd()()()();
      \u0275\u0275domElementStart(36, "p", 13);
      \u0275\u0275text(37, " Results are suggestions. Different junkshops and collection points accept different things, so confirm before you travel. ");
      \u0275\u0275domElementEnd()()()();
      \u0275\u0275domElementStart(38, "section", 14)(39, "div", 15)(40, "div", 16)(41, "h2", 17);
      \u0275\u0275text(42, " Four materials. Different rules. ");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(43, "p", 18);
      \u0275\u0275text(44, " What you do with an item depends on what it is made of. Start with the material, then check local acceptance. ");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(45, "div", 19);
      \u0275\u0275repeaterCreate(46, LandingStory_For_47_Template, 9, 5, "article", 20, _forTrack0);
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(48, "p", 21);
      \u0275\u0275text(49, " Material categories are a starting point, not a promise that a junkshop or collection point will accept the item. ");
      \u0275\u0275domElementEnd()()();
      \u0275\u0275domElementStart(50, "section", 22)(51, "div", 23)(52, "div", 5)(53, "h2", 24);
      \u0275\u0275text(54, " Not all waste needs to be waste. ");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(55, "p", 25);
      \u0275\u0275text(56, " Some items still have a job to do. Before recycling, consider whether repair, refill, or a small reuse project makes more sense. ");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(57, "div", 26)(58, "div")(59, "h3", 27);
      \u0275\u0275text(60, "Repair first");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(61, "p", 28);
      \u0275\u0275text(62, " A sturdy shoe, a working appliance, or a loose chair can often outlast a quick replacement. ");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(63, "div")(64, "h3", 27);
      \u0275\u0275text(65, "Repurpose with a plan");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(66, "p", 28);
      \u0275\u0275text(67, " Glass jars, fabric, and wood offcuts can become storage or fixtures if you have a safe use in mind. ");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(68, "div")(69, "h3", 27);
      \u0275\u0275text(70, "Keep it local");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(71, "p", 28);
      \u0275\u0275text(72, " Local makers and repairers can turn familiar materials into something useful for the community. ");
      \u0275\u0275domElementEnd()()()();
      \u0275\u0275domElementStart(73, "div", 29)(74, "figure", 30);
      \u0275\u0275domElement(75, "img", 31);
      \u0275\u0275domElementStart(76, "figcaption", 32);
      \u0275\u0275text(77, " Repair keeps usable things in circulation. ");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(78, "div", 33)(79, "figure");
      \u0275\u0275domElement(80, "img", 34);
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(81, "figure");
      \u0275\u0275domElement(82, "img", 35);
      \u0275\u0275domElementEnd()()()()();
      \u0275\u0275domElementStart(83, "section", 36)(84, "figure", 37);
      \u0275\u0275domElement(85, "img", 38);
      \u0275\u0275domElementStart(86, "figcaption", 39);
      \u0275\u0275text(87, " Photo: Bj\xF6rn S\xF6derlund / Sw3dPix, CC BY-SA 4.0. ");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(88, "div", 40)(89, "h2", 41);
      \u0275\u0275text(90, " Before the trip, know what you're carrying. ");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(91, "p", 7);
      \u0275\u0275text(92, " Junkshops buy different materials at different times. RecycLens is building a directory to help you find nearby shops and understand what they commonly accept. ");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(93, "ul", 42)(94, "li", 43);
      \u0275\u0275text(95, " See shops that handle the material you have. ");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(96, "li", 43);
      \u0275\u0275text(97, " Learn what to clean, separate, or remove first. ");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(98, "li", 43);
      \u0275\u0275text(99, " Ask about current rates and minimum quantities before you travel. ");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(100, "div", 44)(101, "a", 45);
      \u0275\u0275text(102, " Get started ");
      \u0275\u0275namespaceSVG();
      \u0275\u0275domElement(103, "svg", 46);
      \u0275\u0275domElementEnd();
      \u0275\u0275namespaceHTML();
      \u0275\u0275domElementStart(104, "span", 47);
      \u0275\u0275text(105, "In development for Tagum City");
      \u0275\u0275domElementEnd()();
      \u0275\u0275domElementStart(106, "p", 48);
      \u0275\u0275text(107, " Prices are set by each junkshop, not by RecycLens. Always confirm the current rate and accepted items directly with the shop. ");
      \u0275\u0275domElementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(46);
      \u0275\u0275repeater(ctx.materials);
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LandingStory, [{
    type: Component,
    args: [{ selector: "app-landing-story", imports: [], template: `<section
  class="section-dark scroll-mt-22.5 bg-forest py-[clamp(2.5rem,5vw,4.5rem)] text-paper"
  id="how-it-works"
  aria-labelledby="how-title"
>
  <div
    class="wrap grid grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] items-center gap-[clamp(2rem,5vw,4.5rem)] max-[900px]:grid-cols-1"
  >
    <figure class="relative max-[900px]:max-w-120" data-reveal>
      <img
        class="relative z-1 aspect-4/5 h-auto w-full object-cover"
        src="images/landing/plastic-flakes.jpg"
        alt="Sorted PET plastic flakes ready for processing"
        width="1920"
        height="1280"
        loading="lazy"
      />
      <figcaption class="mt-[.8rem] text-[.8125rem] text-[#9eb8ad]">
        Sorted PET flakes. Photo: TOP PLASTIC, CC BY-SA 4.0.
      </figcaption>
    </figure>
    <div data-reveal>
      <h2 id="how-title" class="max-w-[14ch] text-[clamp(2.2rem,4vw,3.9rem)] text-paper">
        From a photo to a clearer next step.
      </h2>
      <p class="mt-5 max-w-[50ch] text-[1.125rem] leading-[1.65] text-[#b9cec5]">
        No guesswork in the bin. RecycLens walks you through the same three questions every time.
      </p>
      <ol class="mt-[2.2rem] grid gap-6">
        <li class="grid grid-cols-[44px_1fr] items-start gap-4 max-[640px]:grid-cols-[38px_1fr] max-[640px]:gap-[.8rem]">
          <span
            class="grid h-11 w-11 place-items-center rounded-full border border-[rgba(108,248,187,.35)] font-display text-[1.35rem] text-mint max-[640px]:h-9.5 max-[640px]:w-9.5 max-[640px]:text-[1.2rem]"
            >1</span
          >
          <div>
            <h3 class="text-[1.02rem] text-white">Frame the item</h3>
            <p class="mt-[.2rem] text-base leading-normal text-[#b7ccc3]">
              Take a clear photo against a plain background. Include the base, label, or cap when it helps.
            </p>
          </div>
        </li>
        <li class="grid grid-cols-[44px_1fr] items-start gap-4 max-[640px]:grid-cols-[38px_1fr] max-[640px]:gap-[.8rem]">
          <span
            class="grid h-11 w-11 place-items-center rounded-full border border-[rgba(108,248,187,.35)] font-display text-[1.35rem] text-mint max-[640px]:h-9.5 max-[640px]:w-9.5 max-[640px]:text-[1.2rem]"
            >2</span
          >
          <div>
            <h3 class="text-[1.02rem] text-white">Read the guidance</h3>
            <p class="mt-[.2rem] text-base leading-normal text-[#b7ccc3]">
              See the likely material and the preparation steps that give it the best chance of being accepted.
            </p>
          </div>
        </li>
        <li class="grid grid-cols-[44px_1fr] items-start gap-4 max-[640px]:grid-cols-[38px_1fr] max-[640px]:gap-[.8rem]">
          <span
            class="grid h-11 w-11 place-items-center rounded-full border border-[rgba(108,248,187,.35)] font-display text-[1.35rem] text-mint max-[640px]:h-9.5 max-[640px]:w-9.5 max-[640px]:text-[1.2rem]"
            >3</span
          >
          <div>
            <h3 class="text-[1.02rem] text-white">Choose what happens next</h3>
            <p class="mt-[.2rem] text-base leading-normal text-[#b7ccc3]">
              Recycle it, reuse it, repair it, or set it aside for a junkshop. The decision stays yours.
            </p>
          </div>
        </li>
      </ol>
      <p class="mt-[2.2rem] max-w-[52ch] text-sm leading-normal text-[#9eb8ad]">
        Results are suggestions. Different junkshops and collection points accept different things, so confirm
        before you travel.
      </p>
    </div>
  </div>
</section>

<section class="scroll-mt-22.5 py-[clamp(2.5rem,5vw,4.5rem)]" id="materials" aria-labelledby="materials-title">
  <div class="wrap">
    <div
      class="mb-[2.2rem] grid grid-cols-[1.15fr_.85fr] items-end gap-8 max-[900px]:grid-cols-1"
      data-reveal
    >
      <h2 id="materials-title" class="max-w-[13ch] text-[clamp(2.2rem,4vw,3.9rem)]">
        Four materials. Different rules.
      </h2>
      <p
        class="max-w-[44ch] justify-self-end text-[1.125rem] leading-[1.6] text-muted-ink max-[900px]:justify-self-start"
      >
        What you do with an item depends on what it is made of. Start with the material, then check local
        acceptance.
      </p>
    </div>
    <div
      class="material-strip flex h-130 max-[900px]:grid max-[900px]:h-auto max-[900px]:grid-cols-2 max-[900px]:gap-[.9rem]"
    >
      @for (material of materials; track material.key) {
        <article
          class="material-panel group relative flex min-w-0 flex-1 flex-col overflow-hidden bg-forest hover:grow-[1.7] focus-visible:grow-[1.7]"
          tabindex="0"
          data-reveal
        >
          <img
            class="min-h-0 w-full flex-1 object-cover transition-transform duration-600 group-hover:scale-[1.04] group-focus-visible:scale-[1.04] max-[900px]:aspect-4/5 max-[900px]:h-auto"
            [src]="material.image"
            [alt]="material.alt"
            width="1200"
            height="1500"
            loading="lazy"
          />
          <div class="bg-forest px-[1.2rem] pb-[1.3rem] pt-[1.15rem] text-paper">
            <h3 class="font-display text-2xl leading-none text-white">{{ material.name }}</h3>
            <p class="mt-[.3rem] text-[.8125rem] font-bold text-mint">{{ material.examples }}</p>
            <p
              class="material-prep mt-0 max-h-0 overflow-hidden text-[.875rem] leading-[1.45] text-[#b7ccc3] opacity-[0] transition-[max-height,opacity,margin] duration-350 group-hover:mt-[.45rem] group-hover:max-h-20 group-hover:opacity-100 group-focus-visible:mt-[.45rem] group-focus-visible:max-h-20 group-focus-visible:opacity-100 max-[900px]:mt-[.45rem] max-[900px]:max-h-none max-[900px]:opacity-100 [@media(hover:none)]:mt-[.45rem] [@media(hover:none)]:max-h-none [@media(hover:none)]:opacity-100"
            >
              {{ material.prep }}
            </p>
          </div>
        </article>
      }
    </div>
    <p class="mt-[1.2rem] max-w-[72ch] text-sm leading-normal text-[#5c6a64]">
      Material categories are a starting point, not a promise that a junkshop or collection point will accept
      the item.
    </p>
  </div>
</section>

<section class="scroll-mt-22.5 py-[clamp(2.5rem,4.5vw,4rem)]" id="reuse" aria-labelledby="reuse-title">
  <div
    class="wrap grid grid-cols-[minmax(0,.95fr)_minmax(0,1.05fr)] items-center gap-[clamp(2rem,5vw,5rem)] max-[900px]:grid-cols-1"
  >
    <div data-reveal>
      <h2 id="reuse-title" class="max-w-[13ch] text-[clamp(2.2rem,4vw,3.9rem)]">
        Not all waste needs to be waste.
      </h2>
      <p class="mt-5 max-w-[50ch] text-[1.125rem] leading-[1.65] text-muted-ink">
        Some items still have a job to do. Before recycling, consider whether repair, refill, or a small reuse
        project makes more sense.
      </p>
      <div class="mt-[1.9rem] grid gap-[1.15rem]">
        <div>
          <h3 class="font-display text-[1.375rem] text-forest">Repair first</h3>
          <p class="mt-[.2rem] text-base leading-normal text-muted-ink">
            A sturdy shoe, a working appliance, or a loose chair can often outlast a quick replacement.
          </p>
        </div>
        <div>
          <h3 class="font-display text-[1.375rem] text-forest">Repurpose with a plan</h3>
          <p class="mt-[.2rem] text-base leading-normal text-muted-ink">
            Glass jars, fabric, and wood offcuts can become storage or fixtures if you have a safe use in mind.
          </p>
        </div>
        <div>
          <h3 class="font-display text-[1.375rem] text-forest">Keep it local</h3>
          <p class="mt-[.2rem] text-base leading-normal text-muted-ink">
            Local makers and repairers can turn familiar materials into something useful for the community.
          </p>
        </div>
      </div>
    </div>
    <div
      class="relative grid grid-cols-[minmax(0,1.4fr)_minmax(0,.6fr)] items-start gap-4 max-[900px]:max-w-140 max-[640px]:grid-cols-2"
      data-reveal
    >
      <figure class="relative z-1 max-[640px]:col-span-full">
        <img
          class="aspect-5/4 h-auto w-full object-cover"
          src="images/landing/reuse-repair.jpg"
          alt="A shoemaker repairing a shoe at a roadside workbench"
          width="1920"
          height="1525"
          loading="lazy"
        />
        <figcaption class="mt-[.65rem] text-[.8125rem] text-[#5c6a64]">
          Repair keeps usable things in circulation.
        </figcaption>
      </figure>
      <div
        class="relative z-1 mt-14 grid gap-4 max-[640px]:col-span-full max-[640px]:mt-0 max-[640px]:grid-cols-2"
      >
        <figure>
          <img
            class="aspect-square h-auto w-full object-cover"
            src="images/landing/reuse-lamp.jpg"
            alt="A pendant lamp made from an upcycled glass bottle"
            width="2048"
            height="1536"
            loading="lazy"
          />
        </figure>
        <figure>
          <img
            class="aspect-square h-auto w-full object-cover"
            src="images/landing/reuse-craft.jpg"
            alt="Handmade bags and products at a local craft display"
            width="1920"
            height="1440"
            loading="lazy"
          />
        </figure>
      </div>
    </div>
  </div>
</section>

<section
  class="section-dark grid scroll-mt-22.5 grid-cols-2 bg-forest text-paper max-[900px]:grid-cols-1"
  id="junkshops"
  aria-labelledby="junkshops-title"
>
  <figure
    class="relative min-h-160 overflow-hidden max-[900px]:min-h-105 max-[640px]:min-h-75"
    data-reveal
  >
    <img
      class="h-full w-full object-cover"
      src="images/landing/junkshop.jpg"
      alt="A junkshop yard filled with sorted scrap materials"
      width="1920"
      height="1095"
      loading="lazy"
    />
    <figcaption
      class="absolute bottom-[1.1rem] left-[clamp(1.25rem,4vw,3.5rem)] bg-[rgba(0,53,39,.9)] px-[.6rem] py-[.4rem] text-[.8125rem] text-[#c7d8d0]"
    >
      Photo: Bj\xF6rn S\xF6derlund / Sw3dPix, CC BY-SA 4.0.
    </figcaption>
  </figure>
  <div
    class="flex flex-col justify-center px-[clamp(1.5rem,5vw,4.5rem)] py-[clamp(3rem,6vw,5.5rem)] max-[640px]:px-5 max-[640px]:py-10"
    data-reveal
  >
    <h2 id="junkshops-title" class="max-w-[15ch] text-[clamp(2.2rem,4vw,3.9rem)] text-paper">
      Before the trip, know what you're carrying.
    </h2>
    <p class="mt-5 max-w-[50ch] text-[1.125rem] leading-[1.65] text-[#b9cec5]">
      Junkshops buy different materials at different times. RecycLens is building a directory to help you find
      nearby shops and understand what they commonly accept.
    </p>
    <ul class="mt-[1.8rem] grid gap-[.85rem]">
      <li
        class="relative pl-5 text-base leading-normal text-[#d2e2da] before:absolute before:left-0 before:top-[.5em] before:h-2 before:w-2 before:bg-mint before:content-['']"
      >
        See shops that handle the material you have.
      </li>
      <li
        class="relative pl-5 text-base leading-normal text-[#d2e2da] before:absolute before:left-0 before:top-[.5em] before:h-2 before:w-2 before:bg-mint before:content-['']"
      >
        Learn what to clean, separate, or remove first.
      </li>
      <li
        class="relative pl-5 text-base leading-normal text-[#d2e2da] before:absolute before:left-0 before:top-[.5em] before:h-2 before:w-2 before:bg-mint before:content-['']"
      >
        Ask about current rates and minimum quantities before you travel.
      </li>
    </ul>
    <div class="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
      <a
        class="inline-flex min-h-13 items-center justify-center gap-[.6rem] rounded-full border border-transparent bg-mint px-[1.6rem] text-base font-bold leading-none text-forest no-underline transition-[background-color,color,border-color,transform] duration-180 hover:bg-white"
        routerLink="/login"
      >
        Get started
        <svg class="h-4.5 w-4.5" lucideArrowRight aria-hidden="true"></svg>
      </a>
      <span class="text-sm text-[#a8c1b7]">In development for Tagum City</span>
    </div>
    <p class="mt-[1.8rem] max-w-[50ch] text-sm leading-[1.55] text-[#9eb8ad]">
      Prices are set by each junkshop, not by RecycLens. Always confirm the current rate and accepted items
      directly with the shop.
    </p>
  </div>
</section>
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LandingStory, { className: "LandingStory", filePath: "src/app/features/landing/pages/landing-story/landing-story.ts", lineNumber: 45 });
})();

// src/app/features/landing/pages/landing/landing.ts
var _forTrack02 = ($index, $item) => $item.key;
function Landing_For_51_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 54);
    \u0275\u0275listener("click", function Landing_For_51_Template_button_click_0_listener() {
      const sample_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.selectSample(sample_r2.key));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const sample_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275classProp("border-line-strong", sample_r2.key !== ctx_r2.activeSampleKey())("border-mint", sample_r2.key === ctx_r2.activeSampleKey())("bg-mint", sample_r2.key === ctx_r2.activeSampleKey());
    \u0275\u0275attribute("aria-pressed", sample_r2.key === ctx_r2.activeSampleKey());
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", sample_r2.label, " ");
  }
}
function Landing_Conditional_53_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 55);
    \u0275\u0275text(1, "Looking for material cues\u2026");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "p", 56);
    \u0275\u0275text(3, " This is a sample preview, not a live camera scan. ");
    \u0275\u0275elementEnd();
  }
}
function Landing_Conditional_54_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 55);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "p", 57);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p", 56);
    \u0275\u0275text(5, " Suggested read only. Confirm the material and local acceptance rules before sorting. ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.activeSample().material);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.activeSample().guidance);
  }
}
var SAMPLES = [
  {
    key: "bottle",
    label: "Plastic bottle",
    image: "images/landing/plastic-bottles.jpg",
    alt: "Clear plastic bottles clustered together",
    material: "PET plastic",
    guidance: "Empty it, rinse it, leave the cap on, and crush it lightly if space is tight."
  },
  {
    key: "jar",
    label: "Glass jar",
    image: "images/landing/glass-jars.jpg",
    alt: "Clear glass jars and bottles lined up",
    material: "Glass",
    guidance: "Rinse away food residue, remove the lid, and keep the jar whole. Wrap broken glass before disposal."
  },
  {
    key: "can",
    label: "Aluminum can",
    image: "images/landing/metal-cans.jpg",
    alt: "A heap of used aluminum cans",
    material: "Metal",
    guidance: "Empty and rinse the can, then flatten it if your junkshop accepts flattened cans."
  },
  {
    key: "box",
    label: "Cardboard box",
    image: "images/landing/paper-cardboard.jpg",
    alt: "Stacked cardboard boxes ready for sorting",
    material: "Paper and cardboard",
    guidance: "Remove tape and packing material, flatten the box, and keep it dry until you hand it over."
  }
];
var Landing = class _Landing {
  document = inject(DOCUMENT);
  revealObserver = null;
  reducedMotion = (() => {
    const view = this.document.defaultView;
    return view && typeof view.matchMedia === "function" ? view.matchMedia("(prefers-reduced-motion: reduce)").matches : false;
  })();
  scanTimer = null;
  samples = SAMPLES;
  activeSampleKey = signal("bottle", ...ngDevMode ? [{ debugName: "activeSampleKey" }] : (
    /* istanbul ignore next */
    []
  ));
  activeSample = computed(() => this.samples.find((sample) => sample.key === this.activeSampleKey()) ?? this.samples[0], ...ngDevMode ? [{ debugName: "activeSample" }] : (
    /* istanbul ignore next */
    []
  ));
  scanning = signal(false, ...ngDevMode ? [{ debugName: "scanning" }] : (
    /* istanbul ignore next */
    []
  ));
  lensX = signal(50, ...ngDevMode ? [{ debugName: "lensX" }] : (
    /* istanbul ignore next */
    []
  ));
  lensY = signal(50, ...ngDevMode ? [{ debugName: "lensY" }] : (
    /* istanbul ignore next */
    []
  ));
  lensOn = signal(false, ...ngDevMode ? [{ debugName: "lensOn" }] : (
    /* istanbul ignore next */
    []
  ));
  currentYear = (/* @__PURE__ */ new Date()).getFullYear();
  constructor() {
    afterNextRender(() => this.setupReveals());
  }
  setupReveals() {
    const view = this.document.defaultView;
    if (!view || this.reducedMotion || typeof view.IntersectionObserver !== "function") {
      return;
    }
    const items = Array.from(this.document.querySelectorAll("[data-reveal]"));
    if (!items.length) {
      return;
    }
    const observer = new view.IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) {
          continue;
        }
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    for (const item of items) {
      item.classList.add("is-reveal-ready");
      observer.observe(item);
    }
    this.revealObserver = observer;
  }
  selectSample(key) {
    this.activeSampleKey.set(key);
    this.scanning.set(!this.reducedMotion);
    if (this.scanTimer !== null) {
      clearTimeout(this.scanTimer);
    }
    if (this.reducedMotion) {
      this.scanTimer = null;
      return;
    }
    this.scanTimer = setTimeout(() => {
      this.scanning.set(false);
      this.scanTimer = null;
    }, 700);
  }
  moveLens(event) {
    const target = event.currentTarget;
    if (!target) {
      return;
    }
    const rect = target.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width * 100;
    const y = (event.clientY - rect.top) / rect.height * 100;
    this.lensX.set(Math.min(100, Math.max(0, x)));
    this.lensY.set(Math.min(100, Math.max(0, y)));
    this.lensOn.set(true);
  }
  hideLens() {
    this.lensOn.set(false);
  }
  ngOnDestroy() {
    if (this.scanTimer !== null) {
      clearTimeout(this.scanTimer);
    }
    this.revealObserver?.disconnect();
  }
  static \u0275fac = function Landing_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Landing)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Landing, selectors: [["app-landing"]], hostAttrs: [1, "block", "overflow-x-clip", "bg-paper", "font-sans", "text-ink"], decls: 96, vars: 23, consts: [["aria-labelledby", "hero-title", 1, "overflow-clip", "pb-[clamp(2rem,4vw,3.5rem)]", "pt-[clamp(1rem,2.5vw,2rem)]"], [1, "wrap", "grid", "grid-cols-[minmax(0,1.2fr)_minmax(0,.8fr)]", "items-center", "gap-[clamp(1.5rem,3vw,3rem)]", "max-[900px]:grid-cols-1"], [1, "hero-copy"], ["id", "hero-title", 1, "max-w-[25ch]", "text-[clamp(2.6rem,4.8vw,4.6rem)]", "leading-[.96]", "tracking-[-.04em]", "max-[640px]:text-[clamp(1.75rem,8vw,3.2rem)]"], [1, "mt-[1.6rem]", "max-w-[47ch]", "text-[clamp(1rem,1.25vw,1.15rem)]", "leading-[1.65]", "text-muted-ink"], [1, "mt-8", "flex", "flex-wrap", "items-center", "gap-x-7", "gap-y-[1.1rem]", "max-[640px]:flex-col", "max-[640px]:items-stretch"], ["href", "#features", 1, "inline-flex", "min-h-13", "items-center", "justify-center", "gap-[.6rem]", "rounded-full", "border", "border-transparent", "bg-leaf", "px-[1.6rem]", "text-base", "font-bold", "leading-none", "text-white", "no-underline", "transition-[background-color,color,border-color,transform]", "duration-180", "hover:bg-forest", "max-[640px]:w-full"], ["lucideArrowRight", "", "aria-hidden", "true", 1, "h-4.5", "w-4.5"], ["href", "#how-it-works", 1, "border-b", "border-current", "pb-[.15rem]", "text-base", "font-bold", "text-forest", "no-underline", "transition-colors", "duration-150", "hover:text-leaf", "max-[640px]:self-start"], [1, "mt-[1.35rem]", "max-w-[44ch]", "text-sm", "leading-[1.55]", "text-[#5c6a64]"], [1, "hero-visual", "relative", "pb-4", "max-[900px]:max-w-140"], [1, "relative", "z-1", "aspect-4/5", "cursor-crosshair", "overflow-hidden", "bg-forest", 3, "mousemove", "mouseleave"], ["src", "images/landing/hero-pet-bales.jpg", "alt", "Compressed bales of used PET bottles at a recycling facility", "width", "1920", "height", "1440", "fetchpriority", "high", 1, "h-full", "w-full", "object-cover", "object-center"], [1, "absolute", "left-3", "top-3", "inline-flex", "items-center", "gap-[.45rem]", "bg-white", "px-3", "py-[.45rem]", "text-[.8125rem]", "font-bold", "text-forest", "max-[640px]:left-2", "max-[640px]:top-2"], ["lucideScanLine", "", "aria-hidden", "true", 1, "h-3.75", "w-3.75", "text-leaf"], ["aria-hidden", "true", 1, "lens", "pointer-events-none", "absolute", "h-37.5", "w-37.5", "-translate-x-1/2", "-translate-y-1/2", "rounded-full", "border-[3px]", "border-mint", "transition-opacity", "duration-150", "[@media(hover:none)]:hidden"], [1, "absolute", "bottom-3", "left-3", "right-3", "border-l-4", "border-mint", "bg-white", "px-[1rem]", "py-3", "max-[640px]:bottom-2", "max-[640px]:left-2", "max-[640px]:right-2", "max-[640px]:px-[.75rem]", "max-[640px]:py-[.7rem]"], [1, "text-[.8125rem]", "font-bold", "text-leaf"], [1, "mt-[.2rem]", "font-display", "text-[1.35rem]", "leading-[1.1]", "text-forest", "max-[640px]:text-[1.15rem]"], [1, "mt-[.3rem]", "text-sm", "leading-[1.45]", "text-muted-ink"], [1, "mt-[.8rem]", "text-[.8125rem]", "leading-[1.4]", "text-[#5c6a64]"], ["id", "features", "aria-labelledby", "identify-title", 1, "scroll-mt-22.5", "py-[clamp(3.5rem,7vw,6.5rem)]"], [1, "wrap", "grid", "grid-cols-[minmax(0,1.02fr)_minmax(0,.98fr)]", "items-center", "gap-[clamp(2rem,5vw,4.5rem)]", "max-[900px]:grid-cols-1"], ["data-reveal", "", 1, "relative", "max-[900px]:max-w-140"], [1, "relative", "z-1", "bg-forest", "p-3"], [1, "flex", "items-center", "justify-between", "gap-4", "px-1", "pb-3", "pt-0.5", "text-[.8125rem]", "font-semibold", "text-[#a8c1b7]"], [1, "text-mint"], [1, "relative", "aspect-4/3", "overflow-hidden", "bg-[#0b2b22]"], ["width", "1600", "height", "1200", "loading", "lazy", 1, "h-full", "w-full", "object-cover", "transition-transform", "duration-500", 3, "src", "alt"], ["aria-hidden", "true", 1, "scan-line", "absolute", "inset-x-0", "top-0", "h-0.5", "bg-mint", "opacity-[0]"], [1, "flex", "items-center", "justify-between", "gap-4", "px-1", "pb-0.5", "pt-3", "text-[.8125rem]", "font-semibold", "text-[#a8c1b7]"], [1, "font-bold", "text-white"], [1, "text-[#8eaba0]"], ["role", "group", "aria-label", "Choose a sample item", 1, "relative", "z-1", "mt-[.9rem]", "flex", "flex-wrap", "gap-2"], ["type", "button", 1, "min-h-9.5", "cursor-pointer", "rounded-full", "border", "px-[.9rem]", "text-[.8125rem]", "font-bold", "text-forest", "transition-[background-color,border-color]", "duration-150", "hover:border-leaf", 3, "border-line-strong", "border-mint", "bg-mint"], ["aria-live", "polite", 1, "relative", "z-1", "mt-4", "border-t-4", "border-mint", "bg-white", "px-5", "py-[1.2rem]", "max-[640px]:p-4"], ["data-reveal", ""], ["id", "identify-title", 1, "max-w-[14ch]", "text-[clamp(2.2rem,4vw,3.9rem)]"], [1, "mt-5", "max-w-[50ch]", "text-[1.125rem]", "leading-[1.65]", "text-muted-ink"], [1, "mt-[1.9rem]", "grid", "gap-[1.1rem]"], [1, "relative", "pl-[1.35rem]", "before:absolute", "before:left-0", "before:top-[.55em]", "before:h-2", "before:w-2", "before:bg-mint", "before:content-['']"], [1, "block", "text-base", "text-forest"], [1, "mt-[.15rem]", "block", "text-base", "leading-normal", "text-muted-ink"], [1, "mt-7", "max-w-[46ch]", "text-sm", "leading-normal", "text-[#5c6a64]"], [1, "block"], ["aria-labelledby", "final-title", 1, "bg-mint", "py-[clamp(3.5rem,7vw,6.5rem)]", "text-forest"], [1, "wrap", "grid", "grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)]", "items-center", "gap-[clamp(2rem,5vw,4.5rem)]", "max-[900px]:grid-cols-1"], ["id", "final-title", 1, "text-[clamp(2.2rem,4.8vw,4.6rem)]", "leading-[.95]"], [1, "mt-[.9rem]", "max-w-[40ch]", "text-[1.125rem]", "leading-[1.55]"], [1, "mt-[1.8rem]", "flex", "flex-wrap", "gap-[.8rem]"], ["routerLink", "/register", 1, "cursor-pointer", "inline-flex", "min-h-13", "items-center", "justify-center", "gap-[.6rem]", "rounded-full", "border", "border-transparent", "bg-forest", "px-[1.6rem]", "text-base", "font-bold", "leading-none", "text-mint", "no-underline", "transition-[background-color,color,border-color,transform]", "duration-180", "hover:bg-[#0a3d2f]"], ["routerLink", "/login", 1, "cursor-pointer", "inline-flex", "min-h-13", "items-center", "justify-center", "gap-[.6rem]", "rounded-full", "border", "border-forest", "bg-transparent", "px-[1.6rem]", "text-base", "font-bold", "leading-none", "text-forest", "no-underline", "transition-[background-color,color,border-color,transform]", "duration-180", "hover:bg-forest", "hover:text-white"], ["src", "images/landing/reuse-lamp.jpg", "alt", "A pendant lamp made from an upcycled glass bottle", "width", "2048", "height", "1536", "loading", "lazy", 1, "aspect-5/4", "h-auto", "w-full", "object-cover"], [1, "mt-[.7rem]", "text-[.8125rem]", "font-semibold", "text-forest"], ["type", "button", 1, "min-h-9.5", "cursor-pointer", "rounded-full", "border", "px-[.9rem]", "text-[.8125rem]", "font-bold", "text-forest", "transition-[background-color,border-color]", "duration-150", "hover:border-leaf", 3, "click"], [1, "mt-[.15rem]", "font-display", "text-2xl", "leading-[1.1]", "text-forest"], [1, "mt-[.6rem]", "text-[.8125rem]", "leading-[1.45]", "text-[#66746e]"], [1, "mt-[.4rem]", "text-base", "leading-normal", "text-muted-ink"]], template: function Landing_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "main")(1, "section", 0)(2, "div", 1)(3, "div", 2)(4, "h1", 3);
      \u0275\u0275text(5, " Before you throw it away, give it another look. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(6, "p", 4);
      \u0275\u0275text(7, " In Tagum City, RecycLens helps you recognize what an item is made of, prepare it properly, and decide whether to recycle it, reuse it, or hand it to a junkshop. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "div", 5)(9, "a", 6);
      \u0275\u0275text(10, " Identify your waste ");
      \u0275\u0275namespaceSVG();
      \u0275\u0275element(11, "svg", 7);
      \u0275\u0275elementEnd();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(12, "a", 8);
      \u0275\u0275text(13, "See how it works");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(14, "p", 9);
      \u0275\u0275text(15, " Photo guidance, not a guarantee. Check local drop-off rules or ask the junkshop before you bring a load. ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(16, "figure", 10)(17, "div", 11);
      \u0275\u0275listener("mousemove", function Landing_Template_div_mousemove_17_listener($event) {
        return ctx.moveLens($event);
      })("mouseleave", function Landing_Template_div_mouseleave_17_listener() {
        return ctx.hideLens();
      });
      \u0275\u0275element(18, "img", 12);
      \u0275\u0275elementStart(19, "span", 13);
      \u0275\u0275namespaceSVG();
      \u0275\u0275element(20, "svg", 14);
      \u0275\u0275text(21, " Sample preview ");
      \u0275\u0275elementEnd();
      \u0275\u0275namespaceHTML();
      \u0275\u0275element(22, "span", 15);
      \u0275\u0275elementStart(23, "div", 16)(24, "p", 17);
      \u0275\u0275text(25, "Sample read");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "p", 18);
      \u0275\u0275text(27, " PET \xB7 Plastic bottle ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "p", 19);
      \u0275\u0275text(29, " Rinse, keep the cap on, and bag separately. ");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(30, "figcaption", 20);
      \u0275\u0275text(31, " Used PET bottles baled for recycling. Photo: Grendelkhan, CC BY-SA 4.0. ");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(32, "section", 21)(33, "div", 22)(34, "div", 23)(35, "div", 24)(36, "div", 25)(37, "span");
      \u0275\u0275text(38, "Sample scan");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(39, "span", 26);
      \u0275\u0275text(40);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(41, "div", 27);
      \u0275\u0275element(42, "img", 28)(43, "span", 29);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(44, "div", 30)(45, "span", 31);
      \u0275\u0275text(46);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(47, "span", 32);
      \u0275\u0275text(48, "Choose a sample");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(49, "div", 33);
      \u0275\u0275repeaterCreate(50, Landing_For_51_Template, 2, 8, "button", 34, _forTrack02);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(52, "div", 35);
      \u0275\u0275conditionalCreate(53, Landing_Conditional_53_Template, 4, 0)(54, Landing_Conditional_54_Template, 6, 2);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(55, "div", 36)(56, "h2", 37);
      \u0275\u0275text(57, "Look closer before you let go.");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(58, "p", 38);
      \u0275\u0275text(59, " Snap a photo of an item and RecycLens gives you a starting point: what it is likely made of, how to prepare it, and what to do next. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(60, "ul", 39)(61, "li", 40)(62, "strong", 41);
      \u0275\u0275text(63, "See the material");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(64, "span", 42);
      \u0275\u0275text(65, "Get a plain-language read on plastic, paper, glass, metal, or mixed items.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(66, "li", 40)(67, "strong", 41);
      \u0275\u0275text(68, "Know the prep");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(69, "span", 42);
      \u0275\u0275text(70, "Learn whether to rinse, dry, flatten, remove a lid, or keep an item whole.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(71, "li", 40)(72, "strong", 41);
      \u0275\u0275text(73, "Choose the next step");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(74, "span", 42);
      \u0275\u0275text(75, "Decide between recycling, reuse, repair, or a trip to a junkshop.");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(76, "p", 43);
      \u0275\u0275text(77, " Identification is guidance, not a guarantee. When in doubt, ask your local collection point. ");
      \u0275\u0275elementEnd()()()();
      \u0275\u0275element(78, "app-landing-story", 44);
      \u0275\u0275elementStart(79, "section", 45)(80, "div", 46)(81, "div", 36)(82, "h2", 47);
      \u0275\u0275text(83, " Give it another look. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(84, "p", 48);
      \u0275\u0275text(85, " Start with one item. A better waste decision is often one photo away. ");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(86, "div", 49)(87, "a", 50);
      \u0275\u0275text(88, " Get started ");
      \u0275\u0275namespaceSVG();
      \u0275\u0275element(89, "svg", 7);
      \u0275\u0275elementEnd();
      \u0275\u0275namespaceHTML();
      \u0275\u0275elementStart(90, "a", 51);
      \u0275\u0275text(91, "Sign in");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(92, "figure", 23);
      \u0275\u0275element(93, "img", 52);
      \u0275\u0275elementStart(94, "figcaption", 53);
      \u0275\u0275text(95, "One bottle, another job.");
      \u0275\u0275elementEnd()()()()();
    }
    if (rf & 2) {
      \u0275\u0275advance(22);
      \u0275\u0275styleProp("--lens-x", ctx.lensX() + "%")("--lens-y", ctx.lensY() + "%")("left", ctx.lensX(), "%")("top", ctx.lensY(), "%");
      \u0275\u0275classProp("opacity-0", !ctx.lensOn())("opacity-100", ctx.lensOn());
      \u0275\u0275advance(17);
      \u0275\u0275classProp("is-active", ctx.scanning());
      \u0275\u0275advance();
      \u0275\u0275textInterpolate1(" ", ctx.scanning() ? "Reading\u2026" : "Ready", " ");
      \u0275\u0275advance(2);
      \u0275\u0275styleProp("transform", ctx.scanning() ? "scale(1.03)" : null);
      \u0275\u0275property("src", ctx.activeSample().image, \u0275\u0275sanitizeUrl)("alt", ctx.activeSample().alt);
      \u0275\u0275advance();
      \u0275\u0275classProp("is-animating", ctx.scanning());
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate(ctx.activeSample().material);
      \u0275\u0275advance(4);
      \u0275\u0275repeater(ctx.samples);
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.scanning() ? 53 : 54);
    }
  }, dependencies: [LandingStory, LucideScanLine], styles: ["\n[_nghost-%COMP%] {\n  --hero-image: url(/images/landing/hero-pet-bales.jpg);\n}\n.lens[_ngcontent-%COMP%] {\n  background-image: var(--hero-image);\n  background-repeat: no-repeat;\n  background-size: 220%;\n  background-position: var(--lens-x) var(--lens-y);\n}\n.scan-line.is-animating[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_scan .7s ease-in-out;\n}\n@keyframes _ngcontent-%COMP%_scan {\n  0% {\n    top: 0;\n    opacity: 1;\n  }\n  100% {\n    top: 100%;\n    opacity: 0;\n  }\n}\n@keyframes _ngcontent-%COMP%_hero-enter {\n  from {\n    opacity: 0;\n    transform: translateY(18px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes _ngcontent-%COMP%_hero-rise {\n  from {\n    transform: translateY(18px);\n  }\n  to {\n    transform: translateY(0);\n  }\n}\n.hero-copy[_ngcontent-%COMP%]    > *[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_hero-rise .7s cubic-bezier(.2, .7, .2, 1) both;\n}\n.hero-copy[_ngcontent-%COMP%]    > *[_ngcontent-%COMP%]:nth-child(2) {\n  animation-delay: .06s;\n}\n.hero-copy[_ngcontent-%COMP%]    > *[_ngcontent-%COMP%]:nth-child(3) {\n  animation-delay: .12s;\n}\n.hero-copy[_ngcontent-%COMP%]    > *[_ngcontent-%COMP%]:nth-child(4) {\n  animation-delay: .18s;\n}\n.hero-copy[_ngcontent-%COMP%]    > *[_ngcontent-%COMP%]:nth-child(5) {\n  animation-delay: .24s;\n}\n.hero-visual[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_hero-enter .8s .1s cubic-bezier(.2, .7, .2, 1) both;\n}\n/*# sourceMappingURL=landing.css.map */"], changeDetection: 0 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Landing, [{
    type: Component,
    args: [{ selector: "app-landing", imports: [LandingStory, LucideScanLine], host: {
      class: "block overflow-x-clip bg-paper font-sans text-ink"
    }, changeDetection: ChangeDetectionStrategy.OnPush, template: `

<main>
  <section
    class="overflow-clip pb-[clamp(2rem,4vw,3.5rem)] pt-[clamp(1rem,2.5vw,2rem)]"
    aria-labelledby="hero-title"
  >
    <div
      class="wrap grid grid-cols-[minmax(0,1.2fr)_minmax(0,.8fr)] items-center gap-[clamp(1.5rem,3vw,3rem)] max-[900px]:grid-cols-1"
    >
      <div class="hero-copy">
        <h1
          id="hero-title"
          class="max-w-[25ch] text-[clamp(2.6rem,4.8vw,4.6rem)] leading-[.96] tracking-[-.04em] max-[640px]:text-[clamp(1.75rem,8vw,3.2rem)]"
        >
          Before you throw it away, give it another look.
        </h1>
        <p class="mt-[1.6rem] max-w-[47ch] text-[clamp(1rem,1.25vw,1.15rem)] leading-[1.65] text-muted-ink">
          In Tagum City, RecycLens helps you recognize what an item is made of, prepare it properly, and
          decide whether to recycle it, reuse it, or hand it to a junkshop.
        </p>
        <div
          class="mt-8 flex flex-wrap items-center gap-x-7 gap-y-[1.1rem] max-[640px]:flex-col max-[640px]:items-stretch"
        >
          <a
            class="inline-flex min-h-13 items-center justify-center gap-[.6rem] rounded-full border border-transparent bg-leaf px-[1.6rem] text-base font-bold leading-none text-white no-underline transition-[background-color,color,border-color,transform] duration-180 hover:bg-forest max-[640px]:w-full"
            href="#features"
          >
            Identify your waste
            <svg class="h-4.5 w-4.5" lucideArrowRight aria-hidden="true"></svg>
          </a>
          <a
            class="border-b border-current pb-[.15rem] text-base font-bold text-forest no-underline transition-colors duration-150 hover:text-leaf max-[640px]:self-start"
            href="#how-it-works"
            >See how it works</a
          >
        </div>
        <p class="mt-[1.35rem] max-w-[44ch] text-sm leading-[1.55] text-[#5c6a64]">
          Photo guidance, not a guarantee. Check local drop-off rules or ask the junkshop before you bring a load.
        </p>
      </div>

      <figure class="hero-visual relative pb-4 max-[900px]:max-w-140">
        <div
          class="relative z-1 aspect-4/5 cursor-crosshair overflow-hidden bg-forest"
          (mousemove)="moveLens($event)"
          (mouseleave)="hideLens()"
        >
          <img
            class="h-full w-full object-cover object-center"
            src="images/landing/hero-pet-bales.jpg"
            alt="Compressed bales of used PET bottles at a recycling facility"
            width="1920"
            height="1440"
            fetchpriority="high"
          />
          <span
            class="absolute left-3 top-3 inline-flex items-center gap-[.45rem] bg-white px-3 py-[.45rem] text-[.8125rem] font-bold text-forest max-[640px]:left-2 max-[640px]:top-2"
          >
            <svg class="h-3.75 w-3.75 text-leaf" lucideScanLine aria-hidden="true"></svg>
            Sample preview
          </span>
          <span
            class="lens pointer-events-none absolute h-37.5 w-37.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-mint transition-opacity duration-150 [@media(hover:none)]:hidden"
            [class.opacity-0]="!lensOn()"
            [class.opacity-100]="lensOn()"
            [style.--lens-x]="lensX() + '%'"
            [style.--lens-y]="lensY() + '%'"
            [style.left.%]="lensX()"
            [style.top.%]="lensY()"
            aria-hidden="true"
          ></span>
          <div
            class="absolute bottom-3 left-3 right-3 border-l-4 border-mint bg-white px-[1rem] py-3 max-[640px]:bottom-2 max-[640px]:left-2 max-[640px]:right-2 max-[640px]:px-[.75rem] max-[640px]:py-[.7rem]"
          >
            <p class="text-[.8125rem] font-bold text-leaf">Sample read</p>
            <p class="mt-[.2rem] font-display text-[1.35rem] leading-[1.1] text-forest max-[640px]:text-[1.15rem]">
              PET \xB7 Plastic bottle
            </p>
            <p class="mt-[.3rem] text-sm leading-[1.45] text-muted-ink">
              Rinse, keep the cap on, and bag separately.
            </p>
          </div>
        </div>
        <figcaption class="mt-[.8rem] text-[.8125rem] leading-[1.4] text-[#5c6a64]">
          Used PET bottles baled for recycling. Photo: Grendelkhan, CC BY-SA 4.0.
        </figcaption>
      </figure>
    </div>
  </section>

  <section class="scroll-mt-22.5 py-[clamp(3.5rem,7vw,6.5rem)]" id="features" aria-labelledby="identify-title">
    <div
      class="wrap grid grid-cols-[minmax(0,1.02fr)_minmax(0,.98fr)] items-center gap-[clamp(2rem,5vw,4.5rem)] max-[900px]:grid-cols-1"
    >
      <div class="relative max-[900px]:max-w-140" data-reveal>
        <div class="relative z-1 bg-forest p-3">
          <div class="flex items-center justify-between gap-4 px-1 pb-3 pt-0.5 text-[.8125rem] font-semibold text-[#a8c1b7]">
            <span>Sample scan</span>
            <span class="text-mint" [class.is-active]="scanning()">
              {{ scanning() ? 'Reading\u2026' : 'Ready' }}
            </span>
          </div>
          <div class="relative aspect-4/3 overflow-hidden bg-[#0b2b22]">
            <img
              class="h-full w-full object-cover transition-transform duration-500"
              [src]="activeSample().image"
              [alt]="activeSample().alt"
              width="1600"
              height="1200"
              loading="lazy"
              [style.transform]="scanning() ? 'scale(1.03)' : null"
            />
            <span
              class="scan-line absolute inset-x-0 top-0 h-0.5 bg-mint opacity-[0]"
              [class.is-animating]="scanning()"
              aria-hidden="true"
            ></span>
          </div>
          <div class="flex items-center justify-between gap-4 px-1 pb-0.5 pt-3 text-[.8125rem] font-semibold text-[#a8c1b7]">
            <span class="font-bold text-white">{{ activeSample().material }}</span>
            <span class="text-[#8eaba0]">Choose a sample</span>
          </div>
        </div>

        <div class="relative z-1 mt-[.9rem] flex flex-wrap gap-2" role="group" aria-label="Choose a sample item">
          @for (sample of samples; track sample.key) {
            <button
              type="button"
              class="min-h-9.5 cursor-pointer rounded-full border px-[.9rem] text-[.8125rem] font-bold text-forest transition-[background-color,border-color] duration-150 hover:border-leaf"
              [class.border-line-strong]="sample.key !== activeSampleKey()"
              [class.border-mint]="sample.key === activeSampleKey()"
              [class.bg-mint]="sample.key === activeSampleKey()"
              [attr.aria-pressed]="sample.key === activeSampleKey()"
              (click)="selectSample(sample.key)"
            >
              {{ sample.label }}
            </button>
          }
        </div>

        <div
          class="relative z-1 mt-4 border-t-4 border-mint bg-white px-5 py-[1.2rem] max-[640px]:p-4"
          aria-live="polite"
        >
          @if (scanning()) {
            <p class="mt-[.15rem] font-display text-2xl leading-[1.1] text-forest">Looking for material cues\u2026</p>
            <p class="mt-[.6rem] text-[.8125rem] leading-[1.45] text-[#66746e]">
              This is a sample preview, not a live camera scan.
            </p>
          } @else {
            <p class="mt-[.15rem] font-display text-2xl leading-[1.1] text-forest">{{ activeSample().material }}</p>
            <p class="mt-[.4rem] text-base leading-normal text-muted-ink">{{ activeSample().guidance }}</p>
            <p class="mt-[.6rem] text-[.8125rem] leading-[1.45] text-[#66746e]">
              Suggested read only. Confirm the material and local acceptance rules before sorting.
            </p>
          }
        </div>
      </div>

      <div data-reveal>
        <h2 id="identify-title" class="max-w-[14ch] text-[clamp(2.2rem,4vw,3.9rem)]">Look closer before you let go.</h2>
        <p class="mt-5 max-w-[50ch] text-[1.125rem] leading-[1.65] text-muted-ink">
          Snap a photo of an item and RecycLens gives you a starting point: what it is likely made of, how to
          prepare it, and what to do next.
        </p>
        <ul class="mt-[1.9rem] grid gap-[1.1rem]">
          <li
            class="relative pl-[1.35rem] before:absolute before:left-0 before:top-[.55em] before:h-2 before:w-2 before:bg-mint before:content-['']"
          >
            <strong class="block text-base text-forest">See the material</strong>
            <span class="mt-[.15rem] block text-base leading-normal text-muted-ink"
              >Get a plain-language read on plastic, paper, glass, metal, or mixed items.</span
            >
          </li>
          <li
            class="relative pl-[1.35rem] before:absolute before:left-0 before:top-[.55em] before:h-2 before:w-2 before:bg-mint before:content-['']"
          >
            <strong class="block text-base text-forest">Know the prep</strong>
            <span class="mt-[.15rem] block text-base leading-normal text-muted-ink"
              >Learn whether to rinse, dry, flatten, remove a lid, or keep an item whole.</span
            >
          </li>
          <li
            class="relative pl-[1.35rem] before:absolute before:left-0 before:top-[.55em] before:h-2 before:w-2 before:bg-mint before:content-['']"
          >
            <strong class="block text-base text-forest">Choose the next step</strong>
            <span class="mt-[.15rem] block text-base leading-normal text-muted-ink"
              >Decide between recycling, reuse, repair, or a trip to a junkshop.</span
            >
          </li>
        </ul>
        <p class="mt-7 max-w-[46ch] text-sm leading-normal text-[#5c6a64]">
          Identification is guidance, not a guarantee. When in doubt, ask your local collection point.
        </p>
      </div>
    </div>
  </section>

  <app-landing-story class="block" />

  <section class="bg-mint py-[clamp(3.5rem,7vw,6.5rem)] text-forest" aria-labelledby="final-title">
    <div
      class="wrap grid grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)] items-center gap-[clamp(2rem,5vw,4.5rem)] max-[900px]:grid-cols-1"
    >
      <div data-reveal>
        <h2
          id="final-title"
          class="text-[clamp(2.2rem,4.8vw,4.6rem)] leading-[.95]"
        >
          Give it another look.
        </h2>
        <p class="mt-[.9rem] max-w-[40ch] text-[1.125rem] leading-[1.55]">
          Start with one item. A better waste decision is often one photo away.
        </p>
        <div class="mt-[1.8rem] flex flex-wrap gap-[.8rem]">
<a
        class="cursor-pointer inline-flex min-h-13 items-center justify-center gap-[.6rem] rounded-full border border-transparent bg-forest px-[1.6rem] text-base font-bold leading-none text-mint no-underline transition-[background-color,color,border-color,transform] duration-180 hover:bg-[#0a3d2f]"
        routerLink="/register"
      >
        Get started
            <svg class="h-4.5 w-4.5" lucideArrowRight aria-hidden="true"></svg>
          </a>
          <a
            class="cursor-pointer inline-flex min-h-13 items-center justify-center gap-[.6rem] rounded-full border border-forest bg-transparent px-[1.6rem] text-base font-bold leading-none text-forest no-underline transition-[background-color,color,border-color,transform] duration-180 hover:bg-forest hover:text-white"
            routerLink="/login"
            >Sign in</a
          >
        </div>
      </div>
      <figure class="relative max-[900px]:max-w-140" data-reveal>
        <img
          class="aspect-5/4 h-auto w-full object-cover"
          src="images/landing/reuse-lamp.jpg"
          alt="A pendant lamp made from an upcycled glass bottle"
          width="2048"
          height="1536"
          loading="lazy"
        />
        <figcaption class="mt-[.7rem] text-[.8125rem] font-semibold text-forest">One bottle, another job.</figcaption>
      </figure>
    </div>
  </section>
</main>

`, styles: ["/* src/app/features/landing/pages/landing/landing.css */\n:host {\n  --hero-image: url(/images/landing/hero-pet-bales.jpg);\n}\n.lens {\n  background-image: var(--hero-image);\n  background-repeat: no-repeat;\n  background-size: 220%;\n  background-position: var(--lens-x) var(--lens-y);\n}\n.scan-line.is-animating {\n  animation: scan .7s ease-in-out;\n}\n@keyframes scan {\n  0% {\n    top: 0;\n    opacity: 1;\n  }\n  100% {\n    top: 100%;\n    opacity: 0;\n  }\n}\n@keyframes hero-enter {\n  from {\n    opacity: 0;\n    transform: translateY(18px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@keyframes hero-rise {\n  from {\n    transform: translateY(18px);\n  }\n  to {\n    transform: translateY(0);\n  }\n}\n.hero-copy > * {\n  animation: hero-rise .7s cubic-bezier(.2, .7, .2, 1) both;\n}\n.hero-copy > *:nth-child(2) {\n  animation-delay: .06s;\n}\n.hero-copy > *:nth-child(3) {\n  animation-delay: .12s;\n}\n.hero-copy > *:nth-child(4) {\n  animation-delay: .18s;\n}\n.hero-copy > *:nth-child(5) {\n  animation-delay: .24s;\n}\n.hero-visual {\n  animation: hero-enter .8s .1s cubic-bezier(.2, .7, .2, 1) both;\n}\n/*# sourceMappingURL=landing.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Landing, { className: "Landing", filePath: "src/app/features/landing/pages/landing/landing.ts", lineNumber: 62 });
})();

// src/app/shared/layout/landing-layout/landing-root-layout/landing-root-layout.ts
var LandingRootLayout = class _LandingRootLayout {
  static \u0275fac = function LandingRootLayout_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LandingRootLayout)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LandingRootLayout, selectors: [["app-landing-root-layout"]], decls: 4, vars: 0, consts: [[1, "landing-shell"]], template: function LandingRootLayout_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275element(1, "app-landing-navbar")(2, "app-landing")(3, "app-landing-footer");
      \u0275\u0275elementEnd();
    }
  }, dependencies: [LandingNavbar, LandingFooter, Landing], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n  min-height: 100vh;\n}\n.landing-shell[_ngcontent-%COMP%] {\n  display: flex;\n  min-height: 100vh;\n  flex-direction: column;\n}\n.landing-shell[_ngcontent-%COMP%]    > app-landing[_ngcontent-%COMP%] {\n  flex: 1;\n}\n/*# sourceMappingURL=landing-root-layout.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LandingRootLayout, [{
    type: Component,
    args: [{ selector: "app-landing-root-layout", imports: [LandingNavbar, LandingFooter, Landing], template: '<div class="landing-shell">\n  <app-landing-navbar />\n  <app-landing />\n  <app-landing-footer />\n</div>', styles: ["/* src/app/shared/layout/landing-layout/landing-root-layout/landing-root-layout.css */\n:host {\n  display: block;\n  min-height: 100vh;\n}\n.landing-shell {\n  display: flex;\n  min-height: 100vh;\n  flex-direction: column;\n}\n.landing-shell > app-landing {\n  flex: 1;\n}\n/*# sourceMappingURL=landing-root-layout.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LandingRootLayout, { className: "LandingRootLayout", filePath: "src/app/shared/layout/landing-layout/landing-root-layout/landing-root-layout.ts", lineNumber: 12 });
})();
export {
  LandingRootLayout
};
//# sourceMappingURL=chunk-2CFGSFBP.js.map
