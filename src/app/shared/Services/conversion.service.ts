import { Injectable } from '@angular/core';
import { Requirement, RequirementPickingList } from '../../requirement/Interfaces/requirement.js';

@Injectable({
  providedIn: 'root'
})
export class ConversionService {

  constructor() { }

  MassUnitConverter(ConversionType:Number,InitWeight:number):number{
    console.log('Init: ',InitWeight);
    let FinalWeight:number=0;
    switch(ConversionType){
      case 1: /*Kg -> Lb*/
        FinalWeight = InitWeight * 2.20462262;
        console.log(InitWeight * 2.20462262);
        break;
      case 2: /*Kg -> oz*/
        FinalWeight = InitWeight * 35.27396195;
        break;
      case 3: /*Lb -> Kg*/
        FinalWeight = InitWeight * 0.453592370;
        break;
      case 4: /*Lb -> oz*/
        FinalWeight = InitWeight * 16;
        break;
      case 5: /*oz -> Lb*/
        FinalWeight = InitWeight / 16;
        break;
      case 6:/*oz -> Kg*/
        FinalWeight = InitWeight / 35.27;
        break;
      case 7: /*Kg -> kg*/ case 8:/*Lb -> Lb*/ case 9:/*oz -> oz*/
        FinalWeight = InitWeight;
        break;
      default:
        FinalWeight = 0;
        break;
    }
    console.log("Final Weigth: ",FinalWeight);
    return FinalWeight;
  }

  LengthUnitConverter(ConversionType:Number,InitLength:number):number{
    let FinalLength:number = 0;
    switch(ConversionType){
      case 1: /*mm - in*/
        FinalLength = InitLength / 25.4;
        break;
      default:
        FinalLength = 0;
        break;
    }

    return FinalLength;
  }

  GetBoxes(Item:Requirement):Number{
    let Boxes;

    Boxes = Math.trunc(Item.RequiredQuantity.valueOf() / Item.SNP.valueOf());

    return Number(Boxes);
  }

  GetParts(Item:Requirement):Number{
    let Parts;

    Parts = Item.RequiredQuantity.valueOf() % Item.SNP.valueOf();

    return Number(Parts)
  }

  TransformDate(Item:Requirement,type:number):String{
    let date,Aux;
    switch(type){
      case 1: default:
        if(Item.ExpirationDate !== null){
          Aux = Item.ExpirationDate.toString().split(/T/)[0].split(/-/);
          date = Aux[2]+"/"+Aux[1]+"/"+Aux[0];
        }else{
          date = "N/A"
        }
        break;
      case 2:
        Aux = Item.RequirementDate.toString().split(/T/)[0].split(/-/);
        date = Aux[2]+"/"+Aux[1]+"/"+Aux[0];
        break;
      case 3:
        Aux = Item.DeliveryDate.split(/T/)[0].split(/-/);
        date = Aux[2]+"/"+Aux[1]+"/"+Aux[0];
        break;
    }
    
    console.log("Transform Date: ",date);
    return date;
  }

  TranformDateToString(Date:Date):string{
    let Aux,date;
    if(Date !== null){
      Aux = Date.toString().split(/T/)[0].split(/-/);
      date = Aux[2]+"/"+Aux[1]+"/"+Aux[0];
    }else{
      date = "N/A"
    }

    return date;
  }

  PadWithZeros(num:Number,targetLength:number){
    return String(num).padStart(targetLength,"0");
  }

}
