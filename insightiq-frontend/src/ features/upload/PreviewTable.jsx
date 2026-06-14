function PreviewTable({data}){


if(!data || data.length===0)
return null;


const columns=Object.keys(data[0]);


return(

<div className="
bg-white/10
border
border-white/10
rounded-3xl
p-6
mt-8
">


<h2 className="
text-xl
font-bold
mb-5
">
Dataset Preview 📊
</h2>


<div className="overflow-x-auto">


<table className="
w-full
text-sm
">


<thead>


<tr>

{
columns.map(col=>(

<th
key={col}
className="
p-4
bg-white/10
text-left
text-gray-300
"
>

{col}

</th>

))
}

</tr>


</thead>


<tbody>


{

data.slice(0,5).map((row,index)=>(


<tr
key={index}
className="
border-b
border-white/10
"
>


{

columns.map(col=>(


<td
key={col}
className="
p-4
text-gray-400
whitespace-nowrap
"
>

{row[col]}

</td>


))

}


</tr>


))

}


</tbody>


</table>

</div>


</div>

)

}


export default PreviewTable;