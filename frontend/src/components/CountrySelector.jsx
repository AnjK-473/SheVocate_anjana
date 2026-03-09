export default function CountrySelector({country,setCountry}){

const countries=["India","USA","UK","Canada","Australia"]

return(

<select
value={country}
onChange={(e)=>setCountry(e.target.value)}
className="bg-black/40 border border-purple-500 text-purple-200 p-2 rounded-lg"
>
{countries.map(c=>(
<option key={c}>{c}</option>
))}
</select>

)
}