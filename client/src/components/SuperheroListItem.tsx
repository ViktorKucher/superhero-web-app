import { useNavigate } from "react-router-dom";
import { Superhero } from "../types/superhero";
import { getFullImageUrl } from "../utils/url";

export const SuperheroListItem = ({ superhero }: { superhero: Superhero }) => {
  const navigate = useNavigate();
  const imageUrl = superhero.images?.length
    ? getFullImageUrl(superhero.images[0].imageUrl)
    : null;

  return (
    <div
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition"
      onClick={() => navigate(`/superheroes/${superhero.id}`)}
    >
      <div className="h-56 bg-gray-200 overflow-hidden">
        {imageUrl ? (
        <img
          src={imageUrl}
          alt={superhero.nickname}
          className="w-full h-full object-cover group-hover:scale-105 transition"
        />
        ) : (
          <p className="text-gray-500">No image available</p>
        )}
      </div>

      <div className="p-4">
        <h3 className="text-lg font-semibold truncate">{superhero.nickname}</h3>
        <p className="text-sm text-gray-500 truncate">{superhero.realName}</p>
      </div>
    </div>
  );
};
