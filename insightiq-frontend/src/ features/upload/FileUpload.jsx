import { useState } from "react";
import * as XLSX from "xlsx";
import PreviewTable from "./PreviewTable";
import AnalyticsCards from "../analytics/AnalyticsCards";
import SalesChart from "../charts/SalesChart";
import AIInsights from "../ai/AIInsights";
import AIChat from "../chat/AIChat";


function FileUpload() {


  const [fileName, setFileName] = useState("");
  const [excelData, setExcelData] = useState([]);



  const handleUpload = (event) => {


    const file = event.target.files[0];


    if (!file) {
      return;
    }


    setFileName(file.name);


    const reader = new FileReader();


    reader.onload = (e) => {


      const fileData = e.target.result;


      const workbook = XLSX.read(
        fileData,
        {
          type: "binary",
        }
      );


      const sheetName =
        workbook.SheetNames[0];


      const sheet =
        workbook.Sheets[sheetName];


      const jsonData =
        XLSX.utils.sheet_to_json(sheet);


      console.log(
        "Excel Data:",
        jsonData
      );


      setExcelData(jsonData);


    };


    reader.readAsBinaryString(file);


  };


return (

<div className="
min-h-screen
bg-gradient-to-br
from-slate-950
via-slate-900
to-blue-950
px-20
py-10
text-white
">


{/* Header */}

<div className="mb-8">

<h1 className="
text-4xl
font-bold
">
InsightIQ AI ✨
</h1>

<p className="text-gray-400 mt-2">
Transform raw spreadsheets into intelligent dashboards
</p>

</div>



{/* Upload */}

<div className="
bg-white/10
border
border-white/10
rounded-2xl
p-8
shadow-xl
">


<div className="
flex
items-center
justify-between
">


<div>

<h2 className="text-2xl font-bold">
Upload Dataset 📂
</h2>

<p className="text-gray-400 mt-2">
Excel, CSV supported
</p>

</div>



<label className="
bg-blue-600
hover:bg-blue-700
px-8
py-3
rounded-xl
cursor-pointer
font-medium
">

Choose File


<input
type="file"
accept=".xlsx,.csv"
onChange={handleUpload}
className="hidden"
/>


</label>


</div>



{
fileName &&

<p className="
mt-5
text-green-400
">

✓ {fileName}

</p>

}


</div>



<AnalyticsCards data={excelData}/>

<AIInsights
data={excelData}
/>
<AIChat
data={excelData}
/>
<SalesChart data={excelData}/>

<PreviewTable data={excelData}/>


</div>

)
 


}



export default FileUpload;