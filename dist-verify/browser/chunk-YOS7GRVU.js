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

// src/app/features/auth/register/register.ts
var RegisterPage = class _RegisterPage {
  static \u0275fac = function RegisterPage_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _RegisterPage)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RegisterPage, selectors: [["app-register"]], decls: 28, vars: 0, consts: [["lang", "en"], ["charset", "UTF-8"], ["aria-label", "Main navigation"], ["href", "/"], [1, "max-w-md", "mx-auto", "px-6", "pt-16"], [1, "text-3xl", "font-bold", "mb-6"], ["novalidate", "", "aria-label", "Registration form", 3, "submit"], ["for", "name"], ["id", "name", "type", "text", "name", "name", "required", "", 1, "w-full", "bg-rl-surface", "border", "border-rl-border", "rounded-lg", "p-3", "focus:outline-none", "focus:border-rl-primary"], ["for", "email"], ["id", "email", "type", "email", "name", "email", "required", "", 1, "w-full", "bg-rl-surface", "border", "border-rl-border", "rounded-lg", "p-3", "focus:outline-none", "focus:border-rl-primary"], ["for", "password"], ["id", "password", "type", "password", "name", "password", "required", "", "minlength", "8", 1, "w-full", "bg-rl-surface", "border", "border-rl-border", "rounded-lg", "p-3", "focus:outline-none", "focus:border-rl-primary"], ["type", "submit", 1, "w-full", "bg-rl-primary", "text-white", "rounded-lg", "py-3", "hover:bg-rl-primary-deep", "transition-colors"], [1, "mt-4"], ["href", "/login", "routerLink", "/login"]], template: function RegisterPage_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "html", 0)(1, "head");
      \u0275\u0275element(2, "meta", 1);
      \u0275\u0275elementStart(3, "title");
      \u0275\u0275text(4, "RecycLens - Register");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(5, "body")(6, "nav", 2)(7, "a", 3);
      \u0275\u0275text(8, "RecycLens");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "main", 4)(10, "h1", 5);
      \u0275\u0275text(11, "Create Account");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "form", 6);
      \u0275\u0275listener("submit", function RegisterPage_Template_form_submit_12_listener($event) {
        return $event.preventDefault();
      });
      \u0275\u0275elementStart(13, "label", 7);
      \u0275\u0275text(14, "Full Name");
      \u0275\u0275elementEnd();
      \u0275\u0275element(15, "input", 8);
      \u0275\u0275elementStart(16, "label", 9);
      \u0275\u0275text(17, "Email");
      \u0275\u0275elementEnd();
      \u0275\u0275element(18, "input", 10);
      \u0275\u0275elementStart(19, "label", 11);
      \u0275\u0275text(20, "Password");
      \u0275\u0275elementEnd();
      \u0275\u0275element(21, "input", 12);
      \u0275\u0275elementStart(22, "button", 13);
      \u0275\u0275text(23, "Register");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(24, "p", 14);
      \u0275\u0275text(25, "Already have an account? ");
      \u0275\u0275elementStart(26, "a", 15);
      \u0275\u0275text(27, "Log In");
      \u0275\u0275elementEnd()()()()();
    }
  }, dependencies: [CommonModule, FormsModule, \u0275NgNoValidate, NgControlStatusGroup, NgForm, ReactiveFormsModule, RouterLink], styles: ["\n[_nghost-%COMP%] {\n  display: block;\n  min-height: 100vh;\n  background-color: var(--rl-canvas);\n}\nlabel[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 0.875rem;\n  margin-bottom: 0.25rem;\n  color: var(--rl-ink-secondary);\n  font-weight: 500;\n}\ninput[_ngcontent-%COMP%] {\n  margin-bottom: 1rem;\n  transition: border-color 0.2s ease, box-shadow 0.2s ease;\n}\ninput[_ngcontent-%COMP%]:focus {\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--rl-mint) 40%, transparent);\n}\nbutton[_ngcontent-%COMP%] {\n  cursor: pointer;\n  font-weight: 600;\n  letter-spacing: 0.01em;\n}\na[_ngcontent-%COMP%] {\n  color: var(--rl-primary);\n  text-decoration: underline;\n  text-underline-offset: 2px;\n  transition: color 0.2s ease;\n}\na[_ngcontent-%COMP%]:hover {\n  color: var(--rl-primary-deep);\n}\n@media (prefers-reduced-motion: reduce) {\n  [_nghost-%COMP%]   *[_ngcontent-%COMP%] {\n    animation-duration: 0.01ms !important;\n    transition-duration: 0.01ms !important;\n  }\n}\n/*# sourceMappingURL=register.css.map */"] });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(RegisterPage, [{
    type: Component,
    args: [{ selector: "app-register", standalone: true, imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterLink], template: '<!DOCTYPE html>\n<html lang="en">\n<head><meta charset="UTF-8"/><title>RecycLens - Register</title></head>\n<body>\n  <nav aria-label="Main navigation"><a href="/">RecycLens</a></nav>\n  <main class="max-w-md mx-auto px-6 pt-16">\n    <h1 class="text-3xl font-bold mb-6">Create Account</h1>\n    <form (submit)="$event.preventDefault();" novalidate aria-label="Registration form">\n      <label for="name">Full Name</label>\n      <input id="name" type="text" name="name" required \n        class="w-full bg-rl-surface border border-rl-border rounded-lg p-3 focus:outline-none focus:border-rl-primary" />\n      <label for="email">Email</label>\n      <input id="email" type="email" name="email" required \n        class="w-full bg-rl-surface border border-rl-border rounded-lg p-3 focus:outline-none focus:border-rl-primary" />\n      <label for="password">Password</label>\n      <input id="password" type="password" name="password" required minlength="8" \n        class="w-full bg-rl-surface border border-rl-border rounded-lg p-3 focus:outline-none focus:border-rl-primary" />\n      <button type="submit" \n        class="w-full bg-rl-primary text-white rounded-lg py-3 hover:bg-rl-primary-deep transition-colors">Register</button>\n    </form>\n    <p class="mt-4">Already have an account? <a href="/login" routerLink="/login">Log In</a></p>\n  </main>\n</body>\n</html>', styles: ["/* src/app/features/auth/register/register.css */\n:host {\n  display: block;\n  min-height: 100vh;\n  background-color: var(--rl-canvas);\n}\nlabel {\n  display: block;\n  font-size: 0.875rem;\n  margin-bottom: 0.25rem;\n  color: var(--rl-ink-secondary);\n  font-weight: 500;\n}\ninput {\n  margin-bottom: 1rem;\n  transition: border-color 0.2s ease, box-shadow 0.2s ease;\n}\ninput:focus {\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--rl-mint) 40%, transparent);\n}\nbutton {\n  cursor: pointer;\n  font-weight: 600;\n  letter-spacing: 0.01em;\n}\na {\n  color: var(--rl-primary);\n  text-decoration: underline;\n  text-underline-offset: 2px;\n  transition: color 0.2s ease;\n}\na:hover {\n  color: var(--rl-primary-deep);\n}\n@media (prefers-reduced-motion: reduce) {\n  :host * {\n    animation-duration: 0.01ms !important;\n    transition-duration: 0.01ms !important;\n  }\n}\n/*# sourceMappingURL=register.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RegisterPage, { className: "RegisterPage", filePath: "src/app/features/auth/register/register.ts", lineNumber: 13 });
})();
export {
  RegisterPage
};
//# sourceMappingURL=chunk-YOS7GRVU.js.map
