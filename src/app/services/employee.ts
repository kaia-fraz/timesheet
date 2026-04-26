import { inject, Injectable, EnvironmentInjector, runInInjectionContext } from '@angular/core';
import { Employee } from '../interfaces/employee';
import { Observable, of} from 'rxjs';
import { Firestore, collection, addDoc, query, where, collectionData, doc, setDoc, deleteDoc } from '@angular/fire/firestore';

/**
 * Service for handling all Employee data interactions with Cloud Firestore.
 */
@Injectable({
  providedIn: 'root', // Makes the service available everywhere
})
export class EmployeeService {
  private firestore: Firestore = inject(Firestore); 

async saveEmployeeHours(employee: Employee): Promise<void> {
      const colRef = collection(this.firestore, 'employee-hours');
      const { id, ...employeeData } = employee;
      await addDoc(colRef, employeeData);
  }
   getEmployeeHoursByDepartment(departmentId: string): Observable<Employee[]> {
    if (!departmentId) {
      return of([] as Employee[]);
    }
    const colRef = collection(this.firestore, 'employee-hours');
    const q = query(colRef, where('departmentId', '==', departmentId));
    return collectionData(q, { idField: 'id' }) as Observable<Employee[]>;
  }
   async updateEmployeeHours(employee: Employee): Promise<void> {
        const employeeDocRef = doc(this.firestore, 'employee-hours', employee.id!);
        await setDoc(employeeDocRef, employee);
   }

   async deleteEmployeeHours(employeeId: string): Promise<void> {
        const docRef = doc(this.firestore, 'employee-hours', employeeId);
        return deleteDoc(docRef);
   }

}
