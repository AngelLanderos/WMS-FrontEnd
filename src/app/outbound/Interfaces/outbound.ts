export interface Outbound {
  OutboundFolio:String,
  ShipmentPlanFolio:String,
  RelatedInventory:String,
  OutboundDate:String,
  OutboundName:String,
  OutboundComment:String,
  Container:String,
  PalletFolio:String,
  Location:String,
  ItemCode:Number,
  ItemCategorty:String,
  ItemComment:String,
  SKU:Number,
  EAN:String,
  RAN:String,
  PartNumber:String,
  Equivalent:String,
  UnitOfMeasurement:String,
  Description:String,
  SNP:Number,
  PalletNumber:Number,
  UserPalletNumber:String,
  Invoice:String,
  Lot:String,
  PackingList:String,
  SerialNumber:String,
  Origin:String,
  Destination:String,
  Weight:Number,
  WeightUnit:String,
  TareWeight:Number,
  ExpirationDate:String,
  ManufatureDate:String,
  PurchaseOrder:String,
  CustomerPO:String,
  Status:String,
  BoxesQuantity:Number,
  PartsQuantity:Number,
  TotalQuantity:number,
  CustomerReference:String,
  Warehouse:String,
  Customer:String,
  UserEmployee_ID:Number,
  RegistrationDateAndTime:String, //Date and Time
  IMMEX:Boolean,
  JOB:String,
  CDN:String,
  Grade:String,
  Load:String,
  SlitWidth:Number,
  SlitWidthUnit:String,
  UnitType:String,
  ContainerPlates:String,
  TruckPlates:String,
  CarrierLine:String,
  OperatorName:String,
  Type:Number
}

export interface OutboundsByCustomerAndOtherData {
  _id:{
    Data: Date | String | Number
  }
}


export interface OutboundsByCustomerAndContainer {
  _id:{
    Container:String,
    OutboundDate:Date,
    OutboundFolio:String
  }
}