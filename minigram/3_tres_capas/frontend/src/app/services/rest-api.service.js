import { HttpClient } from '@angular/common/http';
import { Service, inject, signal } from '@angular/core';
import { tap } from 'rxjs';
import * as i0 from "@angular/core";
export class RestApiService {
    apiURL = 'http://localhost:3000';
    jwtTokenKey = 'jwtToken';
    usernameKey = 'username';
    http = inject(HttpClient);
    isLoggedIn = signal(!!localStorage.getItem(this.jwtTokenKey), /* @ts-ignore */
    ...(ngDevMode ? [{ debugName: "isLoggedIn" }] : /* istanbul ignore next */ []));
    getUsername() {
        return localStorage.getItem(this.usernameKey);
    }
    login(username, password) {
        return this.http.post(this.apiURL + '/auth/login', { username, password }).pipe(tap((response) => {
            if (response?.token) {
                localStorage.setItem(this.jwtTokenKey, response.token);
                localStorage.setItem(this.usernameKey, username);
                this.isLoggedIn.set(true);
            }
        }));
    }
    logout() {
        localStorage.removeItem(this.jwtTokenKey);
        localStorage.removeItem(this.usernameKey);
        this.isLoggedIn.set(false);
    }
    listPosts() {
        return this.http.get(this.apiURL + '/posts/feed', {
            headers: { Authorization: `Bearer ${localStorage.getItem(this.jwtTokenKey)}` }
        });
    }
    listComments(postId) {
        return this.http.get(this.apiURL + `/comment/list/${postId}`, {
            headers: { Authorization: `Bearer ${localStorage.getItem(this.jwtTokenKey)}` }
        });
    }
    static ɵfac = function RestApiService_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || RestApiService)(); };
    static ɵprov = /*@__PURE__*/ i0.ɵɵdefineService({ token: RestApiService, factory: RestApiService.ɵfac });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(RestApiService, [{
        type: Service
    }], null, null); })();
