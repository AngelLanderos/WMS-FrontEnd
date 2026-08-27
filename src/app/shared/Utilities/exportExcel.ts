import moment from 'moment';
import * as XLSX from 'xlsx';

export function exportExcel(headers:any[], data:any[], title: string) {
 
  /*
    headers: [
      {Company: Vantec Logistics Mexico},
      {Type: Report},
      {ConsultDate: new Date()},
      {WHS: Almacen},
    ]
  */
     
    const completeSheet = headers.concat({},data)
 
    const worksheet = XLSX.utils.json_to_sheet(completeSheet);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, title);
    XLSX.writeFile(workbook,
      `${title}_${new Date().toISOString().slice(0, 10)}.xlsx`
    );
 
};

export function CreateExcel(headers:any[], data:any[], title: string){
  let headersLenght = headers.length;
  const workbook: XLSX.WorkBook = XLSX.utils.book_new();
  const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet([]);

  XLSX.utils.sheet_add_aoa(worksheet,headers,{origin: 'A1'});

  const FilteredData = data.map(row => {
    const {_id, ...rest} = row;
    return rest;
  });

  XLSX.utils.sheet_add_json(worksheet,FilteredData,{
    origin:`A${headersLenght+2}`,
    skipHeader:false
  });

  XLSX.utils.book_append_sheet(workbook, worksheet, "Report");
  XLSX.writeFile(workbook,`${title}_${moment().format("YYYY-MM-DD")}.xlsx`);

}