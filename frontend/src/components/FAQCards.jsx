export default function FAQCards({ask}){

const faqs=[
"Workplace harassment laws?",
"Maternity leave rights?",
"Domestic violence laws?",
"How to file harassment complaint?"
]

return(

<div className="grid grid-cols-2 gap-3">

{faqs.map((q,i)=>(
<div
key={i}
onClick={()=>ask(q)}
className="glass p-3 cursor-pointer hover:bg-purple-500/20 transition text-purple-100 text-sm"
>
{q}
</div>
))}

</div>

)

}