import { inject, Injectable } from '@angular/core';
import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';
import { LabelPallet } from '../../inbounds/Interfaces/inbound-pallet-in';
import { Requirement, RequirementPickingList } from '../../requirement/Interfaces/requirement.js';
import { ConversionService } from './conversion.service.js';
import { ShipmentPlan } from '../../shipment-plan/Interfaces/shipment-plan';
pdfMake.vfs = pdfFonts.vfs;

@Injectable({
  providedIn: 'root'
})
export class PDFMakeService {

  private ConversionsService = inject(ConversionService);

  DocDefinitionLetter:any={
    pageSize:{},
    pageOrientation:'',
    pageMargins: [],
    content:[],
    images:{}
  }

  LabelInfoArray:LabelPallet[]=[];
  LabelInfo:LabelPallet={
    InboundDate: "",
    PalletFolio: "",
    Container: "",
    PalletNumber: "",
    IMMEX: false,
    Load:"",
    Grade:"",
    Invoice: [],
    PartNumber: [],
    Equivalent:[],
    SerialNumber: [],
    WeightUnit: "",
    NetWeight: 0,
    Tare: 0,
    Origin: "",
    Destination: "",
    Lot: [],
    PackingList: "",
    Description: [],
    ManufactureDate: [],
    ExpirationDate: [],
    PurchaseOrder: [],
    SlitWidth:0,
    SlitWidthUnit:"",
    Total:0
  }
  PickingList:Requirement[]=[];
  ShipmentPlanListByDay:ShipmentPlan[]=[];

  constructor() { }

  setSizeAndMarginsAndOrientationArray(size:any,margin:Number[],orientation:String,name:String,type:number,Inventory:Boolean){
    this.DocDefinitionLetter.pageSize=size;
    this.DocDefinitionLetter.pageMargins=margin;
    this.DocDefinitionLetter.pageOrientation=orientation;

    switch(type){
      case 1:
        this.setBodyLetterLabelArrayType1(name,Inventory);
        break;
      case 2:
        this.setBodyLetterLabelArrayType2(name,Inventory);
        break;
      case 3:
        this.setBodyLetterLabelArrayType3(name,Inventory);
        break;
      case 4:
        this.setBodyLetterLabelArrayType4(name,Inventory);
        break;
      case 5:
        this.setBodyLetterLabelArrayType5(name,Inventory);
        break;
      case 6:
        this.setBodyLetterLabelArrayType6(name,Inventory);
        break;
      case 7:
        this.setBodyLetterPickingList();
        break;
      case 8:
        this.setBodyLetterRABBITPickingList();
        break;
      case 9:
        this.setBodyLetterShipmentPlanList();
        break;
      case 10:
        this.setBodyLetterMasterPickingList();
        break;
      case 11:
        this.setBodyLetterPickingListType2();
        break;
      case 12:
        this.setBodyLetterPickingListType3();
        break;
      case 13:
        this.setBodyLetterPickingListType5();
        break;
      case 14:
        this.setBodyLetterPickingListType6();
        break;
      case 15:
        this.setBodyLetterLabelArrayType7(name,Inventory);
        break;

    }
  }

  setSizeAndMarginsAndOrientation(size:any,margin:Number[],orientation:String,name:String,type:number){
    this.DocDefinitionLetter.pageSize=size;
    this.DocDefinitionLetter.pageMargins=margin;
    this.DocDefinitionLetter.pageOrientation=orientation;

    switch(type){
      case 1:
        this.setBodyLetterLabelType1(name);
        break;
      case 2:
        this.setBodyLetterLabelType2(name);
        break;
      case 3:
        this.setBodyLetterLabelType3(name);
        break;
      case 4:
        this.setBodyLetterLabelType4(name);
        break;
      case 5:
        this.setBodyLetterLabelType5(name);
        break;
      case 6:
        this.setBodyLetterLabelType6(name);
        break;
      case 7:
        this.setBodyLetterLabelType7(name);
        break;
    }
  }

  /*Array Labels Section*/
  setBodyLetterLabelArrayType1(name:String,Inventory:Boolean){
    let auxiliarLetter:any;
    for(let i=0;i<this.LabelInfoArray.length;i++){
      auxiliarLetter={
        table: {
          headerRows: 1,
          widths: [ 180, 180, 180, 180 ],
          heights:[8,35,8,35,8,35,8,35,8,30,8,30,8,10],/*[1,2,3,4,5,6,7,8,9,10,11,12,13,14]*/
          body: [
       /*01*/[{text:'N° Serial', fontSize: 8, colSpan:4, bold:true, alignment:'center'},{},{},{}],
       /*02*/[{text:`${this.LabelInfoArray[i].SerialNumber}`, colSpan:4, alignment:'center',bold:true,fontSize:60,characterSpacing:-5},{},{},{}],
       /*03*/[{text:'Origen', colSpan:2, fontSize:8, alignment:'center'}, {}, {text:'Destino', colSpan:2, fontSize:8, alignment:'center'},{}],
       /*04*/[{text:`${this.LabelInfoArray[i].Origin}`,colSpan:2,fontSize:40, alignment:'center'},{},{text:`${this.LabelInfoArray[i].Destination}`,colSpan:2,fontSize:10, alignment:'center'},{}],
       /*05*/[{text:'N°. Parte', colSpan:2, fontSize:8, alignment:'center'}, {}, {text:'Factura', colSpan:2, fontSize:8, alignment:'center'},{}],
       /*06*/[{text:`${this.LabelInfoArray[i].PartNumber}`,colSpan:2,fontSize:40, alignment:'center'},{},{text:`${this.LabelInfoArray[i].Invoice}`,colSpan:2,fontSize:40, alignment:'center'},{}],
       /*07*/[{text:'Lote', colSpan:2, fontSize:8, alignment:'center'}, {}, {text:'Packing List', colSpan:2, fontSize:8, alignment:'center'},{}],
       /*08*/[{text:`${this.LabelInfoArray[i].Lot}`,colSpan:2,fontSize:40, alignment:'center'},{},{text:`${this.LabelInfoArray[i].PackingList}`,colSpan:2,fontSize:40, alignment:'center'},{}],
       /*09*/[{text:(this.LabelInfoArray[i].IMMEX ? `Property of ${name}, IMMEX Material`:`Property of ${name}`), colSpan:4, rowSpan:2,bold:true, fontSize:30, alignment:'center'},{},{},{}],
       /*10*/[{},{},{},{}],
       /*11*/[{text:'Fecha de Recepción', colSpan:4,fontSize:8 }, {}, {},{} ],
       /*12*/[{text:`${this.LabelInfoArray[i].InboundDate}`, colSpan:4,alignment:'center', fontSize:50, bold:true},{},{},{} ],
       /*13*/[{image:`qrcode${i}`, rowSpan:2,alignment:'center'},{text:'Peso Neto', fontSize:8, alignment:'center', colSpan:2},{},{text:'N°.Palet', fontSize:8, alignment:'center'}],
       /*14*/[{},{text:`${this.LabelInfoArray[i].NetWeight} ${this.LabelInfoArray[i].WeightUnit}`, colSpan:2, fontSize:60, alignment:'center'},{},{text:`${this.LabelInfoArray[i].PalletNumber}`, fontSize:50, alignment:'center',margin: [0,40,0,0]} ]
          ]
        }
      }
      if(i<this.LabelInfoArray.length-1){
        auxiliarLetter["pageBreak"] = "after"
      }
      this.DocDefinitionLetter.content.push(auxiliarLetter);
    }
    this.QRLabelArray(name,Inventory);
  }

  setBodyLetterLabelArrayType2(name:String,Inventory:Boolean){
    let auxiliarLetter:any;
    for(let i=0;i<this.LabelInfoArray.length;i++){
      auxiliarLetter={
        table: {
          headerRows: 1,
          widths: [ 180, 180, 180, 180 ],
          heights:[8,35,8,35,8,35,8,35,8,30,8, 30,8, 10],
                /*[1, 2,3, 4,5, 6,7, 8,9,10,11,12,13,14]*/
          body: [
       /*01*/[{text:'Contenedor / Caja Seca', fontSize: 8, colSpan:4, bold:true, alignment:'center'},{},{},{}],
       /*02*/[{text:`${this.LabelInfoArray[i].Container}`, colSpan:4, alignment:'center',bold:true,fontSize:60,characterSpacing:-5},{},{},{}],
       /*03*/[{text:'Número de Parte', colSpan:2, fontSize:8, alignment:'center'}, {}, {text:'Descripción', colSpan:2, fontSize:8, alignment:'center'},{}],
       /*04*/[{text:`${this.LabelInfoArray[i].PartNumber}`,colSpan:2,fontSize:this.LabelInfoArray[i].PartNumber.length === 1 ? 40 : (this.LabelInfoArray[i].PartNumber.length === 2 ? 20 : 10), alignment:'center'},{},{text:`${this.LabelInfoArray[i].Description}`,colSpan:2,fontSize:this.LabelInfoArray[i].Description.length === 1 ? 40 : (this.LabelInfoArray[i].Description.length === 2 ? 20 : 10), alignment:'center'},{}],
       /*05*/[{text:'Fecha Elaboración', colSpan:2, fontSize:8, alignment:'center'}, {}, {text:'Fecha Expiración', colSpan:2, fontSize:8, alignment:'center'},{}],
       /*06*/[{text:`${this.LabelInfoArray[i].ManufactureDate}`,colSpan:2,fontSize:20, alignment:'center'},{},{text:`${this.LabelInfoArray[i].ExpirationDate}`,colSpan:2,fontSize:20, alignment:'center'},{}],
       /*07*/[{text:'Lote', colSpan:2, fontSize:8, alignment:'center'}, {}, {text:'Orden de Compra', colSpan:2, fontSize:8, alignment:'center'},{}],
       /*08*/[{text:`${this.LabelInfoArray[i].Lot}`,colSpan:2,fontSize:20, alignment:'center'},{},{text:`${this.LabelInfoArray[i].PurchaseOrder}`,colSpan:2,fontSize:20, alignment:'center'},{}],
       /*09*/[{text:(this.LabelInfoArray[i].IMMEX ? `Property of ${name}, IMMEX Material`:`Property of ${name}`), colSpan:4, rowSpan:2,bold:true, fontSize:30, alignment:'center'},{},{},{}],
       /*10*/[{},{},{},{}],
       /*11*/[{text:'Fecha de Recepción', colSpan:4,fontSize:8 }, {}, {},{} ],
       /*12*/[{text:`${this.LabelInfoArray[i].InboundDate}`, colSpan:4,alignment:'center', fontSize:50, bold:true},{},{},{} ],
       /*13*/[{image:`qrcode${i}`, rowSpan:2,alignment:'center', colSpan:3},{},{},{text:'N°.Palet', fontSize:8, alignment:'center'}],
       /*14*/[{},{},{},{text:`${this.LabelInfoArray[i].PalletNumber}`, fontSize:50, alignment:'center',margin: [0,40,0,0]} ]
          ]
        }
      }
      if(i<this.LabelInfoArray.length-1){
        auxiliarLetter["pageBreak"] = "after"
      }
      this.DocDefinitionLetter.content.push(auxiliarLetter);
    }
    this.QRLabelArray(name,Inventory);
  }

  setBodyLetterLabelArrayType3(name:String,Inventory:Boolean){
    let auxiliarLetter:any;
    for(let i=0;i<this.LabelInfoArray.length;i++){
      auxiliarLetter={
        table: {
          headerRows: 1,
          widths: [ 180, 180, 180, 180 ],
          heights:[8,35,8,35,8,35,8,35,8,30,8, 30,8, 10],
                /*[1, 2,3, 4,5, 6,7, 8,9,10,11,12,13,14]*/
          body: [
       /*01*/[{text:'Contenedor / Caja Seca', fontSize: 8, colSpan:4, bold:true, alignment:'center'},{},{},{}],
       /*02*/[{text:`${this.LabelInfoArray[i].Container}`, colSpan:4, alignment:'center',bold:true,fontSize:60,characterSpacing:-5},{},{},{}],
       /*03*/[{text:'Número de Parte', colSpan:2, fontSize:8, alignment:'center'}, {}, {text:'Descripción', colSpan:2, fontSize:8, alignment:'center'},{}],
       /*04*/[{text:`${this.LabelInfoArray[i].PartNumber}`,colSpan:2,fontSize:this.LabelInfoArray[i].PartNumber.length === 1 ? 30 : (this.LabelInfoArray[i].PartNumber.length === 2 ? 20 : 10), alignment:'center'},{},{text:`${this.LabelInfoArray[i].Description}`,colSpan:2,fontSize:10, alignment:'center'},{}],
       /*05*/[{text:'Lote', colSpan:4, fontSize:8, alignment:'center'}, {}, {},{}],
       /*06*/[{text:`${this.LabelInfoArray[i].Lot}`,colSpan:4,fontSize:40, alignment:'center'},{},{},{}],
       /*07*/[{text:'Peso Bruto', colSpan:2, fontSize:8, alignment:'center'}, {}, {text:'Tara', colSpan:2, fontSize:8, alignment:'center'},{}],
       /*08*/[{text:`${(this.LabelInfoArray[i].NetWeight.valueOf() + this.LabelInfoArray[i].Tare.valueOf()).toFixed(2)} ${this.LabelInfoArray[i].WeightUnit}`,colSpan:2,fontSize:40, alignment:'center'},{},{text:`${this.LabelInfoArray[i].Tare} ${this.LabelInfoArray[i].WeightUnit}`,colSpan:2,fontSize:40, alignment:'center'},{}],
       /*09*/[{text:(this.LabelInfoArray[i].IMMEX ? `Property of ${name}, IMMEX Material`:`Property of ${name}`), colSpan:4, rowSpan:2,bold:true, fontSize:30, alignment:'center'},{},{},{}],
       /*10*/[{},{},{},{}],
       /*11*/[{text:'Fecha de Recepción', colSpan:4,fontSize:8 }, {}, {},{} ],
       /*12*/[{text:`${this.LabelInfoArray[i].InboundDate}`, colSpan:4,alignment:'center', fontSize:50, bold:true},{},{},{} ],
       /*13*/[{image:`qrcode${i}`, rowSpan:2,alignment:'center'},{text:'Peso Neto', fontSize:8, alignment:'center', colSpan:2},{},{text:'N°.Palet', fontSize:8, alignment:'center'}],
       /*14*/[{},{text:`${this.LabelInfoArray[i].NetWeight} ${this.LabelInfoArray[i].WeightUnit}`, colSpan:2, fontSize:75, alignment:'center'},{},{text:`${this.LabelInfoArray[i].PalletNumber}`, fontSize:50, alignment:'center',margin: [0,40,0,0]}]
          ]
        }
      }
      if(i<this.LabelInfoArray.length-1){
        auxiliarLetter["pageBreak"] = "after"
      }
      this.DocDefinitionLetter.content.push(auxiliarLetter);
    }
    this.QRLabelArray(name,Inventory);
  }

  setBodyLetterLabelArrayType4(name:String,Inventory:Boolean){
    let auxiliarLetter:any;
    for(let i=0;i<this.LabelInfoArray.length;i++){
      auxiliarLetter={
        table: {
          headerRows: 1,
          widths: [ 180, 180, 180, 180 ],
          heights:[8,35,8,35,8,35,8,35,8,30,8, 30,8, 10],
                /*[1, 2,3, 4,5, 6,7, 8,9,10,11,12,13,14]*/
          body: [
       /*01*/[{text:'Contenedor / Caja Seca', fontSize: 8, colSpan:4, bold:true, alignment:'center'},{},{},{}],
       /*02*/[{text:`${this.LabelInfoArray[i].Container}`, colSpan:4, alignment:'center',bold:true,fontSize:60,characterSpacing:-5},{},{},{}],
       /*03*/[{text:'Número de Parte', colSpan:2, fontSize:8, alignment:'center'}, {}, {text:'Descripción', colSpan:2, fontSize:8, alignment:'center'},{}],
       /*04*/[{text:`${this.LabelInfoArray[i].PartNumber}`,colSpan:2,fontSize:this.LabelInfoArray[i].PartNumber.length === 1 ? 40 : (this.LabelInfoArray[i].PartNumber.length === 2 ? 20 : 10), alignment:'center'},{},{text:`${this.LabelInfoArray[i].Description}`,colSpan:2,fontSize:this.LabelInfoArray[i].Description.length === 1 ? 40 : (this.LabelInfoArray[i].Description.length === 2 ? 20 : 10), alignment:'center'},{}],
       /*05*/[{text:'Factura', colSpan:4, fontSize:8, alignment:'center'}, {}, {},{}],
       /*06*/[{text:`${this.LabelInfoArray[i].Invoice}`,colSpan:4,fontSize:40, alignment:'center'},{},{},{}],
       /*07*/[{text:(this.LabelInfoArray[i].IMMEX ? `Property of ${name}, IMMEX Material`:`Property of ${name}`), colSpan:4, rowSpan:4,bold:true, fontSize:30, alignment:'center'},{},{},{}],
       /*08*/[{},{},{},{}],
       /*09*/[{},{},{},{}],
       /*10*/[{},{},{},{}],
       /*11*/[{text:'Fecha de Recepción', colSpan:4,fontSize:8 }, {}, {},{} ],
       /*12*/[{text:`${this.LabelInfoArray[i].InboundDate}`, colSpan:4,alignment:'center', fontSize:50, bold:true},{},{},{} ],
       /*13*/[{image:`qrcode${i}`, rowSpan:2,alignment:'center', colSpan:3},{},{},{text:'N°.Palet', fontSize:8, alignment:'center'}],
       /*14*/[{},{},{},{text:`${this.LabelInfoArray[i].PalletNumber}`, fontSize:50, alignment:'center',margin: [0,40,0,0]} ]
          ]
        }
      }
      if(i<this.LabelInfoArray.length-1){
        auxiliarLetter["pageBreak"] = "after"
      }
      this.DocDefinitionLetter.content.push(auxiliarLetter);
    }
    this.QRLabelArray(name,Inventory);
  }

  setBodyLetterLabelArrayType5(name:String,Inventory:Boolean){
    let auxiliarLetter:any;
    for(let i=0;i<this.LabelInfoArray.length;i++){
      auxiliarLetter={
        table: {
          headerRows: 1,
          widths: [ 180, 180, 180, 180 ],
          heights:[8,35,8,35,8,35,8,35,8,30,8, 30,8, 10],
                /*[1, 2,3, 4,5, 6,7, 8,9,10,11,12,13,14]*/
          body: [
       /*01*/[{text:'Contenedor / Caja Seca', fontSize: 8, colSpan:4, bold:true, alignment:'center'},{},{},{}],
       /*02*/[{text:`${this.LabelInfoArray[i].Container}`, colSpan:4, alignment:'center',bold:true,fontSize:60,characterSpacing:-5},{},{},{}],
       /*03*/[{text:'Número de Parte', colSpan:2, fontSize:8, alignment:'center'}, {}, {text:'Descripción', colSpan:2, fontSize:8, alignment:'center'},{}],
       /*04*/[{text:`${this.LabelInfoArray[i].PartNumber}`,colSpan:2,fontSize:20, alignment:'center'},{},{text:`${this.LabelInfoArray[i].Description}`,colSpan:2,fontSize:20, alignment:'center'},{}],
       /*05*/[{text:'Lote', colSpan:4, fontSize:8, alignment:'center'}, {}, {},{}],
       /*06*/[{text:`${this.LabelInfoArray[i].Lot}`,colSpan:4,fontSize:40, alignment:'center'},{},{},{}],
       /*07*/[{text:(this.LabelInfoArray[i].IMMEX ? `Property of ${name}, IMMEX Material`:`Property of ${name}`), colSpan:4, rowSpan:4,bold:true, fontSize:30, alignment:'center'},{},{},{}],
       /*08*/[{},{},{},{}],
       /*09*/[{},{},{},{}],
       /*10*/[{},{},{},{}],
       /*11*/[{text:'Fecha de Recepción', colSpan:4,fontSize:8 }, {}, {},{} ],
       /*12*/[{text:`${this.LabelInfoArray[i].InboundDate}`, colSpan:4,alignment:'center', fontSize:50, bold:true},{},{},{} ],
       /*13*/[{image:`qrcode${i}`, rowSpan:2,alignment:'center', colSpan:3},{},{},{text:'N°.Palet', fontSize:8, alignment:'center'}],
       /*14*/[{},{},{},{text:`${this.LabelInfoArray[i].PalletNumber}`, fontSize:50, alignment:'center',margin: [0,40,0,0]} ]
          ]
        }
      }
      if(i<this.LabelInfoArray.length-1){
        auxiliarLetter["pageBreak"] = "after"
      }
      this.DocDefinitionLetter.content.push(auxiliarLetter);
    }
    this.QRLabelArray(name,Inventory);
  }

  setBodyLetterLabelArrayType6(name:String,Inventory:Boolean){
    /*[{text:(this.LabelInfoArray[i].IMMEX ? `Property of ${name}, IMMEX Material`:`Property of ${name}`), colSpan:4, rowSpan:4,bold:true, fontSize:30, alignment:'center'},{},{},{}]*/
    let auxiliarLetter:any;
    for(let i=0;i<this.LabelInfoArray.length;i++){
      auxiliarLetter={
        table: {
          headerRows: 1,
          widths: [ 180, 180, 180, 180 ],
          heights:[8,35,8,30,8,30,8,30,8,30,8, 30,8, 25, 8,10],
                /*[1, 2,3, 4,5, 6,7, 8,9,10,11,12,13,14,15,16]*/
          body: [
       /*01*/[{text:'Contenedor / Caja Seca', fontSize: 8, colSpan:4, bold:true, alignment:'center'},{},{},{}],
       /*02*/[{text:`${this.LabelInfoArray[i].Container}`, colSpan:4, alignment:'center',bold:true,fontSize:60,characterSpacing:-5},{},{},{}],
       /*03*/[{text:'Serial(es)', fontSize: 8, colSpan:4, bold:true, alignment:'center'},{},{},{}],
       /*04*/[{text:`${this.LabelInfoArray[i].SerialNumber}`, colSpan:4, alignment:'center',bold:true,fontSize:15,characterSpacing:-1},{},{},{}],
       /*05*/[{text:'Número de Parte', colSpan:2, fontSize:8, alignment:'center'}, {}, {text:'Equivalente', colSpan:2, fontSize:8, alignment:'center'},{}],
       /*06*/[{text:`${this.LabelInfoArray[i].PartNumber}`,colSpan:2,fontSize:20, alignment:'center'},{},{text:`${this.LabelInfoArray[i].Equivalent}`,colSpan:2,fontSize:20, alignment:'center'},{}],
       /*07*/[{text:'Descripción', colSpan:4, fontSize:8, alignment:'center'}, {}, {},{}],
       /*08*/[{text:`${this.LabelInfoArray[i].Description}`,colSpan:4,fontSize:20, alignment:'center'},{},{},{}],
       /*09*/[{text:'Lote', colSpan:2, fontSize:8, alignment:'center'}, {}, {text:'Load', colSpan:2, fontSize:8, alignment:'center'},{}],
       /*10*/[{text:`${this.LabelInfoArray[i].Lot}`,colSpan:2,fontSize:20, alignment:'center'},{},{text:`${this.LabelInfoArray[i].Load}`,colSpan:2,fontSize:20, alignment:'center'},{}],
       /*11*/[{text:'Peso', colSpan:2, fontSize:8, alignment:'center'}, {}, {text:'Ancho de Ranura', colSpan:2, fontSize:8, alignment:'center'},{}],
       /*12*/[{text:`${this.LabelInfoArray[i].NetWeight} ${this.LabelInfoArray[i].WeightUnit}`,colSpan:2,fontSize:20, alignment:'center'},{},{text:`${this.LabelInfoArray[i].SlitWidth} ${this.LabelInfoArray[i].SlitWidthUnit}`,colSpan:2,fontSize:20, alignment:'center'},{}],
       /*13*/[{text:'Fecha de Recepción', colSpan:4,fontSize:8,alignment:'center'}, {}, {},{} ],
       /*14*/[{text:`${this.LabelInfoArray[i].InboundDate}`, colSpan:4,alignment:'center', fontSize:30, bold:true},{},{},{} ],
       /*15*/[{image:`qrcode${i}`, rowSpan:2,alignment:'center'},{text:'N°.Palet', fontSize:8, alignment:'center', colSpan:3},{},{}],
       /*16*/[{},{text:`${this.LabelInfoArray[i].PalletNumber}`, fontSize:70, alignment:'center',margin: [0,30,0,0], colSpan:3},{},{}]
          ]
        }
      }
      if(i<this.LabelInfoArray.length-1){
        auxiliarLetter["pageBreak"] = "after"
      }
      this.DocDefinitionLetter.content.push(auxiliarLetter);
    }
    this.QRLabelArray(name,Inventory);
  }

  setBodyLetterLabelArrayType7(name:String,Inventory:Boolean){
    let auxiliarLetter:any;
    for(let i=0;i<this.LabelInfoArray.length;i++){
      auxiliarLetter={
        table: {
          headerRows: 1,
          widths: [ 180, 180, 180, 180 ],
          heights:[8,35,8,35,8,35,35,8,15,30,8, 30,8, 10],
                /*[1, 2,3, 4,5, 6,7, 8,9,10,11,12,13,14]*/
          body: [
       /*01*/[{text:'Contenedor / Caja Seca', fontSize: 8, colSpan:4, bold:true, alignment:'center'},{},{},{}],
       /*02*/[{text:`${this.LabelInfoArray[i].Container}`, colSpan:4, alignment:'center',bold:true,fontSize:60,characterSpacing:-5},{},{},{}],
       /*03*/[{text:'Número de Parte', colSpan:2, fontSize:8, alignment:'center'}, {}, {text:'Factura', colSpan:2, fontSize:8, alignment:'center'},{}],
       /*04*/[{text:`${this.LabelInfoArray[i].PartNumber}`,colSpan:2,fontSize:this.LabelInfoArray[i].PartNumber.length === 1 ? 40 : (this.LabelInfoArray[i].PartNumber.length === 2 ? 20 : 10), alignment:'center'},{},{text:`${this.LabelInfoArray[i].Invoice}`,colSpan:2,fontSize:this.LabelInfoArray[i].Invoice.length === 1 ? 40 : (this.LabelInfoArray[i].Invoice.length === 2 ? 20 : 10), alignment:'center'},{}],
       /*05*/[{text:'Descripción', colSpan:4, fontSize:8, alignment:'center'}, {}, {},{}],
       /*06*/[{text:`${this.LabelInfoArray[i].Description}`,colSpan:4,fontSize:20, alignment:'center'},{},{},{}],
       /*07*/[{text:`${this.LabelInfoArray[i].Total} pzs`, colSpan:4, bold:true, fontSize:30,alignment:'center'},{},{},{}],
       /*08*/[{text:(this.LabelInfoArray[i].IMMEX ? `Property of ${name}, IMMEX Material`:`Property of ${name}`), colSpan:4, rowSpan:3,bold:true, fontSize:30, alignment:'center'},{},{},{}],
       /*09*/[{},{},{},{}],
       /*10*/[{},{},{},{}],
       /*11*/[{text:'Fecha de Recepción', colSpan:4,fontSize:8 }, {}, {},{} ],
       /*12*/[{text:`${this.LabelInfoArray[i].InboundDate}`, colSpan:4,alignment:'center', fontSize:50, bold:true},{},{},{} ],
       /*13*/[{image:`qrcode${i}`, rowSpan:2,alignment:'center', colSpan:3},{},{},{text:'N°.Palet', fontSize:8, alignment:'center'}],
       /*14*/[{},{},{},{text:`${this.LabelInfoArray[i].PalletNumber}`, fontSize:50, alignment:'center',margin: [0,40,0,0]} ]
          ]
        }
      }
      if(i<this.LabelInfoArray.length-1){
        auxiliarLetter["pageBreak"] = "after"
      }
      this.DocDefinitionLetter.content.push(auxiliarLetter);
    }
    this.QRLabelArray(name,Inventory);
  }
  /*Array Labels Section*/

  /*Single Labels Section*/
  setBodyLetterLabelType1(name:String){
    let auxiliarLetter:any;
    auxiliarLetter={
      table: {
        headerRows: 1,
        widths: [ 180, 180, 180, 180 ],
        heights:[8,35,8,35,8,35,8,35,8,30,8,30,8,10],/*[1,2,3,4,5,6,7,8,9,10,11,12,13,14]*/
        body: [
     /*01*/[{text:'N° Serial', fontSize: 8, colSpan:4, bold:true, alignment:'center'},{},{},{}],
     /*02*/[{text:`${this.LabelInfo.SerialNumber}`, colSpan:4, alignment:'center',bold:true,fontSize:60,characterSpacing:-5},{},{},{}],
     /*03*/[{text:'Origen', colSpan:2, fontSize:8, alignment:'center'}, {}, {text:'Destino', colSpan:2, fontSize:8, alignment:'center'},{}],
     /*04*/[{text:`${this.LabelInfo.Origin}`,colSpan:2,fontSize:40, alignment:'center'},{},{text:`${this.LabelInfo.Destination}`,colSpan:2,fontSize:40, alignment:'center'},{}],
     /*05*/[{text:'N°. Parte', colSpan:2, fontSize:8, alignment:'center'}, {}, {text:'Factura', colSpan:2, fontSize:8, alignment:'center'},{}],
     /*06*/[{text:`${this.LabelInfo.PartNumber}`,colSpan:2,fontSize:40, alignment:'center'},{},{text:`${this.LabelInfo.Invoice}`,colSpan:2,fontSize:40, alignment:'center'},{}],
     /*07*/[{text:'Lote', colSpan:2, fontSize:8, alignment:'center'}, {}, {text:'Packing List', colSpan:2, fontSize:8, alignment:'center'},{}],
     /*08*/[{text:`${this.LabelInfo.Lot}`,colSpan:2,fontSize:40, alignment:'center'},{},{text:`${this.LabelInfo.PackingList}`,colSpan:2,fontSize:40, alignment:'center'},{}],
     /*09*/[{text:(this.LabelInfo.IMMEX ? `Property of ${name}, IMMEX Material`:`Property of ${name}`), colSpan:4, rowSpan:2,bold:true, fontSize:30, alignment:'center'},{},{},{}],
     /*10*/[{},{},{},{}],
     /*11*/[{text:'Fecha de Recepción', colSpan:4,fontSize:8 }, {}, {},{} ],
     /*12*/[{text:`${this.LabelInfo.InboundDate}`, colSpan:4,alignment:'center', fontSize:50, bold:true},{},{},{} ],
     /*13*/[{image:`qrcode`, rowSpan:2,alignment:'center'},{text:'Peso Neto', fontSize:8, alignment:'center', colSpan:2},{},{text:'N°.Palet', fontSize:8, alignment:'center'}],
     /*14*/[{},{text:`${this.LabelInfo.NetWeight} ${this.LabelInfo.WeightUnit}`, colSpan:2, fontSize:75, alignment:'center'},{},{text:`${this.LabelInfo.PalletNumber}`, fontSize:50, alignment:'center',margin: [0,40,0,0]} ]
        ]
      }
    }
    this.DocDefinitionLetter.content.push(auxiliarLetter);
  
    this.QRLabel(name);
  }

  setBodyLetterLabelType2(name:String){
    let auxiliarLetter:any;
    
      auxiliarLetter={
        table: {
          headerRows: 1,
          widths: [ 180, 180, 180, 180 ],
          heights:[8,35,8,35,8,35,8,35,8,30,8, 30,8, 10],
                /*[1, 2,3, 4,5, 6,7, 8,9,10,11,12,13,14]*/
          body: [
       /*01*/[{text:'Contenedor / Caja Seca', fontSize: 8, colSpan:4, bold:true, alignment:'center'},{},{},{}],
       /*02*/[{text:`${this.LabelInfo.Container}`, colSpan:4, alignment:'center',bold:true,fontSize:60,characterSpacing:-5},{},{},{}],
       /*03*/[{text:'Número de Parte', colSpan:2, fontSize:8, alignment:'center'}, {}, {text:'Descripción', colSpan:2, fontSize:8, alignment:'center'},{}],
       /*04*/[{text:`${this.LabelInfo.PartNumber}`,colSpan:2,fontSize:this.LabelInfo.PartNumber.length === 1 ? 40 : (this.LabelInfo.PartNumber.length === 2 ? 20 : 10), alignment:'center'},{},{text:`${this.LabelInfo.Description}`,colSpan:2,fontSize:this.LabelInfo.Description.length === 1 ? 40 : (this.LabelInfo.Description.length === 2 ? 20 : 10), alignment:'center'},{}],
       /*05*/[{text:'Fecha Elaboración', colSpan:2, fontSize:8, alignment:'center'}, {}, {text:'Fecha Expiración', colSpan:2, fontSize:8, alignment:'center'},{}],
       /*06*/[{text:`${this.LabelInfo.ManufactureDate}`,colSpan:2,fontSize:20, alignment:'center'},{},{text:`${this.LabelInfo.ExpirationDate}`,colSpan:2,fontSize:20, alignment:'center'},{}],
       /*07*/[{text:'Lote', colSpan:2, fontSize:8, alignment:'center'}, {}, {text:'Orden de Compra', colSpan:2, fontSize:8, alignment:'center'},{}],
       /*08*/[{text:`${this.LabelInfo.Lot}`,colSpan:2,fontSize:20, alignment:'center'},{},{text:`${this.LabelInfo.PurchaseOrder}`,colSpan:2,fontSize:20, alignment:'center'},{}],
       /*09*/[{text:(this.LabelInfo.IMMEX ? `Property of ${name}, IMMEX Material`:`Property of ${name}`), colSpan:4, rowSpan:2,bold:true, fontSize:30, alignment:'center'},{},{},{}],
       /*10*/[{},{},{},{}],
       /*11*/[{text:'Fecha de Recepción', colSpan:4,fontSize:8 }, {}, {},{} ],
       /*12*/[{text:`${this.LabelInfo.InboundDate}`, colSpan:4,alignment:'center', fontSize:50, bold:true},{},{},{} ],
       /*13*/[{image:`qrcode`, rowSpan:2,alignment:'center', colSpan:3},{},{},{text:'N°.Palet', fontSize:8, alignment:'center'}],
       /*14*/[{},{},{},{text:`${this.LabelInfo.PalletNumber}`, fontSize:50, alignment:'center',margin: [0,40,0,0]} ]
          ]
        }
      }
      this.DocDefinitionLetter.content.push(auxiliarLetter);
    
    this.QRLabel(name);
  }

  setBodyLetterLabelType3(name:String){
    let auxiliarLetter:any;
      auxiliarLetter={
        table: {
          headerRows: 1,
          widths: [ 180, 180, 180, 180 ],
          heights:[8,35,8,35,8,35,8,35,8,30,8, 30,8, 10],
                /*[1, 2,3, 4,5, 6,7, 8,9,10,11,12,13,14]*/
          body: [
       /*01*/[{text:'Contenedor / Caja Seca', fontSize: 8, colSpan:4, bold:true, alignment:'center'},{},{},{}],
       /*02*/[{text:`${this.LabelInfo.Container}`, colSpan:4, alignment:'center',bold:true,fontSize:60,characterSpacing:-5},{},{},{}],
       /*03*/[{text:'Número de Parte', colSpan:2, fontSize:8, alignment:'center'}, {}, {text:'Descripción', colSpan:2, fontSize:8, alignment:'center'},{}],
       /*04*/[{text:`${this.LabelInfo.PartNumber}`,colSpan:2,fontSize:this.LabelInfo.PartNumber.length === 1 ? 40 : (this.LabelInfo.PartNumber.length === 2 ? 20 : 10), alignment:'center'},{},{text:`${this.LabelInfo.Description}`,colSpan:2,fontSize:this.LabelInfo.Description.length === 1 ? 40 : (this.LabelInfo.Description.length === 2 ? 20 : 10), alignment:'center'},{}],
       /*05*/[{text:'Lote', colSpan:4, fontSize:8, alignment:'center'}, {}, {},{}],
       /*06*/[{text:`${this.LabelInfo.Lot}`,colSpan:4,fontSize:40, alignment:'center'},{},{},{}],
       /*07*/[{text:'Peso Bruto', colSpan:2, fontSize:8, alignment:'center'}, {}, {text:'Tara', colSpan:2, fontSize:8, alignment:'center'},{}],
       /*08*/[{text:`${this.LabelInfo.NetWeight.valueOf() + this.LabelInfo.Tare.valueOf()} ${this.LabelInfo.WeightUnit}`,colSpan:2,fontSize:40, alignment:'center'},{},{text:`${this.LabelInfo.Tare} ${this.LabelInfo.WeightUnit}`,colSpan:2,fontSize:40, alignment:'center'},{}],
       /*09*/[{text:(this.LabelInfo.IMMEX ? `Property of ${name}, IMMEX Material`:`Property of ${name}`), colSpan:4, rowSpan:2,bold:true, fontSize:30, alignment:'center'},{},{},{}],
       /*10*/[{},{},{},{}],
       /*11*/[{text:'Fecha de Recepción', colSpan:4,fontSize:8 }, {}, {},{} ],
       /*12*/[{text:`${this.LabelInfo.InboundDate}`, colSpan:4,alignment:'center', fontSize:50, bold:true},{},{},{} ],
       /*13*/[{image:`qrcode`, rowSpan:2,alignment:'center'},{text:'Peso Neto', fontSize:8, alignment:'center', colSpan:2},{},{text:'N°.Palet', fontSize:8, alignment:'center'}],
       /*14*/[{},{text:`${this.LabelInfo.NetWeight} ${this.LabelInfo.WeightUnit}`, colSpan:2, fontSize:75, alignment:'center'},{},{text:`${this.LabelInfo.PalletNumber}`, fontSize:50, alignment:'center',margin: [0,40,0,0]}]
          ]
        }
      }
      this.DocDefinitionLetter.content.push(auxiliarLetter);
    
    this.QRLabel(name);
  }

  setBodyLetterLabelType4(name:String){
    let auxiliarLetter:any;

      auxiliarLetter={
        table: {
          headerRows: 1,
          widths: [ 180, 180, 180, 180 ],
          heights:[8,35,8,35,8,35,8,35,8,30,8, 30,8, 10],
                /*[1, 2,3, 4,5, 6,7, 8,9,10,11,12,13,14]*/
          body: [
       /*01*/[{text:'Contenedor / Caja Seca', fontSize: 8, colSpan:4, bold:true, alignment:'center'},{},{},{}],
       /*02*/[{text:`${this.LabelInfo.Container}`, colSpan:4, alignment:'center',bold:true,fontSize:60,characterSpacing:-5},{},{},{}],
       /*03*/[{text:'Número de Parte', colSpan:2, fontSize:8, alignment:'center'}, {}, {text:'Descripción', colSpan:2, fontSize:8, alignment:'center'},{}],
       /*04*/[{text:`${this.LabelInfo.PartNumber}`,colSpan:2,fontSize:this.LabelInfo.PartNumber.length === 1 ? 40 : (this.LabelInfo.PartNumber.length === 2 ? 20 : 10), alignment:'center'},{},{text:`${this.LabelInfo.Description}`,colSpan:2,fontSize:this.LabelInfo.Description.length === 1 ? 40 : (this.LabelInfo.Description.length === 2 ? 20 : 10), alignment:'center'},{}],
       /*05*/[{text:'Factura', colSpan:4, fontSize:8, alignment:'center'}, {}, {},{}],
       /*06*/[{text:`${this.LabelInfo.Invoice}`,colSpan:4,fontSize:40, alignment:'center'},{},{},{}],
       /*07*/[{text:(this.LabelInfo.IMMEX ? `Property of ${name}, IMMEX Material`:`Property of ${name}`), colSpan:4, rowSpan:4,bold:true, fontSize:30, alignment:'center'},{},{},{}],
       /*08*/[{},{},{},{}],
       /*09*/[{},{},{},{}],
       /*10*/[{},{},{},{}],
       /*11*/[{text:'Fecha de Recepción', colSpan:4,fontSize:8 }, {}, {},{} ],
       /*12*/[{text:`${this.LabelInfo.InboundDate}`, colSpan:4,alignment:'center', fontSize:50, bold:true},{},{},{} ],
       /*13*/[{image:`qrcode`, rowSpan:2,alignment:'center', colSpan:3},{},{},{text:'N°.Palet', fontSize:8, alignment:'center'}],
       /*14*/[{},{},{},{text:`${this.LabelInfo.PalletNumber}`, fontSize:50, alignment:'center',margin: [0,40,0,0]} ]
          ]
        }
      }
      this.DocDefinitionLetter.content.push(auxiliarLetter);
    
    this.QRLabel(name);
  }

  setBodyLetterLabelType5(name:String){
    let auxiliarLetter:any;

      auxiliarLetter={
        table: {
          headerRows: 1,
          widths: [ 180, 180, 180, 180 ],
          heights:[8,35,8,35,8,35,8,35,8,30,8, 30,8, 10],
                /*[1, 2,3, 4,5, 6,7, 8,9,10,11,12,13,14]*/
          body: [
       /*01*/[{text:'Contenedor / Caja Seca', fontSize: 8, colSpan:4, bold:true, alignment:'center'},{},{},{}],
       /*02*/[{text:`${this.LabelInfo.Container}`, colSpan:4, alignment:'center',bold:true,fontSize:60,characterSpacing:-5},{},{},{}],
       /*03*/[{text:'Número de Parte', colSpan:2, fontSize:8, alignment:'center'}, {}, {text:'Descripción', colSpan:2, fontSize:8, alignment:'center'},{}],
       /*04*/[{text:`${this.LabelInfo.PartNumber}`,colSpan:2,fontSize:this.LabelInfo.PartNumber.length === 1 ? 40 : (this.LabelInfo.PartNumber.length === 2 ? 20 : 10), alignment:'center'},{},{text:`${this.LabelInfo.Description}`,colSpan:2,fontSize:this.LabelInfo.Description.length === 1 ? 40 : (this.LabelInfo.Description.length === 2 ? 20 : 10), alignment:'center'},{}],
       /*05*/[{text:'Lote', colSpan:4, fontSize:8, alignment:'center'}, {}, {},{}],
       /*06*/[{text:`${this.LabelInfo.Lot}`,colSpan:4,fontSize:40, alignment:'center'},{},{},{}],
       /*07*/[{text:(this.LabelInfo.IMMEX ? `Property of ${name}, IMMEX Material`:`Property of ${name}`), colSpan:4, rowSpan:4,bold:true, fontSize:30, alignment:'center'},{},{},{}],
       /*08*/[{},{},{},{}],
       /*09*/[{},{},{},{}],
       /*10*/[{},{},{},{}],
       /*11*/[{text:'Fecha de Recepción', colSpan:4,fontSize:8 }, {}, {},{} ],
       /*12*/[{text:`${this.LabelInfo.InboundDate}`, colSpan:4,alignment:'center', fontSize:50, bold:true},{},{},{} ],
       /*13*/[{image:`qrcode`, rowSpan:2,alignment:'center', colSpan:3},{},{},{text:'N°.Palet', fontSize:8, alignment:'center'}],
       /*14*/[{},{},{},{text:`${this.LabelInfo.PalletNumber}`, fontSize:50, alignment:'center',margin: [0,40,0,0]} ]
          ]
        }
      }
      this.DocDefinitionLetter.content.push(auxiliarLetter);
    
    this.QRLabel(name);
  }

  setBodyLetterLabelType6(name:String){
    /*[{text:(this.LabelInfoArray[i].IMMEX ? `Property of ${name}, IMMEX Material`:`Property of ${name}`), colSpan:4, rowSpan:4,bold:true, fontSize:30, alignment:'center'},{},{},{}]*/
    let auxiliarLetter:any;
    
      auxiliarLetter={
        table: {
          headerRows: 1,
          widths: [ 180, 180, 180, 180 ],
          heights:[8,35,8,30,8,30,8,30,8,30,8, 30, 8,25, 8,10],
                /*[1, 2,3, 4,5, 6,7, 8,9,10,11,12,13,14,15,16]*/
          body: [
       /*01*/[{text:'Contenedor / Caja Seca', fontSize: 8, colSpan:4, bold:true, alignment:'center'},{},{},{}],
       /*02*/[{text:`${this.LabelInfo.Container}`, colSpan:4, alignment:'center',bold:true,fontSize:60,characterSpacing:-5},{},{},{}],
       /*03*/[{text:'Serial(es)', fontSize: 8, colSpan:4, bold:true, alignment:'center'},{},{},{}],
       /*04*/[{text:`${this.LabelInfo.SerialNumber}`, colSpan:4, alignment:'center',bold:true,fontSize:15,characterSpacing:-1},{},{},{}],
       /*05*/[{text:'Número de Parte', colSpan:2, fontSize:8, alignment:'center'}, {}, {text:'Equivalente', colSpan:2, fontSize:8, alignment:'center'},{}],
       /*06*/[{text:`${this.LabelInfo.PartNumber}`,colSpan:2,fontSize:20, alignment:'center'},{},{text:`${this.LabelInfo.Equivalent}`,colSpan:2,fontSize:20, alignment:'center'},{}],
       /*07*/[{text:'Descripción', colSpan:4, fontSize:8, alignment:'center'}, {}, {},{}],
       /*08*/[{text:`${this.LabelInfo.Description}`,colSpan:4,fontSize:20, alignment:'center'},{},{},{}],
       /*09*/[{text:'Lote', colSpan:2, fontSize:8, alignment:'center'}, {}, {text:'Load', colSpan:2, fontSize:8, alignment:'center'},{}],
       /*10*/[{text:`${this.LabelInfo.Lot}`,colSpan:2,fontSize:20, alignment:'center'},{},{text:`${this.LabelInfo.Load}`,colSpan:2,fontSize:20, alignment:'center'},{}],
       /*11*/[{text:'Peso', colSpan:2, fontSize:8, alignment:'center'}, {}, {text:'Ancho de Ranura', colSpan:2, fontSize:8, alignment:'center'},{}],
       /*12*/[{text:`${this.LabelInfo.NetWeight} ${this.LabelInfo.WeightUnit}`,colSpan:2,fontSize:20, alignment:'center'},{},{text:`${this.LabelInfo.SlitWidth} ${this.LabelInfo.SlitWidthUnit}`,colSpan:2,fontSize:20, alignment:'center'},{}],
       /*13*/[{text:'Fecha de Recepción', colSpan:4,fontSize:8,alignment:'center'}, {}, {},{} ],
       /*14*/[{text:`${this.LabelInfo.InboundDate}`, colSpan:4,alignment:'center', fontSize:30, bold:true},{},{},{} ],
       /*15*/[{image:`qrcode`, rowSpan:2,alignment:'center'},{text:'N°.Palet', fontSize:8, alignment:'center', colSpan:3},{},{}],
       /*16*/[{},{text:`${this.LabelInfo.PalletNumber}`, fontSize:70, alignment:'center',margin: [0,30,0,0], colSpan:3},{},{}]
          ]
        }
      }
      this.DocDefinitionLetter.content.push(auxiliarLetter);
    
    this.QRLabel(name);
  }

  setBodyLetterLabelType7(name:String){
    let auxiliarLetter:any;
    auxiliarLetter={
      table: {
        headerRows: 1,
        widths: [ 180, 180, 180, 180 ],
        heights:[8,35,8,35,8,35,35,8,15,30,8, 30,8, 10],
              /*[1, 2,3, 4,5, 6,7, 8,9,10,11,12,13,14]*/
        body: [
     /*01*/[{text:'Contenedor / Caja Seca', fontSize: 8, colSpan:4, bold:true, alignment:'center'},{},{},{}],
     /*02*/[{text:`${this.LabelInfo.Container}`, colSpan:4, alignment:'center',bold:true,fontSize:60,characterSpacing:-5},{},{},{}],
     /*03*/[{text:'Número de Parte', colSpan:2, fontSize:8, alignment:'center'}, {}, {text:'Factura', colSpan:2, fontSize:8, alignment:'center'},{}],
     /*04*/[{text:`${this.LabelInfo.PartNumber}`,colSpan:2,fontSize:this.LabelInfo.PartNumber.length === 1 ? 40 : (this.LabelInfo.PartNumber.length === 2 ? 20 : 10), alignment:'center'},{},{text:`${this.LabelInfo.Invoice}`,colSpan:2,fontSize:this.LabelInfo.Invoice.length === 1 ? 40 : (this.LabelInfo.Invoice.length === 2 ? 20 : 10), alignment:'center'},{}],
     /*05*/[{text:'Descripción', colSpan:4, fontSize:8, alignment:'center'}, {}, {},{}],
     /*06*/[{text:`${this.LabelInfo.Description}`,colSpan:4,fontSize:20, alignment:'center'},{},{},{}],
     /*07*/[{text:`${this.LabelInfo.Total} pzs`, colSpan:4, bold:true, fontSize:30,alignment:'center'},{},{},{}],
     /*08*/[{text:(this.LabelInfo.IMMEX ? `Property of ${name}, IMMEX Material`:`Property of ${name}`), colSpan:4, rowSpan:3,bold:true, fontSize:30, alignment:'center'},{},{},{}],
     /*09*/[{},{},{},{}],
     /*10*/[{},{},{},{}],
     /*11*/[{text:'Fecha de Recepción', colSpan:4,fontSize:8 }, {}, {},{} ],
     /*12*/[{text:`${this.LabelInfo.InboundDate}`, colSpan:4,alignment:'center', fontSize:50, bold:true},{},{},{} ],
     /*13*/[{image:`qrcode`, rowSpan:2,alignment:'center', colSpan:3},{},{},{text:'N°.Palet', fontSize:8, alignment:'center'}],
     /*14*/[{},{},{},{text:`${this.LabelInfo.PalletNumber}`, fontSize:50, alignment:'center',margin: [0,40,0,0]} ]
        ]
      }
    }
    this.DocDefinitionLetter.content.push(auxiliarLetter);
    this.QRLabel(name);
  }
  /*Single Labels Section*/

  /*Picking List Section*/
  setBodyLetterMasterPickingList(){
    console.log(this.PickingList);
    this.DocDefinitionLetter.footer = (currentPage:number, pageCount:number) => {
      return {
        columns:[
          {text:`${currentPage} de ${pageCount}`,alignment:"right"}
        ],
        margin:[20,0,20,0]
      }
    }
    let  auxiliarLetter:any;
    auxiliarLetter={
      table:{
        headerRows:2,
        widths: [ 40, 40, 40, 25, 25, 25, 25, 25, 25, 25, 25, 30, 25, 20, 20, 20, 20, 25, 25, 40 ],
        body:[
          [{text:`${this.ConversionsService.TransformDate(this.PickingList[0],2)} ${this.PickingList[0].RequirementName}`,alignment:"center",bold:true,fontSize:10,colSpan:20},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{},{}],
          [{text:"Contenedor",alignment:"center",bold:true,fontSize:7},{text:"N° Parte",alignment:"center",bold:true,fontSize:7},{text:"Equivalente",alignment:"center",bold:true,fontSize:7},{text:"EAN",alignment:"center",bold:true,fontSize:7},{text:"Descripción",alignment:"center",bold:true,fontSize:7},{text:"N. Pallet",alignment:"center",bold:true,fontSize:7},{text:"Lote",alignment:"center",bold:true,fontSize:7},{text:"Factura",alignment:"center",bold:true,fontSize:7},{text:"Load",alignment:"center",bold:true,fontSize:7},{text:"Serial",alignment:"center",bold:true,fontSize:7},{text:"JOB",alignment:"center",bold:true,fontSize:7},{text:"Peso",alignment:"center",bold:true,fontSize:7},{text:"F. Recibo",alignment:"center",bold:true,fontSize:7},{text:"SNP",alignment:"center",bold:true,fontSize:7},{text:"Cajas",alignment:"center",bold:true,fontSize:7},{text:"Piezas",alignment:"center",bold:true,fontSize:7},{text:"Total",alignment:"center",bold:true,fontSize:7},{text:"UOM",alignment:"center",bold:true,fontSize:7},{text:"Expiración",alignment:"center",bold:true,fontSize:7},{text:"Ubicación",alignment:"center",bold:true,fontSize:7}]
        ]
      }
    }
    for(let Item of this.PickingList){
      auxiliarLetter.table.body.push([{text:`${Item.Container}`,alignment:"center",fontSize:8},{text:`${Item.PartNumber}`,alignment:"center",fontSize:8},{text:`${Item.Equivalent}`,alignment:"center",fontSize:8},{text:`${Item.EAN}`,alignment:"center",fontSize:10},{text:`${Item.Description}`,alignment:"center",fontSize:2},{text:`${Item.UserPalletNumber}`,alignment:"center",fontSize:10},{text:`${Item.Lot}`,alignment:"center",fontSize:10},{text:`${Item.Invoice}`,alignment:"center",fontSize:10},{text:`${Item.Load}`,alignment:"center",fontSize:10},{text:`${Item.SerialNumber}`,alignment:"center",fontSize:10},{text:`${Item.JOB}`,alignment:"center",fontSize:10},{text:`${Item.Weight} ${Item.WeightUnit}`,alignment:"center",fontSize:10},{text:``,alignment:"center",fontSize:10},{text:`${Item.SNP}`,alignment:"center",fontSize:10},{text:`${this.ConversionsService.GetBoxes(Item)}`,alignment:"center",fontSize:10},{text:`${this.ConversionsService.GetParts(Item)}`,alignment:"center",fontSize:10},{text:`${Item.RequiredQuantity}`,alignment:"center",fontSize:10},{text:`${Item.UnitOfMeasurement}`,alignment:"center",fontSize:8},{text:`${Item.ExpirationDate}`,alignment:"center",fontSize:10},{text:`${Item.Location}`,alignment:"center",fontSize:10}])
    }
    
    console.log("Table Body: ",auxiliarLetter.table.body);

    this.DocDefinitionLetter.content.push(auxiliarLetter);

    pdfMake.createPdf(this.DocDefinitionLetter).download(`${this.ConversionsService.TransformDate(this.PickingList[0],2)}-${this.PickingList[0].RequirementName}`);
    pdfMake.createPdf(this.DocDefinitionLetter).print();
  }

  setBodyLetterRABBITPickingList(){
    console.log(this.PickingList);
    this.DocDefinitionLetter.footer = (currentPage:number, pageCount:number) => {
      return {
        columns:[
          {text:`${currentPage} de ${pageCount}`,alignment:"right"}
        ],
        margin:[20,0,20,0]
      }
    }
    let  auxiliarLetter:any;
    auxiliarLetter={
      table:{
        headerRows:2,
        widths: [ 80, 360, 30, 30, 30, 30, 60, 60 ],
        body:[
          [{text:`${this.ConversionsService.TransformDate(this.PickingList[0],3)} ${this.PickingList[0].RequirementName}`,alignment:"center",bold:true,fontSize:10,colSpan:8},{},{},{},{},{},{},{}],
          [{text:"EAN",alignment:"center",bold:true,fontSize:10},{text:"Descripción",alignment:"center",bold:true,fontSize:10},{text:"SNP",alignment:"center",bold:true,fontSize:10},{text:"Cajas",alignment:"center",bold:true,fontSize:10},{text:"Piezas",alignment:"center",bold:true,fontSize:10},{text:"Total",alignment:"center",bold:true,fontSize:10},{text:"Ubicación",alignment:"center",bold:true,fontSize:10},{text:"Expiración",alignment:"center",bold:true,fontSize:10}]
        ]
      }
    }
    for(let Item of this.PickingList){
      auxiliarLetter.table.body.push([{text:`${Item.EAN}`,alignment:"center",fontSize:10,bold:(Item.Location === 'No Stock' ? true : false)},{text:`${Item.Description}`,alignment:"center",fontSize:10,bold:(Item.Location === 'No Stock' ? true : false)},{text:`${Item.SNP}`,alignment:"center",bold:(Item.Location === 'No Stock' ? true : false)},{text:`${this.ConversionsService.GetBoxes(Item)}`,alignment:"center",bold:(Item.Location === 'No Stock' ? true : false)},{text:`${this.ConversionsService.GetParts(Item)}`,alignment:"center",bold:(Item.Location === 'No Stock' ? true : false)},{text:`${Item.RequiredQuantity}`,alignment:"center",bold:(Item.Location === 'No Stock' ? true : false)},{text:`${Item.Location}`,alignment:"center",fontSize:10,bold:(Item.Location === 'No Stock' ? true : false)},{text:`${this.ConversionsService.TransformDate(Item,1)}`,alignment:"center",fontSize:10,bold:(Item.Location === 'No Stock' ? true : false)}])
    }

    this.DocDefinitionLetter.content.push(auxiliarLetter);

    pdfMake.createPdf(this.DocDefinitionLetter).download(`${this.ConversionsService.TransformDate(this.PickingList[0],3)}-${this.PickingList[0].RequirementName}`);
    pdfMake.createPdf(this.DocDefinitionLetter).print();
  }  

  setBodyLetterPickingListType2(){
    console.log(this.PickingList);
    this.DocDefinitionLetter.footer = (currentPage:number, pageCount:number) => {
      return {
        columns:[
          {text:`${currentPage} de ${pageCount}`,alignment:"right"}
        ],
        margin:[20,0,20,0]
      }
    }
    let  auxiliarLetter:any;
    auxiliarLetter={
      table:{
        headerRows:2,
        widths: [200, 85, 65, 35, 55, 95, 45, 95],
               /*001, 02, 03, 04, 05, 06, 07, 08*/
        body:[
          [{text:`${this.ConversionsService.TransformDate(this.PickingList[0],2)} ${this.PickingList[0].RequirementName}`,alignment:"center",bold:true,fontSize:10,colSpan:8},{},{},{},{},{},{},{}],
          [{text:"Descripción",alignment:"center",bold:true,fontSize:8},{text:"N° Parte",alignment:"center",bold:true,fontSize:8},{text:"N. Pallet",alignment:"center",bold:true,fontSize:8},{text:"SNP",alignment:"center",bold:true,fontSize:8},{text:"Piezas",alignment:"center",bold:true,fontSize:8},{text:"Total",alignment:"center",bold:true,fontSize:8},{text:"UOM",alignment:"center",bold:true,fontSize:8},{text:"Ubicación",alignment:"center",bold:true,fontSize:8}]
        ]
      }
    }
    for(let Item of this.PickingList){
      auxiliarLetter.table.body.push([{text:`${Item.Description}`,alignment:"center",fontSize:10},{text:`${Item.PartNumber}`,alignment:"center",fontSize:10},{text:`${Item.UserPalletNumber}`,alignment:"center",fontSize:10},{text:`${Item.SNP}`,alignment:"center",fontSize:10},{text:`${this.ConversionsService.GetParts(Item)}`,alignment:"center",fontSize:10},{text:`${Item.RequiredQuantity}`,alignment:"center",fontSize:10},{text:`${Item.UnitOfMeasurement}`,alignment:"center",fontSize:10},{text:`${Item.Location}`,alignment:"center",fontSize:10}])
    }
    
    console.log("Table Body: ",auxiliarLetter.table.body);

    this.DocDefinitionLetter.content.push(auxiliarLetter);

    pdfMake.createPdf(this.DocDefinitionLetter).download(`${this.ConversionsService.TransformDate(this.PickingList[0],2)}-${this.PickingList[0].RequirementName}`);
    pdfMake.createPdf(this.DocDefinitionLetter).print();
  }

  setBodyLetterPickingListType3(){
    console.log(this.PickingList);
    this.DocDefinitionLetter.footer = (currentPage:number, pageCount:number) => {
      return {
        columns:[
          {text:`${currentPage} de ${pageCount}`,alignment:"right"}
        ],
        margin:[20,0,20,0]
      }
    }
    let  auxiliarLetter:any;
    auxiliarLetter={
      table:{
        headerRows:2,
        widths: [50, 65, 65, 45, 55, 95, 35, 65, 45, 20, 35, 65],
               /*01, 02, 03, 04, 05, 06, 07, 08, 09, 10, 11, 12*/
        body:[
          [{text:`${this.ConversionsService.TransformDate(this.PickingList[0],2)} ${this.PickingList[0].RequirementName}`,alignment:"center",bold:true,fontSize:10,colSpan:12},{},{},{},{},{},{},{},{},{},{},{}],
          [{text:"Contenedor",alignment:"center",bold:true,fontSize:8},{text:"N° Parte",alignment:"center",bold:true,fontSize:8},{text:"Equivalente",alignment:"center",bold:true,fontSize:8},{text:"N. Pallet",alignment:"center",bold:true,fontSize:8},{text:"Lote",alignment:"center",bold:true,fontSize:8},{text:"Load",alignment:"center",bold:true,fontSize:8},{text:"Peso",alignment:"center",bold:true,fontSize:8},{text:"Serial",alignment:"center",bold:true,fontSize:8},{text:"SNP",alignment:"center",bold:true,fontSize:8},{text:"Total",alignment:"center",bold:true,fontSize:8},{text:"UOM",alignment:"center",bold:true,fontSize:8},{text:"Ubicación",alignment:"center",bold:true,fontSize:8}]
        ]
      }
    }
    for(let Item of this.PickingList){
      auxiliarLetter.table.body.push([{text:`${Item.Container === "N/A" || Item.Container === "" ? "N/A" : Item.Container}`,alignment:"center",fontSize:7},{text:`${Item.PartNumber}`,alignment:"center",fontSize:7},{text:`${Item.Equivalent}`,alignment:"center",fontSize:7},{text:`${Item.UserPalletNumber}`,alignment:"center",fontSize:8},{text:`${Item.Lot}`,alignment:"center",fontSize:8},{text:`${Item.Load}`,alignment:"center",fontSize:8},{text:`${Item.Weight === 0 ? "N/A" : (String(Item.Weight)+ " "+Item.WeightUnit)}`,alignment:"center",fontSize:8},{text:`${Item.SerialNumber}`,alignment:"center",fontSize:8},{text:`${Item.SNP}`,alignment:"center",fontSize:10},{text:`${Item.RequiredQuantity}`,alignment:"center",fontSize:10},{text:`${Item.UnitOfMeasurement}`,alignment:"center",fontSize:8},{text:`${Item.Location}`,alignment:"center",fontSize:7}])
    }
    
    console.log("Table Body: ",auxiliarLetter.table.body);

    this.DocDefinitionLetter.content.push(auxiliarLetter);

    pdfMake.createPdf(this.DocDefinitionLetter).download(`${this.ConversionsService.TransformDate(this.PickingList[0],2)}-${this.PickingList[0].RequirementName}`);
    pdfMake.createPdf(this.DocDefinitionLetter).print();
  }

  setBodyLetterPickingListType5(){
    console.log(this.PickingList);
    this.DocDefinitionLetter.footer = (currentPage:number, pageCount:number) => {
      return {
        columns:[
          {text:`${currentPage} de ${pageCount}`,alignment:"right"}
        ],
        margin:[20,0,20,0]
      }
    }
    let  auxiliarLetter:any;
    auxiliarLetter={
      table:{
        headerRows:2,
        widths: [ 85, 85, 85, 85, 85, 85, 85, 85],
        body:[
          [{text:`${this.ConversionsService.TransformDate(this.PickingList[0],2)} ${this.PickingList[0].RequirementName}`,alignment:"center",bold:true,fontSize:10,colSpan:8},{},{},{},{},{},{},{}],
          [{text:"Contenedor",alignment:"center",bold:true,fontSize:10},{text:"N° Parte",alignment:"center",bold:true,fontSize:10},{text:"N. Pallet",alignment:"center",bold:true,fontSize:10},{text:"Factura",alignment:"center",bold:true,fontSize:10},{text:"SNP",alignment:"center",bold:true,fontSize:10},{text:"Total",alignment:"center",bold:true,fontSize:10},{text:"UOM",alignment:"center",bold:true,fontSize:10},{text:"Ubicación",alignment:"center",bold:true,fontSize:10}]
        ]
      }
    }
    for(let Item of this.PickingList){
      auxiliarLetter.table.body.push([{text:`${Item.Container === "N/A" || Item.Container === "" ? "N/A" : Item.Container}`,alignment:"center",fontSize:10},{text:`${Item.PartNumber}`,alignment:"center",fontSize:8},{text:`${Item.UserPalletNumber}`,alignment:"center",fontSize:10},{text:`${Item.Invoice === "N/A" || Item.Invoice === "" ? "N/A" : Item.Invoice}`,alignment:"center",fontSize:10},{text:`${Item.SNP}`,alignment:"center",fontSize:10},{text:`${Item.RequiredQuantity}`,alignment:"center",fontSize:10},{text:`${Item.UnitOfMeasurement}`,alignment:"center",fontSize:10},{text:`${Item.Location}`,alignment:"center",fontSize:10}])
    }
    
    console.log("Table Body: ",auxiliarLetter.table.body);

    this.DocDefinitionLetter.content.push(auxiliarLetter);

    pdfMake.createPdf(this.DocDefinitionLetter).download(`${this.ConversionsService.TransformDate(this.PickingList[0],2)}-${this.PickingList[0].RequirementName}`);
    pdfMake.createPdf(this.DocDefinitionLetter).print();
  }

  setBodyLetterPickingListType6(){
    console.log(this.PickingList);
    this.DocDefinitionLetter.footer = (currentPage:number, pageCount:number) => {
      return {
        columns:[
          {text:`${currentPage} de ${pageCount}`,alignment:"right"}
        ],
        margin:[20,0,20,0]
      }
    }
    let  auxiliarLetter:any;
    auxiliarLetter={
      table:{
        headerRows:2,
        widths: [50, 65, 65, 35, 55, 95, 35, 45, 45, 20, 20, 25, 65],
               /*01, 02, 03, 04, 05, 06, 07, 08, 09, 10, 11, 12 ,13*/
        body:[
          [{text:`${this.ConversionsService.TransformDate(this.PickingList[0],2)} ${this.PickingList[0].RequirementName}`,alignment:"center",bold:true,fontSize:10,colSpan:13},{},{},{},{},{},{},{},{},{},{},{},{}],
          [{text:"Contenedor",alignment:"center",bold:true,fontSize:8},{text:"Descripción",alignment:"center",bold:true,fontSize:8},{text:"N° Parte",alignment:"center",bold:true,fontSize:8},{text:"N. Pallet",alignment:"center",bold:true,fontSize:8},{text:"Factura",alignment:"center",bold:true,fontSize:8},{text:"Lote",alignment:"center",bold:true,fontSize:8},{text:"Peso",alignment:"center",bold:true,fontSize:8},{text:"F. Recibo",alignment:"center",bold:true,fontSize:8},{text:"Expiraión",alignment:"center",bold:true,fontSize:8},{text:"SNP",alignment:"center",bold:true,fontSize:8},{text:"Total",alignment:"center",bold:true,fontSize:8},{text:"UOM",alignment:"center",bold:true,fontSize:8},{text:"Ubicación",alignment:"center",bold:true,fontSize:8}]
        ]
      }
    }
    for(let Item of this.PickingList){
      auxiliarLetter.table.body.push([{text:`${Item.Container === "N/A" || Item.Container === "" ? "N/A" : Item.Container}`,alignment:"center",fontSize:7},{text:`${Item.Description}`,alignment:"center",fontSize:7},{text:`${Item.PartNumber}`,alignment:"center",fontSize:7},{text:`${Item.UserPalletNumber}`,alignment:"center",fontSize:8},{text:`${Item.Invoice === "N/A" || Item.Invoice === "" ? "N/A" : Item.Invoice}`,alignment:"center",fontSize:7},{text:`${Item.Lot}`,alignment:"center",fontSize:8},{text:`${Item.Weight === 0 ? "N/A" : (String(Item.Weight)+ " "+Item.WeightUnit)}`,alignment:"center",fontSize:8},{text:``,alignment:"center",fontSize:8},{text:`${Item.ExpirationDate === null ? "N/A" : this.ConversionsService.TransformDate(Item,1)}`,alignment:"center",fontSize:8},{text:`${Item.SNP}`,alignment:"center",fontSize:10},{text:`${Item.RequiredQuantity}`,alignment:"center",fontSize:10},{text:`${Item.UnitOfMeasurement}`,alignment:"center",fontSize:8},{text:`${Item.Location}`,alignment:"center",fontSize:7}])
    }
    
    console.log("Table Body: ",auxiliarLetter.table.body);

    this.DocDefinitionLetter.content.push(auxiliarLetter);

    pdfMake.createPdf(this.DocDefinitionLetter).download(`${this.ConversionsService.TransformDate(this.PickingList[0],2)}-${this.PickingList[0].RequirementName}`);
    pdfMake.createPdf(this.DocDefinitionLetter).print();
  }  

  setBodyLetterPickingList(){
    console.log(this.PickingList);
    this.DocDefinitionLetter.footer = (currentPage:number, pageCount:number) => {
      return {
        columns:[
          {text:`${currentPage} de ${pageCount}`,alignment:"right"}
        ],
        margin:[20,0,20,0]
      }
    }
    let  auxiliarLetter:any;
    auxiliarLetter={
      table:{
        headerRows:2,
        widths: [ 80, 340, 30, 30, 60, 60, 80 ],
        body:[
          [{text:`${this.ConversionsService.TransformDate(this.PickingList[0],2)} ${this.PickingList[0].RequirementName}`,alignment:"center",bold:true,fontSize:10,colSpan:7},{},{},{},{},{},{}],
          [{text:"N° Parte",alignment:"center",bold:true,fontSize:10},{text:"Descripción",alignment:"center",bold:true,fontSize:10},{text:"SNP",alignment:"center",bold:true,fontSize:10},{text:"Total",alignment:"center",bold:true,fontSize:10},{text:"UOM",alignment:"center",bold:true,fontSize:10},{text:"Ubicación",alignment:"center",bold:true,fontSize:10},{text:"Expiración",alignment:"center",bold:true,fontSize:10}]
        ]
      }
    }
    for(let Item of this.PickingList){
      auxiliarLetter.table.body.push([{text:`${Item.PartNumber}`,alignment:"center",fontSize:10},{text:`${Item.Description}`,alignment:"center",fontSize:10},{text:`${Item.SNP}`,alignment:"center"},{text:`${Item.RequiredQuantity}`,alignment:"center"},{text:`${Item.UnitOfMeasurement}`,alignment:"center"},{text:`${Item.Location}`,alignment:"center"},{text:`${this.ConversionsService.TransformDate(Item,1)}`,alignment:"center"}])
    }

    this.DocDefinitionLetter.content.push(auxiliarLetter);

    pdfMake.createPdf(this.DocDefinitionLetter).download(`${this.ConversionsService.TransformDate(this.PickingList[0],2)}-${this.PickingList[0].RequirementName}`);
    pdfMake.createPdf(this.DocDefinitionLetter).print();
  }
  /*Picking List Section*/

  setBodyLetterShipmentPlanList(){
    this.DocDefinitionLetter.footer = (currentPage:number, pageCount:number) => {
      return {
        columns:[
          {text:`${currentPage} de ${pageCount}`,alignment:"right"}
        ],
        margin:[20,0,20,0]
      }
    }
    let AuxiliarLetter:any;

    AuxiliarLetter={
      table:{
        headerRows:2,
        widths:[55,75,200,'*','*'],
        body:[
          [{text:`LISTADO DE RANES A ENTREGAR EL DÍA: ${this.FormatingDate(this.ShipmentPlanListByDay[0].ScheduledDeliveryDate)}`, colSpan:5, fontSize:22, alignment:'center', bold:true},{},{},{},{}],
          [{text:'RAN', alignment:'center', bold:true},{text:'N° PARTE', alignment:'center', bold:true},{text:'DESCRIPCIÓN', alignment:'center', bold:true},{text:'SNP', alignment:'center', bold:true},{text:'FACTURA', alignment:'center', bold:true}]
        ]
      }
    }

    for(let i=0;i<this.ShipmentPlanListByDay.length;i++){
      let auxiliar:any =[{text:`${this.ShipmentPlanListByDay[i].RAN}`, alignment:'center'},{text:`${this.ShipmentPlanListByDay[i].PartNumber}`, alignment:'center'},{text:`${this.ShipmentPlanListByDay[i].Description}`, alignment:'center'},{text:`${this.ShipmentPlanListByDay[i].SNP}`, alignment:'center'},{text:`${this.ShipmentPlanListByDay[i].Invoice}`, alignment:'center'}]
      AuxiliarLetter.table.body.push(auxiliar);
    }

    this.DocDefinitionLetter.content.push(AuxiliarLetter);

    pdfMake.createPdf(this.DocDefinitionLetter).download(`LISTADO DE RANES A ENTREGAR EL DÍA ${this.FormatingDate(this.ShipmentPlanListByDay[0].ScheduledDeliveryDate)}`);
  }

  QRLabelArray(name:String,Inventory:Boolean){
    for(let i=0;i<this.LabelInfoArray.length;i++){
      this.DocDefinitionLetter.images[`qrcode${i}`] = `https://quickchart.io/qr?text=${this.LabelInfoArray[i].PalletFolio}&ecLevel=H&margin=1&size=150`;
    }
    
    pdfMake.createPdf(this.DocDefinitionLetter).download((Inventory ? `Inventario ${name}` :`Recibo ${name} - ${this.LabelInfoArray[0].Container} - ${this.LabelInfoArray[0].InboundDate}`));

    this.clearLabel();
  }

  QRLabel(name:String){
    this.DocDefinitionLetter.images[`qrcode`] = `https://quickchart.io/qr?text=${this.LabelInfo.PalletFolio}&ecLevel=H&margin=1&size=150`;
    
    pdfMake.createPdf(this.DocDefinitionLetter).download(`Recibo ${name} - ${this.LabelInfo.InboundDate} - ${this.LabelInfo.PalletNumber}`);

    this.clearLabel();
  }

  SetLabelInfoArray(Labels:LabelPallet[]){
    this.LabelInfoArray=Labels;
    console.log(this.LabelInfoArray);
  }

  SetLabelInfo(Label:LabelPallet){
    console.log("One: ",Label);
    this.LabelInfo = Label;
  }

  SetPickingList(PickingList:Requirement[]){
    this.PickingList = PickingList;
  }

  SetShipmentPlanList(ShipmentPlanList:ShipmentPlan[]){
    this.ShipmentPlanListByDay = ShipmentPlanList;
  }

  FormatingDate(Date:Date):String{
    let Aux:String ='',AuxDate:String,AuxDay:String[], NewDateFormat:String='';
    Aux = Date.toString();
    AuxDate = Aux.split(/T/)[0];
    AuxDay = AuxDate.split(/\-/);
    NewDateFormat = AuxDay[2]+"/"+AuxDay[1]+"/"+AuxDay[0];

    return NewDateFormat;
  }

  clearLabel(){
    this.DocDefinitionLetter={
      pageSize:'',
      pageOrientation:'',
      pageMargins: [],
      content:[],
      images:{}
    }
  }
}
