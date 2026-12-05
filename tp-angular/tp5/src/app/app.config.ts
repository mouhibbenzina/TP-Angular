import { ApplicationConfig }   from '@angular/core';
import { provideRouter }       from '@angular/router';
import { routes }              from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    // HttpClient retiré : le service utilise des données mock en mémoire
  ]
};
