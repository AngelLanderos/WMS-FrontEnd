export interface ShipmentPlan {
    ShipmentPlanFolio:String,
    InspectionFolio:String,
    ScheduledDeliveryDate:Date,
    RelatedInventory:String,
    DeliveryDate:String,
    ShipmentPlanName:String,
    ItemCode:Number,
    Location:String,
    Warehouse:String,
    Customer:String,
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
    Quantity:Number,
    CustomerReference:String,
    UserEmployee_ID:Number,
    PalletFolio:String,
    PalletNumber:Number,
    UserPalletNumber:String,
    JOB:String,
    CDN:String,
    UnitOfMeasurement:String,
    Grade:String,
    Load:String,
    SlitWidth:Number,
    SlitWidthUnit:String,
    Status:String,
    Week:Number,
    Year:Number
}

export interface ShipmentPlanByDay {
    _id:{
        Customer:String,
        ScheduledDeliveryDate:Date,
        Week:Number
    },
    TotalRanes:Number,
    Pending:Number,
    Invoiced:Number,
    Received:Number,
    Packing:Number,
    Inspected:Number,
    Closed:Number,
    Shipped:Number
}

export interface ShipmentPlanInvoiceInfo {
    ScheduledDeliveryDate:Date,
    RAN:String,
    Invoice:String,
    PartNumber:String,
    Description:String,
    Status:String
}

export interface ShipmentPlanInvoiceUpdateInfo {
    ScheduledDeliveryDate:Date,
    RAN:String,
    OldInvoice:String,
    NewInvoice:String,
    PartNumber:String,
    Description:String,
    Status:String
}

export interface ShipmentPlanByFolio {
    _id:{
        ShipmentFolio:String,
        ShipmentName:String,
        ScheduledDeliveryDate:Date
    }
}

export interface PartNumbersOfShipmentPlanByDay {
    _id:String,
    Total:Number
}