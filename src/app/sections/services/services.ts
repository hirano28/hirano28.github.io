import { Component, inject } from '@angular/core';
import { DsButton, DsCard } from '@hirano28/core-design-system';
import { I18nService } from '../../core/i18n/i18n.service';
import { CONTACT, whatsappUrl } from '../../core/i18n/translations';
import { RevealOnScrollDirective } from '../../shared/reveal-on-scroll.directive';

@Component({
  selector: 'app-services',
  imports: [DsCard, DsButton, RevealOnScrollDirective],
  templateUrl: './services.html',
  styleUrl: './services.scss',
})
export class Services {
  protected readonly i18n = inject(I18nService);

  requestQuote(): void {
    window.open(
      whatsappUrl(this.i18n.t().services.whatsappMessage),
      '_blank',
      'noopener,noreferrer',
    );
  }

  mailto(): void {
    const subject = encodeURIComponent(this.i18n.t().actions.requestQuote);
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}`;
  }
}
