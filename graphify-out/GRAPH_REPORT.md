# Graph Report - frontend  (2026-10-24)

## Corpus Check
- Corpus is ~1,763 words - fits in a single context window. You may not need a graph.

## Summary
- 170 nodes · 205 edges · 15 communities (10 shown, 5 thin omitted)
- Extraction: 93% EXTRACTED · 7% INFERRED · 0% AMBIGUOUS · INFERRED: 15 edges (avg confidence: 0.73)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Angular Build Configuration
- Admin and Landing Components
- Package Manifest Dependencies
- Angular Template Placeholders
- App Bootstrap and Routing
- Angular Workspace Configuration
- Dev Dependencies
- Runtime Dependencies
- npm Scripts
- README and Toolchain Docs
- Admin Dashboard Component
- Junkshop Management Component
- Material Management Component
- Admin Root Layout
- User Root Layout

## God Nodes (most connected - your core abstractions)
1. `@angular/core` - 28 edges
2. `Admin layout root-layout placeholder` - 8 edges
3. `frontend` - 7 edges
4. `development` - 6 edges
5. `scripts` - 6 edges
6. `build` - 5 edges
7. `options` - 5 edges
8. `production` - 5 edges
9. `architect` - 4 edges
10. `serve` - 4 edges

## Surprising Connections (you probably didn't know these)
- `Access control page placeholder` --conceptually_related_to--> `Admin layout root-layout placeholder`  [INFERRED]
  src/app/features/admin/access-control/pages/access-control/access-control.html → src/app/shared/layout/admin-layout/root-layout/root-layout.html
- `Admin dashboard page placeholder` --conceptually_related_to--> `Admin layout root-layout placeholder`  [INFERRED]
  src/app/features/admin/dashboard/pages/dashboard/dashboard.html → src/app/shared/layout/admin-layout/root-layout/root-layout.html
- `Junkshop management page placeholder` --conceptually_related_to--> `Admin layout root-layout placeholder`  [INFERRED]
  src/app/features/admin/junkshop-management/pages/junkshop-management/junkshop-management.html → src/app/shared/layout/admin-layout/root-layout/root-layout.html
- `Material management page placeholder` --conceptually_related_to--> `Admin layout root-layout placeholder`  [INFERRED]
  src/app/features/admin/material-management/pages/material-management/material-management.html → src/app/shared/layout/admin-layout/root-layout/root-layout.html
- `Price material management page placeholder` --conceptually_related_to--> `Admin layout root-layout placeholder`  [INFERRED]
  src/app/features/admin/price-material-management/pages/price-managment/price-managment.html → src/app/shared/layout/admin-layout/root-layout/root-layout.html

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Angular CLI placeholder scaffold across feature and layout components** — src_app_features_admin_access_control_pages_access_control_access_control_placeholder, src_app_features_admin_dashboard_pages_dashboard_dashboard_placeholder, src_app_features_admin_junkshop_management_pages_junkshop_management_junkshop_management_placeholder, src_app_features_admin_material_management_pages_material_management_material_management_placeholder, src_app_features_admin_price_material_management_pages_price_managment_price_managment_placeholder, angular_placeholder_component_stub_convention [INFERRED 0.85]
- **Admin shell layout composition (root layout, topbar, nav)** — src_app_shared_layout_admin_layout_root_layout_root_layout_placeholder, src_app_shared_layout_admin_layout_admin_topbar_admin_topbar_placeholder, src_app_shared_components_admin_components_nav_nav_placeholder [INFERRED 0.75]
- **Landing shell layout composition (root layout, navbar, footer)** — src_app_shared_layout_landing_layout_root_layout_root_layout_placeholder, src_app_shared_layout_landing_layout_landing_navbar_landing_navbar_placeholder, src_app_shared_layout_landing_landing_footer_landing_footer_placeholder [INFERRED 0.75]

## Communities (15 total, 5 thin omitted)

### Community 0 - "Angular Build Configuration"
Cohesion: 0.09
Nodes (25): build, serve, test, builder, configurations, defaultConfiguration, options, development (+17 more)

### Community 1 - "Admin and Landing Components"
Cohesion: 0.12
Nodes (7): @angular/core, AccessControl, PriceManagment, Nav, AdminTopbar, LandingFooter, LandingNavbar

### Community 2 - "Package Manifest Dependencies"
Cohesion: 0.09
Nodes (22): name, packageManager, private, version, @angular/build, @angular/cli, @angular/common, @angular/compiler (+14 more)

### Community 3 - "Angular Template Placeholders"
Cohesion: 0.14
Nodes (15): Angular CLI placeholder component stub convention, AppComponent router-outlet shell, Access control page placeholder, Admin dashboard page placeholder, Junkshop management page placeholder, Material management page placeholder, Price material management page placeholder, Admin nav component placeholder (+7 more)

### Community 4 - "App Bootstrap and Routing"
Cohesion: 0.21
Nodes (6): @angular/platform-browser, @angular/router, App, appConfig, routes, RootLayout

### Community 5 - "Angular Workspace Configuration"
Cohesion: 0.15
Nodes (12): cli, packageManager, prefix, projectType, root, schematics, sourceRoot, newProjectRoot (+4 more)

### Community 6 - "Dev Dependencies"
Cohesion: 0.17
Nodes (12): devDependencies, @angular/build, @angular/cli, @angular/compiler-cli, jsdom, postcss, prettier, tailwindcss (+4 more)

### Community 7 - "Runtime Dependencies"
Cohesion: 0.18
Nodes (11): dependencies, @angular/common, @angular/compiler, @angular/core, @angular/forms, @angular/platform-browser, @angular/router, leaflet (+3 more)

### Community 8 - "npm Scripts"
Cohesion: 0.33
Nodes (6): scripts, build, ng, start, test, watch

### Community 9 - "README and Toolchain Docs"
Cohesion: 0.40
Nodes (4): Angular CLI 21.2.19 toolchain, ng serve dev server with auto-reload, Frontend README (Angular CLI project guide), Vitest unit test runner

## Knowledge Gaps
- **30 isolated node(s):** `@angular/common`, `@angular/compiler`, `@angular/forms`, `leaflet`, `lucide-angular` (+25 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 99 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `@angular/core` connect `Admin and Landing Components` to `Package Manifest Dependencies`, `App Bootstrap and Routing`, `Admin Dashboard Component`, `Junkshop Management Component`, `Material Management Component`, `Admin Root Layout`, `User Root Layout`?**
  _High betweenness centrality (0.297) - this node is a cross-community bridge._
- **Are the 8 inferred relationships involving `Admin layout root-layout placeholder` (e.g. with `Access control page placeholder` and `Admin dashboard page placeholder`) actually correct?**
  _`Admin layout root-layout placeholder` has 8 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@angular/common`, `@angular/compiler`, `@angular/forms` to the rest of the system?**
  _30 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Angular Build Configuration` be split into smaller, more focused modules?**
  _Cohesion score 0.08666666666666667 - nodes in this community are weakly interconnected._
- **Why does `devDependencies` connect `Dev Dependencies` to `Package Manifest Dependencies`?**
  _High betweenness centrality (0.081) - this node is a cross-community bridge._
- **Should `Admin and Landing Components` be split into smaller, more focused modules?**
  _Cohesion score 0.12 - nodes in this community are weakly interconnected._
- **Why does `dependencies` connect `Runtime Dependencies` to `Package Manifest Dependencies`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._