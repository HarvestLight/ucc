export default function AboutStats({stat}){
    return (
        <div
                key={stat.label}
                className="glass-card rounded-[20px] px-5 py-7 text-center"
                >
                <div className="font-display font-extrabold text-3xl text-ucc-blue-700">
                    {stat.value}
                </div>
                <div className="mt-1.5 text-sm text-ucc-slate">{stat.label}</div>
        </div>
    )
}