import { NgStyle } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Card } from 'primeng/card';
import { DataView } from 'primeng/dataview';
import { Project } from '../../../../dtos/zod-schemas';
import { LayoutItem, LayoutService } from '../../../../services/layout-service';

@Component({
  selector: 'app-interface-preferences-settings',
  imports: [FormsModule, Card, DataView, NgStyle],
  templateUrl: './interface-preferences-settings.html',
  styleUrl: './interface-preferences-settings.css',
})
export class InterfacePreferencesSettings {
  layoutService = inject(LayoutService);
  layoutItem = LayoutItem;
  projectListValue: string = 'vertical';

  projects_example: Project[] = [
    {
      name: "Project 1",
      description: "Project 1 description",
      color: "#34ebb7",
      id: 0
    },
    {
      name: "Project 2",
      description: "Project 2 description",
      color: "#34ebb7",
      id: 1
    },
    {
      name: "Project 3",
      description: "Project 3 description",
      color: "#34ebb7",
      id: 2
    },
    {
      name: "Project 4",
      description: "Project 4 description",
      color: "#34ebb7",
      id: 3
    },
    {
      name: "Project 5",
      description: "Project 5 description",
      color: "#34ebb7",
      id: 4
    }
  ];

  ngOnInit() {
    this.projectListValue = this.layoutService.getPreference(this.layoutItem.projectList) ?? this.projectListValue;
  }

  onPreferenceChanged(inputName: string, value: string) {
    localStorage.setItem(inputName, value);
  }
}
