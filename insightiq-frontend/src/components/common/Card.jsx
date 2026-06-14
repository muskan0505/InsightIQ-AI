function Card({ title, value }) {


return (

<div
className="
relative
overflow-hidden
bg-white/10
backdrop-blur-xl
border
border-white/10
rounded-3xl
p-6
shadow-xl
hover:scale-[1.02]
transition-all
duration-300
group
"
>


{/* Glow effect */}

<div
className="
absolute
- top-10
- right-10
w-32
h-32
bg-blue-500/20
rounded-full
blur-3xl
group-hover:bg-purple-500/30
"
>
</div>



<div
className="
relative
z-10
"
>


<p
className="
text-gray-400
text-sm
tracking-wide
"
>

{title}

</p>



<h2
className="
mt-5
text-3xl
font-bold
text-white
leading-tight
truncate
"
>

{value}

</h2>



<p
className="
mt-4
text-xs
text-green-400
"
>

▲ AI analyzed

</p>


</div>


</div>

)

}


export default Card;