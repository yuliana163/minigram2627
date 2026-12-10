import { HttpClient } from '@angular/common/http';
import { Service, inject, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';

@Service()
export class RestApiService {
    private apiURL = 'http://localhost:3000';
    private apiPort = ":3000"
    private likesPort = ":3001"
    private jwtTokenKey = 'jwtToken';
    private usernameKey = 'username';

    private headers = {};

    private http = inject(HttpClient);
    isLoggedIn = signal<boolean>(!!localStorage.getItem(this.jwtTokenKey));

    getUsername(): string | null {
        return localStorage.getItem(this.usernameKey);
    }

    login(username: string, password: string): Observable<any> {
        return this.http.post<any>(this.apiURL + this.apiPort + '/auth/login', { username, password }).pipe(
            tap((response) => {
                if (response?.token) {
                    localStorage.setItem(this.jwtTokenKey, response.token);
                    localStorage.setItem(this.usernameKey, username);
                    this.isLoggedIn.set(true);
                    this.headers = {
                        //headers: {
                            //'Authorization'
                        ///}
                    }
                }
            })
        );
    }

    logout(): void {
        localStorage.removeItem(this.jwtTokenKey);
        localStorage.removeItem(this.usernameKey);
        this.isLoggedIn.set(false);
    }

    listPosts(): Observable<any> {
        return this.http.get(this.apiURL + this.apiPort + '/posts/feed', {
            headers: { Authorization: `Bearer ${localStorage.getItem(this.jwtTokenKey)}` }
        });
    }

    listComments(postId: string): Observable<any> {
        return this.http.get(this.apiURL + this.apiPort + `/comment/list/${postId}`, {
            headers: { Authorization: `Bearer ${localStorage.getItem(this.jwtTokenKey)}` }
        });
    }

 createComment(postId: string, commentText: string): Observable<any> {
    console.log(`creating Comment ${commentText} to post with ID ${postId}`);

    return this.http.post(
        this.apiURL + this.apiPort + `/comment/create/${postId}`,
        { comment: commentText },
        {
            headers: {
                Authorization: `Bearer ${localStorage.getItem(this.jwtTokenKey)}`
            },
            responseType: 'text'
        }
    ).pipe(
        tap(response => console.log(response))
    );
}

    deleteComment(commentId: number): Observable<any> {
    return this.http.get(
        this.apiURL + this.apiPort + `/comment/delete/${commentId}`,
        {
            headers: {
                Authorization: `Bearer ${localStorage.getItem(this.jwtTokenKey)}`
            },
            responseType: 'text'
        }
    );
}

    switchLike(postId: number): Observable<string> {
        return this.http.get(this.apiURL + this.likesPort + `/like/switch-like/${postId}`, {
            headers: { Authorization: `Bearer ${localStorage.getItem(this.jwtTokenKey)}` },
            responseType: 'text'
        });
    }

    doILike(postId: number): Observable<string> {
        return this.http.get(this.apiURL + this.likesPort + `/like/doILike/${postId}`, {
            headers: { Authorization: `Bearer ${localStorage.getItem(this.jwtTokenKey)}` },
            responseType: 'text'
        });
    }

    countLikes(postId: number): Observable<any> {
        console.log(`Counting likes for post with ID: ${postId}`);

        return this.http.get(
            this.apiURL + this.likesPort + `/like/count/${postId}`,
            {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem(this.jwtTokenKey)}`
                }
            }
        );
    }

    createPost(caption: string, image: File): Observable<any> {
        const formData = new FormData();
        formData.append('caption', caption);
        formData.append('image', image);
        return this.http.post(this.apiURL + this.apiPort + '/posts/create-post', formData, {
            headers: { Authorization: `Bearer ${localStorage.getItem(this.jwtTokenKey)}` },
            responseType: 'text'
        });
    }

    // borrar post
    deletePost(postId: number): Observable<any> {
        return this.http.delete(this.apiURL + this.apiPort + `/posts/delete-post/${postId}`, {
            headers: { Authorization: `Bearer ${localStorage.getItem(this.jwtTokenKey)}` },
            responseType: 'text'
        });
    }


}
