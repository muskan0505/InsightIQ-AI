function AIInsights({ data }) {


if(!data || data.length===0){
return null;
}



// get columns dynamically

const columns = Object.keys(data[0]);



// find numeric columns

const numericColumns = columns.filter(

(col)=>

data.some(

(row)=>

!isNaN(Number(row[col]))

)

);



// find text columns

const textColumns = columns.filter(

(col)=>

data.some(

(row)=>

isNaN(Number(row[col]))

)

);



// main numeric column

const mainMetric = numericColumns[0];



// main text column

const mainCategory = textColumns[0];



// total calculation

const total = mainMetric ?

data.reduce(

(sum,row)=>

sum + Number(row[mainMetric] || 0)

,0)

:

0;



// find highest performer


let topPerformer = null;


if(mainCategory && mainMetric){


const grouped = {};


data.forEach((row)=>{


const key=row[mainCategory];


grouped[key] =

(grouped[key] || 0)

+

Number(row[mainMetric] || 0);


});



topPerformer = Object.entries(grouped)

.sort((a,b)=> b[1]-a[1])[0];


}




return (


<div
className="
bg-gradient-to-br
from-purple-500/20
to-blue-500/20
border
border-purple-400/20
rounded-3xl
p-8
mt-10
shadow-xl
"
>



<div className="
flex
gap-4
items-center
mb-8
"
>


<div className="text-5xl">

🤖

</div>


<div>


<h2 className="
text-2xl
font-bold
text-white
">

AI Generated Insights

</h2>


<p className="text-gray-400">

Automatically analyzed your dataset

</p>


</div>



</div>





<div
className="
grid
grid-cols-1
md:grid-cols-2
gap-5
"
>




<div className="
bg-white/10
rounded-2xl
p-5
">


<h3>
🧠 Dataset Understanding
</h3>


<p className="
text-gray-300
mt-3
">


Detected {columns.length} columns and {data.length} records.


</p>


</div>







<div className="
bg-white/10
rounded-2xl
p-5
">


<h3>

📊 Key Metric Found

</h3>


<p className="
text-gray-300
mt-3
">


{mainMetric 
? 
`${mainMetric} total value is ${total.toLocaleString()}`
:
"No numeric metric detected"
}


</p>


</div>








<div className="
bg-white/10
rounded-2xl
p-5
">


<h3>

🔥 Top Performer

</h3>


<p className="
text-gray-300
mt-3
">


{

topPerformer ?

`${topPerformer[0]} leads in ${mainMetric}`

:

"Need category data"

}


</p>


</div>








<div className="
bg-white/10
rounded-2xl
p-5
">


<h3>

💡 AI Recommendation

</h3>


<p className="
text-gray-300
mt-3
">

Analyze high performing segments and optimize weaker areas.

</p>


</div>





</div>


</div>

)


}


export default AIInsights;