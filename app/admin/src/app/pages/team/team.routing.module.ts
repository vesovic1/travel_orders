import { NgModule } from '@angular/core';
import { Route, RouterModule } from '@angular/router';
import { TeamListComponent } from './team-list/team-list.component';

const routes: Route[] = [
    {
        path: '',
        redirectTo: 'list',
        pathMatch: 'full'
    },
    {
        path: 'list',
        component: TeamListComponent,
    },
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class TeamRoutingModule {}