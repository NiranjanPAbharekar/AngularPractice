import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'countryCode'
})
export class CountryCodePipe implements PipeTransform {

  transform(countryId: number ): string {
    
    switch(Number(countryId)){
      case 1:
        return '+91';
      case 2:
        return '+1';
      case 3:
        return '+44';
      default:
        return  '+9';
    }
    
  }

}
