import ContentCreator from '../assets/images/contentCreator.jpg'
import GraphicDesigner from '../assets/images/GraphicDesigner.jpg'
import PhotoGrapher from '../assets/images/PhotoGrapher.jpg'
import UiUxDesigner from '../assets/images/UiUxDesigner.jpg'
import VideoEditor from '../assets/images/VideoEditor.jpg'
import { useRef, useState } from 'react'
import { FaStar } from "react-icons/fa";
import { FaArrowCircleLeft } from "react-icons/fa";
import { FaArrowCircleRight } from "react-icons/fa";

const ImageSlider = () => {
  const [active, setActive] = useState(2);
  const touchStartX = useRef(null);

  const creators = [
    {
      id: 1,
      title: "Graphic Designer",
      desc: "Creative visual experts for branding and design",
      rating: "4.8",
      img: GraphicDesigner,
    },
    {
      id: 2,
      title: "Content Creator",
      desc: "Engaging content for social and digital platforms",
      rating: "4.7",
      img: ContentCreator,
    },
    {
      id: 3,
      title: "Video Editor",
      desc: "Professional video editing and storytelling",
      rating: "4.9",
      img: VideoEditor,
    },
    {
      id: 4,
      title: "UI/UX Designer",
      desc: "User-focused digital experience designers",
      rating: "4.8",
      img: UiUxDesigner,
    },
    {
      id: 5,
      title: "Photographer",
      desc: "Capture stunning visuals and moments",
      rating: "4.6",
      img: PhotoGrapher,
    },
  ];

  const next = () => setActive((prev) => (prev + 1) % creators.length);
  const prev = () => setActive((prev) => (prev === 0 ? creators.length - 1 : prev - 1));

  const handleTouchStart = (e) => (touchStartX.current = e.touches[0].clientX);
  const handleTouchEnd = (e) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 50) next();
    if (diff < -50) prev();
  };

  const getStyle = (index) => {
    let position = index - active;
    if (position < -2) position += creators.length;
    if (position > 2) position -= creators.length;

    if (position === 0)
      return "translate-x-0 scale-110 z-30 opacity-100 blur-0 rotate-y-0";

    if (position === -1)
      return "-translate-x-60 scale-95 z-20 opacity-80 blur-[1px] rotate-y-[-45deg]";

    if (position === 1)
      return "translate-x-60 scale-95 z-20 opacity-80 blur-[1px] rotate-y-[45deg]";

    if (position === -2)
      return "-translate-x-[480px] scale-90 z-10 opacity-60 blur-[2px] rotate-y-[-50deg]";

    if (position === 2)
      return "translate-x-[480px] scale-90 z-10 opacity-60 blur-[2px] rotate-y-[50deg]";

    return "hidden";
  };

  return (
    <div className="rounded-xl ">
      <div className="py-6 bg-gray-200 text-start px-16">
        <h1 className="text-3xl font-bold mb-2 text-purple-600">Explore millions of creators</h1>
        <p className="text-gray-900 mb-10">Whether you are looking for a best creator here you can explore with the creator</p>

        <div
          className="relative flex justify-center items-center h-[500px] [perspective:2000px]"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {creators.map((item, index) => (
            <div
              key={item.id}
              className={`absolute transition-all duration-500 ease-in-out transform-gpu [transform-style:preserve-3d] ${getStyle(index)}`}
            >
              <div className="w-90 bg-white rounded-2xl shadow-xl overflow-hidden">
                <img src={item.img} alt={item.title} className="h-56 w-full object-cover" />
                <div className="p-4 text-left">
                  <h3 className="font-semibold text-lg">{item.title}</h3>
                  <p className="text-sm text-gray-800 mb-2">{item.desc}</p>
                  <span className="flex items-center gap-1 text-yellow-500 font-medium">
                    <FaStar className="text-yellow-600" /> {item.rating}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center items-center gap-6 mt-8">
          <button onClick={prev} className="px-6 py-2 bg-gray-200 rounded-full hover:bg-gray-300">
            <FaArrowCircleLeft />
          </button>
          <span className="text-gray-700 font-medium">{active + 1} / {creators.length}</span>
          <button onClick={next} className="px-6 py-2 bg-gray-200 rounded-full hover:bg-gray-300">
            <FaArrowCircleRight />
          </button>
        </div>
      </div>
    </div>
  );
};


export default ImageSlider;
