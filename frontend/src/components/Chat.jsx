import {useState,useEffect,useRef} from "react"
import VoiceInput from "./VoiceInput"

export default function Chat({messages,askAI}){

const[input,setInput]=useState("")
const bottomRef=useRef()

useEffect(()=>{
bottomRef.current?.scrollIntoView({behavior:"smooth"})
},[messages])

return(

<div>

<div className="h-80 overflow-y-auto space-y-3">


{messages.map((m,i)=>{

const formatted = m.content.split("\n").map((line,index)=>{

if(line.trim().startsWith("•")){
return(
<li key={index} className="list-disc ml-5 text-purple-100">
{line.replace("•","").trim()}
</li>
)
}

return(
<p key={index} className="text-purple-200 font-semibold mt-2">
{line}
</p>
)

})

return(

<div
key={i}
className={`p-4 rounded-xl max-w-[80%] ${
m.role==="user"
? "ml-auto bg-purple-700/60 text-white"
: "bg-white/10 text-purple-100"
}`}
>

<ul className="space-y-1">
{formatted}
</ul>

</div>

)

})}





<div ref={bottomRef}></div>

</div>

<div className="flex gap-2 mt-4">

<input
className="flex-1 p-2 rounded-lg bg-black/40 border border-purple-500 text-purple-100 placeholder-purple-300"
placeholder="Ask about women's legal rights..."
value={input}
onChange={(e)=>setInput(e.target.value)}
/>

<VoiceInput setInput={setInput}/>

<button
onClick={()=>{askAI(input);setInput("")}}
className="glow-btn px-4 py-2 rounded-lg text-white"
>
Send
</button>

</div>

</div>

)
}