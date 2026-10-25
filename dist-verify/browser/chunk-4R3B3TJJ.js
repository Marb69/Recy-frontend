import {
  FormsModule,
  NgControlStatusGroup,
  NgForm,
  ReactiveFormsModule,
  ɵNgNoValidate
} from "./chunk-SAONLMFX.js";
import {
  CommonModule,
  RouterLink
} from "./chunk-D2W3YCTZ.js";
import {
  Component,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵtext
} from "./chunk-INBR2VCD.js";
import "./chunk-VUJOFXKG.js";

// src/app/features/auth/login/login.ts
var LoginPage = class _LoginPage {
  constructor() {
  }
  static \u0275fac = function LoginPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _LoginPage)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LoginPage, selectors: [["app-login"]], decls: 25, vars: 0, consts: [["lang", "en"], ["charset", "UTF-8"], ["aria-label", "Main navigation"], ["href", "/"], [1, "max-w-md", "mx-auto", "px-6", "pt-16"], [1, "text-3xl", "font-bold", "mb-6"], ["novalidate", "", "aria-label", "Login form", 3, "submit"], ["for", "email"], ["id", "email", "type", "email", "name", "email", "required", "", 1, "w-full", "bg-rl-surface", "border", "border-rl-border", "rounded-lg", "p-3", "focus:outline-none", "focus:border-rl-primary"], ["for", "password"], ["id", "password", "type", "password", "name", "password", "required", "", 1, "w-full", "bg-rl-surface", "border", "border-rl-border", "rounded-lg", "p-3", "focus:outline-none", "focus:border-rl-primary"], ["type", "submit", 1, "w-full", "bg-rl-primary", "text-white", "rounded-lg", "py-3", "hover:bg-rl-primary-deep", "transition-colors"], [1, "mt-4"], ["href", "/register", "routerLink", "/register"]], template: function LoginPage_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "html", 0)(1, "head");
      \u0275\u0275element(2, "meta", 1);
      \u0275\u0275elementStart(3, "title");
      \u0275\u0275text(4, "RecycLens - Login");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(5, "body")(6, "nav", 2)(7, "a", 3);
      \u0275\u0275text(8, "RecycLens");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "main", 4)(10, "h1", 5);
      \u0275\u0275text(11, "Login");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "form", 6);
      \u0275\u0275listener("submit", function LoginPage_Template_form_submit_12_listener($event) {
        return $event.preventDefault();
      });
      \u0275\u0275elementStart(13, "label", 7);
      \u0275\u0275text(14, "Email");
      \u0275\u0275elementEnd();
      \u0275\u0275element(15, "input", 8);
      \u0275\u0275elementStart(16, "label", 9);
      \u0275\u0275text(17, "Password");
      \u0275\u0275elementEnd();
      \u0275\u0275element(18, "input", 10);
      \u0275\u0275elementStart(19, "button", 11);
      \u0275\u0275text(20, "Log In");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(21, "p", 12);
      \u0275\u0275text(22, "Don't have an account? ");
      \u0275\u0275elementStart(23, "a", 13);
      \u0275\u0275text(24, "Register");
      \u0275\u0275elementEnd()()()()();
    }
  }, dependencies: [CommonModule, FormsModule, \u0275NgNoValidate, NgControlStatusGroup, NgForm, ReactiveFormsModule, RouterLink], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n  min-height: 100vh;\n  background-color: var(--rl-canvas);\n}\nlabel[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 0.875rem;\n  margin-bottom: 0.25rem;\n  color: var(--rl-ink-secondary);\n  font-weight: 500;\n}\ninput[_ngcontent-%COMP%] {\n  margin-bottom: 1rem;\n  transition: border-color 0.2s ease, box-shadow 0.2s ease;\n}\ninput[_ngcontent-%COMP%]:focus {\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--rl-mint) 40%, transparent);\n}\nbutton[_ngcontent-%COMP%] {\n  cursor: pointer;\n  font-weight: 600;\n  letter-spacing: 0.01em;\n}\na[_ngcontent-%COMP%] {\n  color: var(--rl-primary);\n  text-decoration: underline;\n  text-underline-offset: 2px;\n  transition: color 0.2s ease;\n}\na[_ngcontent-%COMP%]:hover {\n  color: var(--rl-primary-deep);\n}\n@media (prefers-reduced-motion: reduce) {\n  [_nghost-%COMP%]   *[_ngcontent-%COMP%] {\n    animation-duration: 0.01ms !important;\n    transition-duration: 0.01ms !important;\n  }\n}\n/*# sourceMappingURL=login.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(LoginPage, [{
    type: Component,
    args: [{ selector: "app-login", standalone: true, imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterLink], template: `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"/><title>RecycLens - Login</title></head>
<body>
  <nav aria-label="Main navigation"><a href="/">RecycLens</a></nav>
  <main class="max-w-md mx-auto px-6 pt-16">
    <h1 class="text-3xl font-bold mb-6">Login</h1>
    <form (submit)="$event.preventDefault();" novalidate aria-label="Login form">
      <label for="email">Email</label>
      <input id="email" type="email" name="email" required 
        class="w-full bg-rl-surface border border-rl-border rounded-lg p-3 focus:outline-none focus:border-rl-primary" />
      <label for="password">Password</label>
      <input id="password" type="password" name="password" required 
        class="w-full bg-rl-surface border border-rl-border rounded-lg p-3 focus:outline-none focus:border-rl-primary" />
      <button type="submit" 
        class="w-full bg-rl-primary text-white rounded-lg py-3 hover:bg-rl-primary-deep transition-colors">Log In</button>
    </form>
    <p class="mt-4">Don't have an account? <a href="/register" routerLink="/register">Register</a></p>
  </main>
</body>
</html>`, styles: ["/* src/app/features/auth/login/login.css */\n:host {\n  display: block;\n  min-height: 100vh;\n  background-color: var(--rl-canvas);\n}\nlabel {\n  display: block;\n  font-size: 0.875rem;\n  margin-bottom: 0.25rem;\n  color: var(--rl-ink-secondary);\n  font-weight: 500;\n}\ninput {\n  margin-bottom: 1rem;\n  transition: border-color 0.2s ease, box-shadow 0.2s ease;\n}\ninput:focus {\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--rl-mint) 40%, transparent);\n}\nbutton {\n  cursor: pointer;\n  font-weight: 600;\n  letter-spacing: 0.01em;\n}\na {\n  color: var(--rl-primary);\n  text-decoration: underline;\n  text-underline-offset: 2px;\n  transition: color 0.2s ease;\n}\na:hover {\n  color: var(--rl-primary-deep);\n}\n@media (prefers-reduced-motion: reduce) {\n  :host * {\n    animation-duration: 0.01ms !important;\n    transition-duration: 0.01ms !important;\n  }\n}\n/*# sourceMappingURL=login.css.map */\n"] }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LoginPage, { className: "LoginPage", filePath: "src/app/features/auth/login/login.ts", lineNumber: 13 });
})();
export {
  LoginPage
};
//# sourceMappingURL=chunk-4R3B3TJJ.js.map
