import {
  LucideBookOpen,
  LucideCamera,
  LucideChevronDown,
  LucideCircleDollarSign,
  LucideHouse,
  LucideLogOut,
  LucideMapPin,
  LucideScanLine,
  LucideStore,
  LucideUserRound,
  LucideWallet
} from "./chunk-KDPXG3XI.js";
import {
  NgTemplateOutlet,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet
} from "./chunk-D2W3YCTZ.js";
import {
  Component,
  ElementRef,
  HostListener,
  Input,
  ViewChild,
  ViewChildren,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementContainer,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵloadQuery,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵqueryRefresh,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵresetView,
  ɵɵresolveDocument,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵtemplate,
  ɵɵtemplateRefExtractor,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵviewQuery
} from "./chunk-INBR2VCD.js";
import "./chunk-VUJOFXKG.js";

// src/app/shared/components/user-profile-menu/user-profile-menu.ts
var _c0 = ["trigger"];
var _c1 = ["menuItem"];
function UserProfileMenu_ng_container_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function UserProfileMenu_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 7)(1, "span", 8);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 9);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "span", 10);
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(6, "svg", 11);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.account.displayName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.account.email);
  }
}
function UserProfileMenu_Conditional_5_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function UserProfileMenu_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 6)(1, "div", 12);
    \u0275\u0275template(2, UserProfileMenu_Conditional_5_ng_container_2_Template, 1, 0, "ng-container", 5);
    \u0275\u0275elementStart(3, "span", 13)(4, "span", 14);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "span", 15);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(8, "div", 16);
    \u0275\u0275listener("keydown", function UserProfileMenu_Conditional_5_Template_div_keydown_8_listener($event) {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.onMenuKeydown($event));
    });
    \u0275\u0275elementStart(9, "button", 17, 2);
    \u0275\u0275listener("click", function UserProfileMenu_Conditional_5_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.signOut());
    });
    \u0275\u0275elementStart(11, "span", 18);
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(12, "svg", 19);
    \u0275\u0275elementEnd();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(13, "span");
    \u0275\u0275text(14, "Sign out");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    const avatarMark_r3 = \u0275\u0275reference(7);
    \u0275\u0275advance(2);
    \u0275\u0275property("ngTemplateOutlet", avatarMark_r3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r0.account.displayName);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.account.email);
    \u0275\u0275advance();
    \u0275\u0275property("id", ctx_r0.menuId);
  }
}
function UserProfileMenu_ng_template_6_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "img", 21);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275property("src", ctx_r0.account.avatarUrl, \u0275\u0275sanitizeUrl);
  }
}
function UserProfileMenu_ng_template_6_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.account.avatarInitial);
  }
}
function UserProfileMenu_ng_template_6_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 22);
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(1, "svg", 23);
    \u0275\u0275elementEnd();
  }
}
function UserProfileMenu_ng_template_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 20);
    \u0275\u0275conditionalCreate(1, UserProfileMenu_ng_template_6_Conditional_1_Template, 1, 1, "img", 21)(2, UserProfileMenu_ng_template_6_Conditional_2_Template, 2, 1, "span")(3, UserProfileMenu_ng_template_6_Conditional_3_Template, 2, 0, "span", 22);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.account.avatarUrl ? 1 : ctx_r0.account.avatarInitial ? 2 : 3);
  }
}
var UserProfileMenu = class _UserProfileMenu {
  host;
  router;
  static instanceCount = 0;
  /** 'sidebar' = desktop, the menu rises above the trigger. 'header' = mobile, it drops down. */
  variant = "sidebar";
  trigger;
  menuItems;
  open = false;
  /** Both instances stay in the DOM (one is hidden by CSS), so ids must never collide. */
  menuId = `user-profile-menu-${_UserProfileMenu.instanceCount += 1}`;
  /**
   * The account the desktop sidebar already displays, kept here as the single
   * source so the desktop and mobile menus can never drift apart.
   */
  account = {
    displayName: "User Account",
    email: "user@example.com",
    avatarUrl: "",
    avatarInitial: "U"
  };
  constructor(host, router) {
    this.host = host;
    this.router = router;
  }
  onTriggerClick() {
    if (this.open) {
      this.closeMenu();
    } else {
      this.openMenu("first");
    }
  }
  onTriggerArrow(focus) {
    this.openMenu(focus);
  }
  /** The panel only exists once `open` is true, so focus lands one tick later. */
  openMenu(focus = "first") {
    if (this.open) {
      return;
    }
    this.open = true;
    setTimeout(() => {
      if (focus === "none") {
        this.trigger?.nativeElement.focus();
      } else {
        this.focusEdgeItem(focus);
      }
    });
  }
  closeMenu(restoreFocus = false) {
    if (!this.open) {
      return;
    }
    this.open = false;
    if (restoreFocus) {
      this.trigger?.nativeElement.focus();
    }
  }
  /** The one sign-out path shared by the desktop sidebar and the mobile header. */
  signOut() {
    this.closeMenu(true);
    void this.router.navigateByUrl("/login");
  }
  onMenuKeydown(event) {
    const items = this.menuItems?.toArray() ?? [];
    if (items.length === 0) {
      return;
    }
    const current = items.findIndex((item) => item.nativeElement === document.activeElement);
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        this.focusItemAt(items, current < 0 ? 0 : current + 1);
        break;
      case "ArrowUp":
        event.preventDefault();
        this.focusItemAt(items, current < 0 ? items.length - 1 : current - 1);
        break;
      case "Home":
        event.preventDefault();
        this.focusItemAt(items, 0);
        break;
      case "End":
        event.preventDefault();
        this.focusItemAt(items, items.length - 1);
        break;
      case "Tab":
        event.preventDefault();
        this.closeMenu(true);
        break;
    }
  }
  onDocumentClick(event) {
    if (!this.open) {
      return;
    }
    const target = event.target;
    if (target instanceof Node && this.host.nativeElement.contains(target)) {
      return;
    }
    this.closeMenu();
  }
  onEscape() {
    this.closeMenu(true);
  }
  focusEdgeItem(which) {
    const items = this.menuItems?.toArray() ?? [];
    const target = which === "first" ? items[0] : items[items.length - 1];
    target?.nativeElement.focus();
  }
  focusItemAt(items, index) {
    const normalized = (index % items.length + items.length) % items.length;
    items[normalized]?.nativeElement.focus();
  }
  static \u0275fac = function UserProfileMenu_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UserProfileMenu)(\u0275\u0275directiveInject(ElementRef), \u0275\u0275directiveInject(Router));
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UserProfileMenu, selectors: [["app-user-profile-menu"]], viewQuery: function UserProfileMenu_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuery(_c0, 5)(_c1, 5);
    }
    if (rf & 2) {
      let _t;
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.trigger = _t.first);
      \u0275\u0275queryRefresh(_t = \u0275\u0275loadQuery()) && (ctx.menuItems = _t);
    }
  }, hostBindings: function UserProfileMenu_HostBindings(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275listener("click", function UserProfileMenu_click_HostBindingHandler($event) {
        return ctx.onDocumentClick($event);
      }, \u0275\u0275resolveDocument)("keydown.escape", function UserProfileMenu_keydown_escape_HostBindingHandler() {
        return ctx.onEscape();
      }, \u0275\u0275resolveDocument);
    }
  }, inputs: { variant: "variant" }, decls: 8, vars: 10, consts: [["trigger", ""], ["avatarMark", ""], ["menuItem", ""], [1, "profile-menu"], ["type", "button", "aria-haspopup", "menu", 1, "profile-trigger", 3, "click", "keydown.arrowdown", "keydown.arrowup"], [4, "ngTemplateOutlet"], [1, "profile-panel"], [1, "min-w-0", "flex-1", "text-left"], [1, "block", "truncate", "text-[13px]", "font-semibold", "leading-tight", "text-ink"], [1, "mt-0.5", "block", "truncate", "text-[11.5px]", "leading-tight", "text-muted-ink"], ["aria-hidden", "true", 1, "profile-chevron"], ["lucideChevronDown", "", "focusable", "false"], [1, "profile-identity"], [1, "min-w-0"], [1, "profile-identity__name"], [1, "profile-identity__email"], ["role", "menu", "aria-label", "Account actions", 1, "profile-actions", 3, "keydown", "id"], ["type", "button", "role", "menuitem", 1, "profile-action", 3, "click"], ["aria-hidden", "true", 1, "profile-action__icon"], ["lucideLogOut", "", "focusable", "false"], ["aria-hidden", "true", 1, "profile-avatar"], ["alt", "", 3, "src"], [1, "profile-avatar__fallback"], ["lucideUserRound", "", "focusable", "false"]], template: function UserProfileMenu_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 3)(1, "button", 4, 0);
      \u0275\u0275listener("click", function UserProfileMenu_Template_button_click_1_listener() {
        return ctx.onTriggerClick();
      })("keydown.arrowdown", function UserProfileMenu_Template_button_keydown_arrowdown_1_listener() {
        return ctx.onTriggerArrow("first");
      })("keydown.arrowup", function UserProfileMenu_Template_button_keydown_arrowup_1_listener() {
        return ctx.onTriggerArrow("last");
      });
      \u0275\u0275template(3, UserProfileMenu_ng_container_3_Template, 1, 0, "ng-container", 5);
      \u0275\u0275conditionalCreate(4, UserProfileMenu_Conditional_4_Template, 7, 2);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(5, UserProfileMenu_Conditional_5_Template, 15, 4, "div", 6);
      \u0275\u0275template(6, UserProfileMenu_ng_template_6_Template, 4, 1, "ng-template", null, 1, \u0275\u0275templateRefExtractor);
      \u0275\u0275elementEnd();
    }
    if (rf & 2) {
      const avatarMark_r3 = \u0275\u0275reference(7);
      \u0275\u0275classProp("profile-menu--sidebar", ctx.variant === "sidebar")("profile-menu--header", ctx.variant === "header");
      \u0275\u0275advance();
      \u0275\u0275attribute("aria-expanded", ctx.open)("aria-controls", ctx.open ? ctx.menuId : null)("aria-label", ctx.variant === "header" ? "Open account menu" : null);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngTemplateOutlet", avatarMark_r3);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.variant === "sidebar" ? 4 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.open ? 5 : -1);
    }
  }, dependencies: [NgTemplateOutlet, LucideChevronDown, LucideLogOut, LucideUserRound], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n}\n.profile-menu[_ngcontent-%COMP%] {\n  position: relative;\n}\n.profile-trigger[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  border: 0;\n  background-color: transparent;\n  color: inherit;\n  cursor: pointer;\n  text-align: left;\n  -webkit-tap-highlight-color: transparent;\n  transition: background-color 160ms ease;\n}\n.profile-trigger[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--color-forest, #003527);\n  outline-offset: 2px;\n}\n.profile-menu--sidebar[_ngcontent-%COMP%]   .profile-trigger[_ngcontent-%COMP%] {\n  width: calc(100% + 1rem);\n  min-height: 2.75rem;\n  margin: -0.25rem -0.5rem;\n  padding: 0.25rem 0.5rem;\n  border-radius: 0.625rem;\n}\n.profile-menu--header[_ngcontent-%COMP%]   .profile-trigger[_ngcontent-%COMP%] {\n  justify-content: center;\n  width: 2.75rem;\n  height: 2.75rem;\n  padding: 0;\n  border-radius: 999px;\n}\n.profile-menu--sidebar[_ngcontent-%COMP%]   .profile-trigger[_ngcontent-%COMP%]:hover, \n.profile-menu--header[_ngcontent-%COMP%]   .profile-trigger[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-mist, #f0f4f8);\n}\n.profile-avatar[_ngcontent-%COMP%] {\n  display: grid;\n  flex: 0 0 auto;\n  place-items: center;\n  width: 2.25rem;\n  height: 2.25rem;\n  overflow: hidden;\n  border-radius: 999px;\n  background-color: var(--color-mint, #6cf8bb);\n  color: var(--color-forest, #003527);\n  font-size: 0.8125rem;\n  font-weight: 700;\n  line-height: 1;\n}\n.profile-avatar[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.profile-avatar__fallback[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 1.125rem;\n  height: 1.125rem;\n  stroke-width: 1.9;\n}\n.profile-chevron[_ngcontent-%COMP%] {\n  display: grid;\n  flex: 0 0 auto;\n  place-items: center;\n  width: 1rem;\n  height: 1rem;\n  color: var(--color-muted-ink, #404944);\n  transition: transform 160ms ease;\n}\n.profile-chevron[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 1rem;\n  height: 1rem;\n  stroke-width: 1.9;\n}\n.profile-trigger[aria-expanded=true][_ngcontent-%COMP%]   .profile-chevron[_ngcontent-%COMP%] {\n  transform: rotate(180deg);\n}\n.profile-panel[_ngcontent-%COMP%] {\n  position: absolute;\n  z-index: 50;\n  overflow: hidden;\n  border: 1px solid var(--color-line, #e4e9ed);\n  border-radius: 0.875rem;\n  background-color: #ffffff;\n  box-shadow: 0 14px 30px rgb(0 53 39 / 16%);\n  animation: _ngcontent-%COMP%_profile-panel-in 140ms ease-out;\n}\n.profile-menu--sidebar[_ngcontent-%COMP%]   .profile-panel[_ngcontent-%COMP%] {\n  right: 0;\n  bottom: calc(100% + 0.5rem);\n  left: 0;\n}\n.profile-menu--header[_ngcontent-%COMP%]   .profile-panel[_ngcontent-%COMP%] {\n  top: calc(100% + 0.5rem);\n  right: 0;\n  width: min(17rem, calc(100vw - 2rem));\n  max-height: calc(100dvh - 11rem);\n  overflow-y: auto;\n}\n@keyframes _ngcontent-%COMP%_profile-panel-in {\n  from {\n    opacity: 0;\n    transform: translateY(-4px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.profile-identity[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.625rem;\n  padding: 0.75rem 0.875rem;\n  border-bottom: 1px solid var(--color-line, #e4e9ed);\n  background-color: var(--color-paper, #f6fafe);\n}\n.profile-identity__name[_ngcontent-%COMP%], \n.profile-identity__email[_ngcontent-%COMP%] {\n  display: block;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.profile-identity__name[_ngcontent-%COMP%] {\n  color: var(--color-ink, #171c1f);\n  font-size: 0.8125rem;\n  font-weight: 600;\n  line-height: 1.25;\n}\n.profile-identity__email[_ngcontent-%COMP%] {\n  margin-top: 0.125rem;\n  color: var(--color-muted-ink, #404944);\n  font-size: 0.71875rem;\n  line-height: 1.25;\n}\n.profile-actions[_ngcontent-%COMP%] {\n  padding: 0.375rem;\n}\n.profile-action[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.625rem;\n  width: 100%;\n  min-height: 2.5rem;\n  padding: 0.5rem 0.625rem;\n  border: 0;\n  border-radius: 0.5rem;\n  background-color: transparent;\n  color: #b03030;\n  font-size: 0.8125rem;\n  font-weight: 600;\n  cursor: pointer;\n  text-align: left;\n  transition: background-color 160ms ease;\n}\n.profile-action[_ngcontent-%COMP%]:hover {\n  background-color: #fef2f2;\n}\n.profile-action[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--color-forest, #003527);\n  outline-offset: -2px;\n}\n.profile-action__icon[_ngcontent-%COMP%] {\n  display: grid;\n  flex: 0 0 auto;\n  place-items: center;\n  width: 1rem;\n  height: 1rem;\n}\n.profile-action__icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 1rem;\n  height: 1rem;\n  stroke-width: 1.9;\n}\n@media (prefers-reduced-motion: reduce) {\n  .profile-trigger[_ngcontent-%COMP%], \n   .profile-chevron[_ngcontent-%COMP%] {\n    transition: none;\n  }\n  .profile-panel[_ngcontent-%COMP%] {\n    animation: none;\n  }\n}\n/*# sourceMappingURL=user-profile-menu.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserProfileMenu, [{
    type: Component,
    args: [{ selector: "app-user-profile-menu", imports: [NgTemplateOutlet, LucideChevronDown, LucideLogOut, LucideUserRound], template: `<div
  class="profile-menu"
  [class.profile-menu--sidebar]="variant === 'sidebar'"
  [class.profile-menu--header]="variant === 'header'"
>
  <button
    #trigger
    type="button"
    class="profile-trigger"
    aria-haspopup="menu"
    [attr.aria-expanded]="open"
    [attr.aria-controls]="open ? menuId : null"
    [attr.aria-label]="variant === 'header' ? 'Open account menu' : null"
    (click)="onTriggerClick()"
    (keydown.arrowdown)="onTriggerArrow('first')"
    (keydown.arrowup)="onTriggerArrow('last')"
  >
    <ng-container *ngTemplateOutlet="avatarMark"></ng-container>

    @if (variant === 'sidebar') {
      <span class="min-w-0 flex-1 text-left">
        <span class="block truncate text-[13px] font-semibold leading-tight text-ink">{{
          account.displayName
        }}</span>
        <span class="mt-0.5 block truncate text-[11.5px] leading-tight text-muted-ink">{{
          account.email
        }}</span>
      </span>
      <span class="profile-chevron" aria-hidden="true">
        <svg lucideChevronDown focusable="false"></svg>
      </span>
    }
  </button>

  @if (open) {
    <div class="profile-panel">
      <div class="profile-identity">
        <ng-container *ngTemplateOutlet="avatarMark"></ng-container>
        <span class="min-w-0">
          <span class="profile-identity__name">{{ account.displayName }}</span>
          <span class="profile-identity__email">{{ account.email }}</span>
        </span>
      </div>

      <div
        class="profile-actions"
        [id]="menuId"
        role="menu"
        aria-label="Account actions"
        (keydown)="onMenuKeydown($event)"
      >
        <button #menuItem type="button" role="menuitem" class="profile-action" (click)="signOut()">
          <span class="profile-action__icon" aria-hidden="true">
            <svg lucideLogOut focusable="false"></svg>
          </span>
          <span>Sign out</span>
        </button>
      </div>
    </div>
  }

  <ng-template #avatarMark>
    <span class="profile-avatar" aria-hidden="true">
      @if (account.avatarUrl) {
        <img [src]="account.avatarUrl" alt="" />
      } @else if (account.avatarInitial) {
        <span>{{ account.avatarInitial }}</span>
      } @else {
        <span class="profile-avatar__fallback">
          <svg lucideUserRound focusable="false"></svg>
        </span>
      }
    </span>
  </ng-template>
</div>`, styles: ["/* src/app/shared/components/user-profile-menu/user-profile-menu.css */\n:host {\n  display: block;\n}\n.profile-menu {\n  position: relative;\n}\n.profile-trigger {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  border: 0;\n  background-color: transparent;\n  color: inherit;\n  cursor: pointer;\n  text-align: left;\n  -webkit-tap-highlight-color: transparent;\n  transition: background-color 160ms ease;\n}\n.profile-trigger:focus-visible {\n  outline: 2px solid var(--color-forest, #003527);\n  outline-offset: 2px;\n}\n.profile-menu--sidebar .profile-trigger {\n  width: calc(100% + 1rem);\n  min-height: 2.75rem;\n  margin: -0.25rem -0.5rem;\n  padding: 0.25rem 0.5rem;\n  border-radius: 0.625rem;\n}\n.profile-menu--header .profile-trigger {\n  justify-content: center;\n  width: 2.75rem;\n  height: 2.75rem;\n  padding: 0;\n  border-radius: 999px;\n}\n.profile-menu--sidebar .profile-trigger:hover,\n.profile-menu--header .profile-trigger:hover {\n  background-color: var(--color-mist, #f0f4f8);\n}\n.profile-avatar {\n  display: grid;\n  flex: 0 0 auto;\n  place-items: center;\n  width: 2.25rem;\n  height: 2.25rem;\n  overflow: hidden;\n  border-radius: 999px;\n  background-color: var(--color-mint, #6cf8bb);\n  color: var(--color-forest, #003527);\n  font-size: 0.8125rem;\n  font-weight: 700;\n  line-height: 1;\n}\n.profile-avatar img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.profile-avatar__fallback svg {\n  width: 1.125rem;\n  height: 1.125rem;\n  stroke-width: 1.9;\n}\n.profile-chevron {\n  display: grid;\n  flex: 0 0 auto;\n  place-items: center;\n  width: 1rem;\n  height: 1rem;\n  color: var(--color-muted-ink, #404944);\n  transition: transform 160ms ease;\n}\n.profile-chevron svg {\n  width: 1rem;\n  height: 1rem;\n  stroke-width: 1.9;\n}\n.profile-trigger[aria-expanded=true] .profile-chevron {\n  transform: rotate(180deg);\n}\n.profile-panel {\n  position: absolute;\n  z-index: 50;\n  overflow: hidden;\n  border: 1px solid var(--color-line, #e4e9ed);\n  border-radius: 0.875rem;\n  background-color: #ffffff;\n  box-shadow: 0 14px 30px rgb(0 53 39 / 16%);\n  animation: profile-panel-in 140ms ease-out;\n}\n.profile-menu--sidebar .profile-panel {\n  right: 0;\n  bottom: calc(100% + 0.5rem);\n  left: 0;\n}\n.profile-menu--header .profile-panel {\n  top: calc(100% + 0.5rem);\n  right: 0;\n  width: min(17rem, calc(100vw - 2rem));\n  max-height: calc(100dvh - 11rem);\n  overflow-y: auto;\n}\n@keyframes profile-panel-in {\n  from {\n    opacity: 0;\n    transform: translateY(-4px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.profile-identity {\n  display: flex;\n  align-items: center;\n  gap: 0.625rem;\n  padding: 0.75rem 0.875rem;\n  border-bottom: 1px solid var(--color-line, #e4e9ed);\n  background-color: var(--color-paper, #f6fafe);\n}\n.profile-identity__name,\n.profile-identity__email {\n  display: block;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.profile-identity__name {\n  color: var(--color-ink, #171c1f);\n  font-size: 0.8125rem;\n  font-weight: 600;\n  line-height: 1.25;\n}\n.profile-identity__email {\n  margin-top: 0.125rem;\n  color: var(--color-muted-ink, #404944);\n  font-size: 0.71875rem;\n  line-height: 1.25;\n}\n.profile-actions {\n  padding: 0.375rem;\n}\n.profile-action {\n  display: flex;\n  align-items: center;\n  gap: 0.625rem;\n  width: 100%;\n  min-height: 2.5rem;\n  padding: 0.5rem 0.625rem;\n  border: 0;\n  border-radius: 0.5rem;\n  background-color: transparent;\n  color: #b03030;\n  font-size: 0.8125rem;\n  font-weight: 600;\n  cursor: pointer;\n  text-align: left;\n  transition: background-color 160ms ease;\n}\n.profile-action:hover {\n  background-color: #fef2f2;\n}\n.profile-action:focus-visible {\n  outline: 2px solid var(--color-forest, #003527);\n  outline-offset: -2px;\n}\n.profile-action__icon {\n  display: grid;\n  flex: 0 0 auto;\n  place-items: center;\n  width: 1rem;\n  height: 1rem;\n}\n.profile-action__icon svg {\n  width: 1rem;\n  height: 1rem;\n  stroke-width: 1.9;\n}\n@media (prefers-reduced-motion: reduce) {\n  .profile-trigger,\n  .profile-chevron {\n    transition: none;\n  }\n  .profile-panel {\n    animation: none;\n  }\n}\n/*# sourceMappingURL=user-profile-menu.css.map */\n"] }]
  }], () => [{ type: ElementRef }, { type: Router }], { variant: [{
    type: Input,
    args: [{ required: true }]
  }], trigger: [{
    type: ViewChild,
    args: ["trigger"]
  }], menuItems: [{
    type: ViewChildren,
    args: ["menuItem"]
  }], onDocumentClick: [{
    type: HostListener,
    args: ["document:click", ["$event"]]
  }], onEscape: [{
    type: HostListener,
    args: ["document:keydown.escape"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UserProfileMenu, { className: "UserProfileMenu", filePath: "src/app/shared/components/user-profile-menu/user-profile-menu.ts", lineNumber: 29 });
})();

// src/app/shared/layout/user-layout/user-sidebar/user-sidebar.ts
var _c02 = (a0) => ({ exact: a0 });
var _forTrack0 = ($index, $item) => $item.path;
function UserSidebar_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function UserSidebar_ng_container_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function UserSidebar_ng_container_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function UserSidebar_ng_container_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementContainer(0);
  }
}
function UserSidebar_For_13_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 13);
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(1, "svg", 16);
    \u0275\u0275elementEnd();
  }
}
function UserSidebar_For_13_Conditional_3_Case_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "svg", 17);
  }
}
function UserSidebar_For_13_Conditional_3_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "svg", 18);
  }
}
function UserSidebar_For_13_Conditional_3_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "svg", 19);
  }
}
function UserSidebar_For_13_Conditional_3_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "svg", 20);
  }
}
function UserSidebar_For_13_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 14);
    \u0275\u0275conditionalCreate(1, UserSidebar_For_13_Conditional_3_Case_1_Template, 1, 0, ":svg:svg", 17)(2, UserSidebar_For_13_Conditional_3_Case_2_Template, 1, 0, ":svg:svg", 18)(3, UserSidebar_For_13_Conditional_3_Case_3_Template, 1, 0, ":svg:svg", 19)(4, UserSidebar_For_13_Conditional_3_Case_4_Template, 1, 0, ":svg:svg", 20);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    let tmp_14_0;
    const item_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional((tmp_14_0 = item_r1.icon) === "home" ? 1 : tmp_14_0 === "guide" ? 2 : tmp_14_0 === "junkshops" ? 3 : tmp_14_0 === "estimator" ? 4 : -1);
  }
}
function UserSidebar_For_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li")(1, "a", 12);
    \u0275\u0275conditionalCreate(2, UserSidebar_For_13_Conditional_2_Template, 2, 0, "span", 13)(3, UserSidebar_For_13_Conditional_3_Template, 5, 1, "span", 14);
    \u0275\u0275elementStart(4, "span", 15);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const item_r1 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275classProp("mobile-nav-scanner", item_r1.center);
    \u0275\u0275property("routerLink", item_r1.path)("routerLinkActiveOptions", \u0275\u0275pureFunction1(6, _c02, !!item_r1.exact));
    \u0275\u0275advance();
    \u0275\u0275conditional(item_r1.center ? 2 : 3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(item_r1.label);
  }
}
function UserSidebar_ng_template_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 21)(1, "span", 22);
    \u0275\u0275namespaceSVG();
    \u0275\u0275elementStart(2, "svg", 23);
    \u0275\u0275element(3, "path", 24)(4, "circle", 25);
    \u0275\u0275elementEnd()();
    \u0275\u0275namespaceHTML();
    \u0275\u0275elementStart(5, "span", 26);
    \u0275\u0275text(6, " Recyc");
    \u0275\u0275elementStart(7, "span", 27);
    \u0275\u0275text(8, "Lens");
    \u0275\u0275elementEnd()()();
  }
}
function UserSidebar_ng_template_16_For_2_Case_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "svg", 17);
  }
}
function UserSidebar_ng_template_16_For_2_Case_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "svg", 31);
  }
}
function UserSidebar_ng_template_16_For_2_Case_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "svg", 18);
  }
}
function UserSidebar_ng_template_16_For_2_Case_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "svg", 32);
  }
}
function UserSidebar_ng_template_16_For_2_Case_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275element(0, "svg", 33);
  }
}
function UserSidebar_ng_template_16_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 29)(1, "span", 30);
    \u0275\u0275conditionalCreate(2, UserSidebar_ng_template_16_For_2_Case_2_Template, 1, 0, ":svg:svg", 17)(3, UserSidebar_ng_template_16_For_2_Case_3_Template, 1, 0, ":svg:svg", 31)(4, UserSidebar_ng_template_16_For_2_Case_4_Template, 1, 0, ":svg:svg", 18)(5, UserSidebar_ng_template_16_For_2_Case_5_Template, 1, 0, ":svg:svg", 32)(6, UserSidebar_ng_template_16_For_2_Case_6_Template, 1, 0, ":svg:svg", 33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 34);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    let tmp_16_0;
    const item_r2 = ctx.$implicit;
    \u0275\u0275property("routerLink", item_r2.path)("routerLinkActiveOptions", \u0275\u0275pureFunction1(4, _c02, !!item_r2.exact));
    \u0275\u0275advance(2);
    \u0275\u0275conditional((tmp_16_0 = item_r2.icon) === "home" ? 2 : tmp_16_0 === "identify" ? 3 : tmp_16_0 === "guide" ? 4 : tmp_16_0 === "junkshops" ? 5 : tmp_16_0 === "estimator" ? 6 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(item_r2.label);
  }
}
function UserSidebar_ng_template_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "nav", 28);
    \u0275\u0275repeaterCreate(1, UserSidebar_ng_template_16_For_2_Template, 9, 6, "a", 29, _forTrack0);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.navItems);
  }
}
function UserSidebar_ng_template_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 35);
    \u0275\u0275element(1, "app-user-profile-menu", 36);
    \u0275\u0275elementEnd();
  }
}
var UserSidebar = class _UserSidebar {
  navItems = [
    { path: "/user/home", label: "Home", icon: "home", exact: true },
    { path: "/user/identify", label: "Identify Waste", icon: "identify" },
    { path: "/user/directory", label: "Material Guide", icon: "guide" },
    { path: "/user/junkshops", label: "Find Junkshops", icon: "junkshops" },
    { path: "/user/estimator", label: "Value Estimator", icon: "estimator" }
  ];
  /**
   * Mobile order is fixed: two destinations either side of the raised scanner.
   * Paths mirror the desktop nav so no route is duplicated or invented.
   */
  mobileNavItems = [
    { path: "/user/home", label: "Home", icon: "home", exact: true },
    { path: "/user/directory", label: "Guide", icon: "guide" },
    { path: "/user/identify", label: "Scan", icon: "scan", center: true },
    { path: "/user/junkshops", label: "Junkshops", icon: "junkshops" },
    { path: "/user/estimator", label: "Estimator", icon: "estimator" }
  ];
  static \u0275fac = function UserSidebar_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UserSidebar)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UserSidebar, selectors: [["app-user-sidebar"]], decls: 20, vars: 4, consts: [["brandLockup", ""], ["navList", ""], ["accountBlock", ""], [1, "fixed", "inset-x-0", "top-0", "z-40", "flex", "h-16", "items-center", "justify-between", "border-b", "border-line", "bg-white/95", "px-4", "backdrop-blur-sm", "md:hidden"], ["routerLink", "/user/home", "aria-label", "RecycLens home", 1, "flex", "cursor-pointer", "items-center", "rounded-lg", "focus-visible:outline-2", "focus-visible:outline-offset-2", "focus-visible:outline-leaf"], [4, "ngTemplateOutlet"], ["variant", "header"], [1, "hidden", "shrink-0", "flex-col", "border-r", "border-line", "bg-white", "p-4", "md:flex", "md:w-[264px]", "lg:w-[272px]"], ["routerLink", "/user/home", "aria-label", "RecycLens home", 1, "mb-6", "flex", "cursor-pointer", "items-center", "rounded-lg", "px-3", "py-1", "focus-visible:outline-2", "focus-visible:outline-offset-2", "focus-visible:outline-leaf"], [1, "min-h-0", "flex-1", "overflow-y-auto"], ["aria-label", "Mobile primary navigation", 1, "mobile-bottom-nav", "md:hidden"], [1, "mobile-nav-grid"], ["routerLinkActive", "is-active", "ariaCurrentWhenActive", "page", 1, "mobile-nav-link", 3, "routerLink", "routerLinkActiveOptions"], ["aria-hidden", "true", 1, "mobile-nav-fab"], ["aria-hidden", "true", 1, "mobile-nav-icon"], [1, "mobile-nav-label"], ["lucideScanLine", "", "focusable", "false"], ["lucideHouse", "", "focusable", "false"], ["lucideBookOpen", "", "focusable", "false"], ["lucideMapPin", "", "focusable", "false"], ["lucideWallet", "", "focusable", "false"], [1, "flex", "items-center", "gap-2.5"], ["aria-hidden", "true", 1, "grid", "h-9", "w-9", "shrink-0", "place-items-center", "rounded-[10px]", "bg-forest", "text-mint"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round", "focusable", "false", 1, "h-5", "w-5"], ["d", "M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3"], ["cx", "12", "cy", "12", "r", "2.2"], [1, "min-w-0", "truncate", "text-[18px]", "font-extrabold", "tracking-tight", "text-forest"], [1, "text-leaf"], ["aria-label", "Primary navigation", 1, "space-y-1"], ["routerLinkActive", "is-active", "ariaCurrentWhenActive", "page", 1, "sidebar-link", 3, "routerLink", "routerLinkActiveOptions"], ["aria-hidden", "true", 1, "sidebar-link-icon"], ["lucideCamera", "", "focusable", "false"], ["lucideStore", "", "focusable", "false"], ["lucideCircleDollarSign", "", "focusable", "false"], [1, "sidebar-link-label"], [1, "mt-auto", "border-t", "border-line", "px-3", "pt-4"], ["variant", "sidebar"]], template: function UserSidebar_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "header", 3)(1, "a", 4);
      \u0275\u0275template(2, UserSidebar_ng_container_2_Template, 1, 0, "ng-container", 5);
      \u0275\u0275elementEnd();
      \u0275\u0275element(3, "app-user-profile-menu", 6);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "aside", 7)(5, "a", 8);
      \u0275\u0275template(6, UserSidebar_ng_container_6_Template, 1, 0, "ng-container", 5);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "div", 9);
      \u0275\u0275template(8, UserSidebar_ng_container_8_Template, 1, 0, "ng-container", 5);
      \u0275\u0275elementEnd();
      \u0275\u0275template(9, UserSidebar_ng_container_9_Template, 1, 0, "ng-container", 5);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "nav", 10)(11, "ul", 11);
      \u0275\u0275repeaterCreate(12, UserSidebar_For_13_Template, 6, 8, "li", null, _forTrack0);
      \u0275\u0275elementEnd()();
      \u0275\u0275template(14, UserSidebar_ng_template_14_Template, 9, 0, "ng-template", null, 0, \u0275\u0275templateRefExtractor)(16, UserSidebar_ng_template_16_Template, 3, 0, "ng-template", null, 1, \u0275\u0275templateRefExtractor)(18, UserSidebar_ng_template_18_Template, 2, 0, "ng-template", null, 2, \u0275\u0275templateRefExtractor);
    }
    if (rf & 2) {
      const brandLockup_r4 = \u0275\u0275reference(15);
      const navList_r5 = \u0275\u0275reference(17);
      const accountBlock_r6 = \u0275\u0275reference(19);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngTemplateOutlet", brandLockup_r4);
      \u0275\u0275advance(4);
      \u0275\u0275property("ngTemplateOutlet", brandLockup_r4);
      \u0275\u0275advance(2);
      \u0275\u0275property("ngTemplateOutlet", navList_r5);
      \u0275\u0275advance();
      \u0275\u0275property("ngTemplateOutlet", accountBlock_r6);
      \u0275\u0275advance(3);
      \u0275\u0275repeater(ctx.mobileNavItems);
    }
  }, dependencies: [
    NgTemplateOutlet,
    RouterLink,
    RouterLinkActive,
    LucideBookOpen,
    LucideCamera,
    LucideCircleDollarSign,
    LucideHouse,
    LucideMapPin,
    LucideScanLine,
    LucideStore,
    LucideWallet,
    UserProfileMenu
  ], styles: ["\n[_nghost-%COMP%] {\n  display: contents;\n}\n.sidebar-link[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  min-height: 2.75rem;\n  padding: 0.25rem 0.75rem;\n  border-radius: 0.75rem;\n  color: var(--color-muted-ink, #404944);\n  font-size: 0.8125rem;\n  font-weight: 500;\n  line-height: 1.25;\n  letter-spacing: -0.005em;\n  text-decoration: none;\n  transition:\n    background-color 160ms ease,\n    color 160ms ease,\n    box-shadow 160ms ease;\n}\n.sidebar-link[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-mist, #f0f4f8);\n  color: var(--color-forest, #003527);\n}\n.sidebar-link[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--color-forest, #003527);\n  outline-offset: 2px;\n}\n.sidebar-link-icon[_ngcontent-%COMP%] {\n  display: grid;\n  flex: 0 0 auto;\n  place-items: center;\n  width: 2.25rem;\n  height: 2.25rem;\n  border-radius: 0.625rem;\n  background-color: var(--color-mist, #f0f4f8);\n  color: #586863;\n  transition: background-color 160ms ease, color 160ms ease;\n}\n.sidebar-link-icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 1.125rem;\n  height: 1.125rem;\n  stroke-width: 1.75;\n}\n.sidebar-link[_ngcontent-%COMP%]:hover   .sidebar-link-icon[_ngcontent-%COMP%] {\n  background-color: #e3f5ec;\n  color: var(--color-leaf, #006c49);\n}\n.sidebar-link-label[_ngcontent-%COMP%] {\n  min-width: 0;\n  overflow: hidden;\n  font-weight: inherit;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.sidebar-link.is-active[_ngcontent-%COMP%] {\n  background-color: var(--color-leaf, #006c49);\n  color: #ffffff;\n  font-weight: 600;\n  box-shadow: 0 2px 6px rgb(0 108 73 / 18%);\n}\n.sidebar-link.is-active[_ngcontent-%COMP%]   .sidebar-link-icon[_ngcontent-%COMP%] {\n  background-color: rgb(255 255 255 / 16%);\n  color: var(--color-mint, #6cf8bb);\n}\n.sidebar-link.is-active[_ngcontent-%COMP%]:hover {\n  background-color: var(--color-leaf-deep, #00714d);\n  color: #ffffff;\n}\n.mobile-bottom-nav[_ngcontent-%COMP%] {\n  position: fixed;\n  inset-inline: 0;\n  bottom: 0;\n  z-index: 40;\n  border-top: 1px solid var(--color-line, #e4e9ed);\n  border-radius: 1rem 1rem 0 0;\n  background-color: #ffffff;\n  box-shadow: 0 -6px 20px rgb(0 53 39 / 6%);\n  padding-bottom: max(0.5rem, env(safe-area-inset-bottom));\n}\n.mobile-nav-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(5, minmax(0, 1fr));\n  align-items: stretch;\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n.mobile-nav-link[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 0.25rem;\n  min-height: 4.25rem;\n  padding: 0.5rem 0.25rem;\n  color: #52665e;\n  font-size: 0.625rem;\n  font-weight: 600;\n  line-height: 1;\n  letter-spacing: 0.01em;\n  text-decoration: none;\n  -webkit-tap-highlight-color: transparent;\n  transition: color 160ms ease;\n}\n.mobile-nav-icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 1.5rem;\n  height: 1.5rem;\n  transition: transform 160ms ease;\n}\n.mobile-nav-icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 1.375rem;\n  height: 1.375rem;\n  stroke-width: 1.8;\n}\n.mobile-nav-label[_ngcontent-%COMP%] {\n  max-width: 100%;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n@media (min-width: 22.5rem) {\n  .mobile-nav-link[_ngcontent-%COMP%] {\n    font-size: 0.6875rem;\n  }\n}\n.mobile-nav-link.is-active[_ngcontent-%COMP%] {\n  color: var(--color-leaf, #006c49);\n}\n.mobile-nav-link.is-active[_ngcontent-%COMP%]   .mobile-nav-label[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n.mobile-nav-scanner[_ngcontent-%COMP%] {\n  justify-content: flex-end;\n  padding-top: 0;\n}\n.mobile-nav-fab[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 50%;\n  bottom: 1.5625rem;\n  display: grid;\n  place-items: center;\n  width: 3.75rem;\n  height: 3.75rem;\n  margin-left: -1.875rem;\n  border: 3px solid #ffffff;\n  border-radius: 999px;\n  background-color: var(--color-leaf, #006c49);\n  color: #ffffff;\n  box-shadow: 0 6px 16px rgb(0 53 39 / 22%);\n  transition:\n    background-color 160ms ease,\n    transform 160ms ease,\n    box-shadow 160ms ease;\n}\n.mobile-nav-fab[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 1.625rem;\n  height: 1.625rem;\n  stroke-width: 1.9;\n}\n.mobile-nav-link[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--color-forest, #003527);\n  outline-offset: -2px;\n  border-radius: 0.75rem;\n}\n.mobile-nav-scanner[_ngcontent-%COMP%]:focus-visible {\n  outline: none;\n}\n.mobile-nav-scanner[_ngcontent-%COMP%]:focus-visible   .mobile-nav-fab[_ngcontent-%COMP%] {\n  outline: 3px solid var(--color-forest, #003527);\n  outline-offset: 3px;\n}\n@media (hover: hover) {\n  .mobile-nav-link[_ngcontent-%COMP%]:hover {\n    color: var(--color-forest, #003527);\n  }\n  .mobile-nav-link.is-active[_ngcontent-%COMP%]:hover {\n    color: var(--color-leaf, #006c49);\n  }\n  .mobile-nav-scanner[_ngcontent-%COMP%]:hover   .mobile-nav-fab[_ngcontent-%COMP%] {\n    background-color: var(--color-leaf-deep, #00714d);\n    box-shadow: 0 8px 20px rgb(0 53 39 / 26%);\n  }\n}\n.mobile-nav-link[_ngcontent-%COMP%]:active   .mobile-nav-icon[_ngcontent-%COMP%] {\n  transform: scale(0.92);\n}\n.mobile-nav-scanner[_ngcontent-%COMP%]:active   .mobile-nav-fab[_ngcontent-%COMP%] {\n  transform: scale(0.95);\n  background-color: var(--color-leaf-deep, #00714d);\n}\n@media (prefers-reduced-motion: reduce) {\n  .sidebar-link[_ngcontent-%COMP%], \n   .sidebar-link-icon[_ngcontent-%COMP%], \n   .mobile-nav-link[_ngcontent-%COMP%], \n   .mobile-nav-icon[_ngcontent-%COMP%], \n   .mobile-nav-fab[_ngcontent-%COMP%] {\n    transition: none;\n  }\n  .mobile-nav-link[_ngcontent-%COMP%]:active   .mobile-nav-icon[_ngcontent-%COMP%], \n   .mobile-nav-scanner[_ngcontent-%COMP%]:active   .mobile-nav-fab[_ngcontent-%COMP%] {\n    transform: none;\n  }\n}\n/*# sourceMappingURL=user-sidebar.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserSidebar, [{
    type: Component,
    args: [{ selector: "app-user-sidebar", imports: [
      NgTemplateOutlet,
      RouterLink,
      RouterLinkActive,
      LucideBookOpen,
      LucideCamera,
      LucideCircleDollarSign,
      LucideHouse,
      LucideMapPin,
      LucideScanLine,
      LucideStore,
      LucideWallet,
      UserProfileMenu
    ], template: `<!-- ===================== Mobile top bar ===================== -->
<header
  class="fixed inset-x-0 top-0 z-40 flex h-16 items-center justify-between border-b border-line bg-white/95 px-4 backdrop-blur-sm md:hidden"
>
  <a
    routerLink="/user/home"
    class="flex cursor-pointer items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf"
    aria-label="RecycLens home"
  >
    <ng-container *ngTemplateOutlet="brandLockup"></ng-container>
  </a>

  <app-user-profile-menu variant="header" />
</header>

<!-- ===================== Desktop sidebar ===================== -->
<aside
  class="hidden shrink-0 flex-col border-r border-line bg-white p-4 md:flex md:w-[264px] lg:w-[272px]"
>
  <a
    routerLink="/user/home"
    class="mb-6 flex cursor-pointer items-center rounded-lg px-3 py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-leaf"
    aria-label="RecycLens home"
  >
    <ng-container *ngTemplateOutlet="brandLockup"></ng-container>
  </a>

  <div class="min-h-0 flex-1 overflow-y-auto">
    <ng-container *ngTemplateOutlet="navList"></ng-container>
  </div>

  <ng-container *ngTemplateOutlet="accountBlock"></ng-container>
</aside>

<!-- ===================== Mobile bottom navigation ===================== -->
<nav class="mobile-bottom-nav md:hidden" aria-label="Mobile primary navigation">
  <ul class="mobile-nav-grid">
    @for (item of mobileNavItems; track item.path) {
      <li>
        <a
          [routerLink]="item.path"
          routerLinkActive="is-active"
          [routerLinkActiveOptions]="{ exact: !!item.exact }"
          ariaCurrentWhenActive="page"
          class="mobile-nav-link"
          [class.mobile-nav-scanner]="item.center"
        >
          @if (item.center) {
            <span class="mobile-nav-fab" aria-hidden="true">
              <svg lucideScanLine focusable="false"></svg>
            </span>
          } @else {
            <span class="mobile-nav-icon" aria-hidden="true">
              @switch (item.icon) {
                @case ('home') {
                  <svg lucideHouse focusable="false"></svg>
                }
                @case ('guide') {
                  <svg lucideBookOpen focusable="false"></svg>
                }
                @case ('junkshops') {
                  <svg lucideMapPin focusable="false"></svg>
                }
                @case ('estimator') {
                  <svg lucideWallet focusable="false"></svg>
                }
              }
            </span>
          }
          <span class="mobile-nav-label">{{ item.label }}</span>
        </a>
      </li>
    }
  </ul>
</nav>

<!-- ===================== Shared brand lockup ===================== -->
<ng-template #brandLockup>
  <span class="flex items-center gap-2.5">
    <span
      class="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] bg-forest text-mint"
      aria-hidden="true"
    >
      <svg
        class="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        focusable="false"
      >
        <path
          d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3"
        />
        <circle cx="12" cy="12" r="2.2" />
      </svg>
    </span>
    <span class="min-w-0 truncate text-[18px] font-extrabold tracking-tight text-forest">
      Recyc<span class="text-leaf">Lens</span>
    </span>
  </span>
</ng-template>

<!-- ===================== Shared desktop nav list ===================== -->
<ng-template #navList>
  <nav aria-label="Primary navigation" class="space-y-1">
    @for (item of navItems; track item.path) {
      <a
        [routerLink]="item.path"
        routerLinkActive="is-active"
        [routerLinkActiveOptions]="{ exact: !!item.exact }"
        ariaCurrentWhenActive="page"
        class="sidebar-link"
      >
        <span class="sidebar-link-icon" aria-hidden="true">
          @switch (item.icon) {
            @case ('home') {
              <svg lucideHouse focusable="false"></svg>
            }
            @case ('identify') {
              <svg lucideCamera focusable="false"></svg>
            }
            @case ('guide') {
              <svg lucideBookOpen focusable="false"></svg>
            }
            @case ('junkshops') {
              <svg lucideStore focusable="false"></svg>
            }
            @case ('estimator') {
              <svg lucideCircleDollarSign focusable="false"></svg>
            }
          }
        </span>
        <span class="sidebar-link-label">{{ item.label }}</span>
      </a>
    }
  </nav>
</ng-template>

<!-- ===================== Shared account block ===================== -->
<ng-template #accountBlock>
  <div class="mt-auto border-t border-line px-3 pt-4">
    <app-user-profile-menu variant="sidebar" />
  </div>
</ng-template>
`, styles: ["/* src/app/shared/layout/user-layout/user-sidebar/user-sidebar.css */\n:host {\n  display: contents;\n}\n.sidebar-link {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  min-height: 2.75rem;\n  padding: 0.25rem 0.75rem;\n  border-radius: 0.75rem;\n  color: var(--color-muted-ink, #404944);\n  font-size: 0.8125rem;\n  font-weight: 500;\n  line-height: 1.25;\n  letter-spacing: -0.005em;\n  text-decoration: none;\n  transition:\n    background-color 160ms ease,\n    color 160ms ease,\n    box-shadow 160ms ease;\n}\n.sidebar-link:hover {\n  background-color: var(--color-mist, #f0f4f8);\n  color: var(--color-forest, #003527);\n}\n.sidebar-link:focus-visible {\n  outline: 2px solid var(--color-forest, #003527);\n  outline-offset: 2px;\n}\n.sidebar-link-icon {\n  display: grid;\n  flex: 0 0 auto;\n  place-items: center;\n  width: 2.25rem;\n  height: 2.25rem;\n  border-radius: 0.625rem;\n  background-color: var(--color-mist, #f0f4f8);\n  color: #586863;\n  transition: background-color 160ms ease, color 160ms ease;\n}\n.sidebar-link-icon svg {\n  width: 1.125rem;\n  height: 1.125rem;\n  stroke-width: 1.75;\n}\n.sidebar-link:hover .sidebar-link-icon {\n  background-color: #e3f5ec;\n  color: var(--color-leaf, #006c49);\n}\n.sidebar-link-label {\n  min-width: 0;\n  overflow: hidden;\n  font-weight: inherit;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n.sidebar-link.is-active {\n  background-color: var(--color-leaf, #006c49);\n  color: #ffffff;\n  font-weight: 600;\n  box-shadow: 0 2px 6px rgb(0 108 73 / 18%);\n}\n.sidebar-link.is-active .sidebar-link-icon {\n  background-color: rgb(255 255 255 / 16%);\n  color: var(--color-mint, #6cf8bb);\n}\n.sidebar-link.is-active:hover {\n  background-color: var(--color-leaf-deep, #00714d);\n  color: #ffffff;\n}\n.mobile-bottom-nav {\n  position: fixed;\n  inset-inline: 0;\n  bottom: 0;\n  z-index: 40;\n  border-top: 1px solid var(--color-line, #e4e9ed);\n  border-radius: 1rem 1rem 0 0;\n  background-color: #ffffff;\n  box-shadow: 0 -6px 20px rgb(0 53 39 / 6%);\n  padding-bottom: max(0.5rem, env(safe-area-inset-bottom));\n}\n.mobile-nav-grid {\n  display: grid;\n  grid-template-columns: repeat(5, minmax(0, 1fr));\n  align-items: stretch;\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n.mobile-nav-link {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 0.25rem;\n  min-height: 4.25rem;\n  padding: 0.5rem 0.25rem;\n  color: #52665e;\n  font-size: 0.625rem;\n  font-weight: 600;\n  line-height: 1;\n  letter-spacing: 0.01em;\n  text-decoration: none;\n  -webkit-tap-highlight-color: transparent;\n  transition: color 160ms ease;\n}\n.mobile-nav-icon {\n  display: grid;\n  place-items: center;\n  width: 1.5rem;\n  height: 1.5rem;\n  transition: transform 160ms ease;\n}\n.mobile-nav-icon svg {\n  width: 1.375rem;\n  height: 1.375rem;\n  stroke-width: 1.8;\n}\n.mobile-nav-label {\n  max-width: 100%;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n@media (min-width: 22.5rem) {\n  .mobile-nav-link {\n    font-size: 0.6875rem;\n  }\n}\n.mobile-nav-link.is-active {\n  color: var(--color-leaf, #006c49);\n}\n.mobile-nav-link.is-active .mobile-nav-label {\n  font-weight: 700;\n}\n.mobile-nav-scanner {\n  justify-content: flex-end;\n  padding-top: 0;\n}\n.mobile-nav-fab {\n  position: absolute;\n  left: 50%;\n  bottom: 1.5625rem;\n  display: grid;\n  place-items: center;\n  width: 3.75rem;\n  height: 3.75rem;\n  margin-left: -1.875rem;\n  border: 3px solid #ffffff;\n  border-radius: 999px;\n  background-color: var(--color-leaf, #006c49);\n  color: #ffffff;\n  box-shadow: 0 6px 16px rgb(0 53 39 / 22%);\n  transition:\n    background-color 160ms ease,\n    transform 160ms ease,\n    box-shadow 160ms ease;\n}\n.mobile-nav-fab svg {\n  width: 1.625rem;\n  height: 1.625rem;\n  stroke-width: 1.9;\n}\n.mobile-nav-link:focus-visible {\n  outline: 2px solid var(--color-forest, #003527);\n  outline-offset: -2px;\n  border-radius: 0.75rem;\n}\n.mobile-nav-scanner:focus-visible {\n  outline: none;\n}\n.mobile-nav-scanner:focus-visible .mobile-nav-fab {\n  outline: 3px solid var(--color-forest, #003527);\n  outline-offset: 3px;\n}\n@media (hover: hover) {\n  .mobile-nav-link:hover {\n    color: var(--color-forest, #003527);\n  }\n  .mobile-nav-link.is-active:hover {\n    color: var(--color-leaf, #006c49);\n  }\n  .mobile-nav-scanner:hover .mobile-nav-fab {\n    background-color: var(--color-leaf-deep, #00714d);\n    box-shadow: 0 8px 20px rgb(0 53 39 / 26%);\n  }\n}\n.mobile-nav-link:active .mobile-nav-icon {\n  transform: scale(0.92);\n}\n.mobile-nav-scanner:active .mobile-nav-fab {\n  transform: scale(0.95);\n  background-color: var(--color-leaf-deep, #00714d);\n}\n@media (prefers-reduced-motion: reduce) {\n  .sidebar-link,\n  .sidebar-link-icon,\n  .mobile-nav-link,\n  .mobile-nav-icon,\n  .mobile-nav-fab {\n    transition: none;\n  }\n  .mobile-nav-link:active .mobile-nav-icon,\n  .mobile-nav-scanner:active .mobile-nav-fab {\n    transform: none;\n  }\n}\n/*# sourceMappingURL=user-sidebar.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UserSidebar, { className: "UserSidebar", filePath: "src/app/shared/layout/user-layout/user-sidebar/user-sidebar.ts", lineNumber: 51 });
})();

// src/app/shared/layout/user-layout/user-root-layout/user-root-layout.ts
var UserRootLayout = class _UserRootLayout {
  static \u0275fac = function UserRootLayout_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _UserRootLayout)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UserRootLayout, selectors: [["app-user-root-layout"]], decls: 8, vars: 0, consts: [[1, "flex", "h-dvh", "overflow-hidden", "bg-paper", "font-sans", "text-ink"], ["href", "#main-content", 1, "sr-only", "focus:not-sr-only", "focus:fixed", "focus:left-4", "focus:top-4", "focus:z-[60]", "focus:rounded-lg", "focus:bg-forest", "focus:px-4", "focus:py-2.5", "focus:text-sm", "focus:font-semibold", "focus:text-white"], [1, "flex", "min-w-0", "flex-1", "flex-col", "pt-16", "md:pt-0"], ["id", "main-content", "tabindex", "-1", 1, "min-w-0", "flex-1", "overflow-y-auto", "overflow-x-clip", "focus:outline-none"], [1, "mx-auto", "w-full", "max-w-[1440px]", "px-4", "pt-6", "pb-32", "sm:px-6", "sm:pt-8", "sm:pb-32", "md:pb-8", "lg:px-10", "lg:pt-9", "lg:pb-9"]], template: function UserRootLayout_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "a", 1);
      \u0275\u0275text(2, " Skip to content ");
      \u0275\u0275elementEnd();
      \u0275\u0275element(3, "app-user-sidebar");
      \u0275\u0275elementStart(4, "div", 2)(5, "main", 3)(6, "div", 4);
      \u0275\u0275element(7, "router-outlet");
      \u0275\u0275elementEnd()()()();
    }
  }, dependencies: [RouterOutlet, UserSidebar], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UserRootLayout, [{
    type: Component,
    args: [{ selector: "app-user-root-layout", imports: [RouterOutlet, UserSidebar], template: '<div class="flex h-dvh overflow-hidden bg-paper font-sans text-ink">\n  <a\n    href="#main-content"\n    class="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-forest focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"\n  >\n    Skip to content\n  </a>\n\n  <app-user-sidebar />\n\n  <div class="flex min-w-0 flex-1 flex-col pt-16 md:pt-0">\n    <main\n      id="main-content"\n      tabindex="-1"\n      class="min-w-0 flex-1 overflow-y-auto overflow-x-clip focus:outline-none"\n    >\n      <div class="mx-auto w-full max-w-[1440px] px-4 pt-6 pb-32 sm:px-6 sm:pt-8 sm:pb-32 md:pb-8 lg:px-10 lg:pt-9 lg:pb-9">\n        <router-outlet />\n      </div>\n    </main>\n  </div>\n</div>\n' }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UserRootLayout, { className: "UserRootLayout", filePath: "src/app/shared/layout/user-layout/user-root-layout/user-root-layout.ts", lineNumber: 11 });
})();

// src/app/features/user/user.routes.ts
var USERROUTES = [
  {
    path: "",
    component: UserRootLayout,
    children: [
      {
        path: "",
        pathMatch: "full",
        redirectTo: "home"
      },
      {
        path: "home",
        loadComponent: () => import("./chunk-DFP7D3QQ.js").then((m) => m.Home)
      }
    ]
  }
];
export {
  USERROUTES
};
//# sourceMappingURL=chunk-CI2O4HKZ.js.map
