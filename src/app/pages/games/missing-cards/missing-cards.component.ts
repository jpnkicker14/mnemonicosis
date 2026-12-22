import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-missing-cards',
  templateUrl: './missing-cards.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./missing-cards.component.sass']
})
export class MissingCardsComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
