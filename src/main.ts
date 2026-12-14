import { bootstrapApplication } from '@angular/platform-browser';
import { PresentationComponent, appConfig } from '@/app/presentation';

bootstrapApplication(PresentationComponent, appConfig).catch((err) => console.error(err));
