import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { lastValueFrom } from 'rxjs';
import { environment } from '../environments/environment.prod';

@Injectable({
  providedIn: 'root'
})
export class ApiHelperService {
  private readonly base_url: string = environment.base_url;

  constructor(private http: HttpClient) { }

  post({ endpoint, data }: { endpoint: string; data: any }): Promise<any> {
    return lastValueFrom(this.http.post(`${this.base_url}${endpoint}`, data));
  }

  get({ endpoint }: { endpoint: string }): Promise<any> {
    return lastValueFrom(this.http.get(`${this.base_url}${endpoint}`));
  }
  
  put({ endpoint, data }: { endpoint: string; data: any }): Promise<any> {
    return lastValueFrom(this.http.put(`${this.base_url}${endpoint}`, data));
  }

  delete({ endpoint, data }: { endpoint: string; data: any }): Promise<any> {
    return lastValueFrom(this.http.delete(`${this.base_url}${endpoint}`, data));
  }
  
  
}
