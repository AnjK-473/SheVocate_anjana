import { useState, useEffect } from "react";
import Chat from "./components/Chat";
import ApiKeyModal from "./components/ApiKeyModal";
import CountrySelector from "./components/CountrySelector";
import FAQCards from "./components/FAQCards";
import axios from "axios";

export default function App(){

const [apiKey,setApiKey]=useState(null)
const [country,setCountry]=useState("India")
const [messages,setMessages]=useState([])

useEffect(()=>{
const key=localStorage.getItem("groq_key")
if(key) setApiKey(key)
},[])

const askAI = async (question)=>{

const userMsg={role:"user",content:question}

setMessages((m)=>[...m,userMsg])

try{

const res=await axios.post(
"https://api.groq.com/openai/v1/chat/completions",
{

 model: "llama-3.1-8b-instant",
messages:[
{
role:"system",
content:`
You are a legal awareness assistant.

Explain women's legal rights in ${country} in VERY SIMPLE language.

Rules:
- Use bullet points
- Use ONLY bullet points with "•"
- Do NOT use numbered lists
- Use short sentences
- Maximum 5 bullet points
- Avoid legal jargon
- If steps are needed, show nbullet steps
- Add a short disclaimer at the end

Format example:

Key Rights:
• point
• point
• point

What You Can Do:
• step
• step

Disclaimer:
This is informational, not legal advice.
`
},
...messages,
userMsg
]
},
{
headers:{
Authorization:`Bearer ${apiKey}`,
"Content-Type":"application/json"
}
}
)

const reply=res.data.choices[0].message

setMessages((m)=>[...m,reply])

}catch(err){
console.error(err)
}

}

if(!apiKey) return <ApiKeyModal setApiKey={setApiKey}/>

return(

<div className="min-h-screen flex flex-col items-center p-8">

<h1 className="text-5xl font-bold mb-2 text-fuchsia-950">
SheVocate
</h1>

<p className=" mb-6 text-2xl text-pink-900 font-semibold">
Legal Intelligence, Designed for Her
</p>

<div className="glass p-6 w-full max-w-3xl">

<div className="flex justify-between mb-4">

<CountrySelector country={country} setCountry={setCountry}/>

</div>

<Chat messages={messages} askAI={askAI}/>

</div>

<div className="mt-6 w-full max-w-3xl glass p-4">

<h2 className="text-purple-200 mb-3 text-lg">
Quick Questions
</h2>

<FAQCards ask={askAI}/>

</div>

</div>

)

}