export interface Customer {
  _id:String,
  ShortName:String,
  FullName:String,
  Warehouses:String[],
  LabelType:Number,
  PickingListType:Number,
  Status:Boolean,
  Type:String
}
