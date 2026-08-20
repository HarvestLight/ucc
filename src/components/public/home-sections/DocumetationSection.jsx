import { useState } from "react";
import Masonry from "react-masonry-css";
import { Play, ImageIcon } from "lucide-react";
import Blob from '@/components/public/Blob'

const breakpointColumns = {
  default: 6,
  1024: 3,
  640: 2,
};

export default function DocumentationSection({items}) {
  const [loaded, setLoaded] = useState({});

  const handleImgLoad = (id) => {
    setLoaded((prev) => ({ ...prev, [id]: true }));
  };

  return (
     <section id="documentation" className="relative py-24 lg:py-32 overflow-hidden">
      <Blob className="w-115 h-115 top-20 -right-20" color="#90CAF9" opacity={0.3} /> 
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="max-w-xl ">
          <span className="eyebrow text-xs text-ucc-blue-600">// 05_dokumentasi</span>
          <h2 className="mt-3 font-display font-extrabold text-3xl sm:text-4xl text-ucc-blue-700 tracking-tight">
            Cuplikan Dokumentasi
          </h2>
        </div>

        <Masonry
          breakpointCols={breakpointColumns}
          className="doc-masonry-grid mt-10"
          columnClassName="doc-masonry-column"
        >
          {items.map((item) => (
            <div
              key={item.id}
              className="group relative rounded-sm overflow-hidden mb-4 bg-ucc-blue-50 cursor-pointer"
            >
              {/* {!loaded[item.id] && (
                <div className="w-full h-48 animate-pulse bg-ucc-blue-100 flex items-center justify-center">
                  <ImageIcon size={20} className="text-ucc-blue-300" />
                </div>
              )} */}

              <img
                src={item.img_url}
                alt={item.title}
                onLoad={() => handleImgLoad(item.id)}
                loading="lazy"
                className={` w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105`}
              />

              {/* <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent px-4 pt-10 pb-3.5 transition-all duration-300 group-hover:pt-14">
                <span className="text-[11px] font-semibold text-ucc-blue-100 uppercase tracking-wide">
                  {item.date}
                </span>
                <h3 className="mt-0.5 text-sm font-display font-semibold text-white leading-snug line-clamp-2">
                  {item.title}
                </h3>
              </div> */}
            </div>
          ))}
        </Masonry>
      </div>
    </section>
  );
}