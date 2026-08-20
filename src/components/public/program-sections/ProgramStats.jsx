export default function ProgramStats({stat}){
    return (
        <div key={stat.label} className="text-center py-6">
              <p className="font-display font-extrabold text-2xl sm:text-3xl text-ucc-blue-700">
                {stat.value}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-ucc-slate">{stat.label}</p>
        </div>
    )
}