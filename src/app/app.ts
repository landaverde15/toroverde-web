import { Component } from '@angular/core';
import { toroScreenshot } from './toro-screenshot';
import { toroLogo } from './toro-logo';
import { erikPhoto } from './erik-photo';

interface TeamMember {
  name: string;
  role: string;
  photo: string;
  description: string;
}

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

  // Meet the team — to add a future hire (graphic designer, contractor,
  // etc.), drop a new entry in this array and the grid picks it up.
  // Photo: import a data-URI image like erik-photo.ts, or point at a
  // file in public/assets/ (e.g. 'assets/jane.jpg').
  protected readonly teamMembers: TeamMember[] = [
    {
      name: 'Erik Landaverde',
      role: 'Owner and CTO',
      photo: erikPhoto,
      description:
        'Erik founded Toro Verde after 7+ years designing secure, ' +
        'large-scale cloud systems — identity, secrets, network ' +
        'isolation — and now builds that same quality for small ' +
        "businesses. When he's not coding, he's chasing after his two " +
        'kids, training jiu jitsu, and trying new foods.'
    }
  ];
}
