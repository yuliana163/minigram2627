import { Component, inject, Input, signal } from '@angular/core';
import { RestApiService } from '../../services/rest-api.service';
import * as i0 from "@angular/core";
const _forTrack0 = ($index, $item) => $item.id;
function Comments_For_1_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵdomElementStart(0, "p", 0);
    i0.ɵɵtext(1);
    i0.ɵɵdomElementEnd();
    i0.ɵɵdomElementStart(2, "p");
    i0.ɵɵtext(3);
    i0.ɵɵdomElementEnd();
} if (rf & 2) {
    const comment_r1 = ctx.$implicit;
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate1("", comment_r1.username, ":");
    i0.ɵɵadvance(2);
    i0.ɵɵtextInterpolate(comment_r1.comment);
} }
export class Comments {
    restApiService = inject(RestApiService);
    comments = signal([], /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "comments" }] : /* istanbul ignore next */ []));
    set postId(value) {
        if (!value)
            return;
        this.restApiService.listComments(value).subscribe({
            next: (data) => this.comments.set(data),
            error: (error) => console.error('Error cargando comentarios:', error)
        });
    }
    static ɵfac = function Comments_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || Comments)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: Comments, selectors: [["app-comments"]], inputs: { postId: "postId" }, decls: 2, vars: 0, consts: [[2, "font-weight", "bold"]], template: function Comments_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵrepeaterCreate(0, Comments_For_1_Template, 4, 2, null, null, _forTrack0);
        } if (rf & 2) {
            i0.ɵɵrepeater(ctx.comments());
        } }, encapsulation: 2 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(Comments, [{
        type: Component,
        args: [{ selector: 'app-comments', template: "@for (comment of comments(); track comment.id) {\n  <p style=\"font-weight: bold;\">{{ comment.username }}:</p>\n  <p>{{ comment.comment }}</p>\n}\n" }]
    }], null, { postId: [{
            type: Input
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(Comments, { className: "Comments", filePath: "src/app/components/comments/comments.ts", lineNumber: 9 }); })();
