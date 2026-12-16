import { Component } from '@angular/core';
import { toroScreenshot } from './toro-screenshot';
import { toroLogo } from './toro-logo';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly year = new Date().getFullYear();
  protected readonly toroScreenshot = toroScreenshot;
  protected readonly toroLogo = toroLogo;
}
