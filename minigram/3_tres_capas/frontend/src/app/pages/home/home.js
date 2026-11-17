import { Component, inject } from '@angular/core';
import { RestApiService } from '../../services/rest-api.service';
import { Post } from '../../components/post/post';
import { toSignal } from '@angular/core/rxjs-interop';
import { of } from 'rxjs';
import * as i0 from "@angular/core";
const _forTrack0 = ($index, $item) => $item.id;
function Home_Conditional_3_For_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "app-post", 0);
} if (rf & 2) {
    const post_r1 = ctx.$implicit;
    i0.ɵɵproperty("post", post_r1);
} }
function Home_Conditional_3_ForEmpty_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, "No hay elementos disponibles.");
    i0.ɵɵelementEnd();
} }
function Home_Conditional_3_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
    i0.ɵɵrepeaterCreate(2, Home_Conditional_3_For_3_Template, 1, 1, "app-post", 0, _forTrack0, false, Home_Conditional_3_ForEmpty_4_Template, 2, 0, "p");
} if (rf & 2) {
    const ctx_r1 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("Welcome, ", ctx_r1.restApiService.getUsername(), "!");
    i0.ɵɵadvance();
    i0.ɵɵrepeater(ctx_r1.posts());
} }
function Home_Conditional_4_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p");
    i0.ɵɵtext(1, "Inicia sesi\u00F3n para ver los posts.");
    i0.ɵɵelementEnd();
} }
export class Home {
    restApiService = inject(RestApiService);
    posts = toSignal(this.restApiService.isLoggedIn()
        ? this.restApiService.listPosts()
        : of([]), { initialValue: [] });
    static ɵfac = function Home_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || Home)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: Home, selectors: [["app-home"]], decls: 5, vars: 1, consts: [[3, "post"]], template: function Home_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "div")(1, "h1");
            i0.ɵɵtext(2, "Posts");
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(3, Home_Conditional_3_Template, 5, 2)(4, Home_Conditional_4_Template, 2, 0, "p");
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            i0.ɵɵadvance(3);
            i0.ɵɵconditional(ctx.restApiService.isLoggedIn() ? 3 : 4);
        } }, dependencies: [Post], styles: ["h1[_ngcontent-%COMP%] {\r\n  text-align: center;\r\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(Home, [{
        type: Component,
        args: [{ imports: [Post], selector: 'app-home', template: "<div>\n  <h1>Posts</h1>\n  @if (restApiService.isLoggedIn()) {\n    <p>Welcome, {{ restApiService.getUsername() }}!</p>\n    @for (post of posts(); track post.id) {\n      <app-post [post]=\"post\" />\n    } @empty {\n      <p>No hay elementos disponibles.</p>\n    }\n  } @else {\n    <p>Inicia sesi\u00F3n para ver los posts.</p>\n  }\n</div>\n", styles: ["h1 {\r\n  text-align: center;\r\n}\r\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(Home, { className: "Home", filePath: "src/app/pages/home/home.ts", lineNumber: 13 }); })();
