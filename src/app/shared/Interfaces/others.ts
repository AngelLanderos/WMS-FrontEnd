// export interface Others {
// }

export interface BackOrder {
  RequirementFolio:String,
  RequirementName:String,
  RequirementDate:String,
  DeliveryDate:String,
  Container:String,
  UserPalletNumber:String,
  ItemCode:Number,
  ItemCategory:String,
  Location:String,
  Warehouse:String,
  Customer:String,
  Status:String,
  SKU:Number,
  EAN:String,
  Description:String,
  PartNumber:String,
  Equivalent:String,
  SNP:Number,
  Invoice:String,
  Lot:String,
  PackingList:String,
  SerialNumber:String,
  Origin:String,
  Destination:String,
  ExpirationDate:Date,
  ManufatureDate:Date,
  Weight:Number,
  WeightUnit:String,
  PurchaseOrder:String,
  BackOrderQuantity:Number,
  JOB:String,
  CDN:String,
  CustomerReference:String,
  PalletFolio:String,
  PalletNumber:Number,
  UnitOfMeasurement:String
}

export interface ExcelHeaders {
  Company:String,
  Type:String,
  ConsultDate:String,
  WHS:String
}