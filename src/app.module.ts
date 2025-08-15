import { NgModule } from "@angular/core";
import { BrowserModule } from "@angular/platform-browser";
import { AppRoutingModule } from "./app-routing.module";
import { PixComponent } from "./app/pages/home/pix/pix.component";
import { AppComponent } from "./app.component";



@NgModule({
    imports: [
        BrowserModule,
        AppRoutingModule
    ]
})

export class AppModule {}