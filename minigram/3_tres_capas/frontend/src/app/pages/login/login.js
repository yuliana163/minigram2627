import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { firstValueFrom } from 'rxjs';
import { RestApiService } from '../../services/rest-api.service';
import * as i0 from "@angular/core";
import * as i1 from "@angular/material/icon";
import * as i2 from "@angular/material/form-field";
import * as i3 from "@angular/material/input";
import * as i4 from "@angular/material/button";
function Login_Conditional_14_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelementStart(0, "p", 4);
    i0.ɵɵtext(1);
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance();
    i0.ɵɵtextInterpolate(ctx_r0.errorMsg());
} }
export class Login {
    api = inject(RestApiService);
    router = inject(Router);
    username = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "username" }] : /* istanbul ignore next */ []));
    password = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "password" }] : /* istanbul ignore next */ []));
    errorMsg = signal('', /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "errorMsg" }] : /* istanbul ignore next */ []));
    hide = signal(true, /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "hide" }] : /* istanbul ignore next */ []));
    updateUsername(event) {
        const inputElement = event.target;
        this.username.set(inputElement.value);
    }
    updatePassword(event) {
        const inputElement = event.target;
        this.password.set(inputElement.value);
    }
    async onLogin() {
        try {
            const result = await firstValueFrom(this.api.login(this.username(), this.password()));
            console.log('Login successful:', result);
            this.errorMsg.set('');
            this.router.navigate(['/']);
        }
        catch (error) {
            this.errorMsg.set('Usuario o contraseña incorrectos');
            console.error('Login failed:', error);
        }
    }
    clickEvent(event) {
        this.hide.set(!this.hide());
        event.stopPropagation();
    }
    static ɵfac = function Login_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || Login)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: Login, selectors: [["app-login"]], decls: 17, vars: 4, consts: [[1, "example-container"], ["matInput", "", "placeholder", "Username", 3, "input"], ["matInput", "", 3, "input", "type"], ["matIconButton", "", "matSuffix", "", "type", "button", 3, "click"], [1, "error"], ["matButton", "filled", 3, "click"]], template: function Login_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "div", 0)(1, "h2");
            i0.ɵɵtext(2, "Login");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(3, "mat-form-field")(4, "mat-label");
            i0.ɵɵtext(5, "Usuario");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(6, "input", 1);
            i0.ɵɵlistener("input", function Login_Template_input_input_6_listener($event) { return ctx.updateUsername($event); });
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(7, "mat-form-field")(8, "mat-label");
            i0.ɵɵtext(9, "Contrase\u00F1a");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(10, "input", 2);
            i0.ɵɵlistener("input", function Login_Template_input_input_10_listener($event) { return ctx.updatePassword($event); });
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(11, "button", 3);
            i0.ɵɵlistener("click", function Login_Template_button_click_11_listener($event) { return ctx.clickEvent($event); });
            i0.ɵɵelementStart(12, "mat-icon");
            i0.ɵɵtext(13);
            i0.ɵɵelementEnd()()();
            i0.ɵɵconditionalCreate(14, Login_Conditional_14_Template, 2, 1, "p", 4);
            i0.ɵɵelementStart(15, "button", 5);
            i0.ɵɵlistener("click", function Login_Template_button_click_15_listener() { return ctx.onLogin(); });
            i0.ɵɵtext(16, "Login");
            i0.ɵɵelementEnd()();
        } if (rf & 2) {
            i0.ɵɵadvance(10);
            i0.ɵɵproperty("type", ctx.hide() ? "password" : "text");
            i0.ɵɵadvance();
            i0.ɵɵattribute("aria-label", "Mostrar contrase\u00F1a");
            i0.ɵɵadvance(2);
            i0.ɵɵtextInterpolate(ctx.hide() ? "visibility_off" : "visibility");
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.errorMsg() ? 14 : -1);
        } }, dependencies: [MatIconModule, i1.MatIcon, MatFormFieldModule, i2.MatFormField, i2.MatLabel, i2.MatSuffix, MatInputModule, i3.MatInput, MatButtonModule, i4.MatButton, i4.MatIconButton], styles: ["[_nghost-%COMP%] {\n  display: block;\n  width: 350px;\n  max-width: calc(100% - 32px);\n  box-sizing: border-box;\n  margin: 80px auto;\n  padding: 24px;\n  background: white;\n  border-radius: 12px;\n  box-shadow: 0 3px 12px #ddd;\n}\n\nh2[_ngcontent-%COMP%] { text-align: center; }\nmat-form-field[_ngcontent-%COMP%] { display: block; width: 100%; margin-bottom: 10px; }\nbutton[matButton][_ngcontent-%COMP%] { display: block; margin: 12px auto 0; }\n.error[_ngcontent-%COMP%] { color: #b00020; }"] });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(Login, [{
        type: Component,
        args: [{ imports: [MatIconModule, MatFormFieldModule, MatInputModule, MatButtonModule], selector: 'app-login', template: "<div class=\"example-container\">\n  <h2>Login</h2>\n  <mat-form-field>\n    <mat-label>Usuario</mat-label>\n    <input matInput placeholder=\"Username\" (input)=\"updateUsername($event)\" />\n  </mat-form-field>\n\n  <mat-form-field>\n    <mat-label>Contrase\u00F1a</mat-label>\n    <input matInput [type]=\"hide() ? 'password' : 'text'\" (input)=\"updatePassword($event)\" />\n    <button matIconButton matSuffix type=\"button\" (click)=\"clickEvent($event)\" [attr.aria-label]=\"'Mostrar contrase\u00F1a'\">\n      <mat-icon>{{ hide() ? 'visibility_off' : 'visibility' }}</mat-icon>\n    </button>\n  </mat-form-field>\n\n  @if (errorMsg()) {\n    <p class=\"error\">{{ errorMsg() }}</p>\n  }\n\n  <button matButton=\"filled\" (click)=\"onLogin()\">Login</button>\n</div>\n", styles: [":host {\n  display: block;\n  width: 350px;\n  max-width: calc(100% - 32px);\n  box-sizing: border-box;\n  margin: 80px auto;\n  padding: 24px;\n  background: white;\n  border-radius: 12px;\n  box-shadow: 0 3px 12px #ddd;\n}\n\nh2 { text-align: center; }\nmat-form-field { display: block; width: 100%; margin-bottom: 10px; }\nbutton[matButton] { display: block; margin: 12px auto 0; }\n.error { color: #b00020; }\n"] }]
    }], null, null); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(Login, { className: "Login", filePath: "src/app/pages/login/login.ts", lineNumber: 16 }); })();
