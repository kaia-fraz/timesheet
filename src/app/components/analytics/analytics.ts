import { Component, inject } from '@angular/core';
import {MaterialModule} from '../../modules/material-module';
import { CommonModule } from '@angular/common';
import { Employee } from '../../interfaces/employee'; // <-- New Import
import { AnalyticsTable } from '../analytics-table/analytics-table';
import { DepartmentsService } from '../../services/departments';
import { Department } from '../../interfaces/department';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-analytics',
  imports: [MaterialModule, CommonModule, AnalyticsTable],
  templateUrl: './analytics.html',
  styleUrl: './analytics.scss',
})
export class Analytics {
private departmentsService: DepartmentsService = inject(DepartmentsService);
  departments$: Observable<Department[]> = this.departmentsService.getDepartments();
}
