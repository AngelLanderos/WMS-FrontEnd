export interface ReceiptPlan {
  _id:String,
  ASNFolio:String,
  ASNName:String,
  ScheduledReceiptDate:Date,
  InboundDate:Date,
  InboundFolio:String,
  Container:String,
  ItemCode:Number,
  PalletNumber:Number,
  UserPalletNumber:String,
  SKU:Number,
  EAN:String,
  RAN:String,
  PartNumber:String,
  Equivalent:String,
  UnitOfMeasurement:String,
  Description:String,
  SNP:Number,
  Invoice:String,
  Lot:String,
  PackingList:String,
  SerialNumber:String,
  Origin:String,
  Destination:String,
  InitWeight:Number,
  InitWeightUnit:String,
  FinalWeight:Number,
  FinalWeightUnit:String,
  TareWeight:Number,
  ExpirationDate:String,
  ManufatureDate:String,
  PurchaseOrder:String,
  Quantity:Number,
  Warehouse:String,
  Customer:String,
  UserEmployee_ID:Number,
  IMMEX:Boolean, //
  JOB:String, //
  CDN:String,
  Status:String,
  Grade:String, // From Catalog
  Load:String,
  SlitWidth:Number,
  SlitWidthUnit:String,
  Type:String  
}

export interface ReceiptPlanByWarehouseAndCustomer {
  _id:{
    ASNID:String,
    ScheduledReceiptDate:Date,
    ASNFolio:String
  }
}

export interface ASNForHovo {
  _id:{
    PalletNumber:String,
    Lot:String,
    PartNumber:String,
    Load:String,
    PurchaseOrder:String,
    Equivalent:String,
    Grade:String,
    Description:String,
    Container:String,
    Date:Date,
    Folio:String,
    WeightUnit:String,
    SlitWidth:Number,
    SlitWidthUnit:String,
    RequirementFolio:String,
    DeliveryDate:Date,
    CustomerPO:String,
    ShipTo:String
  },
  TotalKG:Number,
  TotalLB:Number,
  Serials:String[],
  Status:String
}
