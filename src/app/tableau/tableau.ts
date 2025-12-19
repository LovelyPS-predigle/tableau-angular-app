import { Component, CUSTOM_ELEMENTS_SCHEMA, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-tableau',
  imports: [],
  templateUrl: './tableau.html',
  styleUrl: './tableau.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class Tableau {

   @Output() markClicked = new EventEmitter<string>();
   @Output() filterUpdated = new EventEmitter<any>();

  tableauUrl = 'https://public.tableau.com/views/RegionalSampleWorkbook/Storms';
  tableauUrl2 = 'https://public.tableau.com/shared/RD3D2MHFX'

  onFirstInteractive(event: any) {
    const viz = event.target;
    const sheet = viz.workbook.activeSheet;

    // Pre-set filter
    // sheet.applyFilterAsync('Basin', ['West Pacific'], 'replace');
    // sheet.applyFilterAsync('Storm Name', ['ALEX'], 'replace');
  }

  onMarkSelection(event: any) {
    console.log('Mark selection event fired');
      event.detail.getMarksAsync().then((res: any) => {
        if (res?.data?.length) {
          this.processMarks(res.data);
        }
      });
}

processMarks(marks: any[]) {
  if (!marks || !marks.length) return;

  const mark = marks[0];

  const columns = mark._columns;
  const dataRow = mark._data[0];

  // Find column index for Storm Name
  const stormColIndex = columns.findIndex(
    (col: any) => col._fieldName === 'Storm Name'
  );

  if (stormColIndex === -1) {
    console.warn('Storm Name column not found');
    return;
  }

  const stormValueObj = dataRow[stormColIndex];

  const stormName =
    stormValueObj?._value ||
    stormValueObj?._nativeValue ||
    stormValueObj?._formattedValue;

  console.log('Storm Name:', stormName);

  if (stormName) {
    this.markClicked.emit(stormName);
  }
}
async onFilterChanged(event: any) {

    const worksheet = event.detail.worksheet;

  if (!worksheet || !worksheet.getFiltersAsync) {
    console.warn('No worksheet available on filter event');
    return;
  }

  const filters = await worksheet.getFiltersAsync();
    // console.log(filters)
    const allFilters: Record<string, any[]> = {};

  filters.forEach((filter: any) => {
    const fieldName = filter.fieldName;
    let values: any[] = [];

    switch (filter.filterType) {

      case 'categorical':
        values = filter.appliedValues.map((v: any) => v.value);
        break;

      case 'quantitative':
        values = [
          filter.minValue,
          filter.maxValue
        ];
        break;

      case 'relative-date':
      case 'range':
        values = filter.appliedValues?.map((v: any) => v.value) || [];
        break;

      default:
        values = [];
    }

    allFilters[fieldName] = values;
  });

  console.log('All current filters:', allFilters);

    // Example: read "Storm Name" filter
    const stormFilter = filters.find(
      (f: any) => f.fieldName === 'Storm Name'
    );

    if (!stormFilter) return;

    let selectedValues: string[] = [];

    if (stormFilter.filterType === 'categorical') {
      selectedValues = stormFilter.appliedValues.map(
        (v: any) => v.value
      );
    }

    // console.log('Current Storm filter:', selectedValues);

    this.filterUpdated.emit(selectedValues);
  }
}