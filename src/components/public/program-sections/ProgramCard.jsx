import { ArrowRight, Users, Clock, BarChart3, MessageCircle } from "lucide-react";

export default function ProgramCard({program}){
    return (
        <>
              <div className="aspect-16/10 overflow-hidden bg-ucc-blue-50">
                <img
                  src={program.img}
                  alt={program.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-col flex-1 p-6">
                <h3 className="font-display font-bold text-xl text-ucc-blue-700">
                  {program.name}
                </h3>
                <p className="mt-2 text-sm text-ucc-slate leading-relaxed">
                  {program.description}
                </p>

                <ul className="mt-4 space-y-1.5">
                  {program.points.map((point) => (
                    <li key={point} className="flex items-center gap-2 text-xs text-ucc-slate">
                      <span className="w-1 h-1 rounded-full bg-ucc-blue-400" />
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 pt-4 border-t border-ucc-blue-50 flex items-center justify-between">
                  <div className="flex items-center gap-4 text-xs text-ucc-slate">
                    <span className="flex items-center gap-1">
                      <Clock size={13} /> {program.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <BarChart3 size={13} /> {program.level}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users size={13} /> {program.members}
                    </span>
                  </div>

                  <ArrowRight
                    size={16}
                    className="text-ucc-blue-600 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </div>
              </div>
        </>
    )
}