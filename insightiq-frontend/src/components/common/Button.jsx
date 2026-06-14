function Button({
children,
onClick
}){


return(

<button
onClick={onClick}
className="
bg-blue-600
text-white
px-6
py-3
rounded-lg
hover:bg-blue-700
"
>

{children}

</button>

)

}


export default Button;