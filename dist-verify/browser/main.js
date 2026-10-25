import {
  RouterOutlet,
  bootstrapApplication,
  provideRouter,
  withInMemoryScrolling
} from "./chunk-D2W3YCTZ.js";
import {
  Component,
  provideBrowserGlobalErrorListeners,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵelement
} from "./chunk-INBR2VCD.js";
import "./chunk-VUJOFXKG.js";

// src/app/app.routes.ts
var routes = [
  {
    path: "",
    pathMatch: "full",
    loadComponent: () => import("./chunk-2CFGSFBP.js").then((m) => m.LandingRootLayout)
  },
  {
    path: "admin",
    loadChildren: () => import("./chunk-TARRKXQM.js").then((m) => m.ADMINROUTES)
  },
  {
    path: "user",
    loadChildren: () => import("./chunk-CI2O4HKZ.js").then((m) => m.USERROUTES)
  },
  {
    path: "",
    loadChildren: () => import("./chunk-NKHEHRJL.js").then((m) => m.AUTHROUTES)
  }
];

// src/app/app.config.ts
var appConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withInMemoryScrolling({
      anchorScrolling: "enabled",
      scrollPositionRestoration: "enabled"
    }))
  ]
};

// src/app/app.ts
var App = class _App {
  title = signal("frontend", ...ngDevMode ? [{ debugName: "title" }] : (
    /* istanbul ignore next */
    []
  ));
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _App, selectors: [["app-root"]], decls: 1, vars: 0, template: function App_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275element(0, "router-outlet");
    }
  }, dependencies: [RouterOutlet], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{ selector: "app-root", imports: [RouterOutlet], template: "<router-outlet></router-outlet>" }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(App, { className: "App", filePath: "src/app/app.ts", lineNumber: 10 });
})();

// src/main.ts
bootstrapApplication(App, appConfig).catch((err) => console.error(err));
//# sourceMappingURL=main.js.map
