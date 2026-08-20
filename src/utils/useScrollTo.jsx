export default function (){
 return (e, href) => {
    e.preventDefault();
    document.querySelector(href).scrollIntoView({ behavior: "smooth" });
  };   
}