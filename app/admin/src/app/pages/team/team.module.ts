import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from '@shared/shared.module';
import { TeamListComponent } from './team-list/team-list.component';
import { TeamEditModalComponent } from './team-edit-modal/team-edit-modal.component';
import { TeamRoutingModule } from './team.routing.module';

@NgModule({
  declarations: [
    TeamListComponent,
    TeamEditModalComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    TeamRoutingModule
  ]
})
export class TeamModule { }