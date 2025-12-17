import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.html',
  styleUrl: './details.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class Details {
   storm!: string;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.storm = this.route.snapshot.paramMap.get('stormname')!;
  }

}
