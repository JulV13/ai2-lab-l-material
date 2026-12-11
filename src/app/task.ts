import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
export interface Task {
  id?: number;
  title?: string;
  deadline?: Date;
  completed?: boolean;
  archived?: boolean;
}
