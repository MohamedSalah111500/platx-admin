import { Injectable } from "@angular/core";
import { HttpClient, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";
import { environment } from "src/environments/environment";
import { PlatformRequestDetails, PlatformRequestPage, PlatformRequestStatus } from "./platform-requests.types";

const BASE = `${environment.apiURL}api/platform-requests`;

@Injectable({ providedIn: "root" })
export class PlatformRequestsService {
  constructor(private http: HttpClient) {}

  submit(payload: FormData): Observable<unknown> {
    return this.http.post(BASE, payload);
  }

  list(status: PlatformRequestStatus | null, page: number, size: number): Observable<PlatformRequestPage> {
    let params = new HttpParams().set("page", page).set("size", size);
    if (status !== null) params = params.set("status", status);
    return this.http.get<PlatformRequestPage>(BASE, { params });
  }

  get(id: number): Observable<PlatformRequestDetails> {
    return this.http.get<PlatformRequestDetails>(`${BASE}/${id}`);
  }

  image(id: number, kind: "logo" | "cover"): Observable<Blob> {
    return this.http.get(`${BASE}/${id}/${kind}`, { responseType: "blob" });
  }

  approve(id: number): Observable<unknown> {
    return this.http.post(`${BASE}/${id}/approve`, {});
  }

  reject(id: number, reason: string): Observable<unknown> {
    return this.http.post(`${BASE}/${id}/reject`, { reason });
  }
}
