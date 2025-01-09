import { Injectable } from '@angular/core';
import { environment } from '../environments/environment.prod';
import { HttpClient } from '@angular/common/http';
import { lastValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiHelperService {
  private readonly base_url: string = environment.base_url;

  constructor(private http: HttpClient) { }

  post({ endpoint, data }: { endpoint: string; data: any }): Promise<any> {
    return lastValueFrom(this.http.post(`${this.base_url}${endpoint}`, data));
  }
}
