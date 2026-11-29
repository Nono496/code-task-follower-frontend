import { Injectable } from "@angular/core";

@Injectable({
  providedIn: 'root',
})
export class LayoutService {
  getPreference(name: string) {
    return localStorage.getItem(name);
  }

  changePreference(name: string, value: string) {
    localStorage.setItem(name, value);
  }
}

export enum LayoutItem {
  projectList = 'project-list'
}