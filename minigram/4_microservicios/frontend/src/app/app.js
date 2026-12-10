import { Component, inject, signal } from '@angular/core';
import { Router, RouterOutlet, RouterLinkWithHref } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { RestApiService } from './services/rest-api.service';
import * as i0 from "@angular/core";
import * as i1 from "@angular/material/toolbar";
import * as i2 from "@angular/material/button";
function App_Conditional_7_Template(rf, ctx) { if (rf & 1) {
    const _r1 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "button", 5);
    i0.ɵɵlistener("click", function App_Conditional_7_Template_button_click_0_listener() { i0.ɵɵrestoreView(_r1); const ctx_r1 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r1.onLogout()); });
    i0.ɵɵtext(1, "Log out");
    i0.ɵɵelementEnd();
} }
function App_Conditional_8_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "a", 3);
    i0.ɵɵtext(1, "Login");
    i0.ɵɵelementEnd();
} }
export class App {
    title = signal('frontend', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "title" }] : /* istanbul ignore next */ []));
    restApiService = inject(RestApiService);
    router = inject(Router);
    onLogout() {
        this.restApiService.logout();
        this.router.navigate(['/login']);
    }
    static ɵfac = function App_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || App)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: App, selectors: [["app-root"]], decls: 11, vars: 1, consts: [[1, "example-spacer"], ["mat-button", "", "routerLink", "/"], ["mat-button", ""], ["mat-button", "", "routerLink", "/login"], [1, "content"], ["mat-button", "", 3, "click"]], template: function App_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "main")(1, "mat-toolbar")(2, "span");
            i0.ɵɵtext(3, "My App");
            i0.ɵɵelementEnd();
            i0.ɵɵelement(4, "span", 0);
            i0.ɵɵelementStart(5, "a", 1);
            i0.ɵɵtext(6, "Home");
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(7, App_Conditional_7_Template, 2, 0, "button", 2)(8, App_Conditional_8_Template, 2, 0, "a", 3);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(9, "div", 4);
            i0.ɵɵelement(10, "router-outlet");
            i0.ɵɵelementEnd()();
        } if (rf & 2) {
            i0.ɵɵadvance(7);
            i0.ɵɵconditional(ctx.restApiService.isLoggedIn() ? 7 : 8);
        } }, dependencies: [RouterOutlet, MatToolbarModule, i1.MatToolbar, MatButtonModule, i2.MatButton, RouterLinkWithHref], styles: [".example-spacer[_ngcontent-%COMP%] {\r\n  flex: 1 1 auto;\r\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(App, [{
        type: Component,
        args: [{ imports: [RouterOutlet, MatToolbarModule, MatButtonModule, RouterLinkWithHref], selector: 'app-root', template: "<main>\n  <mat-toolbar>\n    <span>My App</span>\n    <span class=\"example-spacer\"></span>\n    <a mat-button routerLink=\"/\">Home</a>\n    @if (restApiService.isLoggedIn()) {\n      <button mat-button (click)=\"onLogout()\">Log out</button>\n    } @else {\n      <a mat-button routerLink=\"/login\">Login</a>\n    }\n  </mat-toolbar>\n\n  <div class=\"content\">\n    <router-outlet />\n  </div>\n</main>\n", styles: [".example-spacer {\r\n  flex: 1 1 auto;\r\n}\r\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(App, { className: "App", filePath: "src/app/app.ts", lineNumber: 13 }); })();
