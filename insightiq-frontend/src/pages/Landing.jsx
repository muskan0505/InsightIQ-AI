import Button from "../components/common/Button"
import { useNavigate } from "react-router-dom"


function Landing(){


const navigate = useNavigate();


return(

<section
className="
h-[80vh]
flex
flex-col
justify-center
items-center
text-center
"
>


<h1 className="text-5xl font-bold">

Transform Excel Into 
AI Insights 🚀

</h1>


<p className="mt-5 text-gray-600 text-xl">

Upload data. Generate dashboards.
Ask AI questions.

</p>


<div className="mt-8">

<Button
onClick={()=>navigate("/upload")}
>

Start Analysis

</Button>

</div>


</section>

)


}


export default Landing;