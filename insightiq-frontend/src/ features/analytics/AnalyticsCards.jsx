import Card from "../../components/common/Card";


function AnalyticsCards({ data }) {


if(!data || data.length===0){
return null;
}



// get all columns

const columns = Object.keys(data[0]);



// find numeric columns automatically

const numericColumns = columns.filter(

(col)=>

data.some(

(row)=> !isNaN(Number(row[col]))

)

);



// Total rows

const totalRecords = data.length;



// First numeric column

const primaryMetric = numericColumns[0];



const totalValue = primaryMetric ?

data.reduce(

(sum,row)=>

sum + Number(row[primaryMetric] || 0),

0

)

:

0;




const formatNumber=(value)=>{


if(value>=100000){

return `${(value/100000).toFixed(2)}L`

}


return value.toLocaleString();


}




return (


<div
className="
grid
grid-cols-1
sm:grid-cols-2
lg:grid-cols-4
gap-6
my-10
"
>



<Card

title="Total Records 📄"

value={totalRecords}

/>



<Card

title={`${primaryMetric || "Metric"} 📊`}

value={formatNumber(totalValue)}

/>




<Card

title="Columns 🧩"

value={columns.length}

/>




<Card

title="AI Status 🤖"

value="Ready"

/>



</div>


)


}



export default AnalyticsCards;