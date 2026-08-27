export interface Inbound {
  _id:String,
  InboundDate:String, //
  InboundFolio:String,
  ASNFolio:String,
  ShipmentPlanFolio:String,
  Container:String,//
  PalletFolio:String,
  ItemCode:Number,
  SKU:Number,//
  EAN:String,//
  RAN:String,//
  PartNumber:String,//
  Equivalent:String,//
  UnitOfMeasurement:String,//
  Description:String,//
  SNP:Number,//
  PalletNumber:Number,
  UserPalletNumber:String,//
  Invoice:String,//
  Lot:String,//
  PackingList:String,//
  SerialNumber:String,//
  Origin:String,//
  Destination:String,//
  InitWeight:Number,//
  InitWeightUnit:String,//
  FinalWeight:Number,//
  FinalWeightUnit:String,//
  TareWeight:Number,//
  ExpirationDate:String,//
  ManufatureDate:String,//
  ExpirationDateAlert:Number, //
  ItemBlockingByExpiration:Number, //
  PurchaseOrder:String,//
  Status:String, //
  BoxesQuantity:Number,//
  PartsQuantity:Number,//
  TotalQuantity:Number,//
  InboundComment:String,
  ItemComment:String,
  Warehouse:String,
  Customer:String,
  UserEmployee_ID:Number,
  RegistrationDateAndTime:String //Date and Time
  IMMEX:Boolean,//
  IMMEXValidity:String,
  JOB:String,//
  CDN:String,//
  Grade:String,//
  Load:String,//
  SlitWidth:Number,//
  SlitWidthUnit:String,//
  Type:Number
}

export interface PackagingMaterialsInbound {
  InboundFolio:String,
  InboundDate:String,
  ItemCode:Number,
  Description:String,
  MaterialType:String,
  ReceiptDocument:String,
  Invoice:String,
  Referral:String,
  PurchaseOrder:String,
  TotalQuantity:Number,
  UserEmployee_ID:Number,
  Warehouse:String,
  Customer:String,
  Status:String,
  Type:Number
}

export interface InboundsByCustomerAndOtherData {
  _id:{
    Data: Date | String | Number
  }
}

export interface InboundsByCustomerAndContainer {
  _id:{
    Container:String,
    InboundDate:Date,
    InboundFolio:String
  }
}

export interface InboundASNVMI{
  partNumber:string,
  recieveQuantity:number
}

export interface RemainingPiecesVMI {
  PartNumber:String,
  Quantity:number
}
