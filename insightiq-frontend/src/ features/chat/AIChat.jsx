import { useState } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";


function AIChat({ data }) {


const [question, setQuestion] = useState("");

const [answer, setAnswer] = useState("");

const [loading, setLoading] = useState(false);



const askAI = async () => {


if (!question.trim()) {
return;
}


setLoading(true);

setAnswer("");



try {


const response = await axios.post(

"http://127.0.0.1:8000/chat",

{

question: question,

data: data

}

);



setAnswer(response.data.answer);



}

catch (error) {


console.log(error);


setAnswer(

"🤖 Unable to connect with InsightIQ AI. Please check backend."

);


}



setLoading(false);



};




return (


<div
className="
bg-gradient-to-br
from-purple-500/20
via-indigo-500/10
to-blue-500/20
border
border-purple-400/20
rounded-3xl
p-8
mt-10
shadow-xl
"
>



{/* Header */}


<div
className="
flex
items-center
gap-4
mb-8
"
>


<div
className="
h-14
w-14
rounded-2xl
bg-purple-600
flex
items-center
justify-center
text-3xl
"
>

🤖

</div>



<div>


<h2
className="
text-2xl
font-bold
text-white
"
>

Chat with your Data

</h2>



<p
className="
text-gray-400
"
>

Ask InsightIQ AI anything about your Excel

</p>


</div>


</div>





{/* Input */}


<div
className="
flex
gap-4
"
>



<input

value={question}

onChange={(e)=>setQuestion(e.target.value)}

onKeyDown={(e)=>{

if(e.key==="Enter"){
askAI();
}

}}

placeholder="Ask: Which product performed best?"

className="
flex-1
bg-white/10
border
border-white/10
rounded-xl
px-5
py-4
text-white
outline-none
placeholder-gray-400
"

/>




<button

onClick={askAI}

disabled={loading}

className="
bg-purple-600
hover:bg-purple-700
px-8
rounded-xl
font-semibold
transition
disabled:opacity-50
"
>


{
loading
?
"Thinking..."
:
"Ask AI ✨"
}


</button>



</div>






{/* Loader */}


{

loading &&


<div
className="
mt-6
text-purple-300
animate-pulse
"
>


🤖 InsightIQ is analyzing your data...


</div>


}






{/* Answer */}


{


answer &&



<div
className="
mt-8
bg-black/30
border
border-white/10
rounded-2xl
p-6
text-gray-200
"
>



<div
className="
flex
items-center
gap-3
mb-5
"
>


<div
className="
h-10
w-10
rounded-full
bg-purple-600
flex
items-center
justify-center
"
>


🤖


</div>



<h3
className="
font-semibold
text-lg
text-white
"
>


InsightIQ Analyst


</h3>



</div>





<div
className="
prose
prose-invert
max-w-none
leading-8
"
>



<ReactMarkdown>

{answer}

</ReactMarkdown>



</div>




</div>


}




</div>


)


}



export default AIChat;