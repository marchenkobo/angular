import {Component, Inject, ViewEncapsulation, OnInit} from '@angular/core';
import { DOCUMENT, CommonModule } from '@angular/common';

@Component({
  selector: 'app-theme-panel-component',
  imports: [CommonModule],
  templateUrl: './theme-panel-component.html',
  styleUrl: './theme-panel-component.scss',
  encapsulation: ViewEncapsulation.None
})
export class ThemePanelComponent implements OnInit {


  currentTheme: 'blue' | 'green' | 'red' = 'blue'

  private themes = {
    blue:  { accent: '#3b82f6', bg: '#eff6ff' },
    green: { accent: '#22c55e', bg: '#f0fdf4' },
    red:   { accent: '#ef4444', bg: '#fef2f2' }
  };

  constructor(@Inject(DOCUMENT) private document: Document) {};

  ngOnInit(): void {
    this.setTheme(this.currentTheme); // Установит тему 'blue' при старте
  }

  setTheme(name: 'blue' | 'green' | 'red'): void {
    const theme = this.themes[name];

    if (theme) {
      const root = this.document.documentElement;

      root.style.setProperty('--color-accent', theme.accent);
      root.style.setProperty('--color-accent-bg', theme.bg);

      this.currentTheme = name;
    }
  }
}
