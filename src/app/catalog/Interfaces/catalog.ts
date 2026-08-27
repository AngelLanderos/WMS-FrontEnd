export interface Catalog {
  CatalogName:String,
  CatalogType:String,
  Warehouse:String,
  Customer:String
}

export interface CatalogItems {
  Code:Number,
  SKU:Number,
  EAN:String,
  Description:String,
  PartNumber:String,
  Equivalent:String,
  UnitOfMeasurement:String,
  SNP:Number,
  ExpirationDate:Boolean,
  ExpirationDateAlert:Number, //Days
  ItemBlockingByExpiration:Number,
  ManufactureDate:Boolean,
  IMMEX:Boolean,
  Weight:Boolean,
  WeightUnit:String,
  TareWeight:Number,
  Lot:Boolean,
  Invoice:Boolean,
  PurchaseOrder:Boolean,
  PackingList:Boolean,
  SerialNumber:Boolean,
  Origin:Boolean,
  Destination:Boolean,
  RAN:Boolean,
  JOB:Boolean,
  CDN:Boolean,
  Repack:Boolean,
  PackagingMaterials:Materials[],
  EmptyEquipment:Materials[],
  LotRE:String,
  InvoiceRE:String,
  PurchaseOrderRE:String,
  PackingListRE:String,
  SerialNumberRE:String,
  RANRE:String,
  LotREBand:Boolean,
  InvoiceREBand:Boolean,
  PurchaseOrderREBand:Boolean,
  PackingListREBand:Boolean,
  SerialNumberREBand:Boolean,
  RANREBand:Boolean,
  Category:String,
  Classification:String,
  SlitWidth:Number,
  SlitWidthUnit:String,
  Grade:String
  Customer:String,
  Status:String,
  Type:Number
}

export interface PackingMaterial {
  Description:String,
  MaterialType:String,
  UnitCost:Number,
  Currency:string,
  DeliveryTime:Number,
  Customer:String,
  Type:Number,
  Code:Number,
  Status:String
}

export interface EmptyEquipment {
  Description:String,
  Name:String,
  EquipmentType:String,
  Code:Number,
  Classification:String,
  Customer:String,
  Type:Number,
  Status:String
}

export interface Locations {
  Name:String,
  Type:String,
  Min:Number,
  Max:Number,
  MinBand:Boolean,
  MaxBand:Boolean,
  Customer:String,
  Warehouse:String,
  Zone:String,
  Category:String
}

export interface Materials {
  ID:Number,
  Description:String,
  RequiredAmount:Number
}