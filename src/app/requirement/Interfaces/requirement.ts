export interface Requirement {
  RequirementFolio:String,
  RequirementName:String,
  RequirementDate:String,
  RequirementNumber:Number,
  RelatedInventory:String,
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
  RAN:String,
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
  CustomerPO:String,
  RequiredQuantity:Number,
  JOB:String,
  CDN:String,
  CustomerReference:String,
  PalletFolio:String,
  PalletNumber:Number,
  UnitOfMeasurement:String,
  UserEmployee_ID:Number,
  Grade:String,
  Load:String,
  SlitWidth:Number,
  SlitWidthUnit:String
}

export interface RequirementsByCustomer {
  _id:{
    ShipmentDate:Date,
    Route:String,
    Folio:String
  },
  TotalAmountRequired:Number
}

export interface RequirementPickingList {
  _id:{
    ShipmentDate:Date,
    Route:String,
    SKU:Number,
    EAN:String,
    Description:String,
    ExpirationDate:Date,
    Location:String,
    SNP:Number,
    Status: String,
    Category:String
  },
  Total:Number
}

export interface NumberOfBoxes {
  _id:{
    DeliveryDate:Date,
    RequirementName:String,
    SKU:Number,
    SNP:Number,
    Description:String
  },
  Total:Number
}