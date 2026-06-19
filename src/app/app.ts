import { OnInit,Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PrimeNG } from 'primeng/config';
import { TranslateService } from '@ngx-translate/core';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: '<router-outlet />',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class App implements OnInit {
    constructor(private config: PrimeNG, 
    private translateService: TranslateService) {}
  ngOnInit(): void {
    this.translate('es');
  }
  translate(lang: string) {
    this.translateService.use(lang);
    
    this.translateService.get('primeng').subscribe(res => {
      this.config.setTranslation(res);
    });
  }
  protected readonly title = signal('LovableAngular');
}
