import React, { useState, useEffect } from 'react';
import * as XLSX from 'xlsx';

interface SheetData {
  name: string;
  data: (string | number | boolean)[][];
}

interface XLSXViewerProps {
  filePath: string;
}

const XLSXViewer: React.FC<XLSXViewerProps> = ({ filePath }) => {
  const [data, setData] = useState<(string | number | boolean)[][]>([]);
  const [sheets, setSheets] = useState<SheetData[]>([]);
  const [activeSheet, setActiveSheet] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Load and process XLSX file
  useEffect(() => {
    const loadFile = async (): Promise<void> => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(filePath);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const arrayBuffer = await response.arrayBuffer();
        const workbook = XLSX.read(arrayBuffer, { type: 'array' });
        const sheetNames = workbook.SheetNames;

        const allSheetsData: SheetData[] = sheetNames.map(sheetName => {
          const worksheet = workbook.Sheets[sheetName];
          const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 }) as (string | number | boolean)[][];
          return {
            name: sheetName,
            data: jsonData
          };
        });

        setSheets(allSheetsData);
        setData(allSheetsData[0]?.data || []);
        setActiveSheet(0);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Неизвестная ошибка';
        setError(`Ошибка загрузки файла: ${errorMessage}`);
      } finally {
        setLoading(false);
      }
    };

    loadFile();
  }, [filePath]);

  // Handle sheet change
  const handleSheetChange = (sheetIndex: number): void => {
    setActiveSheet(sheetIndex);
    setData(sheets[sheetIndex]?.data || []);
  };

  // Render table content
  const renderTable = (): JSX.Element => {
    if (!data || data.length === 0) {
      return <div className="text-gray-500 text-center py-8">Нет данных для отображения</div>;
    }

    const headers = data[0] || [];
    const rows = data.slice(1);

    return (
      <div className="overflow-auto max-h-96 border border-gray-200 rounded-lg">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-50 sticky top-0">
          <tr>
            {headers.map((header, index) => (
              <th
                key={index}
                className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border-b"
              >
                {header?.toString() || `Колонка ${index + 1}`}
              </th>
            ))}
          </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex} className="hover:bg-gray-50">
              {headers.map((_, cellIndex) => (
                <td
                  key={cellIndex}
                  className="px-4 py-2 text-sm text-gray-900 border-r border-gray-100 last:border-r-0"
                >
                  {row[cellIndex]?.toString() || ''}
                </td>
              ))}
            </tr>
          ))}
          </tbody>
        </table>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-2 text-gray-600">Загрузка файла...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
        <div className="text-red-600 text-sm">
          <strong>Ошибка:</strong> {error}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-2 bg-white">
      {/* Sheet tabs */}
      {sheets.length > 1 && (
        <div className="mb-4">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {sheets.map((sheet, index) => (
                <button
                  key={index}
                  onClick={() => handleSheetChange(index)}
                  className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                    activeSheet === index
                      ? 'border-lime-600 text-lime-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {sheet.name}
                </button>
              ))}
            </nav>
          </div>
        </div>
      )}

      {/* Data info */}
      {data.length > 0 && (
        <div className="mb-4 text-sm text-gray-600">
          {data.length - 1} строк × {data[0]?.length || 0} колонок
          {sheets.length > 1 && ` из листа "${sheets[activeSheet]?.name}"`}
        </div>
      )}

      {/* Table content */}
      {renderTable()}
    </div>
  );
};

export default XLSXViewer;