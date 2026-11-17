import { Component, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { Comments } from '../comments/comments';
import * as i0 from "@angular/core";
import * as i1 from "@angular/material/card";
import * as i2 from "@angular/material/button";
import * as i3 from "@angular/material/icon";
export class Post {
    post = input(/* @ts-ignore */
    ...(ngDevMode ? [undefined, { debugName: "post" }] : /* istanbul ignore next */ []));
    static ɵfac = function Post_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || Post)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: Post, selectors: [["app-post"]], inputs: { post: [1, "post"] }, decls: 17, vars: 8, consts: [["appearance", "outlined", 1, "example-card"], ["mat-card-avatar", "", 1, "example-header-image"], ["mat-card-image", "", 3, "src"], ["matButton", ""], [3, "postId"]], template: function Post_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "mat-card", 0)(1, "mat-card-header");
            i0.ɵɵelement(2, "div", 1);
            i0.ɵɵelementStart(3, "mat-card-title");
            i0.ɵɵtext(4);
            i0.ɵɵelementEnd()();
            i0.ɵɵelement(5, "img", 2);
            i0.ɵɵelementStart(6, "mat-card-content")(7, "p");
            i0.ɵɵtext(8);
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(9, "mat-card-actions")(10, "button", 3)(11, "mat-icon");
            i0.ɵɵtext(12, "favorite");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(13, "button", 3)(14, "mat-icon");
            i0.ɵɵtext(15, "favorite_border");
            i0.ɵɵelementEnd()()();
            i0.ɵɵelement(16, "app-comments", 4);
            i0.ɵɵelementEnd();
        } if (rf & 2) {
            i0.ɵɵadvance(2);
            i0.ɵɵstyleMap(i0.ɵɵinterpolate1("background-image: url('http://localhost:3000/uploads/", ctx.post()?.avatar_filename, "');"));
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.post()?.username);
            i0.ɵɵadvance();
            i0.ɵɵproperty("src", i0.ɵɵinterpolate1("http://localhost:3000/uploads/", ctx.post()?.image_filename));
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate(ctx.post()?.caption);
            i0.ɵɵadvance(8);
            i0.ɵɵproperty("postId", ctx.post()?.id?.toString());
        } }, dependencies: [MatCardModule, i1.MatCard, i1.MatCardActions, i1.MatCardAvatar, i1.MatCardContent, i1.MatCardHeader, i1.MatCardImage, i1.MatCardTitle, MatButtonModule, i2.MatButton, MatIconModule, i3.MatIcon, Comments], styles: [".example-card[_ngcontent-%COMP%] {\r\n  width: 320px;\r\n  margin: 15px auto;\r\n  border-radius: 10px;\r\n  overflow: hidden;\r\n  box-shadow: 0 2px 8px #ddd;\r\n}\r\n\r\n.example-card[_ngcontent-%COMP%]   img[mat-card-image][_ngcontent-%COMP%] {\r\n  width: 100%;\r\n  height: 220px;\r\n  object-fit: cover;\r\n}\r\n\r\n.example-header-image[_ngcontent-%COMP%] {\r\n  background-size: cover;\r\n  background-position: center;\r\n}"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(Post, [{
        type: Component,
        args: [{ imports: [MatCardModule, MatButtonModule, MatIconModule, Comments], selector: 'app-post', template: "<mat-card class=\"example-card\" appearance=\"outlined\">\n  <mat-card-header>\n    <div mat-card-avatar class=\"example-header-image\" style=\"background-image: url('http://localhost:3000/uploads/{{post()?.avatar_filename}}');\"></div>\n    <mat-card-title>{{ post()?.username }}</mat-card-title>\n  </mat-card-header>\n  <img mat-card-image src=\"http://localhost:3000/uploads/{{post()?.image_filename}}\">\n  <mat-card-content>\n    <p>{{ post()?.caption }}</p>\n  </mat-card-content>\n  <mat-card-actions>\n    <button matButton><mat-icon>favorite</mat-icon></button>\n    <button matButton><mat-icon>favorite_border</mat-icon></button>\n  </mat-card-actions>\n<app-comments [postId]=\"post()?.id?.toString()\" />\n</mat-card>\n", styles: [".example-card {\r\n  width: 320px;\r\n  margin: 15px auto;\r\n  border-radius: 10px;\r\n  overflow: hidden;\r\n  box-shadow: 0 2px 8px #ddd;\r\n}\r\n\r\n.example-card img[mat-card-image] {\r\n  width: 100%;\r\n  height: 220px;\r\n  object-fit: cover;\r\n}\r\n\r\n.example-header-image {\r\n  background-size: cover;\r\n  background-position: center;\r\n}\r\n"] }]
    }], null, { post: [{ type: i0.Input, args: [{ isSignal: true, alias: "post", required: false }] }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(Post, { className: "Post", filePath: "src/app/components/post/post.ts", lineNumber: 23 }); })();
