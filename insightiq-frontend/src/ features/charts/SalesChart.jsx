import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";


function SalesChart({ data }) {


if (!data || data.length === 0) {
return null;
}


// get columns

const columns = Object.keys(data[0]);


// find text column

const labelKey = columns.find(
(col)=>
typeof data[0][col] === "string"
);


// find number column

const valueKey = columns.find(
(col)=>
typeof data[0][col] === "number"
);



if (!labelKey || !valueKey) {
return null;
}




return (

<div
className="
mt-10
rounded-3xl
bg-white/10
border
border-white/10
p-8
shadow-2xl
"
>


<div className="flex justify-between mb-8">


<div>


<h2 className="text-2xl font-bold text-white">

🤖 AI Generated Visualization

</h2>


<p className="text-gray-400">

Showing {valueKey} by {labelKey}

</p>


</div>


<span
className="
bg-purple-500/20
text-purple-300
px-5
py-2
rounded-full
"
>

Live Analysis ✨

</span>


</div>





<div className="h-[380px]">


<ResponsiveContainer
width="100%"
height="100%"
>


<BarChart
data={data}
barSize={45}
>


<defs>


<linearGradient
id="gradient"
x1="0"
y1="0"
x2="0"
y2="1"
>


<stop
offset="0%"
stopColor="#a855f7"
/>


<stop
offset="100%"
stopColor="#3b82f6"
/>


</linearGradient>



</defs>




<CartesianGrid
strokeDasharray="3 3"
stroke="#ffffff20"
/>



<XAxis

dataKey={labelKey}

stroke="#9ca3af"

/>



<YAxis

stroke="#9ca3af"

/>



<Tooltip

contentStyle={{

background:"#020617",

borderRadius:"12px",

border:"1px solid #334155",

color:"white"

}}

/>



<Bar

dataKey={valueKey}

fill="url(#gradient)"

radius={[12,12,0,0]}


/>




</BarChart>


</ResponsiveContainer>


</div>


</div>


)

}


export default SalesChart;