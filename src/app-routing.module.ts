import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";


// São os componentes para onde desejo ir
import { TransferenciaComponent } from "./app/pages/home/transferencia/transferencia.component";
import { PixComponent } from "./app/pages/home/pix/pix.component";
import { HomeComponent } from "./app/pages/home/home.component";
import { PagamentosComponent } from "./app/pages/home/pagamentos/pagamentos.component";
import { CartoesComponent } from "./app/pages/home/cartoes/cartoes.component";
import { LimitesDeCreditoComponent } from "./app/pages/home/limites-de-credito/limites-de-credito.component";
import { OutrosServicosComponent } from "./app/pages/home/outros-servicos/outros-servicos.component";
import { MenuChequeComponent } from "./app/pages/home/limites-de-credito/menu-cheque/menu-cheque.component";
import { VerExtratoComponent } from "./app/pages/home/limites-de-credito/menu-cheque/components/ver-extrato/ver-extrato.component";
import { AjusteLimiteComponent } from "./app/pages/home/limites-de-credito/menu-cheque/components/ajuste-limite/ajuste-limite.component";
import { ErrorManutencaoComponent } from "./app/page-errors/error-manutencao/error-manutencao.component";


const routes: Routes = [
    { path: '', component: HomeComponent, pathMatch: 'full' },
    { path: 'transferencias', component: TransferenciaComponent },
    { path: 'pix', component: PixComponent },
    { path: 'pagamentos', component: PagamentosComponent },
    { path: 'cartoes', component: CartoesComponent },
    { path: 'limites-de-credito', component: LimitesDeCreditoComponent },
    { path: 'outros-servicos', component: OutrosServicosComponent },
    { path: 'menu-cheque', component: MenuChequeComponent },
    { path: 'ver-extrato', component: VerExtratoComponent },
    { path: 'ajuste-limite', component: AjusteLimiteComponent },

    //caso haja erro no processo
    { path: 'error-manutencao', component: ErrorManutencaoComponent }
] 


@NgModule ({
    imports: [
        RouterModule.forRoot(routes),
    ],
    exports: [
        RouterModule
    ]
})


export class AppRoutingModule {

}