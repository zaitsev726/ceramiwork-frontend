import pdfMake from 'pdfmake/build/pdfmake';
import { pdfFonts } from "./vfs_fonts";
(<any>pdfMake).vfs = pdfFonts;

import staticData from '../common/static.json';

const pageStaticText = {
  ...staticData.offer
};

export interface DownloadData {
  tableName: string;
  columnNames: string[];
  data: CategoryData[];
}

export interface CategoryData {
  categoryId: string;
  documentLink: string;
  id: number;
  index: number;
  minimumOrderQuantity: number;
  nomenclatureId: string;
  productionTime: number;
  title: string;
  unitPrice: number;
}

enum colsKP {
  index = pageStaticText.table.fields.number,
  title = pageStaticText.table.fields.name,
  documentLink = pageStaticText.table.fields.task,
  minimumOrderQuantity = pageStaticText.table.fields.minCount,
  productionTime = pageStaticText.table.fields.deadline,
  unitPrice = pageStaticText.table.fields.amount
}

export function downloadPDF(data: DownloadData) {
  const pdfForm = {
    content: [
      { text: data.tableName, style: 'header' },
      {
        style: 'tableExample',
        table: {
          body: formTable(data.data, data.columnNames)
        }
      }
    ]
  };
  pdfMake.createPdf(pdfForm, null, null, pdfMake.vfs).download('KP.pdf');
}

const formTable = (data: CategoryData[], columnNames: string[]) => {
  return [columnNames, ...formTableData(data, columnNames)];
};

const formTableData = (data: CategoryData[], columnNames: string[]) => {
  return data.map(row => {
    let newRow: (string | LinkCell)[] = [];

    for (let colName of columnNames) {
      const newItem = colsKP[colName as keyof typeof colsKP];
      if (newItem !== colsKP.documentLink) {
        newRow.push(row[newItem]);
      } else {
        newRow.push({ text: row[newItem], link: row[newItem], color: 'blue' });
      }
    }
    return newRow;
  });
};

interface LinkCell {
  text: string;
  link: string;
  color: string;
}
