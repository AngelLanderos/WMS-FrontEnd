import { Inbound } from "../../inbounds/Interfaces/inbound"

export interface Inventory {
  _id:String,
  InboundDate:String,
  PalletFolio:String,
  PalletNumber:Number,
  UserPalletNumber:String,
  Container:String,
  ItemCode:Number,
  ItemCategory:String,
  SKU:Number,
  EAN:String,
  RAN:String,
  PartNumber:String,
  Equivalent:String,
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
  ExpirationDate:Date,
  ManufatureDate:Date,
  ExpirationDateAlert:Date, //Days
  ItemBlockingByExpiration:Date, //Days
  PurchaseOrder:String,
  Stock:number,
  Warehouse:String,
  Customer:String,
  Location:String,
  IMMEX:Boolean,
  IMMEXValidity:Date,
  JOB:String,
  CDN:String,
  Status:String,
  UnitOfMeasurement:String,
  Grade:String,
  Load:String,
  SlitWidth:Number,
  SlitWidthUnit:String,
  Type:Number
}

export interface InventoryByCustomerAndOtherData {
  _id:{
    Data: Date | String | Number
  },
  Stock:Number
}

export interface InventoryWithRealtedInbound {
  _id:String,
  Container:String,
  PalletFolio:String,
  PalletNumber:Number,
  UserPalletNumber:String,
  ItemCode:Number,
  ItemCategory:String,
  Type:Number,
  SKU:Number,
  EAN:String,
  RAN:String,
  PartNumber:String,
  Equivalent:String,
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
  ExpirationDate:Date,
  ManufatureDate:Date,
  ExpirationDateAlert:Date, //Days
  ItemBlockingByExpiration:Date, //Days
  PurchaseOrder:String,
  Stock:number,
  Warehouse:String,
  Customer:String,
  Location:String,
  IMMEX:Boolean,
  JOB:String,
  CDN:String,
  Status:String,
  UnitOfMeasurement:String,
  Inbound:Inbound
}

export interface InventoryForHovo {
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
    Folio:String,
    WeightUnit:String,
    SlitWidth:Number,
    SlitWidthUnit:String
  },
  TotalKG:Number,
  TotalLB:Number,
  Serials:String[],
  Status:String,
  Date:Date,
}

export interface ReservedInventoryForHOVO {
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
    Folio:String,
    WeightUnit:String,
    SlitWidth:Number,
    SlitWidthUnit:String,
    RequirementFolio:String,
    CustomerPO:String,
    DeliveryDate:Date,
    ShipTo:String
  },
  TotalKG:Number,
  TotalLB:Number,
  Serials:String[],
  Status:String,
  Date:Date
}

export interface GeneralInventory {
  ItemCode:Number,
  ItemCategory:String,
  SKU:Number,
  EAN:String,
  PartNumber:String,
  Equivalent:String,
  Description:String,
  UnitOfMeasurement:String,
  IMMEX:Boolean,
  ExpirationDate:Date,
  Warehouse:String,
  Customer:String,
  Stock:Number,
  Status:String,
  Content:[{
    id:String,
    ItemStock:Number
  }],
  Type:Number
}

export interface ConsolidatedInventory {
  _id:{
    ItemCode:Number,
    ItemCategory:String,
    SKU:Number,
    EAN:String,
    PartNumber:String,
    Equivalent:String,
    Description:String,
    UnitOfMeasurement:String,
    IMMEX:Boolean,
    ExpirationDate:Date,
    Warehouse:String,
    Customer:String,
    Type:Number
  },
  TotalStock:number,
  Content:[{
    id:String,
    ItemStock:number
  }]

}