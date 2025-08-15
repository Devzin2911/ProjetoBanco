import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { importProvidersFrom } from '@angular/core';
import { AppRoutingModule } from './app-routing.module';


bootstrapApplication(AppComponent, {
  providers: [importProvidersFrom(AppRoutingModule)]
});

