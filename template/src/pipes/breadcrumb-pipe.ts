import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'breadcrumb'
})
export class BreadcrumbPipe implements PipeTransform {

  transform(items: string[], max: number = 3): string {
    if (items.length <= max){
      return items.join(' › ');
    }

    switch(max){
      case 5:
        return items.slice(0, max).join(' › ');
      case 2:
        return [items[0], items[items.length - 1]].join(' › ');
      default:
        return [items[0], '…', items[items.length - 1]].join(' › ');
    }
  }
}
