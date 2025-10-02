import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class FilterService {
    private filterSource = new BehaviorSubject<string>("Brand");
    currentFilter$ = this.filterSource.asObservable();

    setFilter(filter: string) {
        this.filterSource.next(filter);
        
    }
}