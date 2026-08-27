import { Catalog, CatalogItems, EmptyEquipment, Locations, PackingMaterial } from "../../catalog/Interfaces/catalog.js"
import { Customer } from "../../customer/Interfaces/customer"
import { Inbound, InboundsByCustomerAndContainer, InboundsByCustomerAndOtherData, PackagingMaterialsInbound } from "../../inbounds/Interfaces/inbound.js"
import { Inspection, InspectionsByCustomer } from "../../inspection/Interfaces/inspection.js"
import { ConsolidatedInventory, GeneralInventory, Inventory, InventoryByCustomerAndOtherData, InventoryForHovo, InventoryWithRealtedInbound, ReservedInventoryForHOVO } from "../../Inventory/Interfaces/inventory.js"
import { Outbound, OutboundsByCustomerAndContainer, OutboundsByCustomerAndOtherData } from "../../outbound/Interfaces/outbound.js"
import { Picking, PickingByCusotmer } from "../../picking/Interfaces/picking.js"
import { ASNForHovo, ReceiptPlan, ReceiptPlanByWarehouseAndCustomer } from "../../receipt-plan/Interfaces/receipt-plan.js"
import { NumberOfBoxes, Requirement, RequirementPickingList, RequirementsByCustomer } from "../../requirement/Interfaces/requirement.js"
import { PartNumbersOfShipmentPlanByDay, ShipmentPlan, ShipmentPlanByDay, ShipmentPlanByFolio } from "../../shipment-plan/Interfaces/shipment-plan.js"
import { Warehouse } from "../../warehouse/Interfaces/warehouse"
import { User } from "./user.js"
import { ZipCodes } from "./zip-codes"

export interface GeneralResponse {
  message:String,
  status:Number
}

export interface ZipCodeResponse {
  message:String,
  status:Number,
  data: ZipCodes[]
}

export interface WarehouseResponse {
  message:String,
  status:Number,
  data:Warehouse[]
}

export interface OneWarehouseResponse {
  message:String,
  status:Number,
  data:Warehouse
}

export interface CustomerResponse {
  message:String,
  status:Number,
  data:Customer[]
}

export interface OneCustomerResponse {
  message:String,
  status:Number,
  data:Customer
}

export interface CatalogResponse {
  message:String,
  status:Number,
  data:Catalog
}

export interface CatalogCodeResponse {
  message:String,
  status:Number,
  data:Number
}

export interface PackingMaterialsCatalogResponse {
  message: String,
  status:Number,
  data: PackingMaterial[]
}

export interface EmptyEquipmentCatalogResponse {
  message:String,
  status:Number,
  data: EmptyEquipment[]
}

export interface MaterialsOrProductsCatalogResponse {
  message:String,
  status:Number,
  data: CatalogItems[]
}

export interface LocationsResponse {
  message:String,
  status:Number,
  data: Locations[]
}

export interface UsersResponse {
  message:String,
  status:Number,
  data:User[]
}

export interface OneUserResponse {
  message:String,
  status:Number,
  data:User
}

export interface InboundsResponse {
  message:String,
  status:Number,
  data: Inbound[]
}

export interface PackagingMaterialsInboundsResponse {
  message:String,
  status:Number,
  data: PackagingMaterialsInbound[]
}

export interface InboundsOtherDataResponse {
  message:String,
  status:Number,
  data: InboundsByCustomerAndOtherData[]
}

export interface InboundsContainerResponse {
  message:String,
  status:Number,
  data:InboundsByCustomerAndContainer[]
}

export interface InventoryResponse {
  message:String,
  status:Number,
  data:Inventory[]
}

export interface InventoryIDResponse {
  message:String,
  status:Number,
  data:String
}

export interface InventoryOtherDataResponse{
  message:String,
  status:Number,
  data:InventoryByCustomerAndOtherData[]
}

export interface RequirementResponse {
  message:String,
  status:Number,
  data:Requirement[]
}

export interface RequirementsByCustomerResponse {
  message:String,
  status:Number,
  data: RequirementsByCustomer[]
}

export interface RequirementPickingListResponse {
  message:String,
  status:Number,
  data: RequirementPickingList[]
}

export interface OutboundsResponse {
  message:String,
  status:Number,
  data: Outbound[]
}

export interface ShipmentPlanByDayUPMResponse {
  message:String,
  status:Number,
  data: ShipmentPlanByDay[]
}

export interface ShipmentPlanDetailResponse {
  message:String,
  status:Number,
  data: ShipmentPlan[]
}

export interface OutboundsOtherDataResponse {
  message:String,
  status:Number,
  data: OutboundsByCustomerAndOtherData[]
}

export interface OutboundsContainerResponse {
  message:String,
  status:Number,
  data:OutboundsByCustomerAndContainer[]
}

export interface ShipmentPlanByFolioResponse {
  message:String,
  status:Number,
  data: ShipmentPlanByFolio[]
}

export interface ReceiptPlanByWarehouseAndCustomerResponse {
  message:String,
  status:Number,
  data:ReceiptPlanByWarehouseAndCustomer[]
}

export interface ReceiptPlanResponse {
  message:String,
  status:Number,
  data:ReceiptPlan[]
}

export interface PickingsByCustomerResponse {
  message:String,
  status:Number,
  data: PickingByCusotmer[]
}

export interface PickingDetailResponse {
  message:String,
  status:Number,
  data: Picking[]
}

export interface InspectionsByCustomerResponse {
  message:String,
  status:Number,
  data: InspectionsByCustomer[]
}

export interface InspectionsDetailsResponse {
  message:String,
  status:Number,
  data: Inspection[]
}

export interface PartNumbersOfShipmentPlanByDayResponse {
  message:String,
  status:Number,
  data: PartNumbersOfShipmentPlanByDay[]
}

export interface InventoryWithRealtedInboundResponse {
  message:String,
  satatus:Number,
  data: InventoryWithRealtedInbound[]
}

export interface ASNForHOVOResponse {
  message:String,
  status:Number,
  data: ASNForHovo[]
}

export interface SpecialReportHOVOResponse {
  message:String,
  status:Number,
  data: SpecialReporHOVO[]
}

export interface HOVOExcelReport {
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
  TotalKG:Number,
  Unit:String,
  TotalLB:Number,
  Rolls:String,
  RollsQty:Number,
  WeightUnit:String,
  SlitWidth:Number,
  SlitWidthUnit:String,
  Status:String,
  Carrier:String,
  RequirementFolio:String,
  DonaldsonPO:String,
  ShipDate:Date | String,
  ShippingTo:String
}

export interface HOVOASNUpdateResponse{
  message:String,
  status:Number,
  data:String
}

export interface LargestRequirementNumberByDayResponse {
  message:String,
  status:Number,
  data:number
}

export interface SpecialReporHOVO {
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

export interface GeneralInventoryResponse {
  message:String,
  status:Number,
  data:GeneralInventory[]
}

export interface ConsolidatedInventoryResponse {
  message:String,
  status:Number,
  data:ConsolidatedInventory[]
}

export interface NumberOfBoxesResponse {
  message:String,
  status:Number,
  data: NumberOfBoxes[]
}

export interface ExcelNumberOfBoxes {
  DeliveryDate:Date,
  RequirementName:String,
  SKU:Number,
  Descriptión:String,
  SNP:Number,
  TotalParts:Number,
  TotalBoxes:Number
}
