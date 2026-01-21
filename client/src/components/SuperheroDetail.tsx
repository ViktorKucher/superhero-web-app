import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  deleteSuperhero,
  deleteSuperheroImage,
  getSuperheroById,
} from "../api/superhero";
import { Button } from "./ui/Buttons";
import { getFullImageUrl } from "../utils/url";
import { Superhero } from "../types/superhero";



export const SuperheroDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [hero, setHero] = useState<Superhero | null>(null);
  const [loading, setLoading] = useState(true);

  const handleDelete = async (id: number) => {
    await deleteSuperhero(id);
    navigate("/");
  };
  useEffect(() => {
    if (!id) return;

    const loadHero = async () => {
      const data = await getSuperheroById(Number(id));
      setHero(data);
      setLoading(false);
    };

    loadHero();
  }, [id]);

  if (loading) {
    return <p className="text-center mt-10">Loading...</p>;
  }

  if (!hero) {
    return <p className="text-center mt-10 text-red-500">Hero not found</p>;
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">{hero.nickname}</h1>
        <Button onClick={() => navigate('/')} variant="outline">
          ← Back
        </Button>
      </div>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
          {hero.images?.length ? (
            hero.images.map((img) => (
              <div key={img.id} className="relative group">
                <img
                  src={getFullImageUrl(img.imageUrl)}
                  alt={hero.nickname}
                  className="rounded-2xl shadow w-full"
                />
                <Button
                  onClick={async () => {
                    if (!window.confirm("Delete this image?")) return;

                    await deleteSuperheroImage(img.id || 0);

                    setHero((prev) =>
                      prev
                        ? {
                            ...prev,
                            images: prev.images?.filter(
                              (image) => image.id !== img.id
                            ),
                          }
                        : prev
                    );
                  }}
                  className="absolute top-3 right-3 opacity-0 group-hover:opacity-100
                     bg-red-600 text-white rounded-full p-2 shadow
                     hover:bg-red-700 transition"
                >
                  🗑
                </Button>
              </div>
            ))
          ) : (
            <p className="text-gray-500">No images available</p>
          )}
        </div>
        <div className="space-y-4">
          <p className="text-gray-500">
            <span className="font-semibold">Real name:</span> {hero.realName}
          </p>

          <p className="italic text-blue-600">
            “{hero.catchPhrase || "No catch phrase"}”
          </p>

          <div>
            <h3 className="font-semibold mb-2">Origin</h3>
            <p className="text-gray-700 leading-relaxed">
              {hero.originDescription}
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Superpowers</h3>
            <ul className="flex flex-wrap gap-2">
              {hero.superpowers.map((p) => (
                <li
                  key={p.id ?? p.powerName}
                  className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm"
                >
                  {p.powerName}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              variant="success"
              onClick={() => navigate(`/superheroes/${hero.id}/edit`)}
            >
              ✏️ Edit
            </Button>
            <Button variant="danger" onClick={() => handleDelete(hero.id || 0)}>
              🗑️ Delete
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
